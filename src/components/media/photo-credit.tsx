import type { PhotoCreditData } from "@/content/photo-assets";

export type { PhotoCreditData };

type PhotoCreditProps = {
  credit: PhotoCreditData;
  className?: string;
};

/**
 * Small attribution line — keep out of the hero focal area; place under figures or in footers.
 */
export function PhotoCredit({ credit, className = "" }: PhotoCreditProps) {
  if (credit.isIllustration) {
    return (
      <p className={`text-[11px] leading-snug text-subtle/85 ${className}`.trim()}>
        Concept illustration:{" "}
        <a
          href={credit.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-400/90 underline-offset-2 transition hover:text-brand-300 hover:underline"
        >
          {credit.photographer}
        </a>
      </p>
    );
  }

  return (
    <p className={`text-[11px] leading-snug text-subtle/85 ${className}`.trim()}>
      Photo:{" "}
      <a
        href={credit.profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-brand-400/90 underline-offset-2 transition hover:text-brand-300 hover:underline"
      >
        {credit.photographer}
      </a>{" "}
      on{" "}
      <a
        href={credit.photoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-brand-400/90 underline-offset-2 transition hover:text-brand-300 hover:underline"
      >
        Unsplash
      </a>
    </p>
  );
}
