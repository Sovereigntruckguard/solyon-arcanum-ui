// pages/projects/[id]/created.js
import { useRouter } from "next/router";
import Layout from "../../../components/Layout";

export default function ProjectCreated() {
  const router = useRouter();

  // Tomamos el id desde cualquiera de los dos nombres posibles
  const rawQuery = router.query || {};
  const projectId = rawQuery.projectId || rawQuery.id || "";

  const handleBackToExternal = () => {
    router.push("/plane/external");
  };

  // 🔵 Botón: Abrir espacio de trabajo
  const handleOpenWorkspace = () => {
    // Navega a /workspace/[projectId]
    router.push(`/workspace/${projectId}`);
  };

  // 🔴 Botón: Conectar con guía personal
  const handleOpenGuide = () => {
    // Navega a /guide (y si queremos, llevamos el projectId como query)
    if (projectId) {
      router.push({
        pathname: "/guide",
        query: { projectId },
      });
    } else {
      router.push("/guide");
    }
  };

  // Botón: Ver todos los proyectos
  const handleViewAllProjects = () => {
    router.push("/plane/external");
  };

  // Estilo base para los botones dorados
  const baseButtonStyle = {
    width: "100%",
    border: "none",
    borderRadius: "999px",
    padding: "12px 22px",
    fontFamily: "'Times New Roman', serif",
    fontSize: "0.98rem",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "#1a1208",
    background:
      "linear-gradient(90deg, #fbe3b5 0%, #f3c66f 40%, #d6953a 100%)",
    boxShadow:
      "0 0 22px rgba(255,210,140,0.7), inset 0 0 4px rgba(255,255,255,0.7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    cursor: "pointer",
    transition:
      "transform 0.12s ease-out, box-shadow 0.12s ease-out, opacity 0.12s ease-out",
  };

  return (
    <Layout
      showBack
      backHref="/plane/external"
      backLabel="Volver a Vida Externa"
      onBackClick={handleBackToExternal}
    >
      <main
        style={{
          minHeight: "100vh",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          paddingTop: "40px",
          paddingBottom: "24px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "720px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          {/* Título principal */}
          <h1
            style={{
              fontFamily: "'Times New Roman', serif",
              fontSize: "2.6rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#f9e9c9",
              marginBottom: "10px",
            }}
          >
            TU CREACIÓN HA SIDO
            <br />
            MANIFESTADA.
          </h1>

          {/* Subtítulo */}
          <p
            style={{
              fontFamily: "'Times New Roman', serif",
              fontSize: "1.05rem",
              color: "#f6e1b9",
              marginBottom: "40px",
            }}
          >
            ARCANUM te acompañará en cada paso.
          </p>

          {/* Logo central con esfera dorada */}
          <div
            style={{
              width: "260px",
              height: "260px",
              margin: "0 auto 40px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle at 50% 35%, rgba(255,240,210,0.24) 0%, rgba(255,210,140,0.08) 45%, rgba(0,0,0,0) 80%)",
              boxShadow:
                "0 0 60px rgba(255,210,140,0.45), 0 0 120px rgba(0,0,0,0.9)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "210px",
                height: "210px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.9) 65%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow:
                  "0 0 38px rgba(255,210,140,0.55), inset 0 0 24px rgba(0,0,0,0.9)",
              }}
            >
              <img
                src="/solyon-arcanum-logo.png"
                alt="Solyon Arcanum"
                style={{
                  width: "155px",
                  maxWidth: "72%",
                  display: "block",
                }}
              />
            </div>
          </div>

          {/* Botones de acción */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              maxWidth: "360px",
              margin: "0 auto",
            }}
          >
            {/* 🔵 Abrir espacio de trabajo */}
            <button
              type="button"
              onClick={handleOpenWorkspace}
              style={baseButtonStyle}
            >
              🗂️ <span>Abrir Espacio de Trabajo</span>
            </button>

            {/* 🔴 Conectar con guía personal */}
            <button
              type="button"
              onClick={handleOpenGuide}
              style={baseButtonStyle}
            >
              ✨ <span>Conectar con Guía Personal</span>
            </button>

            {/* Ver todos los proyectos */}
            <button
              type="button"
              onClick={handleViewAllProjects}
              style={baseButtonStyle}
            >
              📂 <span>Ver Todos los Proyectos</span>
            </button>
          </div>
        </div>

        {/* Frase inferior */}
        <div
          style={{
            paddingTop: "40px",
            paddingBottom: "10px",
            width: "100%",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "'Times New Roman', serif",
              fontSize: "1.05rem",
              color: "#f4dfb2",
              opacity: 0.96,
            }}
          >
            Toda obra consciente es una expresión de tu alma.
          </p>
        </div>
      </main>
    </Layout>
  );
}
