// The one real study every mission is built on. Every number was checked against the published paper on 27 December 2026
// (its text and its Tables 1 and 2). Change a number here only with the paper open beside it.
import type { PaperPart } from '../lib/missions/type.ts';

export const paper = {
  title: 'Social Media Use and Adolescents’ Sleep: A Longitudinal Study on the Protective Role of Parental Rules Regarding Internet Use before Sleep',
  authors: 'Regina J.J.M. van den Eijnden, Suzanne M. Geurts, Tom F.M. ter Bogt, Vincent G. van der Rijst, Ina M. Koning',
  journal: 'International Journal of Environmental Research and Public Health, 18(3), 1346',
  year: '2021',
  link: 'https://doi.org/10.3390/ijerph18031346',
  license: 'https://creativecommons.org/licenses/by/4.0/',
  file: '/ijerph-18-01346-v3.pdf', // in public/, exactly as it was published. Its page numbers are the `page` below
  credit: 'Bản rút gọn để học, do INQUORA viết lại bằng tiếng Việt từ bài báo gốc. Bài gốc dài hơn, © 2021 các tác giả, dùng giấy phép CC BY 4.0.',
};

/** The short version, in five parts. */
export const parts: Record<PaperPart, { name: string; vi: string; page: number; text: string[]; rows?: [string, string][]; findings?: { id: string; title: string; text: string; numbers: string; source: string; page: number }[] }> = {
  background: {
    name: 'Background',
    vi: 'Bối cảnh',
    page: 1,
    text: [
      'Nhiều nghiên cứu trước đây ghi nhận mối liên hệ giữa việc dùng mạng xã hội nhiều và chất lượng giấc ngủ kém. Tuy nhiên, gần như tất cả chỉ khảo sát một lần nên chưa xác định được điều gì xảy ra trước.',
      'Nhóm tác giả tách hai điều: [[tần suất dùng|frequency]] mạng xã hội, và [[dùng có vấn đề|problematic]], tức là mất kiểm soát và ảnh hưởng tới việc hằng ngày.',
      'Họ cũng hỏi: quy định của cha mẹ về Internet và điện thoại trước giờ ngủ có giúp được gì không?',
    ],
  },
  question: {
    name: 'Research question',
    vi: 'Câu hỏi nghiên cứu',
    page: 3,
    text: ['Tần suất dùng mạng xã hội và việc dùng có vấn đề liên hệ thế nào với giờ đi ngủ và chất lượng giấc ngủ tự đánh giá của thanh thiếu niên? Quy định của cha mẹ về Internet và điện thoại trước giờ ngủ có làm mối liên hệ đó thay đổi không?'],
  },
  method: {
    name: 'Methods',
    vi: 'Phương pháp',
    page: 4,
    text: ['Ban đầu có 2.708 học sinh ở sáu trường tham gia. Sau khi một trường rút lui, còn 2.030 học sinh, trong đó 608 học sinh không trả lời lần hai. Sau khi loại những dữ liệu không dùng được, nhóm nghiên cứu phân tích dữ liệu của 2.021 học sinh, gồm cả những em chỉ trả lời lần đầu.'],
    rows: [
      ['Thiết kế', '[[Nghiên cứu theo chiều dọc|longitudinal]], hỏi hai lần cách nhau một năm'],
      ['Người tham gia', 'Dữ liệu của 2.021 thanh thiếu niên'],
      ['Tuổi', '11 đến 17, trung bình 13,86'],
      ['Nơi thực hiện', 'Các trường trung học ở Hà Lan'],
      ['Thời gian', 'Tháng 2 năm 2017 (T1) và tháng 2 năm 2018 (T2)'],
      ['Công cụ', 'Phiếu hỏi trên máy tính, học sinh [[tự trả lời|self-report]] trong giờ học'],
    ],
  },
  findings: {
    name: 'Key findings',
    vi: 'Phát hiện chính',
    page: 6,
    text: [],
    findings: [
      { id: 'bedtime', title: 'Tần suất dùng và giờ đi ngủ', text: 'Những học sinh cho biết mình dùng mạng xã hội thường xuyên hơn trong lần khảo sát đầu có xu hướng đi ngủ muộn hơn một năm sau.', numbers: '[[β|beta]] = 0,14, [[p|p-value]] < 0,001', source: 'Results 3.3, Table 2', page: 6 },
      { id: 'quality', title: 'Tần suất dùng và chất lượng giấc ngủ', text: 'Tần suất dùng mạng xã hội mà học sinh cho biết trong lần khảo sát đầu không dự đoán được chất lượng giấc ngủ các bạn tự đánh giá một năm sau.', numbers: '[[β|beta]] = −0,04, không có [[ý nghĩa thống kê|significant]]', source: 'Results 3.3, Table 2', page: 6 },
      { id: 'problematic', title: 'Dùng có vấn đề và giờ đi ngủ', text: 'Khi xét riêng, việc dùng có vấn đề cũng dự đoán giờ đi ngủ muộn hơn (β = 0,07, p < 0,01). Khi xét cùng lúc với tần suất dùng, chỉ còn tần suất dùng là có ý nghĩa thống kê.', numbers: 'Mô hình chung: tần suất β = 0,13, dùng có vấn đề β = 0,04 (không có ý nghĩa thống kê)', source: 'Results 3.3, Table 2', page: 7 },
      { id: 'rules', title: 'Quy định của cha mẹ', text: 'Trong nhóm dùng mạng xã hội ít hơn mức trung bình, những bạn hầu như không được dùng Internet trước giờ ngủ hoặc mang điện thoại vào phòng ngủ thường đi ngủ sớm hơn hoặc tự đánh giá giấc ngủ tốt hơn. Ở nhóm dùng nhiều, nhóm nghiên cứu không thấy mối liên hệ này.', numbers: '4 trong 8 phép thử có hoặc gần có ý nghĩa thống kê', source: 'Results 3.4', page: 7 },
    ],
  },
  limits: {
    name: 'Limitations',
    vi: 'Hạn chế',
    page: 9,
    text: [
      'Dữ liệu do học sinh tự khai, không đo bằng máy.',
      'So với nhóm tiếp tục tham gia, những học sinh bỏ khảo sát giữa chừng thường lớn tuổi hơn, dùng mạng xã hội nhiều hơn và đi ngủ muộn hơn.',
      'Một số kết quả về quy định của cha mẹ chỉ gần đạt mức có ý nghĩa thống kê.',
      'Nghiên cứu không hỏi về sức khỏe, kể cả sức khỏe tinh thần, hay việc sử dụng caffeine và nicotine. Đây là những điều cũng ảnh hưởng tới giấc ngủ.',
    ],
  },
};

