import { Link, useOutletContext } from "react-router";
import SectionCard from "../../components/common/SectionCard";
import Input from "../../components/common/Input";

function Overview() {
  const { user } = useOutletContext(); // already loaded by AccountLayout

  // show the default address, or the first one if none is marked
  const address = user.addresses.find((a) => a.isDefault) || user.addresses[0];

  // a small helper for the links on the card titles
  const cardLink = (to, text) => (
    <Link to={to} className="text-sm font-semibold text-brand">{text}</Link>
  );

  return (
    // two columns on large screens: details on the left, wallet on the right
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
      <div className="space-y-6">
        <SectionCard title="Personal details" action={cardLink("/account/details", "Edit profile")}>
          <div className="grid gap-4 sm:grid-cols-2">
            {/* readOnly = shown, but can't be typed in */}
            <Input label="Full name" value={user.name} readOnly />
            <Input label="Email address" value={user.email} readOnly />
            <Input label="Phone number" value={user.phone || "Not added"} readOnly />
          </div>
        </SectionCard>

        <SectionCard title="Saved addresses" action={cardLink("/account/addresses", "Manage addresses")}>
          {address ? (
            <div className="text-sm">
              <p className="font-semibold uppercase">{address.label} · Default</p>
              <p className="mt-2 text-gray-500">{address.street}, {address.city}</p>
              <p className="text-gray-500">{address.state} {address.pincode}</p>
            </div>
          ) : (
            <p className="text-sm text-gray-500">No addresses yet.</p>
          )}
        </SectionCard>
      </div>

      {/* gradient card; overflow-hidden keeps the bottom row inside the rounded corners */}
<div className="overflow-hidden rounded-2xl bg-linear-to-br from-brand via-emerald-700 to-emerald-500 text-white shadow-lg">
  {/* top row: round icon on the left, text on the right */}
  <div className="flex items-center gap-4 p-5">
    
    <div>
      <p className="text-xs font-semibold uppercase text-lime-btn">Wallet balance</p>
      <p className="mt-1 text-sm">Available for your next order</p>
    </div>
  </div>

  {/* bottom row: the top border draws the divider line */}
  <div className="flex items-center justify-between border-t border-white/20 bg-white/10 px-5 py-4">
    <p className="text-sm text-white/80">Balance</p>
    <p className="text-2xl font-bold">₹ 0.00</p>
  </div>

        <Link to="/account/orders" className="block rounded-xl bg-white m-2 mt-6 p-4 text-sm font-semibold text-brand">
          View order history →
        </Link>
      </div>
    </div>
  );
}

export default Overview;