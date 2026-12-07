import { ExternalLink, Github } from "lucide-react";
import { projects } from "../data";

export default function Projects() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <article key={p.title} className="card card-hover flex flex-col">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            {p.title}
          </h3>
          <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">
            {p.desc}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span key={t} className="badge">
                {t}
              </span>
            ))}
          </div>
          <div className="mt-5 flex items-center gap-4 text-sm font-medium">
            {p.live && (
              <a
                href={p.live}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-violet-500 hover:underline"
              >
                <ExternalLink size={15} /> Live Demo
              </a>
            )}
            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 hover:text-violet-500"
              >
                <Github size={15} /> Code
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
