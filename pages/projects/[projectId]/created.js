// pages/projects/[projectId]/created.js
import Layout from "../../../components/Layout";
import { useRouter } from "next/router";

export default function ProjectCreated() {
  const router = useRouter();
  const { projectId } = router.query;

  return (
    <Layout showBack backHref="/plane/external" backLabel="Volver a Vida Externa">
      <main className="manifest-background">
        {/* BLOQUE SUPERIOR: TÍTULO Y SUBTÍTULO */}
        <div
          style={{
            textAlign: "center",
            maxWidth: "640px",
            width: "100%",
            margin: "0 auto",
            paddingTop: "60px",
            position: "relative",
            zIndex: 1
          }}
        >
          {/* (Texto ARCANUM eliminado a petición) */}

          <h1
            style={{
              fontFamily: "'Times New Roman', serif",
              color: "#f5e9d0",
              fontSize: "2.6rem",
              lineHeight: "3.1rem",
              marginBottom: "10px",
              letterSpacing: "0.02em"
            }}
          >
            Tu creación ha sido
            <br />
            manifestada.
          </h1>

          <p
            style={{
              fontFamily: "'Times New Roman', serif",
              color: "#f3ddb6",
              fontSize: "1.15rem",
              marginBottom: "40px"
            }}
          >
            ARCANUM te acompañará en cada paso.
          </p>
        </div>

        {/* CENTRO: UN SOLO LOGO DENTRO DE LA ESFERA DE CRISTAL */}
        <div className="manifest-orb">
          <img src="/solyon-arcanum-logo.png" alt="Solyon Arcanum" />
        </div>

        {/* BOTONES PRINCIPALES */}
        <div
          style={{
            textAlign: "center",
            position: "relative",
            zIndex: 1,
            width: "100%",
            maxWidth: "520px",
            margin: "0 auto"
          }}
        >
          {/* 1. Abrir espacio de trabajo */}
          <button
            className="golden-button"
            onClick={() => projectId && router.push(`/workspace/${projectId}`)}
          >
            🧭 &nbsp; Abrir Espacio de Trabajo
          </button>



          {/* 2. Conectar con Guía Personal */}
          <button
  className="golden-button"
  onClick={() =>
    router.push({
      pathname: "/guide",
      query: { projectId },
    })
  }
>
  ✨ Conectar con Guía Personal
</button>

          {/* 3. Ver todos los proyectos */}
          <button
            className="golden-button"
            style={{ marginTop: "18px" }}
            onClick={() => router.push("/plane/external")}
          >
            📂 &nbsp; Ver Todos los Proyectos
          </button>
        </div>

        {/* FRASE FINAL */}
        <div
          style={{
            marginTop: "50px",
            paddingBottom: "40px",
            textAlign: "center",
            color: "#f3e4bf",
            fontFamily: "'Times New Roman', serif",
            fontSize: "1.15rem",
            position: "relative",
            zIndex: 1
          }}
        >
          Toda obra consciente es una extensión de tu alma.
        </div>
      </main>
    </Layout>
  );
}
