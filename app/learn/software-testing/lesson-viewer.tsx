"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Languages,
  PanelLeft,
  X,
} from "lucide-react";
import { topics, type Language } from "./data";

const languages: Language[] = ["bn", "en"];
const LANGUAGE_STORAGE_KEY = "software-testing-language";

const topicGroups = [
  { label: { en: "Fundamentals", bn: "মূল ধারণা" }, start: 0, end: 9 },
  { label: { en: "Part 1 · Practice", bn: "পার্ট ১ · অনুশীলন" }, start: 10, end: 13 },
  { label: { en: "Part 2 · Concepts", bn: "পার্ট ২ · ধারণা" }, start: 14, end: 19 },
  { label: { en: "Part 2 · Practice", bn: "পার্ট ২ · অনুশীলন" }, start: 20, end: 26 },
  { label: { en: "Part 3 · Concepts", bn: "পার্ট ৩ · ধারণা" }, start: 27, end: 34 },
  { label: { en: "Part 3 · Practice", bn: "পার্ট ৩ · অনুশীলন" }, start: 35, end: 42 },
  { label: { en: "Part 4 · Concepts", bn: "পার্ট ৪ · ধারণা" }, start: 43, end: 47 },
  { label: { en: "Part 4 · Practice", bn: "পার্ট ৪ · অনুশীলন" }, start: 48, end: 55 },
];

function LanguageToggle({
  language,
  onChange,
  className = "",
}: {
  language: Language;
  onChange: (language: Language) => void;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full border border-[#BE5F47]/15 bg-[#BE5F47]/5 p-1 ${className}`}
      role="group"
      aria-label={language === "bn" ? "ভাষা" : "Language"}
    >
      <Languages className="mx-2 h-4 w-4 shrink-0 text-[#BE5F47]" aria-hidden="true" />
      {languages.map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => onChange(lang)}
          aria-pressed={language === lang}
          className={`flex-1 rounded-full px-3 py-1.5 text-xs font-medium transition ${
            language === lang
              ? "bg-[#BE5F47] text-white shadow-sm"
              : "text-[#BE5F47] hover:bg-[#BE5F47]/10"
          }`}
        >
          {lang === "bn" ? "বাংলা" : "English"}
        </button>
      ))}
    </div>
  );
}

