import { Product } from '../types';

export const HERO_IMAGE =
  '/src/assets/images/hero_womens_leather_wallet_1796722606758.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'clutch-ruby',
    name: 'Ví Dài Cầm Tay Nguyệt Quế',
    subtitle: 'Da bò thảo mộc Ý nhuộm rượu vang',
    category: 'Ví dài cầm tay',
    price: 1680000,
    image: '/src/assets/images/wallet_long_clutch_burgundy_1796722607879.jpg',
    tag: 'Khâu tay hoàn toàn',
    leatherType: 'Da bò thảo mộc Ý (Veg-Tan Full Grain)',
    dimensions: '19.5 × 9.5 × 2.2 cm',
    capacity: '10 ngăn thẻ · 2 ngăn tiền phẳng · 1 ngăn khóa kéo',
    craftsmanship: 'Khâu mũi yên ngựa (Saddle Stitch) bằng chỉ sáp Pháp MeiSi 0.45mm, sơn cạnh 4 lớp.',
    description:
      'Phom dáng thanh mảnh vừa vặn lòng bàn tay nữ giới, nắp gập mềm mại kết hợp nút bấm đồng thau nguyên khối không gỉ. Bề mặt da thảo mộc lên nước bóng tự nhiên sau vài tháng sử dụng.',
    colors: [
      { name: 'Đỏ rượu vang', hex: '#5E2028' },
      { name: 'Nâu hạt dẻ', hex: '#7C4D30' },
      { name: 'Đen tuyền', hex: '#23201E' },
    ],
    careTip: 'Thoa lớp mỏng sáp ong 3 tháng/lần để giữ độ dẻo và chiều sâu màu rượu vang.',
  },
  {
    id: 'bifold-olive',
    name: 'Ví Gập Đôi Mini Thảo Mộc',
    subtitle: 'Da bê Pháp mịn nhẹ, vừa túi xách nhỏ',
    category: 'Ví gập mini',
    price: 1290000,
    image: '/src/assets/images/wallet_mini_bifold_olive_1796722605969.jpg',
    tag: 'Bán chạy nhất',
    leatherType: 'Da bê Pháp (French Calfskin)',
    dimensions: '10.8 × 9.0 × 2.0 cm',
    capacity: '6 ngăn thẻ · 1 ngăn tiền phẳng mở rộng · 1 ngăn xu nhỏ',
    craftsmanship: 'Mép da được bo tròn và đánh bóng thủ công bằng sáp ong Nhật Tokonole.',
    description:
      'Thiết kế tối giản dành cho những chiếc túi đeo chéo cỡ nhỏ. Chất da bê mềm mịn như nhung, nhẹ tay nhưng giữ phom vuông vắn ngay cả khi đựng đủ 6 thẻ và tiền mặt.',
    colors: [
      { name: 'Rêu ô-liu', hex: '#5E684E' },
      { name: 'Kem cát', hex: '#D8CFC2' },
      { name: 'Nâu trầm', hex: '#4E3829' },
    ],
    careTip: 'Tránh để chung với chìa khóa sắc nhọn; lau nhẹ bằng khăn cotton khô mỗi tuần.',
  },
  {
    id: 'cardholder-camel',
    name: 'Ví Đựng Thẻ Mảnh Dáng Trẻ',
    subtitle: 'Da bò sáp Pull-Up giữ vân tự nhiên',
    category: 'Ví đựng thẻ',
    price: 780000,
    image: '/src/assets/images/wallet_cardholder_camel_1796722607520.jpg',
    tag: 'Thiết kế siêu mỏng',
    leatherType: 'Da bò sáp Pull-Up nguyên tấm',
    dimensions: '10.2 × 7.5 × 0.7 cm',
    capacity: '4 ngăn thẻ ngoài · 1 ngăn giữa gấp tiền mặt',
    craftsmanship: 'Cắt tay bằng dao Nhật, lạng mỏng phần tiếp giáp để tổng độ dày chỉ 7mm.',
    description:
      'Lựa chọn gọn nhẹ cho những buổi dạo phố hay đi làm tối giản. Khi uốn nhẹ, lớp dầu tự nhiên trong da sáp tạo hiệu ứng chuyển sắc ấm áp đầy cá tính.',
    colors: [
      { name: 'Vàng bò Camel', hex: '#B47B48' },
      { name: 'Nâu cà phê', hex: '#523A2B' },
      { name: 'Rêu sẫm', hex: '#434C39' },
    ],
    careTip: 'Vết xước móng tay nhẹ có thể tự mờ đi khi miết nhẹ bằng đầu ngón tay ấm.',
  },
  {
    id: 'envelope-navy',
    name: 'Ví Phong Thư Nắp Gập Dáng Dài',
    subtitle: 'Da bò hạt Epsom chống trầy xước',
    category: 'Ví dài cầm tay',
    price: 1850000,
    image: '/src/assets/images/wallet_envelope_navy_1796722608525.jpg',
    tag: 'Phiên bản giới hạn',
    leatherType: 'Da bò hạt Epsom dập vân nổi',
    dimensions: '20.0 × 10.5 × 2.0 cm',
    capacity: '8 ngăn thẻ · 2 ngăn lớn đựng điện thoại & tiền · Ngăn phụ sau',
    craftsmanship: 'Gia cố lõi da lót mỏng giúp nắp phong thư luôn phẳng, đường cắt sắc nét.',
    description:
      'Lấy cảm hứng từ phong thư cổ điển với đường gập chéo tinh tế và khóa bấm mạ vàng mờ. Chất da Epsom chống thấm nhẹ và ít bám bẩn, phù hợp nhịp sống bận rộn.',
    colors: [
      { name: 'Xanh đêm Navy', hex: '#232C3D' },
      { name: 'Đỏ đất', hex: '#7A3034' },
      { name: 'Xám đá', hex: '#6F6C66' },
    ],
    careTip: 'Dùng khăn ẩm vắt kiệt lau sạch bề mặt hạt vân khi dính bụi, không cần thoa quá nhiều dầu.',
  },
  {
    id: 'bifold-cognac',
    name: 'Ví Gập Cổ Điển Da Thảo Mộc',
    subtitle: 'Dòng di sản xưởng Vân Da, càng dùng càng bóng',
    category: 'Ví gập mini',
    price: 1450000,
    image: '/src/assets/images/hero_womens_leather_wallet_1796722606758.jpg',
    tag: 'Dòng di sản',
    leatherType: 'Da bò mộc thuộc thảo mộc (Vegetable-Tanned)',
    dimensions: '11.5 × 9.2 × 2.3 cm',
    capacity: '7 ngăn thẻ · 1 ngăn tiền phẳng · Cúc bấm đồng cổ',
    craftsmanship: 'Khâu tay hoàn toàn trong 5 giờ bởi nghệ nhân chính, đánh cạnh sáp ong 100%.',
    description:
      'Mẫu ví mở đầu hành trình thủ công của Vân Da. Sắc nâu Cognac trầm ấm chuyển dần sang màu hổ phách óng ả theo thói quen cầm nắm của riêng chủ nhân.',
    colors: [
      { name: 'Nâu Cognac', hex: '#8A4F2B' },
      { name: 'Đỏ bordeaux', hex: '#5A2126' },
    ],
    careTip: 'Giữ ví nơi thoáng mát, tránh nắng gắt trực tiếp để da lên màu Patina đồng đều.',
  },
  {
    id: 'care-kit-balm',
    name: 'Bộ Sáp Ong & Bàn Chải Dưỡng Da',
    subtitle: 'Công thức sáp ong rừng và dầu Jojoba tự nhiên',
    category: 'Chăm sóc da',
    price: 390000,
    image: '/src/assets/images/blog_leather_care_balm_1796722608662.jpg',
    tag: 'Dưỡng da 100% tự nhiên',
    leatherType: 'Phù hợp Veg-Tan, Pull-Up, da bê, da hạt',
    dimensions: 'Hũ sáp 100ml · Bàn chải lông ngựa · Khăn cotton',
    capacity: 'Đủ dùng 20–25 lần dưỡng cho toàn bộ ví và túi xách',
    craftsmanship: 'Pha chế thủ công không silicone, không dung môi hóa học gây bít lỗ chân lông da.',
    description:
      'Bộ chăm sóc thiết yếu giúp phục hồi độ ẩm, ngăn ngừa nứt gãy bề mặt và tạo lớp màng mỏng kháng nước mưa nhẹ cho ví da thật.',
    colors: [
      { name: 'Hũ tiêu chuẩn 100ml', hex: '#A67843' },
    ],
    careTip: 'Lấy lượng sáp nhỏ bằng hạt đậu, thoa tròn đều rồi chải nhẹ bằng bàn chải lông ngựa sau 15 phút.',
  },
];

export function formatVND(amount: number): string {
  return new Intl.NumberFormat('vi-VN').format(amount) + '₫';
}
