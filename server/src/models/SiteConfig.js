import mongoose from 'mongoose';

const siteConfigSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'main', unique: true },
    brand: {
      name: { type: String, default: 'MindX Cần Thơ' },
      slogan: { type: String, default: 'HỌC CÔNG NGHỆ – KIẾN TẠO TƯƠNG LAI' },
      communicationMessage: {
        type: String,
        default:
          'Không chỉ học cách sử dụng công nghệ, trẻ được khám phá, sáng tạo và tự tay xây dựng những sản phẩm công nghệ của riêng mình.',
      },
      subMessages: {
        type: [String],
        default: [
          'Khơi dậy tư duy sáng tạo.',
          'Phát triển tư duy logic và giải quyết vấn đề.',
          'Làm chủ công nghệ từ sớm.',
          'Học qua thực hành, dự án và trải nghiệm thực tế.',
        ],
      },
      primaryColor: { type: String, default: '#E53935' },
      accentColor: { type: String, default: '#FF8A00' },
    },
    hero: {
      badge: { type: String, default: 'HỌC CÔNG NGHỆ – KIẾN TẠO TƯƠNG LAI' },
      title: { type: String, default: 'MỞ KHÓA TIỀM NĂNG CÔNG NGHỆ CỦA CON' },
      subtitle: {
        type: String,
        default: 'Khám phá Robotics, Lập trình và Mỹ thuật số tại MindX Cần Thơ.',
      },
      primaryCtaText: { type: String, default: 'ĐĂNG KÝ HỌC THỬ MIỄN PHÍ' },
      secondaryCtaText: { type: String, default: 'KHÁM PHÁ CHƯƠNG TRÌNH HỌC' },
      desktopImage: { type: String, default: '/images/hero-desktop.svg' },
      mobileImage: { type: String, default: '/images/hero-mobile.svg' },
    },
    intro: {
      title: {
        type: String,
        default: 'CÔNG NGHỆ KHÔNG CHỈ ĐỂ SỬ DỤNG, MÀ CÒN ĐỂ SÁNG TẠO.',
      },
      description: {
        type: String,
        default:
          'Tại MindX – Trường Công Nghệ Cần Thơ, mỗi học viên không chỉ là người sử dụng thiết bị số thụ động mà được khơi dậy niềm đam mê sáng tạo, rèn luyện tư duy logic và tự tay hoàn thiện sản phẩm công nghệ của riêng mình ngay từ độ tuổi học sinh.',
      },
      stats: {
        type: [
          {
            value: String,
            label: String,
          },
        ],
        default: [
          { value: '3 Nhóm ngành', label: 'Robotics • Coding • Digital Art' },
          { value: '100% Thực hành', label: 'Học qua dự án & sản phẩm thực tế' },
          { value: '6 - 17 Tuổi', label: 'Lộ trình cá nhân hóa theo cấp độ' },
          { value: '153Q Trần Hưng Đạo', label: 'Cơ sở học tập hiện đại tại Cần Thơ' },
        ],
      },
    },
    whyChoose: {
      title: { type: String, default: 'VÌ SAO PHỤ HUYNH CHỌN MINDX?' },
      subtitle: {
        type: String,
        default:
          'Môi trường học tập công nghệ chuẩn mực giúp con phát triển toàn diện tư duy và kỹ năng thế kỷ 21.',
      },
      reasons: {
        type: [
          {
            title: String,
            description: String,
            icon: String,
          },
        ],
        default: [
          {
            title: 'Học thông qua thực hành và dự án',
            description:
              'Mỗi học phần đều gắn liền với việc chế tạo robot, viết game, xây dựng ứng dụng hoặc sáng tác sản phẩm thiết kế số thực tế.',
            icon: 'Rocket',
          },
          {
            title: 'Lộ trình học theo từng cấp độ',
            description:
              'Chương trình được thiết kế bài bản từ làm quen nền tảng đến nâng cao, phù hợp với độ tuổi và năng lực riêng của từng học viên.',
            icon: 'Layers',
          },
          {
            title: 'Giáo viên đồng hành cùng học viên',
            description:
              'Đội ngũ giảng viên tận tâm trực tiếp hướng dẫn, gợi mở tư duy và khích lệ học viên tự tin giải quyết bài toán công nghệ.',
            icon: 'Users',
          },
          {
            title: 'Phát triển tư duy công nghệ và kỹ năng sáng tạo',
            description:
              'Kết hợp hài hòa giữa tư duy logic, lập trình, kỹ năng làm việc nhóm, thuyết trình sản phẩm và năng lực thẩm mỹ số.',
            icon: 'Lightbulb',
          },
          {
            title: 'Theo dõi quá trình học tập và kết quả của con',
            description:
              'Phụ huynh luôn được cập nhật tiến độ, nhận xét định kỳ từ giảng viên và trực tiếp xem sản phẩm con hoàn thiện sau khóa học.',
            icon: 'ClipboardCheck',
          },
        ],
      },
    },
    leadForm: {
      title: { type: String, default: 'ĐĂNG KÝ TRẢI NGHIỆM CÔNG NGHỆ MIỄN PHÍ' },
      description: {
        type: String,
        default:
          'Để lại thông tin, đội ngũ tư vấn MindX Cần Thơ sẽ liên hệ hỗ trợ gia đình lựa chọn chương trình phù hợp với độ tuổi và sở thích của con.',
      },
      submitButtonText: { type: String, default: 'ĐĂNG KÝ NGAY' },
      successMessage: {
        type: String,
        default:
          'Cảm ơn Ba/Mẹ đã quan tâm đến MindX Cần Thơ! Thông tin đã được ghi nhận. Đội ngũ tư vấn sẽ liên hệ hỗ trợ gia đình trong thời gian sớm nhất.',
      },
    },
    contact: {
      centerName: { type: String, default: 'MindX – Trường Công Nghệ Cần Thơ' },
      address: {
        type: String,
        default: '153Q Trần Hưng Đạo, TP. Cần Thơ (đối diện Bệnh viện Tim mạch TP. Cần Thơ).',
      },
      hotline: { type: String, default: '[Cập nhật số điện thoại]' },
      email: { type: String, default: '[Cập nhật email]' },
      fanpageName: { type: String, default: 'MindX Cần Thơ' },
      fanpageUrl: { type: String, default: 'https://www.facebook.com/' },
      zaloUrl: { type: String, default: 'https://zalo.me/' },
      messengerUrl: { type: String, default: 'https://m.me/' },
      googleMapsEmbedUrl: {
        type: String,
        default:
          'https://www.google.com/maps?q=153Q+Tr%E1%BA%A7n+H%C6%B0ng+%C4%90%E1%BA%A1o,+Ninh+Ki%E1%BB%81u,+C%E1%BA%A7n+Th%C6%A1&output=embed',
      },
      googleMapsLink: {
        type: String,
        default:
          'https://www.google.com/maps/search/?api=1&query=153Q+Tr%E1%BA%A7n+H%C6%B0ng+%C4%90%E1%BA%A1o,+Ninh+Ki%E1%BB%81u,+C%E1%BA%A7n+Th%C6%A1',
      },
      workingHours: { type: String, default: 'Thứ 2 – Chủ nhật: 08:30 – 21:00' },
    },
    notifications: {
      leadRecipientEmail: {
        type: String,
        default: '[Chờ MindX Cần Thơ xác nhận email chính thức]',
      },
      smtpHost: { type: String, default: '' },
      smtpPort: { type: Number, default: 587 },
      smtpSecure: { type: Boolean, default: false },
      smtpUser: { type: String, default: '' },
      smtpPass: { type: String, default: '' },
      smtpFrom: { type: String, default: 'MindX Cần Thơ <no-reply@mindx.edu.vn>' },
      googleSheetsWebhookUrl: { type: String, default: '' },
    },
    tracking: {
      metaPixelId: { type: String, default: '' },
      ga4MeasurementId: { type: String, default: '' },
    },
    seo: {
      metaTitle: {
        type: String,
        default: 'MindX Cần Thơ – Học Công Nghệ, Kiến Tạo Tương Lai | Robotics, Coding & Digital Art',
      },
      metaDescription: {
        type: String,
        default:
          'Trường Công Nghệ MindX Cần Thơ tại 153Q Trần Hưng Đạo. Khóa học Robotics, Lập trình Scratch, Game, App, Website, Khoa học máy tính và Digital Art cho trẻ em & thiếu niên.',
      },
      metaKeywords: {
        type: String,
        default:
          'MindX Cần Thơ, học lập trình Cần Thơ, Robotics cho trẻ em Cần Thơ, Digital Art Cần Thơ, Scratch Cần Thơ, trường công nghệ Cần Thơ',
      },
      ogImage: { type: String, default: '/images/hero-desktop.svg' },
    },
    legal: {
      privacyPolicy: {
        type: String,
        default: `Chính sách bảo vệ và xử lý dữ liệu cá nhân của MindX – Trường Công Nghệ Cần Thơ:

1. Mục đích thu thập dữ liệu:
Thông tin phụ huynh và học viên (họ tên, số điện thoại, độ tuổi/năm sinh, chương trình quan tâm và nhu cầu tư vấn) chỉ được sử dụng cho mục đích liên hệ tư vấn lộ trình học tập, sắp xếp buổi học thử miễn phí và thông báo thông tin giáo dục liên quan tại MindX Cần Thơ.

2. Phạm vi lưu trữ và bảo mật:
Dữ liệu được lưu trữ an toàn trên hệ thống cơ sở dữ liệu bảo mật, có kiểm soát phân quyền truy cập nội bộ. MindX Cần Thơ cam kết không bán, chia sẻ hoặc trao đổi thông tin cá nhân của phụ huynh và học viên cho bên thứ ba vì mục đích thương mại ngoài phạm vi tư vấn giáo dục.

3. Quyền của chủ thể dữ liệu:
Phụ huynh có quyền yêu cầu kiểm tra, chỉnh sửa hoặc xóa thông tin cá nhân đã đăng ký bất kỳ lúc nào bằng cách liên hệ trực tiếp với MindX Cần Thơ tại 153Q Trần Hưng Đạo, TP. Cần Thơ hoặc qua hotline/email chính thức của trung tâm.`,
      },
      termsOfUse: {
        type: String,
        default: `Điều khoản sử dụng website MindX – Trường Công Nghệ Cần Thơ:

1. Quy định chung:
Website cung cấp thông tin chính thức về chương trình đào tạo Robotics, Lập trình (Coding), Mỹ thuật số (Digital Art), sản phẩm học viên và cổng đăng ký trải nghiệm học thử tại MindX Cần Thơ.

2. Trách nhiệm người dùng:
Phụ huynh và người truy cập cam kết cung cấp thông tin liên hệ chính xác khi đăng ký tư vấn, không sử dụng công cụ tự động gửi spam hoặc gây cản trở hoạt động của hệ thống.

3. Bản quyền nội dung:
Tài liệu chương trình học, hình ảnh hoạt động và sản phẩm học viên trưng bày trên website thuộc quyền quản lý và sử dụng cho mục đích truyền thông giáo dục của MindX Cần Thơ.`,
      },
    },
  },
  { timestamps: true }
);

export const SiteConfig = mongoose.model('SiteConfig', siteConfigSchema);
