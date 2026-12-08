import { faqs } from "@/lib/faq";
import { faqSchema } from "@/lib/schema";
import { JsonLd } from "./JsonLd";
import { Plus } from "lucide-react";

// Server component. <details> content stays in the HTML when collapsed, so crawlers
// and AI agents can read every answer.
export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="editorial-surface relative w-full py-24 md:py-32 border-t border-[var(--ed-border)] transition-colors duration-300"
    >
      <div className="editorial-container">
        <h2
          id="faq-heading"
          className="type-heading text-[var(--ed-text)] mb-10 md:mb-12"
        >
          FAQ
        </h2>

        <div className="divide-y divide-[var(--ed-border)] border-t border-b border-[var(--ed-border)]">
          {faqs.map(({ q, a }, index) => (
            <details key={q} className="group py-6 md:py-7">
              <summary className="list-none cursor-pointer grid grid-cols-12 gap-4 items-center focus:outline-none [&::-webkit-details-marker]:hidden">
                <span className="col-span-2 sm:col-span-1 font-mono text-xs sm:text-sm font-bold text-purple-500">
                  /{String(index + 1).padStart(2, "0")}
                </span>
                <span className="col-span-8 sm:col-span-10 font-display text-lg sm:text-xl font-bold text-[var(--ed-text)] group-hover:text-purple-500 transition-colors tracking-tight">
                  {q}
                </span>
                <span className="col-span-2 sm:col-span-1 flex justify-end">
                  <span className="inline-flex h-8 w-8 items-center justify-center border border-[var(--ed-border-strong)] text-[var(--ed-text)] group-hover:border-purple-500 group-hover:text-purple-500 group-open:border-purple-500 group-open:bg-purple-500 group-open:text-white transition-colors">
                    <Plus
                      size={14}
                      className="transition-transform duration-200 group-open:rotate-45"
                    />
                  </span>
                </span>
              </summary>
              <div className="grid grid-cols-12 gap-4 pt-4">
                <div className="hidden sm:block sm:col-span-1" />
                <p className="col-span-12 sm:col-span-10 text-sm sm:text-base text-[var(--ed-muted)] leading-relaxed">
                  {a}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>

      <JsonLd data={faqSchema} />
    </section>
  );
}
