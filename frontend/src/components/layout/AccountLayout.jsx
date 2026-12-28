import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router";
import { CircleUserRound } from "lucide-react"; // the person-in-a-circle icon
import api from "../../services/api";
import Logo from "../common/Logo";

const links = [
  { label: "Overview", to: "/account" },
  { label: "Personal details", to: "/account/details" },
  { label: "My addresses", to: "/account/addresses" },
  { label: "My orders", to: "/account/orders" },
  { label: "Wallet & refunds", to: "/account/wallet" },
];

function AccountLayout() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // load the profile once; all the account pages share it
  useEffect(() => {
    api
      .get("/user/profile")
      .then(({ data }) => setUser(data))
      .catch(() =>
        setError("Could not load your account. Please sign in again."),
      );
  }, []);

  const signOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-page p-4 text-ink">
      <div className="mx-auto max-w-7xl">
        <header className="flex items-center justify-between rounded-xl bg-brand pl-2 pr-8 text-white">
          {" "}
          <Logo />
          {/* flex keeps the icon and text on one line; gap-2 adds space between them */}
          <Link to="/account" className="flex items-center gap-2 text-sm">
            <CircleUserRound size={22} />
            Account
          </Link>
        </header>

        <h1 className="mt-8 text-3xl font-semibold">My account</h1>
        <p className="text-sm text-gray-500">
          Manage your details, addresses and coupons.
        </p>

        <div className="mt-6 grid items-start gap-6 md:grid-cols-[16rem_1fr]">
          <nav className="space-y-1 rounded-xl bg-white p-3">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end
                className={({ isActive }) =>
                  `block rounded-lg px-4 py-3 text-sm ${isActive ? "bg-green-50 font-semibold text-brand" : "text-gray-500"}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            {/* hover: mouse is over it; active: being pressed */}
            <button
              onClick={signOut}
              className="block w-full cursor-pointer rounded-lg px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50 hover:font-semibold active:bg-red-100"
            >
              Sign out
            </button>
          </nav>

          <main>
            {error && <p className="text-sm text-red-600">{error}</p>}
            {user && <Outlet context={{ user, setUser }} />}
          </main>
        </div>
      </div>
    </div>
  );
}

export default AccountLayout;
