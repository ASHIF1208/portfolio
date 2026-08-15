import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiSend } from "react-icons/fi";
import { profile } from "../../data/profile";
import SectionEyebrow from "../ui/SectionEyebrow";
import EditorWindow from "../ui/EditorWindow";
import Button from "../ui/Button";

const initialForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend wired up — hand off to the user's mail client.
    // Swap this for a real API call (e.g. POST /api/contact) when ready.
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-panel/40">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-[1fr_1.2fr] gap-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <SectionEyebrow path="contact.sh" />
          <h2 className="text-3xl sm:text-4xl font-semibold text-text mb-6">
            Let&rsquo;s build something
          </h2>
          <p className="text-muted leading-relaxed mb-8 max-w-md">
            {profile.availability}. Whether it&rsquo;s a full-time role or a
            focused project, I&rsquo;m happy to talk through what you need.
          </p>

          <div className="space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 text-sm text-text hover:text-react transition-colors"
            >
              <FiMail className="text-react" /> {profile.email}
            </a>
            <p className="flex items-center gap-3 text-sm text-muted">
              <FiMapPin className="text-react" /> {profile.location}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <EditorWindow fileName="contact.sh">
            <p className="font-mono text-xs text-muted mb-5">
              <span className="text-react">$</span> contact --send
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Field
                label="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
              <Field
                label="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@company.com"
                required
              />
              <div>
                <label
                  htmlFor="message"
                  className="font-mono text-xs text-muted block mb-1.5"
                >
                  message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role or project..."
                  className="w-full rounded-md bg-panel-2 border border-border px-3 py-2 text-sm text-text placeholder:text-muted/60 focus:border-react outline-none resize-none"
                />
              </div>

              <Button as="button" type="submit" variant="primary" className="w-full justify-center">
                Send message <FiSend />
              </Button>
            </form>
          </EditorWindow>
        </motion.div>
      </div>
    </section>
  );
}

function Field({ label, ...inputProps }) {
  return (
    <div>
      <label htmlFor={inputProps.name} className="font-mono text-xs text-muted block mb-1.5">
        {label}
      </label>
      <input
        id={inputProps.name}
        className="w-full rounded-md bg-panel-2 border border-border px-3 py-2 text-sm text-text placeholder:text-muted/60 focus:border-react outline-none"
        {...inputProps}
      />
    </div>
  );
}
