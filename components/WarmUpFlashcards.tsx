'use client'

import { useState } from 'react'
import { warmUpFlashcards, type FlashcardTopic } from './WarmUpFlashcardData'
import WarmUpBreadcrumbs from './WarmUpBreadcrumbs'

export default function WarmUpFlashcards({
  topic,
  breadcrumbs = [],
  onBackToWarmUps,
  onBack,
  backLabel = 'All warm-ups',
}: {
  topic: FlashcardTopic
  breadcrumbs?: string[]
  onBackToWarmUps: () => void
  onBack: () => void
  backLabel?: string
}) {
  const { title, sets } = warmUpFlashcards[topic]
  const [currentSetIndex, setCurrentSetIndex] = useState(0)
  const [currentCard, setCurrentCard] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const cards = sets[currentSetIndex]

  function goToCard(index: number) {
    setCurrentCard(index)
    setShowAnswer(false)
  }

  function goToSet(index: number) {
    setCurrentSetIndex(index)
    setCurrentCard(0)
    setShowAnswer(false)
  }

  return (
    <div>
      <WarmUpBreadcrumbs
        items={[...breadcrumbs, title, `Set #${currentSetIndex + 1}`]}
        onBackToWarmUps={onBackToWarmUps}
      />
      <button
        type="button"
        onClick={onBack}
        className="text-primary-600 hover:text-primary-700 focus-visible:ring-primary-500 dark:text-primary-400 font-medium focus-visible:ring-2 focus-visible:outline-none"
      >
        &larr; {backLabel}
      </button>
      <div className="mt-5">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          {title}
        </h2>
      </div>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Flashcard sets">
        {sets.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => goToSet(index)}
            aria-pressed={currentSetIndex === index}
            className={`focus-visible:ring-primary-500 rounded-md border px-4 py-2 font-medium focus-visible:ring-2 focus-visible:outline-none ${
              currentSetIndex === index
                ? 'border-primary-500 bg-primary-500 text-white'
                : 'border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800'
            }`}
          >
            Set #{index + 1}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setShowAnswer((visible) => !visible)}
        aria-label={`Set #${currentSetIndex + 1}, card #${currentCard + 1}. ${showAnswer ? 'Answer' : 'Question'}: ${showAnswer ? cards[currentCard].answer : cards[currentCard].question}. Click to show the ${showAnswer ? 'question' : 'answer'}.`}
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
          Set #{currentSetIndex + 1} | Card #{currentCard + 1} of {cards.length}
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
      <div
        className="mt-4 grid grid-cols-5 justify-center gap-2 sm:grid-cols-10"
        role="group"
        aria-label="Choose a flashcard"
      >
        {cards.map((card, index) => (
          <button
            key={card.question}
            type="button"
            onClick={() => goToCard(index)}
            aria-label={`Go to card #${index + 1}`}
            aria-current={currentCard === index ? 'step' : undefined}
            className={`focus-visible:ring-primary-500 rounded-md border px-3 py-2 text-sm font-medium focus-visible:ring-2 focus-visible:outline-none ${
              currentCard === index
                ? 'border-primary-500 bg-primary-500 text-white'
                : 'border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800'
            }`}
          >
            #{index + 1}
          </button>
        ))}
      </div>
    </div>
  )
}
