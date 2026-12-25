import { isDemoEnabled } from "@/lib/config";

export function PreviewNotice() {
  if (!isDemoEnabled()) return null;
  return (
    <div className="preview-notice" role="status">
      <div className="shell">Preview only: course details are awaiting confirmation. This page is not indexed.</div>
    </div>
  );
}
