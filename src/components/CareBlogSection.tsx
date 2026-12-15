import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  BookOpen,
  ShoppingBag,
} from 'lucide-react';
import {
  CARE_MATRIX,
  ISSUE_TYPE_LABELS,
  LEATHER_TYPE_LABELS,
} from '../data/blogPosts';
import {
  BlogCategory,
  BlogPost,
  LeatherCareType,
  LeatherIssueType,
} from '../types';
import { ResilientImage } from './ResilientImage';

interface CareBlogSectionProps {
  posts: BlogPost[];
  savedPostIds: string[];
  onToggleSavePost: (id: string) => void;
  onSelectPost: (post: BlogPost) => void;
  onAddCareKit: () => void;
}

const BLOG_CATEGORIES: (BlogCategory | 'Đã lưu')[] = [
  'Tất cả',
  'Xử lý sự cố',
  'Dưỡng da định kỳ',
  'Kiến thức chất liệu',
  'Đã lưu',
];

export function CareBlogSection({
  posts,
  savedPostIds,
  onToggleSavePost,
  onSelectPost,
  onAddCareKit,
}: CareBlogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    BlogCategory | 'Đã lưu'
  >('Tất cả');
  const [selectedLeather, setSelectedLeather] =
    useState<LeatherCareType>('veg-tan');
  const [selectedIssue, setSelectedIssue] = useState<LeatherIssueType>('water');

  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'Tất cả') return posts;
    if (selectedCategory === 'Đã lưu') {
      return posts.filter((p) => savedPostIds.includes(p.id));
    }
    return posts.filter((p) => p.category === selectedCategory);
  }, [posts, selectedCategory, savedPostIds]);

  const featuredPost =
    selectedCategory === 'Tất cả'
      ? filteredPosts.find((p) => p.featured) || filteredPosts[0]
      : filteredPosts[0];

  const secondaryPosts = featuredPost
    ? filteredPosts.filter((p) => p.id !== featuredPost.id)
    : [];

  const activeGuidance = CARE_MATRIX[selectedLeather][selectedIssue];

  return (
    <section
      id="blog-bao-quan"
      className="bg-[#F1EFEA] border-t border-b border-[#E7E3DC]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-16">
        {/* Blog Header + Filter Tabs */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#6B655E] mb-2">
                Kinh nghiệm từ nghệ nhân
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight text-balance">
                Blog bảo quản & chăm sóc đồ da
              </h2>
            </div>

            <p className="text-sm text-[#57524C] max-w-md leading-relaxed">
              Chia sẻ thực tế từ xưởng chế tác giúp bạn xử lý nhanh vết nước mưa, chống ẩm mốc mùa nồm và nuôi nước bóng Patina tự nhiên.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Lọc bài viết bảo quản da"
            className="flex flex-wrap items-center gap-1.5 pb-6 border-b border-[#DFDBD2]"
          >
            {BLOG_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const label =
                category === 'Đã lưu'
                  ? `Đã lưu (${savedPostIds.length})`
                  : category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E242C] ${
                    active
                      ? 'bg-[#1C1917] text-[#F9F8F6]'
                      : 'bg-[#F9F8F6] text-[#57524C] hover:text-[#1C1917] border border-[#E2DDD4]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Empty state for Saved tab */}
          {filteredPosts.length === 0 ? (
            <div className="mt-8 p-10 text-center bg-[#F9F8F6] rounded-lg border border-[#E2DDD4]">
              <BookOpen
                className="w-8 h-8 text-[#8E877E] mx-auto mb-3 stroke-[1.4]"
                aria-hidden="true"
              />
              <p className="text-sm font-medium text-[#1C1917] mb-1">
                Bạn chưa lưu bài viết hướng dẫn nào
              </p>
              <p className="text-xs text-[#6B655E] mb-4">
                Nhấn biểu tượng đánh dấu trên bất kỳ bài viết nào để đọc lại khi cần.
              </p>
              <button
                type="button"
                onClick={() => setSelectedCategory('Tất cả')}
                className="px-4 py-2 text-xs font-medium bg-[#1C1917] text-white rounded-md cursor-pointer"
              >
                Xem tất cả bài viết
              </button>
            </div>
          ) : (
            <div className="mt-8 space-y-8">
              {/* Featured Lead Article */}
              {featuredPost && (
                <article className="grid grid-cols-1 lg:grid-cols-12 bg-[#F9F8F6] border border-[#DFDBD2] rounded-lg overflow-hidden items-stretch">
                  {featuredPost.image ? (
                    <button
                      type="button"
                      onClick={() => onSelectPost(featuredPost)}
                      className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-[#EAE6DF] overflow-hidden cursor-pointer text-left"
                    >
                      <ResilientImage
                        src={featuredPost.image}
                        alt={featuredPost.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                      />
                    </button>
                  ) : (
                    <div className="lg:col-span-5 bg-[#EAE6DF] p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#DFDBD2]">
                      <span className="text-xs uppercase tracking-[0.12em] text-[#6B655E] font-medium">
                        Bài viết chọn lọc
                      </span>
                      <p className="font-display text-2xl text-[#1C1917] leading-snug">
                        “Chăm sóc đúng cách giúp một chiếc ví da thật đồng hành trọn vẹn qua nhiều thập kỷ.”
                      </p>
                      <span className="text-xs text-[#6B655E]">
                        Xưởng thủ công Vân Da
                      </span>
                    </div>
                  )}

                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B655E] mb-3">
                        <span className="font-medium text-[#6E242C]">
                          {featuredPost.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{featuredPost.readTime}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {featuredPost.publishedAt}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{featuredPost.author}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectPost(featuredPost)}
                        className="text-left cursor-pointer group"
                      >
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917] group-hover:text-[#6E242C] transition-colors leading-snug text-balance mb-3">
                          {featuredPost.title}
                        </h3>
                      </button>

                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#57524C]">
                        {featuredPost.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#E7E3DC]">
                      <button
                        type="button"
                        onClick={() => onSelectPost(featuredPost)}
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#6E242C] hover:text-[#571B22] cursor-pointer"
                      >
                        <span>Đọc hướng dẫn chi tiết</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleSavePost(featuredPost.id)}
                        aria-label={
                          savedPostIds.includes(featuredPost.id)
                            ? 'Bỏ lưu bài viết'
                            : 'Lưu bài viết'
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#57524C] hover:text-[#1C1917] bg-[#F1EFEA] rounded-md transition-colors cursor-pointer"
                      >
                        <Bookmark
                          className={`w-3.5 h-3.5 ${
                            savedPostIds.includes(featuredPost.id)
                              ? 'fill-[#6E242C] text-[#6E242C]'
                              : ''
                          }`}
                          aria-hidden="true"
                        />
                        <span>
                          {savedPostIds.includes(featuredPost.id)
                            ? 'Đã lưu'
                            : 'Lưu bài'}
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              )}

              {/* Secondary Typographic Editorial Cards */}
              {secondaryPosts.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {secondaryPosts.map((post, index) => {
                    const isSaved = savedPostIds.includes(post.id);
                    const indexLabel = `0${index + 2}.`;

                    return (
                      <article
                        key={post.id}
                        className="bg-[#F9F8F6] border border-[#DFDBD2] rounded-lg p-6 flex flex-col justify-between gap-5 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-sm"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-[#6B655E] mb-3">
                            <span>
                              {post.category} · {post.readTime}
                            </span>
                            <span className="font-mono text-[#8E877E] tabular-nums">
                              {indexLabel}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => onSelectPost(post)}
                            className="text-left cursor-pointer group"
                          >
                            <h3 className="font-display text-xl font-semibold text-[#1C1917] group-hover:text-[#6E242C] transition-colors leading-snug mb-2.5">
                              {post.title}
                            </h3>
                          </button>

                          <p className="text-[13px] leading-relaxed text-[#57524C] line-clamp-3">
                            {post.excerpt}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#E7E3DC]">
                          <button
                            type="button"
                            onClick={() => onSelectPost(post)}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1C1917] hover:text-[#6E242C] cursor-pointer"
                          >
                            <span>Đọc bài viết</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>

                          <button
                            type="button"
                            onClick={() => onToggleSavePost(post.id)}
                            aria-label={isSaved ? 'Bỏ lưu' : 'Lưu bài'}
                            className="p-1.5 text-[#6B655E] hover:text-[#6E242C] cursor-pointer"
                          >
                            <Bookmark
                              className={`w-4 h-4 ${
                                isSaved ? 'fill-[#6E242C] text-[#6E242C]' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Interactive Leather Care Advisor */}
        <div
          id="tra-cuu-da"
          className="pt-12 border-t border-[#DFDBD2] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#6B655E] mb-2">
                Công cụ tra cứu nhanh
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917] leading-tight">
                Chẩn đoán & xử lý tình trạng ví da
              </h3>
              <p className="text-sm text-[#57524C] mt-2 leading-relaxed">
                Chọn đúng dòng da của chiếc ví và tình huống đang gặp phải để xem phác đồ xử lý an toàn từ thợ làm da.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#1C1917] mb-2">
                  1. Chất liệu da của ví
                </p>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(LEATHER_TYPE_LABELS) as LeatherCareType[]).map(
                    (type) => {
                      const active = selectedLeather === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSelectedLeather(type)}
                          className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-[#6E242C] text-white'
                              : 'bg-[#F9F8F6] text-[#57524C] border border-[#DFDBD2] hover:text-[#1C1917]'
                          }`}
                        >
                          {LEATHER_TYPE_LABELS[type]}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#1C1917] mb-2">
                  2. Tình trạng hiện tại
                </p>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(ISSUE_TYPE_LABELS) as LeatherIssueType[]).map(
                    (issue) => {
                      const active = selectedIssue === issue;
                      return (
                        <button
                          key={issue}
                          type="button"
                          onClick={() => setSelectedIssue(issue)}
                          className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-[#1C1917] text-[#F9F8F6]'
                              : 'bg-[#F9F8F6] text-[#57524C] border border-[#DFDBD2] hover:text-[#1C1917]'
                          }`}
                        >
                          {ISSUE_TYPE_LABELS[issue]}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F9F8F6] border border-[#DFDBD2] rounded-lg p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E7E3DC]">
              <h4 className="font-display text-2xl font-semibold text-[#1C1917]">
                {activeGuidance.title}
              </h4>
              <span className="text-xs font-medium text-[#6E242C]">
                {activeGuidance.urgency}
              </span>
            </div>

            <p className="text-sm text-[#44403C] leading-relaxed">
              {activeGuidance.summary}
            </p>

            <ol className="space-y-3">
              {activeGuidance.steps.map((step, i) => (
                <li
                  key={step}
                  className="flex items-start gap-3 text-sm text-[#1C1917] leading-relaxed"
                >
                  <span className="font-mono text-xs font-semibold text-[#6E242C] mt-1 shrink-0 tabular-nums">
                    0{i + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="p-3.5 rounded-md bg-[#FDF5F5] border border-[#EAD0D0] flex items-start gap-2.5">
              <AlertTriangle
                className="w-4 h-4 text-[#8E2424] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-xs leading-relaxed text-[#6E2020]">
                <span className="font-semibold">Lưu ý quan trọng: </span>
                {activeGuidance.avoid}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#6B655E]">
                Khuyên dùng: Bộ sáp ong & bàn chải lông ngựa tự nhiên
              </span>
              <button
                type="button"
                onClick={onAddCareKit}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#F9F8F6] bg-[#1C1917] hover:bg-[#332E2A] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Thêm bộ dưỡng da vào giỏ</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
