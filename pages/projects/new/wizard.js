// pages/projects/new/wizard.js
import { useState } from "react";
import Layout from "../../../components/Layout";
import { useRouter } from "next/router";
import { useProjects } from "../../../context/ProjectContext";

export default function NewProjectWizard() {
  const router = useRouter();
  const { projectId } = router.query;
  const { createProject, setCurrentProjectId } = useProjects();
  const [projectName, setProjectName] = useState("");

  const ensureProject = () => {
    if (projectId) return projectId;

    const project = createProject(projectName || "Nuevo Universo");
    setCurrentProjectId(project.id);

    // actualizamos la URL con el nuevo projectId
    router.replace({
      pathname: router.pathname,
      query: { projectId: project.id }
    });

    return project.id;
  };

  // 🔗 ENVÍO AL CHAT (PANTALLA 8) SEGÚN PILAR
  const handleOpenPillar = (pillarId) => {
    const id = ensureProject();
    router.push({
      pathname: "/chat",
      query: {
        mode: pillarId, // intencion | estructura | crono | firma
        plane: "externo",
        projectId: id,
        fromWizard: "1"
      }
    });
  };

  const handleManifest = () => {
    const id = projectId || ensureProject();
    router.push(`/projects/${id}/created`);
  };

  return (
    <Layout showBack backHref="/projects/new/intro" backLabel="Volver">
      <main className="wizard-background">
        <div
          style={{
            width: "100%",
            maxWidth: "860px",
            margin: "0 auto",
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}
        >
          {/* Logo y texto */}
          <div style={{ textAlign: "center" }}>
            <img
              src="/solyon-arcanum-logo.png"
              alt="Solyon Arcanum"
              style={{
                width: "160px",
                maxWidth: "60%",
                margin: "0 auto 10px",
                display: "block"
              }}
            />
            <h1
              style={{
                fontFamily: "'Times New Roman', serif",
                fontSize: "2rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#f8e2b7",
                marginBottom: "14px"
              }}
            >
              ARCANUM
            </h1>
            <p
              style={{
                fontFamily: "'Times New Roman', serif",
                fontSize: "1rem",
                color: "#f6e1b9",
                lineHeight: 1.7
              }}
            >
              Toda creación inicia en el silencio interior.
              <br />
              Vamos a construir tu universo juntos.
            </p>
          </div>

          {/* Círculo de los 4 pilares */}
          <div className="creation-wheel">
            <div className="wheel-core" />

            {/* Intención del Proyecto */}
            <button
              type="button"
              className="wheel-segment segment-intencion"
              onClick={() => handleOpenPillar("intencion")}
              style={{ background: "none", border: "none", cursor: "pointer" }}
            >
              <div className="wheel-icon">🌱</div>
              <div className="wheel-segment-title">Intención</div>
              <div style={{ fontSize: "0.8rem" }}>del Proyecto</div>
            </button>

            {/* Firma del Creador */}
            <button
              type="button"
              className="wheel-segment segment-firma"
              onClick={() => handleOpenPillar("firma")}
              style={{ background: "none", border: "none", cursor: "pointer" }}
            >
              <div className="wheel-icon">🕊️</div>
              <div className="wheel-segment-title">Firma</div>
              <div style={{ fontSize: "0.8rem" }}>del Creador</div>
            </button>

            {/* Estructura Viva */}
            <button
              type="button"
              className="wheel-segment segment-estructura"
              onClick={() => handleOpenPillar("estructura")}
              style={{ background: "none", border: "none", cursor: "pointer" }}
            >
              <div className="wheel-icon">🧩</div>
              <div className="wheel-segment-title">Estructura</div>
              <div style={{ fontSize: "0.8rem" }}>Viva</div>
            </button>

            {/* Crono Consciente */}
            <button
              type="button"
              className="wheel-segment segment-crono"
              onClick={() => handleOpenPillar("crono")}
              style={{ background: "none", border: "none", cursor: "pointer" }}
            >
              <div className="wheel-icon">⏳</div>
              <div className="wheel-segment-title">Crono</div>
              <div style={{ fontSize: "0.8rem" }}>Consciente</div>
            </button>
          </div>

          {/* Nombre opcional del universo */}
          <div style={{ maxWidth: "360px", margin: "4px auto 0" }}>
            <input
              className="input"
              placeholder="Nombre para este universo (opcional)"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
            />
          </div>

          {/* Botón Manifestar */}
          <div style={{ marginTop: "28px" }}>
            <button
              type="button"
              className="manifest-button"
              onClick={handleManifest}
            >
              Manifestar Creación
            </button>
            <div style={{ marginTop: "10px" }}>
              <p
                style={{
                  fontFamily: "'Times New Roman', serif",
                  fontSize: "0.95rem",
                  color: "#f3ddb3"
                }}
              >
                El universo responderá a tu palabra.
              </p>
            </div>
          </div>
        </div>

        {/* Frase final */}
        <div
          style={{
            marginTop: "auto",
            paddingTop: "30px",
            paddingBottom: "10px",
            width: "100%",
            textAlign: "center",
            position: "relative",
            zIndex: 1
          }}
        >
          <p
            style={{
              fontFamily: "'Times New Roman', serif",
              fontSize: "1.05rem",
              color: "#f4dfb2",
              opacity: 0.98
            }}
          >
            Crear no es planear, es recordar lo que ya existe dentro de ti.
          </p>
        </div>
      </main>
    </Layout>
  );
}
