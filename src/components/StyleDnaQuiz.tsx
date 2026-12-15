import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import {
  MAISON_ARCHIVES,
  STYLE_ARCHETYPES,
  STYLE_DNA_QUESTIONS,
  type ArchetypeId,
} from '../data/editorialData';

interface StyleDnaQuizProps {
  savedArchetypeId: ArchetypeId | null;
  onCompleteArchetype: (archetypeId: ArchetypeId) => void;
  onOpenMaison: (maisonId: string) => void;
  onTryPreset: (presetId: string) => void;
}

export function StyleDnaQuiz({
  savedArchetypeId,
  onCompleteArchetype,
  onOpenMaison,
  onTryPreset,
}: StyleDnaQuizProps) {
  const [isTakingQuiz, setIsTakingQuiz] = useState<boolean>(!savedArchetypeId);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, ArchetypeId>>({});

  useEffect(() => {
    if (!savedArchetypeId) {
      setIsTakingQuiz(true);
    }
  }, [savedArchetypeId]);

  const currentQuestion = STYLE_DNA_QUESTIONS[currentStep];
  const selectedAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;

  const computeResult = (finalAnswers: Record<string, ArchetypeId>): ArchetypeId => {
    const tally: Record<ArchetypeId, number> = {
      'parisian-architect': 0,
      'milanese-minimalist': 0,
      'conceptual-purist': 0,
      'romantic-sculptor': 0,
    };

    Object.values(finalAnswers).forEach((arch) => {
      tally[arch] += 1;
    });

    const sorted = (Object.entries(tally) as [ArchetypeId, number][]).sort((a, b) => b[1] - a[1]);
    return sorted[0][0];
  };

  const handleSelectOption = (archetype: ArchetypeId) => {
    const updated = { ...answers, [currentQuestion.id]: archetype };
    setAnswers(updated);

    if (currentStep < STYLE_DNA_QUESTIONS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      const winner = computeResult(updated);
      onCompleteArchetype(winner);
      setIsTakingQuiz(false);
    }
  };

  const handleRetake = () => {
    setAnswers({});
    setCurrentStep(0);
    setIsTakingQuiz(true);
  };

  const resultArchetype = savedArchetypeId ? STYLE_ARCHETYPES[savedArchetypeId] : null;

  return (
    <section id="style-dna" className="py-20 lg:py-28 border-t border-[#E2DDD8]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl pb-10">
          <p className="text-xs tracking-[0.16em] text-[#6B0F1A] mb-3">
            03 · Personal Editorial Diagnostic
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#111111] font-normal tracking-tight">
            Discover Your Style DNA
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#5C5752]">
            Six curated questions on silhouette, cloth weight, and proportion to identify your
            quiet luxury archetype, paired Maisons, and custom Virtual Fitting Room uniform.
          </p>
        </div>

        {/* Quiz Flow vs. Dossier Result */}
        {isTakingQuiz || !resultArchetype ? (
          <div className="bg-white border border-[#E2DDD8] p-6 sm:p-10 lg:p-12">
            {/* Progress Row */}
            <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#E2DDD8]">
              <div className="flex items-center gap-3 text-xs text-[#5C5752]">
                <span className="text-[#6B0F1A] font-medium tabular-nums">
                  {String(currentStep + 1).padStart(2, '0')} /{' '}
                  {String(STYLE_DNA_QUESTIONS.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentQuestion.kicker}</span>
              </div>

              {savedArchetypeId && (
                <button
                  type="button"
                  onClick={() => setIsTakingQuiz(false)}
                  className="text-xs text-[#5C5752] hover:text-[#111111] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  View Saved Result
                </button>
              )}
            </div>

            {/* Thin Progress Rule */}
            <div className="w-full h-[2px] bg-[#E2DDD8] -mt-[1px] mb-8">
              <div
                className="h-full bg-[#6B0F1A] transition-all duration-300"
                style={{
                  width: `${((currentStep + 1) / STYLE_DNA_QUESTIONS.length) * 100}%`,
                }}
              />
            </div>

            {/* Question Heading */}
            <h3 className="font-serif text-2xl sm:text-3xl text-[#111111] max-w-3xl leading-snug">
              {currentQuestion.question}
            </h3>

            {/* 4 Editorial Option Cards */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion.options.map((option, idx) => {
                const isChosen = selectedAnswer === option.archetype;
                const letter = ['A', 'B', 'C', 'D'][idx];
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSelectOption(option.archetype)}
                    className={`group text-left p-6 border transition-colors cursor-pointer flex flex-col justify-between ${
                      isChosen
                        ? 'border-[#6B0F1A] bg-[#FAF9F6]'
                        : 'border-[#E2DDD8] bg-white hover:border-[#6B0F1A] hover:bg-[#FAF9F6]/60'
                    }`}
                  >
                    <div>
                      <span className="text-xs font-medium text-[#6B0F1A] tabular-nums">
                        Option {letter}
                      </span>
                      <p className="mt-2 font-serif text-lg sm:text-xl text-[#111111] group-hover:text-[#6B0F1A] transition-colors">
                        {option.label}
                      </p>
                      <p className="mt-2 text-sm text-[#5C5752] leading-relaxed">{option.detail}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Navigation Footer */}
            <div className="mt-8 pt-6 border-t border-[#E2DDD8] flex items-center justify-between">
              <button
                type="button"
                disabled={currentStep === 0}
                onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
                className={`inline-flex items-center gap-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  currentStep === 0
                    ? 'text-[#C9C1B4] cursor-not-allowed'
                    : 'text-[#111111] hover:text-[#6B0F1A] cursor-pointer'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                Previous Question
              </button>

              <span className="text-xs text-[#5C5752]">Select an option to advance</span>
            </div>
          </div>
        ) : (
          /* STYLE DNA EDITORIAL DOSSIER RESULT */
          <div className="bg-white border border-[#E2DDD8] p-6 sm:p-10 lg:p-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E2DDD8]">
              <div className="flex items-center gap-3 text-xs tracking-[0.14em] text-[#6B0F1A]">
                <span>STYLE DNA DOSSIER</span>
                <span aria-hidden="true">·</span>
                <span>{resultArchetype.code}</span>
              </div>
              <button
                type="button"
                onClick={handleRetake}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5752] hover:text-[#111111] transition-colors self-start md:self-auto cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Retake Quiz
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Narrative Column */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#111111]">
                    {resultArchetype.title}
                  </h3>
                  <p className="mt-2 font-serif italic text-lg text-[#5C5752]">
                    {resultArchetype.subtitle}
                  </p>
                </div>

                <p className="editorial-drop-cap text-[15px] leading-relaxed text-[#2C2A28]">
                  {resultArchetype.description}
                </p>

                <div className="border-t border-b border-[#E2DDD8] py-5">
                  <p className="text-xs tracking-wider text-[#6B0F1A] mb-1.5">
                    SIGNATURE PROPORTION FORMULA
                  </p>
                  <p className="font-serif text-xl text-[#111111]">
                    {resultArchetype.proportionFormula}
                  </p>
                </div>

                {/* Color Palette Swatches */}
                <div>
                  <p className="text-xs tracking-wider text-[#5C5752] mb-3">
                    CURATED CHROMATIC PALETTE
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {resultArchetype.palette.map((swatch) => (
                      <div key={swatch.name} className="border border-[#E2DDD8] p-3 bg-[#FAF9F6]">
                        <div
                          className="h-10 w-full border border-[#E2DDD8]/70"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <p className="mt-2 text-xs font-medium text-[#111111]">{swatch.name}</p>
                        <p className="text-[11px] text-[#5C5752] tabular-nums">{swatch.hex}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Recommended Maisons & Starter Capsule */}
              <div className="lg:col-span-5 flex flex-col justify-between bg-[#FAF9F6] border border-[#E2DDD8] p-6 sm:p-8 space-y-8">
                <div>
                  <p className="text-xs tracking-wider text-[#5C5752] mb-3">ALIGNED MAISONS</p>
                  <div className="space-y-3">
                    {resultArchetype.maisonIds.map((mId) => {
                      const maison = MAISON_ARCHIVES.find((m) => m.id === mId);
                      if (!maison) return null;
                      return (
                        <button
                          key={maison.id}
                          type="button"
                          onClick={() => onOpenMaison(maison.id)}
                          className="w-full text-left bg-white border border-[#E2DDD8] hover:border-[#6B0F1A] p-4 transition-colors cursor-pointer flex items-center justify-between gap-4"
                        >
                          <div>
                            <p className="font-serif text-lg text-[#111111]">{maison.name}</p>
                            <p className="text-xs text-[#5C5752] mt-0.5">{maison.iconicPiece}</p>
                          </div>
                          <span className="text-xs font-medium text-[#6B0F1A] whitespace-nowrap shrink-0">
                            Inspect
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#E2DDD8]">
                    <p className="text-xs tracking-wider text-[#5C5752] mb-3">
                      FIVE-PIECE STARTER UNIFORM
                    </p>
                    <ol className="space-y-2.5 text-sm text-[#111111]">
                      {resultArchetype.starterCapsule.map((piece, i) => (
                        <li key={piece} className="flex items-baseline gap-3">
                          <span className="text-xs text-[#6B0F1A] font-medium tabular-nums">
                            0{i + 1}
                          </span>
                          <span>{piece}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onTryPreset(resultArchetype.fittingPresetId)}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#6B0F1A] hover:bg-[#4A0810] text-[#FAF9F6] text-xs font-medium tracking-wider transition-colors cursor-pointer whitespace-nowrap"
                >
                  Load Signature Look in Fitting Room
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
