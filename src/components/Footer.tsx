export function Footer() {
  return (
    <footer
      id="xuong-thu-cong"
      className="bg-[#1C1917] text-[#E7E3DC] border-t border-[#2E2A27]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#332E2A]">
          <div className="md:col-span-5 space-y-3">
            <span className="font-display text-3xl font-semibold text-white tracking-tight block">
              Vân Da
            </span>
            <p className="text-sm leading-relaxed text-[#B8B2A9] max-w-sm">
              Xưởng chế tác ví da thật thủ công dành cho phái nữ. Chúng tôi tin vào những vật dụng nhỏ bé nhưng bền đẹp, mang dấu ấn thời gian và sự trân trọng từ người thợ.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#9A938A]">
              Danh mục
            </h3>
            <ul className="space-y-2 text-sm text-[#D6D1C9]">
              <li>
                <a href="#bo-suu-tap" className="hover:text-white transition-colors">
                  Bộ sưu tập ví nữ
                </a>
              </li>
              <li>
                <a href="#blog-bao-quan" className="hover:text-white transition-colors">
                  Blog kinh nghiệm bảo quản
                </a>
              </li>
              <li>
                <a href="#tra-cuu-da" className="hover:text-white transition-colors">
                  Tra cứu xử lý tình trạng da
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#9A938A]">
              Xưởng & Bảo dưỡng định kỳ
            </h3>
            <p className="text-sm text-[#D6D1C9] leading-relaxed">
              42/18 Võ Văn Tần, Phường Võ Thị Sáu, Quận 3, TP. Hồ Chí Minh
            </p>
            <p className="text-sm text-[#B8B2A9]">
              Giờ mở cửa: 09:30 – 20:00 (Thứ Ba – Chủ Nhật)
            </p>
            <p className="text-sm text-[#B8B2A9] tabular-nums">
              Tư vấn chất da: 028 3824 6890
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9A938A]">
          <p>© {new Date().getFullYear()} Vân Da Atelier. Chế tác thủ công tại Việt Nam.</p>
          <p>Bảo hành đường chỉ trọn đời · Đánh sáp miễn phí tại xưởng</p>
        </div>
      </div>
    </footer>
  );
}
