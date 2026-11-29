
"use client";

import { useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";

type LeadStatus =
  | "new"
  | "in_progress"
  | "waiting"
  | "completed"
  | "rejected";

type Lead = {
  id: number;
  title: string;
  client: string;
  amount: number;
  status: LeadStatus;
  createdAt: string;
};

const demoLeads: Lead[] = [
  { id: 1001, title: "Разработка сайта", client: "ООО Вектор", amount: 85000, status: "completed", createdAt: "2026-11-01" },
  { id: 1002, title: "Настройка рекламы", client: "Александр Иванов", amount: 35000, status: "in_progress", createdAt: "2026-11-02" },
  { id: 1003, title: "Дизайн приложения", client: "Мария Смирнова", amount: 65000, status: "completed", createdAt: "2026-11-04" },
  { id: 1004, title: "Техническая поддержка", client: "ООО Альфа", amount: 15000, status: "new", createdAt: "2026-11-06" },
  { id: 1005, title: "Создание логотипа", client: "Дмитрий Петров", amount: 12000, status: "rejected", createdAt: "2026-11-08" },
  { id: 1006, title: "Продвижение сайта", client: "Анна Козлова", amount: 45000, status: "completed", createdAt: "2026-11-10" },
  { id: 1007, title: "Разработка CRM", client: "ООО Старт", amount: 120000, status: "in_progress", createdAt: "2026-11-12" },
  { id: 1008, title: "Аудит сайта", client: "Иван Сидоров", amount: 18000, status: "waiting", createdAt: "2026-11-14" },
  { id: 1009, title: "Настройка SEO", client: "ООО Вектор", amount: 28000, status: "completed", createdAt: "2026-11-17" },
  { id: 1010, title: "Разработка приложения", client: "Мария Смирнова", amount: 95000, status: "new", createdAt: "2026-11-20" },
  { id: 1011, title: "Обслуживание сайта", client: "ООО Альфа", amount: 22000, status: "rejected", createdAt: "2026-11-22" },
  { id: 1012, title: "Интеграция API", client: "Александр Иванов", amount: 40000, status: "completed", createdAt: "2026-11-25" },
];

const statusLabels: Record<LeadStatus, string> = {
  new: "Новая",
  in_progress: "В работе",
  waiting: "Ожидает ответа",
  completed: "Успешно завершена",
  rejected: "Отклонена",
};

const statusColors: Record<LeadStatus, string> = {
  new: "bg-blue-500",
  in_progress: "bg-amber-500",
  waiting: "bg-violet-500",
  completed: "bg-emerald-500",
  rejected: "bg-red-500",
};

function formatMoney(value: number) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function AnalyticsPage() {
  const [period, setPeriod] = useState("all");

  const leads = demoLeads;

  const filteredLeads = useMemo(() => {
    if (period === "all") return leads;

    const days = Number(period);
    const now = new Date("2026-11-29T12:00:00");
    const startDate = new Date(now);
    startDate.setDate(now.getDate() - days + 1);

    return leads.filter((lead) => {
      const date = new Date(`${lead.createdAt}T12:00:00`);
      return date >= startDate && date <= now;
    });
  }, [period]);

  const total = filteredLeads.length;
  const newCount = filteredLeads.filter((lead) => lead.status === "new").length;
  const inProgressCount = filteredLeads.filter((lead) => lead.status === "in_progress").length;
  const waitingCount = filteredLeads.filter((lead) => lead.status === "waiting").length;
  const completedCount = filteredLeads.filter((lead) => lead.status === "completed").length;
  const rejectedCount = filteredLeads.filter((lead) => lead.status === "rejected").length;

  const revenue = filteredLeads
    .filter((lead) => lead.status === "completed")
    .reduce((sum, lead) => sum + lead.amount, 0);

  const conversion = total > 0
    ? Math.round((completedCount / total) * 100)
    : 0;

  const statusData: { status: LeadStatus; count: number }[] = [
    { status: "new", count: newCount },
    { status: "in_progress", count: inProgressCount },
    { status: "waiting", count: waitingCount },
    { status: "completed", count: completedCount },
    { status: "rejected", count: rejectedCount },
  ];

  const maxCount = Math.max(1, ...statusData.map((item) => item.count));

  const chartData = Array.from({ length: 14 }, (_, index) => {
    const date = new Date("2026-11-16T12:00:00");
    date.setDate(date.getDate() + index);

    const dateString = date.toISOString().slice(0, 10);
    const count = filteredLeads.filter(
      (lead) => lead.createdAt === dateString
    ).length;

    return {
      label: `${date.getDate()}.${String(date.getMonth() + 1).padStart(2, "0")}`,
      count,
    };
  });

  const maxDailyCount = Math.max(1, ...chartData.map((item) => item.count));

  return (
    <main className="flex min-h-screen bg-[#f5f7fb] text-slate-800">
      <Sidebar active="analytics" />

      <section className="min-w-0 flex-1 p-5 md:p-8">
        <div className="mx-auto max-w-7xl">

          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold">Аналитика</h1>
              <p className="mt-2 text-sm text-slate-500">
                Статистика и показатели эффективности вашей компании
              </p>
            </div>

            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
            >
              <option value="all">За всё время</option>
              <option value="7">Последние 7 дней</option>
              <option value="14">Последние 14 дней</option>
              <option value="30">Последние 30 дней</option>
            </select>
          </div>

          {/* Основные показатели */}

          <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              title="Всего заявок"
              value={total.toString()}
              description="За выбранный период"
              icon="▤"
            />

            <MetricCard
              title="Новые заявки"
              value={newCount.toString()}
              description="Ожидают обработки"
              icon="+"
            />

            <MetricCard
              title="В работе"
              value={inProgressCount.toString()}
              description="Активные заявки"
              icon="◷"
            />

            <MetricCard
              title="Успешно завершено"
              value={completedCount.toString()}
              description="Закрытые сделки"
              icon="✓"
            />
          </div>

          {/* Выручка и конверсия */}

          <div className="mb-7 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-sm text-slate-500">Выручка</p>
              <p className="mt-3 text-3xl font-bold">
                {formatMoney(revenue)}
              </p>
              <p className="mt-2 text-sm text-slate-400">
                Сумма успешно завершённых заявок
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Конверсия</p>
                  <p className="mt-3 text-3xl font-bold">{conversion}%</p>
                </div>

                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-2xl font-bold text-blue-600">
                  %
                </div>
              </div>

              <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all"
                  style={{ width: `${conversion}%` }}
                />
              </div>

              <p className="mt-2 text-sm text-slate-400">
                Доля успешно завершённых заявок
              </p>
            </div>
          </div>

          {/* График заявок */}

          <div className="mb-7 rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-6">
              <h2 className="text-lg font-bold">Динамика заявок</h2>
              <p className="mt-1 text-sm text-slate-500">
                Количество созданных заявок по дням
              </p>
            </div>

            <div className="flex h-56 items-end gap-2 sm:gap-4">
              {chartData.map((item) => (
                <div
                  key={item.label}
                  className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                >
                  <span className="text-xs text-slate-500">
                    {item.count > 0 ? item.count : ""}
                  </span>

                  <div className="flex h-full w-full items-end">
                    <div
                      className="w-full rounded-t-lg bg-blue-500 transition-all hover:bg-blue-700"
                      style={{
                        height: `${Math.max(
                          item.count > 0 ? 8 : 2,
                          (item.count / maxDailyCount) * 100
                        )}%`,
                        opacity: item.count > 0 ? 1 : 0.15,
                      }}
                    />
                  </div>

                  <span className="whitespace-nowrap text-[10px] text-slate-400 sm:text-xs">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Распределение по статусам */}

          <div className="mb-7 rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold">Заявки по статусам</h2>
            <p className="mt-1 text-sm text-slate-500">
              Распределение заявок в выбранном периоде
            </p>

            <div className="mt-6 space-y-5">
              {statusData.map((item) => (
                <div key={item.status}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${statusColors[item.status]}`}
                      />
                      <span className="text-sm font-medium">
                        {statusLabels[item.status]}
                      </span>
                    </div>

                    <span className="text-sm font-semibold">
                      {item.count}
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${statusColors[item.status]} transition-all`}
                      style={{
                        width: `${(item.count / maxCount) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Дополнительные показатели */}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm text-slate-500">Ожидают ответа</p>
              <p className="mt-2 text-2xl font-bold">{waitingCount}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm text-slate-500">Отклонённые заявки</p>
              <p className="mt-2 text-2xl font-bold">{rejectedCount}</p>
            </div>
          </div>

          <p className="mt-6 text-xs text-slate-400">
            Демонстрационные данные. Реальная аналитика появится после подключения базы данных.
          </p>
        </div>
      </section>
    </main>
  );
}

function MetricCard({
  title,
  value,
  description,
  icon,
}: {
  title: string;
  value: string;
  description: string;
  icon: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-blue-600">
          {icon}
        </div>
      </div>

      <p className="mt-4 text-3xl font-bold">{value}</p>
      <p className="mt-2 text-xs text-slate-400">{description}</p>
    </div>
  );
}
