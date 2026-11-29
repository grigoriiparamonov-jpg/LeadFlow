
"use client";

import { useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";

type Role = "Владелец" | "Администратор" | "Менеджер";
type EmployeeStatus = "Активен" | "Приглашён" | "Заблокирован";

type Employee = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  status: EmployeeStatus;
  joinedAt: string;
};

const initialEmployees: Employee[] = [
  {
    id: 1,
    firstName: "Григорий",
    lastName: "Парамонов",
    email: "owner@leadflow.ru",
    role: "Владелец",
    status: "Активен",
    joinedAt: "01.11.2026",
  },
  {
    id: 2,
    firstName: "Александр",
    lastName: "Иванов",
    email: "alex@leadflow.ru",
    role: "Администратор",
    status: "Активен",
    joinedAt: "03.11.2026",
  },
  {
    id: 3,
    firstName: "Мария",
    lastName: "Смирнова",
    email: "maria@leadflow.ru",
    role: "Менеджер",
    status: "Активен",
    joinedAt: "05.11.2026",
  },
  {
    id: 4,
    firstName: "Дмитрий",
    lastName: "Козлов",
    email: "dmitry@leadflow.ru",
    role: "Менеджер",
    status: "Приглашён",
    joinedAt: "10.11.2026",
  },
  {
    id: 5,
    firstName: "Анна",
    lastName: "Петрова",
    email: "anna@leadflow.ru",
    role: "Менеджер",
    status: "Заблокирован",
    joinedAt: "12.11.2026",
  },
];

const roleStyles: Record<Role, string> = {
  Владелец: "bg-purple-100 text-purple-700",
  Администратор: "bg-blue-100 text-blue-700",
  Менеджер: "bg-slate-100 text-slate-700",
};

const statusStyles: Record<EmployeeStatus, string> = {
  Активен: "bg-emerald-100 text-emerald-700",
  Приглашён: "bg-amber-100 text-amber-700",
  Заблокирован: "bg-red-100 text-red-700",
};

