"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  FileText,
  ChevronRight,
  ChevronDown,
  Loader2,
  Menu,
  X,
  ArrowLeft,
} from "lucide-react";
import { trackDocView } from "@/lib/analytics";

interface Category {
  id: string;
  slug: string;
  name: string;
  documents: { id: string; slug: string; title: string }[];
}

interface Document {
  id: string;
  slug: string;
  title: string;
  titleBn?: string | null;
  content: string;
  contentBn?: string | null;
  hasBangla?: boolean;
  category: { id: string; slug: string; name: string } | null;
}

export default function DocsSlugPage() {
  const params = useParams();
  const [categories, setCategories] = useState<Category[]>([]);
  const [document, setDocument] = useState<Document | null>(null);
  const [initialLoading, setInitialLoading] = useState(true);
  const [contentLoading, setContentLoading] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(),
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [shareCat, setShareCat] = useState<string | undefined>(undefined);
  const [lang, setLang] = useState<"en" | "bn">("en");

  const router = useRouter();
  const categorySlug = params.categorySlug as string | undefined;
  const docSlug = params.docSlug as string | undefined;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setShareCat(params.get("cat") || undefined);
    const l = params.get("lang");
    if (l === "bn") setLang("bn");
    else if (l === "en") setLang("en");
  }, []);

  useEffect(() => {
    const cached = localStorage.getItem("docs_categories");
    if (cached) {
      try {
        const data = JSON.parse(cached);
        setCategories(data);
      } catch {
        fetchCategories();
        return;
      }
    }
    fetchCategories();
  }, []);

  useEffect(() => {
    if (categorySlug && docSlug) {
      fetchDocument(categorySlug, docSlug);
    } else {
      setDocument(null);
    }
  }, [categorySlug, docSlug]);

  useEffect(() => {
    if (categories.length > 0) {
      const activeCategory = categories.find((c) => c.slug === categorySlug);
      if (activeCategory) {
        setExpandedCategories(new Set([activeCategory.id]));
      }
    }
  }, [categories, categorySlug]);

  async function fetchCategories() {
    setIsSyncing(true);
    try {
      const res = await fetch("/api/public/categories");
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
        localStorage.setItem("docs_categories", JSON.stringify(data));
      }
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    } finally {
      setIsSyncing(false);
      setInitialLoading(false);
    }
  }

  async function fetchDocument(categorySlug: string, docSlug: string) {
    setContentLoading(true);
    try {
      const res = await fetch(`/api/public/documents/${docSlug}`);
      if (res.ok) {
        const data = await res.json();
        if (data.category?.slug === categorySlug) {
          setDocument(data);
          trackDocView(data.title, data.category?.name || "");
        } else {
          setDocument(null);
        }
      }
    } catch (error) {
      console.error("Failed to fetch document:", error);
    } finally {
      setContentLoading(false);
    }
  }

  function toggleCategory(categoryId: string) {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  }

  const availableLangs: ("en" | "bn")[] = document
    ? (["en", "bn"] as const).filter((l) =>
        l === "en" ? Boolean(document.content) : Boolean(document.contentBn),
      )
    : [];

  const effectiveLang: "en" | "bn" = availableLangs.includes(lang)
    ? lang
    : availableLangs.includes("en")
      ? "en"
      : "bn";

  function changeLang(next: "en" | "bn") {
    setLang(next);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    router.replace(url.pathname + url.search, { scroll: false });
  }

  const displayTitle =
    effectiveLang === "bn" && document?.titleBn
      ? document.titleBn
      : document?.title ?? "";

  const markdownContent =
    effectiveLang === "bn" && document?.contentBn
      ? document.contentBn
      : document?.content ?? "";

  const visibleCategories = shareCat
    ? categories.filter((c) => c.slug === shareCat)
    : categories;

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950">
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-lg"
      >
        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      <aside
        className={`fixed lg:sticky top-0 inset-y-0 left-0 z-40 w-72 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 transform transition-transform duration-200 ease-in-out lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} h-screen overflow-y-auto`}
      >
        <div className="p-6 pt-16 lg:pt-6">
          <Link
            href="/blog"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center gap-2 text-sm sm:text-base font-semibold text-gray-900 dark:text-white mb-6 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <FileText className="w-4 h-4" />
            Blog with Sabbir
          </Link>

          {isSyncing && categories.length === 0 ? (
            <div className="flex items-center gap-2 text-sm sm:text-base text-gray-500">
              <Loader2 className="w-4 h-4 animate-spin" />
              Loading...
            </div>
          ) : visibleCategories.length === 0 ? (
            <p className="text-sm sm:text-base text-gray-500">No documents available</p>
          ) : (
            <div className="space-y-4">
              {visibleCategories.map((category) => (
                <div key={category.id}>
                  <button
                    onClick={() => toggleCategory(category.id)}
                    className="flex items-center gap-2 w-full px-3 py-2 text-sm sm:text-base font-medium text-left text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                  >
                    {expandedCategories.has(category.id) ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                    {category.name}
                  </button>

                  {expandedCategories.has(category.id) && (
                    <div className="ml-3 mt-2 space-y-1 border-l-2 border-gray-200 dark:border-gray-700 pl-3">
                      {category.documents.map((doc) => (
                        <Link
                          key={doc.id}
                          href={`/blog/${category.slug}/${doc.slug}${
                            shareCat ? `?cat=${shareCat}` : ""
                          }`}
                          onClick={() => setSidebarOpen(false)}
                          className={`block px-3 py-2 text-sm rounded-lg transition-colors ${
                            docSlug === doc.slug
                              ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium"
                              : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
                          }`}
                        >
                          {doc.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/50"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <main className="flex-1 lg:ml-0 min-w-0 p-4 lg:p-12">
        {contentLoading ||
        (initialLoading && categories.length === 0 && !isSyncing) ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          </div>
        ) : document ? (
          <div className="px-0 lg:px-4 mx-auto max-w-4xl">
            {shareCat && (
              <Link
                href={`/blog/${shareCat}`}
                className="inline-flex items-center gap-1.5 text-sm sm:text-base text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 mb-6 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                {document.category?.name || shareCat}
              </Link>
            )}
            <div className="mb-8 pb-8 border-b border-gray-200 dark:border-gray-800">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm sm:text-base font-medium">
                  {document.category?.name}
                </div>
                {availableLangs.length > 1 && (
                  <div className="inline-flex items-center gap-1 border border-gray-200 dark:border-gray-700 rounded-lg p-1 bg-white dark:bg-gray-900">
                    <button
                      onClick={() => changeLang("en")}
                      className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                        effectiveLang === "en"
                          ? "bg-blue-600 text-white"
                          : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
                      }`}
                    >
                      English
                    </button>
                    <button
                      onClick={() => changeLang("bn")}
                      className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                        effectiveLang === "bn"
                          ? "bg-blue-600 text-white"
                          : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
                      }`}
                    >
                      বাংলা
                    </button>
                  </div>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white break-words">
                {displayTitle}
              </h1>
            </div>
            <div className="prose prose-sm sm:prose-base lg:prose-lg dark:prose-invert max-w-none overflow-x-auto break-words prose-headings:font-semibold prose-h1:text-2xl sm:prose-h1:text-3xl prose-h2:text-xl sm:prose-h2:text-2xl prose-h3:text-lg sm:prose-h3:text-xl prose-code:bg-gray-200 dark:prose-code:bg-gray-700 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none prose-code:text-gray-900 dark:prose-code:text-gray-100 prose-pre:bg-gray-200 dark:prose-pre:bg-gray-700 prose-pre:text-gray-900 dark:prose-pre:text-gray-100 prose-pre:rounded-xl prose-pre:overflow-x-auto prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-table:overflow-x-auto">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {markdownContent}
              </ReactMarkdown>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-64 text-gray-500">
            <div className="text-center">
              <FileText className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p className="text-lg sm:text-xl">Select a document from the sidebar</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
