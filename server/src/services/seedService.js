import bcrypt from 'bcryptjs';
import { AdminUser } from '../models/AdminUser.js';
import { SiteConfig } from '../models/SiteConfig.js';
import { Program } from '../models/Program.js';
import { StudentProject } from '../models/StudentProject.js';
import { ActivityPhoto } from '../models/ActivityPhoto.js';
import { Faq } from '../models/Faq.js';

const DEFAULT_PROGRAMS = [
  {
    slug: 'robotics',
    category: 'robotics',
    categoryLabel: 'ROBOTICS',
    title: 'Robotics – Lắp ráp & Lập trình Robot',
    tagline: 'Khám phá cơ khí thông minh, cảm biến và lập trình điều khiển robot thực tế.',
    ageRange: '6 – 14 tuổi',
    duration: 'Học theo từng cấp độ (3 – 6 tháng/level)',
    image: '/images/program-robotics.svg',
    summary:
      'Học viên làm quen với tư duy công nghệ, tự tay lắp ráp mô hình cơ khí, kết nối cảm biến và lập trình để robot tự vận hành vượt chướng ngại vật.',
    curriculum: [
      'Làm quen với tư duy công nghệ và nguyên lý chuyển động cơ khí',
      'Lắp ráp và lập trình robot thông minh kết hợp cảm biến',
      'Phát triển tư duy logic, sáng tạo và giải quyết vấn đề',
      'Thực hành qua các dự án Robotics theo chủ đề thực tế',
    ],
    outcomes: [
      'Robot dò đường & tránh vật cản tự động',
      'Mô hình cánh tay robot & xe điều khiển thông minh',
      'Tự tin thuyết trình sản phẩm trong ngày hội Robotics Demo Day',
    ],
    leadValue: 'Robotics',
    order: 1,
  },
  {
    slug: 'scratch',
    category: 'coding',
    categoryLabel: 'CODING – LẬP TRÌNH',
    title: 'Scratch',
    tagline: 'Làm quen với tư duy lập trình, sáng tạo hoạt hình và trò chơi tương tác.',
    ageRange: '7 – 11 tuổi',
    duration: 'Lộ trình nền tảng theo cấp độ',
    image: '/images/program-scratch.svg',
    summary:
      'Bước khởi đầu trực quan bằng ngôn ngữ kéo thả khối lệnh Scratch giúp trẻ hiểu thuật toán, vòng lặp, điều kiện và tự làm game, hoạt hình của riêng mình.',
    curriculum: [
      'Làm quen tư duy thuật toán qua khối lệnh trực quan',
      'Thiết kế nhân vật, âm thanh và kịch bản tương tác',
      'Xây dựng logic điều khiển, tính điểm và va chạm trong trò chơi',
      'Hoàn thiện dự án hoạt hình và trò chơi cá nhân cuối khóa',
    ],
    outcomes: [
      'Truyện tương tác và phim hoạt hình sáng tạo',
      'Mini game 2D do chính học viên thiết kế luật chơi',
    ],
    leadValue: 'Scratch',
    order: 2,
  },
  {
    slug: 'game-creator',
    category: 'coding',
    categoryLabel: 'CODING – LẬP TRÌNH',
    title: 'Game Creator',
    tagline: 'Thiết kế và phát triển trò chơi 2D/3D với tư duy logic chuyên sâu.',
    ageRange: '9 – 15 tuổi',
    duration: 'Lộ trình phát triển Game theo cấp độ',
    image: '/images/program-game.svg',
    summary:
      'Học viên bước vào quy trình tạo game chuyên nghiệp: thiết kế màn chơi, lập trình cơ chế vật lý, xử lý sự kiện, AI đơn giản và hoàn thiện trò chơi hoàn chỉnh.',
    curriculum: [
      'Nguyên lý thiết kế màn chơi (Level Design) và trải nghiệm người chơi',
      'Lập trình chuyển động, va chạm, vật lý và hệ thống nhiệm vụ',
      'Tối ưu hiệu năng, âm thanh và hiệu ứng trong game',
      'Thử nghiệm, sửa lỗi và công bố trò chơi hoàn chỉnh',
    ],
    outcomes: [
      'Trò chơi hành động / phiêu lưu 2D nhiều màn chơi',
      'Sản phẩm game hoàn chỉnh có thể chia sẻ cho bạn bè và gia đình trải nghiệm',
    ],
    leadValue: 'Game Creator',
    order: 3,
  },
  {
    slug: 'app-producer',
    category: 'coding',
    categoryLabel: 'CODING – LẬP TRÌNH',
    title: 'App Producer',
    tagline: 'Xây dựng ứng dụng di động và công cụ tiện ích giải quyết bài toán thực tế.',
    ageRange: '10 – 16 tuổi',
    duration: 'Lộ trình xây dựng Ứng dụng theo cấp độ',
    image: '/images/program-app.svg',
    summary:
      'Học viên học cách phân tích nhu cầu người dùng, thiết kế giao diện UI thân thiện và lập trình ứng dụng di động đa màn hình với dữ liệu thực tế.',
    curriculum: [
      'Phân tích ý tưởng ứng dụng và thiết kế luồng màn hình (UI/UX)',
      'Lập trình xử lý sự kiện, lưu trữ dữ liệu và tương tác API',
      'Kiểm thử ứng dụng trên thiết bị thực tế',
      'Hoàn thiện ứng dụng phục vụ học tập và đời sống hàng ngày',
    ],
    outcomes: [
      'Ứng dụng quản lý thời gian học tập, từ điển thông minh hoặc đố vui kiến thức',
      'Hồ sơ sản phẩm công nghệ (Tech Portfolio) cá nhân',
    ],
    leadValue: 'App Producer',
    order: 4,
  },
  {
    slug: 'website-developer',
    category: 'coding',
    categoryLabel: 'CODING – LẬP TRÌNH',
    title: 'Website Developer',
    tagline: 'Thiết kế và phát triển website hiện đại, tương thích đa thiết bị.',
    ageRange: '11 – 17 tuổi',
    duration: 'Lộ trình Web Frontend – Fullstack theo cấp độ',
    image: '/images/program-web.svg',
    summary:
      'Học viên làm chủ HTML, CSS, JavaScript và tư duy thiết kế web hiện đại để tự tay xây dựng website chuẩn giao diện trên cả máy tính và điện thoại.',
    curriculum: [
      'Xây dựng cấu trúc trang web chuẩn với HTML5 & CSS3 Responsive',
      'Lập trình tương tác động với JavaScript hiện đại',
      'Tư duy bố cục giao diện, màu sắc và trải nghiệm người dùng web',
      'Triển khai website thực tế lên Internet',
    ],
    outcomes: [
      'Website giới thiệu bản thân, blog hoặc trang giới thiệu dự án cộng đồng',
      'Ứng dụng web tương tác chạy trực tiếp trên trình duyệt',
    ],
    leadValue: 'Website Developer',
    order: 5,
  },
  {
    slug: 'computer-scientist',
    category: 'coding',
    categoryLabel: 'CODING – LẬP TRÌNH',
    title: 'Computer Scientist',
    tagline: 'Khám phá kiến thức khoa học máy tính và tư duy lập trình chuyên sâu.',
    ageRange: '12 – 17 tuổi',
    duration: 'Lộ trình Khoa học máy tính chuyên sâu',
    image: '/images/program-cs.svg',
    summary:
      'Trang bị nền tảng vững chắc về ngôn ngữ lập trình bậc cao, cấu trúc dữ liệu, thuật toán và ứng dụng công nghệ giúp học viên bứt phá năng lực học thuật và nghề nghiệp tương lai.',
    curriculum: [
      'Lập trình chuyên sâu với ngôn ngữ lập trình hiện đại (Python / JavaScript)',
      'Cấu trúc dữ liệu, thuật toán sắp xếp, tìm kiếm và tối ưu giải pháp',
      'Tư duy phân tích dữ liệu và xây dựng phần mềm có cấu trúc',
      'Thực hiện dự án công nghệ chuyên sâu theo nhóm hoặc cá nhân',
    ],
    outcomes: [
      'Phần mềm xử lý dữ liệu và bài toán thuật toán ứng dụng',
      'Nền tảng vững vàng cho các kỳ thi tin học, STEM và định hướng CNTT',
    ],
    leadValue: 'Computer Scientist',
    order: 6,
  },
  {
    slug: 'visual-thinking',
    category: 'digital-art',
    categoryLabel: 'DIGITAL ART – MỸ THUẬT SỐ',
    title: 'Visual Thinking',
    tagline: 'Rèn luyện tư duy thị giác, phác thảo ý tưởng và kể chuyện bằng hình ảnh.',
    ageRange: '7 – 12 tuổi',
    duration: 'Lộ trình Mỹ thuật số nền tảng',
    image: '/images/program-visual-thinking.svg',
    summary:
      'Phát triển khả năng quan sát, bố cục, phối màu và sử dụng công cụ vẽ kỹ thuật số để diễn đạt ý tưởng sáng tạo rõ ràng và sinh động.',
    curriculum: [
      'Tư duy hình khối, tỷ lệ, ánh sáng và phối màu cơ bản',
      'Làm quen bảng vẽ và phần mềm thiết kế kỹ thuật số',
      'Phát triển ý tưởng nhân vật và minh họa câu chuyện',
      'Thuyết trình ý tưởng thiết kế cá nhân',
    ],
    outcomes: [
      'Bộ tranh minh họa chủ đề sáng tạo cá nhân',
      'Poster, thiệp kỹ thuật số và bản phác thảo nhân vật hoàn chỉnh',
    ],
    leadValue: 'Digital Art',
    order: 7,
  },
  {
    slug: 'visual-art',
    category: 'digital-art',
    categoryLabel: 'DIGITAL ART – MỸ THUẬT SỐ',
    title: 'Visual Art',
    tagline: 'Phát triển tư duy thẩm mỹ và kỹ thuật minh họa số chuyên nghiệp.',
    ageRange: '10 – 16 tuổi',
    duration: 'Lộ trình Thiết kế & Minh họa số',
    image: '/images/program-digital-art.svg',
    summary:
      'Học viên nâng cao kỹ thuật vẽ digital painting, xử lý chất liệu, ánh sáng và xây dựng tác phẩm nghệ thuật số mang dấu ấn cá nhân.',
    curriculum: [
      'Kỹ thuật Digital Painting: layer, brush, ánh sáng và đổ bóng',
      'Thiết kế bố cục poster, ấn phẩm truyền thông sáng tạo',
      'Xây dựng phong cách hình ảnh nhất quán cho bộ sưu tập',
      'Hoàn thiện dự án triển lãm mỹ thuật số',
    ],
    outcomes: [
      'Tranh minh họa Digital Painting độ phân giải cao',
      'Bộ ấn phẩm truyền thông hoặc bộ nhân vật sticker/illustration',
    ],
    leadValue: 'Digital Art',
    order: 8,
  },
  {
    slug: 'game-art',
    category: 'digital-art',
    categoryLabel: 'DIGITAL ART – MỸ THUẬT SỐ',
    title: 'Game Art',
    tagline: 'Thiết kế nhân vật, bối cảnh và tài nguyên đồ họa cho trò chơi số.',
    ageRange: '11 – 17 tuổi',
    duration: 'Lộ trình Đồ họa Game chuyên đề',
    image: '/images/program-game-art.svg',
    summary:
      'Kết nối mỹ thuật số với thế giới game: thiết kế Concept Art nhân vật, vật phẩm, bản đồ môi trường và giao diện game sẵn sàng tích hợp vào dự án lập trình.',
    curriculum: [
      'Quy trình Concept Art: xây dựng hồ sơ tạo hình nhân vật game',
      'Thiết kế bối cảnh (Environment), vật phẩm (Props) và UI trong game',
      'Chuẩn hóa tài nguyên hình ảnh (Sprite / Asset) cho đội ngũ làm game',
      'Thực hiện dự án Portfolio Game Art hoàn chỉnh',
    ],
    outcomes: [
      'Bộ Concept nhân vật & bối cảnh game hoàn chỉnh',
      'Bộ Asset đồ họa sẵn sàng dùng để phát triển trò chơi thực tế',
    ],
    leadValue: 'Digital Art',
    order: 9,
  },
];

