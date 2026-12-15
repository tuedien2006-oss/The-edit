interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenMaison: (maisonId: string) => void;
}

export function Footer({ onNavigate, onOpenMaison }: FooterProps) {
  return (
    <footer className="bg-[#0D0D0D] text-[#FAF9F6] border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Colophon Brand */}
          <div className="md:col-span-5 space-y-4">
            <p className="font-serif text-2xl tracking-[0.22em] text-[#FAF9F6]">THE EDIT</p>
            <p className="text-sm leading-relaxed text-[#C7C1B8] max-w-sm">
              An editorial minimalism and quiet luxury publication devoted to enduring silhouette
              architecture, archival house craft, and thoughtful personal styling.
            </p>
          </div>

          {/* Departments */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs tracking-[0.14em] text-[#9E978E]">DEPARTMENTS</p>
            <ul className="space-y-2.5 text-sm text-[#E2DDD8]">
              {[
                { id: 'editorial', label: 'Editorial Cover' },
                { id: 'styling-guides', label: 'Styling Guides' },
                { id: 'maison-archives', label: 'Maison Archives' },
                { id: 'style-dna', label: 'Style DNA Quiz' },
                { id: 'fitting-room', label: 'Virtual Fitting Room' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-[#FAF9F6] underline-offset-4 hover:underline transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Maison Index */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs tracking-[0.14em] text-[#9E978E]">MAISON INDEX</p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#E2DDD8]">
              {[
                { id: 'saint-laurent', name: 'Saint Laurent' },
                { id: 'max-mara', name: 'Max Mara' },
                { id: 'the-row', name: 'The Row' },
                { id: 'bottega-veneta', name: 'Bottega Veneta' },
                { id: 'maison-margiela', name: 'Maison Margiela' },
                { id: 'alexander-mcqueen', name: 'Alexander McQueen' },
              ].map((house) => (
                <li key={house.id}>
                  <button
                    type="button"
                    onClick={() => onOpenMaison(house.id)}
                    className="hover:text-[#FAF9F6] underline-offset-4 hover:underline transition-colors cursor-pointer text-left"
                  >
                    {house.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Quiet Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9E978E]">
          <p>© {new Date().getFullYear()} THE EDIT Editorial Press. All rights reserved.</p>
          <p>Paris · Milan · New York · London</p>
        </div>
      </div>
    </footer>
  );
}
