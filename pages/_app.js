// file: pages/_app.js
import "../styles/globals.css";
import { ProjectProvider } from "../context/ProjectContext";

function MyApp({ Component, pageProps }) {
  return (
    <ProjectProvider>
      <Component {...pageProps} />
    </ProjectProvider>
  );
}

export default MyApp;
