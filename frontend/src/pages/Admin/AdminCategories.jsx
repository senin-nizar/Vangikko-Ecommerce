import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import ConfirmDialog from "../../components/common/ConfirmDialog";


// VITE_API_URL already includes /api, so don't add it again
const API = `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/admin/category`;
const auth = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("adminToken")}` },
});
const showError = (err) => {
  // Shows the address that was called, the status code and the server's reply
  console.log(
    err.config?.url,
    err.response?.status,
    err.response?.data || err.message,
  );
  toast.error(
    err.response?.data?.message ||
      `Request failed: ${err.response?.status || err.message}`,
  );
}; // Turns the database date into "18 Jun 2025"
const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(null); // category waiting to be deleted

  // [] means this runs once, when the page opens
  useEffect(() => {
    axios
      .get(API, auth())
      .then((res) => setCategories(res.data.categories))
      .catch(showError);
  }, []);

  const handleSave = async (e) => {
    e.preventDefault(); // stops the page from reloading
    if (!form.name.trim()) return toast.error("Enter a category name");

    setSaving(true);
    try {
      const body = { name: form.name, isActive: form.isActive };

      // The form has an _id only when editing an existing category
      if (form._id) {
        const res = await axios.put(`${API}/${form._id}`, body, auth());
        // Swap the old item for the updated one, keep the rest
        setCategories((prev) =>
          prev.map((c) =>
            c._id === form._id ? res.data.category : c,
          ),
        );
        toast.success("Category updated");
      } else {
        const res = await axios.post(API, body, auth());
        setCategories((prev) => [res.data.category, ...prev]);
        toast.success("Category added");
      }
      setForm(null);
    } catch (err) {
      showError(err);
    } finally {
      setSaving(false);
    }
  };

const handleDelete = async () => {
  const cat = deleting;
  setDeleting(null); // close the dialog first
  try {
    await axios.delete(`${API}/${cat._id}`, auth());
    setCategories((prev) => prev.filter((c) => c._id !== cat._id));
    toast.success("Category deleted");
  } catch (err) {
    showError(err);
  }
};

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Category management</h1>
          <p className="text-sm text-gray-500">
            Organise what customers see in the store.
          </p>
        </div>
        <button
          onClick={() => setForm({ name: "", isActive: true })}
          className="cursor-pointer rounded-md bg-[#b8e96b] px-8 py-2 text-sm font-semibold"
        >
          + Add category
        </button>
      </div>

      {form && (
        <form
          onSubmit={handleSave}
          className="mb-4 flex items-center gap-3 rounded-xl bg-white p-4"
        >
          <input
            autoFocus
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Category name"
            className="flex-1 rounded border px-3 py-2"
          />
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              className="h-4 w-4 cursor-pointer accent-[#07544f]" // accent- colours the tick box
            />
            Visible
          </label>
          <button
            disabled={saving}
            className="cursor-pointer rounded bg-[#07544f] px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save"}
          </button>
          {/* type="button" stops Cancel from submitting the form */}
          <button
            type="button"
            onClick={() => setForm(null)}
            className="cursor-pointer rounded px-4 py-2 text-sm active:bg-red-600 active:text-white hover:bg-red-600 hover:text-white"
          >
            Cancel
          </button>
        </form>
      )}

      <div className="overflow-x-auto rounded-xl bg-white p-4">
        <h2 className="mb-4 font-bold">All categories</h2>
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase text-gray-500">
            <tr className="bg-[#f4f6f5]">
              {["Category", "Products", "Visibility", "Updated", "Actions"].map(
                (title) => (
                  <th key={title} className="px-3 py-3">
                    {title}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat._id} className="border-b last:border-0">
                <td className="px-3 py-3 font-semibold">{cat.name}</td>
                <td className="px-3">—</td>
                <td className="px-3">
                  {/* green badge if visible, grey if hidden */}
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      cat.isActive
                        ? "bg-[#eaf6df]"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {cat.isActive ? "Visible" : "Hidden"}
                  </span>
                </td>
                <td className="px-3">{formatDate(cat.updatedAt)}</td>
                <td className="px-3">
                  <button
                    onClick={() => setForm(cat)}
                    className="cursor-pointer"
                  >
                    Edit
                  </button>
                  <span className="mx-2">·</span>
                  <button onClick={() => setDeleting(cat)} className="cursor-pointer">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {categories.length === 0 && (
          <p className="py-6 text-center text-gray-500">No categories yet</p>
        )}
      </div>
      {/* shown only while a category is waiting to be deleted */}
{deleting && (
  <ConfirmDialog
    title="Delete category?"
    message={`"${deleting.name}" will be removed permanently.`}
    onConfirm={handleDelete}
    onCancel={() => setDeleting(null)}
  />
)}
    </div>
  );
}
