export type QuestionType =
  | 'single'
  | 'multi'
  | 'truefalse'
  | 'short'
  | 'match'
  | 'order'
  | 'balance';

export interface CauHoi {
  type?: QuestionType;
  cauHoi: string;
  imageUrl?: string;
  shuffleOptions?: boolean;
  dapAn?: string[];
  dapAnDung?: number;
  dapAnDungMulti?: number[];
  statements?: { text: string; isTrue: boolean }[];
  shortAnswers?: string[];
  pairs?: { a: string; b: string }[];
  orderSteps?: string[];
  balanceEquation?: string;
  balanceCoefficients?: number[];
  giaiThich: string;
}

export interface KienThucKhoaHoc {
  linhVuc: string;
  tomTat: string;
  diemNhan: string[];
  phuongTrinh: string;
  giaiThichPhuongTrinh: string;
}

export interface TramDiSan {
  id: string; // '01' .. '12'
  soThuTu: number;
  cumId: 'cum-1' | 'cum-2' | 'cum-3';
  cum: string;
  ten: string;
  diaPhuong: string;
  anh: string;
  moTaNgan: string;
  tagline?: string;
  nghienCuuStem?: string;
  cauHoiKhamPha?: string;
  kienThuc: KienThucKhoaHoc;
  bangSoSanh?: {
    headers: string[];
    rows: string[][];
  };
  anhSoDo?: string;
  videoUrl?: string; // CHỈ có ở trạm có video
  video?: {
    youtubeId: string;
    tieuDe: string;
    thoiLuong: string;
  };
  autoplay?: boolean;
  chemFlip?: {
    front: string;
    back: string;
  }[];
  banCoBiet?: {
    tieuDe: string;
    noiDung: string;
  }[];
  cauHoi: CauHoi[];
}

export interface CumTram {
  id: 'cum-1' | 'cum-2' | 'cum-3';
  soThuTu: string;
  ten: string;
  chuDe: string;
  moTa: string;
  mauDau: string;
}

export interface DanhHieu {
  id: string;
  mocTram: number;
  ten: string;
  moTa: string;
}

export interface TeamMember {
  hoTen: string;
  vaiTro: string;
}

export interface HeroSlide {
  url: string;
  nhan: string;
}

export interface ProjectInfo {
  tenDuAn: string;
  tenPhu: string;
  khauHieu: string;
  anhBia: string;
  heroSlides: HeroSlide[];
  nhomThucHien: {
    tenNhom: string;
    donVi: string;
    gioiThieu: string;
    thanhVien: TeamMember[];
  };
}

export const PROJECT_INFO: ProjectInfo = {
  tenDuAn: 'HỘ CHIẾU DU LỊCH HÓA HỌC TỈNH NINH BÌNH',
  tenPhu: 'Bảo Tàng Khoa Học Số: Di Sản & Hóa Học',
  khauHieu: 'Khám phá di sản – Giải mã hóa học – Kết nối tri thức.',
  anhBia: '/src/assets/images/hero_trangan_sunrise_1795513151468.jpg',
  heroSlides: [
    { url: '/src/assets/images/hero_trangan_sunrise_1795513151468.jpg', nhan: 'Tràng An – Ninh Bình' },
    { url: '/src/assets/images/station_tamchuc_mountain_1795513152761.jpg', nhan: 'Tam Chúc – Ninh Bình' },
    { url: '/src/assets/images/station_cucphuong_forest_1795513153287.jpg', nhan: 'Cúc Phương – Ninh Bình' },
  ],
  nhomThucHien: {
    tenNhom: 'Nhóm Nghiên Cứu Hóa Học Di Sản & Tri Thức',
    donVi: 'Dự án Hộ chiếu Du lịch Hóa học Tỉnh Ninh Bình',
    gioiThieu:
      'Dự án kết hợp giữa bảo tồn di sản văn hóa – thiên nhiên tỉnh Ninh Bình với giáo dục hóa học hiện đại thông qua mô hình hộ chiếu số tương tác.',
    thanhVien: [
      { hoTen: 'Thành viên 01 (Cập nhật họ tên)', vaiTro: 'Nghiên cứu nội dung Hóa vô cơ & Khoáng vật' },
      { hoTen: 'Thành viên 02 (Cập nhật họ tên)', vaiTro: 'Thiết kế hệ thống QR & Bảo tàng số' },
      { hoTen: 'Giáo viên hướng dẫn (Cập nhật họ tên)', vaiTro: 'Cố vấn chuyên môn Hóa học' },
    ],
  },
};

export const CLUSTERS: CumTram[] = [
  {
    id: 'cum-1',
    soThuTu: 'Cụm 01',
    ten: 'CỤM I — MẬT MÃ CỦA VẬT CHẤT',
    chuDe: 'Hóa học vô cơ và khoáng vật',
    moTa: 'Khám phá thạch anh SiO₂, đá vôi CaCO₃, dung dịch nước và hợp kim đồng truyền thống.',
    mauDau: '#137A6F',
  },
  {
    id: 'cum-2',
    soThuTu: 'Cụm 02',
    ten: 'CỤM II — MẬT MÃ CỦA CẤU TRÚC',
    chuDe: 'Hóa học cấu trúc và vật liệu',
    moTa: 'Nghiên cứu cấu trúc Protein tơ lụa, Cellulose sợi cói, Tinh bột hạt gạo và mạng tinh thể ion NaCl.',
    mauDau: '#B07A1C',
  },
  {
    id: 'cum-3',
    soThuTu: 'Cụm 03',
    ten: 'CỤM III — MẬT MÃ CỦA SỰ CHUYỂN HÓA',
    chuDe: 'Hóa học ứng dụng và môi trường',
    moTa: 'Khám phá enzyme nước mắm, hấp phụ rừng ngập mặn Xuân Thủy, quang hợp rừng Cúc Phương và silicate gốm Bồ Bát.',
    mauDau: '#1F6F8B',
  },
];

export const DANH_HIEU: DanhHieu[] = [
  {
    id: 'explorer',
    mocTram: 3,
    ten: 'Nhà thám hiểm',
    moTa: 'Hoàn thành 3/12 trạm di sản đầu tiên trên hành trình khoa học.',
  },
  {
    id: 'young-scientist',
    mocTram: 6,
    ten: 'Nhà khoa học trẻ',
    moTa: 'Hoàn thành 6/12 trạm, làm chủ kiến thức liên môn Địa chất – Sinh – Hóa.',
  },
  {
    id: 'heritage-ambassador',
    mocTram: 12,
    ten: 'Đại sứ di sản',
    moTa: 'Chinh phục trọn vẹn 12/12 con dấu của Bảo tàng Khoa học Số.',
  },
];

