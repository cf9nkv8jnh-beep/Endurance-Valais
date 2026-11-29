import type { Metadata } from "next";
import Link from "next/link";
import { Award, Check, Compass, HandHelping, Minus } from "lucide-react";
import { LOYALTY, type LoyaltyLevel } from "@/data/loyalty";
import { PATHS } from "@/data/site";
import { localePath, t } from "@/i18n/config";
import { getDictionary, getLocale, type Dictionary } from "@/i18n/dictionaries";

// Page informative du programme fidélité.
// Les chiffres viennent de data/loyalty.ts, les textes de /dictionaries (clé "loyalty").

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.loyalty.title, description: dict.loyalty.intro };
}

type LoyaltyText = Dictionary["loyalty"];

/** « 7 jours avant… », « 48 heures avant… » ou « À l'ouverture normale ». */
function earlyAccessLabel(level: LoyaltyLevel, text: LoyaltyText) {
  const h = level.earlyAccessHours;
  if (h <= 0) return text.earlyNone;
  // En jours au-delà de 2 jours entiers (ex. 168 h → 7 jours), sinon en heures (ex. 48 h)
  return h > 48 && h % 24 === 0 ? t(text.earlyDays, { n: h / 24 }) : t(text.earlyHours, { n: h });
}

const sectionTitle = "mb-3 text-2xl md:text-3xl";

