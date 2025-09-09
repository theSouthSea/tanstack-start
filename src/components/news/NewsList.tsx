import { NewsArticle } from '../../data/news-data'
import { NewsCard } from './NewsCard'

interface NewsListProps {
  articles: NewsArticle[]
  layout?: 'grid' | 'list' | 'featured'
}

export function NewsList({ articles, layout = 'grid' }: NewsListProps) {
  if (layout === 'featured') {
    const featuredArticle = articles[0]
    const remainingArticles = articles.slice(1)

    return (
      <div className="space-y-6">
        {/* Featured Article */}
        {featuredArticle && (
          <NewsCard article={featuredArticle} variant="featured" />
        )}

        {/* Grid Layout for remaining articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {remainingArticles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    )
  }

  if (layout === 'list') {
    return (
      <div className="space-y-0">
        {articles.map((article) => (
          <NewsCard key={article.id} article={article} variant="compact" />
        ))}
      </div>
    )
  }

  // Default grid layout
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {articles.map((article) => (
        <NewsCard key={article.id} article={article} />
      ))}
    </div>
  )
}
