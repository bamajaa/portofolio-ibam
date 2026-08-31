"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  ExternalLink,
  Code2,
  Terminal,
  Sparkles,
  Music2,
  Briefcase,
  Layers,
  Cpu,
  GraduationCap,
  FolderGit2,
  Send,
  MapPin,
  Target,
} from "lucide-react";
import {
  defaultAbout,
  defaultSkills,
  defaultProjects,
  defaultExperience,
  defaultContact,
  defaultMusic,
} from "@/data/default-data";
import { storage } from "@/lib/storage";

// ==========================================
// CUSTOM ICONS UNTUK BRAND (BEBAS ERROR)
// ==========================================
function IconGithub({ className = "w-4 h-4" }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.4 5.4 0 0 0-1.5-3.8 5.3 5.3 0 0 0 0-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0C6.2 1.5 5 1.9 5 1.9a5.3 5.3 0 0 0 0 3.8A5.4 5.4 0 0 0 3.5 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
  );
}

function IconLinkedin({ className = "w-4 h-4" }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
  );
}

function IconInstagram({ className = "w-4 h-4" }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
  );
}

function getSkillIcon(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes("git")) return <FolderGit2 className="w-4 h-4 text-orange-400" />;
  if (lower.includes("react") || lower.includes("next")) return <Cpu className="w-4 h-4 text-cyan-400" />;
  if (lower.includes("script") || lower.includes("html") || lower.includes("css")) return <Code2 className="w-4 h-4 text-emerald-400" />;
  return <Terminal className="w-4 h-4 text-green-400" />;
}

// ==========================================
// TYPEWRITER & ANIMATIONS
// ==========================================
function TypewriterEffect({ words }: { words: string[] }) {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const typeLoop = () => {
      const currentWord = words[wordIndex] || "";

      if (isDeleting) {
        charIndex--;
        setDisplayText(currentWord.substring(0, charIndex));
      } else {
        charIndex++;
        setDisplayText(currentWord.substring(0, charIndex));
      }

      let speed = isDeleting ? 40 : 90;

      if (!isDeleting && charIndex === currentWord.length) {
        speed = 1500;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 300;
      }

      timer = setTimeout(typeLoop, speed);
    };

    timer = setTimeout(typeLoop, 100);

    return () => clearTimeout(timer);
  }, [words]);

  return (
    <span className="text-emerald-400 border-b-2 border-emerald-400/80 pb-1 inline-block">
      {displayText}
      <span className="animate-pulse text-emerald-500 font-normal">|</span>
    </span>
  );
}

const STATIC_PARTICLES = Array.from({ length: 20 }).map((_, i) => ({
  id: i,
  top: `${(i * 17) % 95}%`,
  left: `${(i * 23) % 95}%`,
  duration: 6 + (i % 5),
  delay: (i % 4) * 0.8,
}));

