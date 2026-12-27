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
  credit: 'Bản rút gọn để học, do INQUORA viết lại bằng tiếng Việt từ bài báo gốc. Bài gốc dài hơn và dùng giấy phép CC BY 4.0.',
};

/** The short version, in five parts. */
export const parts: Record<PaperPart, { name: string; vi: string; text: string[]; rows?: [string, string][]; findings?: { id: string; title: string; text: string; numbers: string; source: string }[] }> = {
  background: {
    name: 'Background',
    vi: 'Bối cảnh',
    text: [
      'Nhiều nghiên cứu trước đã thấy dùng mạng xã hội nhiều đi cùng với ngủ kém. Nhưng gần như tất cả chỉ hỏi một lần, nên không biết điều gì có trước.',
      'Nhóm tác giả tách hai điều: [[tần suất dùng|frequency]] mạng xã hội, và [[dùng có vấn đề|problematic]], tức là mất kiểm soát và ảnh hưởng tới việc hằng ngày.',
      'Họ cũng hỏi: quy định của cha mẹ về Internet và điện thoại trước giờ ngủ có giúp được gì không?',
    ],
  },
  question: {
    name: 'Research question',
    vi: 'Câu hỏi nghiên cứu',
    text: ['Tần suất dùng mạng xã hội và việc dùng có vấn đề liên hệ thế nào với giờ đi ngủ và chất lượng giấc ngủ tự đánh giá của thanh thiếu niên? Quy định của cha mẹ về Internet và điện thoại trước giờ ngủ có làm mối liên hệ đó thay đổi không?'],
  },
  method: {
    name: 'Methods',
    vi: 'Phương pháp',
    text: ['Nghiên cứu bắt đầu với 2.708 học sinh ở sáu trường. Một trường rút lui, một số dữ liệu không dùng được, nên bài phân tích 2.021 em. Trong 2.030 em còn lại sau khi trường đó rút, 608 em không trả lời lần hai.'],
    rows: [
      ['Thiết kế', '[[Longitudinal|longitudinal]], hỏi hai lần cách nhau một năm'],
      ['Người tham gia', '2.021 thanh thiếu niên được phân tích'],
      ['Tuổi', '11 đến 17, trung bình 13,86'],
      ['Nơi thực hiện', 'Các trường trung học ở Hà Lan'],
      ['Thời gian', 'Tháng 2 năm 2017 (T1) và tháng 2 năm 2018 (T2)'],
      ['Công cụ', 'Phiếu hỏi trên máy tính, học sinh [[tự trả lời|self-report]] trong giờ học'],
    ],
  },
  findings: {
    name: 'Key findings',
    vi: 'Kết quả chính',
    text: [],
    findings: [
      { id: 'bedtime', title: 'Tần suất dùng và giờ đi ngủ', text: 'Em nào dùng mạng xã hội thường xuyên hơn ở lần hỏi đầu thì một năm sau có xu hướng đi ngủ muộn hơn.', numbers: '[[β|beta]] = 0,14, [[p|p-value]] < 0,001', source: 'Results 3.3, Table 2' },
      { id: 'quality', title: 'Tần suất dùng và chất lượng giấc ngủ', text: 'Tần suất dùng ở lần hỏi đầu không dự đoán được chất lượng giấc ngủ tự đánh giá một năm sau.', numbers: '[[β|beta]] = −0,04, không có [[ý nghĩa thống kê|significant]]', source: 'Results 3.3, Table 2' },
      { id: 'problematic', title: 'Dùng có vấn đề và giờ đi ngủ', text: 'Khi xét riêng, việc dùng có vấn đề cũng dự đoán giờ đi ngủ muộn hơn (β = 0,07, p < 0,01). Khi xét cùng lúc với tần suất dùng, chỉ còn tần suất dùng là có ý nghĩa thống kê.', numbers: 'Mô hình chung: tần suất β = 0,13, dùng có vấn đề β = 0,04 (không có ý nghĩa thống kê)', source: 'Results 3.3, Table 2' },
      { id: 'rules', title: 'Quy định của cha mẹ', text: 'Quy định chặt trước giờ ngủ đi cùng với ngủ sớm hơn và ngủ ngon hơn, nhưng chỉ ở những em ít dùng mạng xã hội. Ở những em dùng nhiều, quy định không tạo ra khác biệt.', numbers: '4 trong 8 phép thử có hoặc gần có ý nghĩa thống kê', source: 'Results 3.4' },
    ],
  },
  limits: {
    name: 'Limitations',
    vi: 'Giới hạn',
    text: [
      'Dữ liệu do học sinh tự khai, không đo bằng máy.',
      'Những em bỏ giữa chừng khác với những em ở lại: lớn tuổi hơn, dùng mạng xã hội nhiều hơn và ngủ muộn hơn.',
      'Một số kết quả về quy định của cha mẹ chỉ gần đạt mức có ý nghĩa thống kê.',
      'Nghiên cứu không hỏi về sức khỏe (tinh thần), caffeine và nicotine. Đây là những điều cũng ảnh hưởng tới giấc ngủ.',
    ],
  },
};

