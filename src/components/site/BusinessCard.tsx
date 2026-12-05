import { useState } from "react";
import { Download, IdCard, Share2 } from "lucide-react";
import cardImg from "@/assets/business_card.jpg";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { shareBusinessCard, type BusinessCardShareResult } from "@/lib/business-card-share";

const fileName = "Shree-Rama-Ready-Mix-Concrete-Card.jpg";

async function getFile() {
  const response = await fetch(cardImg);
  if (!response.ok) throw new Error("The business card could not be loaded.");
  const blob = await response.blob();
  return new File([blob], fileName, { type: blob.type || "image/jpeg" });
}

function download(file: Blob) {
  const url = URL.createObjectURL(file);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

const shareNotes: Partial<Record<BusinessCardShareResult, string>> = {
  "file-shared": "Card shared.",
  "link-shared": "Card link shared.",
  copied: "Card link copied — paste it to share.",
  unavailable: "Sharing isn't available here — please download the card instead.",
};

export function BusinessCard() {
  const [file, setFile] = useState<File | null>(null);
  const [preparing, setPreparing] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [note, setNote] = useState("");

  const prepare = (open: boolean) => {
    if (!open) return;
    setNote("");
    if (file || preparing) return;
    setPreparing(true);
    getFile()
      .then(setFile)
      .catch(() => setFile(null))
      .finally(() => setPreparing(false));
  };

  const share = async () => {
    if (preparing || sharing) return;
    setSharing(true);
    setNote("");
    try {
      const cardUrl = new URL(cardImg, window.location.origin).href;
      const result = await shareBusinessCard(file, cardUrl);
      setNote(shareNotes[result] ?? "");
    } finally {
      setSharing(false);
    }
  };

  return (
    <Dialog onOpenChange={prepare}>
      <DialogTrigger asChild>
        <button type="button" className="group mt-6 inline-flex items-center gap-3 text-sm font-semibold text-primary">
          <span className="grid size-12 shrink-0 place-items-center rounded-full border border-border bg-card text-accent shadow-sm transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
            <IdCard className="size-5" />
          </span>
          Our Business Card
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100vh-1.5rem)] w-[calc(100vw-1.5rem)] max-w-3xl gap-5 overflow-y-auto rounded-2xl p-4 sm:p-6">
        <div>
          <DialogTitle className="text-xl font-bold text-primary">Our Business Card</DialogTitle>
          <DialogDescription className="mt-1 text-sm">Save or share our contact card in full quality.</DialogDescription>
        </div>
        <img src={cardImg} alt="Shree Rama Ready Mix Concrete business card with phone numbers, address, email and website" width={1630} height={965} className="h-auto w-full rounded-xl border border-border" />
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
          <button type="button" onClick={() => (file ? download(file) : getFile().then(download))} className="btn btn-sm btn-dark justify-center"><Download className="size-4" />Download</button>
          <button type="button" onClick={share} disabled={preparing || sharing} className="btn btn-sm btn-outline justify-center disabled:cursor-not-allowed disabled:opacity-60"><Share2 className="size-4" />{preparing ? "Preparing…" : sharing ? "Sharing…" : "Share"}</button>
        </div>
        {note && <p className="text-sm text-muted-foreground" role="status">{note}</p>}
      </DialogContent>
    </Dialog>
  );
}
