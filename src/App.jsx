import React from "react";
import { motion } from "framer-motion";

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const fadeInScale = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

// Decorative Divider Component
const SectionDivider = () => (
  <div className="flex items-center justify-center py-8">
    <div className="flex items-center gap-4">
      <div className="h-px w-12 bg-gradient-to-r from-transparent to-purple-500/50"></div>
      <div className="w-2 h-2 rounded-full bg-purple-500/50"></div>
      <div className="h-px w-12 bg-gradient-to-l from-transparent to-purple-500/50"></div>
    </div>
  </div>
);

// ---------------- COMPONENTS ----------------

const Hero = () => (
  <motion.section
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.3 }}
    variants={fadeInUp}
    className="min-h-screen flex flex-col items-center justify-center text-center px-4"
  >
    <div className="w-24 h-24 rounded-full bg-purple-500/20 flex items-center justify-center mb-6">
      <img src="/Hitesh-Chauhan/me.png" alt="Profile Picture" className="w-full h-full object-cover rounded-full" />
    </div>

    <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight max-w-3xl">
      Hi, I'm <span className="text-white">Hitesh Chauhan.</span>
      <br />
      <span className="text-zinc-300">Software Engineer</span>
    </h1>

    <p className="mt-6 text-zinc-400 max-w-xl text-sm md:text-base">
      Building automation systems, AI workflows & scalable integrations.
    </p>

    <div className="flex gap-4 mt-6 flex-wrap justify-center">
      <a
        href="#social"
        className="bg-white text-black px-5 py-2 rounded-full text-sm font-medium hover:bg-zinc-200 transition hover:scale-105 inline-block"
      >
        Hire Me
      </a>
      <button className="bg-green-500/20 text-green-400 px-5 py-2 rounded-full text-sm border border-green-500/30">
        ● Available for work.
      </button>
    </div>
  </motion.section>
);

