import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PageWrapper from "../components/PageWrapper.jsx";

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    console.log("Login data:", formData);
    navigate("/dashboard"); // redirect after login
  };

  return (
    <PageWrapper>
      <div className="min-h-screen w-full flex items-center justify-center
        bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* Full-width, edge-to-edge card */}
        <div className="w-full h-full flex items-center justify-center bg-slate-800 bg-opacity-80 backdrop-blur-md shadow-2xl">
          <div className="w-full max-w-5xl mx-4 md:mx-12 lg:mx-20 xl:mx-32 p-16 md:p-24 rounded-3xl transform transition duration-500 hover:scale-105 hover:shadow-3xl">
            <h2 className="text-5xl md:text-6xl font-extrabold text-center text-indigo-400 mb-12">
              Login
            </h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div className="flex flex-col">
                <label className="text-gray-300 font-semibold mb-3 text-xl">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full p-5 rounded-3xl bg-slate-900 text-gray-100 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-300 text-lg"
                  required
                />
              </div>
              <div className="flex flex-col">
                <label className="text-gray-300 font-semibold mb-3 text-xl">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full p-5 rounded-3xl bg-slate-900 text-gray-100 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-300 text-lg"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 text-white font-bold py-5 rounded-3xl shadow-lg text-2xl transition duration-300 transform hover:scale-105"
              >
                Login
              </button>
            </form>
            <p className="text-gray-300 mt-8 text-center text-lg">
              Don’t have an account?{" "}
              <Link to="/" className="text-indigo-400 hover:text-indigo-300 font-semibold">Sign Up</Link>
            </p>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
