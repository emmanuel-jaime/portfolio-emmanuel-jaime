"use client";

import { Linkedin, Share2 } from "lucide-react";

type Props = { url: string; title: string; linkedin?: boolean };

export function ShareButton({ url, title, linkedin = false }: Props) {
  function share() {
    const absoluteUrl = new URL(url, window.location.origin).toString();
    if (linkedin) {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(absoluteUrl)}`, "_blank", "noopener,noreferrer");
      return;
    }
    if (navigator.share) {
      void navigator.share({ title, url: absoluteUrl });
    } else {
      void navigator.clipboard.writeText(absoluteUrl);
    }
  }

  return (
    <button className="text-link" type="button" onClick={share} aria-label={linkedin ? "Compartir en LinkedIn" : "Compartir enlace"}>
      {linkedin ? <Linkedin size={16} /> : <Share2 size={16} />}
      {linkedin ? "Compartir" : "Compartir enlace"}
    </button>
  );
}
