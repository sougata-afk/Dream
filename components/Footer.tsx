import Link from 'next/link';
import { CATEGORIES, capitalize } from '@/lib/utils';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h2 className="text-red-600 font-black text-2xl tracking-tight mb-3">DREAM NEWS</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your trusted source for the latest news from around the world. Stay informed, stay ahead.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Categories
            </h3>
            <ul className="space-y-2">
              {CATEGORIES.map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/category/${cat}`}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {capitalize(cat)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/search?q=breaking" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Breaking News
                </Link>
              </li>
              <li>
                <Link href="/search?q=world" className="text-gray-400 hover:text-white text-sm transition-colors">
                  World News
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} Dream News. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Powered by{' '}
            <a
              href="https://newsapi.org"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-400 transition-colors"
            >
              NewsAPI
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
