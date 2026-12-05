import { describe, expect, it, vi } from "vitest";
import { shareBusinessCard } from "@/lib/business-card-share";

const cardUrl = "https://www.shreeramareadymixconcrete.com/assets/business-card.jpg";
const file = new File(["HD card"], "Shree-Rama-Ready-Mix-Concrete-Card.jpg", { type: "image/jpeg" });

describe("business card sharing", () => {
  it("shares the actual HD image file on devices that support file sharing", async () => {
    const share = vi.fn(async (_data: ShareData) => {});
    const canShare = vi.fn((_data?: ShareData) => true);

    const result = await shareBusinessCard(file, cardUrl, { share, canShare });

    expect(result).toBe("file-shared");
    expect(share).toHaveBeenCalledWith({ files: [file], title: "Shree Rama Ready Mix Concrete", text: "Our business card" });
  });

  it("shares the direct card URL when file sharing is unavailable", async () => {
    const share = vi.fn(async (_data: ShareData) => {});
    const canShare = vi.fn((_data?: ShareData) => false);

    const result = await shareBusinessCard(file, cardUrl, { share, canShare });

    expect(result).toBe("link-shared");
    expect(share).toHaveBeenCalledWith({ title: "Shree Rama Ready Mix Concrete", text: "Our business card", url: cardUrl });
    expect(share.mock.calls[0]?.[0].url).toBe(cardUrl);
  });

  it("copies the direct card URL rather than the Contact page when no share menu exists", async () => {
    const writeText = vi.fn(async (_text: string) => {});

    const result = await shareBusinessCard(file, cardUrl, { clipboard: { writeText } });

    expect(result).toBe("copied");
    expect(writeText).toHaveBeenCalledWith(cardUrl);
    expect(writeText).not.toHaveBeenCalledWith("https://www.shreeramareadymixconcrete.com/contact");
  });

  it("retries with the direct card URL if the device rejects the image file", async () => {
    const share = vi.fn<(data: ShareData) => Promise<void>>();
    share.mockRejectedValueOnce(new DOMException("File unsupported", "NotAllowedError")).mockResolvedValueOnce();
    const canShare = vi.fn((_data?: ShareData) => true);

    const result = await shareBusinessCard(file, cardUrl, { share, canShare });

    expect(result).toBe("link-shared");
    expect(share).toHaveBeenCalledTimes(2);
    expect(share.mock.calls[1]?.[0].url).toBe(cardUrl);
  });
});
