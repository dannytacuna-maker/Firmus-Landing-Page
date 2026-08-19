"use client";

type MapHotel = {
  name: string;
  region: string;
  /** Position as % of map image (left, top) — calibrated to costa-rica-silhouette.png */
  left: number;
  top: number;
};

const HOTELS: MapHotel[] = [
  { name: "Lagarta Lodge", region: "Nosara, Guanacaste", left: 25, top: 42 },
  { name: "Arenal Manoa", region: "Volcán Arenal", left: 40, top: 34 },
  { name: "Chachagua", region: "La Fortuna", left: 44, top: 40 },
  { name: "Canoa Aventura", region: "La Fortuna", left: 42, top: 37 },
  { name: "Maquenque Lodge", region: "San Carlos", left: 54, top: 28 },
  { name: "Parador", region: "Manuel Antonio", left: 48, top: 58 },
  { name: "Playa Cativo", region: "Golfo Dulce", left: 58, top: 84 },
];

type CostaRicaMapProps = {
  label: string;
  ariaLabel: string;
};

/**
 * Real Costa Rica silhouette with georeferenced hotel pins + side legend.
 */
export function CostaRicaMap({ label, ariaLabel }: CostaRicaMapProps) {
  return (
    <div>
      <p className="text-center text-xs tracking-[0.2em] text-[var(--text-muted)] uppercase">
        {label}
      </p>

      <div className="relative mt-5 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div
          className="relative w-full overflow-hidden rounded-2xl bg-[#e8eef1]"
          role="img"
          aria-label={ariaLabel}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/costa-rica-silhouette.png"
            alt=""
            className="block h-auto w-full select-none"
            draggable={false}
          />

          {HOTELS.map((hotel, i) => (
            <div
              key={hotel.name}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${hotel.left}%`, top: `${hotel.top}%` }}
              title={`${hotel.name} — ${hotel.region}`}
            >
              <span className="relative flex h-7 w-7 items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-[var(--accent)]/25" />
                <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent)] text-[10px] font-bold text-white shadow-md ring-2 ring-white">
                  {i + 1}
                </span>
              </span>
            </div>
          ))}

          <span className="pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 text-[10px] tracking-wide text-[rgba(26,23,20,0.4)] uppercase">
            Nicaragua
          </span>
          <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] tracking-wide text-[rgba(26,23,20,0.4)] uppercase">
            Panamá
          </span>
          <span className="pointer-events-none absolute top-1/2 left-2 -translate-y-1/2 -rotate-90 text-[10px] tracking-wide text-[rgba(26,23,20,0.4)] uppercase">
            Pacífico
          </span>
          <span className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 rotate-90 text-[10px] tracking-wide text-[rgba(26,23,20,0.4)] uppercase">
            Caribe
          </span>
        </div>

        <ol className="space-y-2.5">
          {HOTELS.map((hotel, i) => (
            <li
              key={hotel.name}
              className="flex items-start gap-3 rounded-xl border border-[var(--line)] bg-white px-3 py-2.5 shadow-sm"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[11px] font-semibold text-white">
                {i + 1}
              </span>
              <span>
                <span className="block text-sm font-medium text-[var(--text-primary)]">
                  {hotel.name}
                </span>
                <span className="block text-xs text-[var(--text-muted)]">
                  {hotel.region}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
