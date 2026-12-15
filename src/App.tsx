/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArticleReaderModal } from './components/ArticleReaderModal';
import { EditorialHero } from './components/EditorialHero';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MaisonArchives } from './components/MaisonArchives';
import { StyleDnaQuiz } from './components/StyleDnaQuiz';
import { StylingGuides } from './components/StylingGuides';
import { VirtualFittingRoom } from './components/VirtualFittingRoom';
import {
  OUTFIT_PRESETS,
  type ArchetypeId,
  type EditorialArticle,
  type OutfitState,
} from './data/editorialData';

const STYLE_DNA_STORAGE_KEY = 'the_edit_style_dna_v1';

export default function App() {
  const [activeArticle, setActiveArticle] = useState<EditorialArticle | null>(null);
  const [selectedMaisonId, setSelectedMaisonId] = useState<string | null>(null);

  const [savedArchetypeId, setSavedArchetypeId] = useState<ArchetypeId | null>(() => {
    try {
      const raw = localStorage.getItem(STYLE_DNA_STORAGE_KEY);
      return raw ? (raw as ArchetypeId) : null;
    } catch {
      return null;
    }
  });

  const [fittingOutfit, setFittingOutfit] = useState<OutfitState>({
    ...OUTFIT_PRESETS['parisian-column'].outfit,
  });

  useEffect(() => {
    try {
      if (savedArchetypeId) {
        localStorage.setItem(STYLE_DNA_STORAGE_KEY, savedArchetypeId);
      }
    } catch {
      // Ignore storage errors
    }
  }, [savedArchetypeId]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenMaison = (maisonId: string) => {
    setSelectedMaisonId(maisonId);
    scrollToSection('maison-archives');
  };

  const handleTryPresetInFittingRoom = (presetId: string) => {
    const preset = OUTFIT_PRESETS[presetId];
    if (preset) {
      setFittingOutfit({ ...preset.outfit });
    }
    scrollToSection('fitting-room');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#111111]">
      <Header onNavigate={scrollToSection} />

      <main className="flex-1">
        <EditorialHero
          onOpenArticle={setActiveArticle}
          onNavigate={scrollToSection}
          savedArchetypeId={savedArchetypeId}
        />

        <StylingGuides onTryPreset={handleTryPresetInFittingRoom} />

        <MaisonArchives
          selectedMaisonId={selectedMaisonId}
          onSelectMaison={setSelectedMaisonId}
          onTryPreset={handleTryPresetInFittingRoom}
        />

        <StyleDnaQuiz
          savedArchetypeId={savedArchetypeId}
          onCompleteArchetype={setSavedArchetypeId}
          onOpenMaison={handleOpenMaison}
          onTryPreset={handleTryPresetInFittingRoom}
        />

        <VirtualFittingRoom
          outfit={fittingOutfit}
          onChangeOutfit={setFittingOutfit}
          savedArchetypeId={savedArchetypeId}
        />
      </main>

      <Footer onNavigate={scrollToSection} onOpenMaison={handleOpenMaison} />

      <ArticleReaderModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onOpenMaison={handleOpenMaison}
      />
    </div>
  );
}
