'use client'

import { useState } from 'react'
import WarmUpFlashcards from './WarmUpFlashcards'
import WarmUpBreadcrumbs from './WarmUpBreadcrumbs'
import ReferenceSheets from './ReferenceSheets'
import type { FlashcardTopic } from './WarmUpFlashcardData'

type ResourceTab = 'lessons' | 'warm-ups' | 'reference-sheets'

type Resource = {
  title: string
  fileName: string
  downloadName: string
  tags: string[]
}

type WorkKeysSubjectId =
  | 'workkeys-applied-math'
  | 'workkeys-documents'
  | 'workkeys-graphic-literacy'

type WorkKeysOption = {
  title: string
  description: string
  topic?: FlashcardTopic
  sourceUrl?: string
}

type WorkKeysSubject = {
  id: WorkKeysSubjectId
  title: string
  description: string
  options: WorkKeysOption[]
}

const workKeysSubjects: WorkKeysSubject[] = [
  {
    id: 'workkeys-applied-math',
    title: 'WorkKeys Applied Math',
    description:
      'Practice workplace calculations, from basic number skills through multi-step problems.',
    options: [
      {
        title: 'Applied Math Level 3 Practice',
        description: 'Basic arithmetic, fractions and decimals, money, prices, and change.',
        topic: 'workkeys-level-3',
        sourceUrl: 'https://workkeyspracticetest.com/quizzes/applied-math-level-3/',
      },
      {
        title: 'Applied Math Level 4 Practice',
        description:
          'Averages, ratios, proportions, fraction and decimal operations, and mixed numbers.',
        topic: 'workkeys-level-4',
        sourceUrl: 'https://workkeyspracticetest.com/quizzes/applied-math-level-4/',
      },
      {
        title: 'Applied Math Level 5 Practice',
        description: 'Best value, unit conversions, mixed units, and multi-step calculations.',
        topic: 'workkeys-level-5',
        sourceUrl: 'https://workkeyspracticetest.com/quizzes/applied-math-level-5/',
      },
      {
        title: 'Applied Math Level 6 Practice',
        description: 'Unit conversions, rates, and multi-step area problems.',
        topic: 'workkeys-level-6',
        sourceUrl: 'https://workkeyspracticetest.com/quizzes/applied-math-level-6/',
      },
      {
        title: 'Applied Math Level 7 Practice',
        description: 'Volume, ratios, and fractional proportions with multiple steps.',
        topic: 'workkeys-level-7',
        sourceUrl: 'https://workkeyspracticetest.com/quizzes/applied-math-level-7/',
      },
      {
        title: 'Applied Math Practice Test Review Flashcards',
        description: 'Four sets of 10 original review cards based on the provided practice test.',
        topic: 'workkeys-test',
      },
    ],
  },
  {
    id: 'workkeys-documents',
    title: 'Workplace Documents',
    description:
      'Read workplace notices, procedures, policies, and agreements to answer questions.',
    options: [
      {
        title: 'Workplace Documents Level 3 Practice',
        description: 'Find directly stated information in short workplace documents.',
        sourceUrl: 'https://workkeyspracticetest.com/quizzes/workplace-documents-level-3/',
      },
      {
        title: 'Workplace Documents Level 4 Practice',
        description:
          'Follow ordered steps, respond to conditions, and infer word meanings from context.',
        sourceUrl: 'https://workkeyspracticetest.com/quizzes/workplace-documents-level-4/',
      },
      {
        title: 'Workplace Documents Level 5 Practice',
        description:
          'Use details from longer passages and apply information to similar situations.',
        sourceUrl: 'https://workkeyspracticetest.com/quizzes/workplace-documents-level-5/',
      },
      {
        title: 'Workplace Documents Level 6 Practice',
        description: 'Interpret complex policies and infer implied requirements.',
        sourceUrl: 'https://workkeyspracticetest.com/quizzes/workplace-documents-level-6/',
      },
      {
        title: 'Workplace Documents Level 7 Practice',
        description: 'Apply principles inferred from complex documents to new situations.',
        sourceUrl: 'https://workkeyspracticetest.com/quizzes/workplace-documents-level-7/',
      },
    ],
  },
  {
    id: 'workkeys-graphic-literacy',
    title: 'Graphic Literacy',
    description: 'Interpret charts, diagrams, tables, schedules, and other workplace graphics.',
    options: [
      {
        title: 'Graphic Literacy Level 3 Practice',
        description: 'Read basic values from tables, diagrams, flowcharts, and graphs.',
        sourceUrl: 'https://workkeyspracticetest.com/quizzes/graphic-literacy-level-3/',
      },
      {
        title: 'Graphic Literacy Level 4 Practice',
        description: 'Compare data, follow multi-step graphics, and identify trends.',
        sourceUrl: 'https://workkeyspracticetest.com/quizzes/graphic-literacy-level-4/',
      },
      {
        title: 'Graphic Literacy Level 5 Practice',
        description: 'Interpret dense graphics with multiple variables and less familiar formats.',
        sourceUrl: 'https://workkeyspracticetest.com/quizzes/graphic-literacy-level-5/',
      },
      {
        title: 'Graphic Literacy Level 6 Practice',
        description: 'Combine information across detailed charts, tables, and diagrams.',
        sourceUrl: 'https://workkeyspracticetest.com/quizzes/graphic-literacy-level-6/',
      },
      {
        title: 'Graphic Literacy Level 7 Practice',
        description: 'Analyze complex graphics, infer trends, and justify decisions.',
        sourceUrl: 'https://workkeyspracticetest.com/quizzes/graphic-literacy-level-7/',
      },
    ],
  },
]