export default function TeamPage() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("Все роли");
  const [showModal, setShowModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("Менеджер");

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const query = search.toLowerCase();

      const matchesSearch =
        `${employee.firstName} ${employee.lastName}`
          .toLowerCase()
          .includes(query) ||
        employee.email.toLowerCase().includes(query);

      const matchesRole =
        roleFilter === "Все роли" || employee.role === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [employees, search, roleFilter]);

  const activeCount = employees.filter(
    (employee) => employee.status === "Активен"
  ).length;

  const invitedCount = employees.filter(
    (employee) => employee.status === "Приглашён"
  ).length;

  const adminCount = employees.filter(
    (employee) => employee.role === "Администратор"
  ).length;

  function addEmployee(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();

    if (
      employees.some(
        (employee) => employee.email.toLowerCase() === normalizedEmail
      )
    ) {
      alert("Сотрудник с таким email уже существует.");
      return;
    }

    const newEmployee: Employee = {
      id: Date.now(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: normalizedEmail,
      role,
      status: "Приглашён",
      joinedAt: new Date().toLocaleDateString("ru-RU"),
    };

    setEmployees((current) => [newEmployee, ...current]);

    setFirstName("");
    setLastName("");
    setEmail("");
    setRole("Менеджер");
    setShowModal(false);
  }

  function changeStatus(id: number, status: EmployeeStatus) {
    setEmployees((current) =>
      current.map((employee) =>
        employee.id === id ? { ...employee, status } : employee
      )
    );

    setSelectedEmployee((current) =>
      current?.id === id ? { ...current, status } : current
    );
  }

  return (
    <div className="flex min-h-screen bg-[#f5f7fb] text-slate-900">
      <Sidebar active="team" />

      <main className="min-w-0 flex-1 p-5 md:p-8 lg:p-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm text-slate-500">
                Рабочее пространство / Команда
              </p>
              <h1 className="text-3xl font-bold tracking-tight">Команда</h1>
              <p className="mt-2 text-sm text-slate-500">
                Управление сотрудниками и их доступом
              </p>
            </div>

            <button
              onClick={() => setShowModal(true)}
              className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              + Добавить сотрудника
            </button>
          </div>

          <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Всего сотрудников"
              value={employees.length}
              description="В рабочем пространстве"
              icon="♙"
            />
            <StatCard
              title="Активные"
              value={activeCount}
              description="Имеют доступ"
              icon="✓"
            />
            <StatCard
              title="Приглашения"
              value={invitedCount}
              description="Ожидают подтверждения"
              icon="✉"
            />
            <StatCard
              title="Администраторы"
              value={adminCount}
              description="Управляют пространством"
              icon="⚙"
            />
          </div>

          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-4 border-b border-slate-100 p-5 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-lg font-bold">Сотрудники</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Список участников вашей команды
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Поиск сотрудника..."
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 sm:w-64"
                />

                <select
                  value={roleFilter}
                  onChange={(event) => setRoleFilter(event.target.value)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                >
                  <option>Все роли</option>
                  <option>Владелец</option>
                  <option>Администратор</option>
                  <option>Менеджер</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Сотрудник</th>
                    <th className="px-6 py-4 font-semibold">Роль</th>
                    <th className="px-6 py-4 font-semibold">Статус</th>
                    <th className="px-6 py-4 font-semibold">Дата добавления</th>
                    <th className="px-6 py-4 text-right font-semibold">Действие</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredEmployees.map((employee) => (
                    <tr
                      key={employee.id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                            {employee.firstName[0]}
                            {employee.lastName[0]}
                          </div>
                          <div>
                            <p className="font-semibold">
                              {employee.firstName} {employee.lastName}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              {employee.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${roleStyles[employee.role]}`}
                        >
                          {employee.role}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[employee.status]}`}
                        >
                          {employee.status}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-500">
                        {employee.joinedAt}
                      </td>

                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => setSelectedEmployee(employee)}
                          className="rounded-lg px-3 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                        >
                          Открыть
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredEmployees.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-6 py-12 text-center text-sm text-slate-500"
                      >
                        Сотрудники не найдены
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="border-t border-slate-100 px-6 py-4 text-sm text-slate-500">
              Показано: {filteredEmployees.length} из {employees.length}
            </div>
          </section>
        </div>
      </main>

      {showModal && (
        <Modal onClose={() => setShowModal(false)} title="Добавить сотрудника">
          <form onSubmit={addEmployee} className="space-y-4">
            <FormField label="Имя">
              <input
                required
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                placeholder="Введите имя"
                className="form-input"
              />
            </FormField>

            <FormField label="Фамилия">
              <input
                required
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                placeholder="Введите фамилию"
                className="form-input"
              />
            </FormField>

            <FormField label="Email">
              <input
                required
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="example@company.ru"
                className="form-input"
              />
            </FormField>

            <FormField label="Роль">
              <select
                value={role}
                onChange={(event) => setRole(event.target.value as Role)}
                className="form-input"
              >
                <option value="Менеджер">Менеджер</option>
                <option value="Администратор">Администратор</option>
                <option value="Владелец">Владелец</option>
              </select>
            </FormField>

            <div className="flex justify-end gap-3 pt-3">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Добавить
              </button>
            </div>
          </form>
        </Modal>
      )}

      {selectedEmployee && (
        <Modal
          onClose={() => setSelectedEmployee(null)}
          title="Карточка сотрудника"
        >
          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-lg font-bold text-blue-700">
                {selectedEmployee.firstName[0]}
                {selectedEmployee.lastName[0]}
              </div>
              <div>
                <h3 className="text-lg font-bold">
                  {selectedEmployee.firstName} {selectedEmployee.lastName}
                </h3>
                <p className="text-sm text-slate-500">
                  {selectedEmployee.email}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="mb-2 text-xs text-slate-500">Роль</p>
                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${roleStyles[selectedEmployee.role]}`}
                >
                  {selectedEmployee.role}
                </span>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <p className="mb-2 text-xs text-slate-500">Статус</p>
                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[selectedEmployee.status]}`}
                >
                  {selectedEmployee.status}
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Дата добавления</p>
              <p className="mt-1 text-sm font-semibold">
                {selectedEmployee.joinedAt}
              </p>
            </div>

            {selectedEmployee.role !== "Владелец" && (
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Изменить статус
                </label>
                <select
                  value={selectedEmployee.status}
                  onChange={(event) =>
                    changeStatus(
                      selectedEmployee.id,
                      event.target.value as EmployeeStatus
                    )
                  }
                  className="form-input"
                >
                  <option value="Активен">Активен</option>
                  <option value="Приглашён">Приглашён</option>
                  <option value="Заблокирован">Заблокирован</option>
                </select>
              </div>
            )}

            <button
              onClick={() => setSelectedEmployee(null)}
              className="w-full rounded-xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-200"
            >
              Закрыть
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  description,
  icon,
}: {
  title: string;
  value: number;
  description: string;
  icon: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-lg text-blue-600">
          {icon}
        </span>
      </div>
      <p className="mt-4 text-3xl font-bold">{value}</p>
      <p className="mt-1 text-xs text-slate-400">{description}</p>
    </div>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      {children}
    </div>
  );
}

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold">{title}</h2>
          <button
            onClick={onClose}
            className="rounded-lg px-3 py-1 text-xl text-slate-400 hover:bg-slate-100"
            aria-label="Закрыть"
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
