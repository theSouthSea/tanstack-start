import { NewsArticle } from '../../data/news-data'

interface NewsDetailProps {
  article: NewsArticle
}

export function NewsDetail({ article }: NewsDetailProps) {
  return (
    <div className="max-w-4xl mx-auto bg-card rounded-lg shadow-md overflow-hidden">
      {/* Article Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-2 mb-4">
          <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
            {article.category}
          </span>
          <span className="text-muted-foreground text-sm">
            {new Date(article.publishTime).toLocaleString('zh-CN')}
          </span>
        </div>

        <h1 className="text-3xl font-bold text-foreground mb-4 leading-tight">
          {article.title}
        </h1>

        <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
          {article.summary}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="font-medium">{article.author}</span>
            <span>•</span>
            <span>{article.views.toLocaleString()} 阅读</span>
            <span>•</span>
            <span>{article.comments.toLocaleString()} 评论</span>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-muted transition-colors">
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>
            <button className="p-2 rounded-full hover:bg-muted transition-colors">
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </button>
            <button className="p-2 rounded-full hover:bg-muted transition-colors">
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="p-6">
        {article.imageUrl && (
          <div className="mb-8 rounded-lg overflow-hidden">
            <img
              src={article.imageUrl}
              alt={article.title}
              className="w-full h-64 object-cover"
            />
          </div>
        )}

        <div className="prose prose-lg max-w-none text-foreground">
          <p className="leading-8 text-justify">{article.content}</p>
        </div>

        {/* Tags */}
        {article.tags.length > 0 && (
          <div className="mt-8 pt-6 border-t border-border">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">
              标签
            </h3>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Comments Section */}
      <div className="p-6 border-t border-border">
        <h3 className="text-xl font-semibold text-foreground mb-4">
          评论 ({article.comments.toLocaleString()})
        </h3>

        <div className="bg-muted rounded-lg p-4 mb-4">
          <textarea
            placeholder="写下你的评论..."
            className="w-full bg-transparent border-none outline-none resize-none text-foreground placeholder-muted-foreground"
            rows={3}
          />
          <div className="flex justify-end mt-2">
            <button className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors">
              发布评论
            </button>
          </div>
        </div>

        {/* Sample Comments */}
        <div className="space-y-4">
          <div className="flex gap-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-xs text-primary-foreground font-medium">
                用
              </span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-medium text-foreground">
                  用户123
                </span>
                <span className="text-xs text-muted-foreground">2小时前</span>
              </div>
              <p className="text-sm text-foreground">
                这篇文章写得真好，学到了很多新知识！
              </p>
              <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                <button className="hover:text-foreground transition-colors">
                  回复
                </button>
                <button className="hover:text-foreground transition-colors">
                  点赞(15)
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-xs text-primary-foreground font-medium">
                读
              </span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-medium text-foreground">
                  读者456
                </span>
                <span className="text-xs text-muted-foreground">1小时前</span>
              </div>
              <p className="text-sm text-foreground">
                期待更多这样的深度报道！
              </p>
              <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                <button className="hover:text-foreground transition-colors">
                  回复
                </button>
                <button className="hover:text-foreground transition-colors">
                  点赞(8)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
