import { useState } from "react";
import PageWrapper from "../components/PageWrapper.jsx";

export default function Dashboard() {
  const [formData, setFormData] = useState({
    skills: "",
    interests: "",
    education: "",
    goals: ""
  });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <PageWrapper>
      <div className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-20 
        bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="w-full max-w-[1600px] bg-slate-800 bg-opacity-80 backdrop-blur-md 
          shadow-2xl rounded-3xl p-16 md:p-24 transform transition duration-500 hover:scale-105 hover:shadow-3xl">
          <h2 className="text-6xl md:text-7xl font-extrabold text-center text-indigo-400 mb-16">
            Career Guidance Form
          </h2>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {["skills", "interests", "education", "goals"].map(field => (
              <div key={field} className="flex flex-col">
                <label className="text-gray-300 font-semibold mb-4 capitalize text-lg md:text-xl">{field}</label>
                <input
                  type="text"
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  placeholder={`Enter your ${field}`}
                  className="w-full p-6 border border-slate-700 rounded-3xl bg-slate-900 text-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-300 text-lg"
                />
              </div>
            ))}

            <div className="col-span-1 md:col-span-2">
              <button className="w-full bg-gradient-to-r from-indigo-600 to-indigo-500 
                hover:from-indigo-700 hover:to-indigo-600 text-white font-bold py-5 rounded-3xl 
                shadow-lg text-xl transition duration-300 transform hover:scale-105">
                Get AI Suggestion
              </button>
            </div>
          </form>
        </div>
      </div>
    </PageWrapper>
  );
}
