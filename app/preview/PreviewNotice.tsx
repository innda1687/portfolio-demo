import { draftMode } from "next/headers";
import { getPreviewAccess } from "@/lib/preview";
import { PreviewBanner } from "./PreviewBanner";

/** Плашка превʼю. Поза режимом превʼю не показує нічого. */
export async function PreviewNotice() {
  if (!(await draftMode()).isEnabled) return null;
  return <PreviewBanner expired={!(await getPreviewAccess())} />;
}
