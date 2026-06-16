import { getTopHeadlines } from '@/lib/newsapi';
import CategoryBar from '@/components/CategoryBar';
import NewsGrid from '@/components/NewsGrid';

export const revalidate = 300;

export default async function HomePage() {
  const articles = await getTopHeadlines('us', undefined, 20);

  return (
    <>
      <CategoryBar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <NewsGrid articles={articles} />
      </div>
    </>
  );
}
