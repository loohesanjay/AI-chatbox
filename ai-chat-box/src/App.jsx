import { useState } from "react";
import "./index.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);

  const sendMessage = () => {
    if (input === "") return;

    const userMessage = { sender: "user", text: input };
    const typingMessage = { sender: "ai", text: "AI is typing..." };

    // Add user message + AI typing together
    setMessages((prev) => [...prev, userMessage, typingMessage]);
    setInput("");

    // Simulate AI response after 1.5 seconds
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.text === "AI is typing..."
            ? { sender: "ai", text: "Hello! Good to see you sir 😎" }
            : msg
        )
      );
    }, 1500);
  };

  return (
    <>
      {/* CHAT BOX */}
      {open && (
        <div className="chat-container">
          <h2>AI Chat Box</h2>

          <div className="chat-box">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`${msg.sender} ${
                  msg.text === "AI is typing..." ? "typing" : ""
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          <div className="input-area">
            <input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}

      {/* FLOATING CHAT ICON */}
      <div className="bot-icon" onClick={() => setOpen(!open)}>
        💬
      </div>
    </>
  );
}

export default App;
