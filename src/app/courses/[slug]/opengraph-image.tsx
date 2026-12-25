import { getCourse } from "@/lib/courses";
import { formatFee } from "@/lib/format";
import { shareImage, shareImageSize } from "@/lib/share-image";

export const alt = "Course at Art of Freelancing Karachi";
export const size = shareImageSize;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const result = await getCourse(slug);
  if (result.status !== "ok") return shareImage("Courses in Karachi", "In-person classes, Tariq Road");
  const { title, fee_pkr, duration } = result.course;
  return shareImage(title, [formatFee(fee_pkr), duration, "Tariq Road"].filter(Boolean).join("  |  "));
}
