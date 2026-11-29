
# LeadFlow — Структура базы данных

## 1. users
Пользователи системы.
- id
- name
- email
- auth_subject
- created_at

## 2. companies
Рабочие пространства компаний.
- id
- name
- created_at

## 3. company_members
Связь пользователей с компаниями.
- id
- company_id
- user_id
- role
- created_at

## 4. clients
Клиенты компаний.
- id
- company_id
- name
- email
- phone
- created_at
- updated_at

## 5. leads
Заявки клиентов.
- id
- company_id
- client_id
- assigned_to
- title
- description
- status
- created_at
- updated_at

## 6. lead_comments
Комментарии к заявкам.
- id
- company_id
- lead_id
- user_id
- content
- created_at

## 7. lead_events
История действий с заявками.
- id
- company_id
- lead_id
- user_id
- event_type
- old_value
- new_value
- created_at

## Важные правила
- Данные каждой компании изолированы.
- Все основные сущности связаны с company_id.
- Пользователь может состоять в нескольких компаниях.
- Пароли не хранятся в таблице users.
- Доступ к данным проверяется на сервере.
