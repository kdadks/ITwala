import { NextPage } from 'next';
import Link from 'next/link';
import { useState, useRef, useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Filter,
  HelpCircle,
  Search,
} from 'lucide-react';
import SEOHead from '@/components/seo/SEOHead';
import LeadMagnet from '@/components/common/LeadMagnet';
import { RESOURCES_DATA } from '@/data/resourcesData';

const ITEMS_PER_PAGE = 6;

const InsightsPage: NextPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const gridRef = useRef<HTMLElement | null>(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(RESOURCES_DATA.map((a) => a.category)))],
    []
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return RESOURCES_DATA.filter((article) => {
      const matchesCat =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.description.toLowerCase().includes(q) ||
        article.quickAnswer.toLowerCase().includes(q) ||
        article.keywords.some((k) => k.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const totalPages = Math.ceil(filteredArticles.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedArticles = filteredArticles.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    setCurrentPage(page);
    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <SEOHead
        title="Technology & AI Insights for Business | ITWala"
        description="Practical guides on AI adoption, software delivery, technology strategy and cost benchmarks for SME leaders."
        keywords="technology consulting insights, AI implementation guides, digital transformation articles, Agentic AI benchmarks"
        canonicalUrl="https://it-wala.com/insights"
      />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-white border-b border-gray-100">
          <div className="absolute inset-0 mesh-gradient opacity-50 pointer-events-none" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 md:pt-10 md:pb-12">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-10 bg-primary-500" />
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary-600">
                  Insights &amp; Research Guides
                </span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl leading-[1.08] text-gray-900 mb-4">
                Business Technology &amp; AI Insights
              </h1>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-5">
                In-depth, data-backed technical guides, comparison tables, architecture blueprints, and FAQs for executives, founders, and AI practitioners.
              </p>
              <Link
                href="/resources"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700"
              >
                Open Full Resources Hub <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Filters & Articles */}
        <section ref={gridRef} className="py-10 md:py-12 bg-gray-50 scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Search & Category Filters */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
              <div className="flex items-center gap-2 flex-wrap">
                <Filter className="w-4 h-4 text-gray-500 mr-1" />
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                      selectedCategory === cat
                        ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-sm'
                        : 'bg-white text-gray-700 border border-gray-300 hover:border-primary-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search topics, keywords..."
                  className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-full text-sm focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            {/* Cards Grid */}
            {paginatedArticles.length === 0 ? (
              <div className="bg-white rounded-2xl border border-gray-200 py-14 text-center">
                <p className="text-gray-600 font-medium mb-2">No insights match your filter.</p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                    setCurrentPage(1);
                  }}
                  className="text-sm font-semibold text-primary-600 hover:underline"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedArticles.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/resources/${article.slug}`}
                    className="group bg-white rounded-2xl border border-gray-200 p-6 hover:border-primary-400 hover:shadow-lg transition-all flex flex-col"
                  >
                    {/* Meta badges */}
                    <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary-700 bg-primary-50 px-2.5 py-1 rounded-full">
                        {article.category}
                      </span>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 font-medium text-[10px]">
                          {article.difficulty}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {article.readTime}
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h2 className="text-lg font-bold text-gray-900 group-hover:text-primary-700 mb-2 leading-snug">
                      {article.title}
                    </h2>

                    {/* Executive Summary / Quick Answer */}
                    <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
                      {article.quickAnswer || article.description}
                    </p>

                    {/* Highlighted Key Takeaway */}
                    {article.keyTakeaways?.[0] && (
                      <div className="bg-gray-50 border border-gray-100 rounded-xl p-3 mb-4 text-xs text-gray-700 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary-600 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{article.keyTakeaways[0]}</span>
                      </div>
                    )}

                    {/* Depth Metrics */}
                    <div className="flex items-center gap-4 text-[11px] text-gray-500 mb-4 pt-3 border-t border-gray-100 mt-auto">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {article.updatedDate}
                      </span>
                      <span>{article.keyTakeaways?.length || 0} Takeaways</span>
                      {article.faqs?.length > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <HelpCircle className="w-3.5 h-3.5" />
                          {article.faqs.length} FAQs
                        </span>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-gray-600 truncate">
                        {article.author?.name}
                      </span>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary-600 shrink-0">
                        <BookOpen className="w-4 h-4" />
                        Read
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-600">
                  Showing{' '}
                  <span className="font-semibold text-gray-900">{startIndex + 1}</span>
                  {' '}to{' '}
                  <span className="font-semibold text-gray-900">
                    {Math.min(startIndex + ITEMS_PER_PAGE, filteredArticles.length)}
                  </span>
                  {' '}of{' '}
                  <span className="font-semibold text-gray-900">{filteredArticles.length}</span>{' '}
                  insights
                </p>

                <nav aria-label="Insights pagination" className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium border border-gray-300 bg-white text-gray-700 hover:border-primary-400 hover:text-primary-600 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span className="hidden sm:inline">Previous</span>
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => handlePageChange(page)}
                      aria-current={page === currentPage ? 'page' : undefined}
                      className={`w-10 h-10 rounded-lg text-sm font-semibold transition-all ${
                        page === currentPage
                          ? 'bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-sm'
                          : 'bg-white text-gray-700 border border-gray-300 hover:border-primary-400 hover:text-primary-600'
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium border border-gray-300 bg-white text-gray-700 hover:border-primary-400 hover:text-primary-600 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </nav>
              </div>
            )}
          </div>
        </section>
        {/* Lead Magnet Capture */}
        <section className="py-12 bg-white border-t border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <LeadMagnet
              sourcePage="/insights"
              title="Get Practical Technology & AI Insights"
              description="Receive executive summaries, roadmaps, and cost benchmarks directly to your inbox. Marketing emails require double opt-in confirmation."
            />
          </div>
        </section>
      </main>
    </>
  );
};

export default InsightsPage;
