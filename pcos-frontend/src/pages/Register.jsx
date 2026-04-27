import { useState } from "react";
import { registerUser } from "../api/api";
import { useNavigate, Link } from "react-router-dom"; // Import Link and useNavigate

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate(); // Initialize navigate

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear previous errors
    try {
      const res = await registerUser({ name, email, password });
      
      // Store token and redirect to dashboard
      localStorage.setItem("token", res.data.token);
      
      // Force a page refresh or navigate to dashboard
      // If using the App.jsx I gave you, navigate will trigger the route change
      navigate("/dashboard");
      window.location.reload(); // Ensures App.jsx re-checks localStorage
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md space-y-6 border border-gray-100"
      >
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-purple-700">Create Account</h2>
          <p className="text-gray-500 mt-2">Join the PCOS Health Tracker</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm text-center">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition-all"
            required
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition-all"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border w-full px-4 py-3 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition-all"
            required
          />
        </div>

        <button className="bg-purple-600 text-white w-full py-3 rounded-lg font-bold hover:bg-purple-700 transform hover:scale-[1.01] transition-all shadow-md">
          Register
        </button>

        <p className="text-sm text-center text-gray-600">
          Already have an account?{" "}
          <Link
            to="/"
            className="text-purple-600 font-bold hover:underline"
          >
            Login here
          </Link>
        </p>
      </form>
    </div>
  );
}