function LessonSidebar({
  language,
  activeIndex,
  onSelect,
}: {
  language: Language;
  activeIndex: number;
  onSelect: (index: number) => void;
}) {
  const isBangla = language === "bn";
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const activeItem = navRef.current?.querySelector<HTMLElement>(
      `[data-lesson-index="${activeIndex}"]`,
    );
    activeItem?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [activeIndex]);

  return (
    <aside className="flex h-full min-h-0 flex-col overflow-hidden bg-white">
      <nav
        ref={navRef}
        aria-label={isBangla ? "টপিক তালিকা" : "Topic list"}
        className="thin-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-4 pt-14 lg:py-4"
      >
        <div className="space-y-5">
          {topicGroups.map((group) => (
            <div key={group.label.en}>
              <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8B6B5B]">
                {group.label[language]}
              </p>
              <div className="space-y-1">
                {topics.slice(group.start, group.end + 1).map((topic, groupIndex) => {
                  const index = group.start + groupIndex;
                  const active = activeIndex === index;

                  return (
                    <button
                      key={topic.id}
                      data-lesson-index={index}
                      type="button"
                      onClick={() => onSelect(index)}
                      aria-current={active ? "true" : undefined}
                      className={`flex w-full items-start gap-2.5 rounded-xl px-3 py-2.5 text-left text-[13px] leading-snug transition ${
                        active
                          ? "bg-[#BE5F47] text-white shadow-sm"
                          : "text-[#4B3A32] hover:bg-[#BE5F47]/10"
                      }`}
                    >
                      <span
                        className={`w-6 shrink-0 pt-0.5 text-[11px] font-semibold tabular-nums ${
                          active ? "text-white/70" : "text-[#BE5F47]/70"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">{topic.title[language]}</span>
                      {active && (
                        <ChevronRight
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-white/80"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </nav>

    </aside>
  );
}

export default function LessonViewer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [language, setLanguage] = useState<Language>("bn");
  const [languageLoaded, setLanguageLoaded] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  const activeTopic = topics[activeIndex];
  const isBangla = language === "bn";
  const activeGroup = [...topicGroups]
    .reverse()
    .find((group) => activeIndex >= group.start && activeIndex <= group.end);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (saved === "bn" || saved === "en") setLanguage(saved);
    } catch {
      // Storage can be unavailable (e.g. private mode); keep the default.
    }
    setLanguageLoaded(true);
  }, []);

  useEffect(() => {
    if (!languageLoaded) return;
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore write failures — the language still works for this session.
    }
  }, [language, languageLoaded]);

  useEffect(() => {
    if (!sidebarOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSidebarOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sidebarOpen]);

  useEffect(() => {
    if (drawerRef.current) drawerRef.current.inert = !sidebarOpen;
  }, [sidebarOpen]);

  const selectTopic = (index: number) => {
    setActiveIndex(index);
    setSidebarOpen(false);
  };

  return (
    <div
      className="flex h-screen overflow-hidden bg-[#F5E6D3] text-[#2B2B2B]"
      style={{ height: "100dvh" }}
    >
      <div className="hidden w-[300px] shrink-0 border-r border-[#BE5F47]/15 lg:block">
        <LessonSidebar
          language={language}
          activeIndex={activeIndex}
          onSelect={selectTopic}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center gap-3 border-b border-[#BE5F47]/10 bg-white/70 px-4 backdrop-blur sm:px-8">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label={isBangla ? "টপিকসমূহ খুলুন" : "Open topics"}
            className="rounded-full border border-[#BE5F47]/15 bg-white p-2 text-[#BE5F47] shadow-sm transition hover:bg-[#BE5F47]/5 lg:hidden"
          >
            <PanelLeft className="h-4 w-4" />
          </button>

          <div className="hidden min-w-0 items-center gap-2 text-sm sm:text-base sm:flex">
            <Link
              href="/learn"
              className="hidden text-[#8B6B5B] transition hover:text-[#BE5F47] sm:inline"
            >
              {isBangla ? "শিখুন" : "Learn"}
            </Link>
            <ChevronRight
              className="hidden h-4 w-4 shrink-0 text-[#BE5F47]/40 sm:block"
              aria-hidden="true"
            />
            <span className="truncate font-medium">Software Testing</span>
          </div>

          <div className="ml-auto flex items-center">
            <LanguageToggle language={language} onChange={setLanguage} />
          </div>
        </header>

        <main className="thin-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <article className="mx-auto w-full max-w-4xl px-5 py-8 sm:px-8 sm:py-10">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#BE5F47]/10 pb-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#BE5F47]">
                    {isBangla
                      ? `পাঠ ${activeIndex + 1} / ${topics.length}`
                      : `Lesson ${activeIndex + 1} of ${topics.length}`}
                  </p>
                  {activeGroup && (
                    <>
                      <span className="h-1 w-1 rounded-full bg-[#BE5F47]/40" />
                      <p className="text-xs sm:text-sm text-[#8B6B5B]">
                        {activeGroup.label[language]}
                      </p>
                    </>
                  )}
                </div>
                <h1
                  className={`mt-2 text-2xl font-semibold sm:text-3xl ${
                    isBangla ? "font-['Noto_Sans_Bengali']" : "font-sans"
                  }`}
                >
                  {activeTopic.title[language]}
                </h1>
              </div>
              <span className="rounded-full bg-[#BE5F47]/10 px-3 py-1 text-xs sm:text-sm font-medium text-[#BE5F47]">
                {isBangla ? "বাংলা" : "English"}
              </span>
            </div>

            <div className="mt-6 rounded-2xl border border-[#BE5F47]/10 bg-white p-6 shadow-sm sm:p-8">
              <div
                className={`prose prose-sm sm:prose-base max-w-none overflow-x-auto prose-a:text-[#BE5F47] prose-strong:text-[#2B2B2B] prose-li:marker:text-[#BE5F47] ${
                  isBangla ? "font-['Noto_Sans_Bengali']" : ""
                }`}
              >
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {activeTopic.content[language]}
                </ReactMarkdown>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
              <button
                type="button"
                disabled={activeIndex === 0}
                onClick={() => setActiveIndex((index) => index - 1)}
                className="inline-flex items-center gap-2 rounded-full border border-[#BE5F47]/20 bg-white px-4 py-2 text-sm sm:text-base transition hover:border-[#BE5F47] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" />
                {isBangla ? "আগের পাঠ" : "Previous"}
              </button>
              <button
                type="button"
                disabled={activeIndex === topics.length - 1}
                onClick={() => setActiveIndex((index) => index + 1)}
                className="inline-flex items-center gap-2 rounded-full bg-[#BE5F47] px-4 py-2 text-sm sm:text-base text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isBangla ? "পরের পাঠ" : "Next"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </article>
        </main>
      </div>

      <div
        ref={drawerRef}
        className={`fixed inset-0 z-50 lg:hidden ${
          sidebarOpen ? "" : "pointer-events-none"
        }`}
        aria-hidden={!sidebarOpen}
        role="dialog"
        aria-modal={sidebarOpen}
        aria-label={isBangla ? "টপিকসমূহ" : "Topics"}
      >
        <button
          type="button"
          aria-label={isBangla ? "টপিক বন্ধ করুন" : "Close topics"}
          onClick={() => setSidebarOpen(false)}
          tabIndex={sidebarOpen ? 0 : -1}
          className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
            sidebarOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute inset-y-0 left-0 w-[min(88vw,20rem)] shadow-2xl transition-transform duration-300 ease-out ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <LessonSidebar
            language={language}
            activeIndex={activeIndex}
            onSelect={selectTopic}
          />
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label={isBangla ? "টপিক বন্ধ করুন" : "Close topics"}
            tabIndex={sidebarOpen ? 0 : -1}
            className="absolute right-3 top-3 z-10 rounded-full bg-white p-1.5 text-[#8B6B5B] shadow-sm transition hover:bg-[#BE5F47]/10 hover:text-[#BE5F47]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
