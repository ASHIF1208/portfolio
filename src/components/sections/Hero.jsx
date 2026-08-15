import { motion } from "framer-motion";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { profile } from "../../data/profile";
import EditorWindow from "../ui/EditorWindow";
import Typewriter from "../ui/Typewriter";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-grid pt-28 pb-16"
    >
      {/* Ambient glow — kept subtle, single light source */}
      <div className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 h-72 w-[36rem] rounded-full bg-laravel/10 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="font-mono text-sm text-react mb-4">
            {profile.availability}
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] text-text">
            {profile.name} — {" "}
            <span className="text-laravel">Full&nbsp;Stack</span> Developer building scalable web applications.
          </h1>
          <p className="mt-6 text-lg text-muted max-w-xl leading-relaxed">
            {profile.tagline} With {profile.yearsExperience} years of professional experience, I enjoy transforming business requirements into clean, maintainable solutions—from database design and REST APIs to responsive user interfaces.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="#projects" variant="primary">
              View projects <FiArrowRight />
            </Button>
            <Button href={profile.resumeUrl} variant="secondary" download>
              <FiDownload /> Resume
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
        >
          <EditorWindow fileName="whoami.js">
            <pre className="font-mono text-sm leading-7 overflow-x-auto">
              <code>
                <span className="text-muted">1</span>{"  "}
                <span className="text-react">const</span> developer{" "}
                <span className="text-text">=</span> {"{"}
                {"\n"}
                <span className="text-muted">2</span>{"  "}
                {"  "}
                name:{" "}
                <span className="text-amber">&quot;{profile.name}&quot;</span>
                ,{"\n"}
                <span className="text-muted">3</span>{"  "}
                {"  "}
                role:{" "}
                <span className="text-amber">
                  <Typewriter words={profile.roles} />
                </span>
                {"\n"}
                <span className="text-muted">4</span>{"  "}
                {"  "}
                experience:{" "}
                <span className="text-amber">
                  &quot;{profile.yearsExperience} years&quot;
                </span>
                ,{"\n"}
                <span className="text-muted">5</span>{"  "}
                {"  "}
                stack:{" "}
                <span className="text-react">
                  [&quot;PHP&quot;, &quot;Laravel&quot;, &quot;React.js&quot;,
                  &quot;MySQL&quot;]
                </span>
                ,{"\n"}
                <span className="text-muted">6</span>{"  "}
                {"  "}
                location:{" "}
                <span className="text-amber">
                  &quot;{profile.location}&quot;
                </span>
                ,{"\n"}
                <span className="text-muted">7</span>{"  "}
                {"};"}
              </code>
            </pre>
          </EditorWindow>
        </motion.div>
      </div>
    </section>
  );
}
