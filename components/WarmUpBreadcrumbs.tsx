'use client'

export default function WarmUpBreadcrumbs({
  items,
  onBackToWarmUps,
}: {
  items: string[]
  onBackToWarmUps: () => void
}) {
  return (
    <nav aria-label="Warm-up navigation" className="mb-4">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-600 dark:text-gray-400">
        <li>
          <button
            type="button"
            onClick={onBackToWarmUps}
            className="text-primary-600 hover:text-primary-700 focus-visible:ring-primary-500 font-medium focus-visible:ring-2 focus-visible:outline-none dark:text-primary-400"
          >
            Warm-Ups
          </button>
        </li>
        {items.map((item, index) => (
          <li key={`${item}-${index}`} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            <span aria-current={index === items.length - 1 ? 'page' : undefined}>{item}</span>
          </li>
        ))}
      </ol>
    </nav>
  )
}
