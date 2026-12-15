import { BlogPost, CareGuidance, LeatherCareType, LeatherIssueType } from '../types';

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'xu-ly-vi-da-dinh-nuoc-mua',
    title: 'Cách xử lý chuẩn xác khi ví da handmade bị dính nước mưa và ẩm mốc',
    excerpt:
      'Khí hậu nhiệt đới ẩm tại Việt Nam dễ khiến ví da thật bị loang nước hoặc nổi mốc trắng. Tuyệt đối không dùng máy sấy nóng — đây là 4 bước cứu ví an toàn tại nhà.',
    category: 'Xử lý sự cố',
    readTime: '5 phút đọc',
    publishedAt: '04/12/2026',
    author: 'Nghệ nhân Minh Thư',
    featured: true,
    image: '/src/assets/images/blog_leather_care_balm_1796722608662.jpg',
    relatedProductId: 'care-kit-balm',
    sections: [
      {
        heading: 'Vì sao không bao giờ được sấy nóng ví da?',
        paragraphs: [
          'Da thật cấu tạo từ các sợi collagen tự nhiên kết hợp với lượng dầu dưỡng nhất định. Khi gặp nhiệt độ cao từ máy sấy tóc hay ánh nắng gắt, hơi nước bốc hơi quá nhanh sẽ kéo theo dầu tự nhiên, khiến bề mặt da co rút, cứng đơ và xuất hiện các vết nứt chân chim không thể phục hồi.',
        ],
      },
      {
        heading: '4 bước sơ cứu ngay trong 30 phút đầu',
        paragraphs: [
          'Nếu chiếc ví vừa đi mưa về bị ướt sũng hoặc loang giọt nước, hãy lấy toàn bộ thẻ và tiền mặt ra ngoài trước khi thực hiện:',
        ],
        bullets: [
          'Thấm khô nhẹ nhàng bằng khăn cotton trắng sạch hoặc giấy ăn không mùi, tuyệt đối không chà xát mạnh làm xước lớp hoàn thiện.',
          'Nhét giấy báo không mực hoặc giấy lụa mềm vào bên trong các ngăn để hút ẩm từ lõi và giữ cố định phom dáng ví.',
          'Đặt ví ở nơi khô thoáng có gió nhẹ tự nhiên (hoặc trước quạt gió mát) trong 12–24 giờ cho đến khi khô hoàn toàn.',
          'Khi bề mặt đã khô hẳn, thoa một lớp sáp ong dưỡng ẩm mỏng để bù lại lượng dầu tự nhiên bị mất sau khi thấm nước.',
        ],
      },
      {
        heading: 'Xử lý khi ví bị mốc trắng vào mùa nồm',
        paragraphs: [
          'Dùng bàn chải lông ngựa mềm quét sạch bụi mốc theo một chiều ở nơi thoáng khí ngoài trời. Sau đó pha loãng giấm táo và nước sạch tỷ lệ 1:3, thấm hơi ẩm vào khăn mềm lau nhẹ toàn bộ bề mặt rồi để khô tự nhiên trước khi dưỡng sáp.',
        ],
      },
    ],
    quickChecklist: [
      'Rút hết thẻ, giấy tờ và tiền mặt ra khỏi ví trước khi hong khô.',
      'Chèn giấy lụa hoặc giấy trắng hút ẩm bên trong để không biến dạng phom.',
      'Hong khô hoàn toàn bằng gió tự nhiên ở nhiệt độ phòng.',
      'Dưỡng lại một lớp sáp ong mỏng sau khi ví đã khô 100%.',
    ],
  },
  {
    id: 'phan-biet-veg-tan-epsom-pull-up',
    title: 'Phân biệt da Veg-Tan, Epsom và Pull-Up: Mỗi chất da cần chế độ chăm riêng',
    excerpt:
      'Không phải mọi chiếc ví da thật đều dùng chung một loại xi dưỡng. Hiểu rõ bản chất bề mặt da giúp bạn giữ ví bền đẹp suốt 5–10 năm.',
    category: 'Kiến thức chất liệu',
    readTime: '6 phút đọc',
    publishedAt: '26/11/2026',
    author: 'Xưởng Vân Da',
    relatedProductId: 'bifold-cognac',
    sections: [
      {
        heading: '1. Da bò thảo mộc (Vegetable-Tanned)',
        paragraphs: [
          'Được thuộc hoàn toàn bằng vỏ cây và tanin thực vật trong 30–45 ngày. Da Veg-Tan giữ nguyên lỗ chân lông tự nhiên nên rất nhạy cảm với nước và tia UV, nhưng bù lại sẽ lên nước Patina bóng sâu tuyệt đẹp theo thời gian.',
          'Chế độ chăm sóc: Cần thoa sáp ong dưỡng ẩm định kỳ 3 tháng/lần và tránh để tiếp xúc trực tiếp với mỹ phẩm hay nước hoa.',
        ],
      },
      {
        heading: '2. Da hạt Epsom (Dập vân bảo vệ)',
        paragraphs: [
          'Da Epsom được dập nhiệt tạo hạt vân nổi đều và phủ một lớp bảo vệ nhẹ. Ưu điểm lớn nhất là khả năng chống trầy xước và kháng nước mưa nhỏ vượt trội, phom ví luôn sắc nét.',
          'Chế độ chăm sóc: Không cần dưỡng dầu nhiều. Chỉ cần lau bằng khăn ẩm vắt kiệt khi bám bụi và dưỡng nhẹ 6 tháng/lần để tránh bít vân.',
        ],
      },
      {
        heading: '3. Da sáp Pull-Up',
        paragraphs: [
          'Đây là dòng da được tẩm sáp và dầu ấm trong quá trình thuộc. Khi gập hoặc uốn nhẹ, màu da sáng lên tạo hiệu ứng hai tông rất nghệ thuật. Các vết xước nhẹ do móng tay dễ dàng mờ đi khi bạn dùng đầu ngón tay ấm miết nhẹ lên bề mặt.',
        ],
      },
    ],
    quickChecklist: [
      'Veg-Tan: Dưỡng sáp mỗi 3 tháng, hạn chế nước và cồn.',
      'Epsom: Lau khăn ẩm sạch bụi, hạn chế thoa quá nhiều dầu đặc.',
      'Pull-Up: Miết nhẹ vết xước bằng tay ấm, dưỡng sáp 4–6 tháng/lần.',
    ],
  },
  {
    id: 'quy-trinh-danh-sap-ong-patina',
    title: 'Quy trình 4 bước đánh sáp ong tại nhà giúp ví da bóng ấm tự nhiên (Patina)',
    excerpt:
      'Chỉ mất 15 phút mỗi quý với hũ sáp ong rừng và bàn chải lông ngựa, chiếc ví cầm tay của bạn sẽ có độ bóng mượt sâu và mùi hương dễ chịu.',
    category: 'Dưỡng da định kỳ',
    readTime: '4 phút đọc',
    publishedAt: '18/11/2026',
    author: 'Nghệ nhân Minh Thư',
    relatedProductId: 'care-kit-balm',
    sections: [
      {
        heading: 'Chuẩn bị dụng cụ trước khi bắt đầu',
        paragraphs: [
          'Bạn chỉ cần một chiếc bàn chải lông ngựa mềm, hai mảnh khăn cotton trắng sạch (một để thoa, một để đánh bóng) và sáp ong dưỡng da không chứa silicone.',
        ],
      },
      {
        heading: '4 bước thực hiện chuẩn xưởng thủ công',
        paragraphs: [
          'Nên thực hiện vào buổi tối hoặc ngày khô ráo để lớp sáp thẩm thấu ổn định qua đêm:',
        ],
        bullets: [
          'Bước 1 — Phủi bụi: Dùng bàn chải lông ngựa quét sạch bụi mịn kẹt trong đường chỉ khâu và nếp gấp ví.',
          'Bước 2 — Thoa sáp vừa đủ: Lấy lượng sáp chỉ bằng hạt đậu xanh, xoa nhẹ lên khăn cotton rồi thoa theo vòng tròn nhỏ trên bề mặt da.',
          'Bước 3 — Nghỉ 15 phút: Đặt ví yên trên mặt bàn sạch để lỗ chân lông da hấp thụ dầu tự nhiên từ sáp.',
          'Bước 4 — Đánh bóng hoàn thiện: Chải đều tay với tốc độ nhanh nhẹ bằng bàn chải lông ngựa để tạo độ bóng ấm và loại bỏ sáp thừa.',
        ],
      },
    ],
    quickChecklist: [
      'Luôn thử sáp ở một góc nhỏ mặt trong ví trước khi thoa toàn bộ.',
      'Dùng lượng sáp thật mỏng — thừa sáp dễ gây bết dính bụi.',
      'Chờ ít nhất 15 phút trước khi đánh bóng bằng bàn chải lông ngựa.',
    ],
  },
  {
    id: '5-thoi-quen-lam-vi-da-mat-phom',
    title: '5 thói quen hằng ngày khiến ví da nữ nhanh mất phom và cách giữ dáng bền lâu',
    excerpt:
      'Nhồi quá nhiều hóa đơn, để chung với chai nước hoa hay son mở nắp trong túi xách là những nguyên nhân thầm lặng làm ví da nhanh xuống cấp.',
    category: 'Dưỡng da định kỳ',
    readTime: '4 phút đọc',
    publishedAt: '09/11/2026',
    author: 'Xưởng Vân Da',
    relatedProductId: 'clutch-ruby',
    sections: [
      {
        heading: 'Vì sao ví da dù đắt tiền vẫn dễ bị phồng cạnh?',
        paragraphs: [
          'Da thật có tính ghi nhớ hình dáng. Một khi bạn nhét hai thẻ vào cùng một khe thẻ hoặc dồn nhiều hóa đơn giấy dày, sợi da bị giãn quá giới hạn đàn hồi và sẽ không co lại như cũ khi lấy đồ ra.',
        ],
        bullets: [
          'Chỉ đặt tối đa 1 thẻ cho mỗi khe tiêu chuẩn (nhất là trong 2 tuần đầu mới sử dụng).',
          'Dọn hóa đơn và biên lai giấy mỗi cuối tuần để phần gập ví luôn khép phẳng.',
          'Trong túi xách, nên đặt ví ở ngăn riêng tách biệt với chìa khóa kim loại, lọ nước hoa hoặc nước rửa tay chứa cồn.',
          'Khi không sử dụng dài ngày, cho gói hút ẩm nhỏ bên cạnh và cất ví trong túi vải cotton thoáng khí — tuyệt đối không bọc kín bằng túi nilon.',
          'Định kỳ lau sạch bụi bám ở các góc cạnh gập để tránh ma sát làm mòn lớp sơn cạnh.',
        ],
      },
    ],
    quickChecklist: [
      'Mỗi khe thẻ chỉ dùng cho 1 thẻ duy nhất.',
      'Tránh tiếp xúc trực tiếp với cồn, nước rửa tay và nước hoa.',
      'Bảo quản trong túi vải cotton thoáng khí kèm gói hút ẩm khi cất tủ.',
    ],
  },
];

