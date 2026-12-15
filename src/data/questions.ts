import type { QuestionItem, TeamFlagKey } from '../types/game';

export const KNOWLEDGE_SUMMARY =
  'Chính sách đô hộ của thực dân phương Tây diễn ra toàn diện, hà khắc trên cả 4 mặt chính trị, kinh tế, văn hoá, xã hội, thực chất là vơ vét, bóc lột và nô dịch vì lợi ích chính quốc.';

export const TEAM_COLORS: string[] = [
  '#e5484d', // Đỏ
  '#3b82f6', // Xanh dương
  '#22c55e', // Xanh lá
  '#f59e0b', // Cam
  '#a855f7', // Tím
  '#14b8a6', // Ngọc
];

export const TEAM_FLAGS: TeamFlagKey[] = [
  'star',
  'anchor',
  'wave',
  'sun',
  'fish',
  'bird',
];

export const QUESTIONS: QuestionItem[] = [
  {
    id: 1,
    objectName: 'Cuộn hải đồ cổ',
    iconKey: 'scroll',
    question:
      'Mở đầu quá trình xâm nhập Đông Nam Á, năm 1511 thực dân Bồ Đào Nha đã đánh chiếm địa điểm chiến lược nào?',
    options: [
      'Đảo Gia-va.',
      'Thương cảng Ma-lắc-ca.',
      'Quần đảo Phi-líp-pin.',
      'Kinh đô Y-an-gun.',
    ],
    correctIndex: 1,
  },
  {
    id: 2,
    objectName: 'Chiến thuyền Tây Ban Nha',
    iconKey: 'galleon',
    question:
      'Giữa thế kỉ XVI, thực dân Tây Ban Nha đã xâm chiếm hầu hết quần đảo nào và áp đặt ách thống trị kéo dài khoảng 350 năm?',
    options: [
      'Phi-líp-pin.',
      'In-đô-nê-xi-a.',
      'Miến Điện.',
      'Mã Lai.',
    ],
    correctIndex: 0,
  },
  {
    id: 3,
    objectName: 'Mỏ neo phương Tây',
    iconKey: 'anchor',
    question:
      'Nguyên nhân chủ yếu khiến các nước tư bản phương Tây sớm đẩy mạnh xâm nhập vào Đông Nam Á từ thế kỉ XVI là gì?',
    options: [
      'Các triều đại phong kiến Đông Nam Á chủ động mời phương Tây hợp tác.',
      'Nền công nghiệp nặng ở khu vực Đông Nam Á đã phát triển rất mạnh.',
      'Đông Nam Á có vị trí địa lí chiến lược, giàu tài nguyên và đông dân.',
      'Muốn giúp các quốc gia Đông Nam Á xây dựng nền kinh tế hiện đại.',
    ],
    correctIndex: 2,
  },
  {
    id: 4,
    objectName: 'Sợi xiềng xích',
    iconKey: 'chains',
    question:
      'Về chính trị, thủ đoạn cai trị thâm độc nào được thực dân phương Tây áp dụng nhằm tạo mâu thuẫn giữa các vùng, dân cư ở Đông Nam Á?',
    options: [
      'Đồng hoá văn hoá.',
      'Bế quan toả cảng.',
      'Khai hoá văn minh.',
      'Chia để trị.',
    ],
    correctIndex: 3,
  },
  {
    id: 5,
    objectName: 'Rương hàng xuất khẩu',
    iconKey: 'chest',
    question:
      'Chính sách khai thác kinh tế của thực dân phương Tây đã làm cho nền kinh tế các nước Đông Nam Á rơi vào tình trạng nào?',
    options: [
      'Phát triển đồng đều giữa công nghiệp nặng và nông nghiệp.',
      'Độc lập, tự chủ và vươn lên đứng đầu khu vực châu Á.',
      'Què quặt, lạc hậu và lệ thuộc vào kinh tế chính quốc.',
      'Xoá bỏ hoàn toàn tình trạng thiếu thốn lương thực, ruộng đất.',
    ],
    correctIndex: 2,
  },
  {
    id: 6,
    objectName: 'Cuốn sách bị khoá',
    iconKey: 'book',
    question:
      'Việc thực dân phương Tây truyền bá văn hoá phương Tây và kìm hãm văn hoá bản địa đã gây ra hệ quả trực tiếp nào ở Đông Nam Á?',
    options: [
      'Xoá bỏ hoàn toàn nạn mù chữ trong toàn bộ tầng lớp nông dân.',
      'Làm xói mòn các giá trị văn hoá truyền thống của dân tộc.',
      'Thống nhất được một ngôn ngữ chung cho toàn khu vực.',
      'Bảo tồn nguyên vẹn mọi phong tục tập quán lâu đời của nhân dân.',
    ],
    correctIndex: 1,
  },
  {
    id: 7,
    objectName: 'Bó lúa thu thuế',
    iconKey: 'rice',
    question:
      'Dưới ách thống trị của thực dân phương Tây, mâu thuẫn chủ yếu nhất nảy sinh trong xã hội các nước Đông Nam Á là mâu thuẫn giữa',
    options: [
      'nhân dân bản xứ với chính quyền thực dân phương Tây.',
      'tầng lớp quý tộc với giai cấp tư sản bản xứ.',
      'giai cấp địa chủ phong kiến với tầng lớp thợ thủ công.',
      'các thương nhân nước ngoài với quý tộc phong kiến.',
    ],
    correctIndex: 0,
  },
  {
    id: 8,
    objectName: 'Thanh gươm Mác-tan',
    iconKey: 'sword',
    question:
      'Ngay khi thực dân Tây Ban Nha xâm nhập Phi-líp-pin (năm 1521), thổ dân đảo Mác-tan đã anh dũng chống trả dưới sự chỉ huy của ai?',
    options: [
      'Nô-va-lét.',
      'Khơ-rút-xơ.',
      'Đi-pô-nê-gô-rô.',
      'La-pu-la-pu.',
    ],
    correctIndex: 3,
  },
  {
    id: 9,
    objectName: 'Ngọn đuốc Gia-va',
    iconKey: 'torch',
    question:
      'Cuộc khởi nghĩa tiêu biểu nào bùng nổ ở In-đô-nê-xi-a trong những năm 1825 – 1830 chống lại ách đô hộ của thực dân Hà Lan?',
    options: [
      'Khởi nghĩa Đi-pô-nê-gô-rô.',
      'Khởi nghĩa Tơ-ru-nô Giê-giô.',
      'Khởi nghĩa Su-ra-pa-tít.',
      'Khởi nghĩa của tướng Ban-đu-la.',
    ],
    correctIndex: 0,
  },
  {
    id: 10,
    objectName: 'Chiếc la bàn vàng',
    iconKey: 'compass',
    question:
      'Nhận xét nào dưới đây phản ánh đúng nhất bản chất chính sách đô hộ của thực dân phương Tây đối với các nước Đông Nam Á (nửa sau thế kỉ XVI – giữa thế kỉ XIX)?',
    options: [
      'Tôn trọng quyền tự chủ, chỉ hợp tác buôn bán bình đẳng với các quốc gia bản địa.',
      'Toàn diện, hà khắc, nhằm vơ vét tài nguyên và bóc lột nhân dân vì lợi ích chính quốc.',
      'Tập trung giúp đỡ các nước Đông Nam Á phát triển công nghiệp nặng hiện đại.',
      'Chỉ tác động đến lĩnh vực thương mại, không làm thay đổi đời sống văn hoá – xã hội.',
    ],
    correctIndex: 1,
  },
];
