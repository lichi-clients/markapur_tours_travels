
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Plane, Lock, Mail } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const AdminLogin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login(email, password);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">

        <div className="hidden md:flex flex-col justify-between bg-slate-950 text-white p-10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <img
              src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1000"
              alt="Travel scenery"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute inset-0 bg-slate-950/60" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="bg-orange-500 p-3 rounded-xl">
                <Plane size={25} />
              </div>
              <div>
                <h2 className="font-bold text-lg">MARKAPUR</h2>
                <p className="text-xs tracking-widest text-slate-300">
                  TOURS & TRAVEL
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10">
            <p className="text-orange-400 font-semibold mb-3">
              ADMINISTRATION PORTAL
            </p>
            <h1 className="text-4xl font-bold leading-tight mb-4">
              Manage Journeys.
              <br />
              Create Memories.
            </h1>
            <p className="text-slate-200 leading-relaxed">
              Manage tour packages, destinations, customer bookings
              and travel inquiries from one place.
            </p>
          </div>

          <p className="relative z-10 text-xs text-slate-300">
            © 2026 MARKAPUR TOURS AND TRAVEL SERVICES
          </p>
        </div>

        <div className="p-7 sm:p-12 flex flex-col justify-center">
          <div className="md:hidden flex items-center gap-2 mb-8">
            <Plane className="text-orange-500" size={28} />
            <span className="font-bold text-slate-900">MARKAPUR TRAVELS</span>
          </div>

          <div className="mb-8">
            <p className="text-orange-500 font-semibold text-sm mb-2">
              WELCOME BACK
            </p>
            <h2 className="text-3xl font-bold text-slate-900">
              Admin Login
            </h2>
            <p className="text-slate-500 mt-2">
              Sign in to manage your travel business.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter admin email"
                  className="w-full border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full border border-slate-200 rounded-xl py-3.5 pl-12 pr-12 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition"
            >
              {loading ? "Signing in..." : "Sign In to Dashboard"}
            </button>
          </form>

          <p className="text-center text-xs text-slate-400 mt-8">
            Secure Admin Access · MARKAPUR TRAVELS
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
