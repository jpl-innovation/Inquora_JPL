import type { Craap, Source, SourceGroup, SourceId } from '../../lib/types.ts';

// Every source here is made up for practice, and the page says so. One for each type in the team's plan.
// `fair` is the range of ratings INQUORA would accept, `why` is what a student reads when theirs is outside it.

export const question = {
  en: 'How is social media use before bedtime related to sleep quality among high school students?',
  vi: 'Việc dùng mạng xã hội trước khi ngủ liên quan thế nào đến chất lượng giấc ngủ của học sinh THPT?',
};

export const craap: Record<Craap, { name: string; vi: string; ask: string }> = {
  currency: { name: 'Currency', vi: 'Tính cập nhật', ask: 'Thông tin có còn đúng với hiện nay không?' },
  relevance: { name: 'Relevance', vi: 'Tính liên quan', ask: 'Nguồn này có giúp trả lời câu hỏi nghiên cứu không?' },
  authority: { name: 'Authority', vi: 'Thẩm quyền', ask: 'Ai viết, ai xuất bản, họ có chuyên môn không?' },
  accuracy: { name: 'Accuracy', vi: 'Độ chính xác', ask: 'Có bằng chứng để bạn kiểm tra lại không?' },
  purpose: { name: 'Purpose', vi: 'Mục đích', ask: 'Viết để cung cấp thông tin, thuyết phục hay bán hàng?' },
};
export const CRAAP = Object.keys(craap) as Craap[];

export const groups: Record<SourceGroup, string> = {
  academic: 'Academic Sources (nguồn học thuật)',
  institutional: 'Institutional Sources (nguồn từ tổ chức)',
  general: 'General Sources (nguồn phổ thông)',
};

