import { Cloud, Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";

const navItems = [
  { label: "首页", href: "/" },
  { label: "组织背景", href: "/about" },
  { label: "成员档案", href: "/members" },
  { label: "入会申请", href: "/apply" },
  { label: "团建游戏", href: "/games" },
  { label: "专属面板", href: "/panel" },
  { label: "管理后台", href: "/admin" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  [
    "rounded-full px-3 py-2 text-sm transition",
    isActive
      ? "bg-sky-700 text-white shadow-[0_10px_24px_rgba(3,105,161,0.24)]"
      : "text-sky-900/75 hover:bg-white/70 hover:text-sky-950",
  ].join(" ");

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-sky-200/70 bg-white/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <NavLink to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-lg border border-white/70 bg-gradient-to-br from-skyrealm to-nebula text-white shadow-glow">
            <Cloud className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-black tracking-wide text-sky-950">逐空之域</span>
            <span className="block text-xs text-sky-700">和谐有爱的小镇</span>
          </span>
        </NavLink>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.href} to={item.href} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-lg border border-sky-200 bg-white/70 text-sky-900 lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="切换导航"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-sky-200/70 bg-white/95 px-4 py-4 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={linkClass}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
