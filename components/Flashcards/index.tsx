'use client';

import { useState } from 'react';
import { Flashcard } from '@/lib/types';

interface FlashcardsProps {
  cards: Flashcard[];
}

export default function Flashcards({ cards }: FlashcardsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [learned, setLearned] = useState<Set<string>>(new Set());
  const [shuffled, setShuffled] = useState(false);
  const [deck, setDeck] = useState(cards);

  const current = deck[currentIndex];
  const remaining = deck.filter(c => !learned.has(c.id));

  function go(dir: 1 | -1) {
    setFlipped(false);
    setTimeout(() => {
      setCurrentIndex(i => Math.max(0, Math.min(deck.length - 1, i + dir)));
    }, 150);
  }

  function markLearned() {
    setLearned(prev => new Set([...prev, current.id]));
    setFlipped(false);
    setTimeout(() => {
      const next = currentIndex < deck.length - 1 ? currentIndex : Math.max(0, currentIndex - 1);
      setCurrentIndex(next);
    }, 150);
  }

  function handleShuffle() {
    const shuffledDeck = [...cards].sort(() => Math.random() - 0.5);
    setDeck(shuffledDeck);
    setCurrentIndex(0);
    setFlipped(false);
    setLearned(new Set());
    setShuffled(true);
  }

  function handleReset() {
    setDeck(cards);
    setCurrentIndex(0);
    setFlipped(false);
    setLearned(new Set());
    setShuffled(false);
  }

  if (remaining.length === 0) {
    return (
      <div className="flex flex-col items-center gap-6 py-16">
        <div className="text-6xl">🎉</div>
        <h3 className="text-xl font-bold text-[#F0F4FF]">All {cards.length} cards mastered!</h3>
        <button onClick={handleReset} className="px-6 py-2.5 rounded-xl bg-[#F5A623] text-[#0F1729] font-semibold text-sm hover:bg-[#E09610] transition-colors">
          Start Over
        </button>
      </div>
    );
  }

  return (
    <div className="select-none">
      {/* Header controls */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-[#8A9BB8]">
          Card <span className="font-medium text-[#F0F4FF]">{currentIndex + 1}</span> of{' '}
          <span className="font-medium text-[#F0F4FF]">{deck.length}</span>
          {learned.size > 0 && (
            <span className="ml-2 text-[#2ECC71]">· {learned.size} learned</span>
          )}
        </span>
        <div className="flex gap-2">
          <button
            onClick={handleShuffle}
            className="text-xs px-3 py-1.5 rounded-lg border border-[#243050] text-[#8A9BB8] hover:text-[#F0F4FF] hover:border-[#4A5A78] transition-all"
          >
            Shuffle
          </button>
          {shuffled && (
            <button
              onClick={handleReset}
              className="text-xs px-3 py-1.5 rounded-lg border border-[#243050] text-[#8A9BB8] hover:text-[#F0F4FF] hover:border-[#4A5A78] transition-all"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Progress dots */}
      <div className="flex gap-1.5 mb-6 flex-wrap">
        {deck.map((card, i) => (
          <div
            key={card.id}
            className={`h-1.5 flex-1 min-w-4 rounded-full transition-all duration-200 ${
              learned.has(card.id)
                ? 'bg-[#2ECC71]'
                : i === currentIndex
                ? 'bg-[#F5A623]'
                : 'bg-[#243050]'
            }`}
          />
        ))}
      </div>

      {/* Card */}
      <div
        className="cursor-pointer"
        style={{ perspective: '1000px' }}
        onClick={() => setFlipped(f => !f)}
      >
        <div
          className="relative rounded-2xl transition-transform duration-500"
          style={{
            transformStyle: 'preserve-3d',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            minHeight: '220px',
          }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 rounded-2xl bg-[#1A2540] border border-[#243050] p-8 flex flex-col items-center justify-center text-center"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="absolute top-4 left-4 text-xs text-[#4A5A78] font-medium uppercase tracking-wider">Question</div>
            <p className="text-xl font-semibold text-[#F0F4FF] leading-relaxed">{current.front}</p>
            <p className="text-xs text-[#4A5A78] mt-6">Click to reveal answer</p>
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 rounded-2xl bg-[#141E35] border border-[#F5A623]/30 p-8 flex flex-col items-center justify-center text-center"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <div className="absolute top-4 left-4 text-xs text-[#F5A623] font-medium uppercase tracking-wider">Answer</div>
            <p className="text-base text-[#F0F4FF] leading-relaxed whitespace-pre-line">{current.back}</p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mt-6 gap-3">
        <button
          onClick={() => go(-1)}
          disabled={currentIndex === 0}
          className="flex-1 py-2.5 rounded-xl border border-[#243050] text-[#8A9BB8] hover:text-[#F0F4FF] hover:border-[#4A5A78] disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm font-medium"
        >
          ← Previous
        </button>

        {flipped && !learned.has(current.id) && (
          <button
            onClick={markLearned}
            className="flex-1 py-2.5 rounded-xl bg-[#2ECC71]/10 border border-[#2ECC71]/40 text-[#2ECC71] hover:bg-[#2ECC71]/20 transition-all text-sm font-medium"
          >
            ✓ Got it
          </button>
        )}

        <button
          onClick={() => go(1)}
          disabled={currentIndex === deck.length - 1}
          className="flex-1 py-2.5 rounded-xl border border-[#243050] text-[#8A9BB8] hover:text-[#F0F4FF] hover:border-[#4A5A78] disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm font-medium"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
