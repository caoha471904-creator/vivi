import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  showPromoBanner: boolean;
  onDismissPromoBanner: () => void;
}

export function Header({
  cartCount,
  onOpenCart,
  showPromoBanner,
  onDismissPromoBanner,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#bo-suu-tap', label: 'Bộ sưu tập' },
    { href: '#blog-bao-quan', label: 'Blog bảo quản' },
    { href: '#tra-cuu-da', label: 'Tra cứu da' },
    { href: '#xuong-thu-cong', label: 'Xưởng thủ công' },
  ];

  return (
    <div className="sticky top-0 z-40 bg-[#F9F8F6]/95 backdrop-blur-sm border-b border-[#E7E3DC]">
      {showPromoBanner && (
        <div className="bg-[#1C1917] text-[#F9F8F6] text-xs px-4 py-1.5 flex items-center justify-center relative">
          <p className="truncate pr-6 tracking-wide">
            Miễn phí vận chuyển cho đơn từ 1.500.000₫ · Nhập mã <span className="font-semibold">VANDA10</span> giảm 10%
          </p>
          <button
            type="button"
            onClick={onDismissPromoBanner}
            aria-label="Đóng thông báo ưu đãi"
            className="absolute right-3 p-1 text-[#C6C0B8] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#"
          className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E242C]"
        >
          Vân Da
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57524C]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#1C1917] underline-offset-8 hover:underline transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E242C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action button (plus mobile menu trigger on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#F9F8F6] bg-[#6E242C] hover:bg-[#571B22] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E242C]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Giỏ hàng</span>
            <span className="tabular-nums font-semibold">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu điều hướng'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#1C1917] border border-[#DFDBD2] rounded-md hover:bg-[#EFECE6] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <nav
          aria-label="Điều hướng di động"
          className="md:hidden border-t border-[#E7E3DC] bg-[#F9F8F6] px-4 py-3 flex flex-col gap-1"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 px-2 text-sm font-medium text-[#1C1917] hover:bg-[#EFECE6] rounded-md transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}