type SelectedFlashcardTopic = FlashcardTopic | WorkKeysSubjectId | 'workkeys' | null

function getWorkKeysSubject(topic: FlashcardTopic): WorkKeysSubjectId | null {
  if (topic.startsWith('workkeys-documents-')) return 'workkeys-documents'
  if (topic.startsWith('workkeys-graphic-literacy-')) return 'workkeys-graphic-literacy'
  if (topic.startsWith('workkeys-')) return 'workkeys-applied-math'
  return null
}

function isFlashcardTopic(topic: SelectedFlashcardTopic): topic is FlashcardTopic {
  return topic !== null && topic !== 'workkeys' && !workKeysSubjects.some(({ id }) => id === topic)
}

const lessons: Resource[] = [
  {
    title: 'Fraction Operations Lesson: Addition, Multiplication, and Division',
    fileName: 'fraction-skills.pdf',
    downloadName: 'fraction-skills-lesson.pdf',
    tags: ['Fractions', 'Multiplication & Division'],
  },
]

const printableWarmUps: Resource[] = [
  {
    title: 'Fractions, Decimals & Percents Warm-Up #1: Decimal Place Value and Percent Review',
    fileName: 'tst-place-values.pdf',
    downloadName: 'fractions-decimals-percents-warm-up-1-place-values.pdf',
    tags: ['Fractions/Decimals/Percents'],
  },
  {
    title: 'Fractions, Decimals & Percents Warm-Up #2',
    fileName: 'tst-math-warm-up-2.pdf',
    downloadName: 'fractions-decimals-percents-warm-up-2.pdf',
    tags: ['Fractions/Decimals/Percents'],
  },
  {
    title: 'Fractions, Decimals & Percents Warm-Up #3',
    fileName: 'tst-math-warm-up-3.pdf',
    downloadName: 'fractions-decimals-percents-warm-up-3.pdf',
    tags: ['Fractions/Decimals/Percents'],
  },
]

