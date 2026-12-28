import { useState } from "react";
import { useOutletContext } from "react-router";
import api from "../../services/api";
import SectionCard from "../../components/common/SectionCard";
import Modal from "../../components/common/Modal";
import AddressForm from "../../components/AddressForm";

function MyAddresses() {
  const { user, setUser } = useOutletContext();
  const [editing, setEditing] = useState(null); // null = closed, {} = new, else the address
  const [error, setError] = useState("");

  // every address API returns the full list, so one function updates the screen
  const send = async (request) => {
    setError("");
    try {
      const { data } = await request();
      setUser({ ...user, addresses: data });
      setEditing(null); // closes the pop-up
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  const save = (values) =>
    send(() => editing._id
      ? api.put(`/user/address/${editing._id}`, values)
      : api.post("/user/address", values));

  const remove = (id) => {
    if (window.confirm("Delete this address?")) send(() => api.delete(`/user/address/${id}`));
  };

  const addButton = (
    <button onClick={() => setEditing({})} className="cursor-pointer text-sm font-semibold text-brand">
      + Add address
    </button>
  );

  return (
    <SectionCard title="My addresses" action={addButton}>
      {error && !editing && <p className="text-sm text-red-600">{error}</p>}
      {user.addresses.length === 0 && <p className="text-sm text-gray-500">No addresses yet.</p>}

      <div className="space-y-3">
        {user.addresses.map((a) => (
          <div key={a._id} className="rounded-lg border border-gray-200 p-4 text-sm">
            <p className="font-semibold uppercase">{a.label}{a.isDefault && " · Default"}</p>
            <p>{a.fullName}, {a.phone}</p>
            <p className="text-gray-500">{a.street}, {a.city}, {a.state} {a.pincode}</p>
            <div className="mt-2 flex gap-4 font-medium">
              <button onClick={() => setEditing(a)} className="cursor-pointer text-brand">Edit</button>
              <button onClick={() => remove(a._id)} className="cursor-pointer text-red-600">Delete</button>
              {!a.isDefault && (
                <button onClick={() => send(() => api.put(`/user/address/${a._id}`, { isDefault: true }))} className="cursor-pointer text-gray-600">
                  Set as default
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <Modal title={editing._id ? "Edit address" : "Add address"} onClose={() => { setEditing(null); setError(""); }}>
          {error && <p className="mb-3 text-sm text-red-600">{error}</p>}
          <AddressForm address={editing} onSave={save} />
        </Modal>
      )}
    </SectionCard>
  );
}

export default MyAddresses;