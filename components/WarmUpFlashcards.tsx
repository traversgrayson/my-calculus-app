'use client'

import { useState } from 'react'

export type FlashcardTopic = 'fractions' | 'multiplication'

type Flashcard = {
  question: string
  answer: string
}

const flashcards: Record<FlashcardTopic, { title: string; cards: Flashcard[] }> = {
  fractions: {
    title: 'Fractions, Decimals, Percents',
    cards: [
      { question: 'Write 3/4 as a decimal and a percent.', answer: '0.75 and 75%' },
      {
        question: 'Write 0.6 as a fraction in simplest form and as a percent.',
        answer: '3/5 and 60%',
      },
      {
        question: 'Write 25% as a fraction in simplest form and as a decimal.',
        answer: '1/4 and 0.25',
      },
      { question: 'Write 7/10 as a decimal and a percent.', answer: '0.7 and 70%' },
      {
        question: 'Write 0.125 as a fraction in simplest form and as a percent.',
        answer: '1/8 and 12.5%',
      },
      {
        question: 'Write 45% as a decimal and a fraction in simplest form.',
        answer: '0.45 and 9/20',
      },
      { question: 'What percent is 2/5?', answer: '40%' },
      {
        question: 'Write 0.08 as a fraction in simplest form and as a percent.',
        answer: '2/25 and 8%',
      },
    ],
  },
  multiplication: {
    title: 'Multiplication and Long Division',
    cards: [
      { question: '24 × 13 = ?', answer: '312' },
      { question: '36 × 7 = ?', answer: '252' },
      { question: '408 ÷ 6 = ?', answer: '68' },
      { question: '936 ÷ 9 = ?', answer: '104' },
      { question: '125 × 24 = ?', answer: '3,000' },
      { question: '847 ÷ 7 = ?', answer: '121' },
      { question: '48 × 25 = ?', answer: '1,200' },
      { question: '1,008 ÷ 12 = ?', answer: '84' },
    ],
  },
}

export default function WarmUpFlashcards({
  topic,
  onBack,
}: {
  topic: FlashcardTopic
  onBack: () => void
}) {
  const { title, cards } = flashcards[topic]
  const [currentCard, setCurrentCard] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)

  function goToCard(index: number) {
    setCurrentCard(index)
    setShowAnswer(false)
  }

  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="text-primary-600 hover:text-primary-700 focus-visible:ring-primary-500 dark:text-primary-400 font-medium focus-visible:ring-2 focus-visible:outline-none"
      >
        &larr; All warm-ups
      </button>
      <div className="mt-5">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          {title}
        </h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Think through the question, then reveal the answer.
        </p>
      </div>

      <button
        type="button"
        onClick={() => setShowAnswer((visible) => !visible)}
        aria-label={`Card ${currentCard + 1} of ${cards.length}. ${showAnswer ? 'Answer' : 'Question'}: ${showAnswer ? cards[currentCard].answer : cards[currentCard].question}. Click to show the ${showAnswer ? 'question' : 'answer'}.`}
        className="border-primary-500 focus-visible:ring-primary-500 mt-6 flex min-h-56 w-full items-center justify-center rounded-xl border-2 bg-white p-8 text-center text-xl font-semibold text-gray-900 shadow-sm transition-colors hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none sm:min-h-64 sm:text-2xl dark:bg-gray-900 dark:text-gray-100 dark:hover:bg-gray-800"
      >
        <span aria-live="polite">
          {showAnswer ? cards[currentCard].answer : cards[currentCard].question}
        </span>
      </button>
      <p className="mt-3 text-center text-sm text-gray-500 dark:text-gray-400">
        Click the card to {showAnswer ? 'see the question' : 'reveal the answer'}.
      </p>

      <div className="mt-5 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => goToCard(currentCard - 1)}
          disabled={currentCard === 0}
          className="focus-visible:ring-primary-500 rounded-md border border-gray-300 px-4 py-2 font-medium text-gray-700 hover:bg-gray-50 focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
        >
          Previous
        </button>
        <p aria-live="polite" className="text-sm text-gray-600 dark:text-gray-400">
          Card {currentCard + 1} of {cards.length}
        </p>
        <button
          type="button"
          onClick={() => goToCard(currentCard + 1)}
          disabled={currentCard === cards.length - 1}
          className="focus-visible:ring-primary-500 rounded-md border border-gray-300 px-4 py-2 font-medium text-gray-700 hover:bg-gray-50 focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
        >
          Next
        </button>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2" aria-label="Choose a flashcard">
        {cards.map((card, index) => (
          <button
            key={card.question}
            type="button"
            onClick={() => goToCard(index)}
            aria-label={`Go to card ${index + 1}`}
            aria-current={currentCard === index ? 'step' : undefined}
            className={`focus-visible:ring-primary-500 h-3 w-3 rounded-full focus-visible:ring-2 focus-visible:outline-none ${
              currentCard === index
                ? 'bg-primary-500'
                : 'bg-gray-300 hover:bg-gray-400 dark:bg-gray-600 dark:hover:bg-gray-500'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