const DEFAULT_PROJECTS = [
  {
    title: 'Robot Tự Hành Dò Đường & Tránh Vật Cản',
    category: 'robotics',
    categoryLabel: 'Robotics',
    studentName: 'Nhóm học viên Gia Bảo & Minh Khôi',
    studentAge: '10 tuổi',
    programName: 'Robotics',
    description:
      'Robot lắp ráp kết hợp cảm biến siêu âm và cảm biến hồng ngoại, tự động bám làn đường và phát hiện chướng ngại vật trong sa hình thử nghiệm.',
    image: '/images/project-robotics.svg',
    featured: true,
    order: 1,
  },
  {
    title: 'Game "Bảo Vệ Sông Hậu" (2D Action)',
    category: 'game',
    categoryLabel: 'Game',
    studentName: 'Nguyễn Hoàng Phúc',
    studentAge: '12 tuổi',
    programName: 'Game Creator',
    description:
      'Trò chơi 2D lấy cảm hứng từ miền Tây sông nước, người chơi điều khiển thuyền thu gom rác thải và tích điểm qua 3 màn thử thách.',
    image: '/images/project-game-web.svg',
    featured: true,
    order: 2,
  },
  {
    title: 'Website & Ứng dụng "Góc Học Tập Thông Minh"',
    category: 'web-app',
    categoryLabel: 'Website & Ứng dụng',
    studentName: 'Trần Ngọc Thảo Vy',
    studentAge: '14 tuổi',
    programName: 'Website Developer / App Producer',
    description:
      'Ứng dụng web giúp học sinh lập thời khóa biểu, đồng hồ Pomodoro tập trung và ghi chú bài học với giao diện responsive sạch đẹp.',
    image: '/images/project-web-app.svg',
    featured: true,
    order: 3,
  },
  {
    title: 'Bộ Concept Nhân Vật "Chiến Binh Tương Lai"',
    category: 'digital-art',
    categoryLabel: 'Digital Art',
    studentName: 'Lê Minh Anh',
    studentAge: '13 tuổi',
    programName: 'Digital Art – Game Art',
    description:
      'Tác phẩm minh họa kỹ thuật số hoàn chỉnh từ bản phác thảo ý tưởng đến lên màu, ánh sáng và thiết kế trang phục nhân vật game.',
    image: '/images/project-digital-art.svg',
    featured: true,
    order: 4,
  },
];

