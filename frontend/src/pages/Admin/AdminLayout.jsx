import { NavLink, Outlet } from "react-router";
import {
  BarChart3,
  Bell,
  ChevronDown,
  Image,
  LayoutDashboard,
  Package,
  ShoppingCart,
  Tags,
  Ticket,
  Users,
} from "lucide-react";
import logo from "../../assets/MainLogo.png";

const links = [
  { label: "Overview", to: "/admin", icon: LayoutDashboard },
  { label: "Products", to: "/admin/products", icon: Package },
  { label: "Categories", to: "/admin/categories", icon: Tags },
  { label: "Orders", to: "/admin/orders", icon: ShoppingCart },
  { label: "Coupons", to: "/admin/coupons", icon: Ticket },
  { label: "Users", to: "/admin/users", icon: Users },
  { label: "Banners", to: "/admin/banners", icon: Image },
  { label: "Sales report", to: "/admin/sales", icon: BarChart3 },
];

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-[#f4f6f5] text-[#063f3b]">
      {/* shrink-0 stops the table from squeezing the sidebar */}
      <aside className="sticky top-3 my-3 ml-3 h-[calc(100vh-1.5rem)] w-56 shrink-0 overflow-y-auto rounded-2xl bg-gradient-to-b from-[#07544f] to-[#064b46] px-2.5 py-4 text-white shadow-lg">
        <img
          src={logo}
          alt="Vaangikko"
          className="mx-auto mt-1 w-full max-w-[170px]"
        />
        <p className="mx-3 mb-4 mt-5 text-[11px] font-bold tracking-wide text-[#b8e96b]">
          ADMIN WORKSPACE
        </p>

        <nav className="space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/admin"} // Overview is active only at exactly /admin
              className={({ isActive }) =>
                `flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                  isActive
                    ? "bg-[#b8e96b] font-semibold text-[#063f3b]"
                    : "text-[#d4e7e3] hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <link.icon size={17} aria-hidden="true" />
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* min-w-0 lets a wide table scroll instead of stretching the page */}
      <div className="min-w-0 flex-1">
        {/* justify-end pushes both buttons to the right */}
        <header className="flex items-center justify-end gap-2 px-4 py-3 text-sm">
          <button className="flex items-center gap-2 rounded-full border bg-white px-4 py-2 cursor-pointer">
            <Bell size={16} aria-hidden="true" />
            Notifications
          </button>
          <button className="flex items-center gap-2 rounded-full border bg-white py-1 pl-1 pr-4 cursor-pointer">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#b8e96b] font-bold">
              A
            </span>
            Admin account
            <ChevronDown size={16} aria-hidden="true" />
          </button>
        </header>

        <main className="p-4">
          <Outlet /> {/* the current admin page appears here */}
        </main>
      </div>
    </div>
  );
}
