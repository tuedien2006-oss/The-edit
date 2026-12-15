import { X } from 'lucide-react';
import type { EditorialArticle } from '../data/editorialData';
import { EditorialImage } from './EditorialImage';

interface ArticleReaderModalProps {
  article: EditorialArticle | null;
  onClose: () => void;
  onOpenMaison: (maisonId: string) => void;
}

export function ArticleReaderModal({
  article,
  onClose,
  onOpenMaison,
}: ArticleReaderModalProps) {
  if (!article) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0D0D0D]/75 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      onClick={onClose}
    >
      <article
        className="bg-[#FAF9F6] border border-[#E2DDD8] w-full max-w-4xl max-h-[90vh] overflow-y-auto my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Obsidian Modal Header */}
        <div className="sticky top-0 z-10 bg-[#0D0D0D] text-[#FAF9F6] px-6 sm:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs text-[#C7C1B8]">
            <span>{article.department}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#FAF9F6] hover:text-[#E2DDD8] transition-colors cursor-pointer"
            aria-label="Close article"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Reading Canvas */}
        <div className="p-6 sm:p-10 lg:p-14">
          <header className="max-w-2xl pb-8 border-b border-[#E2DDD8]">
            <p className="text-xs tracking-[0.16em] text-[#6B0F1A]">{article.department}</p>
            <h2
              id="article-modal-title"
              className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl text-[#111111] leading-tight"
            >
              {article.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5C5752]">{article.deck}</p>
            <div className="mt-6 flex items-center gap-2.5 text-xs text-[#5C5752]">
              <span className="text-[#111111] font-medium">By {article.author}</span>
              <span aria-hidden="true">·</span>
              <span>{article.date}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>
          </header>

          {article.image && (
            <figure className="my-8">
              <div className="aspect-[16/9] overflow-hidden bg-white border border-[#E2DDD8]">
                <EditorialImage
                  src={article.image}
                  alt={article.title}
                  fallbackTitle={article.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs font-serif italic text-[#5C5752]">
                {article.figureCaption}
              </figcaption>
            </figure>
          )}

          {/* Asymmetric Reading Grid (Main Prose + Margin Notes) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-6 text-[16px] leading-[1.8] text-[#1E1C1A]">
              {article.paragraphs.map((p, index) => (
                <p key={index} className={index === 0 ? 'editorial-drop-cap' : ''}>
                  {p}
                </p>
              ))}

              {/* Editorial Pull Quote with Top/Bottom Hairlines */}
              <blockquote className="my-10 py-8 border-t border-b border-[#E2DDD8] text-center">
                <p className="font-serif italic text-2xl sm:text-[26px] leading-snug text-[#111111]">
                  “{article.pullQuote}”
                </p>
              </blockquote>
            </div>

            {/* Margin Notes Rail */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="border-t border-[#E2DDD8] pt-4 space-y-5">
                <p className="text-xs tracking-[0.14em] text-[#5C5752]">MARGIN NOTES</p>
                {article.marginNotes.map((mn) => (
                  <div key={mn.ref} className="space-y-1.5">
                    <p className="text-xs font-medium text-[#6B0F1A]">{mn.ref}</p>
                    <p className="text-xs leading-relaxed text-[#5C5752]">{mn.note}</p>
                  </div>
                ))}
              </div>

              {article.relatedMaisonId && (
                <div className="bg-white border border-[#E2DDD8] p-5 space-y-3">
                  <p className="text-xs text-[#5C5752]">Archive Reference</p>
                  <p className="font-serif text-lg text-[#111111]">
                    Explore the corresponding house monograph in our Permanent Collection.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const mId = article.relatedMaisonId!;
                      onClose();
                      onOpenMaison(mId);
                    }}
                    className="text-xs font-medium text-[#6B0F1A] hover:text-[#4A0810] underline underline-offset-4 cursor-pointer"
                  >
                    Open Maison Archive
                  </button>
                </div>
              )}
            </aside>
          </div>
        </div>
      </article>
    </div>
  );
}
