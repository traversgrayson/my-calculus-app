import Image from '@/components/Image'
import NcccResourcesTabs from '@/components/NcccResourcesTabs'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'NCCC Resources' })

export default function NcccResourcesPage() {
  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      <div className="flex flex-col items-center gap-4 pt-6 pb-8 text-center sm:flex-row sm:gap-5 sm:text-left">
        <Image
          src="/static/images/nccc-logo.png"
          alt="North Country Career Center Adult Education"
          width={128}
          height={128}
          priority
          className="h-24 w-24 shrink-0 rounded-full object-contain sm:h-28 sm:w-28"
        />
        <h1 className="text-3xl leading-9 font-extrabold tracking-tight text-gray-900 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14 dark:text-gray-100">
          NCCC Resources
        </h1>
      </div>
      <NcccResourcesTabs basePath={process.env.BASE_PATH || ''} />
    </div>
  )
}