function WorkKeysSubjectPicker({
  onBack,
  onBackToWarmUps,
  onSelectSubject,
}: {
  onBack: () => void
  onBackToWarmUps: () => void
  onSelectSubject: (subject: WorkKeysSubjectId) => void
}) {
  return (
    <div>
      <WarmUpBreadcrumbs items={['WorkKeys Practice']} onBackToWarmUps={onBackToWarmUps} />
      <button
        type="button"
        onClick={onBack}
        className="text-primary-600 hover:text-primary-700 focus-visible:ring-primary-500 dark:text-primary-400 font-medium focus-visible:ring-2 focus-visible:outline-none"
      >
        &larr; All warm-ups
      </button>
      <div className="mt-5">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          WorkKeys Skill Practice
        </h2>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {workKeysSubjects.map(({ id, title, description }) => (
          <button
            key={id}
            type="button"
            onClick={() => onSelectSubject(id)}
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

function WorkKeysLevelPicker({
  subject,
  onBack,
  onBackToWarmUps,
  onSelectTopic,
}: {
  subject: WorkKeysSubject
  onBack: () => void
  onBackToWarmUps: () => void
  onSelectTopic: (topic: FlashcardTopic) => void
}) {
  return (
    <div>
      <WarmUpBreadcrumbs
        items={['WorkKeys Practice', subject.title]}
        onBackToWarmUps={onBackToWarmUps}
      />
      <button
        type="button"
        onClick={onBack}
        className="text-primary-600 hover:text-primary-700 focus-visible:ring-primary-500 dark:text-primary-400 font-medium focus-visible:ring-2 focus-visible:outline-none"
      >
        &larr; All WorkKeys sections
      </button>
      <div className="mt-5">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          {subject.title}
        </h2>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {subject.options.map(({ title, description, topic, sourceUrl }) => (
          <div
            key={topic ?? sourceUrl}
            className="rounded-lg border border-gray-200 p-5 dark:border-gray-700"
          >
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{description}</p>
            <div className="mt-4 flex flex-wrap gap-4">
              {topic && (
                <button
                  type="button"
                  onClick={() => onSelectTopic(topic)}
                  className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium"
                >
                  Practice flashcards
                </button>
              )}
              {sourceUrl && (
                <a
                  href={sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium"
                >
                  Quiz
                </a>
              )}
            </div>
          </div>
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
  const [selectedFlashcardTopic, setSelectedFlashcardTopic] = useState<SelectedFlashcardTopic>(null)
  const selectedWorkKeysSubject =
    typeof selectedFlashcardTopic === 'string'
      ? workKeysSubjects.find(({ id }) => id === selectedFlashcardTopic)
      : undefined
  const selectedFlashcardWorkKeysSubject = isFlashcardTopic(selectedFlashcardTopic)
    ? workKeysSubjects.find(({ id }) => id === getWorkKeysSubject(selectedFlashcardTopic))
    : undefined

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
        <button
          id="nccc-reference-sheets-tab"
          type="button"
          role="tab"
          aria-selected={activeTab === 'reference-sheets'}
          aria-controls="nccc-reference-sheets-panel"
          onClick={() => setActiveTab('reference-sheets')}
          className={`focus-visible:ring-primary-500 rounded-t-md px-4 py-2 font-medium focus-visible:ring-2 focus-visible:outline-none ${
            activeTab === 'reference-sheets'
              ? 'border-primary-500 text-primary-600 dark:text-primary-400 border-b-2'
              : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100'
          }`}
        >
          Reference Sheets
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
          <WorkKeysSubjectPicker
            onBack={() => setSelectedFlashcardTopic(null)}
            onBackToWarmUps={() => setSelectedFlashcardTopic(null)}
            onSelectSubject={setSelectedFlashcardTopic}
          />
        ) : selectedWorkKeysSubject ? (
          <WorkKeysLevelPicker
            subject={selectedWorkKeysSubject}
            onBack={() => setSelectedFlashcardTopic('workkeys')}
            onBackToWarmUps={() => setSelectedFlashcardTopic(null)}
            onSelectTopic={setSelectedFlashcardTopic}
          />
        ) : isFlashcardTopic(selectedFlashcardTopic) ? (
          <WarmUpFlashcards
            topic={selectedFlashcardTopic}
            breadcrumbs={
              selectedFlashcardWorkKeysSubject
                ? ['WorkKeys Practice', selectedFlashcardWorkKeysSubject.title]
                : []
            }
            onBackToWarmUps={() => setSelectedFlashcardTopic(null)}
            onBack={() => {
              const parent = getWorkKeysSubject(selectedFlashcardTopic)
              setSelectedFlashcardTopic(parent ?? null)
            }}
            backLabel={getWorkKeysSubject(selectedFlashcardTopic) ? 'All levels' : 'All warm-ups'}
          />
        ) : (
          <>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
              Warm-Up Flashcards
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setSelectedFlashcardTopic('fractions')}
                className="hover:border-primary-500 focus-visible:ring-primary-500 rounded-lg border border-gray-200 p-5 text-left font-semibold text-gray-900 transition-colors hover:bg-gray-50 focus-visible:ring-2 focus-visible:outline-none dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-900"
              >
                Fractions, Decimals & Percents Warm-Up Practice
              </button>
              <button
                type="button"
                onClick={() => setSelectedFlashcardTopic('multiplication')}
                className="hover:border-primary-500 focus-visible:ring-primary-500 rounded-lg border border-gray-200 p-5 text-left font-semibold text-gray-900 transition-colors hover:bg-gray-50 focus-visible:ring-2 focus-visible:outline-none dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-900"
              >
                Multiplication & Long Division Warm-Up Practice
              </button>
              <button
                type="button"
                onClick={() => setSelectedFlashcardTopic('workkeys')}
                className="hover:border-primary-500 focus-visible:ring-primary-500 rounded-lg border border-gray-200 p-5 text-left font-semibold text-gray-900 transition-colors hover:bg-gray-50 focus-visible:ring-2 focus-visible:outline-none dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-900"
              >
                WorkKeys Practice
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
      <section
        id="nccc-reference-sheets-panel"
        role="tabpanel"
        aria-labelledby="nccc-reference-sheets-tab"
        tabIndex={0}
        hidden={activeTab !== 'reference-sheets'}
        className="py-8"
      >
        <ReferenceSheets />
      </section>
    </div>
  )
}
