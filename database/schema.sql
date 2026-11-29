
-- LeadFlow
-- PostgreSQL database schema
-- Initial version

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TYPE company_role AS ENUM (
    'owner',
    'admin',
    'manager'
);

CREATE TYPE lead_status AS ENUM (
    'new',
    'in_progress',
    'waiting',
    'completed',
    'rejected'
);

-- 1. Пользователи
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    auth_subject TEXT UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Компании
CREATE TABLE companies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Участники компаний
CREATE TABLE company_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role company_role NOT NULL DEFAULT 'manager',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE (company_id, user_id)
);

-- 4. Клиенты
CREATE TABLE clients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(30),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE (company_id, id)
);

CREATE INDEX idx_clients_company_id
ON clients(company_id);

CREATE INDEX idx_clients_name
ON clients(company_id, name);

-- 5. Заявки
CREATE TABLE leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    client_id UUID NOT NULL,
    assigned_to UUID,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    status lead_status NOT NULL DEFAULT 'new',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE (company_id, id),

    FOREIGN KEY (company_id, client_id)
        REFERENCES clients(company_id, id),

    FOREIGN KEY (company_id, assigned_to)
        REFERENCES company_members(company_id, user_id)
);

CREATE INDEX idx_leads_company_id
ON leads(company_id);

CREATE INDEX idx_leads_status
ON leads(company_id, status);

CREATE INDEX idx_leads_assigned_to
ON leads(company_id, assigned_to);


-- 6. Комментарии к заявкам
CREATE TABLE lead_comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL,
    lead_id UUID NOT NULL,
    user_id UUID NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    FOREIGN KEY (company_id, lead_id)
        REFERENCES leads(company_id, id)
        ON DELETE CASCADE,

    FOREIGN KEY (company_id, user_id)
        REFERENCES company_members(company_id, user_id)
);

CREATE INDEX idx_lead_comments_lead_id
ON lead_comments(company_id, lead_id);


-- 7. История действий с заявками
CREATE TABLE lead_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL,
    lead_id UUID NOT NULL,
    user_id UUID,
    event_type VARCHAR(100) NOT NULL,
    old_value TEXT,
    new_value TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    FOREIGN KEY (company_id, lead_id)
        REFERENCES leads(company_id, id)
        ON DELETE CASCADE,

    FOREIGN KEY (company_id, user_id)
        REFERENCES company_members(company_id, user_id)
);

CREATE INDEX idx_lead_events_lead_id
ON lead_events(company_id, lead_id);

-- Автоматическое обновление updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_clients_updated_at
BEFORE UPDATE ON clients
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_leads_updated_at
BEFORE UPDATE ON leads
FOR EACH ROW
EXECUTE FUNCTION update_updated_at();
