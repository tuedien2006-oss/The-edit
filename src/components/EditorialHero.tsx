import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  EDITORIAL_ARTICLES,
  STYLE_ARCHETYPES,
  type ArchetypeId,
  type EditorialArticle,
} from '../data/editorialData';
import { EditorialImage } from './EditorialImage';

interface EditorialHeroProps {
  onOpenArticle: (article: EditorialArticle) => void;
  onNavigate: (sectionId: string) => void;
  savedArchetypeId: ArchetypeId | null;
}

export function EditorialHero({
  onOpenArticle,
  onNavigate,
  savedArchetypeId,
}: EditorialHeroProps) {
  const leadStory = EDITORIAL_ARTICLES[0];
  const secondaryStories = EDITORIAL_ARTICLES.slice(1, 3);
  const archiveNote = EDITORIAL_ARTICLES[3];
  const savedArchetype = savedArchetypeId ? STYLE_ARCHETYPES[savedArchetypeId] : null;

  return (
    <section id="editorial" className="pt-10 pb-20 lg:pt-14 lg:pb-28">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Masthead Issue Line (Clean Unboxed Metadata) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E2DDD8] text-xs text-[#5C5752]">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-[#111111] font-medium">Issue No. 14</span>
            <span aria-hidden="true">·</span>
            <span>Editorial Minimalism &amp; Quiet Luxury</span>
            <span aria-hidden="true">·</span>
            <span>Paris, Milan, New York &amp; London</span>
          </div>
          {savedArchetype ? (
            <button
              type="button"
              onClick={() => onNavigate('style-dna')}
              className="text-xs text-[#6B0F1A] hover:text-[#4A0810] font-medium underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              Your Style DNA: {savedArchetype.title}
            </button>
          ) : (
            <span className="tabular-nums">Autumn / Winter Monograph</span>
          )}
        </div>

        {/* TIER 1: LEAD COVER SPREAD */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Lead Editorial Text */}
          <div className="lg:col-span-5 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs tracking-[0.16em] text-[#6B0F1A]">
                {leadStory.department} · {leadStory.readTime}
              </p>

              <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[52px] leading-[1.08] text-[#111111] font-normal tracking-tight">
                The Architecture of Restraint
              </h1>

              <p className="mt-5 text-[15px] leading-relaxed text-[#5C5752]">
                {leadStory.deck}
              </p>

              <div className="mt-6 flex items-center gap-2.5 text-xs text-[#5C5752]">
                <span className="text-[#111111] font-medium">By {leadStory.author}</span>
                <span aria-hidden="true">·</span>
                <span>{leadStory.date}</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E2DDD8] flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenArticle(leadStory)}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#6B0F1A] hover:bg-[#4A0810] text-[#FAF9F6] text-xs font-medium tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Read Cover Essay
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('fitting-room')}
                className="inline-flex items-center gap-1.5 px-5 py-3.5 bg-white border border-[#E2DDD8] hover:border-[#111111] text-[#111111] text-xs font-medium tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Enter Fitting Room
              </button>
            </div>
          </div>

          {/* Dominant Focal Anchor Visual (16:9 Parisian Editorial Plate) */}
          <div className="lg:col-span-7 flex flex-col">
            <button
              type="button"
              onClick={() => onOpenArticle(leadStory)}
              className="group block w-full aspect-[16/9] lg:h-full overflow-hidden bg-white border border-[#E2DDD8] cursor-pointer text-left"
              aria-label={`Read ${leadStory.title}`}
            >
              <EditorialImage
                src={leadStory.image ?? ''}
                alt="Editorial portrait of camel cashmere overcoat, ivory wide-leg wool trousers, and oxblood structured leather clutch in a Parisian limestone gallery"
                fallbackTitle="THE EDIT — Issue No. 14"
                fallbackSubtitle="The Architecture of Restraint"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
              />
            </button>
            <p className="mt-3 text-xs font-serif italic text-[#5C5752]">
              {leadStory.figureCaption}
            </p>
          </div>
        </div>

        {/* TIER 2 & 3: SECONDARY FEATURES + ISSUE INDEX */}
        <div className="mt-14 pt-12 border-t border-[#E2DDD8] grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* 2 Secondary Feature Cards */}
          {secondaryStories.map((story) => (
            <article
              key={story.id}
              className="lg:col-span-4 bg-white border border-[#E2DDD8] p-6 flex flex-col justify-between transition-colors hover:border-[#6B0F1A]"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-[#5C5752]">
                  <span className="text-[#6B0F1A] font-medium">{story.department}</span>
                  <span aria-hidden="true">·</span>
                  <span>{story.readTime}</span>
                </div>

                <h2 className="mt-3 font-serif text-2xl leading-snug text-[#111111]">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(story)}
                    className="text-left hover:text-[#6B0F1A] transition-colors cursor-pointer"
                  >
                    {story.title}
                  </button>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#5C5752]">{story.deck}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2DDD8] flex items-center justify-between text-xs">
                <span className="text-[#5C5752]">By {story.author}</span>
                <button
                  type="button"
                  onClick={() => onOpenArticle(story)}
                  className="inline-flex items-center gap-1 font-medium text-[#111111] hover:text-[#6B0F1A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Read
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}

          {/* Tier 3: Compact Issue Contents & Archive Note */}
          <div className="lg:col-span-4 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#E2DDD8] pt-6 lg:pt-0 lg:pl-8">
            <div>
              <p className="text-xs tracking-[0.14em] text-[#5C5752] mb-4">IN THIS EDITION</p>
              <ol className="divide-y divide-[#E2DDD8] border-t border-b border-[#E2DDD8]">
                {[
                  { num: '01', title: '1/3–2/3 Proportion & Capsule Manual', target: 'styling-guides' },
                  { num: '02', title: 'Six Permanent Maison Archives', target: 'maison-archives' },
                  { num: '03', title: 'Personal Style DNA Diagnostic', target: 'style-dna' },
                  { num: '04', title: 'Virtual Fitting Room Studio', target: 'fitting-room' },
                ].map((entry) => (
                  <li key={entry.num}>
                    <button
                      type="button"
                      onClick={() => onNavigate(entry.target)}
                      className="w-full py-3 flex items-center justify-between gap-4 text-left group cursor-pointer"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="text-xs text-[#6B0F1A] tabular-nums">{entry.num}</span>
                        <span className="text-sm text-[#111111] group-hover:text-[#6B0F1A] transition-colors">
                          {entry.title}
                        </span>
                      </span>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-[#5C5752] group-hover:text-[#6B0F1A] shrink-0 transition-colors"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            {/* Archive Essay Quick Link */}
            <div className="mt-6 pt-4">
              <p className="text-xs text-[#6B0F1A]">
                {archiveNote.department} · {archiveNote.readTime}
              </p>
              <button
                type="button"
                onClick={() => onOpenArticle(archiveNote)}
                className="mt-1.5 text-left font-serif text-lg text-[#111111] hover:text-[#6B0F1A] transition-colors cursor-pointer"
              >
                {archiveNote.title}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
