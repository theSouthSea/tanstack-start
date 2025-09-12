import { useMemo, useState } from 'react'
import { mockNewsData } from '../../data/news-data'
import { NewsNavbar } from './NewsNavbar'
import { NewsList } from './NewsList'
import { NewsSidebar } from './NewsSidebar'
import { NewsDetail } from './NewsDetail'
import type { NewsArticle } from '../../data/news-data'

export function NewsPage() {
  const [activeCategory, setActiveCategory] = useState('推荐')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(
    null,
  )
  const [viewMode, setViewMode] = useState<'list' | 'grid' | 'featured'>(
    'featured',
  )

  const filteredArticles = useMemo(() => {
    let filtered = mockNewsData

    // Filter by category
    if (activeCategory !== '推荐') {
      filtered = filtered.filter(
        (article) => article.category === activeCategory,
      )
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (article) =>
          article.title.toLowerCase().includes(query) ||
          article.summary.toLowerCase().includes(query) ||
          article.content.toLowerCase().includes(query) ||
          article.tags.some((tag) => tag.toLowerCase().includes(query)),
      )
    }

    return filtered
  }, [activeCategory, searchQuery])

  const trendingArticles = useMemo(() => {
    return [...mockNewsData].sort((a, b) => b.views - a.views).slice(0, 10)
  }, [])

  const recommendedArticles = useMemo(() => {
    return [...mockNewsData].sort((a, b) => b.likes - a.likes).slice(0, 5)
  }, [])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
  }

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category)
    setSelectedArticle(null)
  }

  const handleArticleSelect = (article: NewsArticle) => {
    setSelectedArticle(article)
  }

  if (selectedArticle) {
    return (
      <div className="min-h-screen bg-background">
        <NewsNavbar
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
          onSearch={handleSearch}
        />

        <div className="container mx-auto px-4 py-6">
          <button
            onClick={() => setSelectedArticle(null)}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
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
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            返回列表
          </button>

          <NewsDetail article={selectedArticle} />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <NewsNavbar
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        onSearch={handleSearch}
      />

      <div className="container mx-auto px-4 py-6">
        {/* View Mode Toggle */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-foreground">
            {activeCategory}新闻
            {searchQuery && (
              <span className="text-lg font-normal text-muted-foreground ml-2">
                搜索: "{searchQuery}"
              </span>
            )}
          </h2>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              {filteredArticles.length} 条结果
            </span>

            <div className="flex bg-muted rounded-lg p-1">
              {[
                { mode: 'featured' as const, icon: '⭐', label: '精选' },
                { mode: 'grid' as const, icon: '▦', label: '网格' },
                { mode: 'list' as const, icon: '☰', label: '列表' },
              ].map(({ mode, icon, label }) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`px-3 py-1 rounded-md text-sm transition-colors ${
                    viewMode === mode
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {icon} {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {filteredArticles.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-muted-foreground mb-2">
                  没有找到相关新闻
                </h3>
                <p className="text-muted-foreground">
                  尝试调整搜索关键词或选择其他分类
                </p>
              </div>
            ) : (
              <NewsList articles={filteredArticles} layout={viewMode} />
            )}

            {/* Load More */}
            {filteredArticles.length > 0 && (
              <div className="text-center mt-8">
                <button className="bg-primary text-primary-foreground px-6 py-2 rounded-full font-medium hover:bg-primary/90 transition-colors">
                  加载更多
                </button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <NewsSidebar
              trendingArticles={trendingArticles}
              recommendedArticles={recommendedArticles}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
