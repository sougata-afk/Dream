import { searchArticles } from '@/lib/newsapi';
import ArticleCard from '@/components/ArticleCard';
import CategoryBar from '@/components/CategoryBar';
import { Metadata } from 'next';

export const revalidate = 300;

interface SearchPageProps {
  searchParams: {
    q?: string;
  };
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const query = searchParams.q || '';
  return {
    title: query ? `Search: "${query}" - Dream News` : 'Search - Dream News',
    description: `Search results for "${query}" on Dream News`,
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q || '';
  const articles = query ? await searchArticles(query, 20) : [];

  return (
    <>
      <CategoryBar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {query ? (
          <>
            <div className="mb-6">
              <h1 className="text-2xl font-black text-gray-900">
                Search results for{' '}
                <span className="text-red-600">&ldquo;{query}&rdquo;</span>
              </h1>
              <p className="text-gray-500 mt-1">
                {articles.length} article{articles.length !== 1 ? 's' : ''} found
              </p>
            </div>

            {articles.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article, index) => (
                  <ArticleCard key={`${article.url}-${index}`} article={article} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1}
                  stroke="currentColor"
                  className="w-16 h-16 text-gray-300 mb-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                  />
                </svg>
                <p className="text-gray-400 text-lg font-medium">No results found</p>
                <p className="text-gray-400 text-sm mt-1">
                  Try a different search term or check your API key.
                </p>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1}
              stroke="currentColor"
              className="w-16 h-16 text-gray-300 mb-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
            <p className="text-gray-400 text-lg font-medium">Enter a search term</p>
            <p className="text-gray-400 text-sm mt-1">
              Use the search bar in the navbar to find articles.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
