"use client";

// Tambahkan dua baris ini di bagian atas src/app/page.tsx
import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  defaultAbout,
  defaultSkills,
  defaultProjects,
  defaultExperience,
  defaultContact,
  defaultMusic,
} from "@/data/default-data";
import {
  LogOut,
  RotateCcw,
  Save,
  Plus,
  Trash2,
  User,
  Code,
  Briefcase,
  Layers,
  ArrowLeft,
  CheckCircle2,
  Lock,
  Eye,
  EyeOff,
  Mail,
} from "lucide-react";
import Link from "next/link";
import { storage, generateId } from "@/lib/storage";
import type { Project, Skill, Experience, Contact, Music, About } from "@/types";

type TabType = "about" | "skills" | "projects" | "journey" | "music" | "contact";

function IconMusic(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18V5l12-2v13"></path>
      <circle cx="6" cy="18" r="3"></circle>
      <circle cx="18" cy="16" r="3"></circle>
    </svg>
  );
}

const TABS = [
  { id: "about" as TabType, label: "About Me", icon: User },
  { id: "skills" as TabType, label: "Skills", icon: Code },
  { id: "projects" as TabType, label: "Projects", icon: Layers },
  { id: "journey" as TabType, label: "Journey", icon: Briefcase },
  { id: "music" as TabType, label: "Music", icon: IconMusic },
  { id: "contact" as TabType, label: "Contact", icon: Mail },
];

