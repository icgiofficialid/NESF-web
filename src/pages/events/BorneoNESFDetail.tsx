// ================================================================
// BorneoNESFDetail.tsx — Halaman Detail Borneo-NESF 2027
// Path: src/pages/events/BorneoNESFDetail.tsx
//
// Desain editorial modern: tipografi tegas (Bricolage Grotesque +
// DM Sans + JetBrains Mono), palet rimba gelap & kertas alabaster,
// grid arsitektural berjarak rapi tanpa ornamen berlebihan.
// ================================================================

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  Cpu,
  FileText,
  FlaskConical,
  Globe,
  HeartPulse,
  Leaf,
  Mail,
  MapPin,
  Users,
  Award,
} from "lucide-react";
import SiteShell from "@/components/nesf/NesfShell";
import { getEventMeta } from "@/config/eventRegistry";
import borneonesf from "@/config/events/borneonesf";

const SLUG = "borneo-nesf-2027";

const iconMap: Record<string, React.ElementType> = {
  Cpu,
  Leaf,
  HeartPulse,
  FlaskConical,
  Users,
};

const NAV_SECTIONS = [
  { id: "timeline",   label: "Timeline" },
  { id: "about",      label: "Tentang" },
  { id: "categories", label: "Kategori" },
  { id: "evaluation", label: "Penilaian" },
  { id: "schedule",   label: "Jadwal" },
  { id: "register",   label: "Pendaftaran" },
] as const;

type SectionId = (typeof NAV_SECTIONS)[number]["id"];

const AWARD_ACCENTS = [
  { bar: "#D4A039", badge: "Emas" },
  { bar: "#9CA8A3", badge: "Perak" },
  { bar: "#B87852", badge: "Perunggu" },
];

