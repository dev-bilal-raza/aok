import { shareImage, shareImageSize } from "@/lib/share-image";

export const alt = "Art of Freelancing Karachi: in-person courses on Tariq Road";
export const size = shareImageSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage("Learn a skill you can freelance with", "In-person courses, Tariq Road");
}
