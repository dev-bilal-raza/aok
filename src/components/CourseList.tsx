import Image from "next/image";
import Link from "next/link";
import { validateLocalImagePath } from "@/lib/courses";
import { formatBatch, formatFee } from "@/lib/format";
import type { CatalogueResult } from "@/lib/types";
import { CourseArt } from "./CourseArt";
import { CatalogueState } from "./States";

export function CourseList({ catalogue, detailed = false }: { catalogue: CatalogueResult; detailed?: boolean }) {
  if (catalogue.status !== "ok") return <CatalogueState type={catalogue.status} />;

  return (
    <ul className={catalogue.courses.length === 5 ? "course-grid course-grid-five" : "course-grid"}>
      {catalogue.courses.map((course) => {
        const cover = validateLocalImagePath(course.cover_path);
        const fee = formatFee(course.fee_pkr);
        return (
          <li className="course-card" key={course.id}>
            <div className="card-picture">
              <div className="card-crop">
                {cover ? <Image src={cover} alt={course.cover_alt || ""} fill sizes="(max-width: 700px) 100vw, 580px" /> : <CourseArt slug={course.slug} />}
              </div>
              {fee && <p className="price-tag"><span className="sr-only">Fee: </span>{fee}</p>}
            </div>
            <div className="card-text">
              <h3><Link href={`/courses/${course.slug}`}>{course.title}</Link></h3>
              <p>{course.summary}</p>
              {detailed && course.best_for && <p className="best-for"><strong>Good fit if:</strong> {course.best_for}</p>}
              <dl>
                <div><dt>Duration</dt><dd>{course.duration ?? "Ask the campus"}</dd></div>
                <div><dt>Next batch</dt><dd>{formatBatch(course.next_batch) ?? "Ask the campus"}</dd></div>
              </dl>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
