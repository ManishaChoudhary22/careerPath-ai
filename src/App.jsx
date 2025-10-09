import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Suggestions from "./pages/Suggestions.jsx";
import Chat from "./pages/Chat.jsx";

function App() {
  const location = useLocation();

  return (
    <>
      <Navbar />
      <AnimatePresence exitBeforeEnter>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />           {/* Landing page */}
          <Route path="/login" element={<Login />} />     {/* Login page */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/suggestions" element={<Suggestions />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;
