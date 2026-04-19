import { useState, useRef, useEffect } from "react";
import { Sidebar } from "../components";
import { mockConversations } from "../data/mockData";
import { FiSend, FiMoreVertical } from "react-icons/fi";

export default function Messages() {
  const [conversations, setConversations] = useState(mockConversations);
  const [activeId, setActiveId] = useState(1);
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef(null);

  const active = conversations.find((c) => c.id === activeId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [active?.messages]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg = {
      id: Date.now(),
      sender: "me",
      text: inputText.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId
          ? { ...c, messages: [...c.messages, newMsg], lastMessage: newMsg.text, lastTime: newMsg.time }
          : c
      )
    );
    setInputText("");

    // Simulate reply
    setTimeout(() => {
      const reply = {
        id: Date.now() + 1,
        sender: "them",
        text: getAutoReply(inputText),
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeId
            ? { ...c, messages: [...c.messages, reply], lastMessage: reply.text, lastTime: reply.time }
            : c
        )
      );
    }, 1200);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div style={{ flex: 1, display: "flex", height: "100vh", overflow: "hidden" }}>
        {/* Chat list */}
        <div className="chat-list">
          <div style={{ padding: "20px 20px 14px", borderBottom: "1px solid var(--cc-border)" }}>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.1rem", fontWeight: 700, margin: 0 }}>Messages</h2>
          </div>
          {conversations.map((c) => (
            <div
              key={c.id}
              className={`chat-list-item ${activeId === c.id ? "active" : ""}`}
              onClick={() => setActiveId(c.id)}
            >
              <div className="d-flex align-items-center gap-3">
                <div className="position-relative">
                  <div className="avatar-circle">{c.user.avatar}</div>
                  {c.user.online && (
                    <span className="online-dot" style={{ position: "absolute", bottom: 0, right: 0, border: "2px solid var(--cc-surface)" }} />
                  )}
                </div>
                <div className="flex-grow-1 min-width-0">
                  <div className="d-flex justify-content-between align-items-center">
                    <span style={{ fontWeight: 600, fontSize: "0.88rem" }}>{c.user.name}</span>
                    <span style={{ fontSize: "0.72rem", color: "var(--cc-muted)" }}>{c.lastTime}</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mt-1">
                    <span style={{
                      fontSize: "0.78rem", color: "var(--cc-muted)",
                      overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 160,
                    }}>
                      {c.lastMessage}
                    </span>
                    {c.unread > 0 && (
                      <span style={{
                        background: "#6c63ff", color: "white", borderRadius: "100px",
                        fontSize: "0.65rem", fontWeight: 700, padding: "2px 7px", marginLeft: 4,
                      }}>
                        {c.unread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Chat panel */}
        {active ? (
          <div className="chat-panel">
            {/* Chat header */}
            <div style={{
              padding: "16px 24px", borderBottom: "1px solid var(--cc-border)",
              background: "var(--cc-surface)", display: "flex", alignItems: "center", justifyContent: "space-between",
            }}>
              <div className="d-flex align-items-center gap-3">
                <div className="position-relative">
                  <div className="avatar-circle">{active.user.avatar}</div>
                  {active.user.online && (
                    <span className="online-dot" style={{ position: "absolute", bottom: 0, right: 0, border: "2px solid var(--cc-surface)" }} />
                  )}
                </div>
                <div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.95rem" }}>{active.user.name}</div>
                  <div style={{ fontSize: "0.75rem", color: active.user.online ? "#00d4aa" : "var(--cc-muted)" }}>
                    {active.user.online ? "● Online" : "Offline"}
                  </div>
                </div>
              </div>
              <button style={{ background: "none", border: "none", color: "var(--cc-muted)", cursor: "pointer" }}>
                <FiMoreVertical />
              </button>
            </div>

            {/* Messages */}
            <div className="chat-messages" style={{ background: "var(--cc-bg)" }}>
              {active.messages.map((msg) => (
                <div key={msg.id} className={`d-flex flex-column ${msg.sender === "me" ? "align-items-end" : "align-items-start"}`}>
                  <div className={`message-bubble ${msg.sender === "me" ? "mine" : "theirs"}`}>
                    {msg.text}
                  </div>
                  <span style={{ fontSize: "0.7rem", color: "var(--cc-muted)", marginTop: 4, marginLeft: 4, marginRight: 4 }}>
                    {msg.time}
                  </span>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={sendMessage} className="chat-input-area">
              <input
                className="cc-input form-control"
                placeholder={`Message ${active.user.name}...`}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                style={{ flex: 1 }}
              />
              <button
                type="submit"
                style={{
                  background: "linear-gradient(135deg, #6c63ff, #8b83ff)",
                  border: "none", color: "white", width: 42, height: 42,
                  borderRadius: "50%", cursor: "pointer", display: "flex",
                  alignItems: "center", justifyContent: "center",
                  boxShadow: "0 4px 14px rgba(108,99,255,0.4)",
                  flexShrink: 0,
                }}
                disabled={!inputText.trim()}
              >
                <FiSend size={16} />
              </button>
            </form>
          </div>
        ) : (
          <div className="flex-grow-1 d-flex align-items-center justify-content-center" style={{ color: "var(--cc-muted)" }}>
            Select a conversation
          </div>
        )}
      </div>
    </div>
  );
}

const replies = [
  "That sounds great! Let's schedule a quick call to discuss further.",
  "I'm definitely interested. What's the tech stack you're planning to use?",
  "Sure, I'll take a look at the repo and get back to you.",
  "Sounds good! When do you want to start?",
  "I've been thinking about a similar approach. Let me share some resources.",
  "That works for me! I can start contributing this weekend.",
];

function getAutoReply(msg) {
  return replies[Math.floor(Math.random() * replies.length)];
}
