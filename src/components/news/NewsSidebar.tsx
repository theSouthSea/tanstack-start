import { NewsArticle } from '../../data/news-data'
import { NewsCard } from './NewsCard'

interface NewsSidebarProps {
  trendingArticles: NewsArticle[]
  recommendedArticles: NewsArticle[]
}

export function NewsSidebar({
  trendingArticles,
  recommendedArticles,
}: NewsSidebarProps) {
  return (
    <div className="space-y-6">
      {/* Trending News */}
      <div className="bg-card rounded-lg p-4 shadow-sm">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <svg
            className="h-5 w-5 text-red-500"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z"
              clipRule="evenodd"
            />
          </svg>
          热门新闻
        </h3>

        <div className="space-y-3">
          {trendingArticles.slice(0, 5).map((article, index) => (
            <div key={article.id} className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-primary-foreground">
                  {index + 1}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-foreground line-clamp-2 hover:text-primary transition-colors cursor-pointer">
                  {article.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {article.views.toLocaleString()} 阅读
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended News */}
      <div className="bg-card rounded-lg p-4 shadow-sm">
        <h3 className="text-lg font-semibold text-foreground mb-4">推荐阅读</h3>

        <div className="space-y-4">
          {recommendedArticles.slice(0, 3).map((article) => (
            <div key={article.id} className="group cursor-pointer">
              <h4 className="text-sm font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                {article.title}
              </h4>
              <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                <span>{article.category}</span>
                <span>•</span>
                <span>{article.views.toLocaleString()}阅读</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ad Space */}
      <div className="bg-muted rounded-lg p-4 text-center">
        <div className="w-full h-32 bg-gradient-to-r from-blue-400 to-purple-500 rounded flex items-center justify-center">
          <span className="text-white font-medium">广告位招租</span>
        </div>
        <p className="text-xs text-muted-foreground mt-2">优质广告投放位置</p>
      </div>

      {/* Quick Links */}
      <div className="bg-card rounded-lg p-4 shadow-sm">
        <h3 className="text-lg font-semibold text-foreground mb-4">快速链接</h3>

        <div className="grid grid-cols-2 gap-2">
          {[
            { name: '24小时热榜', icon: '🔥' },
            { name: '视频新闻', icon: '🎥' },
            { name: '本地新闻', icon: '📍' },
            { name: '专题报道', icon: '📰' },
          ].map((item) => (
            <button
              key={item.name}
              className="flex flex-col items-center p-3 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <span className="text-lg mb-1">{item.icon}</span>
              <span className="text-xs font-medium">{item.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Download App */}
      <div className="bg-primary rounded-lg p-4 text-center">
        <h3 className="text-lg font-semibold text-primary-foreground mb-2">
          下载头条APP
        </h3>
        <p className="text-sm text-primary-foreground/90 mb-4">
          随时随地看新闻
        </p>
        <div className="flex justify-center gap-2">
          <button className="bg-primary-foreground text-primary px-4 py-2 rounded text-sm font-medium">
            App Store
          </button>
          <button className="bg-primary-foreground text-primary px-4 py-2 rounded text-sm font-medium">
            Google Play
          </button>
        </div>
      </div>
    </div>
  )
}
