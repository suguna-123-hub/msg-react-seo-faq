
import { useState, useMemo } from "react";
import {
  Search,
  ChevronDown,
  MessageCircleQuestion,
  X,
} from "lucide-react";

import {
  faqData,
  faqCategories,
  faqConfig,
} from "../data/faqSectionData";

// Convert FAQ answers into plain text for JSON-LD
function getPlainText(blocks) {
  return blocks
    .map((block) => {
      if (block.type === "list") {
        return block.items
          .map((item) =>
            item
              .map((part) => part.value || part.label)
              .join("")
          )
          .join(" ");
      }

      return block.content
        .map((part) => part.value || part.label)
        .join("");
    })
    .join(" ");
}

// SEO structured data component
export function FaqJsonLd({ faqs }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: getPlainText(faq.answer),
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}

// Display answer paragraphs and links
function AnswerContent({ blocks }) {
  return (
    <div className="space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
      {blocks.map((block, index) => {
        if (block.type === "list") {
          return (
            <ul
              key={index}
              className="list-disc space-y-2 pl-5"
            >
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  {item.map((part, partIndex) =>
                    part.type === "link" ? (
                      <a
                        key={partIndex}
                        href={part.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-brand underline"
                      >
                        {part.label}
                      </a>
                    ) : (
                      <span key={partIndex}>
                        {part.value}
                      </span>
                    )
                  )}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={index}>
            {block.content.map((part, partIndex) =>
              part.type === "link" ? (
                <a
                  key={partIndex}
                  href={part.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand underline underline-offset-4 hover:text-brand-dark"
                >
                  {part.label}
                </a>
              ) : (
                <span key={partIndex}>
                  {part.value}
                </span>
              )
            )}
          </p>
        );
      })}
    </div>
  );
}

// Individual accordion item
function FaqItem({ faq, isOpen, onToggle }) {
  const answerId = `faq-answer-${faq.id}`;

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-brand/40">

      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={answerId}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
      >
        <span className="flex items-start gap-3">
          <span className="mt-1 text-sm font-semibold text-brand">
            {String(faq.id).padStart(2, "0")}
          </span>

          <span className="text-sm font-semibold leading-6 text-ink sm:text-base">
            {faq.question}
          </span>
        </span>

        <span
          className={`shrink-0 rounded-full bg-surface p-2 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <ChevronDown size={18} />
        </span>
      </button>

      <div
        id={answerId}
        className={`faq-answer ${isOpen ? "open" : ""}`}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="faq-answer-inner">
          <div className="border-t border-slate-100 px-5 pb-6 pt-5 sm:px-7">
            <AnswerContent blocks={faq.answer} />
          </div>
        </div>
      </div>
    </article>
  );
}

// Main FAQ section
export default function FaqSection({
  allowMultiple = false,
}) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(
    faqConfig.allCategory
  );

  const [openItems, setOpenItems] = useState([]);

  // Search and category filtering
  const visibleFaqs = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return faqData.filter((faq) => {
      const matchesCategory =
        activeCategory === faqConfig.allCategory ||
        faq.category === activeCategory;

      const searchableText = [
        faq.question,
        faq.category,
        getPlainText(faq.answer),
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !searchText || searchableText.includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  // Accordion functionality
  function toggleFaq(id) {
    setOpenItems((previous) => {
      if (previous.includes(id)) {
        return previous.filter((item) => item !== id);
      }

      return allowMultiple ? [...previous, id] : [id];
    });
  }

  function clearSearch() {
    setSearch("");
    setActiveCategory(faqConfig.allCategory);
  }

  return (
    <section className="min-h-screen bg-surface px-4 py-16 sm:px-6 sm:py-20">

      {/* Always include all FAQs in JSON-LD */}
      <FaqJsonLd faqs={faqData} />

      <div className="mx-auto max-w-3xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-4 py-2 text-xs font-semibold text-brand">
            <MessageCircleQuestion size={16} />
            {faqConfig.allCategory}
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {faqConfig.heading}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
            {faqConfig.subtitle}
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={faqConfig.searchPlaceholder}
            aria-label={faqConfig.searchPlaceholder}
            className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-12 pr-12 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/10"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-ink"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Category chips */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          {[faqConfig.allCategory, ...faqCategories].map(
            (category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  activeCategory === category
                    ? "bg-brand text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-brand hover:text-brand"
                }`}
              >
                {category}
              </button>
            )
          )}
        </div>

        {/* FAQ accordion */}
        <div className="space-y-3">
          {visibleFaqs.length > 0 ? (
            visibleFaqs.map((faq) => (
              <FaqItem
                key={faq.id}
                faq={faq}
                isOpen={openItems.includes(faq.id)}
                onToggle={() => toggleFaq(faq.id)}
              />
            ))
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">

              <Search
                size={30}
                className="mx-auto mb-4 text-slate-300"
              />

              <h3 className="font-semibold text-ink">
                {faqConfig.emptyTitle}
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {faqConfig.emptyDescription}
              </p>

              <button
                type="button"
                onClick={clearSearch}
                className="mt-5 text-sm font-semibold text-brand underline"
              >
                {faqConfig.allCategory}
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
