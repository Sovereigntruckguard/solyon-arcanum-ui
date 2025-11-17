// pages/workspace/[projectId].js
import Layout from "../../components/Layout";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { useProjects } from "../../context/ProjectContext";

export default function Workspace() {
  const router = useRouter();
  const { projectId } = router.query;
  const { projects, setCurrentProjectId } = useProjects();

  const project = projects.find((p) => p.id === projectId);

  // ✔ FIX CRÍTICO: evitar hook call dentro del render
  useEffect(() => {
    if (projectId && project && setCurrentProjectId) {
      setCurrentProjectId(projectId);
    }
  }, [projectId, project, setCurrentProjectId]);

  // ✔ Si el proyecto no existe
  if (projectId && !project) {
    return (
      <Layout showBack backHref="/plane/external" backLabel="Volver a Vida Externa">
        <main className="workspace-background">
          <div className="workspace-container">
            <p>Proyecto no encontrado.</p>
          </div>
        </main>
      </Layout>
    );
  }

  // ✔ Ir al chat con modo específico
  const goToMode = (mode) => {
    router.push({
      pathname: "/chat",
      query: {
        mode,
        plane: "externo",
        projectId,
        fromWizard: "0",
      },
    });
  };

  // ✔ Ir a la Guía Personal
  const goToGuide = () => {
    router.push({
      pathname: "/guide",
      query: { projectId },
    });
  };

  return (
    <Layout showBack backHref="/plane/external" backLabel="Volver a Vida Externa">
      <main className="workspace-background">
        <div className="workspace-container">

          {/* HEADER */}
          <header className="workspace-header">
            <div className="workspace-logo-big">
              <img src="/solyon-arcanum-logo.png" alt="Solyon Arcanum" />
            </div>
            <div>
              <div className="workspace-header-title">
                El espacio está abierto.
                <br />
                El flujo creativo ya comenzó.
              </div>
              <div className="workspace-header-subtitle">
                {project ? project.name : "Nuevo Universo"}
              </div>
            </div>
          </header>

          {/* 5 CARDS DE LUJO → CHAT */}
          <section className="workspace-grid">
            <button className="workspace-card-luxury" onClick={() => goToMode("vision")}>
              <div className="workspace-card-title">Visión</div>
              <div className="workspace-card-sub">
                Clarifica el norte y la esencia del universo.
              </div>
            </button>

            <button className="workspace-card-luxury" onClick={() => goToMode("crono")}>
              <div className="workspace-card-title">Crono Consciente</div>
              <div className="workspace-card-sub">
                Diseña el tiempo del proyecto sin sacrificar tu bienestar.
              </div>
            </button>

            <button className="workspace-card-luxury" onClick={() => goToMode("mentor")}>
              <div className="workspace-card-title">Mentoría</div>
              <div className="workspace-card-sub">
                Habla con ARCANUM para destrabar decisiones y bloqueos.
              </div>
            </button>

            <button className="workspace-card-luxury" onClick={() => goToMode("ecos")}>
              <div className="workspace-card-title">Ecos del Proyecto</div>
              <div className="workspace-card-sub">
                Observa energía, impacto y evolución real.
              </div>
            </button>

            <button
              className="workspace-card-luxury full-width"
              onClick={() => goToMode("continuar")}
            >
              <div className="workspace-card-title">Continuar desarrollando</div>
              <div className="workspace-card-sub">
                Retoma exactamente donde ibas. ARCANUM ya conoce tu contexto.
              </div>
            </button>
          </section>

          {/* BOTÓN FINAL */}
          <div style={{ textAlign: "center", marginTop: "10px" }}>
            <button className="workspace-main-button" onClick={goToGuide}>
              ✨ &nbsp; Sincronizar con Guía Personal
            </button>
          </div>

          <div className="workspace-footer-text">
            El trabajo deja de ser esfuerzo cuando lo haces en estado de creación.
          </div>
        </div>
      </main>
    </Layout>
  );
}
