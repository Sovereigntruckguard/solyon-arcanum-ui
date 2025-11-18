// pages/index.js
import Layout from "../components/Layout";
import Link from "next/link";

export default function Home() {
  return (
    <Layout>
      <main
        style={{
          width: "100%",
          maxWidth: "560px",
          margin: "0 auto",
          textAlign: "center",
          paddingTop: "42px",
          paddingBottom: "40px",
        }}
      >
        {/* TEXTO GUÍA SUPERIOR PEQUEÑO */}
        <p
          style={{
            fontSize: "0.8rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            opacity: 0.7,
            marginBottom: "10px",
          }}
        >
          Tu conciencia se divide para ordenarse.
        </p>

        {/* LOGO CENTRAL – SIN ANIMACIÓN */}
        <div
          style={{
            width: "100%",
            marginBottom: "14px",
          }}
        >
          <img
            src="/solyon-arcanum-logo.png"
            alt="Solyon Arcanum"
            style={{
              width: "300px",
              maxWidth: "85%",
              margin: "0 auto",
              display: "block",
            }}
          />
        </div>

        {/* PREGUNTA CENTRAL */}
        <p
          style={{
            fontFamily: "'Times New Roman', serif",
            fontSize: "1.65rem",
            letterSpacing: "0.03em",
            color: "#f8e1b2",
            marginTop: "18px",
            marginBottom: "50px",
          }}
        >
          ¿Qué plano deseas habitar hoy?
        </p>

        {/* ESFERAS VIDA INTERNA / VIDA EXTERNA */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "56px",
            marginBottom: "48px",
          }}
        >
          {/* VIDA INTERNA · VIDA DIARIA */}
          <Link href="/plane/internal" prefetch legacyBehavior passHref>
            <a style={{ textDecoration: "none", cursor: "pointer" }}>
              <div
                style={{
                  width: "135px",
                  height: "135px",
                  borderRadius: "50%",
                  margin: "0 auto 18px",
                  background:
                    "radial-gradient(circle at 30% 20%, #ffece0 0%, #fbb694 30%, #c65e3b 62%, #4a1c11 100%)",
                  boxShadow:
                    "0 0 30px rgba(255,160,130,0.75), inset 0 0 26px rgba(255,230,210,0.65)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                className="sphere-hover"
              >
                <img
                  src="/icons/internal-brain.png"
                  style={{
                    width: "70px",
                    height: "70px",
                    opacity: 0.98,
                  }}
                  alt="Vida interna"
                />
              </div>

              <div
                style={{
                  fontFamily: "'Times New Roman', serif",
                  fontSize: "1.18rem",
                  color: "#f7e7c5",
                  marginBottom: "4px",
                }}
              >
                Vida Interna
              </div>
              <div style={{ fontSize: "0.9rem", opacity: 0.86 }}>
                Hábitos, emociones, bienestar, entorno.
              </div>
            </a>
          </Link>

          {/* VIDA EXTERNA · VIDA LABORAL */}
          <Link href="/plane/external" prefetch legacyBehavior passHref>
            <a style={{ textDecoration: "none", cursor: "pointer" }}>
              <div
                style={{
                  width: "135px",
                  height: "135px",
                  borderRadius: "50%",
                  margin: "0 auto 18px",
                  background:
                    "radial-gradient(circle at 30% 20%, #fff7d3 0%, #ffe48a 30%, #d79e38 60%, #5a3b10 100%)",
                  boxShadow:
                    "0 0 30px rgba(255,225,150,0.8), inset 0 0 26px rgba(255,245,205,0.7)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                className="sphere-hover"
              >
                <img
                  src="/icons/external-dollar.png"
                  style={{
                    width: "70px",
                    height: "70px",
                    opacity: 0.98,
                  }}
                  alt="Vida externa"
                />
              </div>

              <div
                style={{
                  fontFamily: "'Times New Roman', serif",
                  fontSize: "1.18rem",
                  color: "#f7e7c5",
                  marginBottom: "4px",
                }}
              >
                Vida Externa
              </div>
              <div style={{ fontSize: "0.9rem", opacity: 0.86 }}>
                Proyectos, ideas, metas, ejecución.
              </div>
            </a>
          </Link>
        </div>

        {/* FRASE INFERIOR NUEVA */}
        <p
          style={{
            fontSize: "1.05rem",
            marginTop: "12px",
            fontFamily: "'Times New Roman', serif",
            opacity: 0.94,
          }}
        >
          Equilibrar tus mundos es recordar quién los habita.
        </p>
      </main>
    </Layout>
  );
}
