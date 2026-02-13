import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Register() {
  const { register, login } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      toast.error("All fields are required");
      return;
    }

    try {
      setLoading(true);

      // Register user
      await register(name, email, password);

      // Auto-login after register
      await login(email, password);

      toast.success("Account created 🎉");
      navigate("/feed");
    } catch (err: any) {
      toast.error(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-aurora text-white">
      <div className="glass-card p-8 w-full max-w-sm auth-glow">
        <h2 className="text-2xl font-semibold mb-6">
          Create Account
        </h2>

        <input
          className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 mb-4"
          placeholder="Full Name"
          onChange={(e) => setName(e.target.value)}
        />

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
          onClick={handleRegister}
          disabled={loading}
          className="w-full btn-shimmer py-3 rounded-xl font-medium"
        >
          {loading ? "Creating account..." : "Sign Up"}
        </button>

        <p className="text-sm mt-4 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-accent">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
