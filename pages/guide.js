// pages/guide.js
import { useState } from "react";
import { useRouter } from "next/router";
import Layout from "../components/Layout";
import { useProjects } from "../context/ProjectContext";

export default function GuidePage() {
  const router = useRouter();
  const { projectId } = router.query;
  const { projects } = useProjects();

  const project = projects.find((p) => p.id === projectId);

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const backHref = projectId ? `/workspace/${projectId}` : "/plane/external";

const sendMessage = async () => {
  if (!input.trim()) return;

  const userMsg = { role: "user", content: input };
  setMessages((prev) => [...prev, userMsg]);
  setInput("");

  try {
    const res = await fetch("https://api.solyontechnologies.com/chat-lite", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        input,
        model: "phi3:mini",
        mode: "guia",
        plane: "interno",
        projectId: projectId || null,
      }),
    });

    const data = await res.json();
    const reply =
      data.reply ||
      "Estoy aquí. Respira, siente lo que pasa y observa qué parte de ti pide atención.";

    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: reply },
    ]);
  } catch (err) {
    console.error(err);
    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content:
          "No pude traer la respuesta ahora mismo, pero tu pregunta ya activó el proceso.",
      },
    ]);
  }
};

  return (
    <Layout showBack backHref={backHref} backLabel="Volver">
      <main className="guide-root">
        <div className="guide-wrapper">
          {/* TEXTO GUÍA SUPERIOR */}
          <div className="guide-heading">
            Soy tu guía. No te diré qué hacer.
            <br />
            Te mostraré lo que ya sabes.
          </div>

          {/* FIGURA / ROSTRO ETÉREO */}
          <div className="guide-face">
            <div className="guide-face-inner" />
            <div className="guide-face-line" />
            <div className="guide-face-arc" />
          </div>

          {/* MENSAJES (SIN EJEMPLOS FIJOS) */}
          <div className="guide-messages">
            {messages.length === 0 && (
              <div className="guide-placeholder">
                El universo te escucha. Cuando hables, la luz responderá.
              </div>
            )}

            {messages.map((m, i) => (
              <div
                key={i}
                className={
                  m.role === "user"
                    ? "guide-bubble guide-bubble-user"
                    : "guide-bubble guide-bubble-ai"
                }
              >
                {m.content}
              </div>
            ))}
          </div>

          {/* INPUT FLOTANTE + MIC */}
          <div className="guide-input-row">
            <div className="guide-input-shell">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Habla conmigo. Todo lo que digas será comprendido."
                className="guide-input"
              />
              <button
                type="button"
                onClick={sendMessage}
                className="guide-mic-button"
              >
                🎤
              </button>
            </div>
          </div>

          {/* FRASE INFERIOR */}
          <div className="guide-footer-phrase">
            La verdadera mentoría no enseña.
            <br />
            Despierta lo que ya vive en ti.
          </div>

          {project && (
            <div className="guide-footer-project">
              Universo: <span>{project.name}</span>
            </div>
          )}
        </div>

        {/* ESTILOS LOCALES */}
        <style jsx>{`
          .guide-root {
            min-height: 100vh;
            padding: 40px 16px 60px;
            display: flex;
            justify-content: center;
            align-items: center;
            background: radial-gradient(
                circle at top,
                #50301833 0,
                transparent 55%
              ),
              radial-gradient(
                circle at bottom,
                #d6a35a22 0,
                #050505 55%
              );
          }

          .guide-wrapper {
            width: 100%;
            max-width: 900px;
            text-align: center;
            color: #f8e7c0;
          }

          .guide-heading {
            font-size: 22px;
            line-height: 1.4;
            font-weight: 500;
            margin-bottom: 30px;
          }

          .guide-face {
            margin: 0 auto 32px;
            width: 230px;
            height: 270px;
            border-radius: 50% / 60%;
            background: radial-gradient(
                circle at 50% 15%,
                #fffde8dd 0,
                #f8d49b44 32%,
                transparent 70%
              ),
              radial-gradient(
                circle at 50% 80%,
                #f4b35e44 0,
                transparent 60%
              );
            position: relative;
            box-shadow: 0 0 40px rgba(250, 205, 120, 0.28);
            animation: haloPulse 6s ease-in-out infinite;
          }

          .guide-face-inner {
            position: absolute;
            inset: 22% 18% 20%;
            border-radius: 50% / 60%;
            border: 1px solid rgba(255, 232, 180, 0.5);
            box-shadow: 0 0 18px rgba(255, 240, 200, 0.4),
              inset 0 0 18px rgba(180, 120, 60, 0.5);
            animation: haloInnerGlow 5s ease-in-out infinite;
          }

          .guide-face-line {
            position: absolute;
            top: 38%;
            left: 50%;
            width: 4px;
            height: 46px;
            transform: translateX(-50%);
            background: linear-gradient(
              to bottom,
              #fffbe7,
              rgba(255, 238, 190, 0)
            );
          }

          .guide-face-arc {
            position: absolute;
            top: 34%;
            left: 50%;
            width: 70px;
            height: 36px;
            transform: translateX(-50%);
            border-radius: 50%;
            border-top: 1px solid rgba(255, 230, 180, 0.85);
          }

          .guide-messages {
            max-width: 680px;
            margin: 0 auto 30px;
            display: flex;
            flex-direction: column;
            gap: 14px;
          }

          .guide-placeholder {
            font-size: 14px;
            opacity: 0.7;
            color: #f5d9a0;
          }

          .guide-bubble {
            padding: 14px 20px;
            border-radius: 999px;
            font-size: 14px;
            max-width: 100%;
            box-shadow: 0 0 18px rgba(248, 205, 128, 0.35),
              inset 0 0 6px rgba(0, 0, 0, 0.4);
          }

          .guide-bubble-user {
            align-self: flex-start;
            background: linear-gradient(135deg, #1b140f, #2a2018);
            color: #f9f4e6;
            border: 1px solid rgba(244, 207, 140, 0.5);
          }

          .guide-bubble-ai {
            align-self: flex-end;
            background: linear-gradient(135deg, #f4c978, #f0b85c);
            color: #3a220c;
            border: 1px solid rgba(110, 70, 30, 0.6);
          }

          .guide-input-row {
            max-width: 720px;
            margin: 0 auto;
          }

          .guide-input-shell {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 6px;
            border-radius: 999px;
            border: 1px solid rgba(244, 207, 140, 0.7);
            background: linear-gradient(
              180deg,
              rgba(10, 8, 6, 0.9),
              rgba(12, 10, 8, 0.96)
            );
            box-shadow: 0 0 20px rgba(244, 200, 120, 0.3),
              inset 0 0 12px rgba(0, 0, 0, 0.7);
          }

          .guide-input {
            flex: 1;
            border: none;
            outline: none;
            background: transparent;
            color: #fef7e2;
            font-size: 14px;
            padding: 6px 14px 6px 18px;
          }

          .guide-mic-button {
            border: none;
            outline: none;
            border-radius: 999px;
            background: radial-gradient(
              circle at 30% 0,
              #fff2c0,
              #f3b75b 55%,
              #d8943a
            );
            color: #3b1f07;
            cursor: pointer;
            padding: 10px 14px;
            display: flex;
            align-items: center;
            justifyContent: center;
            font-size: 16px;
          }

          .guide-footer-phrase {
            margin-top: 26px;
            font-size: 13px;
            color: #f3d9a0;
            opacity: 0.85;
          }

          .guide-footer-project {
            margin-top: 10px;
            font-size: 11px;
            opacity: 0.7;
          }

          .guide-footer-project span {
            font-weight: 500;
          }

          @keyframes haloPulse {
            0% {
              transform: scale(1);
              box-shadow: 0 0 30px rgba(250, 205, 120, 0.32);
            }
            50% {
              transform: scale(1.03);
              box-shadow: 0 0 55px rgba(250, 215, 140, 0.6);
            }
            100% {
              transform: scale(1);
              box-shadow: 0 0 30px rgba(250, 205, 120, 0.32);
            }
          }

          @keyframes haloInnerGlow {
            0% {
              opacity: 0.85;
            }
            50% {
              opacity: 1;
            }
            100% {
              opacity: 0.85;
            }
          }

          @media (max-width: 768px) {
            .guide-heading {
              font-size: 18px;
            }
            .guide-face {
              width: 200px;
              height: 240px;
            }
          }
        `}</style>
      </main>
    </Layout>
  );
}
