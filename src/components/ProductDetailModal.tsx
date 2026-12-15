import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { formatVND } from '../data/products';
import { LeatherColor, Product } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  initialColor: LeatherColor | null;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    color: LeatherColor,
    quantity: number,
    monogram?: string
  ) => void;
}

export function ProductDetailModal({
  product,
  initialColor,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedColor, setSelectedColor] = useState<LeatherColor | null>(
    initialColor
  );
  const [quantity, setQuantity] = useState(1);
  const [monogram, setMonogram] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedColor(initialColor || product.colors[0]);
      setQuantity(1);
      setMonogram('');
    }
  }, [product, initialColor]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeColor = selectedColor || product.colors[0];
  const canMonogram = product.category !== 'Chăm sóc da';

  const handleSubmit = () => {
    onAddToCart(
      product,
      activeColor,
      quantity,
      canMonogram && monogram.trim() ? monogram.trim().toUpperCase() : undefined
    );
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F9F8F6] rounded-xl border border-[#E7E3DC] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng chi tiết sản phẩm"
          className="absolute right-4 top-4 z-10 w-10 h-10 inline-flex items-center justify-center rounded-md bg-white/90 text-[#1C1917] border border-[#E7E3DC] hover:bg-[#EFECE6] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Product visual + Craft Specs */}
          <div className="lg:col-span-6 p-6 sm:p-8 bg-[#F1EFEA] border-b lg:border-b-0 lg:border-r border-[#E7E3DC] flex flex-col gap-6">
            <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#EAE6DF] border border-[#E2DDD4]">
              <ResilientImage
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-3 text-sm">
              <h3 className="font-semibold text-[#1C1917]">
                Thông số chế tác tại xưởng
              </h3>
              <dl className="space-y-2 text-[13px]">
                <div className="flex justify-between gap-4 py-1.5 border-b border-[#E2DDD4]">
                  <dt className="text-[#6B655E] shrink-0">Chất liệu</dt>
                  <dd className="text-[#1C1917] font-medium text-right">
                    {product.leatherType}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-1.5 border-b border-[#E2DDD4]">
                  <dt className="text-[#6B655E] shrink-0">Kích thước</dt>
                  <dd className="text-[#1C1917] font-medium text-right tabular-nums">
                    {product.dimensions}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-1.5 border-b border-[#E2DDD4]">
                  <dt className="text-[#6B655E] shrink-0">Công năng</dt>
                  <dd className="text-[#1C1917] font-medium text-right">
                    {product.capacity}
                  </dd>
                </div>
                <div className="pt-1">
                  <dt className="text-[#6B655E] mb-1">Hoàn thiện thủ công</dt>
                  <dd className="text-[#1C1917] leading-relaxed">
                    {product.craftsmanship}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#6B655E] mb-2">
                  <span className="uppercase tracking-[0.08em] font-medium">
                    {product.category}
                  </span>
                  {product.tag && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#6E242C] font-medium">{product.tag}</span>
                    </>
                  )}
                </div>

                <h2
                  id="pdp-title"
                  className="font-display text-3xl font-semibold text-[#1C1917] leading-tight"
                >
                  {product.name}
                </h2>
                <p className="text-sm text-[#6B655E] mt-1">{product.subtitle}</p>
              </div>

              <div className="text-2xl font-semibold text-[#1C1917] tabular-nums">
                {formatVND(product.price)}
              </div>

              <p className="text-sm leading-relaxed text-[#44403C]">
                {product.description}
              </p>

              {/* Color selector */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-[#1C1917]">Phiên bản màu da</span>
                  <span className="text-[#6B655E]">{activeColor.name}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {product.colors.map((color) => {
                    const selected = activeColor.name === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                          selected
                            ? 'border-[#1C1917] bg-[#EFECE6] text-[#1C1917]'
                            : 'border-[#DFDBD2] bg-white text-[#57524C] hover:border-[#ABA498]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{color.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Custom Monogram */}
              {canMonogram && (
                <div className="space-y-2">
                  <label
                    htmlFor="monogram-input"
                    className="block text-sm font-medium text-[#1C1917]"
                  >
                    Khắc chữ cái tên riêng (Miễn phí)
                  </label>
                  <input
                    id="monogram-input"
                    type="text"
                    maxLength={4}
                    value={monogram}
                    onChange={(e) => setMonogram(e.target.value)}
                    placeholder="Ví dụ: L.A hoặc MINH"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#DFDBD2] rounded-md text-[#1C1917] placeholder:text-[#9A938A] uppercase focus:outline-none focus:border-[#6E242C]"
                  />
                  <p className="text-xs text-[#6B655E]">
                    Tối đa 4 ký tự, dập chìm mặt trong góc phải bằng khuôn đồng nung.
                  </p>
                </div>
              )}

              {/* Artisan care tip */}
              <div className="p-3.5 rounded-md bg-[#F1EFEA] border border-[#E5E0D7]">
                <p className="text-xs font-semibold text-[#1C1917] mb-1">
                  Lưu ý bảo quản nhanh
                </p>
                <p className="text-xs leading-relaxed text-[#57524C]">
                  {product.careTip}
                </p>
              </div>
            </div>

            {/* Quantity + Primary Add CTA */}
            <div className="pt-4 border-t border-[#E7E3DC] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="inline-flex items-center justify-between border border-[#DFDBD2] rounded-md bg-white px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Giảm số lượng"
                  className="w-8 h-8 inline-flex items-center justify-center text-[#57524C] hover:text-[#1C1917] cursor-pointer"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="w-9 text-center text-sm font-semibold tabular-nums text-[#1C1917]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Tăng số lượng"
                  className="w-8 h-8 inline-flex items-center justify-center text-[#57524C] hover:text-[#1C1917] cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#F9F8F6] bg-[#6E242C] hover:bg-[#571B22] rounded-md transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">
                  Thêm vào giỏ · {formatVND(product.price * quantity)}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
