
"use client";

import { useState } from "react";
import Sidebar from "../components/Sidebar";

type LeadStatus =
  | "Новая"
  | "В работе"
  | "Ожидает ответа"
  | "Успешно завершена"
  | "Отклонена";

type Lead = {
  id: number;
  title: string;
  description: string;
  client: string;
  date: string;
  amount: string;
  status: LeadStatus;
};

const initialLeads: Lead[] = [
  {
    id: 1048,
    title: "Разработка сайта",
    description: "Создание корпоративного сайта для компании.",
    client: "Александр Иванов",
    date: "28.11.2026",
    amount: "85 000 ₽",
    status: "Новая",
  },
  {
    id: 1047,
    title: "Настройка рекламы",
    description: "Настройка рекламных кампаний.",
    client: "Мария Смирнова",
    date: "27.11.2026",
    amount: "32 000 ₽",
    status: "В работе",
  },
  {
    id: 1046,
    title: "Дизайн интернет-магазина",
    description: "",
    client: "ООО «Вектор»",
    date: "26.11.2026",
    amount: "120 000 ₽",
    status: "Ожидает ответа",
  },
  {
    id: 1045,
    title: "Техническая поддержка",
    description: "",
    client: "Дмитрий Петров",
    date: "25.11.2026",
    amount: "15 000 ₽",
    status: "Успешно завершена",
  },
  {
    id: 1044,
    title: "SEO-продвижение",
    description: "",
    client: "Анна Козлова",
    date: "24.11.2026",
    amount: "45 000 ₽",
    status: "Отклонена",
  },
];

const statuses: LeadStatus[] = [
  "Новая",
  "В работе",
  "Ожидает ответа",
  "Успешно завершена",
  "Отклонена",
];