const DEFAULT_ACTIVITIES = [
  {
    title: 'Lớp học thực hành Robotics & Lập trình',
    category: 'classroom',
    categoryLabel: 'Lớp học thực tế',
    caption: 'Học viên thực hành trực tiếp trên bộ kit Robotics và laptop cá nhân trong không gian hiện đại tại 153Q Trần Hưng Đạo.',
    image: '/images/hero-desktop.svg',
    order: 1,
  },
  {
    title: 'Giáo viên đồng hành hướng dẫn 1-1',
    category: 'teacher-student',
    categoryLabel: 'Giáo viên & Học viên',
    caption: 'Giảng viên theo sát từng bước thực hành, gợi mở tư duy giải quyết vấn đề và khích lệ học viên sáng tạo.',
    image: '/images/program-coding.svg',
    order: 2,
  },
  {
    title: 'Workshop Trải Nghiệm Công Nghệ Cuối Tuần',
    category: 'workshop',
    categoryLabel: 'Workshop & Trải nghiệm',
    caption: 'Các buổi trải nghiệm miễn phí giúp trẻ khám phá năng lực bản thân ở cả 3 lĩnh vực Robotics, Coding và Digital Art.',
    image: '/images/activity-workshop.svg',
    order: 3,
  },
  {
    title: 'Ngày hội Demo Day – Trình bày Dự án',
    category: 'project-demo',
    categoryLabel: 'Sản phẩm & Dự án tiêu biểu',
    caption: 'Học viên tự tin giới thiệu robot, game, website và tranh vẽ số trước ba mẹ và thầy cô.',
    image: '/images/project-game-web.svg',
    order: 4,
  },
];