function BackgroundParticles() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f29370f_1px,transparent_1px),linear-gradient(to_bottom,#1f29370f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-emerald-500/10 rounded-full blur-[140px]" />
      <div className="absolute bottom-1/3 right-10 w-[380px] h-[380px] bg-cyan-500/10 rounded-full blur-[120px]" />

      {STATIC_PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute w-1 h-1 bg-emerald-400/30 rounded-full"
          style={{ top: p.top, left: p.left }}
          animate={{
            y: [-15, 15, -15],
            opacity: [0.2, 0.7, 0.2],
            scale: [0.8, 1.3, 0.8],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const [data, setData] = useState({
    about: defaultAbout,
    skills: defaultSkills,
    projects: defaultProjects,
    experience: defaultExperience,
    contact: defaultContact,
    music: defaultMusic,
  });

  useEffect(() => {
    storage.initialize();

async function fetchCloudData() {
       try {
         // PERBAIKAN 1: Tambahkan Cache-Buster & Header No-Cache
         const res = await fetch(`/api/portfolio?t=${Date.now()}`, {
           cache: 'no-store',
           headers: {
             'Cache-Control': 'no-cache, no-store, must-revalidate',
             'Pragma': 'no-cache',
             'Expires': '0'
           }
         });
         
         const json = await res.json();
         
         if (json.success && json.data) {
           const cloud = json.data;
           
           // PERBAIKAN 2: Prioritaskan Cloud 100%. Abaikan local storage saat load data.
           // Hanya gunakan defaultData JIKA tabel database di cloud memang kosong.
           // JANGAL fallback ke storage saat API success - hanya pakai default jika data kosong
           const newAbout = cloud.about || defaultAbout;
           const newSkills = cloud.skills?.length ? cloud.skills : defaultSkills;
           const newProjects = cloud.projects?.length ? cloud.projects : defaultProjects;
           const newExp = cloud.experiences?.length ? cloud.experiences : defaultExperience;
           const newContact = cloud.contact || defaultContact;
           const newMusic = cloud.music?.length ? cloud.music : defaultMusic;

           setData({
             about: newAbout,
             skills: newSkills,
             projects: newProjects,
             experience: newExp,
             contact: newContact,
             music: newMusic,
           });

           return; // Berhenti di sini jika fetch cloud berhasil (TIDAK fallback ke storage)
         }
         
        // Jika API tapi success=false: gunakan default data saja, BUKAN storage
        setData({
          about: defaultAbout,
          skills: defaultSkills,
          projects: defaultProjects,
          experience: defaultExperience,
          contact: defaultContact,
          music: defaultMusic,
        });
       } catch (e) {
         console.error("Gagal mengambil data dari database cloud", e);
         
         // PERBAIKAN 3: Fallback ke storage HANYA dilakukan jika API benar-benar mati/error.
         setData({
           about: storage.getAbout() || defaultAbout,
           skills: storage.getSkills() || defaultSkills,
           projects: storage.getProjects() || defaultProjects,
           experience: storage.getExperience() || defaultExperience,
           contact: storage.getContact() || defaultContact,
           music: storage.getMusic() || defaultMusic,
         });
       }
     }

    fetchCloudData();
  }, []);

  const { about, skills, projects, experience, contact, music } = data;

  const typewriterTitles = [
    "Ihsan",
    "a Full-Stack Web Dev",
    "a Next.js Architect",
    "a Creative Problem Solver",
  ];

  return (
    <div className="relative min-h-screen bg-[#090d16] text-zinc-100 font-mono selection:bg-emerald-500/30 selection:text-emerald-300">
      <BackgroundParticles />

      <main className="relative z-10 max-w-6xl mx-auto px-6 py-12 flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/40 text-emerald-400 text-xs tracking-wider uppercase mb-8 shadow-[0_0_15px_rgba(16,185,129,0.15)]"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>Status: Available for hire & collaborate</span>
        </motion.div>

        {/* Hero */}
        <section className="text-center max-w-3xl py-12">
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-6xl font-black tracking-tight leading-tight mb-6"
          >
            Hi, I&apos;m <TypewriterEffect words={typewriterTitles} />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-base sm:text-lg leading-relaxed mb-10 font-sans"
          >
            {about?.bio || "Student developer who's building, learning, and experimenting with technology. Currently focused on full-stack web development with Next.js and React."}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-emerald-500 hover:bg-emerald-400 text-zinc-950 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] active:scale-95"
            >
              <Code2 className="w-4 h-4" />
              <span>Explore Projects</span>
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold border border-zinc-700 hover:border-zinc-500 bg-zinc-900/60 hover:bg-zinc-800 text-zinc-300 transition-all active:scale-95 backdrop-blur-sm"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>About Me</span>
            </a>
          </motion.div>
        </section>

        {/* About */}
        <motion.section
          id="about"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="w-full py-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <Terminal className="w-6 h-6 text-emerald-400" />
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100">~/about-me</h2>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-zinc-800 to-transparent ml-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 backdrop-blur-md hover:border-emerald-500/30 transition-all shadow-lg">
              <p className="text-zinc-300 leading-relaxed font-sans mb-6">{about?.bio}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="flex items-center gap-2.5 text-zinc-400 p-3 rounded-lg bg-zinc-950/60 border border-zinc-800">
                  <MapPin className="w-4 h-4 text-rose-400" />
                  <span>Base: {about?.birthPlace || "Jakarta, Indonesia"}</span>
                </div>
                <div className="flex items-center gap-2.5 text-zinc-400 p-3 rounded-lg bg-zinc-950/60 border border-zinc-800">
                  <Target className="w-4 h-4 text-amber-400" />
                  <span>Focus: {about?.currentFocus || "Full-stack Engineering"}</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 backdrop-blur-md flex flex-col items-center justify-center text-center group hover:border-emerald-500/30 transition-all">
              <div className="relative w-28 h-28 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 p-0.5 shadow-[0_0_25px_rgba(16,185,129,0.2)] group-hover:scale-105 transition-transform mb-4">
                <div className="w-full h-full bg-zinc-950 rounded-2xl flex items-center justify-center overflow-hidden">
                  <img 
                    src="/profile.jpg" 
                    alt="Profile Photo" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <span className="text-xs text-zinc-400 uppercase tracking-widest font-semibold">Ihsan Hafidz</span>
              <span className="text-[11px] text-emerald-400/80 font-mono mt-0.5">Software Developer</span>
            </div>
          </div>
        </motion.section>

        {/* Skills */}
        <motion.section
          id="skills"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="w-full py-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <Layers className="w-6 h-6 text-emerald-400" />
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100">~/skills-and-tools</h2>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-zinc-800 to-transparent ml-4" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
            {skills?.map((skill) => (
              <motion.div
                key={skill.id}
                whileHover={{ y: -3, scale: 1.02 }}
                className="p-3.5 rounded-xl border border-zinc-800/80 bg-zinc-900/30 backdrop-blur-sm flex items-center justify-between hover:border-emerald-500/40 hover:bg-zinc-800/40 transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  {getSkillIcon(skill.name)}
                  <span className="text-xs font-semibold text-zinc-200 group-hover:text-emerald-400 transition-colors">
                    {skill.name}
                  </span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-zinc-800/80 border border-zinc-700/50 text-zinc-400 font-mono">
                  {skill.level}%
                </span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Journey */}
        <motion.section
          id="journey"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="w-full py-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="w-6 h-6 text-emerald-400" />
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100">~/learning-timeline</h2>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-zinc-800 to-transparent ml-4" />
          </div>

          <div className="relative border-l border-zinc-800/80 ml-4 space-y-8">
            {experience?.map((exp) => (
              <div key={exp.id} className="relative pl-8 group">
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-zinc-900 bg-emerald-500 group-hover:ring-4 group-hover:ring-emerald-500/20 transition-all" />
                <div className="p-5 rounded-xl border border-zinc-800/80 bg-zinc-900/40 hover:border-emerald-500/30 transition-all backdrop-blur-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-base font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors">
                      {exp.title}
                    </h3>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 border border-zinc-700/50">
                      {exp.year}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Projects */}
        <motion.section
          id="projects"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="w-full py-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <Briefcase className="w-6 h-6 text-emerald-400" />
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100">~/featured-projects</h2>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-zinc-800 to-transparent ml-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects?.map((project) => (
              <motion.div
                key={project.id}
                whileHover={{ y: -5 }}
                className="flex flex-col justify-between p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 hover:border-emerald-500/40 hover:shadow-[0_0_25px_rgba(16,185,129,0.1)] transition-all backdrop-blur-sm group"
              >
                <div>
                  {project.image && (
                    <div className="w-full h-40 mb-5 rounded-xl overflow-hidden border border-zinc-800/60 relative">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent" />
                    </div>
                  )}

                  <div className="flex items-center justify-between mb-4">
                    <FolderGit2 className="w-7 h-7 text-emerald-400" />
                    <div className="flex gap-3">
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-emerald-400 transition-colors">
                          <IconGithub className="w-4 h-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-emerald-400 transition-colors">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-zinc-100 group-hover:text-emerald-400 transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-sans leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-zinc-800/60">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="text-[10px] px-2 py-0.5 rounded-md bg-zinc-950 border border-zinc-800 text-emerald-400/90 font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Music */}
        <motion.section
          id="music"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="w-full py-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <Music2 className="w-6 h-6 text-emerald-400" />
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100">~/coding-vibes</h2>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-zinc-800 to-transparent ml-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {music?.length > 0 ? (
              music.map((track) => (
                <div key={track.id} className="flex items-center justify-between p-4 rounded-xl border border-zinc-800/80 bg-zinc-900/40 backdrop-blur-sm hover:border-emerald-500/30 transition-all">
                  <div className="flex items-center gap-3.5 overflow-hidden">
                    {track.thumbnail ? (
                      <img 
                        src={track.thumbnail} 
                        alt={track.title} 
                        className="w-10 h-10 rounded-lg object-cover border border-zinc-800/80 shadow-md flex-shrink-0" 
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-emerald-950/60 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                        <Music2 className="w-5 h-5" />
                      </div>
                    )}
                    
                    <div className="overflow-hidden">
                      <h4 className="text-xs font-bold text-zinc-100 truncate">{track.title}</h4>
                      <p className="text-[11px] text-zinc-400 truncate">{track.artist || "Favorite Track"}</p>
                    </div>
                  </div>
                  <a href={track.url} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-zinc-800/80 hover:bg-emerald-500 hover:text-zinc-950 text-zinc-300 transition-colors ml-2">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              ))
            ) : (
              <p className="text-xs text-zinc-500 font-mono col-span-2 text-center py-4">
                No music configured yet. Add tracks in admin panel.
              </p>
            )}
          </div>
        </motion.section>

        {/* Contact */}
        <motion.section
          id="contact"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="w-full py-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <Mail className="w-6 h-6 text-emerald-400" />
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100">~/get-in-touch</h2>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-zinc-800 to-transparent ml-4" />
          </div>

          <div className="p-8 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 backdrop-blur-md flex flex-col md:flex-row gap-8 items-center justify-between">
            <div className="space-y-4 max-w-md">
              <h3 className="text-xl font-bold text-zinc-100">Let&apos;s build something great together</h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed">
                Open for collaboration, freelance opportunities, or just having a chat about tech and development.
              </p>
              
              <div className="flex gap-3 pt-2">
                {contact?.github && (
                  <a href={contact.github} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-950/80 hover:border-emerald-500/40 hover:text-emerald-400 text-zinc-400 transition-all">
                    <IconGithub className="w-4 h-4" />
                  </a>
                )}
                {contact?.linkedin && (
                  <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-950/80 hover:border-emerald-500/40 hover:text-emerald-400 text-zinc-400 transition-all">
                    <IconLinkedin className="w-4 h-4" />
                  </a>
                )}
                {contact?.instagram && (
                  <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-950/80 hover:border-emerald-500/40 hover:text-emerald-400 text-zinc-400 transition-all">
                    <IconInstagram className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            <a href={`mailto:${contact?.email || "ihsanhafidz@example.com"}`} className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl font-bold bg-emerald-500 hover:bg-emerald-400 text-zinc-950 transition-all shadow-[0_0_25px_rgba(16,185,129,0.3)] hover:shadow-[0_0_35px_rgba(16,185,129,0.5)] active:scale-95 flex-shrink-0">
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </a>
          </div>
        </motion.section>

        <footer className="w-full py-8 text-center text-xs text-zinc-600 font-mono border-t border-zinc-900 mt-12">
          <p>© {new Date().getFullYear()} Ihsan Hafidz. Built with love and Next.js, TailwindCSS & Framer Motion.</p>
        </footer>

      </main>
    </div>
  );
}