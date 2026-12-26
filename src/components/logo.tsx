import { cn } from "cn";

/**
 * ATUSTECH logosu: devre yollarından bir üçgen ve içinde "AU". Çizim, şirketin logo dosyasındaki
 * şeklin temiz çizgilerle yeniden çizilmiş hâlidir. Renkler temaya göre globals.css'ten gelir.
 *
 * "kimlik" aynı sayfadaki her logo için farklı olmalı (renk geçişlerinin adı bundan türer).
 */
export function Simge({ kimlik, sade = false, className }: { kimlik: string; sade?: boolean; className?: string }) {
  return (
    <svg viewBox="318 28 766 640" fill="none" aria-hidden className={cn("block h-full w-auto", className)}>
      <SimgeCizimi kimlik={kimlik} sade={sade} />
    </svg>
  );
}

/** Küçük boyutta ("sade") ince iç yollar atılır, kalan çizgiler kalınlaşır. */
export function SimgeCizimi({ kimlik, sade = false }: { kimlik: string; sade?: boolean }) {
  const g = (ad: string) => `${kimlik}-${ad}`;
  const r = (ad: string) => `url(#${g(ad)})`;
  const dis = sade ? 22 : 13;
  const dik = { gradientUnits: "userSpaceOnUse" as const, x1: 0, x2: 0 };

  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id={g("a")} {...dik} y1={310} y2={632}>
          <stop stopColor="var(--logo-acik)" />
          <stop offset={0.2} stopColor="var(--logo-orta)" />
          <stop offset={1} stopColor="var(--logo-koyu)" />
        </linearGradient>
        <linearGradient id={g("s")} gradientUnits="userSpaceOnUse" x1={640} y1={60} x2={858} y2={300}>
          <stop offset={0.68} stopColor="var(--logo-acik)" />
          <stop offset={1} stopColor="var(--logo-mavi)" />
        </linearGradient>
        <linearGradient id={g("l")} gradientUnits="userSpaceOnUse" x1={580} y1={256} x2={335} y2={645}>
          <stop stopColor="var(--logo-orta)" />
          <stop offset={1} stopColor="var(--logo-koyu)" />
        </linearGradient>
        <linearGradient id={g("b")} gradientUnits="userSpaceOnUse" x1={418} y1={0} x2={667} y2={0}>
          <stop stopColor="var(--logo-mavi)" />
          <stop offset={1} stopColor="var(--logo-parlak)" />
        </linearGradient>
        <clipPath id={g("k")}>
          <path d="M279 0H1121V1000H560V516H279z" />
        </clipPath>
      </defs>
      <g strokeWidth={dis}>
        <path d="M601 204L692 57Q705 38 718 57L856 296" stroke={r("s")} />
        <path
          d={sade ? "M573 269L336 630Q328 645 346 645H400" : "M573 269L336 630Q328 645 346 645H389L450 546H574L592 520H638"}
          stroke={r("l")}
        />
        <path d="M952 434L1063 624Q1072 645 1054 645H1010" stroke="var(--logo-mavi)" />
        <path d={sade ? "M470 645H645" : "M420 645H651"} stroke={r("b")} />
        {!sade && <path d="M660 538L726 637Q732 645 742 645H966" stroke="var(--logo-mavi)" />}
      </g>
      {!sade && (
        <g strokeWidth={8} stroke="var(--logo-mavi)">
          <path d="M696 131L630 236L598 246" stroke="var(--logo-orta)" />
          <path d="M706 232H718L795 362V518L820 584M710 184H738L834 342M841 369V541M748 391V456L795 526" />
          <path d="M674 282H694L742 296M458 603L474 583H611" stroke="var(--logo-koyu)" />
        </g>
      )}
      <g strokeWidth={sade ? 16 : 9}>
        <circle cx={580} cy={256} r={sade ? 19 : 14} strokeWidth={sade ? 16 : 11} stroke="var(--logo-acik)" />
        <circle cx={667} cy={645} r={sade ? 17 : 12} strokeWidth={sade ? 16 : 10} stroke="var(--logo-parlak)" />
        <circle cx={863} cy={308} r={sade ? 15 : 10} stroke="var(--logo-mavi)" />
        {!sade && (
          <>
            <circle cx={703} cy={119} r={10.5} stroke="var(--logo-orta)" />
            <circle cx={691} cy={232} r={10} stroke="var(--logo-acik)" />
            <circle cx={652} cy={524} r={12} strokeWidth={10} stroke="var(--logo-mavi)" />
            <path
              d="M832 355a9 9 0 1 0 18 0a9 9 0 1 0-18 0M829 554a9 9 0 1 0 18 0a9 9 0 1 0-18 0M739 377a9 9 0 1 0 18 0a9 9 0 1 0-18 0M985 644a10 10 0 1 0 20 0a10 10 0 1 0-20 0"
              stroke="var(--logo-mavi)"
            />
            <path
              d="M649 282a10 10 0 1 0 20 0a10 10 0 1 0-20 0M615 582a10 10 0 1 0 20 0a10 10 0 1 0-20 0M612 466a9 9 0 1 0 18 0a9 9 0 1 0-18 0"
              stroke="var(--logo-koyu)"
            />
          </>
        )}
      </g>
      <path
        d="M476 540L602 337Q615 317 627 337L765 573Q789 614 836 614Q911 614 911 536V380"
        stroke={r("a")}
        strokeWidth={sade ? 44 : 36}
        clipPath={r("k")}
      />
    </g>
  );
}

const ATUS =
  "M347 833L411 743Q419 732 427 743L491 833M545 737H659M602 737V817M738 727V785Q738 807 760 807H811Q833 807 833 785V727M1026 737H940Q925 737 925 751V757Q925 771 940 771H1003Q1018 771 1018 785V793Q1018 807 1003 807H917";
const TECH =
  "M507 873H552M529.5 873V925M655 873H619.5V922.5H655M619.5 898H648M763 879Q754 873 744 873Q721 873 721 898Q721 923 744 923Q754 923 763 917M833 871V925M875 871V925M833 898H875";

/** Logonun yazı kısmı: üstte ATUS, altta TECH. */
export function LogoYazisi({ kimlik, className }: { kimlik: string; className?: string }) {
  return (
    <svg viewBox="345 725 684 202" fill="none" aria-hidden className={cn("block h-full w-auto text-foreground", className)}>
      <clipPath id={`${kimlik}-y`}>
        <path d="M340 720H1030V817H340z" />
      </clipPath>
      <path d={ATUS} stroke="currentColor" strokeWidth={20} strokeLinejoin="round" clipPath={`url(#${kimlik}-y)`} />
      <path d={TECH} stroke="currentColor" strokeWidth={7} />
    </svg>
  );
}
