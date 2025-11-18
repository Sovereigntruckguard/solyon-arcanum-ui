// pages/plane/external.js
import Layout from "../../components/Layout";
import Link from "next/link";
import { useProjects } from "../../context/ProjectContext";

export default function ExternalPlane() {
  const { projects, setCurrentProjectId } = useProjects();

  return (
    <Layout showBack backHref="/" backLabel="Volver">
      <main
        style={{
          minHeight: "100vh",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          paddingTop: "32px",
          paddingBottom: "24px",
        }}
      >
        {/* BLOQUE SUPERIOR: LOGO + TITULOS + NUEVO PROYECTO + ORBES */}
        <div
          style={{
            width: "100%",
            maxWidth: "640px",
            textAlign: "center",
            margin: "0 auto",
          }}
        >
          {/* Logo Solyon Arcanum */}
          <img
            src="/solyon-arcanum-logo.png"
            alt="Solyon Arcanum"
            style={{
              width: "220px",
              maxWidth: "70%",
              margin: "0 auto 12px",
              display: "block",
            }}
          />

          {/* Títulos */}
          <h1
            style={{
              fontFamily: "'Times New Roman', serif",
              fontSize: "2.2rem",
              color: "#f9e9c9",
              letterSpacing: "0.08em",
              marginTop: "18px",
            }}
          >
            VIDA EXTERNA
          </h1>

          <p
            style={{
              fontFamily: "'Times New Roman', serif",
              fontSize: "1.35rem",
              marginTop: "8px",
              color: "#f4dfb2",
              opacity: 0.92,
            }}
          >
            Materializa tus visiones.
          </p>

          <p
            style={{
              fontSize: "1.0rem",
              marginTop: "6px",
              opacity: 0.8,
              color: "#efd8ac",
            }}
          >
            Aquí tus ideas toman forma consciente.
          </p>

          {/* NUEVO PROYECTO - PORTAL CENTRAL */}
          <div style={{ marginTop: "42px", marginBottom: "30px" }}>
            <Link href="/projects/new/intro" legacyBehavior prefetch>
              <a
                className="sphere-hover"
                style={{
                  width: "150px",
                  height: "150px",
                  borderRadius: "50%",
                  margin: "0 auto 18px",
                  cursor: "pointer",
                  background:
                    "radial-gradient(circle at 30% 20%, #ffe7c4 0%, #f6c977 30%, #c8913a 65%, #4b2e13 100%)",
                  boxShadow:
                    "0 0 32px rgba(255,215,140,0.85), inset 0 0 30px rgba(255,240,200,0.7)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none",
                }}
              >
                <span
                  style={{
                    fontSize: "3.1rem",
                    color: "#fff8dd",
                    fontWeight: 300,
                    textShadow: "0 0 18px rgba(255,240,190,0.9)",
                  }}
                >
                  +
                </span>
              </a>
            </Link>

            <h2
              style={{
                fontFamily: "'Times New Roman', serif",
                fontSize: "1.9rem",
                color: "#f7e4c2",
                marginBottom: "10px",
              }}
            >
              Nuevo Proyecto
            </h2>
          </div>

          {/* ORBES DE PROYECTOS ACTIVOS */}
          {projects.length > 0 && (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "34px",
                flexWrap: "wrap",
                marginTop: "16px",
              }}
            >
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/workspace/${project.id}`}
                  legacyBehavior
                  prefetch
                >
                  <a
                    onClick={() => setCurrentProjectId(project.id)}
                    style={{ textAlign: "center", cursor: "pointer" }}
                  >
                    <div
                      className="sphere-hover"
                      style={{
                        width: "125px",
                        height: "125px",
                        borderRadius: "50%",
                        margin: "0 auto 14px",
                        background:
                          "radial-gradient(circle, #f1cc93 0%, #dca455 35%, #9f6d28 65%, #3e2710 100%)",
                        boxShadow:
                          "0 0 26px rgba(255,200,130,0.55), inset 0 0 24px rgba(255,220,180,0.45)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "'Times New Roman', serif",
                          letterSpacing: "0.12em",
                          fontSize: "0.95rem",
                          color: "#fff0d0",
                        }}
                      >
                        {project.name.toUpperCase()}
                      </span>
                    </div>
                  </a>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* FRASE FINAL PEGADA ABAJO */}
        <div
          style={{
            paddingTop: "40px",
            paddingBottom: "6px",
            width: "100%",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "'Times New Roman', serif",
              fontSize: "1.2rem",
              lineHeight: 1.6,
              color: "#f4dfb2",
              opacity: 0.95,
            }}
          >
            Has ingresado a tu plano creador.
            <br />
            Aquí no gestionas proyectos,
            <br />
            das vida a universos.
          </p>
        </div>
      </main>
    </Layout>
  );
}
