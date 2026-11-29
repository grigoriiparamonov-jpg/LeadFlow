
type SidebarProps = {
  active: "overview" | "leads" | "clients" | "analytics" | "team";
};

const navigation = [
  { icon: "▦", label: "Обзор", href: "/", id: "overview" },
  { icon: "▤", label: "Заявки", href: "/leads", id: "leads" },
  { icon: "♙", label: "Клиенты", href: "/clients", id: "clients" },
  { icon: "▥", label: "Аналитика", href: "/analytics", id: "analytics" },
  { icon: "♧", label: "Команда", href: "/team", id: "team" },
] as const;

export default function Sidebar({ active }: SidebarProps) {
  return (
    <aside className="hidden min-h-screen w-64 shrink-0 flex-col bg-[#14233f] text-white md:flex">
      <div className="flex h-20 items-center gap-3 border-b border-white/10 px-7">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-bold">
          L
        </div>

        <span className="text-xl font-bold tracking-tight">LeadFlow</span>
      </div>

      <div className="px-5 py-7">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Рабочее пространство
        </p>

        <div className="mb-8 rounded-xl bg-white/10 px-4 py-3">
          <p className="text-sm font-semibold">Моя компания</p>
          <p className="mt-1 text-xs text-slate-400">
            Рабочее пространство
          </p>
        </div>

        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Меню
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                active === item.id
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-white/10"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mt-auto border-t border-white/10 p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500 font-semibold">
            Г
          </div>
          <div>
            <p className="text-sm font-semibold">Администратор</p>
            <p className="text-xs text-slate-400">Владелец</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