const Tech = () => (
  <>
    <SectionDivider />
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeInUp}
      className="relative px-6 md:px-16 py-12 bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent border-y border-cyan-400/10"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-cyan-400">
        Technologies I Work With
      </h2>

      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: "Languages", items: ["JavaScript","TypeScript","Python"] },
          { title: "Frontend / UI", items: ["React","React Native","React Flow"] },
          { title: "Backend", items: ["Node.js","Express","FastAPI"] },
          { title: "Database", items: ["MongoDB","PostgreSQL","Redis"] },
          { title: "Deployment", items: ["Docker","Kubernetes","ArgoCD","GitOps","Portainer","Helm"] },
          { title: "Tools", items: ["Grafana","Prometheus","Loki","Nginx","Git API"] },
          { title: "Integrations", items: ["TeleCRM","Shopify","Calendly","Google","GenAI","Tally","WordPress"] }
        ].map((section, i) => (
          <motion.div key={i} variants={fadeInUp} className="p-4 rounded-xl bg-white/5 border border-white/10">
            <h3 className="text-sm font-semibold text-cyan-300 mb-3">— {section.title}</h3>
            <div className="flex flex-wrap gap-2">
              {section.items.map((tech, idx) => (
                <motion.div key={idx} variants={fadeInScale} className="px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-zinc-300 hover:border-cyan-400/40 transition">
                  {tech}
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  </>
);

const Projects = () => (
  <>
    <SectionDivider />
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeInUp}
      className="relative px-6 md:px-16 py-20 bg-gradient-to-b from-purple-500/5 via-transparent to-transparent border-y border-purple-400/10"
    >
      <h2 className="text-3xl font-semibold mb-10 text-purple-300">Projects & Products</h2>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(220px,auto)]"
      >
        {[
          {
            title: "WhatsApp Automation Platform",
            desc: "Automation ecosystem handling ~700+ daily users.",
            details: [
              "Built scalable messaging infra with Meta Cloud API",
              "Reduced manual ops by ~60% using automation flows",
              "Handled real-time webhook events & analytics",
              "Developed dashboard + flow builder (React)",
            ],
            link: "https://verifiedwhatsapp.admarksolution.com/",
            image: "/Hitesh-Chauhan/dashboard.png"
          },
          {
            title: "Verified WA - Mobile App",
            desc: "Live Play Store app for automation & engagement.",
            details: [
              "Launched production app with chatbot + broadcasts",
              "Enabled multi-agent live chat system",
              "Integrated WABA onboarding flow",
              "Improved user engagement & retention",
            ],
            link: "https://play.google.com/store/apps/details?id=com.admark.verifiedwa&pcampaignid=web_share",
            image: "/Hitesh-Chauhan/wa-app.png"
          },
          {
            title: "Admark CRM",
            desc: "Full CRM with automation & tracking.",
            details: [
              "Built quotation engine with dynamic pricing",
              "Integrated Google Maps tracking system",
              "Designed call tracking + analytics dashboard",
            ],
            link: "https://crm.admarksolution.com/",
            image: "/Hitesh-Chauhan/crm-dashboard.png"
          },
          {
            title: "CRM Mobile App",
            desc: "AI-powered mobile CRM (download via CRM dashboard).",
            details: [
              "Implemented GenAI-based lead assignment",
              "Voice → text → structured lead extraction",
              "Real-time tracking (calls, GPS, screen)",
            ],
            link: "https://crm.admarksolution.com/",
            image: "/Hitesh-Chauhan/crm-app.png"
          }
        ].map((project, i) => (
          <motion.div key={i} variants={fadeInScale} className="rounded-2xl bg-white/5 border border-white/10 p-5 flex flex-col hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:border-purple-400/30 transition">
            {project.image && (
              <img src={project.image} alt={project.title} className="rounded-lg mb-3 object-cover h-32 w-full" />
            )}
            <h3 className="text-xl font-semibold text-purple-300">{project.title}</h3>
            <p className="text-sm text-zinc-400 mt-2">{project.desc}</p>
            <ul className="mt-3 text-xs text-zinc-500 space-y-1">
              {project.details.map((d, idx) => (
                <li key={idx}>• {d}</li>
              ))}
            </ul>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="mt-3 text-xs text-purple-400 underline"
              >
                {project.title === "CRM Mobile App" ? "Download via CRM →" : "View Live →"}
              </a>
            )}
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  </>
);

const Experience = () => (
  <>
    <SectionDivider />
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeInUp}
      className="relative px-6 md:px-16 py-20 bg-gradient-to-b from-indigo-500/5 via-transparent to-transparent border-y border-indigo-400/10"
    >
      <h2 className="text-3xl font-semibold mb-10 text-indigo-300">Experience</h2>

      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="space-y-6">
        <motion.div variants={fadeInUp} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-400/30 transition">
          <h3 className="text-xl font-semibold text-indigo-300">Software Developer</h3>
          <p className="text-indigo-400 text-sm">Admark Multiventures Pvt. Ltd. • Dec 2024 — 2026</p>
          <ul className="mt-3 text-zinc-400 text-sm space-y-2">
            <li>• Built WhatsApp automation platform serving 700+ daily users</li>
            <li>• Reduced manual messaging workload by ~60% via automation</li>
            <li>• Developed and launched production mobile app (Play Store)</li>
            <li>• Integrated Meta API, Shopify GraphQL & WordPress plugins</li>
            <li>• Designed scalable CRM with communication automation</li>
          </ul>
        </motion.div>

        <motion.div variants={fadeInUp} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-400/30 transition">
          <h3 className="text-xl font-semibold text-indigo-300">AI/OCR Data Analyst</h3>
          <p className="text-indigo-400 text-sm">Santosa Tech • Jun 2023 — Apr 2024</p>
          <ul className="mt-3 text-zinc-400 text-sm space-y-2">
            <li>• Improved OCR accuracy using regex & validation logic</li>
            <li>• Processed large datasets for AI model training</li>
            <li>• Evaluated model performance using CER/WER metrics</li>
            <li>• Extracted structured data from unstructured inputs</li>
          </ul>
        </motion.div>
      </motion.div>
    </motion.section>
  </>
);

const Social = () => (
  <>
    <SectionDivider />
    <motion.section
      id="social"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={fadeInUp}
      className="relative px-6 md:px-16 py-20 text-center bg-gradient-to-b from-pink-500/5 via-transparent to-transparent border-t border-pink-400/10"
    >
      <h2 className="text-3xl font-semibold mb-10 text-pink-300">Connect With Me</h2>

      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.5 }} className="flex flex-wrap justify-center gap-6">
        <motion.a
          href="https://github.com/Chauhan-Hitesh"
          target="_blank"
          rel="noreferrer"
          variants={fadeInScale}
          className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-purple-400 hover:bg-purple-500/10 transition"
        >
          GitHub
        </motion.a>

        <motion.a
          href="https://linkedin.com/in/hitesh-chauhan-b7a498226"
          target="_blank"
          rel="noreferrer"
          variants={fadeInScale}
          className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-blue-400 hover:bg-blue-500/10 transition"
        >
          LinkedIn
        </motion.a>

        <motion.a
          href="mailto:hitesh7j12@gmail.com"
          variants={fadeInScale}
          className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-green-400 hover:bg-green-500/10 transition"
        >
          Email
        </motion.a>
      </motion.div>
    </motion.section>
  </>
);

// ---------------- MAIN ----------------

export default function Portfolio() {
  return (
    <div className="relative text-white min-h-screen overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        className="fixed inset-0 w-full h-full object-cover -z-10"
      >
        <source src="/Hitesh-Chauhan/4514641-hd_1920_1080_30fps.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay for Text Readability */}
      <div className="fixed inset-0 bg-black/50 -z-10"></div>

      {/* Content */}
      <div className="relative z-0">
        <Hero />
        <Tech />
        <Projects />
        <Experience />
        <Social />
      </div>
    </div>
  );
}
