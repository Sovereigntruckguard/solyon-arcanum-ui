// pages/projects/new/intro.js
import Layout from "../../../components/Layout";
import Link from "next/link";

export default function NewProjectIntro() {
  return (
    <Layout showBack backHref="/plane/external" backLabel="Volver a Vida Externa">
      <main className="invoke-background">
        {/* BLOQUE PRINCIPAL */}
        <div
          style={{
            width: "100%",
            maxWidth: "540px",
            margin: "0 auto",
            textAlign: "center",
            position: "relative",
            zIndex: 1
          }}
        >
          {/* Logo SIN brillo ni animación */}
          <div style={{ marginBottom: "10px" }}>
            <img
              src="/solyon-arcanum-logo.png"
              alt="Solyon Arcanum"
              style={{
                width: "230px",
                maxWidth: "75%",
                margin: "0 auto",
                display: "block",
                filter: "none" // sin glow
              }}
            />
          </div>

          {/* YA NO hay texto ARCANUM debajo del logo */}

          {/* Texto ceremonial */}
          <p
            style={{
              fontFamily: "'Times New Roman', serif",
              fontSize: "1.15rem",
              color: "#f9e5bf",
              lineHeight: 1.8,
              marginTop: "26px",
              marginBottom: "32px"
            }}
          >
            Estás por dar vida a una nueva creación.
            <br />
            No caminarás solo: ARCANUM te acompañará paso a paso.
          </p>

          {/* Esfera de creación – centrada exactamente con logo y botón */}
          <div
            style={{
              marginTop: "36px",
              marginBottom: "26px",
              display: "flex",
              justifyContent: "center"
            }}
          >
          <div className="creation-orb">
            <div className="creation-orb-core" />
           </div>
         </div>

          {/* Botón principal */}
          <Link href="/projects/new/wizard">
            <button className="guide-button">Iniciar Guía de Creación</button>
          </Link>

          {/* Subtexto pequeño debajo */}
          <div style={{ marginTop: "16px" }}>
            <p
              style={{
                fontFamily: "'Times New Roman', serif",
                fontSize: "1rem",
                color: "#f6dfb5"
              }}
            >
              Tu intención encenderá el proceso.
            </p>
          </div>
        </div>

        {/* Frase final al pie */}
        <div
          style={{
            marginTop: "auto",
            paddingTop: "32px",
            paddingBottom: "6px",
            width: "100%",
            textAlign: "center",
            position: "relative",
            zIndex: 1
          }}
        >
          <p
            style={{
              fontFamily: "'Times New Roman', serif",
              fontSize: "1.1rem",
              color: "#f4dfb2",
              opacity: 0.98
            }}
          >
            El universo escucha cuando hablas desde el alma.
          </p>
        </div>
      </main>
    </Layout>
  );
}
