import { getCategoryNews } from '@/lib/newsapi';
import { capitalize } from '@/lib/utils';
import CategoryBar from '@/components/CategoryBar';
import NewsGrid from '@/components/NewsGrid';
import { Metadata } from 'next';

export const revalidate = 300;

interface CategoryPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  return {
    title: `${capitalize(params.slug)} News - Dream News`,
    description: `Latest ${capitalize(params.slug)} news and headlines from Dream News`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = params;
  const articles = await getCategoryNews(slug, 20);

  return (
    <>
      <CategoryBar activeCategory={slug} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-black text-gray-900">
            {capitalize(slug)}{' '}
            <span className="text-red-600">News</span>
          </h1>
          <p className="text-gray-500 mt-1">
            Latest headlines in {capitalize(slug)}
          </p>
        </div>
        <NewsGrid articles={articles} />
      </div>
    </>
  );
}
