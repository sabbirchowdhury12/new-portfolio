import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { topics as lessons } from "./software-testing/data";

export const metadata = {
  title: "Learn | Sabbir Chowdhury",
  description: "Practical guides and notes on software development and testing.",
};

const topics = [
  {
    title: "Software Testing",
    href: "/learn/software-testing",
    description:
      "Start with the fundamentals: what testing is, how to plan it, and how to write clear test cases and bug reports.",
    tag: "Beginner friendly",
  },
];

export default function LearnPage() {
  return (
    <main className="min-h-screen bg-[#F5E6D3] text-[#2B2B2B]">
      <div
        className="rounded-b-[80px] text-white"
        style={{
          background:
            "linear-gradient(134.19deg, #BE5F47 27.13%, #D29D73 73.56%)",
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10 sm:py-14">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm sm:text-base text-white/80 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>

          <p className="mt-10 text-sm sm:text-base uppercase tracking-[0.2em] text-white/80">
            Learn with Sabbir
          </p>
          <h1 className="mt-3 text-3xl sm:text-5xl font-semibold font-sans">
            Learn something new
          </h1>
          <p className="mt-4 max-w-2xl text-white/85 leading-relaxed">
            Short, practical notes on the topics I work with every day. Pick a
            topic below and start learning at your own pace.
          </p>
        </div>
      </div>

      <section className="max-w-5xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div className="flex items-center gap-2 text-[#BE5F47] font-sans text-lg sm:text-xl font-semibold mb-6">
          <BookOpen className="w-5 h-5" />
          Topics
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {topics.map((topic) => (
            <Link
              key={topic.title}
              href={topic.href}
              className="group p-6 rounded-2xl bg-white border border-[#BE5F47]/15 shadow-sm hover:shadow-lg hover:-translate-y-1 transition"
            >
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-xl sm:text-2xl font-semibold font-sans">
                  {topic.title}
                </h2>
                <ArrowRight className="w-5 h-5 text-[#BE5F47] shrink-0 transition group-hover:translate-x-1" />
              </div>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-gray-600">
                {topic.description}
              </p>
              <span className="mt-5 inline-block text-xs sm:text-sm font-medium px-3 py-1 rounded-full bg-[#BE5F47]/10 text-[#BE5F47]">
                {topic.tag}
              </span>
              <p className="mt-3 text-xs sm:text-sm text-gray-500">
                {lessons.length} lessons · English + বাংলা
              </p>
            </Link>
          ))}
        </div>

        <p className="mt-8 text-sm sm:text-base text-gray-600">
          More topics are on the way — check back soon.
        </p>
      </section>
    </main>
  );
}
