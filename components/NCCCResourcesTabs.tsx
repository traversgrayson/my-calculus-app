'use client'

import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import Link from '@/components/Link'

const tabs = [
  { id: 'lessons', label: 'Lessons' },
  { id: 'warm-ups', label: 'Warm-Ups' },
  { id: 'assignments', label: 'Assignments' },
]

const warmUpOptions = ['Fractions, Decimals, Percents', 'Multiplication & Division', 'Pre-Algebra']

const warmUpPdfs = [
  { title: 'TST Place Values', href: '/static/nccc-resources/tst-place-values.pdf' },
  { title: 'TST Math Warm-Up #3', href: '/static/nccc-resources/tst-math-warm-up-3.pdf' },
]

export default function NCCCResourcesTabs() {
  const [activeTab, setActiveTab] = useState(tabs[0].id)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  useEffect(() => {
    const selectTabFromHash = () => {
      const tabId = window.location.hash.slice(1)
      if (tabs.some((tab) => tab.id === tabId)) {
        setActiveTab(tabId)
      }
    }

    selectTabFromHash()
    window.addEventListener('hashchange', selectTabFromHash)
    return () => window.removeEventListener('hashchange', selectTabFromHash)
  }, [])

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | undefined

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabs.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabs.length) % tabs.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1
    }

    if (nextIndex !== undefined) {
      event.preventDefault()
      setActiveTab(tabs[nextIndex].id)
      tabRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <div className="pt-8">
      <div
        role="tablist"
        aria-label="NCCC resource categories"
        className="flex flex-wrap gap-x-6 border-b border-gray-200 dark:border-gray-700"
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(element) => {
              tabRefs.current[index] = element
            }}
            id={`${tab.id}-tab`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={tab.id}
            tabIndex={activeTab === tab.id ? 0 : -1}
            onClick={() => setActiveTab(tab.id)}
            onKeyDown={(event) => handleTabKeyDown(event, index)}
            className={`border-b-2 px-1 py-3 text-base font-medium ${
              activeTab === tab.id
                ? 'border-primary-500 text-primary-500'
                : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab) => (
        <section
          key={tab.id}
          id={tab.id}
          role="tabpanel"
          aria-labelledby={`${tab.id}-tab`}
          tabIndex={0}
          hidden={activeTab !== tab.id}
          className="py-8"
        >
          {tab.id === 'lessons' && (
            <p className="text-gray-500 dark:text-gray-400">Lesson resources will be added here.</p>
          )}
          {tab.id === 'warm-ups' && (
            <>
              <ul className="grid gap-4 sm:grid-cols-2">
                {warmUpOptions.map((option) => (
                  <li
                    key={option}
                    className="rounded-md border border-gray-200 p-5 dark:border-gray-700"
                  >
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      {option}
                    </h2>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-gray-200 pt-6 dark:border-gray-700">
                <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-gray-100">
                  Printable Warm-Ups
                </h2>
                <ul className="space-y-4">
                  {warmUpPdfs.map((pdf) => (
                    <li
                      key={pdf.href}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-gray-200 p-4 dark:border-gray-700"
                    >
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {pdf.title}
                      </span>
                      <div className="flex gap-4">
                        <Link
                          href={pdf.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
                        >
                          Open PDF
                        </Link>
                        <Link
                          href={pdf.href}
                          download
                          className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
                        >
                          Download
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
          {tab.id === 'assignments' && (
            <p className="text-gray-500 dark:text-gray-400">
              Assignment resources will be added here.
            </p>
          )}
        </section>
      ))}
    </div>
  )
}