/** Hard words. Pressing one in a mission shows its meaning. */
export const terms: Record<string, { term: string; meaning: string }> = {
  longitudinal: { term: 'Longitudinal study', meaning: 'nghiên cứu hỏi cùng một nhóm người nhiều lần, để xem điều gì thay đổi theo thời gian' },
  'cross-sectional': { term: 'Cross-sectional study', meaning: 'nghiên cứu chỉ hỏi một lần, giống như chụp một tấm ảnh' },
  frequency: { term: 'Frequency of social media use', meaning: 'bạn đăng bài, nhắn tin, xem mạng xã hội bao nhiêu lần' },
  problematic: { term: 'Problematic social media use', meaning: 'khó dừng lại, và việc dùng làm ảnh hưởng tới học tập, bạn bè hay giấc ngủ' },
  'self-report': { term: 'Self-report', meaning: 'người tham gia tự kể về mình, nên có thể nhớ sai hoặc nói chưa đúng' },
  sample: { term: 'Sample', meaning: 'nhóm người thật sự được hỏi, không phải tất cả mọi người' },
  population: { term: 'Population', meaning: 'toàn bộ nhóm người mà nghiên cứu muốn nói tới' },
  dropout: { term: 'Dropout', meaning: 'những người bắt đầu nhưng không tham gia tới cuối' },
  predict: { term: 'Predict', meaning: 'biết điều này ở lần đầu thì đoán được phần nào điều kia ở lần sau. Dự đoán được không có nghĩa là gây ra' },
  beta: { term: 'β (beta)', meaning: 'con số cho biết hai điều đi cùng nhau mạnh tới đâu và theo chiều nào. Gần 0 là rất yếu, số dương là cùng tăng' },
  'p-value': { term: 'p-value', meaning: 'nếu thật ra không có mối liên hệ nào, khả năng thấy một kết quả như thế này là bao nhiêu. Số càng nhỏ càng khó là do may rủi' },
  significant: { term: 'Statistically significant', meaning: 'khó xảy ra chỉ do may rủi. Từ này không có nghĩa là lớn hay quan trọng' },
  association: { term: 'Association', meaning: 'hai điều thay đổi cùng nhau. Chưa biết điều nào gây ra điều nào' },
  causation: { term: 'Causation', meaning: 'điều này làm cho điều kia xảy ra' },
  overclaim: { term: 'Overclaim', meaning: 'kết luận đi xa hơn những gì bằng chứng cho phép' },
  variable: { term: 'Variable', meaning: 'điều có thể khác nhau giữa mọi người và đo được, như số giờ ngủ' },
  gap: { term: 'Research gap', meaning: 'điều các nghiên cứu trước chưa trả lời, hoặc trả lời chưa đủ' },
  mean: { term: 'Mean', meaning: 'số trung bình: cộng tất cả rồi chia cho số người' },
  sd: { term: 'Standard deviation', meaning: 'các con số nằm gần hay tản xa số trung bình. Càng lớn thì mọi người càng khác nhau' },
  convenience: { term: 'Convenience sampling', meaning: 'chọn những người dễ gặp nhất, như bạn cùng trường' },
  random: { term: 'Random sampling', meaning: 'bốc thăm, để ai trong nhóm cũng có cơ hội được chọn như nhau' },
  consent: { term: 'Informed consent', meaning: 'người tham gia hiểu nghiên cứu làm gì và tự đồng ý. Người dưới 18 tuổi thường cần thêm cha mẹ đồng ý' },
  control: { term: 'Control variable', meaning: 'điều khác cũng có thể ảnh hưởng tới kết quả, nên phải ghi lại để tính tới' },
  review: { term: 'Review', meaning: 'bài gom và so sánh nhiều nghiên cứu đã có, thay vì tự đi hỏi thêm' },
  moderate: { term: 'Moderate', meaning: 'làm cho mối liên hệ giữa hai điều mạnh lên hoặc yếu đi' },
};
