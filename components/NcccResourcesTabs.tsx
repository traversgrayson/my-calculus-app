'use client'

import { useState } from 'react'

type ResourceTab = 'lessons' | 'warm-ups'

const printableWarmUps = [
  { title: 'TST Place Values', fileName: 'tst-place-values.pdf' },
  { title: 'TST Math Warm-Up #3', fileName: 'tst-math-warm-up-3.pdf' },
  { title: 'TST Math Warm-Up #2', fileName: 'tst-math-warm-up-2.pdf' },
  { title: 'Fraction Skills', fileName: 'fraction-skills.pdf' },
]

export default function NcccResourcesTabs({ basePath }: { basePath: string }) {
  const [activeTab, setActiveTab] = useState<ResourceTab>('lessons')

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
          className={`rounded-t-md px-4 py-2 font-medium focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:outline-none ${
            activeTab === 'lessons'
              ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400'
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
          className={`rounded-t-md px-4 py-2 font-medium focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:outline-none ${
            activeTab === 'warm-ups'
              ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400'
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
          Lesson resources will be added here as they become available.
        </p>
      </section>
      <section
        id="nccc-warm-ups-panel"
        role="tabpanel"
        aria-labelledby="nccc-warm-ups-tab"
        tabIndex={0}
        hidden={activeTab !== 'warm-ups'}
        className="py-8"
      >
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          Printable Warm-Ups
        </h2>
        <ul className="mt-4 divide-y divide-gray-200 dark:divide-gray-700">
          {printableWarmUps.map((resource) => {
            const href = `${basePath}/static/resources/${resource.fileName}`

            return (
              <li
                key={resource.fileName}
                className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {resource.title}
                </h3>
                <div className="flex gap-4">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                  >
                    Open
                  </a>
                  <a
                    href={href}
                    download
                    className="font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                  >
                    Download
                  </a>
                </div>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
