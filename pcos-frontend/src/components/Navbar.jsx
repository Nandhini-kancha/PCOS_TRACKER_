export default function Navbar({ user, onLogout }) {
  return (
    <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h2 className="text-xl font-bold">Welcome, {user}</h2>
      <button
        onClick={onLogout}
        className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
      >
        Logout
      </button>
    </header>
  );
}