const BorneoNESFDetail = () => {
  const navigate = useNavigate();
  const meta = getEventMeta(SLUG);
  const data = borneonesf;
  const registrationOpen = !!meta?.registrationOpen;

  const [activeSection, setActiveSection] = useState<SectionId>("timeline");
  const [scheduleMode, setScheduleMode] = useState<"offline" | "online">("offline");
  const [imgError, setImgError] = useState(false);

  const rankedAwards = data.awards.slice(0, 3);
  const specialAwards = data.awards.slice(3);
  const timelineItems = data.timeline ?? [];

  const activeSchedule =
    scheduleMode === "offline"
      ? (data.scheduleOffline ?? [])
      : (data.scheduleOnline ?? []);

  const onlinePrice = meta?.pricing?.["Online Competition"];
  const offlinePrice = meta?.pricing?.["Offline Competition"];
  const heroCover = meta?.coverImage ?? meta?.coverImageLandscape;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as SectionId);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    NAV_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 124;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const goRegister = () => {
    navigate(`/register/${SLUG}`);
  };

  return (
    <SiteShell>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

        .borneo-root {
          font-family: 'DM Sans', ui-sans-serif, system-ui, sans-serif;
          background-color: #F7F6F2;
          color: #111915;
          letter-spacing: -0.005em;
        }
        .borneo-root h1,
        .borneo-root h2,
        .borneo-root h3,
        .borneo-root h4,
        .borneo-display {
          font-family: 'Bricolage Grotesque', 'DM Sans', ui-sans-serif, system-ui, sans-serif;
          letter-spacing: -0.025em;
        }
        .borneo-mono {
          font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
          font-variant-numeric: tabular-nums;
        }
      `}</style>

      <div className="borneo-root w-full min-h-screen">
        {/* ── Sticky Sub-Bar ─────────────────────────────────────────────── */}
        <div className="sticky top-[60px] z-30 border-b border-[#E4E2DA] bg-[#F7F6F2]/95 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => navigate("/events")}
              className="inline-flex items-center gap-2 text-xs font-medium text-[#47554E] hover:text-[#081711] transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Event Mendatang</span>
            </button>

            <nav
              aria-label="Navigasi bagian halaman"
              className="hidden md:flex items-center gap-1 overflow-x-auto"
            >
              {NAV_SECTIONS.map(({ id, label }) => {
                const isActive = activeSection === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => scrollTo(id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      isActive
                        ? "bg-[#081711] text-[#F7F6F2]"
                        : "text-[#47554E] hover:text-[#081711] hover:bg-[#EAE8E0]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </nav>

            <span className="borneo-mono text-[11px] font-medium text-[#184E37] shrink-0">
              BORNEO-NESF · 2027
            </span>
          </div>
        </div>

        {/* ── HERO — Editorial Split ─────────────────────────────────────── */}
        <section className="bg-[#081711] text-[#F7F6F2] border-b border-[#183024]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-12 md:pt-16 md:pb-16">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left column — Typography & CTAs */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2.5 mb-7">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C68B2C]" />
                  <span className="borneo-mono text-[11px] uppercase tracking-[0.18em] text-[#A8B8AF]">
                    {data.labels.heroBadge}
                  </span>
                </div>

                <h1 className="borneo-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold leading-[1.04] text-white">
                  Borneo National
                  <br />
                  Science Fair{" "}
                  <span className="text-[#D4A039]">2027</span>
                </h1>

                <p className="mt-6 text-[15px] sm:text-base leading-relaxed text-[#B5C4BC] max-w-xl">
                  Kompetisi riset, inovasi, dan rekayasa sains tingkat nasional di
                  Universitas Palangka Raya — mempertemukan pelajar SD, SMP/SMA, dan
                  Perguruan Tinggi dalam format Offline maupun Online.
                </p>

                {/* Key Dates Strip */}
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#1B3327] border border-[#1B3327] rounded-lg overflow-hidden max-w-xl">
                  <div className="bg-[#0D2118] px-4 py-3.5">
                    <p className="borneo-mono text-[10px] uppercase tracking-[0.14em] text-[#8FA499]">
                      Deadline Daftar
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#E8BC66]">
                      16 Februari 2027
                    </p>
                  </div>
                  <div className="bg-[#0D2118] px-4 py-3.5">
                    <p className="borneo-mono text-[10px] uppercase tracking-[0.14em] text-[#8FA499]">
                      Payment &amp; Berkas
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      21 Februari 2027
                    </p>
                  </div>
                  <div className="bg-[#0D2118] px-4 py-3.5">
                    <p className="borneo-mono text-[10px] uppercase tracking-[0.14em] text-[#8FA499]">
                      Pelaksanaan
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {meta?.dateRange ?? "25–27 Maret 2027"}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {registrationOpen ? (
                    <button
                      type="button"
                      onClick={() => scrollTo("register")}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-[#D4A039] text-[#081711] hover:bg-[#E1B151] transition-colors"
                    >
                      Daftar Sekarang
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => scrollTo("timeline")}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold bg-[#132C21] text-[#D7E2DC] border border-[#244435] hover:border-[#34614C] transition-colors"
                    >
                      <Calendar className="w-4 h-4 text-[#D4A039]" />
                      Pendaftaran Segera Dibuka
                    </button>
                  )}

                  {data.guidebookUrl && (
                    <a
                      href={data.guidebookUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium text-[#E4ECE7] border border-[#244435] hover:bg-[#10261C] transition-colors"
                    >
                      <FileText className="w-4 h-4 text-[#8FA499]" />
                      Buku Panduan
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#8FA499]" />
                    </a>
                  )}
                </div>
              </div>

              {/* Right column — Editorial Poster Frame */}
              <div className="lg:col-span-5">
                <div className="rounded-xl overflow-hidden border border-[#1E392C] bg-[#0D2118]">
                  <div className="relative aspect-[4/3] lg:aspect-[4/4.3] overflow-hidden bg-[#0F261C]">
                    {heroCover && !imgError ? (
                      <img
                        src={heroCover}
                        alt="Borneo National Science Fair 2027"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col justify-between p-7 bg-[#0E241A]">
                        <span className="borneo-mono text-[11px] uppercase tracking-[0.2em] text-[#D4A039]">
                          ICGI · NESF 2027
                        </span>
                        <div>
                          <p className="borneo-display text-3xl font-bold text-white leading-tight">
                            Palangka Raya
                          </p>
                          <p className="text-sm text-[#9EB3A7] mt-1">
                            Kalimantan Tengah, Indonesia
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="px-4 py-3.5 border-t border-[#1E392C] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <MapPin className="w-3.5 h-3.5 text-[#D4A039] shrink-0" />
                      <span className="text-xs text-[#C8D5CE] truncate">
                        Universitas Palangka Raya
                      </span>
                    </div>
                    <span className="borneo-mono text-[10px] uppercase tracking-[0.14em] text-[#8FA499] shrink-0">
                      25–27 MAR 2027
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom 4-col architectural spec strip */}
            <div className="mt-12 pt-8 border-t border-[#183024] grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-[#183024]">
              {data.stats.map((s) => (
                <div key={s.label} className="md:px-6 first:md:pl-0 last:md:pr-0">
                  <p className="borneo-mono text-2xl sm:text-3xl font-semibold text-white">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs text-[#8FA499]">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Organizers — Clean Static Strip ────────────────────────────── */}
        {data.organizers && data.organizers.length > 0 && (
          <section className="bg-white border-b border-[#E4E2DA]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <p className="borneo-mono text-[11px] uppercase tracking-[0.18em] text-[#6B7A72] shrink-0">
                Diselenggarakan Bersama
              </p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4 md:justify-end">
                {data.organizers.map((org) => (
                  <img
                    key={org.name}
                    src={org.logo}
                    alt={org.name}
                    loading="lazy"
                    className="h-11 sm:h-12 w-auto max-w-[140px] object-contain opacity-85 hover:opacity-100 transition-opacity"
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── 01 · TIMELINE BORNEO-NESF 2027 ─────────────────────────────── */}
        {timelineItems.length > 0 && (
          <section id="timeline" className="py-16 md:py-24 border-b border-[#E4E2DA]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
                <div>
                  <p className="borneo-mono text-xs uppercase tracking-[0.18em] text-[#184E37] mb-3">
                    01 / Timeline Borneo-NESF 2027
                  </p>
                  <h2 className="borneo-display text-3xl md:text-4xl font-bold text-[#081711]">
                    Linimasa Pendaftaran &amp; Kegiatan
                  </h2>
                </div>
                <div className="flex items-center gap-5 text-xs text-[#54635B]">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#C68B2C]" />
                    Batas Waktu (Februari)
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#184E37]" />
                    Hari Kegiatan (Maret)
                  </span>
                </div>
              </div>

              {/* Architectural 5-column connected timeline */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-[#E4E2DA] border border-[#E4E2DA] rounded-xl overflow-hidden">
                {timelineItems.map((item, idx) => {
                  const isDeadline = item.phase === "pra-acara";
                  return (
                    <div
                      key={item.date + item.title}
                      className="bg-white p-6 flex flex-col justify-between relative"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-5">
                          <span className="borneo-mono text-[11px] font-medium text-[#7A8780]">
                            0{idx + 1}
                          </span>
                          <span
                            className={`borneo-mono text-[10px] uppercase tracking-[0.12em] px-2 py-0.5 rounded ${
                              isDeadline
                                ? "bg-[#FDF3E3] text-[#9A6512]"
                                : "bg-[#EAF3EE] text-[#154A33]"
                            }`}
                          >
                            {isDeadline ? "Deadline" : "Kegiatan"}
                          </span>
                        </div>

                        <p
                          className={`borneo-display text-2xl font-bold leading-none ${
                            isDeadline ? "text-[#A86F14]" : "text-[#081711]"
                          }`}
                        >
                          {item.shortDate}
                        </p>
                        <p className="borneo-mono text-[11px] text-[#7A8780] mt-1.5">
                          {item.date}
                        </p>

                        <h3 className="borneo-display text-base font-bold text-[#081711] mt-4 leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#526059]">
                          {item.description}
                        </p>
                      </div>

                      <div
                        className={`mt-6 h-0.5 w-10 ${
                          isDeadline ? "bg-[#C68B2C]" : "bg-[#184E37]"
                        }`}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* ── 02 · TENTANG & LEMBAR INFORMASI ────────────────────────────── */}
        <section id="about" className="py-16 md:py-24 border-b border-[#E4E2DA]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              {/* Left prose */}
              <div className="lg:col-span-7">
                <p className="borneo-mono text-xs uppercase tracking-[0.18em] text-[#184E37] mb-3">
                  02 / Tentang Kompetisi
                </p>
                <h2 className="borneo-display text-3xl md:text-4xl font-bold text-[#081711] leading-tight">
                  Ruang riset dan inovasi pelajar Indonesia di jantung Kalimantan.
                </h2>

                <div className="mt-6 space-y-4 text-[15px] leading-[1.8] text-[#3B4942]">
                  <p>{data.about.welcome}</p>
                  <p>{data.about.background}</p>
                </div>

                {/* Objectives */}
                <div className="mt-10 border-t border-[#E4E2DA]">
                  {data.about.objectives.map((obj, i) => (
                    <div
                      key={i}
                      className="py-4 border-b border-[#E4E2DA] flex items-start gap-4"
                    >
                      <span className="borneo-mono text-xs font-semibold text-[#C68B2C] pt-0.5 shrink-0">
                        0{i + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-[#25332C]">
                        {obj}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Specification Ledger */}
              <aside className="lg:col-span-5 bg-white border border-[#E4E2DA] rounded-xl overflow-hidden">
                <div className="px-6 py-4 bg-[#081711] text-white flex items-center justify-between">
                  <span className="borneo-mono text-[11px] uppercase tracking-[0.18em] text-[#D4A039]">
                    Lembar Informasi
                  </span>
                  <span className="borneo-mono text-[11px] text-[#8FA499]">
                    EDISI 2027
                  </span>
                </div>

                <dl className="divide-y divide-[#ECEAE3] text-sm">
                  <div className="px-6 py-4">
                    <dt className="borneo-mono text-[10px] uppercase tracking-[0.14em] text-[#73827A] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#184E37]" />
                      Lokasi Offline
                    </dt>
                    <dd className="mt-1.5 font-medium text-[#111915] leading-snug">
                      {data.venue}
                    </dd>
                  </div>

                  <div className="px-6 py-4">
                    <dt className="borneo-mono text-[10px] uppercase tracking-[0.14em] text-[#73827A] mb-2">
                      Jenjang Peserta
                    </dt>
                    <dd className="space-y-1.5">
                      {data.divisions.map((d) => (
                        <div
                          key={d.level}
                          className="flex items-center justify-between gap-2"
                        >
                          <span className="font-medium text-[#111915]">{d.level}</span>
                          <span className="text-xs text-[#6B7A72]">{d.age}</span>
                        </div>
                      ))}
                    </dd>
                  </div>

                  {(onlinePrice || offlinePrice) && (
                    <div className="px-6 py-4">
                      <dt className="borneo-mono text-[10px] uppercase tracking-[0.14em] text-[#73827A] mb-2">
                        Biaya Pendaftaran (Per Tim)
                      </dt>
                      <dd className="space-y-1.5">
                        {onlinePrice && (
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[#47554E]">Online (via Zoom)</span>
                            <span className="borneo-mono font-semibold text-[#111915]">
                              {onlinePrice}
                            </span>
                          </div>
                        )}
                        {offlinePrice && (
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[#47554E]">Offline (Palangka Raya)</span>
                            <span className="borneo-mono font-semibold text-[#111915]">
                              {offlinePrice}
                            </span>
                          </div>
                        )}
                      </dd>
                    </div>
                  )}

                  <div className="px-6 py-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <dt className="borneo-mono text-[10px] uppercase tracking-[0.14em] text-[#73827A] flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-[#184E37]" />
                        Email
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={`mailto:${data.email}`}
                          className="font-medium text-[#184E37] hover:underline break-all"
                        >
                          {data.email}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="borneo-mono text-[10px] uppercase tracking-[0.14em] text-[#73827A] flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-[#184E37]" />
                        Website
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={`https://${data.website}`}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium text-[#184E37] hover:underline inline-flex items-center gap-1"
                        >
                          {data.website}
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </section>

        {/* ── 03 · KATEGORI KOMPETISI — Architectural Grid ───────────────── */}
        <section id="categories" className="py-16 md:py-24 bg-white border-b border-[#E4E2DA]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-12">
              <p className="borneo-mono text-xs uppercase tracking-[0.18em] text-[#184E37] mb-3">
                03 / Bidang Kompetisi
              </p>
              <h2 className="borneo-display text-3xl md:text-4xl font-bold text-[#081711]">
                Delapan Kategori Penemuan
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#526059]">
                {data.labels.categoriesDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E4E2DA] border border-[#E4E2DA] rounded-xl overflow-hidden">
              {data.categories.map((cat) => {
                const Icon = iconMap[cat.icon] ?? Cpu;
                return (
                  <article
                    key={cat.letter}
                    className="bg-white hover:bg-[#FAF9F5] transition-colors p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span className="borneo-mono text-xs font-medium text-[#7A8780]">
                          {cat.letter.padStart(2, "0")}
                        </span>
                        <Icon className="w-4 h-4 text-[#184E37]" strokeWidth={1.75} />
                      </div>
                      <h3 className="borneo-display text-base font-bold text-[#081711] leading-snug">
                        {cat.title}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#526059]">
                        {cat.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 04 · EVALUASI & PENGHARGAAN — Dark Editorial Band ──────────── */}
        <section id="evaluation" className="py-16 md:py-24 bg-[#081711] text-[#F7F6F2]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <p className="borneo-mono text-xs uppercase tracking-[0.18em] text-[#D4A039] mb-3">
              04 / Evaluasi &amp; Penghargaan
            </p>
            <h2 className="borneo-display text-3xl md:text-4xl font-bold text-white mb-12">
              Bobot Penilaian &amp; Apresiasi
            </h2>

            <div className="grid lg:grid-cols-12 gap-12 items-start">
              {/* Left — Judging Criteria Bars */}
              <div className="lg:col-span-6">
                <p className="text-xs uppercase tracking-[0.16em] borneo-mono text-[#8FA499] mb-6">
                  Kriteria Dewan Juri (Total 100%)
                </p>
                <div className="space-y-5">
                  {data.judgingCriteria.map((c) => {
                    const pct = Math.min(100, Math.max(0, parseFloat(c.weight) || 0));
                    return (
                      <div key={c.aspect}>
                        <div className="flex items-baseline justify-between gap-4 mb-2">
                          <span className="text-sm font-medium text-[#E4ECE7]">
                            {c.aspect}
                          </span>
                          <span className="borneo-mono text-sm font-semibold text-[#D4A039] shrink-0">
                            {c.weight}
                          </span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-[#152D22] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#D4A039]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right — Ranked Awards */}
              <div className="lg:col-span-6">
                <p className="text-xs uppercase tracking-[0.16em] borneo-mono text-[#8FA499] mb-6">
                  Klasifikasi Medali
                </p>
                <div className="space-y-3">
                  {rankedAwards.map((a, i) => {
                    const style = AWARD_ACCENTS[i] ?? { bar: "#D4A039", badge: `Peringkat ${i + 1}` };
                    return (
                      <div
                        key={a.place}
                        className="rounded-lg bg-[#0E2219] border border-[#1B3529] px-5 py-4 flex items-center justify-between gap-4"
                        style={{ borderLeftWidth: "3px", borderLeftColor: style.bar }}
                      >
                        <div>
                          <div className="flex items-center gap-2.5">
                            <h3 className="borneo-display text-lg font-bold text-white">
                              {a.place}
                            </h3>
                            <span className="borneo-mono text-[10px] uppercase tracking-[0.12em] px-2 py-0.5 rounded bg-[#163125] text-[#C8D5CE]">
                              {style.badge}
                            </span>
                          </div>
                          <p className="text-xs text-[#9BB0A5] mt-1">{a.medal}</p>
                        </div>
                        <span className="borneo-mono text-xs font-medium text-[#E8BC66] shrink-0">
                          {a.extra}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {specialAwards.length > 0 && (
                  <div className="mt-8 pt-6 border-t border-[#183024]">
                    <p className="borneo-mono text-[11px] uppercase tracking-[0.16em] text-[#D4A039] mb-4">
                      Penghargaan Khusus
                    </p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {specialAwards.map((a) => (
                        <div
                          key={a.place}
                          className="rounded-lg bg-[#0E2219] border border-[#1B3529] p-4 flex items-start gap-3"
                        >
                          <Award className="w-4 h-4 text-[#D4A039] shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-semibold text-white">{a.place}</p>
                            <p className="text-xs text-[#9BB0A5] mt-0.5">{a.medal}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ── 05 · JADWAL KEGIATAN — Segmented Offline / Online ──────────── */}
        <section id="schedule" className="py-16 md:py-24 border-b border-[#E4E2DA]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-xl">
                <p className="borneo-mono text-xs uppercase tracking-[0.18em] text-[#184E37] mb-3">
                  05 / Rangkaian Kegiatan
                </p>
                <h2 className="borneo-display text-3xl md:text-4xl font-bold text-[#081711]">
                  Jadwal 25–27 Maret 2027
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#526059]">
                  {data.labels.scheduleDesc}
                </p>
              </div>

              {/* Format Switcher */}
              <div
                role="tablist"
                aria-label="Pilih format jadwal kompetisi"
                className="inline-flex p-1 rounded-lg bg-[#EAE8E0] border border-[#DFDDD4] self-start md:self-auto"
              >
                {(
                  [
                    { key: "offline", label: "Offline · Palangka Raya" },
                    { key: "online",  label: "Online · Zoom" },
                  ] as const
                ).map(({ key, label }) => {
                  const selected = scheduleMode === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setScheduleMode(key)}
                      className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors ${
                        selected
                          ? "bg-[#081711] text-white"
                          : "text-[#47554E] hover:text-[#081711]"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white border border-[#E4E2DA] rounded-xl overflow-hidden divide-y divide-[#E4E2DA]">
              {activeSchedule.map((day) => (
                <div
                  key={`${scheduleMode}-${day.day}`}
                  className="p-6 md:p-7 grid md:grid-cols-12 gap-5 md:gap-8 items-start"
                >
                  <div className="md:col-span-4">
                    <span className="borneo-mono text-[11px] uppercase tracking-[0.16em] text-[#184E37]">
                      Hari 0{day.day} · {day.date}
                    </span>
                    <h3 className="borneo-display text-xl font-bold text-[#081711] mt-1">
                      {day.title}
                    </h3>
                  </div>

                  <div className="md:col-span-8 space-y-3">
                    {day.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-lg bg-[#F7F6F2] border border-[#EAE8E0] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4"
                      >
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-[#111915]">
                            {item.description}
                          </p>
                          <p className="text-xs text-[#63726A] flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#184E37] shrink-0" />
                            <span>{item.location}</span>
                          </p>
                        </div>
                        <span className="borneo-mono text-[11px] font-medium text-[#184E37] bg-white border border-[#E4E2DA] px-2.5 py-1 rounded inline-flex items-center gap-1.5 self-start sm:self-center shrink-0">
                          <Clock className="w-3 h-3" />
                          {item.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 06 · ALUR PENDAFTARAN & CTA ────────────────────────────────── */}
        <section id="register" className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-12">
              <p className="borneo-mono text-xs uppercase tracking-[0.18em] text-[#184E37] mb-3">
                06 / Alur Pendaftaran
              </p>
              <h2 className="borneo-display text-3xl md:text-4xl font-bold text-[#081711]">
                Cara Mendaftar Borneo-NESF 2027
              </h2>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-14">
              {data.regSteps.map((step, i) => (
                <li
                  key={i}
                  className="bg-white border border-[#E4E2DA] rounded-xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#ECEAE3]">
                      <span className="borneo-mono text-xs font-semibold text-[#184E37]">
                        LANGKAH 0{i + 1}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#38463F]">
                      {step}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Architectural CTA Panel */}
            <div className="rounded-2xl bg-[#081711] text-white p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 border border-[#183024]">
              <div className="max-w-xl">
                <p className="borneo-mono text-[11px] uppercase tracking-[0.18em] text-[#D4A039]">
                  {registrationOpen ? "Pendaftaran Dibuka" : "Informasi Pendaftaran"}
                </p>
                <h3 className="borneo-display text-2xl sm:text-3xl font-bold text-white mt-2">
                  Siapkan karya terbaik tim Anda untuk Borneo-NESF 2027.
                </h3>
                <p className="mt-3 text-sm text-[#A8B8AF] leading-relaxed">
                  Batas pendaftaran{" "}
                  <strong className="text-white font-semibold">16 Februari 2027</strong>{" "}
                  dan batas pembayaran serta pengumpulan berkas{" "}
                  <strong className="text-white font-semibold">21 Februari 2027</strong>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {registrationOpen ? (
                  <button
                    type="button"
                    onClick={goRegister}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold bg-[#D4A039] text-[#081711] hover:bg-[#E1B151] transition-colors"
                  >
                    Daftar Sekarang
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium bg-[#10261C] text-[#A8B8AF] border border-[#1E3B2D]">
                    Pendaftaran saat ini belum dibuka
                  </span>
                )}

                {data.guidebookUrl && (
                  <a
                    href={data.guidebookUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg text-sm font-medium text-white border border-[#244435] hover:bg-[#10261C] transition-colors"
                  >
                    Buku Panduan
                    <ArrowUpRight className="w-4 h-4 text-[#8FA499]" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </SiteShell>
  );
};

export default BorneoNESFDetail;
