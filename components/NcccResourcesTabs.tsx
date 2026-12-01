'use client'

import { useState } from 'react'
import WarmUpFlashcards from './WarmUpFlashcards'
import type { FlashcardTopic } from './WarmUpFlashcardData'

type ResourceTab = 'lessons' | 'warm-ups'

type Resource = {
  title: string
  fileName: string
  downloadName: string
  tags: string[]
}

type WorkKeysOption = {
  title: string
  description: string
  topic: FlashcardTopic
}

const workKeysOptions: WorkKeysOption[] = [
  {
    title: 'Level 3',
    description: 'Basic arithmetic, fractions and decimals, money, prices, and change.',
    topic: 'workkeys-level-3',
  },
  {
    title: 'Level 4',
    description:
      'Averages, ratios, proportions, fraction and decimal operations, and mixed numbers.',
    topic: 'workkeys-level-4',
  },
  {
    title: 'Level 5',
    description: 'Best value, unit conversions, mixed units, and multi-step calculations.',
    topic: 'workkeys-level-5',
  },
  {
    title: 'Level 6',
    description: 'Unit conversions, rates, and multi-step area problems.',
    topic: 'workkeys-level-6',
  },
  {
    title: 'Level 7',
    description: 'Volume, ratios, and fractional proportions with multiple steps.',
    topic: 'workkeys-level-7',
  },
  {
    title: 'Supplied Practice Test Review',
    description: 'Four sets of 10 original review cards based on the provided practice test.',
    topic: 'workkeys-test',
  },
]

const lessons: Resource[] = [
  {
    title: 'Fraction Skills Lesson',
    fileName: 'fraction-skills.pdf',
    downloadName: 'fraction-skills-lesson.pdf',
    tags: ['Fractions', 'Multiplication & Division'],
  },
]

const printableWarmUps: Resource[] = [
  {
    title: 'Fractions/Decimals/Percents Warm-Up #1: Place Values',
    fileName: 'tst-place-values.pdf',
    downloadName: 'fractions-decimals-percents-warm-up-1-place-values.pdf',
    tags: ['Fractions/Decimals/Percents'],
  },
  {
    title: 'Fractions/Decimals/Percents Warm-Up #2',
    fileName: 'tst-math-warm-up-2.pdf',
    downloadName: 'fractions-decimals-percents-warm-up-2.pdf',
    tags: ['Fractions/Decimals/Percents'],
  },
  {
    title: 'Fractions/Decimals/Percents Warm-Up #3',
    fileName: 'tst-math-warm-up-3.pdf',
    downloadName: 'fractions-decimals-percents-warm-up-3.pdf',
    tags: ['Fractions/Decimals/Percents'],
  },
]

