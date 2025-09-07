
export function Button({ children, onClick }) {
  return (
    <button onClick={onClick} className="bg-rose-600 text-white px-4 py-2 rounded hover:bg-rose-700 transition">
      {children}
    </button>
  );
}
