/**
 * "Ne yapıyoruz" çizimleri. İkisi yan yana geldiğinde telefondan çıkan yollar
 * paketin ayaklarına bağlanır; bağlantı noktaları iki çizimde de aynı yüksekliktedir.
 */
const HATLAR = [146, 170, 194, 218];
const ortak = { viewBox: "0 0 620 360", fill: "none", "aria-hidden": true, className: "block w-full" } as const;

function Ok({ d }: { d: string }) {
  return <path d={d} className="fill-muted-foreground" />;
}

export function YazilimCizimi({ mobil }: { mobil: string }) {
  return (
    <svg {...ortak}>
      <path d={HATLAR.map((y) => `M520 ${y}H620`).join("")} className="stroke-trace" strokeWidth={1.5} />
      {/* Tarayıcı penceresi */}
      <g className="fill-chip stroke-trace" strokeWidth={1.5}>
        <rect x={64} y={64} width={352} height={236} />
        <path d="M64 92H416" />
      </g>
      <g className="fill-trace">
        <circle cx={80} cy={78} r={3.5} />
        <circle cx={94} cy={78} r={3.5} />
        <circle cx={108} cy={78} r={3.5} />
      </g>
      <g className="stroke-trace" strokeWidth={1.5}>
        <path d="M148 92V300M84 120H128M84 140H118M84 160H128M84 180H110" />
        <path d="M172 124H290M172 144H352" />
        <rect x={172} y={170} width={104} height={104} />
        <rect x={290} y={170} width={104} height={104} />
      </g>
      {/* Telefon */}
      <rect x={440} y={118} width={80} height={164} rx={10} className="fill-chip stroke-primary" strokeWidth={2} />
      <g className="stroke-trace" strokeWidth={1.5}>
        <path d="M456 146H496M456 162H504" />
        <rect x={456} y={180} width={48} height={48} />
        <path d="M468 268H492" />
      </g>
      {/* Ölçüler */}
      <g className="stroke-muted-foreground" strokeWidth={1}>
        <path d="M64 56V28M416 56V28M64 36H416M440 290V324M520 290V324M440 316H520" />
      </g>
      <Ok d="M64 36l9-3.5v7zM416 36l-9-3.5v7zM440 316l9-3.5v7zM520 316l-9-3.5v7z" />
      <g className="fill-muted-foreground font-mono text-[13px] max-sm:text-[21px]" textAnchor="middle">
        <text x={240} y={25}>web</text>
        <text x={480} y={345}>{mobil}</text>
      </g>
    </svg>
  );
}

export function DonanimCizimi() {
  const ayak = HATLAR;
  return (
    <svg {...ortak}>
      <path d={ayak.map((y) => `M0 ${y}H116`).join("")} className="stroke-trace" strokeWidth={1.5} />
      <path
        d={ayak.map((y, i) => `M304 ${y}H${372 + i * 14}L${372 + i * 14 + 60} ${y + (i < 2 ? -60 : 60)}H700`).join("")}
        className="stroke-trace" strokeWidth={1.5}
      />
      {/* Paketin üstten görünüşü */}
      <path
        d={ayak.map((y) => `M116 ${y - 5}h34v10h-34zM270 ${y - 5}h34v10h-34z`).join("")}
        className="fill-primary"
      />
      <rect x={150} y={118} width={120} height={128} className="fill-chip stroke-trace" strokeWidth={1.5} />
      <circle cx={166} cy={134} r={4.5} className="fill-primary" />
      {/* Ölçüler: veri sayfalarındaki harfler (D gövde boyu, E1 gövde eni, E toplam en, e ayak aralığı) */}
      <g className="stroke-muted-foreground" strokeWidth={1}>
        <path d="M150 110V72M270 110V72M150 80H270" />
        <path d="M116 230V300M304 230V300M116 292H304" />
        <path d="M80 118H142M80 246H142M88 118V246" />
      </g>
      <Ok d="M150 80l9-3.5v7zM270 80l-9-3.5v7zM116 292l9-3.5v7zM304 292l-9-3.5v7zM88 118l-3.5 9h7zM88 246l-3.5-9h7z" />
      <g className="fill-muted-foreground font-mono text-[13px] max-sm:text-[21px]" textAnchor="middle">
        <text x={210} y={70}>E1</text>
        <text x={210} y={318}>E</text>
        <text x={70} y={187}>D</text>
      </g>
    </svg>
  );
}