const statusStyles: Record<LeadStatus, string> = {
  "Новая": "bg-blue-100 text-blue-700",
  "В работе": "bg-amber-100 text-amber-700",
  "Ожидает ответа": "bg-purple-100 text-purple-700",
  "Успешно завершена": "bg-green-100 text-green-700",
  "Отклонена": "bg-red-100 text-red-700",
};

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Все");

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newFirstName, setNewFirstName] = useState("");
  const [newLastName, setNewLastName] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [newStatus, setNewStatus] = useState<LeadStatus>("Новая");

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.title.toLowerCase().includes(search.toLowerCase()) ||
      lead.client.toLowerCase().includes(search.toLowerCase()) ||
      lead.id.toString().includes(search);

    const matchesFilter = filter === "Все" || lead.status === filter;

    return matchesSearch && matchesFilter;
  });

  function changeStatus(id: number, newStatus: LeadStatus) {
    setLeads((currentLeads) =>
      currentLeads.map((lead) =>
        lead.id === id ? { ...lead, status: newStatus } : lead
      )
    );

    setSelectedLead((currentLead) =>
      currentLead?.id === id
        ? { ...currentLead, status: newStatus }
        : currentLead
    );
  }

  function createLead() {
    if (
      !newTitle.trim() ||
      !newFirstName.trim() ||
      !newLastName.trim() ||
      !newDate
    ) {
      return;
    }

    const newLead: Lead = {
      id: Math.max(0, ...leads.map((lead) => lead.id)) + 1,
      title: newTitle.trim(),
      description: newDescription.trim(),
      client: `${newFirstName.trim()} ${newLastName.trim()}`,
      date: newDate.split("-").reverse().join("."),
      amount: newAmount.trim() ? `${newAmount.trim()} ₽` : "Не указана",
      status: newStatus,
    };

    setLeads((currentLeads) => [newLead, ...currentLeads]);

    setNewTitle("");
    setNewDescription("");
    setNewFirstName("");
    setNewLastName("");
    setNewDate("");
    setNewAmount("");
    setNewStatus("Новая");

    setShowCreateModal(false);
  }

  const totalLeads = leads.length;

  const activeLeads = leads.filter(
    (lead) => lead.status === "В работе"
  ).length;

  const completedLeads = leads.filter(
    (lead) => lead.status === "Успешно завершена"
  ).length;

  return (
    <main className="flex min-h-screen bg-[#f5f7fb] text-slate-800">
      <Sidebar active="leads" />

      <section className="min-w-0 flex-1 p-5 md:p-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold">Заявки</h1>
              <p className="mt-2 text-sm text-slate-500">
                Управление заявками вашей компании
              </p>
            </div>

            <button
              onClick={() => setShowCreateModal(true)}
              className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              + Создать заявку
            </button>
          </div>

          <div className="mb-7 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm text-slate-500">Всего заявок</p>
              <p className="mt-2 text-3xl font-bold">{totalLeads}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm text-slate-500">В работе</p>
              <p className="mt-2 text-3xl font-bold">{activeLeads}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm text-slate-500">Завершено</p>
              <p className="mt-2 text-3xl font-bold">{completedLeads}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold">Все заявки</h2>

              <div className="flex flex-wrap gap-3">
                <input
                  type="text"
                  placeholder="Поиск заявок..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2 text-sm outline-none focus:border-blue-500 sm:w-56"
                />

                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm outline-none focus:border-blue-500"
                >
                  <option value="Все">Все статусы</option>

                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="px-3 py-4 font-medium">Заявка</th>
                    <th className="px-3 py-4 font-medium">Клиент</th>
                    <th className="px-3 py-4 font-medium">Дата</th>
                    <th className="px-3 py-4 font-medium">Сумма</th>
                    <th className="px-3 py-4 font-medium">Статус</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredLeads.map((lead) => (
                    <tr
                      key={lead.id}
                      className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                    >
                      <td className="px-3 py-4">
                        <button
                          onClick={() => setSelectedLead(lead)}
                          className="text-left font-semibold text-blue-600 hover:text-blue-800 hover:underline"
                        >
                          {lead.title}
                        </button>

                        <p className="mt-1 text-xs text-slate-400">
                          № {lead.id}
                        </p>
                      </td>

                      <td className="px-3 py-4">{lead.client}</td>

                      <td className="px-3 py-4 text-slate-500">
                        {lead.date}
                      </td>

                      <td className="px-3 py-4 font-medium">
                        {lead.amount}
                      </td>

                      <td className="px-3 py-4">
                        <select
                          value={lead.status}
                          onChange={(e) =>
                            changeStatus(
                              lead.id,
                              e.target.value as LeadStatus
                            )
                          }
                          className={`rounded-lg px-3 py-2 text-xs font-semibold outline-none ${statusStyles[lead.status]}`}
                        >
                          {statuses.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}

                  {filteredLeads.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-10 text-center text-slate-400"
                      >
                        Заявки не найдены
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
              <h2 className="text-xl font-bold">Создать заявку</h2>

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
                  Название заявки *
                </label>

                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Например, разработка сайта"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Описание (необязательно)
                </label>

                <textarea
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Дополнительная информация о заявке..."
                  rows={3}
                  className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Имя клиента *
                  </label>

                  <input
                    type="text"
                    value={newFirstName}
                    onChange={(e) => setNewFirstName(e.target.value)}
                    placeholder="Имя"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Фамилия клиента *
                  </label>

                  <input
                    type="text"
                    value={newLastName}
                    onChange={(e) => setNewLastName(e.target.value)}
                    placeholder="Фамилия"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Дата *
                  </label>

                  <input
                    type="date"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Сумма, ₽
                  </label>

                  <input
                    type="number"
                    min="0"
                    value={newAmount}
                    onChange={(e) => setNewAmount(e.target.value)}
                    placeholder="Например, 50000"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Статус
                </label>

                <select
                  value={newStatus}
                  onChange={(e) =>
                    setNewStatus(e.target.value as LeadStatus)
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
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
                onClick={createLead}
                className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Создать
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedLead && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4"
          onClick={() => setSelectedLead(null)}
        >
          <div
            className="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-400">
                  Заявка № {selectedLead.id}
                </p>

                <h2 className="mt-1 text-2xl font-bold">
                  {selectedLead.title}
                </h2>
              </div>

              <button
                onClick={() => setSelectedLead(null)}
                className="text-2xl text-slate-400 hover:text-slate-700"
                aria-label="Закрыть карточку"
              >
                ×
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <p className="mb-2 text-sm text-slate-500">Статус</p>

                <select
                  value={selectedLead.status}
                  onChange={(e) =>
                    changeStatus(
                      selectedLead.id,
                      e.target.value as LeadStatus
                    )
                  }
                  className={`rounded-lg px-4 py-2 text-sm font-semibold outline-none ${statusStyles[selectedLead.status]}`}
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-slate-500">Клиент</p>
                  <p className="mt-1 font-semibold">
                    {selectedLead.client}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">Дата</p>
                  <p className="mt-1 font-semibold">
                    {selectedLead.date}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">Сумма</p>
                  <p className="mt-1 font-semibold">
                    {selectedLead.amount}
                  </p>
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm text-slate-500">Описание</p>

                <div className="min-h-20 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                  {selectedLead.description || "Описание не добавлено."}
                </div>
              </div>
            </div>

            <div className="mt-7 flex justify-end">
              <button
                onClick={() => setSelectedLead(null)}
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
