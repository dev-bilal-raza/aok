import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell page">
      <h1>Page not found</h1>
      <p className="lead">This page or course is not available.</p>
      <Link className="button" href="/courses">See all courses</Link>
    </main>
  );
}
