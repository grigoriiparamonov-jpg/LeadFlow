
import Sidebar from "./components/Sidebar";

const stats = [
  { title: "Всего заявок", value: "128", change: "+12,5%", icon: "▤" },
  { title: "Новые заявки", value: "18", change: "+8,2%", icon: "✚" },
  { title: "В работе", value: "42", change: "+4,3%", icon: "◷" },
  { title: "Успешно завершено", value: "68", change: "+16,8%", icon: "✓" },
];

const leads = [
  {
    name: "Александр Иванов",
    company: "ООО Альфа",
    title: "Разработка сайта",
    status: "Новая",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Мария Смирнова",
    company: "ИП Смирнова",
    title: "Подключение CRM",
    status: "В работе",
    color: "bg-amber-100 text-amber-700",
  },
  {
    name: "Дмитрий Петров",
    company: "ООО Вектор",
    title: "Консультация",
    status: "Ожидает ответа",
    color: "bg-purple-100 text-purple-700",
  },
  {
    name: "Елена Козлова",
    company: "ООО Меридиан",
    title: "Настройка рекламы",
    status: "Завершена",
    color: "bg-green-100 text-green-700",
  },
];

export default function Home() {
  return (
    <main className="flex min-h-screen bg-[#f5f7fb] text-slate-800">
      <Sidebar active="overview" />

      <section className="min-w-0 flex-1">
        <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-9">
          <div>
            <p className="text-sm text-slate-500">
              Рабочее пространство / Обзор
            </p>
            <h1 className="text-xl font-bold text-slate-900">
              Обзор
            </h1>
          </div>

          <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium hover:bg-slate-50">
            Уведомления
          </button>
        </header>

        <div className="mx-auto max-w-7xl p-5 md:p-9">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Добро пожаловать!
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Вот что происходит в вашей компании сегодня.
              </p>
            </div>

            <a
              href="/leads"
              className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              + Создать заявку
            </a>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">
                    {stat.title}
                  </p>

                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
                    {stat.icon}
                  </span>
                </div>

                <p className="mt-4 text-3xl font-bold text-slate-900">
                  {stat.value}
                </p>

                <p className="mt-2 text-xs font-medium text-green-600">
                  {stat.change}{" "}
                  <span className="font-normal text-slate-400">
                    за месяц
                  </span>
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 xl:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 xl:col-span-2">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900">
                    Последние заявки
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Недавно добавленные обращения
                  </p>
                </div>

                <a
                  href="/leads"
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  Все заявки →
                </a>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 text-xs text-slate-400">
                      <th className="pb-4 font-medium">Клиент</th>
                      <th className="pb-4 font-medium">Заявка</th>
                      <th className="pb-4 font-medium">Статус</th>
                    </tr>
                  </thead>

                  <tbody>
                    {leads.map((lead) => (
                      <tr
                        key={lead.name}
                        className="border-b border-slate-50 last:border-0"
                      >
                        <td className="py-4">
                          <p className="font-semibold text-slate-800">
                            {lead.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {lead.company}
                          </p>
                        </td>

                        <td className="py-4 text-slate-600">
                          {lead.title}
                        </td>

                        <td className="py-4">
                          <span
                            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium ${lead.color}`}
                          >
                            {lead.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-bold text-slate-900">
                Быстрая информация
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Показатели компании
              </p>

              <div className="mt-7 space-y-6">
                <div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Конверсия</span>
                    <span className="font-bold">53%</span>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-[53%] rounded-full bg-blue-600" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">
                      Активные заявки
                    </span>
                    <span className="font-bold">42</span>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-[68%] rounded-full bg-indigo-500" />
                  </div>
                </div>

                <div className="rounded-xl bg-blue-50 p-4">
                  <p className="text-sm font-semibold text-blue-900">
                    Всё под контролем
                  </p>
                  <p className="mt-1 text-xs leading-5 text-blue-700">
                    Здесь будут отображаться важные события и напоминания.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-8 text-center text-xs text-slate-400">
            LeadFlow · Панель управления · Данные демонстрационные
          </p>
        </div>
      </section>
    </main>
  );
}