export const STATIONS: TramDiSan[] = [
  // =========================================================================
  // CỤM I — MẬT MÃ CỦA VẬT CHẤT (Hóa học vô cơ và khoáng vật)
  // =========================================================================
  {
    id: '01',
    soThuTu: 1,
    cumId: 'cum-1',
    cum: 'Cụm I — Mật mã của vật chất',
    ten: 'TRẠM 01 – NÚI NGĂM: BÍ MẬT TRONG LÒNG ĐÁ',
    diaPhuong: 'Khu du lịch sinh thái Núi Ngăm, Thanh Liêm, Hà Nam',
    anh: '/src/assets/images/station_tamchuc_mountain_1795513152761.jpg',
    moTaNgan: 'Ngọn núi đá trầm tích đứng bên dòng sông Đáy, lưu giữ thạch anh SiO₂ và các khoáng vật phong hóa qua hàng trăm triệu năm.',
    tagline: 'Mỗi viên đá là một kho tàng tri thức hóa học, lưu giữ những dấu ấn của thiên nhiên qua thời gian.',
    nghienCuuStem: 'Thích hợp học tập ngoài trời về địa chất, khoáng vật, phong hóa và phản ứng hóa học của oxide acid.',
    cauHoiKhamPha: 'Tại sao thạch anh (SiO₂) lại rất bền vững trước hầu hết các loại axit thông thường nhưng lại phản ứng được với dung dịch base mạnh?',
    kienThuc: {
      linhVuc: 'Hóa học vô cơ & Khoáng vật',
      tomTat: 'Núi Ngăm cấu tạo chủ yếu từ thạch anh (SiO₂) và đá vôi trầm tích. Silicon dioxide là oxide acid, thể hiện qua tính chất phản ứng với dung dịch base hoặc oxide base tạo thành muối silicate.',
      diemNhan: [
        'Silicon dioxide (SiO₂) thuộc loại oxide acid, khối lượng mol M = 60,08 g/mol.',
        'Số oxi hóa của Si là +4, của O là -2 trong mạng tinh thể cộng hóa trị bền vững.',
        'Ứng dụng rộng rãi trong sản xuất thủy tinh, gốm sứ và vật liệu quang học.',
      ],
      phuongTrinh: 'SiO₂ + 2NaOH —(Nung nóng)→ Na₂SiO₃ + H₂O',
      giaiThichPhuongTrinh: 'Phản ứng chứng minh tính oxide acid của SiO₂ khi tác dụng với kiềm nóng chảy hoặc đặc nóng.',
    },
    bangSoSanh: {
      headers: ['Thông số / Đặc tính', 'Giá trị chi tiết', 'Ý nghĩa khoa học'],
      rows: [
        ['Công thức hóa học', 'SiO₂ (Silicon dioxide)', 'Oxide acid chủ đạo trong thạch anh'],
        ['Khối lượng mol', 'M = 60,08 g/mol', 'Tính toán định lượng thành phần'],
        ['Số oxi hóa', 'Si (+4), O (-2)', 'Đặc trưng hợp chất oxide bền vững'],
        ['Trạng thái & Mạng tinh thể', 'Chất rắn, mạng tinh thể cộng hóa trị', 'Cứng, khó nóng chảy, rất ít tan'],
        ['Ứng dụng thực tế', 'Thủy tinh, gốm sứ, vật liệu quang học', 'Vật liệu công nghệ cao và đời sống'],
      ],
    },
    chemFlip: [
      { front: 'Thành phần hóa học của thạch anh?', back: 'SiO₂ (Silicon dioxide), cấu trúc mạng tinh thể cộng hóa trị bền vững.' },
      { front: 'Vì sao SiO₂ là oxide acid?', back: 'Vì SiO₂ phản ứng với base mạnh hoặc oxide base ở nhiệt độ cao tạo muối silicate.' },
      { front: 'Ứng dụng chủ yếu của SiO₂?', back: 'Sản xuất thủy tinh, gốm sứ, vật liệu xây dựng và linh kiện quang học.' },
    ],
    banCoBiet: [
      { tieuDe: 'Độ cứng thang Mohs', noiDung: 'Thạch anh có độ cứng 7 trên thang Mohs, có thể làm trầy xước thủy tinh thông thường.' },
      { tieuDe: 'Thạch anh vs Thủy tinh', noiDung: 'Thạch anh là tinh thể có trật tự hình học hoàn hảo, trong khi thủy tinh là chất rắn vô định hình.' },
    ],
    cauHoi: [
      {
        cauHoi: 'Thành phần hóa học chính của khoáng vật thạch anh là gì?',
        dapAn: ['Sodium chloride NaCl', 'Silicon dioxide SiO₂', 'Calcium carbonate CaCO₃', 'Iron(III) oxide Fe₂O₃'],
        dapAnDung: 1,
        giaiThich: 'Thạch anh tự nhiên cấu tạo chủ yếu từ hợp chất silicon dioxide (SiO₂).',
      },
      {
        cauHoi: 'Phản ứng nào sau đây thể hiện tính oxide acid của Silicon dioxide (SiO₂)?',
        dapAn: [
          'SiO₂ + 4HCl → SiCl₄ + 2H₂O',
          'SiO₂ + H₂O → H₂SiO₃',
          'SiO₂ + 2NaOH → Na₂SiO₃ + H₂O (hoặc kiềm chảy)',
          'SiO₂ + H₂SO₄ → SiSO₄ + H₂O',
        ],
        dapAnDung: 2,
        giaiThich: 'SiO₂ không phản ứng với nước hay axit thông thường (trừ HF), nhưng phản ứng với dung dịch kiềm đặc hoặc kiềm nóng chảy tạo silicate.',
      },
      {
        cauHoi: 'Nung hỗn hợp gồm SiO₂ và Na₂CO₃ ở nhiệt độ cao sẽ giải phóng khí nào?',
        dapAn: ['Khí H₂', 'Khí O₂', 'Khí Cl₂', 'Khí CO₂'],
        dapAnDung: 3,
        giaiThich: 'Phương trình: SiO₂ + Na₂CO₃ —(Nhiệt độ)→ Na₂SiO₃ + CO₂↑, giải phóng khí carbon dioxide.',
      },
    ],
  },
  {
    id: '02',
    soThuTu: 2,
    cumId: 'cum-1',
    cum: 'Cụm I — Mật mã của vật chất',
    ten: 'TRẠM 02 – TRÀNG AN: BÍ ẨN MIỀN DI SẢN ĐÁ VÔI',
    diaPhuong: 'Di sản thế giới UNESCO, Hoa Lư, Ninh Bình',
    anh: '/src/assets/images/station_karst_cave_1795513152972.jpg',
    moTaNgan: 'Quần thể di sản thế giới với 5 triệu năm địa mạo karst, hang động xuyên thủy và hệ thống thạch nhũ kiến tạo bởi phản ứng thuận nghịch.',
    tagline: 'Hóa học kiến tạo kỳ quan – Thiên nhiên lưu giữ di sản.',
    nghienCuuStem: 'Khám phá 5 triệu năm địa mạo karst, bao gồm Cố đô Hoa Lư, Tràng An – Tam Cốc – Bích Động và rừng đặc dụng Hoa Lư.',
    cauHoiKhamPha: 'Quá trình hóa học nào diễn ra liên tục hàng triệu năm để vừa tạo ra các hang động kỳ vĩ vừa kiến tạo nên hệ thống thạch nhũ lấp lánh?',
    kienThuc: {
      linhVuc: 'Hóa học vô cơ & Địa mạo Karst',
      tomTat: 'Đá vôi có thành phần chính là Calcium carbonate (CaCO₃), muối carbonate ít tan. Dưới tác dụng của nước mưa chứa CO₂, phản ứng thuận tạo Ca(HCO₃)₂ làm mài mòn đá vôi thành hang động; phản ứng nghịch kết tủa lại CaCO₃ tạo thạch nhũ.',
      diemNhan: [
        'Calcium carbonate (CaCO₃), M = 100,09 g/mol, gồm ion Ca²⁺ và CO₃²⁻.',
        'Phản ứng thuận nghịch giải thích sự hình thành hang động và thạch nhũ trong vùng karst.',
        'Di sản hỗn hợp thế giới Tràng An là phòng thí nghiệm tự nhiên hoàn hảo cho học tập hóa học và địa lý.',
      ],
      phuongTrinh: 'CaCO₃ + CO₂ + H₂O ⇌ Ca(HCO₃)₂',
      giaiThichPhuongTrinh: 'Chiều thuận hòa tan đá vôi tạo hang động; chiều nghịch giải phóng CO₂ kết tủa thạch nhũ.',
    },
    bangSoSanh: {
      headers: ['Thông số / Đặc tính', 'Giá trị chi tiết', 'Ý nghĩa khoa học'],
      rows: [
        ['Công thức hóa học', 'CaCO₃ (Calcium carbonate)', 'Muối carbonate phổ biến'],
        ['Khối lượng mol', 'M = 100,09 g/mol', 'Tính toán định lượng thành phần'],
        ['Thành phần ion', 'Ca²⁺ và CO₃²⁻', 'Đặc trưng cấu trúc ion trong mạng tinh thể'],
        ['Tính chất hóa học', 'Tác dụng với acid, nhiệt phân, hòa tan', 'Cơ chế phong hóa karst'],
      ],
    },
    videoUrl: 'https://www.youtube.com/watch?v=M7lc1UVf-VE',
    video: {
      youtubeId: 'M7lc1UVf-VE',
      tieuDe: 'Cơ chế hóa học hình thành hang động đá vôi Tràng An',
      thoiLuong: '04:20',
    },
    chemFlip: [
      { front: 'Thành phần chủ yếu của đá vôi?', back: 'Calcium carbonate (CaCO₃) với ion Ca²⁺ và CO₃²⁻.' },
      { front: 'Phản ứng tạo hang động karst?', back: 'CaCO₃ + CO₂ + H₂O ⇌ Ca(HCO₃)₂ (hòa tan đá vôi thành dung dịch tan).' },
      { front: 'Cơ chế hình thành thạch nhũ?', back: 'Dung dịch Ca(HCO₃)₂ nhỏ giọt, mất CO₂ và bay hơi, kết tủa lại CaCO₃.' },
    ],
    banCoBiet: [
      { tieuDe: 'Nhũ đá và Măng đá', noiDung: 'Nhũ đá mọc từ trần xuống do nước nhỏ giọt kết tủa, măng đá mọc từ dưới nền lên khi giọt nước rơi xuống.' },
      { tieuDe: 'Vỏ trứng và Đá vôi', noiDung: 'Cả vỏ trứng gia cầm và đá vôi đều có thành phần chính là CaCO₃, dễ sủi bọt khi gặp giấm ăn (acetic acid).' },
    ],
    cauHoi: [
      {
        cauHoi: 'Thành phần chủ yếu của đá vôi ở Tràng An là gì?',
        dapAn: ['Sodium chloride NaCl', 'Calcium carbonate CaCO₃', 'Silicon dioxide SiO₂', 'Copper(II) sulfate CuSO₄'],
        dapAnDung: 1,
        giaiThich: 'Đá vôi có thành phần hóa học chính là canxi cacbonat (CaCO₃).',
      },
      {
        cauHoi: 'Quá trình chủ yếu tạo nên hệ thống hang động xuyên thủy ở Tràng An là gì?',
        dapAn: [
          'Đá vôi bị đóng băng và nứt vỡ do băng hà',
          'Đá vôi phản ứng trực tiếp với khí nitrogen N₂',
          'Đá vôi bị hòa tan bởi nước mưa chứa khí CO₂ tạo dung dịch tan',
          'Đá vôi bị cháy dưới nhiệt độ cao của dung nham',
        ],
        dapAnDung: 2,
        giaiThich: 'Nước mưa hòa tan CO₂ tạo axit yếu H₂CO₃, chuyển hóa CaCO₃ không tan thành Ca(HCO₃)₂ tan trong nước.',
      },
      {
        cauHoi: 'Nước chứa Ca(HCO₃)₂ nhỏ xuống trần hang, khi CO₂ bay bớt đi sẽ gây ra hiện tượng gì?',
        dapAn: [
          'CaCO₃ kết tủa dần tạo thành thạch nhũ và măng đá',
          'Nước biến thành dung dịch axit mạnh',
          'Đá vôi tiếp tục bị khoét sâu thêm',
          'Tạo ra khí độc chlorine',
        ],
        dapAnDung: 0,
        giaiThich: 'Phản ứng theo chiều nghịch, giải phóng CO₂ và kết tủa lại CaCO₃ rắn.',
      },
    ],
  },
  {
    id: '03',
    soThuTu: 3,
    cumId: 'cum-1',
    cum: 'Cụm I — Mật mã của vật chất',
    ten: 'TRẠM 03 – TAM CHÚC: GIẢI MÃ BÍ MẬT CỦA NƯỚC',
    diaPhuong: 'Quần thể du lịch Tam Chúc, Kim Bảng, Hà Nam',
    anh: '/src/assets/images/station_tamchuc_mountain_1795513152761.jpg',
    moTaNgan: 'Lòng chảo Karst ngập nước Tam Chúc gắn với cấu trúc phân cực của phân tử H₂O, thang pH và các ion khoáng chất tự nhiên.',
    tagline: 'Hiểu từng giọt nước – Gìn giữ vẻ đẹp thiên nhiên.',
    nghienCuuStem: 'Nghiên cứu cấu trúc phân cực phân tử nước, thang pH và các ion khoáng chất hòa tan trong thủy văn hồ tự nhiên.',
    cauHoiKhamPha: 'Tại sao phân tử nước (H₂O) lại có dạng hình học góc 104,5° và tính phân cực mạnh, tạo nền tảng cho sự sống và dung môi vạn năng?',
    kienThuc: {
      linhVuc: 'Hóa học dung dịch & Thủy văn học',
      tomTat: 'Nước (H₂O) có cấu tạo phân cực, góc liên kết 104,5°, tạo liên kết hydrogen giữa các phân tử. Thang pH (-log[H⁺]) đánh giá độ acid/base của dung dịch. Nước tự nhiên chứa các ion Ca²⁺, Mg²⁺ gây tính cứng và các ion khoáng thiết yếu.',
      diemNhan: [
        'Phân tử H₂O phân cực mạnh, là dung môi hòa tan tuyệt vời cho nhiều chất điện ly.',
        'Thang pH từ 0 đến 14 xác định môi trường acid (pH < 7), trung tính (pH = 7), base (pH > 7).',
        'Ion Ca²⁺ và Mg²⁺ trong nước tự nhiên tạo độ cứng, khi đun nóng sinh ra kết tủa CaCO₃ hoặc MgCO₃.',
      ],
      phuongTrinh: 'Ca(HCO₃)₂ —(Nhiệt độ)→ CaCO₃↓ + CO₂↑ + H₂O',
      giaiThichPhuongTrinh: 'Phản ứng nhiệt phân loại bỏ tính cứng tạm thời của nước, tạo cặn trắng canxi carbonate.',
    },
    bangSoSanh: {
      headers: ['Đại lượng / Chỉ tiêu', 'Khoảng giá trị / Bản chất', 'Ý nghĩa khoa học'],
      rows: [
        ['Cấu tạo phân tử H₂O', 'Góc liên kết 104,5°, phân cực', 'Tạo liên kết hydrogen, nhiệt dung riêng cao'],
        ['Thang pH dung dịch', 'pH = -log[H⁺] (0 đến 14)', 'Đánh giá nồng độ ion H⁺ trong nước'],
        ['Độ cứng của nước', 'Do ion Ca²⁺ và Mg²⁺ gây ra', 'Ảnh hưởng đến sinh hoạt và công nghiệp'],
      ],
    },
    anhSoDo: '/src/assets/images/station_tamchuc_mountain_1795513152761.jpg',
    chemFlip: [
      { front: 'Cấu tạo phân cực của phân tử H₂O?', back: 'Góc liên kết 104,5°, có momen lưỡng cực và tạo liên kết hydrogen mạnh mẽ.' },
      { front: 'Ý nghĩa thang pH trong nước?', back: 'pH = -log[H⁺], cho biết độ acid (pH < 7), trung tính (pH = 7) hoặc base (pH > 7).' },
      { front: 'Ion gây độ cứng nước tự nhiên?', back: 'Ion Ca²⁺ và Mg²⁺ hòa tan từ đất đá vôi xung quanh.' },
    ],
    banCoBiet: [
      { tieuDe: 'Nước tự nhiên dẫn điện', noiDung: 'Nước tinh khiết dẫn điện kém, nhưng nước tự nhiên chứa các ion khoáng hòa tan (Na⁺, Ca²⁺, Cl⁻) dẫn điện rất tốt.' },
      { tieuDe: 'Chất chỉ thị màu tự nhiên', noiDung: 'Dịch chiết bắp cải tím chứa anthocyanin đổi màu linh hoạt theo pH (đỏ ở acid, xanh ở trung tính, vàng/xanh đậm ở base).' },
    ],
    cauHoi: [
      {
        cauHoi: 'Ở 25°C, dung dịch nước có giá trị pH = 6 thuộc loại môi trường nào?',
        dapAn: ['Môi trường kiềm (base)', 'Môi trường axit', 'Môi trường trung tính', 'Môi trường muối trung hòa'],
        dapAnDung: 1,
        giaiThich: 'Ở 25°C, dung dịch có pH < 7 thuộc môi trường axit (nồng độ [H⁺] > 10⁻⁷ M).',
      },
      {
        cauHoi: 'Những ion nào chủ yếu gây nên tính cứng tạm thời của nước tự nhiên vùng đá vôi?',
        dapAn: ['Na⁺ và K⁺', 'Cl⁻ và SO₄²⁻', 'Ca²⁺ và Mg²⁺', 'Fe²⁺ và Cu²⁺'],
        dapAnDung: 2,
        giaiThich: 'Tính cứng tạm thời do các ion Ca²⁺, Mg²⁺ và HCO₃⁻ gây ra.',
      },
      {
        cauHoi: 'Khi đun nóng nước chứa nhiều ion Ca(HCO₃)₂ sẽ xuất hiện hiện tượng tạo cặn trắng có công thức là gì?',
        dapAn: ['CaCO₃', 'CaO', 'CaCl₂', 'Ca(OH)₂'],
        dapAnDung: 0,
        giaiThich: 'Phương trình nhiệt phân: Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O.',
      },
    ],
  },
  {
    id: '04',
    soThuTu: 4,
    cumId: 'cum-1',
    cum: 'Cụm I — Mật mã của vật chất',
    ten: 'TRẠM 04 – ĐÚC ĐỒNG TỐNG XÁ: GIẢI MÃ KIM LOẠI Cu VÀ HỢP KIM ĐỒNG',
    diaPhuong: 'Làng nghề đúc đồng truyền thống Tống Xá, Ý Yên, Nam Định',
    anh: '/src/assets/images/station_tongxa_bronze_1795513153170.jpg',
    moTaNgan: 'Tinh hoa luyện kim hơn 900 năm tuổi với cấu trúc mạng tinh thể kim loại Cu, hiện tượng lệch mạng và hợp kim đồng thiếc, đồng thau.',
    tagline: 'Hiểu bản chất kim loại – Khám phá bí mật hợp kim – Gìn giữ tinh hoa làng nghề Việt.',
    nghienCuuStem: 'Tìm hiểu cấu trúc mạng tinh thể kim loại, hiện tượng lệch mạng và cơ chế luyện kim hợp kim đồng thanh, đồng thau.',
    cauHoiKhamPha: 'Tại sao nghệ nhân phải phối trộn đồng với kim loại khác như thiếc (Sn) hoặc kẽm (Zn) thay vì chỉ sử dụng đồng nguyên chất để đúc chuông và tượng?',
    kienThuc: {
      linhVuc: 'Khoa học vật liệu & Luyện kim',
      tomTat: 'Đồng (Cu) là kim loại chuyển tiếp, dẻo, dẫn điện và dẫn nhiệt tốt. Khi pha trộn với thiếc (Sn) tạo đồng thanh (Bronze) hoặc kẽm (Zn) tạo đồng thau (Brass), các nguyên tử khác kích thước gây biến dạng mạng tinh thể, cản trở sự dịch chuyển của lệch mạng làm hợp kim cứng hơn đồng nguyên chất nhiều lần.',
      diemNhan: [
        'Kim loại Cu tác dụng với oxygen khi đun nóng tạo oxide CuO màu đen.',
        'Hợp kim đồng – thiếc (Cu-Sn) có độ chảy loãng cao, độ bền lớn và âm thanh vang.',
        'Sự khác biệt về kích thước nguyên tử trong mạng tinh thể tạo nên độ cứng vượt trội của hợp kim.',
      ],
      phuongTrinh: '2Cu (rắn) + O₂ (khí) —(Nhiệt độ)→ 2CuO (rắn, đen)',
      giaiThichPhuongTrinh: 'Phản ứng oxi hóa kim loại đồng ở nhiệt độ cao tạo đồng(II) oxide.',
    },
    bangSoSanh: {
      headers: ['Vật liệu kim loại', 'Thành phần hóa học', 'Độ cứng & Nhiệt độ nóng chảy', 'Ứng dụng truyền thống'],
      rows: [
        ['Đồng nguyên chất (Cu)', 'Cu (100%)', 'Mềm, dẻo, nóng chảy ~1085°C', 'Dây dẫn điện, linh kiện'],
        ['Đồng thanh (Bronze)', 'Hợp kim Cu và Sn', 'Cứng hơn, dễ đúc, nóng chảy thấp hơn', 'Đúc chuông, đỉnh đồng, tượng mỹ nghệ'],
        ['Đồng thau (Brass)', 'Hợp kim Cu và Zn', 'Cứng, bền, sáng bóng, dễ gia công', 'Đồ thờ, nhạc cụ, chi tiết cơ khí'],
      ],
    },
    videoUrl: 'https://www.youtube.com/watch?v=M7lc1UVf-VE',
    video: {
      youtubeId: 'M7lc1UVf-VE',
      tieuDe: 'Bí quyết luyện kim hợp kim đồng thanh tại làng nghề Tống Xá',
      thoiLuong: '04:30',
    },
    chemFlip: [
      { front: 'Thành phần chính của hợp kim đồng thiếc?', back: 'Đồng (Cu) kết hợp với Thiếc (Sn) giúp hạ nhiệt độ nóng chảy và tăng độ cứng.' },
      { front: 'Phản ứng của Cu khi đun nóng trong không khí?', back: '2Cu + O₂ → 2CuO (tạo lớp oxide màu đen bảo vệ bề mặt).' },
      { front: 'Vì sao hợp kim đồng cứng hơn đồng nguyên chất?', back: 'Nguyên tử khác kích thước cản trở sự dịch chuyển của các lớp mạng tinh thể (lệch mạng).' },
    ],
    banCoBiet: [
      { tieuDe: 'Lớp gỉ Patina bảo vệ đồng', noiDung: 'Tượng Nữ thần Tự do có màu xanh ngọc đặc trưng do lớp gỉ đồng basic copper carbonate hình thành qua nhiều năm.' },
      { tieuDe: 'Bí mật trống đồng Đông Sơn', noiDung: 'Tỷ lệ pha đồng – thiếc – chì hoàn hảo giúp trống đồng có âm vang trầm hùng và bền vững qua hàng thiên niên kỷ.' },
    ],
    cauHoi: [
      {
        cauHoi: 'Hợp kim "đồng thanh" truyền thống dùng để đúc chuông, đỉnh đồng và tượng nghệ thuật có thành phần gồm những kim loại nào?',
        dapAn: ['Sắt và Cacbon', 'Đồng (Cu) và Thiếc (Sn)', 'Nhôm và Magie', 'Vàng và Bạc'],
        dapAnDung: 1,
        giaiThich: 'Đồng thanh (Bronze) là hợp kim chủ đạo giữa đồng và thiếc.',
      },
      {
        cauHoi: 'Khi nung nóng kim loại đồng (Cu) ngoài không khí dư, phản ứng hóa học xảy ra tạo thành chất rắn có màu gì?',
        dapAn: ['Chất rắn màu trắng sáng', 'Chất rắn màu vàng óng', 'Chất rắn CuO màu đen', 'Chất rắn màu đỏ gạch'],
        dapAnDung: 2,
        giaiThich: 'Phương trình: 2Cu + O₂ —(Nhiệt độ)→ 2CuO (đồng(II) oxide màu đen).',
      },
      {
        cauHoi: 'Giải thích vì sao hợp kim đồng lại cứng và bền hơn so với đồng nguyên chất?',
        dapAn: [
          'Các nguyên tử kim loại khác kích thước làm biến dạng mạng tinh thể, cản trở chuyển động lệch mạng',
          'Vì hợp kim chứa nước bên trong',
          'Vì hợp kim được làm lạnh đột ngột bằng nitơ lỏng',
          'Vì đồng nguyên chất không có liên kết hóa học',
        ],
        dapAnDung: 0,
        giaiThich: 'Sự có mặt của nguyên tử lạ làm xô lệch mạng tinh thể, ngăn cản các lớp nguyên tử trượt lên nhau.',
      },
    ],
  },

  // =========================================================================
  // CỤM II — MẬT MÃ CỦA CẤU TRÚC (Hóa học cấu trúc và vật liệu)
  // =========================================================================
  {
    id: '05',
    soThuTu: 5,
    cumId: 'cum-2',
    cum: 'Cụm II — Mật mã của cấu trúc',
    ten: 'Đầm Vân Long – Đất ngập nước nội địa',
    diaPhuong: 'Gia Viễn, Ninh Bình',
    anh: '/src/assets/images/hero_trangan_sunrise_1795513151468.jpg',
    moTaNgan: 'Khu bảo tồn thiên nhiên đất ngập nước với hệ sinh thái lọc tự nhiên, hấp thụ nitrat và photphat.',
    tagline: 'Bộ lọc sinh học khổng lồ và sinh cảnh nguyên sơ của các loài động vật đặc hữu.',
    kienThuc: {
      linhVuc: 'Sinh thái học & Chu trình dinh dưỡng',
      tomTat: 'Đầm Vân Long hoạt động như một bộ lọc sinh học tự nhiên, nơi thực vật thủy sinh hấp thụ các ion NO₃⁻ và PO₄³⁻ dư thừa để nuôi dưỡng hệ sinh thái.',
      diemNhan: [
        'Thực vật thủy sinh hấp thu chất dinh dưỡng dư thừa và giải phóng oxy hòa tan (DO).',
        'Là sinh cảnh trọng yếu bảo tồn loài Voọc mông trắng quý hiếm.',
      ],
      phuongTrinh: '6CO₂ + 6H₂O —(Ánh sáng, Diệp lục)→ C₆H₁₂O₆ + 6O₂↑',
      giaiThichPhuongTrinh: 'Quá trình quang hợp của thực vật thủy sinh bổ sung oxy hòa tan trực tiếp vào nước.',
    },
    chemFlip: [
      { front: 'Bộ lọc sinh học', back: 'Thực vật hấp thụ ion NO₃⁻ và PO₄³⁻ giúp làm sạch nước.' },
      { front: 'Chỉ số DO', back: 'Lượng oxy hòa tan trong nước quyết định sự sinh trưởng của sinh vật.' },
    ],
    banCoBiet: [
      { tieuDe: 'Phim trường Kong', noiDung: 'Nơi đây từng là bối cảnh quay phim bom tấn Hollywood.' },
    ],
    cauHoi: [
      {
        cauHoi: 'Vai trò chính của thực vật thủy sinh trong đầm là gì?',
        dapAn: ['Tăng độc tố', 'Hấp thụ chất dinh dưỡng dư và giải phóng O₂', 'Làm đục nước', 'Biến nước ngọt thành mặn'],
        dapAnDung: 1,
        giaiThich: 'Thực vật thủy sinh làm sạch nước và cung cấp oxy hòa tan.',
      },
    ],
  },
  {
    id: '06',
    soThuTu: 6,
    cumId: 'cum-2',
    cum: 'Cụm II — Mật mã của cấu trúc',
    ten: 'Tam Cốc – Hang Múa: Quang học & Đỉnh Karst',
    diaPhuong: 'Hoa Lư, Ninh Bình',
    anh: '/src/assets/images/station_karst_cave_1795513152972.jpg',
    moTaNgan: 'Sự giao thoa giữa ánh sáng, khúc xạ trên sông Ngô Đồng và đặc điểm thực vật chịu hạn trên đỉnh Karst.',
    tagline: 'Khám phá định luật quang học phản xạ – khúc xạ và sự thích nghi sinh học.',
    kienThuc: {
      linhVuc: 'Vật lý quang học & Sinh học thích nghi',
      tomTat: 'Mặt nước sông Ngô Đồng phản xạ ánh sáng tạo ảnh đối xứng sắc nét; thực vật trên đỉnh Hang Múa có lớp cutin bảo vệ chống mất nước.',
      diemNhan: [
        'Định luật phản xạ ánh sáng (góc tới bằng góc phản xạ).',
        'Lớp sáp cutin trên lá giúp thực vật chịu hạn trên núi đá vôi.',
      ],
      phuongTrinh: 'n₁ · sin(i) = n₂ · sin(r)',
      giaiThichPhuongTrinh: 'Định luật khúc xạ ánh sáng khi truyền qua các môi trường trong suốt.',
    },
    chemFlip: [
      { front: 'Phản xạ ánh sáng', back: 'Góc tới bằng góc phản xạ tạo ảnh soi bóng núi non.' },
      { front: 'Lớp sáp cutin', back: 'Giảm thiểu sự thoát hơi nước của thực vật vùng khô hạn.' },
    ],
    banCoBiet: [
      { tieuDe: 'Mùa lúa chín', noiDung: 'Tháng 5 rực rỡ sắc vàng dọc hai bên bờ sông Ngô Đồng.' },
    ],
    cauHoi: [
      {
        cauHoi: 'Vì sao mặt sông yên lặng soi bóng rõ rệt dãy núi?',
        dapAn: ['Do phản xạ gương trên mặt nước phẳng', 'Do nhiễm điện', 'Do lực hấp dẫn', 'Do phát quang'],
        dapAnDung: 0,
        giaiThich: 'M mặt nước phẳng phản xạ đều các tia sáng từ cảnh vật.',
      },
    ],
  },
  {
    id: '07',
    soThuTu: 7,
    cumId: 'cum-2',
    cum: 'Cụm II — Mật mã của cấu trúc',
    ten: 'Vườn Quốc gia Cúc Phương',
    diaPhuong: 'Nho Quan, Ninh Bình',
    anh: '/src/assets/images/station_cucphuong_forest_1795513153287.jpg',
    moTaNgan: 'Bảo tàng sống về đa dạng sinh học rừng mưa nhiệt đới trên núi đá vôi và chu trình sinh địa hóa.',
    tagline: 'Cấu trúc tầng tán phức hợp và chu trình dinh dưỡng khép kín.',
    kienThuc: {
      linhVuc: 'Sinh học bảo tồn & Cấu trúc rừng',
      tomTat: 'Rừng nguyên sinh phân tầng rõ rệt tối ưu hóa ánh sáng; vi sinh vật đất phân giải lá rụng thành khoáng chất nuôi cây.',
      diemNhan: [
        'Cấu trúc 4-5 tầng tán rừng tạo ổ sinh thái đa dạng.',
        'Vi sinh vật khoáng hóa chất hữu cơ trả lại dinh dưỡng cho đất.',
      ],
      phuongTrinh: 'Chất hữu cơ + O₂ —(Vi sinh vật)→ CO₂ + H₂O + Khoáng chất',
      giaiThichPhuongTrinh: 'Quá trình phân giải sinh học khép kín chu trình nguyên tố trong tự nhiên.',
    },
    chemFlip: [
      { front: 'Rễ bạnh vè', back: 'Giúp cây cổ thụ vững chắc trên tầng đất vôi mỏng.' },
      { front: 'Sinh vật phân giải', back: 'Chuyển hóa rác hữu cơ thành muối khoáng cho cây.' },
    ],
    banCoBiet: [
      { tieuDe: 'Mùa bướm', noiDung: 'Hàng triệu cánh bướm rợp trời đầu mùa hè.' },
    ],
    cauHoi: [
      {
        cauHoi: 'Nhóm sinh vật nào biến đổi lá rụng thành chất khoáng?',
        dapAn: ['Sinh vật phân giải (nấm, vi khuẩn)', 'Động vật ăn thịt', 'Cây ký sinh', 'Chim di cư'],
        dapAnDung: 0,
        giaiThich: 'Nấm và vi khuẩn hoại sinh khoáng hóa chất hữu cơ.',
      },
    ],
  },
  {
    id: '08',
    soThuTu: 8,
    cumId: 'cum-2',
    cum: 'Cụm II — Mật mã của cấu trúc',
    ten: 'Làng sơn mài Cát Đằng',
    diaPhuong: 'Ý Yên, Nam Định',
    anh: '/src/assets/images/station_tongxa_bronze_1795513153170.jpg',
    moTaNgan: 'Nghệ thuật polyme tự nhiên từ nhựa sơn ta, khô cứng nhờ phản ứng trùng hợp xúc tác enzyme laccase trong phòng ẩm.',
    tagline: 'Hóa học polyme tự nhiên và phản ứng xúc tác enzyme trong nghệ thuật sơn mài.',
    kienThuc: {
      linhVuc: 'Hóa học hữu cơ & Polyme tự nhiên',
      tomTat: 'Nhựa sơn ta chứa urushiol đóng rắn khi được ủ ở độ ẩm cao (75–85%). Enzyme laccase xúc tác phản ứng oxi hóa – trùng hợp tạo mạng lưới polyme bền vững.',
      diemNhan: [
        'Sơn ta cần môi trường ẩm để enzyme laccase hoạt động.',
        'Màng sơn đóng rắn có độ bóng sâu, chống thấm và bền bỉ.',
      ],
      phuongTrinh: 'n Urushiol + O₂ —(Enzyme Laccase, Độ ẩm 80%)→ Mạng polyme bền vững',
      giaiThichPhuongTrinh: 'Phản ứng trùng hợp khâu mạch sinh học tạo lớp sơn mài kháng hóa chất.',
    },
    videoUrl: 'https://www.youtube.com/watch?v=M7lc1UVf-VE',
    video: {
      youtubeId: 'M7lc1UVf-VE',
      tieuDe: 'Hóa học polyme tự nhiên trong nghệ thuật sơn mài Cát Đằng',
      thoiLuong: '03:55',
    },
    chemFlip: [
      { front: 'Urushiol', back: 'Thành phần tạo màng polyme trong nhựa sơn ta.' },
      { front: 'Enzyme Laccase', back: 'Chất xúc tác sinh học hoạt động mạnh trong độ ẩm cao.' },
    ],
    banCoBiet: [
      { tieuDe: 'Độ bền thế kỷ', noiDung: 'Đồ sơn mài cổ giữ nguyên vẹn qua hàng trăm năm nhờ lớp polyme tự nhiên.' },
    ],
    cauHoi: [
      {
        cauHoi: 'Điều kiện môi trường giúp sơn mài Cát Đằng đóng rắn tốt nhất là gì?',
        dapAn: ['Phòng ẩm cao 75% - 85%', 'Nướng lò 300°C', 'Chân không tuyệt đối', 'Ngâm axit mạnh'],
        dapAnDung: 0,
        giaiThich: 'Độ ẩm cao kích hoạt enzyme laccase xúc tác trùng hợp urushiol.',
      },
    ],
  },

  // =========================================================================
  // CỤM III — MẬT MÃ CỦA SỰ CHUYỂN HÓA (Hóa học ứng dụng và môi trường)
  // =========================================================================
  {
    id: '09',
    soThuTu: 9,
    cumId: 'cum-3',
    cum: 'Cụm III — Mật mã của sự chuyển hóa',
    ten: 'Làng ươm tơ Cổ Chất',
    diaPhuong: 'Trực Ninh, Nam Định',
    anh: '/src/assets/images/station_cucphuong_forest_1795513153287.jpg',
    moTaNgan: 'Cấu trúc protein tự nhiên của sợi tơ tằm, thủy phân keo sericin trong nước ấm để kéo sợi.',
    tagline: 'Cấu trúc protein tự nhiên và công nghệ thủy phân keo sericin.',
    kienThuc: {
      linhVuc: 'Hóa sinh học & Vật liệu sợi tự nhiên',
      tomTat: 'Sợi tơ tằm gồm lõi fibroin bền chắc và keo sericin. Ngâm kén trong nước nóng 75-85°C làm mềm sericin giúp rút sợi liên tục.',
      diemNhan: [
        'Fibroin là chuỗi polipeptit có độ bền cơ học cực cao.',
        'Mặt cắt tam giác tán xạ ánh sáng tạo độ óng ánh.',
      ],
      phuongTrinh: 'n Amino axit → Chuỗi Protein Fibroin + (n−1)H₂O',
      giaiThichPhuongTrinh: 'Liên kết peptit tạo nên cấu trúc đại phân tử protein.',
    },
    chemFlip: [
      { front: 'Fibroin', back: 'Lõi protein chịu lực chính của sợi tơ.' },
      { front: 'Sericin', back: 'Lớp keo bọc ngoài tan trong nước nóng.' },
    ],
    banCoBiet: [
      { tieuDe: 'Độ dài sợi kén', noiDung: 'Một chiếc kén có thể kéo dài tới 900 mét sợi tơ liên tục.' },
    ],
    cauHoi: [
      {
        cauHoi: 'Bản chất hóa học của sợi tơ tằm tự nhiên là gì?',
        dapAn: ['Protein (polipeptit)', 'Tinh bột', 'Nhựa PVC', 'Thủy tinh'],
        dapAnDung: 0,
        giaiThich: 'Tơ tằm cấu tạo từ protein fibroin và sericin.',
      },
    ],
  },
  {
    id: '10',
    soThuTu: 10,
    cumId: 'cum-3',
    cum: 'Cụm III — Mật mã của sự chuyển hóa',
    ten: 'Cánh đồng muối Bạch Long',
    diaPhuong: 'Giao Thủy – Hải Hậu, Nam Định',
    anh: '/src/assets/images/station_xuanthuy_salt_1795513154146.jpg',
    moTaNgan: 'Nghề làm muối phơi cát sử dụng bức xạ Mặt Trời và nguyên lý kết tinh dung dịch NaCl bão hòa.',
    tagline: 'Ứng dụng năng lượng mặt trời và nguyên lý kết tinh dung dịch muối khoáng.',
    kienThuc: {
      linhVuc: 'Hóa lý & Năng lượng Mặt Trời',
      tomTat: 'Diêm dân phơi cát ngấm nước biển để tăng tốc độ bay hơi, thu nước chạt bão hòa rồi kết tinh thành hạt muối NaCl.',
      diemNhan: [
        'Phơi cát tăng diện tích bề mặt tiếp xúc đẩy nhanh bay hơi.',
        'Mạng tinh thể ion NaCl có dạng lập phương đặc trưng.',
      ],
      phuongTrinh: 'Na⁺ (dd) + Cl⁻ (dd) —(Bay hơi)→ NaCl (tinh thể)',
      giaiThichPhuongTrinh: 'Kết tinh muối ăn từ dung dịch bão hòa nhờ nhiệt lượng mặt trời.',
    },
    videoUrl: 'https://www.youtube.com/watch?v=M7lc1UVf-VE',
    video: {
      youtubeId: 'M7lc1UVf-VE',
      tieuDe: 'Cơ chế bay hơi và kết tinh muối trên cánh đồng Bạch Long',
      thoiLuong: '03:40',
    },
    chemFlip: [
      { front: 'Nước chạt', back: 'Dung dịch NaCl bão hòa thu được sau khi lọc cát mặn.' },
      { front: 'Mạng tinh thể NaCl', back: 'Cấu trúc lập phương của các ion Na⁺ và Cl⁻.' },
    ],
    banCoBiet: [
      { tieuDe: 'Tỷ trọng kế Baume', noiDung: 'Dụng cụ đo độ mặn để quyết định thời điểm kết tinh muối.' },
    ],
    cauHoi: [
      {
        cauHoi: 'Vì sao diêm dân phải rải cát mỏng rồi tưới nước biển phơi nắng?',
        dapAn: ['Tăng diện tích bề mặt bay hơi', 'Để cát hóa đường', 'Làm đông băng nước', 'Tạo ra khí clo'],
        dapAnDung: 0,
        giaiThich: 'Màng nước trên cát bay hơi nhanh gấp nhiều lần ao sâu.',
      },
    ],
  },
  {
    id: '11',
    soThuTu: 11,
    cumId: 'cum-3',
    cum: 'Cụm III — Mật mã của sự chuyển hóa',
    ten: 'Vườn Quốc gia Xuân Thủy',
    diaPhuong: 'Giao Thủy, Nam Định',
    anh: '/src/assets/images/station_xuanthuy_salt_1795513154146.jpg',
    moTaNgan: 'Khu Ramsar đầu tiên của Đông Nam Á với cơ chế siêu lọc mặn ở rễ và lưu trữ cacbon xanh.',
    tagline: 'Sinh thái học cửa sông và cơ chế lọc mặn tuyệt vời của thực vật ngập mặn.',
    kienThuc: {
      linhVuc: 'Sinh thái cửa sông & Biến đổi khí hậu',
      tomTat: 'Thực vật ngập mặn sở hữu màng rễ siêu lọc ngăn tới 90% ion muối và tuyến bài tiết muối qua lá, sinh trưởng tốt trong môi trường nước lợ.',
      diemNhan: [
        'Màng rễ siêu lọc chống sốc thẩm thấu.',
        'Lưu trữ lượng lớn Cacbon xanh trong tầng trầm tích.',
      ],
      phuongTrinh: 'Nước lợ (NaCl cao) —(Màng rễ siêu lọc)→ Nước ngọt nuôi thân lá',
      giaiThichPhuongTrinh: 'Cơ chế thẩm thấu chọn lọc thích nghi môi trường mặn.',
    },
    chemFlip: [
      { front: 'Màng rễ siêu lọc', back: 'Ngăn chặn ion muối thấm vào thân cây.' },
      { front: 'Cacbon xanh', back: 'Lưu giữ CO₂ bền vững trong bùn ngập mặn.' },
    ],
    banCoBiet: [
      { tieuDe: 'Khu Ramsar', noiDung: 'Vùng đất ngập nước quốc tế đầu tiên của Việt Nam.' },
    ],
    cauHoi: [
      {
        cauHoi: 'Cơ chế giúp thực vật ngập mặn sống được ở vùng nước mặn là gì?',
        dapAn: ['Màng rễ siêu lọc muối', 'Hút muối thành đường', 'Không cần nước', 'Đốt cháy muối'],
        dapAnDung: 0,
        giaiThich: 'Rễ cây có màng chọn lọc ngăn phần lớn muối.',
      },
    ],
  },
  {
    id: '12',
    soThuTu: 12,
    cumId: 'cum-3',
    cum: 'Cụm III — Mật mã của sự chuyển hóa',
    ten: 'Gốm Bồ Bát',
    diaPhuong: 'Yên Mô, Ninh Bình',
    anh: '/src/assets/images/station_cucphuong_forest_1795513153287.jpg',
    moTaNgan: 'Làng gốm cổ hơn 1,000 năm tuổi, ứng dụng hóa học silicat, khoáng kaolinit và phản ứng nung tạo pha mullit.',
    tagline: 'Hóa học silicat và công nghệ nung gốm sứ truyền thống ngàn năm.',
    kienThuc: {
      linhVuc: 'Hóa học silicat & Vật liệu gốm sứ',
      tomTat: 'Đất sét chứa kaolinit (Al₂O₃·2SiO₂·2H₂O) khi nung ở >1100°C mất nước tạo khung mullit bền vững kết hợp men tro trấu tạo lớp thủy tinh.',
      diemNhan: [
        'Kaolinit nung chuyển thành mullit có độ bền cao.',
        'Men tro trấu cung cấp silica (SiO₂) tạo lớp men bóng.',
      ],
      phuongTrinh: 'Al₂O₃·2SiO₂·2H₂O —(Nhiệt độ >1000°C)→ Al₂O₃·2SiO₂ (Mullit) + 2H₂O↑',
      giaiThichPhuongTrinh: 'Nhiệt phân khoáng sét tạo kết khối aluminosilicat bền vĩnh cửu.',
    },
    chemFlip: [
      { front: 'Khoáng Kaolinit', back: 'Nguyên liệu chính tạo khung mullit khi nung.' },
      { front: 'Men tro trấu', back: 'Cung cấp SiO₂ tạo lớp men thủy tinh bóng mịn.' },
    ],
    banCoBiet: [
      { tieuDe: 'Tiền thân Bát Tràng', noiDung: 'Nghệ nhân Bồ Bát là những người dời đô ra Thăng Long, lập nên gốm Bát Tràng.' },
    ],
    cauHoi: [
      {
        cauHoi: 'Thành phần chính của khoáng kaolinit trong đất sét gốm là gì?',
        dapAn: ['Al₂O₃·2SiO₂·2H₂O', 'NaCl', 'CaCO₃', 'Fe₂O₃'],
        dapAnDung: 0,
        giaiThich: 'Kaolinit là aluminosilicat ngậm nước.',
      },
    ],
  },
];