const DEFAULT_FAQS = [
  {
    question: 'Trẻ bao nhiêu tuổi có thể bắt đầu học?',
    answer:
      'Tại MindX Cần Thơ, các bé từ 6 – 17 tuổi đều có lộ trình học phù hợp theo từng độ tuổi và mức độ tiếp thu: từ làm quen Robotics, Scratch, Visual Thinking (6–11 tuổi) đến Game Creator, App Producer, Website Developer, Computer Scientist và Game Art (10–17 tuổi).',
    order: 1,
  },
  {
    question: 'Chưa biết gì về công nghệ có học được không?',
    answer:
      'Hoàn toàn được. Lộ trình tại MindX Cần Thơ được thiết kế từ nền tảng cơ bản dành cho người mới bắt đầu. Giảng viên hướng dẫn trực tiếp từng bước thông qua dự án trực quan để con hiểu bản chất và tự tin sáng tạo ngay từ những buổi đầu.',
    order: 2,
  },
  {
    question: 'Một khóa học kéo dài bao lâu?',
    answer:
      'Mỗi học phần thường kéo dài theo cấp độ từ 3 đến 6 tháng, đảm bảo học viên vừa nắm vững kiến thức công nghệ vừa có đủ thời gian thực hành và hoàn thiện sản phẩm cá nhân cuối khóa. Đội ngũ tư vấn sẽ chia sẻ chi tiết lộ trình theo độ tuổi của con.',
    order: 3,
  },
  {
    question: 'Học trực tiếp hay trực tuyến?',
    answer:
      'Học viên được trải nghiệm học trực tiếp tại cơ sở MindX Cần Thơ (153Q Trần Hưng Đạo, TP. Cần Thơ) với đầy đủ trang thiết bị thực hành và giảng viên đồng hành sát sao. Tùy nhu cầu gia đình, trung tâm cũng hỗ trợ tư vấn hình thức học phù hợp nhất.',
    order: 4,
  },
  {
    question: 'Có được học thử trước khi đăng ký không?',
    answer:
      'Có. MindX Cần Thơ dành tặng buổi học thử và đánh giá định hướng công nghệ miễn phí để con trải nghiệm thực tế Robotics, Lập trình hoặc Mỹ thuật số trước khi phụ huynh quyết định đăng ký khóa học.',
    order: 5,
  },
  {
    question: 'Học phí và lộ trình như thế nào?',
    answer:
      'Học phí phụ thuộc vào nhóm chương trình, cấp độ và lộ trình đăng ký của từng học viên. Ba/Mẹ vui lòng để lại thông tin tại biểu mẫu đăng ký, tư vấn viên MindX Cần Thơ sẽ liên hệ gửi lộ trình chi tiết và chính sách ưu đãi học phí hiện hành.',
    order: 6,
  },
];

