
"use client";

import { useState } from "react";
import Sidebar from "../components/Sidebar";

type Client = {
  id: number;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
};

const initialClients: Client[] = [
  {
    id: 1001,
    name: "Александр Иванов",
    email: "alexander@example.com",
    phone: "+79001234567",
    createdAt: "28.11.2026",
  },
  {
    id: 1002,
    name: "Мария Смирнова",
    email: "maria@example.com",
    phone: "+79012345678",
    createdAt: "27.11.2026",
  },
  {
    id: 1003,
    name: "ООО «Вектор»",
    email: "info@vector.ru",
    phone: "+74951234567",
    createdAt: "26.11.2026",
  },
  {
    id: 1004,
    name: "Дмитрий Петров",
    email: "dmitry@example.com",
    phone: "+79023456789",
    createdAt: "25.11.2026",
  },
  {
    id: 1005,
    name: "Анна Козлова",
    email: "anna@example.com",
    phone: "+79034567890",
    createdAt: "24.11.2026",
  },
];

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");

  return (
    /^\+?\d+$/.test(phone) &&
    digits.length >= 7 &&
    digits.length <= 15
  );
}

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [search, setSearch] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPhone, setNewPhone] = useState("");

  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const filteredClients = clients.filter((client) => {
    const query = search.toLowerCase();

    return (
      client.name.toLowerCase().includes(query) ||
      client.email.toLowerCase().includes(query) ||
      client.phone.toLowerCase().includes(query) ||
      client.id.toString().includes(query)
    );
  });

  function createClient() {
    const email = newEmail.trim();
    const phone = newPhone.trim();

    const validEmail = !email || isValidEmail(email);
    const validPhone = !phone || isValidPhone(phone);

    setEmailError(
      validEmail ? "" : "Введите корректный адрес электронной почты."
    );

    setPhoneError(
      validPhone ? "" : "Введите номер от 7 до 15 цифр."
    );

    if (!newName.trim() || !validEmail || !validPhone) {
      return;
    }

    const client: Client = {
      id: Math.max(1000, ...clients.map((item) => item.id)) + 1,
      name: newName.trim(),
      email,
      phone,
      createdAt: new Date().toLocaleDateString("ru-RU"),
    };

    setClients((current) => [client, ...current]);

    setNewName("");
    setNewEmail("");
    setNewPhone("");
    setEmailError("");
    setPhoneError("");
    setShowCreateModal(false);
  }

  function handlePhoneChange(value: string) {
    // Разрешаем только цифры и один плюс в начале.
    if (!/^\+?\d*$/.test(value)) {
      return;
    }

    // Не разрешаем больше 15 цифр.
    const digits = value.replace(/\D/g, "");

    if (digits.length > 15) {
      return;
    }

    setNewPhone(value);
    setPhoneError("");
  }

  function openCreateModal() {
    setNewName("");
    setNewEmail("");
    setNewPhone("");
    setEmailError("");
    setPhoneError("");
    setShowCreateModal(true);
  }

  const totalClients = clients.length;
  const clientsWithEmail = clients.filter((client) => client.email).length;
  const clientsWithPhone = clients.filter((client) => client.phone).length;

  return (
    <main className="flex min-h-screen bg-[#f5f7fb] text-slate-800">
      <Sidebar active="clients" />

      <section className="min-w-0 flex-1 p-5 md:p-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold">Клиенты</h1>
              <p className="mt-2 text-sm text-slate-500">
                Управление клиентской базой вашей компании
              </p>
            </div>

            <button
              onClick={openCreateModal}
              className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              + Добавить клиента
            </button>
          </div>

          <div className="mb-7 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm text-slate-500">Всего клиентов</p>
              <p className="mt-2 text-3xl font-bold">{totalClients}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm text-slate-500">С электронной почтой</p>
              <p className="mt-2 text-3xl font-bold">{clientsWithEmail}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm text-slate-500">С номером телефона</p>
              <p className="mt-2 text-3xl font-bold">{clientsWithPhone}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold">Все клиенты</h2>

              <input
                type="text"
                placeholder="Поиск клиентов..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-2 text-sm outline-none focus:border-blue-500 sm:w-64"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="px-3 py-4 font-medium">Клиент</th>
                    <th className="px-3 py-4 font-medium">Электронная почта</th>
                    <th className="px-3 py-4 font-medium">Телефон</th>
                    <th className="px-3 py-4 font-medium">Дата добавления</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredClients.map((client) => (
                    <tr
                      key={client.id}
                      className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                    >
                      <td className="px-3 py-4">
                        <button
                          onClick={() => setSelectedClient(client)}
                          className="text-left font-semibold text-blue-600 hover:text-blue-800 hover:underline"
                        >
                          {client.name}
                        </button>
                        <p className="mt-1 text-xs text-slate-400">
                          № {client.id}
                        </p>
                      </td>

                      <td className="px-3 py-4 text-slate-600">
                        {client.email || "Не указана"}
                      </td>

                      <td className="px-3 py-4 text-slate-600">
                        {client.phone || "Не указан"}
                      </td>

                      <td className="px-3 py-4 text-slate-500">
                        {client.createdAt}
                      </td>
                    </tr>
                  ))}

                  {filteredClients.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-10 text-center text-slate-400">
                        Клиенты не найдены
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold">Добавить клиента</h2>

              <button
                onClick={() => setShowCreateModal(false)}
                className="text-2xl text-slate-400 hover:text-slate-700"
                aria-label="Закрыть"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Имя или название компании *
                </label>

                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Например, Александр Иванов"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Электронная почта
                </label>

                <input
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={newEmail}
                  onChange={(e) => {
                    setNewEmail(e.target.value);
                    setEmailError("");
                  }}
                  placeholder="example@mail.ru"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />

                {emailError && (
                  <p className="mt-2 text-xs text-red-600">{emailError}</p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Номер телефона
                </label>

                <input
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  value={newPhone}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  placeholder="+79000000000"
                  maxLength={16}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />

                <p className="mt-1 text-xs text-slate-400">
                  От 7 до 15 цифр. Можно использовать + в начале.
                </p>

                {phoneError && (
                  <p className="mt-2 text-xs text-red-600">{phoneError}</p>
                )}
              </div>
            </div>

            <div className="mt-7 flex justify-end gap-3">
              <button
                onClick={() => setShowCreateModal(false)}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium hover:bg-slate-50"
              >
                Отмена
              </button>

              <button
                onClick={createClient}
                disabled={!newName.trim()}
                className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Добавить
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedClient && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4"
          onClick={() => setSelectedClient(null)}
        >
          <div
            className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-400">
                  Клиент № {selectedClient.id}
                </p>
                <h2 className="mt-1 text-2xl font-bold">
                  {selectedClient.name}
                </h2>
              </div>

              <button
                onClick={() => setSelectedClient(null)}
                className="text-2xl text-slate-400 hover:text-slate-700"
                aria-label="Закрыть карточку"
              >
                ×
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-sm text-slate-500">Электронная почта</p>
                <p className="mt-1 font-semibold">
                  {selectedClient.email || "Не указана"}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Телефон</p>
                <p className="mt-1 font-semibold">
                  {selectedClient.phone || "Не указан"}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Дата добавления</p>
                <p className="mt-1 font-semibold">
                  {selectedClient.createdAt}
                </p>
              </div>
            </div>

            <div className="mt-7 flex justify-end">
              <button
                onClick={() => setSelectedClient(null)}
                className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
