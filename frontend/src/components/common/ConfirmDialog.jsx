import Modal from "./Modal";

function ConfirmDialog({ title, message, onConfirm, onCancel }) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="text-sm text-gray-600">{message}</p>
      <div className="mt-6 flex justify-end gap-3">
        <button onClick={onCancel} className="cursor-pointer rounded-lg border border-gray-300 px-4 py-2 text-sm">
          Cancel
        </button>
        <button onClick={onConfirm} className="cursor-pointer rounded-lg bg-red-600 px-4 py-2 text-sm text-white">
          Delete
        </button>
      </div>
    </Modal>
  );
}

export default ConfirmDialog;