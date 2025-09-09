import { NewsArticle } from '../../data/news-data'

interface NewsCardProps {
  article: NewsArticle
  variant?: 'default' | 'featured' | 'compact'
}

export function NewsCard({ article, variant = 'default' }: NewsCardProps) {
  if (variant === 'featured') {
    return (
      <div className="bg-card rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
        {article.imageUrl && (
          <div className="relative h-48 overflow-hidden">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute top-3 left-3">
              <span className="bg-primary text-primary-foreground px-2 py-1 rounded-md text-sm font-medium">
                {article.category}
              </span>
            </div>
          </div>
        )}
        <div className="p-4">
          <h3 className="text-xl font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {article.title}
          </h3>
          <p className="text-muted-foreground mb-3 line-clamp-3">
            {article.summary}
          </p>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{article.author}</span>
            <span>{new Date(article.publishTime).toLocaleString('zh-CN')}</span>
          </div>
          <div className="flex items-center gap-4 mt-3 text-sm">
            <span className="text-muted-foreground">
              {article.views.toLocaleString()} 阅读
            </span>
            <span className="text-muted-foreground">
              {article.likes.toLocaleString()} 赞
            </span>
            <span className="text-muted-foreground">
              {article.comments.toLocaleString()} 评论
            </span>
          </div>
        </div>
      </div>
    )
  }

  if (variant === 'compact') {
    return (
      <div className="flex items-start gap-3 py-3 border-b border-border last:border-b-0">
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-foreground line-clamp-2 hover:text-primary transition-colors">
            {article.title}
          </h4>
          <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
            <span>{article.category}</span>
            <span>•</span>
            <span>{article.views.toLocaleString()}阅读</span>
          </div>
        </div>
        {article.imageUrl && (
          <div className="w-16 h-12 rounded overflow-hidden flex-shrink-0">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="bg-card rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden group">
      {article.imageUrl && (
        <div className="relative h-40 overflow-hidden">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-2 left-2">
            <span className="bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-medium">
              {article.category}
            </span>
          </div>
        </div>
      )}
      <div className="p-3">
        <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {article.title}
        </h3>
        <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
          {article.summary}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{article.author}</span>
          <span>{new Date(article.publishTime).toLocaleString('zh-CN')}</span>
        </div>
        <div className="flex items-center gap-3 mt-2 text-xs">
          <span className="text-muted-foreground">
            {article.views.toLocaleString()}阅读
          </span>
          <span className="text-muted-foreground">
            {article.comments.toLocaleString()}评论
          </span>
        </div>
      </div>
    </div>
  )
}
