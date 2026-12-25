import { ContactLink } from "./ContactLink";

export type CatalogueProblem = "missing_config" | "database_error" | "empty";

export function CatalogueState({ type }: { type: CatalogueProblem }) {
  const copy = {
    missing_config: "Course details are not available yet. Message the campus for the current course list.",
    database_error: "We could not load the course list right now. Try again shortly, or message the campus.",
    empty: "Contact the campus for the next course list.",
  };
  return (
    <section className="state-panel" aria-live="polite">
      <h2>{type === "empty" ? "Course list" : "We could not load the courses"}</h2>
      <p>{copy[type]}</p>
      <ContactLink />
    </section>
  );
}
