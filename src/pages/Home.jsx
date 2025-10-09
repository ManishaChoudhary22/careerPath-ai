import { Link } from "react-router-dom";
import PageWrapper from "../components/PageWrapper.jsx";

export default function Home() {
  return (
    <PageWrapper>
      <div className="min-h-screen w-full flex flex-col justify-center items-center px-6 py-20 
        bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="w-full max-w-[1600px] bg-slate-800 bg-opacity-80 backdrop-blur-md shadow-2xl rounded-3xl p-16 md:p-24 transform transition duration-500 hover:scale-105 hover:shadow-3xl text-center">
          <h1 className="text-6xl md:text-7xl font-extrabold text-indigo-400 mb-10 drop-shadow-lg">
            Welcome to CareerPath.AI
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-12 leading-relaxed">
            Discover AI-powered career suggestions tailored to your skills, interests, and goals.
          </p>
          <Link
            to="/login"
            className="inline-block bg-gradient-to-r from-indigo-600 to-indigo-500 
              hover:from-indigo-700 hover:to-indigo-600 text-white font-bold py-5 px-12 
              rounded-3xl shadow-lg text-xl transition duration-300 transform hover:scale-105"
          >
            Get Started
          </Link>
        </div>
      </div>
    </PageWrapper>
  );
}
