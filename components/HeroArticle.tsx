import Image from 'next/image';
import { Article } from '@/types/news';
import { timeAgo } from '@/lib/utils';

interface HeroArticleProps {
  article: Article;
}

export default function HeroArticle({ article }: HeroArticleProps) {
  const formattedTime = timeAgo(article.publishedAt);

  return (
    <article className="relative w-full rounded-xl overflow-hidden shadow-lg mb-8 group" style={{ minHeight: '420px' }}>
      {/* Background Image */}
      <div className="absolute inset-0 bg-gray-800">
        {article.urlToImage ? (
          <Image
            src={article.urlToImage}
            alt={article.title}
            fill
            unoptimized={true}
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="100vw"
            priority
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900" />
        )}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end h-full p-6 md:p-10" style={{ minHeight: '420px' }}>
        {/* Featured badge */}
        <div className="mb-4">
          <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
            Featured
          </span>
          <span className="ml-2 bg-black/50 text-gray-300 text-xs font-semibold px-3 py-1 rounded-full">
            {article.source.name}
          </span>
        </div>

        {/* Title */}
        <h2 className="text-white font-black text-2xl md:text-4xl leading-tight mb-3 max-w-3xl">
          {article.title}
        </h2>

        {/* Description */}
        {article.description && (
          <p className="text-gray-200 text-sm md:text-base leading-relaxed mb-4 max-w-2xl line-clamp-2">
            {article.description}
          </p>
        )}

        {/* Footer */}
        <div className="flex items-center gap-4">
          {article.author && (
            <span className="text-gray-300 text-sm">
              By {article.author.split(',')[0]}
            </span>
          )}
          <span className="text-gray-400 text-sm">{formattedTime}</span>
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors flex items-center gap-2"
          >
            Read Full Story
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}
