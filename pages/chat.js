// pages/chat.js
import { useState } from "react";
import Layout from "../components/Layout";
import { useRouter } from "next/router";
import { useProjects } from "../context/ProjectContext";

export default function ChatPage() {
  const router = useRouter();
  const { mode = "general", plane = "externo", projectId, fromWizard } =
    router.query;

  const { projects } = useProjects();
  const project = projects.find((p) => p.id === projectId);

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [showProjects, setShowProjects] = useState(false);

  const titleMap = {
    intencion: "Intención del Proyecto",
    impacto: "Impacto y Valor",
    firma: "Firma del Creador",
    estructura: "Estructura Viva",
    crono: "Crono Consciente",
    vision: "Visión",
    mentor: "Mentoría",
    ecos: "Ecos del Proyecto",
    continuar: "Continuar Desarrollando",
    guia: "Guía Personal",
    general: "Diálogo con ARCANUM",
  };

  const title = titleMap[mode] || titleMap.general;

  const backHref = (() => {
    if (fromWizard === "1") return `/projects/new/wizard`;
    if (projectId) return `/workspace/${projectId}`;
    return "/plane/external";
  })();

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
        mode,
        plane,
        projectId: projectId || null,
      }),
    });

    const data = await res.json();
    const reply = data.reply || "Arcanum está procesando tu universo.";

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
          "No pude conectar con el núcleo en este momento. Intenta de nuevo en unos segundos.",
      },
    ]);
  }
};


  return (
    <Layout showBack backHref={backHref} backLabel="Volver">
      <main style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* CABECERA */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: 20,
          }}
        >
          <div>
            <h1 style={{ textTransform: "none" }}>{title}</h1>
            {project && (
              <>
                <div className="spacer-sm" />
                <div className="badge">Proyecto: {project.name}</div>
              </>
            )}
          </div>

          <button
            className="btn-secondary"
            style={{ fontSize: 11 }}
            onClick={() => setShowProjects((s) => !s)}
          >
            {showProjects ? "← Volver al diálogo" : "Abrir carpeta de proyectos"}
          </button>
        </div>

        {/* ZONA PRINCIPAL */}
        {showProjects ? (
          <div className="split-layout">
            <ChatUI messages={messages} input={input} setInput={setInput} sendMessage={sendMessage} />
            <ProjectPanel projects={projects} currentProjectId={projectId || null} />
          </div>
        ) : (
          <ChatUI messages={messages} input={input} setInput={setInput} sendMessage={sendMessage} />
        )}

        {/* BOTÓN PARA ABRIR CARPETAS */}
        {!showProjects && (
          <div className="text-center" style={{ marginTop: 30 }}>
            <button
              className="btn-secondary"
              style={{ fontSize: 11 }}
              onClick={() => setShowProjects(true)}
            >
              Abrir carpeta de proyectos
            </button>
          </div>
        )}
      </main>
    </Layout>
  );
}

/* ===========================
   CHAT UI PREMIUM – ARCANUM
=========================== */

function ChatUI({ messages, input, setInput, sendMessage }) {
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "60px",
      }}
    >
      {/* LOGO ARCANUM */}
      <div style={{ marginBottom: "40px" }}>
        <img
          src="/solyon-arcanum-logo.png"
          alt="ARCANUM"
          style={{
            width: "140px",
            opacity: 0.9,
            filter: "drop-shadow(0px 0px 6px rgba(255, 200, 100, 0.35))",
          }}
        />
      </div>

      {/* BODY DEL CHAT */}
      <div
        style={{
          width: "100%",
          maxWidth: "850px",
          minHeight: "320px",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {messages.length === 0 && (
          <div
            style={{
              textAlign: "center",
              marginTop: "40px",
              color: "#C9A86B",
              fontSize: "16px",
              opacity: 0.7,
            }}
          >
            El universo te escucha…
          </div>
        )}

        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              alignSelf: m.role === "user" ? "flex-end" : "flex-start",
              background: m.role === "user" ? "#FFD36B11" : "#FFFFFF08",
              border: "1px solid #FFD36B33",
              padding: "12px 16px",
              borderRadius: "14px",
              maxWidth: "80%",
              color: "#fff",
              fontSize: "14px",
              backdropFilter: "blur(4px)",
            }}
          >
            {m.content}
          </div>
        ))}
      </div>

      {/* INPUT PREMIUM */}
      <div
        style={{
          width: "100%",
          maxWidth: "850px",
          marginTop: "40px",
          display: "flex",
          gap: "10px",
          alignItems: "center",
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe aquí tu pensamiento…"
          style={{
            flexGrow: 1,
            padding: "14px 20px",
            borderRadius: "999px",
            border: "1px solid #FFD36B55",
            background: "rgba(0,0,0,0.4)",
            color: "#fff",
            fontSize: "14px",
            outline: "none",
            backdropFilter: "blur(5px)",
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            padding: "14px 26px",
            background: "#FFD36B15",
            border: "1px solid #FFD36B66",
            borderRadius: "999px",
            color: "#FFD36B",
            fontWeight: 600,
            cursor: "pointer",
            letterSpacing: "0.5px",
          }}
        >
          Enviar ➤
        </button>
      </div>

      {/* TEXTO FINAL */}
      <div
        style={{
          marginTop: "15px",
          fontSize: "12px",
          opacity: 0.6,
          color: "#FFD36B",
          fontStyle: "italic",
        }}
      >
        Toda palabra es un pulso del alma.
      </div>
    </div>
  );
}


/* ===========================
   PANEL DE PROYECTOS
=========================== */
function ProjectPanel({ projects, currentProjectId }) {
  return (
    <aside className="project-panel">
      <h3 style={{ margin: 0, textTransform: "none" }}>
        Carpetas de Proyecto
      </h3>
      <p className="small text-muted">
        Universos en desarrollo. Selecciona uno.
      </p>

      <div className="spacer-md" />

      {projects.map((p) => (
        <ProjectRow key={p.id} project={p} active={p.id === currentProjectId} />
      ))}
    </aside>
  );
}

function ProjectRow({ project, active }) {
  return (
    <div
      className={`project-row ${active ? "project-row-active" : ""}`}
      style={{ cursor: "pointer" }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div className="project-dot" />
        <div>
          <div style={{ fontSize: 13, fontWeight: 600 }}>{project.name}</div>
          <div className="small text-muted">Universo activo</div>
        </div>
      </div>
    </div>
  );
}