export async function seedDatabaseIfEmpty() {
  const adminUsername = (process.env.ADMIN_USERNAME || 'admin').trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'MindXCanTho@2026';

  const existingAdmin = await AdminUser.findOne({ username: adminUsername });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await AdminUser.create({
      username: adminUsername,
      passwordHash,
      fullName: 'Quản trị viên MindX Cần Thơ',
    });
    console.log(`[Seed] Created default admin user "${adminUsername}"`);
  }

  const existingConfig = await SiteConfig.findOne({ key: 'main' });
  if (!existingConfig) {
    await SiteConfig.create({ key: 'main' });
    console.log('[Seed] Created default SiteConfig');
  }

  if ((await Program.countDocuments()) === 0) {
    await Program.insertMany(DEFAULT_PROGRAMS);
    console.log(`[Seed] Inserted ${DEFAULT_PROGRAMS.length} default programs`);
  }

  if ((await StudentProject.countDocuments()) === 0) {
    await StudentProject.insertMany(DEFAULT_PROJECTS);
    console.log(`[Seed] Inserted ${DEFAULT_PROJECTS.length} default student projects`);
  }

  if ((await ActivityPhoto.countDocuments()) === 0) {
    await ActivityPhoto.insertMany(DEFAULT_ACTIVITIES);
    console.log(`[Seed] Inserted ${DEFAULT_ACTIVITIES.length} default activity photos`);
  }

  if ((await Faq.countDocuments()) === 0) {
    await Faq.insertMany(DEFAULT_FAQS);
    console.log(`[Seed] Inserted ${DEFAULT_FAQS.length} default FAQs`);
  }
}