export default function AdminPage() {
  const [isMounted, setIsMounted] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [pinInput, setPinInput] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [loginError, setLoginError] = useState("");

  const [activeTab, setActiveTab] = useState<TabType>("about");
  const [toast, setToast] = useState("");

  const [about, setAbout] = useState<About | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [contact, setContact] = useState<Contact | null>(null);
  const [music, setMusic] = useState<Music[]>([]);

 const loadAllData = useCallback(async () => {
    storage.initialize();
    try {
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
        
        // Cek jika database masih kosong, berikan default data agar form tidak blank
        setAbout(cloud.about || defaultAbout);
        setSkills(cloud.skills?.length ? cloud.skills : defaultSkills);
        setProjects(cloud.projects?.length ? cloud.projects : defaultProjects);
        setExperiences(cloud.experiences?.length ? cloud.experiences : defaultExperience);
        setContact(cloud.contact || defaultContact);
        setMusic(cloud.music?.length ? cloud.music : defaultMusic);
        return;
      }
    } catch (e) {
      console.error("Gagal memuat dari API portfolio", e);
    }

    // Fallback jika API gagal total
    setAbout(storage.getAbout() || defaultAbout);
    setSkills(storage.getSkills() || defaultSkills);
    setProjects(storage.getProjects() || defaultProjects);
    setExperiences(storage.getExperience() || defaultExperience);
    setContact(storage.getContact() || defaultContact);
    setMusic(storage.getMusic() || defaultMusic);
  }, []);

 useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
    const auth = sessionStorage.getItem("admin_auth_status");
    if (auth === "true") {
      setIsAuthenticated(true);
    }
    loadAllData();
  }, [loadAllData]);

  if (!isMounted) {
    return <div className="min-h-screen bg-[#090d16]" />;
  }

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === "135209") {
      sessionStorage.setItem("admin_auth_status", "true");
      setIsAuthenticated(true);
      setLoginError("");
    } else {
      setLoginError("PIN salah! Gunakan PIN: 135209");
    }
  };

 const handleSaveAll = async () => {
    if (about) storage.saveAbout(about);
    storage.saveSkills(skills);
    storage.saveProjects(projects);
    storage.saveExperience(experiences);
    if (contact) storage.saveContact(contact);
    storage.saveMusic(music);

    try {
      const response = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          about, 
          skills, 
          projects, 
          experiences, 
          contact, 
          music 
        }),
      });
      const result = await response.json();
      if (!result.success) {
        console.error("Gagal dari server:", result.error);
      }
    } catch (e) {
      console.error("Gagal sinkronisasi database cloud", e);
    }

    showToast("Semua perubahan berhasil disimpan ke Cloud Database!");
  };

  const handleReset = () => {
    if (confirm("Kembalikan semua data ke pengaturan default?")) {
      storage.resetAll();
      loadAllData();
      showToast("Data berhasil direset ke default.");
    }
  };

  const updateSkill = (index: number, updates: Partial<Skill>) => {
    const next = [...skills];
    next[index] = { ...next[index], ...updates };
    setSkills(next);
  };

  const updateProject = (index: number, updates: Partial<Project>) => {
    const next = [...projects];
    next[index] = { ...next[index], ...updates };
    setProjects(next);
  };

  const updateExperience = (index: number, updates: Partial<Experience>) => {
    const next = [...experiences];
    next[index] = { ...next[index], ...updates };
    setExperiences(next);
  };

  const updateMusic = (index: number, updates: Partial<Music>) => {
    const next = [...music];
    next[index] = { ...next[index], ...updates };
    if (updates.url !== undefined) {
      const isYoutube = updates.url.includes("youtube") || updates.url.includes("youtu.be");
      next[index].platform = isYoutube ? "youtube" : "spotify";
    }
    setMusic(next);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#090d16] flex items-center justify-center p-6 text-white font-mono selection:bg-emerald-500/30">
        <div className="w-full max-w-sm bg-zinc-900/40 border border-zinc-800/80 p-8 rounded-2xl backdrop-blur-md space-y-6">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-emerald-400 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Terminal
          </Link>
          <div className="space-y-1">
            <div className="w-10 h-10 rounded-lg bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-3 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-zinc-100">System Admin</h1>
            <p className="text-xs text-zinc-400">Authenticate to modify portfolio data.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <input
                type={showPin ? "text" : "password"}
                maxLength={6}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="••••••"
                className="w-full bg-zinc-950/80 border border-zinc-800 rounded-lg px-4 py-2.5 text-center text-lg tracking-[0.5em] focus:outline-none focus:border-emerald-500 transition-colors"
                required
              />
              <button
                type="button"
                onClick={() => setShowPin(!showPin)}
                className="absolute right-3 top-3 text-zinc-500 hover:text-emerald-400 transition-colors"
              >
                {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {loginError && <p className="text-xs text-rose-400 text-center">{loginError}</p>}
            <button type="submit" className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm rounded-lg transition-all active:scale-95 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
              Access Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090d16] text-zinc-100 font-mono">
      <header className="border-b border-zinc-800/80 bg-zinc-900/40 backdrop-blur-md px-6 py-4 flex flex-wrap gap-4 items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-xs text-zinc-400 hover:text-emerald-400 flex items-center gap-1 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" /> View Live
          </Link>
          <span className="text-zinc-700">|</span>
          <h1 className="font-bold text-sm tracking-wide text-zinc-200">PORTFOLIO_CTRL</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button onClick={handleReset} className="px-3 py-1.5 text-xs text-rose-400 border border-rose-500/20 hover:bg-rose-950/40 rounded-lg flex items-center gap-1 transition-colors">
            <RotateCcw className="w-3.5 h-3.5" /> Reset Default
          </button>
          <button onClick={handleSaveAll} className="px-4 py-1.5 text-xs font-bold bg-emerald-500 text-zinc-950 hover:bg-emerald-400 rounded-lg flex items-center gap-1 transition-all shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <Save className="w-3.5 h-3.5" /> Save Changes
          </button>
          <button onClick={() => { sessionStorage.removeItem("admin_auth_status"); setIsAuthenticated(false); }} className="p-1.5 text-zinc-400 hover:text-emerald-400 rounded-lg border border-zinc-800 bg-zinc-950/50 transition-colors" title="Keluar">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="flex flex-wrap gap-2 border-b border-zinc-800/80 pb-4 mb-6 overflow-x-auto hide-scrollbar">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.1)]"
                    : "bg-zinc-900/40 border border-zinc-800/80 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
                }`}
              >
                <Icon className="w-3.5 h-3.5" /> {tab.label}
              </button>
            );
          })}
        </div>

        <div className="pb-24">
          {activeTab === "about" && about && (
            <div className="bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-2xl space-y-4 backdrop-blur-sm">
              <h2 className="text-sm font-bold text-zinc-200">Personal Information</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-zinc-400">Birthplace & Base</label>
                  <input type="text" value={about.birthPlace} onChange={(e) => setAbout({ ...about, birthPlace: e.target.value })} className="w-full mt-1.5 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500/50 text-zinc-300 transition-colors" />
                </div>
                <div>
                  <label className="text-xs text-zinc-400">Current Focus</label>
                  <input type="text" value={about.currentFocus} onChange={(e) => setAbout({ ...about, currentFocus: e.target.value })} className="w-full mt-1.5 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500/50 text-zinc-300 transition-colors" />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs text-zinc-400">Main Biography</label>
                  <textarea rows={4} value={about.bio} onChange={(e) => setAbout({ ...about, bio: e.target.value })} className="w-full mt-1.5 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500/50 text-zinc-300 transition-colors" />
                </div>
              </div>
            </div>
          )}

          {activeTab === "skills" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-sm font-bold text-zinc-200">Technical Skills</h2>
                <button onClick={() => setSkills([...skills, { id: generateId(), name: "New Skill", category: "Frontend", level: 50 }])} className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 text-xs font-semibold rounded-lg flex items-center gap-1 transition-colors">
                  <Plus className="w-3.5 h-3.5" /> Add Skill
                </button>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {skills.map((skill, idx) => (
                  <div key={skill.id} className="bg-zinc-900/40 border border-zinc-800/80 p-4 rounded-xl flex flex-col sm:flex-row items-center gap-3">
                    <input type="text" value={skill.name} onChange={(e) => updateSkill(idx, { name: e.target.value })} className="flex-1 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 text-sm w-full focus:outline-none focus:border-emerald-500/50 text-zinc-300 transition-colors" />
                    <select value={skill.category} onChange={(e) => updateSkill(idx, { category: e.target.value as Skill["category"] })} className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-zinc-400 focus:outline-none focus:border-emerald-500/50">
                      <option value="Frontend">Frontend</option>
                      <option value="Backend">Backend</option>
                      <option value="Database">Database</option>
                      <option value="Tools">Tools</option>
                      <option value="Other">Other</option>
                    </select>
                    <div className="flex items-center gap-2 w-full sm:w-32">
                      <input type="range" min={10} max={100} value={skill.level} onChange={(e) => updateSkill(idx, { level: Number(e.target.value) })} className="w-full accent-emerald-500" />
                      <span className="text-xs text-zinc-500 w-8">{skill.level}%</span>
                    </div>
                    <button onClick={() => setSkills(skills.filter((s) => s.id !== skill.id))} className="p-1.5 text-rose-400 hover:bg-rose-500/10 rounded-md transition-colors self-end sm:self-center">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "projects" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-sm font-bold text-zinc-200">Portfolio Projects</h2>
                <button onClick={() => setProjects([...projects, { id: generateId(), title: "New Project", description: "Project description...", technologies: ["React", "Tailwind"], year: new Date().getFullYear().toString(), featured: false }])} className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 text-xs font-semibold rounded-lg flex items-center gap-1 transition-colors">
                  <Plus className="w-3.5 h-3.5" /> Add Project
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.map((proj, idx) => (
                  <div key={proj.id} className="bg-zinc-900/40 border border-zinc-800/80 p-5 rounded-2xl space-y-3">
                    <div className="flex justify-between items-center">
                      <input type="text" value={proj.title} onChange={(e) => updateProject(idx, { title: e.target.value })} className="font-bold bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 text-sm w-full max-w-[200px] focus:outline-none focus:border-emerald-500/50 text-zinc-200" />
                      <button onClick={() => setProjects(projects.filter((p) => p.id !== proj.id))} className="p-1.5 text-rose-400 hover:bg-rose-500/10 rounded-md transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <textarea rows={3} value={proj.description} onChange={(e) => updateProject(idx, { description: e.target.value })} placeholder="Project description..." className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-400 focus:outline-none focus:border-emerald-500/50" />
                    <input type="text" placeholder="Tech stack (comma separated)" value={proj.technologies.join(", ")} onChange={(e) => updateProject(idx, { technologies: e.target.value.split(",").map((t) => t.trim()) })} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-emerald-400 focus:outline-none focus:border-emerald-500/50" />
                    <div className="grid grid-cols-2 gap-3">
                      <input type="text" placeholder="GitHub URL" value={proj.githubUrl || ""} onChange={(e) => updateProject(idx, { githubUrl: e.target.value })} className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-emerald-500/50 text-zinc-400" />
                      <input type="text" placeholder="Live Demo URL" value={proj.liveUrl || ""} onChange={(e) => updateProject(idx, { liveUrl: e.target.value })} className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-emerald-500/50 text-zinc-400" />
                    </div>
                    <input type="text" placeholder="Image URL (Opsional, paste link gambar/thumbnail project)" value={proj.image || ""} onChange={(e) => updateProject(idx, { image: e.target.value })} className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-emerald-500/50 text-emerald-400/80" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "journey" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-sm font-bold text-zinc-200">Learning Timeline</h2>
                <button onClick={() => setExperiences([...experiences, { id: generateId(), title: "New Milestone", description: "Milestone detail...", year: new Date().getFullYear().toString(), type: "learning" }])} className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 text-xs font-semibold rounded-lg flex items-center gap-1 transition-colors">
                  <Plus className="w-3.5 h-3.5" /> Add Milestone
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {experiences.map((exp, idx) => (
                  <div key={exp.id} className="bg-zinc-900/40 border border-zinc-800/80 p-4 rounded-xl space-y-3">
                    <div className="flex gap-2 items-start">
                      <input type="text" value={exp.year} onChange={(e) => updateExperience(idx, { year: e.target.value })} className="w-16 bg-zinc-950 border border-zinc-800 rounded px-2 py-1.5 text-xs font-bold focus:outline-none text-emerald-400" />
                      <input type="text" value={exp.title} onChange={(e) => updateExperience(idx, { title: e.target.value })} placeholder="Milestone Title" className="flex-1 bg-zinc-950 border border-zinc-800 rounded px-2 py-1.5 text-sm font-bold focus:outline-none text-zinc-200" />
                      <button onClick={() => setExperiences(experiences.filter((e) => e.id !== exp.id))} className="p-1.5 text-rose-400 hover:bg-rose-500/10 rounded-md transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <textarea rows={2} value={exp.description} onChange={(e) => updateExperience(idx, { description: e.target.value })} className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-2 text-xs text-zinc-400 focus:outline-none focus:border-emerald-500/50" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "music" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-sm font-bold text-zinc-200">Coding Vibes (Music)</h2>
                <button onClick={() => setMusic([...music, { id: generateId(), platform: "spotify", url: "", title: "New Track", artist: "Artist" }])} className="px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 text-xs font-semibold rounded-lg flex items-center gap-1 transition-colors">
                  <Plus className="w-3.5 h-3.5" /> Add Track
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {music.map((item, idx) => (
                  <div key={item.id} className="bg-zinc-900/40 border border-zinc-800/80 p-4 rounded-xl space-y-3">
                    <div className="flex justify-between items-center gap-2">
                      <input type="text" placeholder="Track Title" value={item.title} onChange={(e) => updateMusic(idx, { title: e.target.value })} className="font-bold bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-sm flex-1 focus:outline-none text-zinc-200" />
                      <input type="text" placeholder="Artist" value={item.artist || ""} onChange={(e) => updateMusic(idx, { artist: e.target.value })} className="bg-zinc-950 border border-zinc-800 rounded px-3 py-1.5 text-xs w-1/3 focus:outline-none text-zinc-400" />
                      <button onClick={() => setMusic(music.filter((m) => m.id !== item.id))} className="p-1.5 text-rose-400 hover:bg-rose-500/10 rounded-md transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <input type="text" placeholder="Spotify / YouTube URL" value={item.url} onChange={(e) => updateMusic(idx, { url: e.target.value })} className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-2 text-xs text-zinc-400 focus:outline-none focus:border-emerald-500/50" />
                    <input type="text" placeholder="Cover Thumbnail URL (Opsional, paste link gambar album)" value={item.thumbnail || ""} onChange={(e) => updateMusic(idx, { thumbnail: e.target.value })} className="w-full bg-zinc-950 border border-zinc-800 rounded px-3 py-2 text-xs focus:outline-none focus:border-emerald-500/50 text-emerald-400/80" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "contact" && contact && (
            <div className="bg-zinc-900/40 border border-zinc-800/80 p-6 rounded-2xl space-y-4 backdrop-blur-sm">
              <h2 className="text-sm font-bold text-zinc-200">Social Links & Contact</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-zinc-400">Email Address</label>
                  <input type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} className="w-full mt-1.5 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500/50 text-zinc-300 transition-colors" />
                </div>
                <div>
                  <label className="text-xs text-zinc-400">GitHub URL</label>
                  <input type="text" value={contact.github} onChange={(e) => setContact({ ...contact, github: e.target.value })} className="w-full mt-1.5 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500/50 text-zinc-300 transition-colors" />
                </div>
                <div>
                  <label className="text-xs text-zinc-400">Instagram URL</label>
                  <input type="text" value={contact.instagram} onChange={(e) => setContact({ ...contact, instagram: e.target.value })} className="w-full mt-1.5 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500/50 text-zinc-300 transition-colors" />
                </div>
                <div>
                  <label className="text-xs text-zinc-400">LinkedIn URL</label>
                  <input type="text" value={contact.linkedin} onChange={(e) => setContact({ ...contact, linkedin: e.target.value })} className="w-full mt-1.5 bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500/50 text-zinc-300 transition-colors" />
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {toast && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="fixed bottom-6 right-6 bg-emerald-500 text-zinc-950 px-4 py-3 rounded-lg text-xs font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)] z-50">
          <CheckCircle2 className="w-4 h-4" /> {toast}
        </motion.div>
      )}
    </div>
  );
}