import PageWrapper from "../components/PageWrapper.jsx";

const mockData = [
  {
    title: "Frontend Developer",
    why: "You enjoy building interactive UIs and visual design.",
    roadmap: ["HTML", "CSS", "JavaScript", "React"],
    resources: ["FreeCodeCamp", "MDN Docs"]
  },
  {
    title: "Data Analyst",
    why: "You love analyzing data and finding insights.",
    roadmap: ["Excel", "Python", "SQL", "Tableau"],
    resources: ["Kaggle", "DataCamp"]
  },
  {
    title: "Backend Developer",
    why: "You like system logic and API design.",
    roadmap: ["Java", "Spring Boot", "MySQL", "REST APIs"],
    resources: ["Spring Docs", "GeeksforGeeks"]
  }
];

export default function Suggestions() {
  return (
    <PageWrapper>
      <div className="min-h-screen w-full py-20 px-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <h2 className="text-6xl md:text-7xl font-extrabold text-center text-indigo-400 mb-16 drop-shadow-md">
          AI Career Suggestions
        </h2>

        <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {mockData.map((career, i) => (
            <div
              key={i}
              className="bg-slate-800 bg-opacity-80 backdrop-blur-md p-8 rounded-3xl shadow-2xl hover:shadow-3xl transition duration-500 hover:scale-105"
            >
              <h3 className="text-3xl font-bold text-indigo-300 mb-4">{career.title}</h3>
              <p className="text-gray-300 mb-6">{career.why}</p>
              <p className="font-semibold text-gray-200 mb-2">Roadmap:</p>
              <ul className="list-disc ml-5 mb-4">
                {career.roadmap.map((step, j) => <li key={j}>{step}</li>)}
              </ul>
              <p className="font-semibold text-gray-200 mb-2">Resources:</p>
              <ul className="list-disc ml-5">
                {career.resources.map((res, j) => <li key={j}>{res}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}
