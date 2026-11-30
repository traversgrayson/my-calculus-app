import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import Link from './Link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'

const Header = () => {
  let headerClass = 'flex items-center w-full bg-white dark:bg-gray-950 justify-between py-10'
  if (siteMetadata.stickyNav) {
    headerClass += ' sticky top-0 z-50'
  }

  return (
    <header className={headerClass}>
      <div className="flex items-center space-x-4 leading-5 sm:space-x-6">
        <div className="no-scrollbar hidden items-center gap-x-4 overflow-x-auto sm:flex">
          {headerNavLinks.map((link) =>
            link.children ? (
              <div key={link.title} className="group relative m-1">
                <Link
                  href={link.href}
                  className="hover:text-primary-500 dark:hover:text-primary-400 font-medium text-gray-900 dark:text-gray-100"
                >
                  {link.title}
                </Link>
                <div className="invisible absolute top-full left-0 z-50 min-w-44 pt-2 group-hover:visible group-focus-within:visible">
                  <div className="rounded-md border border-gray-200 bg-white py-2 shadow-lg dark:border-gray-700 dark:bg-gray-950">
                    {link.children.map((child) => (
                      <Link
                        key={child.title}
                        href={child.href}
                        className="hover:text-primary-500 dark:hover:text-primary-400 block px-4 py-2 font-medium text-gray-900 dark:text-gray-100"
                      >
                        {child.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.title}
                href={link.href}
                className="hover:text-primary-500 dark:hover:text-primary-400 m-1 font-medium text-gray-900 dark:text-gray-100"
              >
                {link.title}
              </Link>
            )
          )}
        </div>
        <MobileNav />
      </div>
      <div className="flex items-center space-x-4 leading-5 sm:space-x-6">
        <SearchButton />
        <ThemeSwitch />
      </div>
    </header>
  )
}

export default Header
