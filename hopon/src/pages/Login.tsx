import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);
      await login(email, password);
      toast.success("Welcome back 🚀");
      navigate("/feed");
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-aurora text-white">
      <div className="glass-card p-8 w-full max-w-sm auth-glow">
        <h2 className="text-2xl font-semibold mb-6">Login</h2>

        <input
          className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 mb-4"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 mb-4"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full btn-shimmer py-3 rounded-xl font-medium"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-sm mt-4 text-center">
          No account?{" "}
          <Link to="/register" className="text-accent">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
