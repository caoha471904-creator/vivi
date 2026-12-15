import { useMemo, useState } from 'react';
import { Check, Search, ShoppingBag } from 'lucide-react';
import { formatVND } from '../data/products';
import { LeatherColor, Product, ProductCategory } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProductCatalogProps {
  products: Product[];
  onSelectProduct: (product: Product, initialColor: LeatherColor) => void;
  onQuickAdd: (product: Product, color: LeatherColor) => void;
}

const CATEGORIES: ProductCategory[] = [
  'Tất cả',
  'Ví dài cầm tay',
  'Ví gập mini',
  'Ví đựng thẻ',
  'Chăm sóc da',
];

type SortOption = 'default' | 'price-asc' | 'price-desc';

export function ProductCatalog({
  products,
  onSelectProduct,
  onQuickAdd,
}: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [selectedColors, setSelectedColors] = useState<Record<string, LeatherColor>>({});
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchesCat =
        selectedCategory === 'Tất cả' || item.category === selectedCategory;
      const matchesQuery =
        query.length === 0 ||
        item.name.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query) ||
        item.leatherType.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const getActiveColor = (product: Product): LeatherColor => {
    return selectedColors[product.id] || product.colors[0];
  };

  const handleQuickAddClick = (product: Product) => {
    const color = getActiveColor(product);
    onQuickAdd(product, color);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1500);
  };

  return (
    <section id="bo-suu-tap" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#6B655E] mb-2">
            Bộ sưu tập chọn lọc
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight text-balance">
            Các dòng ví da nữ thủ công
          </h2>
        </div>

        <p className="text-sm text-[#6B655E] max-w-md leading-relaxed">
          Thiết kế theo thói quen sử dụng của phụ nữ Việt—ngăn thẻ vừa khít, mỏng nhẹ khi bỏ túi xách nhưng giữ phom chuẩn xác.
        </p>
      </div>

      {/* Interactive Filter Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-8 border-b border-[#E7E3DC]">
        <div
          role="tablist"
          aria-label="Lọc theo kiểu ví"
          className="flex flex-wrap items-center gap-1.5"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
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
                    : 'bg-[#EFECE6] text-[#57524C] hover:text-[#1C1917] hover:bg-[#E5E0D7]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#6B655E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm dáng ví, chất da..."
              aria-label="Tìm kiếm ví da"
              className="w-full sm:w-56 pl-9 pr-3 py-2 text-sm bg-white border border-[#DFDBD2] rounded-md text-[#1C1917] placeholder:text-[#8E877E] focus:outline-none focus:border-[#6E242C]"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sắp xếp sản phẩm"
            className="px-3 py-2 text-sm bg-white border border-[#DFDBD2] rounded-md text-[#1C1917] focus:outline-none focus:border-[#6E242C] cursor-pointer"
          >
            <option value="default">Sắp xếp: Nổi bật</option>
            <option value="price-asc">Giá: Thấp đến cao</option>
            <option value="price-desc">Giá: Cao đến thấp</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center bg-[#F1EFEA] rounded-lg border border-[#E7E3DC]">
          <p className="text-base font-medium text-[#1C1917] mb-2">
            Chưa tìm thấy mẫu ví phù hợp với từ khóa "{searchQuery}"
          </p>
          <p className="text-sm text-[#6B655E] mb-5">
            Bạn có thể thử xóa bộ lọc hoặc xem toàn bộ bộ sưu tập.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('Tất cả');
              setSearchQuery('');
            }}
            className="px-4 py-2 text-sm font-medium text-[#F9F8F6] bg-[#1C1917] rounded-md hover:bg-[#332E2A] transition-colors cursor-pointer"
          >
            Xem tất cả sản phẩm
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const activeColor = getActiveColor(product);
            const isAdded = recentlyAddedId === product.id;

            return (
              <article
                key={product.id}
                className="group flex flex-col bg-white border border-[#E7E3DC] rounded-lg overflow-hidden transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                {/* Image container (65-75% visual weight, uniform 4:3) */}
                <button
                  type="button"
                  onClick={() => onSelectProduct(product, activeColor)}
                  className="relative aspect-[4/3] w-full bg-[#EFECE6] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#6E242C]"
                >
                  <ResilientImage
                    src={product.image}
                    alt={`${product.name} — ${product.subtitle}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    {/* Quiet unboxed metadata line */}
                    <div className="flex items-center justify-between gap-2 text-[12px] text-[#6B655E] mb-1.5">
                      <span className="uppercase tracking-[0.06em] font-medium">
                        {product.category}
                      </span>
                      {product.tag && (
                        <span className="text-[#6E242C] font-medium truncate">
                          {product.tag}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product, activeColor)}
                      className="text-left block w-full cursor-pointer"
                    >
                      <h3 className="text-base font-semibold text-[#1C1917] group-hover:text-[#6E242C] transition-colors leading-snug">
                        {product.name}
                      </h3>
                    </button>

                    <p className="text-[13px] text-[#6B655E] mt-1 line-clamp-1">
                      {product.subtitle}
                    </p>
                  </div>

                  <div className="space-y-3.5 pt-2 border-t border-[#F1EFEA]">
                    {/* Color swatches & Price baseline */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2" role="group" aria-label={`Chọn màu cho ${product.name}`}>
                        {product.colors.map((color) => {
                          const selected = activeColor.name === color.name;
                          return (
                            <button
                              key={color.name}
                              type="button"
                              onClick={() =>
                                setSelectedColors((prev) => ({
                                  ...prev,
                                  [product.id]: color,
                                }))
                              }
                              title={color.name}
                              aria-label={`Màu ${color.name}`}
                              aria-pressed={selected}
                              className={`w-5 h-5 rounded-full border transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E242C] ${
                                selected
                                  ? 'border-[#1C1917] ring-1 ring-[#1C1917] ring-offset-2 scale-105'
                                  : 'border-[#D1CCC2] hover:scale-105'
                              }`}
                              style={{ backgroundColor: color.hex }}
                            />
                          );
                        })}
                        <span className="text-xs text-[#6B655E] ml-1 truncate max-w-[105px]">
                          {activeColor.name}
                        </span>
                      </div>

                      <span className="text-[15px] font-semibold text-[#1C1917] tabular-nums shrink-0">
                        {formatVND(product.price)}
                      </span>
                    </div>

                    {/* Action row */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product, activeColor)}
                        className="px-3 py-2 text-xs font-medium text-[#1C1917] bg-[#F1EFEA] hover:bg-[#E6E1D8] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Xem chi tiết
                      </button>

                      <button
                        type="button"
                        onClick={() => handleQuickAddClick(product)}
                        className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          isAdded
                            ? 'bg-[#2B4237] text-white'
                            : 'bg-[#6E242C] hover:bg-[#571B22] text-[#F9F8F6]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Đã thêm</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Thêm vào giỏ</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
