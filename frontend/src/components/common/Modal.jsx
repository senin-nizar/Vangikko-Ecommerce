function Modal({ title, onClose, children }) {
  return (
    // fixed inset-0 covers the whole screen; bg-black/40 dims the page
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="max-h-full w-full max-w-lg overflow-y-auto rounded-xl bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button onClick={onClose} aria-label="Close" className="cursor-pointer text-xl">×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default Modal;