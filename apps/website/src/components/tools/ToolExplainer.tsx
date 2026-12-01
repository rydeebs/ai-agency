import Link from "next/link";
import { resources } from "@/content/resources";
import type { ToolGuide } from "@/content/toolGuides";

interface ToolExplainerProps {
  href: string;
  timeEstimate?: string;
  questions?: string[];
  guide: ToolGuide;
}

/** Server-rendered explainer under an interactive tool so crawlers see substance. */
export function ToolExplainer({ href, timeEstimate, questions, guide }: ToolExplainerProps) {
  const related = resources.filter((resource) => resource.relatedTools.includes(href)).slice(0, 4);
  return (
    <article className="legal-content mx-auto max-w-[840px] px-5 py-16 sm:px-8 sm:py-20">
      <h2>About this assessment</h2>
      <p>
        <strong>What it measures:</strong> {guide.measures}
      </p>
      <p>
        <strong>Who it is for:</strong> {guide.audience}
      </p>
      {timeEstimate ? (
        <p>
          <strong>Time to complete:</strong> {timeEstimate}.
        </p>
      ) : null}

      {questions && questions.length > 0 ? (
        <>
          <h2>What the assessment asks</h2>
          <ul>
            {questions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
        </>
      ) : null}

      <h2>How to read your results</h2>
      <p>{guide.readingResults}</p>

      <h2>Frequently asked questions</h2>
      {guide.faqs.map((faq) => (
        <div key={faq.q}>
          <h3>{faq.q}</h3>
          <p>{faq.a}</p>
        </div>
      ))}

      {related.length > 0 ? (
        <>
          <h2>Related guides</h2>
          <div className="content-cards">
            {related.map((resource) => (
              <Link key={resource.slug} className="content-card" href={`/resources/${resource.slug}`}>
                <strong>{resource.title}</strong>
                <span>{resource.metaDescription}</span>
              </Link>
            ))}
          </div>
        </>
      ) : null}

      <p>
        Want help acting on the results? <Link href="/contact">Contact NewRevGen</Link> or browse{" "}
        <Link href="/tools">all free assessments</Link>.
      </p>
    </article>
  );
}
