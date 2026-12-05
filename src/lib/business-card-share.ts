export type BusinessCardShareResult = "file-shared" | "link-shared" | "copied" | "cancelled" | "unavailable";

type ShareCapabilities = {
  share?: Navigator["share"];
  canShare?: Navigator["canShare"];
  clipboard?: Pick<Clipboard, "writeText">;
};

const title = "Shree Rama Ready Mix Concrete";
const text = "Our business card";

/** Share the HD image itself where the device supports files; otherwise share its direct URL. */
export async function shareBusinessCard(
  file: File | null,
  cardUrl: string,
  capabilities: ShareCapabilities = navigator,
): Promise<BusinessCardShareResult> {
  if (file && capabilities.share) {
    try {
      if (capabilities.canShare?.({ files: [file] })) {
        await capabilities.share({ files: [file], title, text });
        return "file-shared";
      }
    } catch (error) {
      if ((error as DOMException).name === "AbortError") return "cancelled";
      // Some devices reject a file even after canShare succeeds. Try the direct image link next.
    }
  }

  if (capabilities.share) {
    try {
      await capabilities.share({ title, text, url: cardUrl });
      return "link-shared";
    } catch (error) {
      if ((error as DOMException).name === "AbortError") return "cancelled";
    }
  }

  try {
    if (!capabilities.clipboard?.writeText) return "unavailable";
    await capabilities.clipboard.writeText(cardUrl);
    return "copied";
  } catch {
    return "unavailable";
  }
}