function WorkKeysLevelPicker({
  onBack,
  onSelectTopic,
}: {
  onBack: () => void
  onSelectTopic: (topic: FlashcardTopic) => void
}) {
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
          WorkKeys Math
        </h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Choose a level to practice or review problems based on your supplied practice test.
        </p>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {workKeysOptions.map(({ title, description, topic }) => (
          <button
            key={topic}
            type="button"
            onClick={() => onSelectTopic(topic)}
            className="hover:border-primary-500 focus-visible:ring-primary-500 rounded-lg border border-gray-200 p-5 text-left transition-colors hover:bg-gray-50 focus-visible:ring-2 focus-visible:outline-none dark:border-gray-700 dark:hover:bg-gray-900"
          >
            <span className="block font-semibold text-gray-900 dark:text-gray-100">{title}</span>
            <span className="mt-2 block text-sm font-normal text-gray-600 dark:text-gray-400">
              {description}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

function ResourceList({ resources, basePath }: { resources: Resource[]; basePath: string }) {
  return (
    <ul className="divide-y divide-gray-200 dark:divide-gray-700">
      {resources.map((resource) => {
        const href = `${basePath}/static/resources/${resource.fileName}`

        return (
          <li
            key={resource.fileName}
            className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {resource.title}
            </h3>
            <ul aria-label={`${resource.title} subjects`} className="flex flex-wrap gap-2">
              {resource.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <div className="flex gap-4">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium"
              >
                Open
              </a>
              <a
                href={href}
                download={resource.downloadName}
                className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium"
              >
                Download
              </a>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export default function NcccResourcesTabs({ basePath }: { basePath: string }) {
  const [activeTab, setActiveTab] = useState<ResourceTab>('lessons')
  const [selectedFlashcardTopic, setSelectedFlashcardTopic] = useState<
    FlashcardTopic | 'workkeys' | null
  >(null)

  return (
    <div className="pt-6">
      <div
        role="tablist"
        aria-label="NCCC resource categories"
        className="flex gap-2 border-b border-gray-200 dark:border-gray-700"
      >
        <button
          id="nccc-lessons-tab"
          type="button"
          role="tab"
          aria-selected={activeTab === 'lessons'}
          aria-controls="nccc-lessons-panel"
          onClick={() => setActiveTab('lessons')}
          className={`focus-visible:ring-primary-500 rounded-t-md px-4 py-2 font-medium focus-visible:ring-2 focus-visible:outline-none ${
            activeTab === 'lessons'
              ? 'border-primary-500 text-primary-600 dark:text-primary-400 border-b-2'
              : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100'
          }`}
        >
          Lessons
        </button>
        <button
          id="nccc-warm-ups-tab"
          type="button"
          role="tab"
          aria-selected={activeTab === 'warm-ups'}
          aria-controls="nccc-warm-ups-panel"
          onClick={() => setActiveTab('warm-ups')}
          className={`focus-visible:ring-primary-500 rounded-t-md px-4 py-2 font-medium focus-visible:ring-2 focus-visible:outline-none ${
            activeTab === 'warm-ups'
              ? 'border-primary-500 text-primary-600 dark:text-primary-400 border-b-2'
              : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100'
          }`}
        >
          Warm-Ups
        </button>
      </div>

      <section
        id="nccc-lessons-panel"
        role="tabpanel"
        aria-labelledby="nccc-lessons-tab"
        tabIndex={0}
        hidden={activeTab !== 'lessons'}
        className="py-8"
      >
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          Lessons
        </h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Explore lessons and printable materials for building math skills.
        </p>
        <div className="mt-4">
          <ResourceList resources={lessons} basePath={basePath} />
        </div>
      </section>
      <section
        id="nccc-warm-ups-panel"
        role="tabpanel"
        aria-labelledby="nccc-warm-ups-tab"
        tabIndex={0}
        hidden={activeTab !== 'warm-ups'}
        className="py-8"
      >
        {selectedFlashcardTopic === 'workkeys' ? (
          <WorkKeysLevelPicker
            onBack={() => setSelectedFlashcardTopic(null)}
            onSelectTopic={setSelectedFlashcardTopic}
          />
        ) : selectedFlashcardTopic ? (
          <WarmUpFlashcards
            topic={selectedFlashcardTopic}
            onBack={() =>
              setSelectedFlashcardTopic(
                selectedFlashcardTopic.startsWith('workkeys-') ? 'workkeys' : null
              )
            }
            backLabel={
              selectedFlashcardTopic.startsWith('workkeys-')
                ? 'All WorkKeys options'
                : 'All warm-ups'
            }
          />
        ) : (
          <>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
              Warm-Up Flashcards
            </h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Choose a topic to practice, or browse the printable warm-ups below.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setSelectedFlashcardTopic('fractions')}
                className="hover:border-primary-500 focus-visible:ring-primary-500 rounded-lg border border-gray-200 p-5 text-left font-semibold text-gray-900 transition-colors hover:bg-gray-50 focus-visible:ring-2 focus-visible:outline-none dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-900"
              >
                Fractions, Decimals, Percents
              </button>
              <button
                type="button"
                onClick={() => setSelectedFlashcardTopic('multiplication')}
                className="hover:border-primary-500 focus-visible:ring-primary-500 rounded-lg border border-gray-200 p-5 text-left font-semibold text-gray-900 transition-colors hover:bg-gray-50 focus-visible:ring-2 focus-visible:outline-none dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-900"
              >
                Multiplication and Long Division
              </button>
              <button
                type="button"
                onClick={() => setSelectedFlashcardTopic('workkeys')}
                className="hover:border-primary-500 focus-visible:ring-primary-500 rounded-lg border border-gray-200 p-5 text-left font-semibold text-gray-900 transition-colors hover:bg-gray-50 focus-visible:ring-2 focus-visible:outline-none dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-900"
              >
                WorkKeys Math
              </button>
            </div>
            <div className="mt-10 border-t border-gray-200 pt-8 dark:border-gray-700">
              <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
                Printable Warm-Ups
              </h2>
              <div className="mt-4">
                <ResourceList resources={printableWarmUps} basePath={basePath} />
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  )
}
