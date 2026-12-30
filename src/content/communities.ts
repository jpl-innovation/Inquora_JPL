/** The communities of the forum. Their ids are also in firebase/firestore.rules; a test compares them. */
export const communities: { id: string; name: string; text: string }[] = [
  { id: 'methods', name: 'Cách làm nghiên cứu', text: 'Đặt câu hỏi, tìm tài liệu, chọn phương pháp, đọc dữ liệu.' },
  { id: 'feedback', name: 'Góp ý bài', text: 'Đưa một phần dự án của bạn ra để xin góp ý.' },
  { id: 'economics', name: 'Kinh tế', text: 'Tiền tiêu vặt, giá cả, việc làm, thói quen mua sắm.' },
  { id: 'psychology', name: 'Tâm lý học', text: 'Giấc ngủ, sự tập trung, cảm xúc, tình bạn.' },
  { id: 'physics', name: 'Vật lý', text: 'Thí nghiệm, đo đạc, những điều lạ quanh bạn.' },
  { id: 'biology', name: 'Sinh học', text: 'Cây cối, động vật, cơ thể, dinh dưỡng.' },
  { id: 'environment', name: 'Môi trường', text: 'Rác thải, nước, không khí, thời tiết nơi bạn sống.' },
  { id: 'technology', name: 'Công nghệ', text: 'Mạng xã hội, AI, lập trình, robot.' },
];
