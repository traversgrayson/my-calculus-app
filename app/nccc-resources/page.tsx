import { genPageMetadata } from 'app/seo'
import NCCCResourcesTabs from '@/components/NCCCResourcesTabs'

export const metadata = genPageMetadata({ title: 'NCCC Resources' })

export default function NCCCResourcesPage() {
  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      <div className="space-y-2 pt-6 pb-10 md:space-y-5">
        <h1 className="text-3xl leading-9 font-extrabold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14 dark:text-gray-100">
          NCCC Resources
        </h1>
      </div>
      <NCCCResourcesTabs />
    </div>
  )
}
