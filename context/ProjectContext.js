// file: context/ProjectContext.js
import { createContext, useContext, useEffect, useState } from "react";
import { v4 as uuid } from "uuid";

const ProjectContext = createContext(null);

const STORAGE_KEY = "arcanum-projects-v1";

const DEFAULT_PROJECTS = [
  { id: uuid(), name: "Fortuna", type: "externo", createdAt: Date.now() },
  { id: uuid(), name: "Dragon Code", type: "externo", createdAt: Date.now() },
  { id: uuid(), name: "Infinity", type: "externo", createdAt: Date.now() }
];

export function ProjectProvider({ children }) {
  const [projects, setProjects] = useState([]);
  const [currentProjectId, setCurrentProjectId] = useState(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setProjects(parsed);
      } else {
        setProjects(DEFAULT_PROJECTS);
      }
    } catch {
      setProjects(DEFAULT_PROJECTS);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [projects]);

  const createProject = (name) => {
    const project = {
      id: uuid(),
      name: name || "Proyecto sin nombre",
      type: "externo",
      createdAt: Date.now()
    };
    setProjects((prev) => [...prev, project]);
    setCurrentProjectId(project.id);
    return project;
  };

  const updateProject = (id, patch) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const value = {
    projects,
    currentProjectId,
    setCurrentProjectId,
    createProject,
    updateProject
  };

  return <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>;
}

export function useProjects() {
  const ctx = useContext(ProjectContext);
  if (!ctx) throw new Error("useProjects must be used within ProjectProvider");
  return ctx;
}
