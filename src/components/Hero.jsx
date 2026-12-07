import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Download, Mail, ArrowRight } from "lucide-react";
import { profile } from "../data";

// Typing effect: types one role letter by letter, pauses, deletes, then moves to the next role.
function useTyping(words) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word = words[i];
    const delay = !deleting && text === word ? 1400 : deleting ? 40 : 80;
    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setI((i + 1) % words.length);
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, words]);
  return text;
}

export default function Hero() {
  const typed = useTyping(profile.roles);
  return (
    <section id="home" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-36 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm text-violet-500">Hi, my name is Muhammad Kashif</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
            Building Intelligent Solutions Through Code.
          </h1>
          <p
            className="mt-5 h-7 font-mono text-lg text-violet-600 dark:text-violet-400"
            aria-label={profile.title}
          >
            {typed}
            <span className="animate-pulse">|</span>
          </p>
          <p className="mt-4 max-w-xl text-slate-600 dark:text-slate-400">
            I'm {profile.name}, an aspiring AI/ML Engineer and Full-Stack
            Developer passionate about building intelligent applications,
            scalable web solutions, and innovative technology.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">
              View My Projects <ArrowRight size={16} />
            </a>
            <a href={profile.cv} download className="btn btn-ghost">
              <Download size={16} /> Download CV
            </a>
            <a href="#contact" className="btn btn-ghost">
              <Mail size={16} /> Contact Me
            </a>
          </div>
          <div className="mt-8 flex gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hover:text-violet-500"
            >
              <Github />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hover:text-violet-500"
            >
              <Linkedin />
            </a>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card font-mono text-sm leading-7 backdrop-blur"
        >
          <div className="mb-4 flex gap-2">
            <i className="h-3 w-3 rounded-full bg-red-400" />
            <i className="h-3 w-3 rounded-full bg-yellow-400" />
            <i className="h-3 w-3 rounded-full bg-green-400" />
          </div>
          <p>
            <span className="text-violet-500">const</span> developer = {"{"}
          </p>
          <p className="pl-5">
            name: <span className="text-emerald-500">"Muhammad Kashif"</span>,
          </p>
          <p className="pl-5">
            focus: [<span className="text-emerald-500">"AI/ML"</span>,{" "}
            <span className="text-emerald-500">"Full-Stack"</span>],
          </p>
          <p className="pl-5">
            stack: [<span className="text-emerald-500">"Python"</span>,{" "}
            <span className="text-emerald-500">"React"</span>,{" "}
            <span className="text-emerald-500">"FastAPI"</span>],
          </p>
          <p className="pl-5">
            location: <span className="text-emerald-500">"Pakistan"</span>
          </p>
          <p>{"}"}</p>
        </motion.div>
      </div>
    </section>
  );
}
