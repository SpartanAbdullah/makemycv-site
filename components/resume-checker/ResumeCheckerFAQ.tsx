import { PRO_OPEN } from "@/lib/config/proState";

export const faqItems = [
  {
    q: "Is this actually free?",
    a: `Yes — the full ATS check is free and every finding is visible. No email gate, no paid tier on the check, no account needed. The MakeMyCV builder is free too. MakeMyCV Pro${PRO_OPEN ? "" : ", launching soon,"} tailors your CV to a job ad. It is optional: one-time packs, no subscription.`,
  },
  {
    q: "What happens to my CV after I upload it?",
    a: "Your file never leaves your browser — the text is extracted locally and only that plain text is sent to our server, and on to Anthropic (the AI provider behind Claude, which under its commercial API terms does not train on it) to produce the report. The report and the extracted text are stored under a random, unguessable link for 24 hours and then deleted automatically. They're never shared with recruiters, employers or third parties.",
  },
  {
    q: "How is this different from other resume checkers?",
    a: "Most generic checkers are tuned for US/UK hiring. Ours is built around UAE recruiting reality — visa status, notice period and driving-licence fields, GCC-specific recruiter norms, and the single-column, parser-safe structure that ATS software reads reliably.",
  },
  {
    q: "What does the checker check?",
    a: "23 checks on your report, built from 44 separate signals in the current rule engine, in four categories. Content: a professional summary that is present, 40–200 words and quantified; bullets that open with action verbs and state measurable outcomes; bullet length; spelling issues and filler phrases. Sections: location, LinkedIn or website, complete experience entries (role, company, start date), education and skills. ATS essentials: a valid email and a phone number; no tables, images, scrambled formatting or emojis in the extracted text; dates a parser can read; a headline, a company on every role and a complete current role; UAE fields written as plain lines — visa status, notice period, driving licence. Design and length: 150–1,200 words, 5–30 skills of 40 characters or fewer, school and degree on each education entry, three or more bullets per role. It does not match your CV against a specific job ad — that is JD Match — and it does not check nationality.",
  },
  {
    q: "Does this work for non-English CVs?",
    a: "The checker is built for English-language CVs, which is what 95%+ of UAE corporate hiring requires. Arabic CVs aren't fully supported yet. If your CV is bilingual with English as the primary language, it will work.",
  },
  {
    q: "Is my CV shared with recruiters or employers?",
    a: "No. We are not a recruiting platform. MakeMyCV never sends your CV to employers, never sells contact data, and never shares uploads with third parties. You upload, you get a report, we delete the file.",
  },
  {
    q: "Can I use this if I'm not in the UAE?",
    a: "You can — the ATS checks for parseability, structure and scannability are universal. The UAE-specific checks (visa status, notice period, driving licence) will surface as suggestions you can safely ignore if you're applying elsewhere.",
  },
  {
    q: "Should I upload my CV as a PDF or DOCX for UAE jobs?",
    a: "Use a text-based PDF (one you exported from a document, not a scan or screenshot). Modern applicant tracking systems used by UAE employers parse text-based PDFs reliably, and a PDF keeps your layout intact for the recruiter who reads it afterwards. A scanned or image-based PDF has no readable text, so the ATS sees a blank CV. This checker accepts text-based PDF and Word (.docx) files.",
  },
  {
    q: "Is passing the ATS enough to get the job?",
    a: "No. Passing the ATS only means a human recruiter actually sees your CV — it's the first gate, not the finish line. After that, your content, relevance to the role, and how clearly you show impact decide the outcome. This checker fixes the formatting and keyword issues that get CVs filtered out before a person reads them; it doesn't assess whether you're the right hire.",
  },
  {
    q: "How do I add keywords without keyword-stuffing?",
    a: "Mirror the exact wording of the job ad only where it's genuinely true of your experience — job titles, tools, certifications and skills you actually have. Put them in context inside your bullet points, not in a hidden list or a wall of comma-separated terms. Stuffing keywords you can't back up gets flagged by recruiters and can't survive an interview, so the checker rewards relevant, in-context terms rather than raw density.",
  },
  {
    q: "Why do different ATS systems score the same CV differently?",
    a: "Because there is no single universal ATS score. Systems like Workday, Greenhouse, Lever, Taleo and iCIMS each parse and rank CVs with their own logic, and every employer configures the keywords and knockout rules for their specific role. That's why we don't promise a fixed score or a guaranteed pass — we flag the concrete parsing and content issues that hurt you across all of them, so your CV is readable whichever system an employer uses.",
  },
];

export function ResumeCheckerFAQ() {
  return (
    <section className="relative bg-paper py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
          Before you upload
        </p>
        <h2 className="mt-4 font-display text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-ink md:text-[48px]">
          Questions people ask before uploading.
        </h2>

        <div className="mt-12 divide-y divide-line border-y border-line">
          {faqItems.map((item) => (
            <details
              key={item.q}
              className="group py-6 [&_summary::-webkit-details-marker]:hidden"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-left">
                <span className="font-display text-lg font-semibold text-ink md:text-xl">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-muted mi-cross"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 pr-12 text-[15px] leading-relaxed text-muted md:text-base">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
