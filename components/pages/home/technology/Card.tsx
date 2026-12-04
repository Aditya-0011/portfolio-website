import { type Technology } from "@/lib/objects";

import TechnologyIcon from "@/components/TechnologyIcon";

type Props = {
  Id: string;
  Label: string;
  Technologies: Technology[];
};

export default function Card({ Id, Label, Technologies }: Props) {
  return (
    <li
      id={Id}
      className="group relative mb-6 break-inside-avoid rounded-2xl border border-white/5 bg-neutral-900/40 p-6 shadow-lg backdrop-blur-xl transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/5 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />

      <div className="relative z-10 flex max-w-7xl items-center justify-between border-b border-red-500/30 pb-3">
        <h3 className="text-xl font-bold tracking-tight text-white/80 transition-colors duration-300 group-hover:text-white">
          {Label}
        </h3>
      </div>

      <ul
        role="list"
        className="relative z-10 mx-auto mt-6 grid grid-cols-3 place-items-center gap-6 text-center lg:mx-0 lg:max-w-none"
      >
        {Technologies.map((technology: Technology) => (
          <li key={technology.id} className="group/tech tech-cell">
            <div
              className="flex w-full items-center justify-center"
              tabIndex={0}
              role="img"
              aria-label={technology.name}
            >
              <TechnologyIcon
                technology={technology}
                className="tech-cell-img"
              />
            </div>
            <span aria-hidden="true" className="tech-tooltip -top-6 sm:-top-8">
              {technology.name}
            </span>
          </li>
        ))}
      </ul>
    </li>
  );
}
