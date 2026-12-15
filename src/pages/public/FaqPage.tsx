import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/demoData';
import { EmptyState, PageMeta, SearchInput, renderBrandText } from '../../components/ui';

export function FaqPage() {
  const [query, setQuery] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (item) => item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <PageMeta
        title="Frequently Asked Questions — Aspire Scholar"
        description="Answers to common questions about Aspire Scholar courses, recorded classes, model tests, mobile access, AI assistance, and free resources."
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: FAQ_ITEMS.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        }}
      />

      <div className="mb-8">
        <p className="text-xs font-semibold text-[#176B9A] dark:text-[#20B8C5]">
          Help Center & Platform Guide
        </p>
        <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-display">
          Frequently Asked Questions
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Everything you need to know about how <span className="text-[#F5B52E]">Aspire Scholar</span> courses, model tests, and demo enrollment work.
        </p>

        <div className="mt-5 max-w-md">
          <SearchInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions..."
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching questions"
          description="Clear the search term or contact our team directly via the Contact page."
          actionLabel="Clear Search"
          onAction={() => setQuery('')}
        />
      ) : (
        <div className="divide-y divide-slate-200 dark:divide-white/10 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235]">
          {filtered.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.q} className="p-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {renderBrandText(faq.a)}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-10 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#172235] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            Still have a question about a specific track or batch?
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Explore our course catalog or send an inquiry via the Contact page.
          </p>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            to="/courses"
            className="rounded-lg border border-slate-200 dark:border-white/15 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100"
          >
            Browse Courses
          </Link>
          <Link
            to="/contact"
            className="rounded-lg bg-[#176B9A] hover:bg-[#135982] text-white px-4 py-2 text-xs font-semibold"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
