// file: pages/plane/internal.js
import Layout from "../../components/Layout";

export default function InternalPlane() {
  return (
    <Layout showBack backHref="/" backLabel="Volver a planos">
      <main style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
        <h1>Vida Interna</h1>
        <div className="spacer-sm" />
        <p className="text-muted">
          Esta sección será el plano interno: hábitos, emociones, bienestar y entorno.
        </p>
        <div className="spacer-md" />
        <p className="small text-muted">
          Aquí ARCANUM funcionará como un guía de transformación personal profunda. Podremos
          activarla cuando definas prioridades de este plano.
        </p>
      </main>
    </Layout>
  );
}
