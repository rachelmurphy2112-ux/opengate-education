'use client';

import { useState } from 'react';
import { QuizQuestion } from '@/lib/types';

interface QuizProps {
  questions: QuizQuestion[];
  onComplete?: (score: number) => void;
}

type AnswerState = 'unanswered' | 'correct' | 'wrong';

export default function Quiz({ questions, onComplete }: QuizProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [states, setStates] = useState<Record<string, AnswerState>>({});
  const [currentQ, setCurrentQ] = useState(0);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);

  const q = questions[currentQ];
  const answered = !!answers[q?.id];

  function selectAnswer(questionId: string, optionId: string, correctId: string) {
    if (answers[questionId]) return;
    const correct = optionId === correctId;
    setAnswers(prev => ({ ...prev, [questionId]: optionId }));
    setStates(prev => ({ ...prev, [questionId]: correct ? 'correct' : 'wrong' }));
  }

  function next() {
    if (currentQ < questions.length - 1) {
      setCurrentQ(i => i + 1);
    } else {
      const finalScore = Math.round(
        (Object.values(states).filter(s => s === 'correct').length / questions.length) * 100
      );
      setScore(finalScore);
      setFinished(true);
      onComplete?.(finalScore);
    }
  }

  function restart() {
    setAnswers({});
    setStates({});
    setCurrentQ(0);
    setFinished(false);
    setScore(0);
  }

  if (finished) {
    const passed = score >= 70;
    const correctCount = Object.values(states).filter(s => s === 'correct').length;

    return (
      <div className="flex flex-col items-center gap-6 py-10 text-center">
        <div className="text-7xl">{score === 100 ? '🏆' : passed ? '🎉' : '📚'}</div>
        <div>
          <h3 className="text-2xl font-bold text-[#F0F4FF]">
            {correctCount}/{questions.length} Correct
          </h3>
          <p className={`text-lg font-semibold mt-1 ${passed ? 'text-[#2ECC71]' : 'text-[#F5A623]'}`}>
            {score}% — {passed ? 'Lesson Complete!' : 'Keep Studying'}
          </p>
        </div>

        {!passed && (
          <p className="text-sm text-[#8A9BB8] max-w-xs">
            You need 70% to complete this lesson. Review the flashcards and try again.
          </p>
        )}

        <div className="flex gap-3">
          <button
            onClick={restart}
            className="px-6 py-2.5 rounded-xl border border-[#243050] text-[#8A9BB8] hover:text-[#F0F4FF] hover:border-[#4A5A78] transition-all text-sm font-medium"
          >
            Retake Quiz
          </button>
          {passed && (
            <button className="px-6 py-2.5 rounded-xl bg-[#F5A623] text-[#0F1729] font-semibold text-sm hover:bg-[#E09610] transition-colors">
              Continue →
            </button>
          )}
        </div>

        {/* Score breakdown */}
        <div className="w-full max-w-md space-y-2 mt-4 text-left">
          {questions.map((question, i) => (
            <div key={question.id} className="flex items-start gap-3 p-3 rounded-xl bg-[#141E35]">
              <span className={`mt-0.5 ${states[question.id] === 'correct' ? 'text-[#2ECC71]' : 'text-[#E74C3C]'}`}>
                {states[question.id] === 'correct' ? '✓' : '✗'}
              </span>
              <p className="text-sm text-[#8A9BB8]">{question.question}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const state = states[q.id] || 'unanswered';

  return (
    <div>
      {/* Progress */}
      <div className="flex items-center justify-between mb-6">
        <span className="text-sm text-[#8A9BB8]">
          Question <span className="font-medium text-[#F0F4FF]">{currentQ + 1}</span> of{' '}
          <span className="font-medium text-[#F0F4FF]">{questions.length}</span>
        </span>
        <div className="flex gap-1.5">
          {questions.map((_, i) => (
            <div
              key={i}
              className={`w-6 h-1.5 rounded-full transition-all ${
                i < currentQ
                  ? states[questions[i].id] === 'correct'
                    ? 'bg-[#2ECC71]'
                    : 'bg-[#E74C3C]'
                  : i === currentQ
                  ? 'bg-[#F5A623]'
                  : 'bg-[#243050]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Question */}
      <div className="rounded-2xl bg-[#141E35] border border-[#243050] p-6 mb-4">
        <p className="text-lg font-semibold text-[#F0F4FF] leading-relaxed">{q.question}</p>
      </div>

      {/* Options */}
      <div className="space-y-3 mb-5">
        {q.options.map(option => {
          const selected = answers[q.id] === option.id;
          const isCorrect = option.id === q.correctId;
          let className = 'w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 flex items-center gap-3 text-sm ';

          if (!answered) {
            className += 'border-[#243050] bg-[#1A2540] text-[#F0F4FF] hover:border-[#4A90D9] hover:bg-[#1F2D4A] cursor-pointer';
          } else if (isCorrect) {
            className += 'border-[#2ECC71] bg-[#2ECC71]/10 text-[#2ECC71] cursor-default';
          } else if (selected) {
            className += 'border-[#E74C3C] bg-[#E74C3C]/10 text-[#E74C3C] cursor-default';
          } else {
            className += 'border-[#243050] bg-[#1A2540] text-[#4A5A78] cursor-default';
          }

          return (
            <button
              key={option.id}
              className={className}
              onClick={() => selectAnswer(q.id, option.id, q.correctId)}
            >
              <span className={`w-7 h-7 rounded-full border flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                answered && isCorrect
                  ? 'border-[#2ECC71] text-[#2ECC71]'
                  : answered && selected
                  ? 'border-[#E74C3C] text-[#E74C3C]'
                  : 'border-current'
              }`}>
                {option.id.toUpperCase()}
              </span>
              {option.text}
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {answered && (
        <div className={`rounded-xl p-4 mb-5 border text-sm leading-relaxed ${
          state === 'correct'
            ? 'bg-[#2ECC71]/10 border-[#2ECC71]/30 text-[#2ECC71]'
            : 'bg-[#E74C3C]/10 border-[#E74C3C]/30 text-[#F0F4FF]'
        }`}>
          <span className="font-semibold">{state === 'correct' ? '✓ Correct! ' : '✗ Incorrect. '}</span>
          {q.explanation}
        </div>
      )}

      <button
        onClick={next}
        disabled={!answered}
        className="w-full py-3 rounded-xl bg-[#F5A623] text-[#0F1729] font-semibold text-sm hover:bg-[#E09610] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
      >
        {currentQ < questions.length - 1 ? 'Next Question →' : 'See Results'}
      </button>
    </div>
  );
}
