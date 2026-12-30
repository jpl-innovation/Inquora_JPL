import type { Mission } from '../../lib/missions/type.ts';

const mission: Mission = {
  lesson: 'source-detective',
  tone: 'sky',
  art: 'source',
  minutes: '10-15',
  real: true,
  note: 'Bài này dùng bản rút gọn của một nghiên cứu có thật. Số liệu giữ đúng như bài gốc. Linh, Khôi và An là nhân vật giả định.',
  stages: [
    {
      id: 'meet',
      name: 'Làm quen',
      title: 'Nghiên cứu này nói về điều gì?',
      say: { who: 'linh', text: 'Chào bạn. Câu lạc bộ báo trường nhờ nhóm bạn kiểm tra một tin: “Khoa học chứng minh mạng xã hội làm học sinh ngủ kém.” Tin đó dẫn một bài nghiên cứu. Nhóm đã tìm được bài gốc rồi, bạn đọc cùng nhóm nhé.' },
      blocks: [
        { type: 'read', id: 'meet-read', paper: ['background', 'question'] },
        {
          type: 'ask',
          id: 'about',
          question: 'Nghiên cứu này chủ yếu tìm hiểu điều gì?',
          options: [
            { id: 'timetable', text: 'Thời khóa biểu ở trường ảnh hưởng thế nào tới kết quả học tập.', why: 'Bài này không nói về thời khóa biểu hay điểm số. Hãy đọc lại phần câu hỏi nghiên cứu (Research Question): hai điều được đặt cạnh nhau là gì?' },
            { id: 'sleep', text: 'Việc dùng mạng xã hội liên hệ thế nào với giấc ngủ của thanh thiếu niên.', right: true, why: 'Nghiên cứu xem việc dùng mạng xã hội liên hệ thế nào với giờ đi ngủ và chất lượng giấc ngủ do học sinh tự đánh giá. Nhóm nghiên cứu cũng xem quy định của cha mẹ có làm thay đổi những mối liên hệ này không.', then: 'Vậy là đúng bài mà tin kia nhắc tới. Giờ xem họ làm thế nào.' },
            { id: 'income', text: 'Thu nhập của cha mẹ liên hệ thế nào với việc học của con.', why: 'Cha mẹ có xuất hiện trong bài, nhưng qua các quy định trước giờ ngủ, không phải qua thu nhập.' },
          ],
        },
      ],
    },
    {
      id: 'inspect',
      name: 'Phương pháp',
      title: 'Họ đã làm nghiên cứu thế nào?',
      say: { who: 'khoi', text: 'Mình phụ trách phần phương pháp. Bạn đã biết ai tham gia và họ trả lời bằng cách nào. Để biết [[mẫu|sample]] này có thể đại diện cho ai, bạn còn cần thêm một thông tin.' },
      blocks: [
        {
          type: 'read',
          id: 'inspect-read',
          title: 'Phiếu thông tin nghiên cứu',
          rows: [
            ['Đối tượng', '2.021 thanh thiếu niên'],
            ['Tuổi', '11 đến 17'],
            ['Nơi thực hiện', 'Hà Lan'],
            ['Thiết kế', '[[Nghiên cứu theo chiều dọc|longitudinal]], hỏi hai lần cách nhau một năm'],
            ['Cách thu thập', 'Phiếu hỏi, học sinh [[tự trả lời|self-report]]'],
          ],
          source: 'Rút gọn từ phần Methods của bài gốc',
        },
        {
          type: 'ask',
          id: 'missing',
          who: 'khoi',
          question: 'Biết thêm điều gì sẽ giúp bạn hiểu rõ mẫu nghiên cứu hơn?',
          options: [
            { id: 'chosen', text: 'Người tham gia được chọn như thế nào.', right: true, why: 'Cách chọn cho biết nhóm được hỏi giống những thanh thiếu niên khác tới đâu, và kết quả có áp dụng cho nơi khác được không.', then: 'Mình tra bài gốc rồi. Người tham gia học ở sáu trường trung học, làm phiếu trên máy tính trong giờ học. Giữa chừng một trường rút lui. Vì vậy, chưa thể kết luận rằng kết quả này đúng với mọi thanh thiếu niên hay với học sinh Việt Nam.' },
            { id: 'opinion', text: 'Các tác giả có thích mạng xã hội không.', why: 'Biết quan điểm của tác giả có thể thú vị, nhưng nó không cho biết ai đã được hỏi.' },
            { id: 'apps', text: 'Học sinh thích ứng dụng nào nhất.', why: 'Đây là một câu hỏi khác về việc dùng mạng xã hội. Nó không cho biết nhóm này được chọn ra sao.' },
          ],
        },
      ],
    },
    {
      id: 'evidence',
      name: 'Bằng chứng',
      title: 'Bằng chứng có nói vậy không?',
      say: { who: 'an', text: 'Mình vừa viết nháp một câu cho bài đăng. Bạn đối chiếu câu này với hai kết quả của nghiên cứu giúp mình nhé. Bằng chứng có ủng hộ câu này không?' },
      blocks: [
        {
          type: 'read',
          id: 'evidence-read',
          title: 'Hai kết quả từ nghiên cứu',
          rows: [
            ['Giờ đi ngủ', 'Trong nhóm được hỏi, những học sinh dùng mạng xã hội thường xuyên hơn có xu hướng đi ngủ muộn hơn khi được hỏi lại một năm sau. [[β|beta]] = 0,14, [[p|p-value]] < 0,001'],
            ['Chất lượng giấc ngủ', 'Chưa đủ bằng chứng để nói tần suất dùng mạng xã hội dự đoán được chất lượng giấc ngủ do học sinh tự đánh giá một năm sau. Kết quả này không có [[ý nghĩa thống kê|significant]].'],
          ],
          source: 'Results 3.3, Table 2',
        },
        { type: 'read', id: 'draft', board: true, title: 'Câu nháp của An', text: ['Nghiên cứu chứng minh rằng dùng mạng xã hội thường xuyên làm học sinh ngủ kém.'] },
        {
          type: 'ask',
          id: 'supported',
          who: 'an',
          question: 'Kết quả nghiên cứu có ủng hộ nhận định này không?',
          options: [
            { id: 'yes', text: 'Có, kết quả cho thấy đúng như vậy.', why: 'Hãy đọc lại dòng thứ hai. Với chất lượng giấc ngủ, nghiên cứu không tìm thấy mối liên hệ có ý nghĩa thống kê. Và chữ “chứng minh… làm” nói về nguyên nhân.' },
            { id: 'no', text: 'Không, câu này đi xa hơn kết quả.', right: true, why: 'Tần suất dùng mạng xã hội [[dự đoán|predict]] được giờ đi ngủ muộn hơn. Với chất lượng giấc ngủ, kết quả không có ý nghĩa thống kê. Khảo sát hai lần cũng chưa đủ để kết luận rằng dùng mạng xã hội khiến học sinh đi ngủ muộn hơn.', then: 'May mà hỏi bạn. Mình sửa thành: “Học sinh dùng mạng xã hội thường xuyên hơn có xu hướng đi ngủ muộn hơn một năm sau.”' },
          ],
        },
      ],
    },
    {
      id: 'verdict',
      name: 'Nhận xét',
      title: 'Bạn đánh giá nghiên cứu này thế nào?',
      say: { who: 'linh', text: 'Đến lúc trả lời câu lạc bộ báo trường. Nhóm mình nên nói gì về nghiên cứu này?' },
      blocks: [
        {
          type: 'read',
          id: 'verdict-read',
          title: 'Những gì nhóm mình đã biết',
          rows: [
            ['Quy mô', '2.021 thanh thiếu niên, trong đó 1.422 em trả lời cả hai lần khảo sát cách nhau một năm'],
            ['Dữ liệu', 'Học sinh tự trả lời phiếu hỏi'],
            ['Kết quả chính', 'Học sinh dùng mạng xã hội thường xuyên hơn có xu hướng đi ngủ muộn hơn'],
            ['Chưa cho biết', 'Điều này có gây ra điều kia hay không'],
          ],
        },
        {
          type: 'ask',
          id: 'verdict',
          question: 'Nhận xét nào công bằng nhất?',
          options: [
            { id: 'proves', text: 'Nghiên cứu chứng minh mạng xã hội gây ra vấn đề giấc ngủ ở mọi thanh thiếu niên.', why: 'Có hai chỗ đi quá xa: “gây ra” và “mọi”. Nghiên cứu thấy một mối liên hệ, ở một nhóm học sinh Hà Lan.' },
            { id: 'useless', text: 'Nghiên cứu không đáng tin, vì chỉ dùng phiếu hỏi.', why: 'Phiếu hỏi có điểm yếu, nhưng không vì thế mà mất hết giá trị. Khảo sát hơn hai nghìn học sinh, trong đó 1.422 em trả lời cả hai lần, vẫn cho biết nhiều điều.' },
            { id: 'careful', text: 'Nghiên cứu cung cấp bằng chứng hữu ích, nhưng khi đọc kết quả, cần lưu ý những giới hạn của phương pháp.', right: true, why: 'Một nghiên cứu có giới hạn vẫn có ích. Người đọc giỏi nói được cả hai: nó cho thấy điều gì, và nó chưa cho thấy điều gì.', then: 'Mình gửi nhận xét này cho câu lạc bộ ngay. Bạn viết thêm một câu bằng lời của mình nhé.' },
          ],
        },
        {
          type: 'write',
          id: 'reply',
          label: 'Viết câu trả lời cho câu lạc bộ báo trường',
          hint: 'Một hoặc hai câu: nghiên cứu cho thấy điều gì, và chưa cho thấy điều gì.',
          tips: ['Bạn nói về giờ đi ngủ hay chất lượng giấc ngủ?', 'Có chữ nào nói về nguyên nhân không?', 'Người đọc có biết nghiên cứu hỏi ai không?'],
          max: 500,
          rules: [
            { rule: 'cause', say: 'Bạn dùng chữ “{word}”. Chữ này nói về nguyên nhân, còn nghiên cứu chỉ cho thấy hai điều đi cùng nhau.' },
            { rule: 'like', re: 'chứng minh (?!được)|prove', say: '“{word}” là chữ rất mạnh. Một nghiên cứu thường “cho thấy”, chứ hiếm khi “chứng minh”.' },
            { rule: 'like', re: 'tất cả|mọi (học sinh|người|thanh)|ai cũng', say: '“{word}” rộng hơn nhóm được hỏi. Nghiên cứu hỏi một nhóm học sinh ở Hà Lan.' },
            { rule: 'short', least: 8, say: 'Câu này mới có {word} chữ. Người đọc sẽ cần biết thêm: hỏi ai, và thấy gì?' },
          ],
          good: 'Không thấy chữ nào nói quá. Hãy đọc to một lần xem bạn bè có hiểu không.',
          sample: {
            text: 'Trong số 2.021 học sinh tham gia nghiên cứu ở Hà Lan, những bạn dùng mạng xã hội thường xuyên hơn có xu hướng đi ngủ muộn hơn khi được hỏi lại một năm sau. Nghiên cứu chưa xác định được nguyên nhân và chưa tìm thấy mối liên hệ có ý nghĩa thống kê với chất lượng giấc ngủ.',
            why: 'Câu này nói rõ đã hỏi ai, thấy gì, và dừng lại đúng chỗ bằng chứng dừng lại.',
          },
        },
      ],
    },
  ],
  piece: {
    title: 'Hồ sơ kiểm tra một nghiên cứu',
    name: { of: 'reply' },
    rows: [
      { label: 'Câu trả lời của mình cho câu lạc bộ báo trường', of: ['reply'] },
      { label: 'Nghiên cứu tìm hiểu', of: ['about'] },
      { label: 'Điều cần biết thêm về mẫu', of: ['missing'] },
      { label: 'Bằng chứng có ủng hộ nhận định “mạng xã hội làm học sinh ngủ kém” không?', of: ['supported'] },
      { label: 'Nhận xét của mình về nghiên cứu', of: ['verdict'] },
    ],
  },
  close: 'Đừng tin ngay một kết luận. Hãy xem họ làm thế nào, thấy gì, và chưa thấy gì.',
};
export default mission;