/** One number to look up in the real paper, as a researcher would. */
export const check = {
  title: 'Tự kiểm tra một con số',
  text: 'Bản tóm tắt ghi β = 0,14 cho giờ đi ngủ. Con số đó ở đâu trong bài gốc?',
  steps: [
    'Mở trang 6 và tìm Table 2.',
    'Trong phần “Frequency of Social Media Use”, xem dòng cuối, “Frequency social media use T1”. Ở cột β dưới “Bedtime T2”, bạn sẽ thấy 0.14 kèm hai dấu sao.',
    'Xem dòng “Note” dưới bảng, ở trang 7: hai dấu sao nghĩa là p < 0.001.',
  ],
  why: 'Ở phần cuối của bảng, cùng dòng đó lại ghi 0.13. Đó là vì mô hình cuối xét cùng lúc hai điều: tần suất dùng mạng xã hội và việc dùng có vấn đề.',
};

/** Hard words. Pressing one in a mission shows its meaning. */
export const terms: Record<string, { term: string; vi: string; meaning: string }> = {
  longitudinal: { term: 'Longitudinal study', vi: 'nghiên cứu theo chiều dọc', meaning: 'nghiên cứu theo dõi cùng một nhóm người qua nhiều thời điểm, để xem điều gì thay đổi theo thời gian' },
  'cross-sectional': { term: 'Cross-sectional study', vi: 'nghiên cứu cắt ngang', meaning: 'nghiên cứu thu thập dữ liệu tại một thời điểm, giống như chụp một tấm ảnh' },
  frequency: { term: 'Frequency of social media use', vi: 'tần suất dùng mạng xã hội', meaning: 'bạn đăng bài, nhắn tin, xem mạng xã hội bao nhiêu lần' },
  problematic: { term: 'Problematic social media use', vi: 'dùng mạng xã hội có vấn đề', meaning: 'khó dừng lại, và việc dùng làm ảnh hưởng tới học tập, bạn bè hay giấc ngủ' },
  'self-report': { term: 'Self-report', vi: 'tự báo cáo', meaning: 'người tham gia tự kể về mình, nên có thể nhớ sai hoặc nói chưa đúng' },
  sample: { term: 'Sample', vi: 'mẫu', meaning: 'nhóm người thật sự được hỏi, không phải tất cả mọi người' },
  population: { term: 'Population', vi: 'tổng thể', meaning: 'toàn bộ nhóm người mà nghiên cứu muốn nói tới' },
  dropout: { term: 'Dropout', vi: 'bỏ giữa chừng', meaning: 'những người bắt đầu nhưng không tham gia tới cuối' },
  predict: { term: 'Predict', vi: 'dự đoán', meaning: 'dùng thông tin ở lần đo đầu để ước đoán kết quả ở lần đo sau. Dự đoán được kết quả chưa đủ để kết luận về quan hệ nhân quả' },
  beta: { term: 'β (beta)', vi: 'hệ số beta', meaning: 'trong bài này, con số cho biết một yếu tố dự đoán kết quả mạnh tới đâu và theo chiều nào, khi đã tính đến các yếu tố khác. Gần 0 là rất yếu; số dương nghĩa là yếu tố đó càng cao thì kết quả được dự đoán càng cao' },
  'p-value': { term: 'p-value', vi: 'giá trị p', meaning: 'nếu thực sự không có mối liên hệ nào, đây là xác suất thu được kết quả mạnh bằng hoặc mạnh hơn kết quả đã quan sát. Giá trị càng nhỏ thì kết quả càng khó giải thích nếu giả định không có mối liên hệ' },
  significant: { term: 'Statistically significant', vi: 'có ý nghĩa thống kê', meaning: 'giá trị p nhỏ hơn ngưỡng mà nhóm nghiên cứu đặt ra, nên nếu thật ra không có mối liên hệ nào thì rất hiếm khi gặp kết quả như vậy. Điều này không có nghĩa là mối liên hệ lớn hay quan trọng trong thực tế' },
  association: { term: 'Association', vi: 'mối liên hệ', meaning: 'hai biến số có liên hệ với nhau. Chỉ dựa vào mối liên hệ này thì chưa thể kết luận biến số này gây ra thay đổi ở biến số kia' },
  causation: { term: 'Causation', vi: 'quan hệ nhân quả', meaning: 'điều này làm cho điều kia xảy ra' },
  overclaim: { term: 'Overclaim', vi: 'kết luận quá mức', meaning: 'kết luận đi xa hơn những gì bằng chứng cho phép' },
  variable: { term: 'Variable', vi: 'biến số', meaning: 'điều có thể khác nhau giữa mọi người và đo được, như số giờ ngủ' },
  gap: { term: 'Research gap', vi: 'khoảng trống nghiên cứu', meaning: 'điều các nghiên cứu trước chưa trả lời, hoặc trả lời chưa đủ' },
  mean: { term: 'Mean', vi: 'số trung bình', meaning: 'số trung bình: cộng tất cả các giá trị rồi chia cho số giá trị đã cộng' },
  sd: { term: 'Standard deviation', vi: 'độ lệch chuẩn', meaning: 'các con số nằm gần hay tản xa số trung bình. Càng lớn thì mọi người càng khác nhau' },
  convenience: { term: 'Convenience sampling', vi: 'chọn mẫu thuận tiện', meaning: 'chọn những người dễ gặp nhất, như bạn cùng trường' },
  random: { term: 'Random sampling', vi: 'chọn mẫu ngẫu nhiên', meaning: 'chọn người bằng cách ngẫu nhiên thay vì theo ý mình. Khi bốc thăm đơn giản, ai trong danh sách cũng có cơ hội được chọn như nhau' },
  consent: { term: 'Informed consent', vi: 'đồng thuận sau khi được giải thích', meaning: 'người tham gia hiểu mục đích và cách tiến hành nghiên cứu rồi tự nguyện đồng ý tham gia. Người dưới 18 tuổi thường cần thêm sự đồng ý của cha mẹ' },
  control: { term: 'Control variable', vi: 'biến kiểm soát', meaning: 'yếu tố khác cũng có thể ảnh hưởng tới kết quả, nên nhóm nghiên cứu giữ cố định hoặc đo lại để tính đến khi phân tích' },
  review: { term: 'Review', vi: 'bài tổng quan', meaning: 'bài tổng hợp và so sánh nhiều nghiên cứu đã có, thay vì tự thu thập dữ liệu mới' },
  moderate: { term: 'Moderate', vi: 'điều tiết', meaning: 'làm thay đổi độ mạnh hoặc chiều của mối liên hệ giữa hai điều' },
};