export const sources: Record<SourceId, Source> = {
  journal: {
    id: 'journal',
    group: 'academic',
    kind: 'Bài báo khoa học',
    year: 2024,
    title: 'Dùng mạng xã hội trước khi ngủ và chất lượng giấc ngủ của học sinh THPT',
    publisher: 'Tạp chí Giấc ngủ Học đường',
    order: ['authority', 'currency', 'relevance', 'accuracy', 'purpose'],
    clues: {
      authority: {
        text: 'Nguyễn Minh An và Trần Thu Hà, giảng viên Tâm lý học, Đại học Hoa Phượng. Hai chuyên gia phản biện đã đọc bài trước khi đăng.',
        found: 'Tác giả dạy đúng ngành. Bài được chuyên gia khác đọc trước khi đăng.',
        fair: [3, 4],
        why: 'Tác giả có chuyên môn đúng chủ đề và bài đã qua phản biện. Đây là hai dấu hiệu tốt về độ tin cậy.',
      },
      currency: {
        text: 'Đăng tháng 5 năm 2024',
        found: 'Bài được đăng cách đây vài năm, khi học sinh đã quen dùng mạng xã hội.',
        fair: [3, 4],
        why: 'Bài còn mới so với chủ đề này, nên không có lý do để chấm thấp.',
      },
      relevance: {
        text: 'Bài tìm hiểu việc dùng mạng xã hội trong một giờ trước khi ngủ liên quan thế nào đến chất lượng giấc ngủ của học sinh lớp 10 đến lớp 12.',
        found: 'Đúng yếu tố, đúng kết quả, đúng nhóm người trong câu hỏi nghiên cứu.',
        fair: [3, 4],
        why: 'Nguồn này nói đúng yếu tố, kết quả và nhóm người mà câu hỏi cần.',
      },
      accuracy: {
        text: '412 học sinh ở ba trường trong một thành phố tự điền phiếu hỏi. Phiếu hỏi và 38 tài liệu tham khảo được in ở cuối bài.',
        found: 'Bạn có thể xem số liệu và phương pháp khảo sát. Tuy nhiên, học sinh tự trả lời phiếu hỏi và đều ở cùng một thành phố.',
        fair: [3, 4],
        why: 'Người đọc xem được cách làm và tài liệu tham khảo. Việc chỉ khảo sát một thành phố là điểm yếu, nhưng không làm mất giá trị của bài.',
      },
      purpose: {
        text: 'Nghiên cứu dùng kinh phí của trường. Tác giả cho biết không có lợi ích riêng liên quan đến kết quả.',
        found: 'Viết để báo cáo kết quả, không bán gì.',
        fair: [3, 4],
        why: 'Bài viết để cung cấp thông tin và nói rõ nguồn kinh phí.',
      },
    },
    strength: 'Nói đúng điều câu hỏi cần, và cho người đọc xem cách làm.',
    limit: 'Chỉ khảo sát một thành phố, và chưa chứng minh được điều này gây ra điều kia.',
    use: 'làm bằng chứng chính',
    rank: 5,
  },
  report: {
    id: 'report',
    group: 'institutional',
    kind: 'Báo cáo của tổ chức',
    year: 2023,
    title: 'Người trẻ và thiết bị số: báo cáo khảo sát',
    publisher: 'Viện Khảo sát Thanh niên',
    order: ['currency', 'authority', 'accuracy', 'relevance', 'purpose'],
    clues: {
      authority: {
        text: 'Nhóm khảo sát của Viện. Trang 2 ghi tên và chức danh của từng người.',
        found: 'Biết rõ tổ chức nào làm, ai làm và họ làm công việc gì.',
        fair: [3, 4],
        why: 'Tổ chức chuyên làm khảo sát và ghi rõ người thực hiện.',
      },
      currency: {
        text: 'Khảo sát năm 2022, công bố năm 2023',
        found: 'Số liệu mới vài năm.',
        fair: [3, 4],
        why: 'Số liệu còn khá mới so với chủ đề này.',
      },
      relevance: {
        text: 'Báo cáo dài 60 trang về điện thoại, mạng và trò chơi. Có một trang hỏi về giờ đi ngủ. Người trả lời từ 15 đến 24 tuổi.',
        found: 'Có nói tới giấc ngủ nhưng rất ít. Nhóm người rộng hơn học sinh THPT.',
        fair: [2, 3],
        why: 'Báo cáo chỉ dành một trang cho giờ đi ngủ. Nhóm tuổi được khảo sát rộng hơn nhóm học sinh THPT mà bạn muốn tìm hiểu.',
      },
      accuracy: {
        text: 'Phụ lục ghi cách chọn 5.200 người ở 12 tỉnh và in lại toàn bộ câu hỏi.',
        found: 'Nhiều người trả lời, cách làm ghi rõ, kiểm tra lại được.',
        fair: [3, 4],
        why: 'Phụ lục cho bạn thấy cách chọn người và câu hỏi đã dùng.',
      },
      purpose: {
        text: 'Báo cáo được một hãng điện thoại tài trợ.',
        found: 'Báo cáo cung cấp số liệu. Hãng điện thoại tài trợ cho khảo sát có lợi ích liên quan đến chủ đề này.',
        fair: [2, 3],
        why: 'Có tài trợ không có nghĩa là sai. Nhưng hãng điện thoại có lợi ích trong chủ đề này, nên cần đọc cẩn thận hơn.',
      },
    },
    strength: 'Khảo sát nhiều người và ghi rõ cách làm.',
    limit: 'Nhóm người quá rộng, chỉ có một trang về giấc ngủ, và do hãng điện thoại tài trợ.',
    use: 'cho thấy bối cảnh rộng hơn',
    rank: 4,
  },
  website: {
    id: 'website',
    group: 'general',
    kind: 'Trang web cá nhân',
    year: 2026,
    title: 'Bỏ mạng xã hội 7 ngày, mình ngủ ngon hẳn!',
    publisher: 'saodem.example',
    order: ['authority', 'currency', 'relevance', 'accuracy', 'purpose'],
    clues: {
      authority: {
        text: 'Viết bởi Sao Đêm, “người yêu giấc ngủ”',
        found: 'Chỉ có biệt danh. Không biết người viết là ai và có chuyên môn gì.',
        fair: [1, 2],
        why: 'Biệt danh không cho bạn biết ai chịu trách nhiệm về bài viết.',
      },
      currency: {
        text: 'Cập nhật tháng 3 năm 2026',
        found: 'Bài rất mới.',
        fair: [3, 4],
        why: 'Bài rất mới. Một nguồn yếu ở chỗ khác vẫn có thể mạnh ở điểm này.',
      },
      relevance: {
        text: 'Mình bỏ mạng xã hội bảy ngày và ghi lại giấc ngủ. Mình 27 tuổi, đã đi làm.',
        found: 'Đúng chủ đề, nhưng chỉ có một người, và không phải học sinh.',
        fair: [2, 3],
        why: 'Bài đúng chủ đề, nhưng một người đã đi làm không nói thay được cho học sinh THPT.',
      },
      accuracy: {
        text: '“90% học sinh mất ngủ vì mạng xã hội, ai cũng biết mà!”',
        found: 'Có một con số, nhưng không ghi lấy từ đâu nên không kiểm tra được.',
        fair: [1, 1],
        why: 'Một con số không có nguồn thì không phải là bằng chứng, dù nghe rất chắc chắn.',
      },
      purpose: {
        text: 'Cuối bài: nhập mã SAODEM để được giảm giá ứng dụng ngủ ngon.',
        found: 'Bài viết khuyến khích người đọc mua ứng dụng hỗ trợ giấc ngủ.',
        fair: [1, 2],
        why: 'Người viết có lợi khi bạn tin rằng mình ngủ không ngon.',
      },
    },
    strength: 'Rất mới và nói đúng chủ đề.',
    limit: 'Người viết chỉ dùng biệt danh. Bài không ghi nguồn số liệu và có quảng cáo ứng dụng.',
    use: 'gợi ý điều cần tìm hiểu thêm, không dùng làm bằng chứng',
    rank: 1,
  },
  book: {
    id: 'book',
    group: 'academic',
    kind: 'Sách chuyên ngành',
    year: 2009,
    title: 'Giấc ngủ tuổi thiếu niên',
    publisher: 'Nhà xuất bản Trăng Khuyết',
    order: ['authority', 'currency', 'purpose', 'relevance', 'accuracy'],
    clues: {
      authority: {
        text: 'Bác sĩ Lê Quang Vinh, hai mươi năm khám bệnh về giấc ngủ',
        found: 'Tác giả làm việc lâu năm đúng lĩnh vực giấc ngủ.',
        fair: [3, 4],
        why: 'Chuyên môn của tác giả rất sát với chủ đề giấc ngủ.',
      },
      currency: {
        text: 'Xuất bản năm 2009, chưa tái bản',
        found: 'Cuốn sách này được xuất bản cách đây hơn mười lăm năm. Cách học sinh dùng điện thoại nay đã khác nhiều.',
        fair: [1, 2],
        why: 'Kiến thức nền về giấc ngủ có thể vẫn dùng được. Nhưng với câu hỏi về mạng xã hội, sách này đã cũ.',
      },
      relevance: {
        text: 'Chín chương về nhịp ngủ, giấc mơ và giờ vào học. Không có chương nào về mạng xã hội.',
        found: 'Có nói về giấc ngủ của học sinh, nhưng thiếu hẳn yếu tố mạng xã hội.',
        fair: [1, 2],
        why: 'Sách hay vẫn có thể không trả lời câu hỏi của bạn. Ở đây thiếu một nửa câu hỏi: mạng xã hội.',
      },
      accuracy: {
        text: 'Cuối mỗi chương có danh sách nghiên cứu để người đọc tra lại.',
        found: 'Có tài liệu tham khảo, kiểm tra lại được.',
        fair: [3, 4],
        why: 'Mỗi chương đều chỉ cho bạn chỗ để tra lại.',
      },
      purpose: {
        text: 'Lời nói đầu: sách dành cho phụ huynh và giáo viên muốn hiểu giấc ngủ của con em.',
        found: 'Viết để giải thích, không bán gì ngoài cuốn sách.',
        fair: [3, 4],
        why: 'Mục đích của sách là giải thích, và tác giả nói rõ viết cho ai.',
      },
    },
    strength: 'Tác giả có chuyên môn, giải thích kỹ kiến thức nền về giấc ngủ.',
    limit: 'Đã cũ, và không nói gì về mạng xã hội.',
    use: 'hiểu kiến thức nền về giấc ngủ',
    rank: 3,
  },
  news: {
    id: 'news',
    group: 'general',
    kind: 'Bài báo điện tử',
    year: 2025,
    title: 'Vì sao con bạn ngủ gật trong lớp?',
    publisher: 'Báo Nhịp Trường',
    order: ['currency', 'authority', 'relevance', 'accuracy', 'purpose'],
    clues: {
      authority: {
        text: 'Phạm Hải Yến, phóng viên mảng giáo dục',
        found: 'Biết rõ ai viết. Người viết hiểu về trường học, nhưng không chuyên về giấc ngủ.',
        fair: [2, 3],
        why: 'Phóng viên có tên và có tòa soạn chịu trách nhiệm, nhưng không phải chuyên gia về giấc ngủ.',
      },
      currency: {
        text: 'Đăng ngày 12 tháng 11 năm 2025',
        found: 'Bài còn rất mới.',
        fair: [3, 4],
        why: 'Bài còn rất mới.',
      },
      relevance: {
        text: 'Bài kể về ba học sinh hay ngủ gật. Điện thoại là một trong nhiều lý do được nhắc tới.',
        found: 'Đúng nhóm học sinh, nhưng mạng xã hội chỉ được nhắc qua.',
        fair: [2, 3],
        why: 'Bài nói về học sinh ngủ gật, không đi sâu vào mạng xã hội trước khi ngủ.',
      },
      accuracy: {
        text: 'Bài trích lời hai phụ huynh, một bác sĩ, và nhắc tới “một nghiên cứu gần đây” mà không ghi tên.',
        found: 'Chỉ có vài câu chuyện. Không tra được nghiên cứu mà bài nhắc tới.',
        fair: [1, 2],
        why: 'Ba câu chuyện chưa đủ làm bằng chứng, và nghiên cứu không ghi tên thì bạn không tra lại được.',
      },
      purpose: {
        text: 'Viết cho phụ huynh, với tiêu đề là một câu hỏi để thu hút người đọc.',
        found: 'Bài báo cung cấp thông tin, nhưng cũng muốn thu hút nhiều người nhấp vào đọc.',
        fair: [2, 3],
        why: 'Bài có mục đích thông tin, nhưng cách đặt tiêu đề cho thấy bài cũng cần thu hút người đọc.',
      },
    },
    strength: 'Mới, dễ hiểu, cho thấy vấn đề trong lớp học.',
    limit: 'Chỉ có vài câu chuyện, và không ghi tên nghiên cứu được nhắc tới.',
    use: 'hiểu bối cảnh và xác định điều cần tìm hiểu thêm',
    rank: 2,
  },
};
export const sourceList = Object.values(sources);
