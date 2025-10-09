import { useState } from "react";
import { motion } from "framer-motion";
import PageWrapper from "../components/PageWrapper.jsx";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = e => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages([...messages, { text: input, sender: "user" }]);
    setInput("");
    // Here you can add AI response logic later
    setTimeout(() => {
      setMessages(prev => [...prev, { text: "This is an AI response 🤖", sender: "ai" }]);
    }, 800);
  };

  return (
    <PageWrapper>
      <div className="min-h-screen w-full flex flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-5xl mx-auto flex flex-col h-full bg-slate-800 bg-opacity-80 backdrop-blur-md shadow-2xl rounded-3xl p-6 md:p-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-indigo-400 mb-6 text-center">
            Chat
          </h2>
          {/* Chat messages */}
          <div className="flex-1 overflow-y-auto mb-6 flex flex-col gap-3">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`p-4 rounded-2xl max-w-[80%] ${
                  msg.sender === "user"
                    ? "bg-indigo-600 text-white self-end"
                    : "bg-gray-700 text-gray-100 self-start"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input */}
          <form onSubmit={sendMessage} className="flex gap-3">
            <input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={e => setInput(e.target.value)}
              className="flex-1 p-4 rounded-3xl bg-slate-900 text-gray-100 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-lg"
            />
            <button
              type="submit"
              className="px-6 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-3xl font-bold text-lg transition duration-300"
            >
              Send
            </button>
          </form>
        </motion.div>
      </div>
    </PageWrapper>
  );
}
