import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  const craftPillars = [
    {
      title: '01. Da thật nguyên tấm',
      detail: 'Tuyển chọn da bò thảo mộc Ý và da bê Pháp mềm mịn, giữ nguyên vân tự nhiên.',
    },
    {
      title: '02. Khâu tay Saddle Stitch',
      detail: 'Mỗi mũi chỉ sáp đan chéo hai kim chắc chắn, không bung tuột theo thời gian.',
    },
    {
      title: '03. Khắc tên theo yêu cầu',
      detail: 'Dập chìm tối đa 4 ký tự chữ cái riêng miễn phí bằng khuôn đồng thủ công.',
    },
    {
      title: '04. Bảo dưỡng trọn đời',
      detail: 'Vệ sinh, đánh sáp ong và làm mới cạnh sơn miễn phí tại xưởng định kỳ.',
    },
  ];

  return (
    <section className="border-b border-[#E7E3DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center py-2">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#6B655E] mb-4">
              Chế tác thủ công · Dành riêng cho phái nữ
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.6rem)] font-semibold leading-[1.08] tracking-tight text-[#1C1917] text-balance mb-5">
              Vẻ đẹp thanh lịch từ những đường khâu tay tỉ mỉ
            </h1>
            <p className="text-[15px] sm:text-base leading-[1.65] text-[#57524C] max-w-prose mb-8">
              Mỗi chiếc ví tại Vân Da được cắt tay từ da bò thảo mộc, da bê Pháp và da hạt Epsom cao cấp—mềm mại trong lòng bàn tay, bền bỉ suốt nhiều năm đồng hành và càng dùng càng lên nước bóng sâu.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#bo-suu-tap"
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-[#F9F8F6] bg-[#6E242C] hover:bg-[#571B22] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E242C]"
              >
                <span>Khám phá bộ sưu tập</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#blog-bao-quan"
                className="text-sm font-medium text-[#1C1917] hover:text-[#6E242C] underline underline-offset-8 decoration-[#C9C3B8] hover:decoration-[#6E242C] transition-colors whitespace-nowrap shrink-0"
              >
                Đọc cẩm nang bảo quản da
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] rounded-lg overflow-hidden bg-[#EAE6DF] border border-[#E7E3DC]">
              <ResilientImage
                src={HERO_IMAGE}
                alt="Ví da nữ handmade khâu tay chất liệu da bò thảo mộc nâu Cognac đặt trên phiến đá sáng cùng vải lanh và dùi đồng"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column craft commitment strip below hero split */}
        <div className="mt-12 pt-8 border-t border-[#E7E3DC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {craftPillars.map((pillar) => (
            <div key={pillar.title} className="space-y-1.5">
              <h2 className="font-sans text-sm font-semibold text-[#1C1917]">
                {pillar.title}
              </h2>
              <p className="text-[13px] leading-relaxed text-[#6B655E]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
