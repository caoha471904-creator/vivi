import { useEffect } from 'react';
import { Bookmark, Check, ShoppingBag, X } from 'lucide-react';
import { formatVND } from '../data/products';
import { BlogPost, Product } from '../types';
import { ResilientImage } from './ResilientImage';

interface ArticleModalProps {
  post: BlogPost | null;
  isSaved: boolean;
  relatedProduct?: Product;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onAddRelatedProduct: (product: Product) => void;
}

export function ArticleModal({
  post,
  isSaved,
  relatedProduct,
  onClose,
  onToggleSave,
  onAddRelatedProduct,
}: ArticleModalProps) {
  useEffect(() => {
    if (!post) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [post, onClose]);

  if (!post) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <article
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#F9F8F6] rounded-xl border border-[#E7E3DC] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-[#F9F8F6]/95 backdrop-blur-sm px-6 sm:px-8 py-4 border-b border-[#E7E3DC] flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B655E]">
            <span className="font-medium text-[#6E242C]">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{post.publishedAt}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(post.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C1917] bg-[#EFECE6] hover:bg-[#E5E0D7] rounded-md transition-colors cursor-pointer"
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${
                  isSaved ? 'fill-[#6E242C] text-[#6E242C]' : ''
                }`}
                aria-hidden="true"
              />
              <span>{isSaved ? 'Đã lưu' : 'Lưu bài'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng bài viết"
              className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#57524C] hover:text-[#1C1917] hover:bg-[#EFECE6] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="px-6 sm:px-10 py-8 space-y-6">
          <header className="space-y-3">
            <h2
              id="article-title"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-tight text-balance"
            >
              {post.title}
            </h2>
            <p className="text-xs text-[#6B655E]">Tác giả: {post.author}</p>
            <p className="text-base text-[#44403C] leading-relaxed pt-1">
              {post.excerpt}
            </p>
          </header>

          {post.image && (
            <div className="aspect-[16/9] w-full rounded-lg overflow-hidden bg-[#EAE6DF] border border-[#E7E3DC]">
              <ResilientImage
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="space-y-6">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
                  {section.heading}
                </h3>
                {section.paragraphs.map((para) => (
                  <p
                    key={para}
                    className="text-[15px] leading-[1.7] text-[#3B3733]"
                  >
                    {para}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 pt-1">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#3B3733]"
                      >
                        <span className="text-[#6E242C] font-semibold mt-0.5">
                          —
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Checklist Summary */}
          <div className="p-5 sm:p-6 rounded-lg bg-[#F1EFEA] border border-[#DFDBD2] space-y-3">
            <h4 className="text-sm font-semibold text-[#1C1917]">
              Tóm tắt ghi nhớ nhanh
            </h4>
            <ul className="space-y-2">
              {post.quickChecklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#44403C]"
                >
                  <Check
                    className="w-4 h-4 text-[#2B4237] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Related Product Action */}
          {relatedProduct && (
            <div className="p-5 rounded-lg bg-white border border-[#E7E3DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-12 rounded overflow-hidden bg-[#EAE6DF] shrink-0">
                  <ResilientImage
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs text-[#6B655E]">Sản phẩm gợi ý</p>
                  <p className="text-sm font-semibold text-[#1C1917]">
                    {relatedProduct.name}
                  </p>
                  <p className="text-xs font-medium text-[#6E242C] tabular-nums">
                    {formatVND(relatedProduct.price)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddRelatedProduct(relatedProduct);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#F9F8F6] bg-[#6E242C] hover:bg-[#571B22] rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Thêm vào giỏ hàng</span>
              </button>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