export const LEATHER_TYPE_LABELS: Record<LeatherCareType, string> = {
  'veg-tan': 'Da thảo mộc (Veg-Tan)',
  epsom: 'Da vân hạt (Epsom)',
  'pull-up': 'Da sáp (Pull-Up)',
};

export const ISSUE_TYPE_LABELS: Record<LeatherIssueType, string> = {
  water: 'Dính nước mưa',
  dry: 'Da bị khô, nhăn',
  mold: 'Nổi mốc nhẹ',
  stain: 'Bám bẩn / vết xước',
};

export const CARE_MATRIX: Record<
  LeatherCareType,
  Record<LeatherIssueType, CareGuidance>
> = {
  'veg-tan': {
    water: {
      title: 'Cấp cứu da thảo mộc dính nước',
      urgency: 'Xử lý ngay trong 30 phút',
      summary:
        'Da Veg-Tan thấm nước nhanh và dễ để lại viền loang màu nếu để khô không đều.',
      steps: [
        'Thấm nhẹ toàn bộ giọt nước bằng khăn cotton khô, có thể dùng khăn hơi ẩm thoa đều vùng xung quanh để tránh tạo viền loang sắc.',
        'Rút hết thẻ, nhét giấy trắng sạch vào trong và hong gió tự nhiên 24 giờ.',
        'Khi khô hẳn, thoa lớp mỏng sáp ong để cân bằng lại sắc độ và độ ẩm.',
      ],
      avoid: 'Không dùng máy sấy tóc, bàn là hay phơi trực tiếp dưới nắng gắt.',
    },
    dry: {
      title: 'Phục hồi độ ẩm cho da thảo mộc',
      urgency: 'Bảo dưỡng định kỳ',
      summary:
        'Thiếu ẩm lâu ngày khiến da Veg-Tan bị xỉn màu và dễ nứt tại đường gấp.',
      steps: [
        'Phủi sạch bụi bằng bàn chải lông ngựa hoặc khăn khô mềm.',
        'Thoa một lớp sáp ong dưỡng ẩm mỏng, tập trung nhẹ ở phần gáy gập.',
        'Chờ 20 phút cho sáp ngấm rồi đánh bóng nhẹ tạo lớp màng bảo vệ.',
      ],
      avoid: 'Không dùng dầu thực vật nấu ăn hoặc kem dưỡng da tay người để thoa.',
    },
    mold: {
      title: 'Làm sạch mốc trên da Veg-Tan',
      urgency: 'Xử lý ngoài trời thoáng gió',
      summary:
        'Độ ẩm cao trên 75% dễ tạo lớp phấn mốc trắng trên bề mặt thảo mộc.',
      steps: [
        'Dùng bàn chải mềm quét sạch lớp mốc nổi trên bề mặt theo một chiều.',
        'Lau qua bằng khăn cotton thấm dung dịch nước sạch pha giấm táo 3:1 (vắt thật ráo).',
        'Để khô hoàn toàn ở nơi thoáng gió, sau đó dưỡng sáp ong và đặt kèm túi hút ẩm.',
      ],
      avoid: 'Không dùng cồn 70–90 độ vì cồn sẽ làm bạc màu nhuộm thảo mộc.',
    },
    stain: {
      title: 'Xử lý vết bẩn & trầy nhẹ trên Veg-Tan',
      urgency: 'Thao tác nhẹ tay',
      summary:
        'Vết xước nhẹ thực chất là một phần tạo nên nét cổ điển (Patina) của da mộc.',
      steps: [
        'Dùng gôm tẩy chuyên dụng (gôm bút chì trắng mềm) tẩy rất nhẹ vết bẩn khô.',
        'Với vết xước nông, chấm chút sáp ong lên đầu ngón tay và miết tròn nhẹ.',
        'Duy trì sử dụng bình thường để màu da tự hòa quyện sau 2–3 tuần.',
      ],
      avoid: 'Không chà mạnh bằng mặt nhám bọt biển hoặc chất tẩy rửa gia dụng.',
    },
  },
  epsom: {
    water: {
      title: 'Xử lý da Epsom dính nước mưa',
      urgency: 'Thấm khô đơn giản',
      summary:
        'Da hạt Epsom có lớp phủ bảo vệ nên khả năng kháng nước rất tốt.',
      steps: [
        'Lấy khăn mềm lau khô nước đọng trên bề mặt vân hạt và phần chỉ khâu.',
        'Mở hé ví ở nơi thoáng mát 2–3 giờ để hơi ẩm thoát ra hết.',
        'Kiểm tra phần nút bấm đồng và lau khô hoàn toàn.',
      ],
      avoid: 'Không ngâm nước hoặc cất ngay vào túi nilon khi ví còn ẩm.',
    },
    dry: {
      title: 'Dưỡng mềm nhẹ cho da vân hạt Epsom',
      urgency: '6 tháng / lần',
      summary:
        'Da Epsom cần lượng dưỡng ít hơn nhiều so với da mộc để không bị bít khe vân.',
      steps: [
        'Lau sạch bề mặt bằng khăn ẩm vắt kiệt nước rồi chờ khô tự nhiên.',
        'Lấy lượng sáp cực mỏng ra khăn cotton, thoa thật đều và nhẹ tay.',
        'Dùng bàn chải lông ngựa chải kỹ các khe hạt vân để không đọng cặn trắng.',
      ],
      avoid: 'Không bôi trực tiếp sáp đặc lên bề mặt vân nổi.',
    },
    mold: {
      title: 'Khử mốc bề mặt da Epsom',
      urgency: 'Làm sạch sớm',
      summary:
        'Mốc thường bám ở chỉ khâu và các khe vân hạt nếu cất trong tủ kín ẩm.',
      steps: [
        'Chải sạch kẽ vân hạt và đường chỉ bằng bàn chải lông mềm.',
        'Lau lại bằng khăn ẩm sạch, sau đó hong gió mát cho khô hoàn toàn.',
        'Cất trong túi vải cotton có đặt gói hút ẩm khi không dùng đến.',
      ],
      avoid: 'Không dùng dung dịch tẩy trắng hay nước lau kính có amoniac.',
    },
    stain: {
      title: 'Làm sạch vết bám trên da Epsom',
      urgency: 'Lau ngay khi mới dính',
      summary:
        'Nhờ lớp vân dập định hình, phần lớn vết bẩn bám trên Epsom chỉ nằm ở tầng bề mặt.',
      steps: [
        'Dùng khăn mềm thấm nước ấm pha một giọt xà phòng trung tính (pH nhẹ), vắt thật ráo.',
        'Chấm lau nhẹ vùng bám bẩn rồi lau lại ngay bằng khăn ẩm nước sạch.',
        'Thấm khô và để ví nghỉ nơi thoáng khí.',
      ],
      avoid: 'Không dùng acetone (nước tẩy móng tay) vì sẽ làm hỏng lớp phủ màu.',
    },
  },
  'pull-up': {
    water: {
      title: 'Chăm sóc da sáp Pull-Up gặp nước',
      urgency: 'Thấm khô tự nhiên',
      summary:
        'Da Pull-Up giàu dầu nên chịu nước khá tốt nhưng dễ sậm màu tạm thời chỗ ướt.',
      steps: [
        'Thấm hết nước bề mặt bằng khăn cotton sạch.',
        'Hong gió mát đến khi mảng sậm màu khô đều trở lại.',
        'Chải nhẹ bằng bàn chải lông ngựa để kích hoạt lại lớp sáp dầu tự nhiên.',
      ],
      avoid: 'Không hơ gần nguồn nhiệt cao khiến lớp sáp trong da bị chảy loang.',
    },
    dry: {
      title: 'Nạp dầu dưỡng cho da Pull-Up',
      urgency: '3–4 tháng / lần',
      summary:
        'Khi bề mặt hết bóng và xuất hiện các vệt bạc màu ở nếp gấp là lúc da cần dưỡng.',
      steps: [
        'Phủi sạch bụi, thoa một lớp sáp ong trộn dầu Jojoba đều khắp mặt ví.',
        'Để nghỉ 15 phút rồi dùng tay sạch hoặc khăn cotton xoa nhẹ tạo độ ấm.',
        'Chải đều bằng bàn chải lông ngựa để màu nâu trở nên sâu và mướt hơn.',
      ],
      avoid: 'Không dùng xi đánh giày dạng lỏng có chứa cồn.',
    },
    mold: {
      title: 'Xử lý mốc trên da sáp Pull-Up',
      urgency: 'Làm sạch & hong thoáng',
      summary:
        'Cần phân biệt giữa mốc thật (có mùi ẩm, dạng đốm xanh/trắng tơi) và hiện tượng “lại sáp” tự nhiên.',
      steps: [
        'Thử hơ ấm nhẹ bằng tay hoặc chải nhanh: nếu vệt trắng tan mất thì đó chỉ là sáp kết tinh (hoàn toàn tốt), không phải mốc.',
        'Nếu là mốc ẩm, chải sạch ngoài trời rồi lau nhẹ với khăn ẩm pha giấm loãng.',
        'Hong khô tự nhiên và dưỡng nhẹ lại lớp sáp mỏng.',
      ],
      avoid: 'Không nhầm lẫn lớp sáp bảo vệ tự nhiên kết tinh với nấm mốc rồi chà tẩy mạnh.',
    },
    stain: {
      title: 'Xóa vết trầy xước trên da Pull-Up',
      urgency: 'Khắc phục trong 10 giây',
      summary:
        'Đặc sản của da Pull-Up là khả năng “tự lành” các vết xước nhẹ nhờ lượng dầu bên trong.',
      steps: [
        'Dùng phần thịt đầu ngón tay sạch miết qua lại dọc theo vết xước để hơi ấm làm tan dầu sáp.',
        'Nếu vết xước sâu hơn, chấm một chút sáp ong lên đầu ngón tay và xoa tròn nhẹ.',
        'Đánh lại nhẹ nhàng bằng khăn cotton khô.',
      ],
      avoid: 'Không dùng nước tẩy rửa mạnh làm trôi hết lớp dầu đặc trưng của da.',
    },
  },
};