export default async function LoyaltyPage() {
  const [lang, dict] = await Promise.all([getLocale(), getDictionary()]);
  const text = dict.loyalty;
  const categoryLabel = (id: string) => dict.categories[id as keyof typeof dict.categories] ?? id;

  return (
    <main className="motif bg-white text-black">
      {/* 1. Introduction */}
      <section className="mx-auto max-w-3xl px-6 pb-16 pt-24 text-center">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-rouge">{dict.nav.about}</p>
        <h1 className="mb-8 text-3xl uppercase md:text-5xl">{text.title}</h1>
        <p className="text-lg font-light leading-relaxed text-gray-700">{text.intro}</p>
        <p className="mt-6 text-xs text-gray-500">{text.provisional}</p>
      </section>

      {/* 2. Comment gagner des points */}
      <section className="border-t border-gray-200 py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <h2 className={sectionTitle}>{text.pointsTitle}</h2>
          <p className="mb-10 text-gray-600">{text.perFinish}</p>

          {/* Points par course terminée, selon la catégorie */}
          <ul className="mb-6 grid gap-px overflow-hidden rounded-carte border border-gray-200 bg-gray-200 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(LOYALTY.pointsPerFinish).map(([category, points]) => (
              <li key={category} className="bg-white p-6">
                <p className="text-4xl font-semibold tabular-nums">{points}</p>
                <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-gray-500">
                  {text.pointsUnit}
                </p>
                <p className="text-sm font-medium">{categoryLabel(category)}</p>
              </li>
            ))}
          </ul>

          {/* Bénévolat et bonus découverte */}
          <ul className="grid gap-6 md:grid-cols-2">
            {[
              { icon: HandHelping, points: LOYALTY.volunteerPoints, ...text.volunteer },
              { icon: Compass, points: LOYALTY.discoveryBonus, ...text.discovery },
            ].map(({ icon: Icon, points, title, text: body }) => (
              <li key={title} className="flex gap-5 rounded-carte border border-gray-200 bg-white p-6">
                <Icon aria-hidden strokeWidth={1.25} className="h-8 w-8 shrink-0 text-rouge" />
                <div>
                  <p className="font-semibold">
                    {title} <span className="ml-2 text-rouge">{t(text.plusPoints, { n: points })}</span>
                  </p>
                  <p className="mt-1 text-sm text-gray-600">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. Les niveaux : 3 cartes */}
      <section className="motif border-t border-gray-200 bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <h2 className={`${sectionTitle} mb-10`}>{text.levelsTitle}</h2>
          <ol className="grid gap-6 md:grid-cols-3">
            {LOYALTY.levels.map((level, i) => {
              const levelText = text.levels[level.id];
              const top = i === LOYALTY.levels.length - 1;
              return (
                <li
                  key={level.id}
                  className={`flex flex-col rounded-carte border bg-white p-8 transition duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${top ? "border-rouge" : "border-gray-200"}`}
                >
                  <Award
                    aria-hidden
                    strokeWidth={1.25}
                    className={`mb-6 h-9 w-9 ${top ? "text-rouge" : "text-gray-400"}`}
                  />
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
                    {t(text.fromPoints, { n: level.minPoints })}
                  </p>
                  <h3 className="mb-3 mt-1 text-xl uppercase">{levelText.name}</h3>
                  <p className="mb-6 text-sm text-gray-600">{levelText.text}</p>

                  {/* Avantages du niveau */}
                  <ul className="mt-auto space-y-2 border-t border-gray-100 pt-6 text-sm">
                    <Perk ok>{earlyAccessLabel(level, text)}</Perk>
                    <Perk ok={level.reducedPrice}>{text.perks.reducedPrice}</Perk>
                    <Perk ok={level.statusOnBib}>{text.perks.statusOnBib}</Perk>
                  </ul>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 4. Accès anticipé aux inscriptions + autres avantages, par niveau */}
      <section className="border-t border-gray-200 py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <h2 className={sectionTitle}>{text.earlyTitle}</h2>
          <p className="mb-10 max-w-2xl text-gray-600">{text.earlyIntro}</p>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-black text-[10px] uppercase tracking-[0.2em] text-gray-500">
                  <th scope="col" className="py-3 pr-4 font-normal">{text.perks.level}</th>
                  <th scope="col" className="py-3 pr-4 font-normal">{text.perks.early}</th>
                  <th scope="col" className="py-3 pr-4 font-normal">{text.perks.reducedPrice}</th>
                  <th scope="col" className="py-3 font-normal">{text.perks.statusOnBib}</th>
                </tr>
              </thead>
              <tbody>
                {/* Du niveau le plus haut au plus bas : celui qui s'inscrit le plus tôt en premier */}
                {[...LOYALTY.levels].reverse().map((level) => (
                  <tr key={level.id} className="border-b border-gray-200">
                    <th scope="row" className="py-4 pr-4 font-semibold">{text.levels[level.id].name}</th>
                    <td className="py-4 pr-4">{earlyAccessLabel(level, text)}</td>
                    <td className="py-4 pr-4"><YesNo ok={level.reducedPrice} text={text} /></td>
                    <td className="py-4"><YesNo ok={level.statusOnBib} text={text} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Défi Valais */}
      <section className="border-t border-gray-200 bg-black py-20 text-white">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className={`${sectionTitle} text-gray-400`}>{text.challengeTitle}</h2>
          <p className="my-6 inline-block border border-white px-6 py-3 text-2xl font-light uppercase tracking-[0.3em] md:text-3xl">
            {text.challengeBadge}
          </p>
          <p className="text-lg font-light text-gray-300">
            {t(text.challengeText, { n: LOYALTY.valaisChallengeCourses })}
          </p>
          <Link
            href={localePath(lang, PATHS.courses)}
            className="btn btn-rouge mt-10"
          >
            {text.cta}
          </Link>
        </div>
      </section>
    </main>
  );
}

/** Ligne d'avantage : coche si inclus, tiret grisé sinon. */
function Perk({ ok, children }: { ok: boolean; children: React.ReactNode }) {
  return (
    <li className={`flex items-start gap-2 ${ok ? "" : "text-gray-400 line-through decoration-gray-300"}`}>
      {ok ? (
        <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-rouge" />
      ) : (
        <Minus aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
      )}
      {children}
    </li>
  );
}

function YesNo({ ok, text }: { ok: boolean; text: LoyaltyText }) {
  return ok ? (
    <span className="inline-flex items-center gap-1.5">
      <Check aria-hidden className="h-4 w-4 text-rouge" />
      {text.yes}
    </span>
  ) : (
    <span className="text-gray-400">{text.no}</span>
  );
}
