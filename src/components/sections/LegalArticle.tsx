import type { privacyPolicy } from "@/data/legal";

export function LegalArticle({ page }: { page: typeof privacyPolicy }) {
  return (
    <main id="main">
      <div className="bg-ink-950 pt-32 pb-14 text-mist md:pt-40">
        <div className="shell">
          <h1 className="text-4xl md:text-6xl">{page.title}</h1>
          <p className="mt-4 text-haze">Last updated: {page.updated}</p>
        </div>
      </div>
      <div className="on-light bg-white py-14 md:py-20">
        <div className="shell">
          <div className="max-w-2xl space-y-9">
            <p className="text-lg">{page.intro}</p>
            {page.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-slate">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
