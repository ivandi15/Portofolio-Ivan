import React, { useEffect, useMemo, useState } from "react";
import { User, MapPin, GraduationCap, Mail, Calendar } from "lucide-react";
import { profileData } from "../data/portfolioData";

function TypewriterRole({ roles, typingSpeed = 85, deletingSpeed = 45, pauseMs = 1400, loop = true }) {
  const roleList = useMemo(() => {
    if (Array.isArray(roles)) return roles.filter(Boolean);
    return roles ? [roles] : [];
  }, [roles]);

  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (roleList.length === 0) return;

    const currentRole = roleList[roleIndex % roleList.length];
    const isLastRole = roleIndex === roleList.length - 1;

    let timeout;

    if (!isDeleting && text.length < currentRole.length) {
      timeout = setTimeout(() => {
        setText(currentRole.slice(0, text.length + 1));
      }, typingSpeed);
    } else if (!isDeleting && text.length === currentRole.length) {
      if (!loop && isLastRole) return;
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, pauseMs);
    } else if (isDeleting && text.length > 0) {
      timeout = setTimeout(() => {
        setText(currentRole.slice(0, text.length - 1));
      }, deletingSpeed);
    } else if (isDeleting && text.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roleList.length);
    }

    return () => clearTimeout(timeout);
  }, [roleList, roleIndex, text, isDeleting, typingSpeed, deletingSpeed, pauseMs, loop]);

  if (roleList.length === 0) return null;

  return (
    <div className="mt-4 text-center">
      <div className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/25 min-h-[2.25rem]">
        <span>{text}</span>
        <span className="ml-0.5 inline-block w-0.5 h-4 bg-cyan-400 animate-pulse" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function About({ darkMode, bgCard, textMuted }) {
  return (
    <section id="about" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`rounded-3xl border p-8 sm:p-12 transition-colors ${bgCard}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative group w-64 h-64 sm:w-80 sm:h-80">
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-indigo-500 to-cyan-400 opacity-30 blur-lg group-hover:opacity-50 transition-opacity duration-500" />
                <img
                  src={profileData.photo}
                  alt={`Foto Profil ${profileData.name}`}
                  className="relative w-full h-full object-cover rounded-3xl border-2 border-indigo-500/30 shadow-xl"
                />
              </div>

              <TypewriterRole roles={profileData.role} />
            </div>

            <div className="lg:col-span-7">
              <div className="inline-flex items-center space-x-2 text-indigo-500 font-semibold text-sm mb-3">
                <User className="w-4 h-4" />
                <span>Tentang Saya</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">{profileData.name}</h2>
              <p className={`text-base text-justify leading-relaxed mb-6 ${textMuted}`}>{profileData.bio}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: <MapPin className="w-5 h-5 text-indigo-500" />, label: "Domisili", value: profileData.location },
                  { icon: <GraduationCap className="w-5 h-5 text-cyan-500" />, label: "Pendidikan", value: profileData.education },
                  { icon: <Mail className="w-5 h-5 text-purple-500" />, label: "Email", value: profileData.email },
                  { icon: <Calendar className="w-5 h-5 text-emerald-500" />, label: "Status", value: profileData.status },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-2xl border flex items-center space-x-3 ${
                      darkMode ? "bg-slate-800/50 border-slate-700/50" : "bg-slate-50 border-slate-200"
                    }`}
                  >
                    <div className="shrink-0">{item.icon}</div>
                    <div>
                      <p className={`text-xs ${textMuted}`}>{item.label}</p>
                      <p className="font-semibold text-sm">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
