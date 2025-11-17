// file: components/Chat.js
import { useEffect, useRef, useState } from "react";
import { buildPrompt } from "../lib/chatPrompt";
import { useProjects } from "../context/ProjectContext";

export default function Chat({ mode = "general", plane = "externo", projectId = null }) {
  const { projects } = useProjects();
  const project = projects.find((p) => p.id === projectId) || null;

  const [messages, setMessages] = useState([
    {
      id: "sys-1",
      role: "assistant",
      text:
        mode === "guia"
          ? "Estoy aquí. Cuéntame qué te pesa o qué decisión tienes frente a ti, y avanzamos juntos."
          : "Estoy listo. Dime en una frase qué quieres clarificar o construir ahora mismo."
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesRef = useRef(null);

  useEffect(() => {
    if (!messagesRef.current) return;
    messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
  }, [messages, loading]);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;
    const userMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const prompt = buildPrompt({
        mode,
        plane,
        projectName: project?.name,
        userMessage: trimmed
      });

      const res = await fetch("https://api.solyontechnologies.com/chat-lite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: prompt,
          model: "phi3:mini"
        })
      });

      const data = await res.json();
      const replyText =
        data && data.reply
          ? data.reply
          : "He recibido tu mensaje, pero no pude procesar una respuesta coherente. Inténtalo de nuevo o formula la pregunta de otra forma.";

      const aiMsg = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: replyText
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      const errMsg = {
        id: `err-${Date.now()}`,
        role: "assistant",
        text:
          "Hubo un problema al conectar con el motor de ARCANUM. Verifica la conexión e inténtalo de nuevo."
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-messages" ref={messagesRef}>
        {messages.map((m) => (
          <div
            key={m.id}
            className={`chat-message ${m.role === "user" ? "user" : "assistant"}`}
          >
            {m.text}
          </div>
        ))}
        {loading && (
          <div className="chat-message assistant">
            ARCANUM está escuchando tu universo…
          </div>
        )}
      </div>
      <div className="chat-input-bar">
        <div style={{ display: "flex", gap: 8 }}>
          <input
            className="input"
            placeholder="Escribe aquí tu pensamiento..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="btn" onClick={handleSend} disabled={loading}>
            Enviar →
          </button>
        </div>
        <div className="spacer-sm" />
        <div className="text-center small" style={{ opacity: 0.75 }}>
          Toda palabra es un pulso del alma.
        </div>
      </div>
    </div>
  );
}
