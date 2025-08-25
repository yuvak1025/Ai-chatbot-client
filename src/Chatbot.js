import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const sendMessage = async () => {
    if (!input) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTyping(true); // Show typing animation

    try {
      const res = await axios.post("http://localhost:5000/api/chat", {
        message: input,
      });

      setTimeout(() => {
        const botMsg = { sender: "bot", text: res.data.reply };
        setMessages((prev) => [...prev, botMsg]);
        setTyping(false);
      }, 1000); // simulate typing delay
    } catch (err) {
      console.error("Frontend Error:", err.response?.data || err.message);

      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            sender: "error",
            text:
              err.response?.data?.details ||
              err.response?.data?.error ||
              "⚠️ Server error. Try again.",
          },
        ]);
        setTyping(false);
      }, 1000);
    }
  };

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4 text-center text-xl font-bold">
          🤖 AI Chatbot
        </div>

        {/* Chat Window */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.sender === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`px-4 py-2 rounded-lg max-w-xs text-sm break-words
                  ${
                    msg.sender === "user"
                      ? "bg-blue-500 text-white rounded-br-none"
                      : msg.sender === "error"
                      ? "bg-red-500 text-white rounded-bl-none"
                      : "bg-gray-200 text-gray-800 rounded-bl-none"
                  }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="px-4 py-2 rounded-lg max-w-xs text-sm bg-gray-200 text-gray-800 rounded-bl-none animate-pulse">
                🤖 Bot is typing...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 border-t flex items-center gap-2">
          <input
            type="text"
            value={input}
            placeholder="Type a message..."
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            className="flex-1 border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={sendMessage}
            className="bg-blue-500 text-white px-4 py-2 rounded-full hover:bg-blue-600 transition"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default Chatbot;
