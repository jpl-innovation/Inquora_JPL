import type { Mission } from '../../lib/missions/type.ts';

// Both sources are made up, so their wording is written once here and used wherever it must match letter for letter.
const quoteA = 'Những học sinh cho biết có dùng mạng xã hội trong vòng 30 phút trước khi đi ngủ cũng có xu hướng cho biết chất lượng giấc ngủ thấp hơn';
const findingB = '62% học sinh được hỏi cho biết các em dùng mạng xã hội trong vòng 30 phút trước khi ngủ ít nhất bốn đêm mỗi tuần.';
const refA = 'Nguyễn, M. T., & Trần, H. P. (2023). Dùng mạng xã hội trước giờ ngủ và chất lượng giấc ngủ của học sinh trung học. Tạp chí Tuổi trẻ và Học tập, 8(2), 34–46.';
const refB = 'Lê, A. Q., & Phạm, N. D. (2024). Nếp sinh hoạt số của thanh thiếu niên thành thị: Kết quả khảo sát tại trường học. Tạp chí Nghiên cứu Vị thành niên Việt Nam, 5(1), 12–25.';
const madeUp = 'Tài liệu giả định, viết ra để luyện tập';

const mission: Mission = {
  lesson: 'citation-clinic',
  tone: 'ink',
  art: 'citation',
  minutes: '10-15',
  real: false,
  note: 'Mọi nguồn trong nhiệm vụ này đều là giả định: tác giả, nhan đề, tạp chí, số trang, câu trích và số liệu được viết ra để luyện tập. Đừng trích chúng trong bài thật. Linh, Khôi và An cũng là nhân vật giả định.',
  stages: [
    {
      id: 'find',
      name: 'Tìm nguồn',
      title: 'Ý này có cần ghi nguồn không?',
      say: { who: 'linh', text: 'Chào bạn. Nhóm mình có hai bài nghiên cứu về việc dùng mạng xã hội trước khi ngủ. Bạn giúp nhóm xem câu nào cần ghi nguồn và nên dẫn bài nào nhé.' },
      blocks: [
        {
          type: 'read',
          id: 'source-a',
          title: 'Nguồn A',
          source: madeUp,
          rows: [
            ['Tác giả', 'Nguyễn, M. T. và Trần, H. P.'],
            ['Năm', '2023'],
            ['Nhan đề', 'Dùng mạng xã hội trước giờ ngủ và chất lượng giấc ngủ của học sinh trung học'],
            ['Tạp chí', 'Tạp chí Tuổi trẻ và Học tập, tập 8, số 2, trang 34–46'],
            ['Đoạn ở trang 38', `“${quoteA}.”`],
          ],
        },
        {
          type: 'read',
          id: 'source-b',
          title: 'Nguồn B',
          source: madeUp,
          rows: [
            ['Tác giả', 'Lê, A. Q. và Phạm, N. D.'],
            ['Năm', '2024'],
            ['Nhan đề', 'Nếp sinh hoạt số của thanh thiếu niên thành thị: Kết quả khảo sát tại trường học'],
            ['Tạp chí', 'Tạp chí Nghiên cứu Vị thành niên Việt Nam, tập 5, số 1, trang 12–25'],
            ['Đoạn ở trang 17', `“${findingB}”`],
          ],
        },
        {
          type: 'sort',
          id: 'needs',
          title: 'Xếp bốn câu vào đúng chỗ',
          text: 'Câu nào không cần nguồn? Câu nào cần, và lấy từ đâu?',
          kinds: [
            { id: 'none', name: 'Không cần', vi: 'ý riêng của nhóm' },
            { id: 'a', name: 'Nguồn A', vi: 'Nguyễn và Trần' },
            { id: 'b', name: 'Nguồn B', vi: 'Lê và Phạm' },
          ],
          cards: [
            { id: 'aim', short: 'Câu mở bài', text: 'Bài viết này tìm hiểu mối liên hệ giữa việc dùng mạng xã hội và chất lượng giấc ngủ của học sinh.', answer: ['none'], why: 'Câu này nói bài của nhóm sẽ làm gì. Không mượn kết quả hay ý của ai.' },
            { id: 'linked', short: 'Mối liên hệ', text: 'Các nhà nghiên cứu nhận thấy học sinh dùng mạng xã hội trong nửa tiếng trước giờ ngủ thường cho biết mình ngủ kém hơn.', answer: ['a'], why: 'Đây là phát hiện của nguồn A, dù đã viết bằng lời khác.' },
            { id: 'share', short: 'Con số 62%', text: 'Một nghiên cứu thấy 62% học sinh được hỏi dùng mạng xã hội trước khi ngủ ít nhất bốn đêm mỗi tuần.', answer: ['b'], why: 'Con số là công sức của người khác. Nó nằm trong đoạn của nguồn B.' },
            { id: 'worth', short: 'Lý do chọn đề tài', text: 'Đề tài này đáng tìm hiểu vì thói quen dùng thiết bị số là một phần của đời sống hằng ngày.', answer: ['none'], why: 'Đây là lý do của chính nhóm, và là điều nhiều người đều biết.' },
          ],
        },
      ],
    },
    {
      id: 'use',
      name: 'Dùng nguồn',
      title: 'Trích nguyên văn hay diễn giải?',
      say: { who: 'khoi', text: 'Bạn có thể trích nguyên văn (chép đúng từng chữ) hoặc diễn giải bằng lời của bạn (Paraphrase). Cả hai cách đều cần ghi nguồn. Bạn thử cả hai nhé.' },
      blocks: [
        {
          type: 'ask',
          id: 'when',
          question: 'Khi nào nên trích nguyên văn thay vì diễn giải?',
          options: [
            { id: 'hard', text: 'Khi câu gốc khó hiểu quá, mình chưa biết nói lại thế nào.', why: 'Chưa hiểu thì nên đọc lại hoặc hỏi người khác. Chép vào bài một câu mình chưa hiểu rất dễ dùng sai.' },
            { id: 'wording', text: 'Khi chính cách dùng từ của tác giả quan trọng, như một định nghĩa.', right: true, why: 'Nếu đổi cách diễn đạt sẽ làm sai lệch ý của tác giả, hãy trích nguyên văn. Trong các trường hợp khác, bạn nên diễn giải (Paraphrase) để người đọc thấy bạn đã hiểu ý tác giả.' },
            { id: 'numbers', text: 'Khi câu gốc có con số, vì đổi lời sẽ làm con số bị sai.', why: 'Bạn vẫn diễn giải được và giữ nguyên con số. Con số không bắt buộc phải đi cùng cả câu gốc.' },
          ],
        },
        {
          type: 'write',
          id: 'quote',
          label: 'Trích nguyên văn câu này của nguồn A, kèm ngoặc kép và nguồn',
          hint: `Câu gốc, trang 38 (tài liệu giả định): ${quoteA}.`,
          tips: ['Chữ trong ngoặc kép có giống bản gốc từng chữ không?', 'Phần trích dẫn trong ngoặc có đủ họ tác giả, năm và số trang không?', 'Dấu chấm câu đặt ở đâu?'],
          max: 400,
          rules: [
            { rule: 'unlike', re: '[“"][^”"]+[”"]', say: 'Chưa thấy cặp ngoặc kép. Không có nó, người đọc tưởng đây là lời của bạn.' },
            { rule: 'unlike', re: quoteA, say: 'Câu chép chưa giống bản gốc từng chữ. Hãy so lại từng từ.' },
            { rule: 'unlike', re: 'Nguyễn\\s*&\\s*Trần,\\s*2023|Nguyễn và Trần\\s*\\(2023', say: 'Chưa thấy đúng tác giả và năm. Trong ngoặc viết (Nguyễn & Trần, 2023, ...).' },
            { rule: 'unlike', re: '(p|tr)\\.\\s*38', say: 'Trích nguyên văn cần số trang, viết là tr. 38.' },
            { rule: 'like', re: '\\.\\s*[”"]\\s*\\(', say: 'Bỏ dấu chấm trước ngoặc kép đóng. Dấu chấm đặt sau phần trích dẫn.' },
          ],
          good: 'Đủ ngoặc kép, tác giả, năm và số trang.',
          sample: { text: `“${quoteA}” (Nguyễn & Trần, 2023, tr. 38).`, why: 'Lời của tác giả nằm trong ngoặc kép, phần trích dẫn đi liền sau, dấu chấm đứng cuối cùng.' },
        },
        { type: 'read', id: 'patch-read', board: true, title: 'Bản nháp của An (nguồn B, giả định)', text: ['62% học sinh tham gia cho hay các em sử dụng mạng xã hội trong vòng 30 phút trước khi đi ngủ tối thiểu bốn đêm hằng tuần (Lê & Phạm, 2024).'] },
        {
          type: 'ask',
          id: 'patch',
          who: 'an',
          question: 'Câu của An đã là diễn giải chưa?',
          options: [
            { id: 'cited', text: 'Rồi, vì An đã ghi đủ tên tác giả và năm ở cuối câu.', why: 'Ghi nguồn cho biết ý của ai, nhưng không cho biết gần hết lời cũng là của họ.' },
            { id: 'words', text: 'Rồi, vì An đã thay nhiều chữ bằng từ đồng nghĩa khác.', why: 'Thay từ đồng nghĩa mà giữ nguyên khung câu thì câu vẫn là của tác giả.' },
            { id: 'patchwork', text: 'Chưa, An chỉ đổi vài chữ trên khung câu của tác giả.', right: true, why: 'Đổi vài chữ vẫn là chép, tiếng Anh gọi là patchwriting. Muốn diễn giải: đọc cho hiểu, che nguồn lại, rồi kể theo cách của mình.', then: 'Ra vậy. Câu này nhờ bạn viết lại giúp mình.' },
          ],
        },
        {
          type: 'write',
          id: 'say',
          label: 'Diễn giải phát hiện của nguồn B bằng lời của bạn, kèm nguồn',
          hint: `Câu gốc, trang 17 (tài liệu giả định): ${findingB}`,
          tips: ['Che câu gốc đi, bạn kể lại điều này cho bạn mình thế nào?', 'Con số, khoảng thời gian và số đêm có còn đúng không?', 'Người đọc có biết ý này của ai không?'],
          max: 400,
          rules: [
            { rule: 'copied', from: findingB, say: 'Bạn giữ nguyên cụm “{word}”. Đổi vài chữ trên khung câu cũ vẫn là chép. Thử đổi cả cách mở câu.' },
            { rule: 'unlike', re: '62\\s*%|sáu (trong|trên) mười', say: 'Câu của bạn chưa giữ con số 62%. Diễn giải phải đúng nghĩa gốc.' },
            { rule: 'unlike', re: 'bốn|4 (đêm|tối|ngày|buổi)', say: 'Còn thiếu chi tiết “từ bốn đêm một tuần”. Bỏ đi thì nghĩa rộng hơn bản gốc.' },
            { rule: 'unlike', re: 'Lê\\s*&\\s*Phạm,\\s*2024|Lê và Phạm\\s*\\(2024', say: 'Diễn giải vẫn phải ghi nguồn: (Lê & Phạm, 2024) hoặc Lê và Phạm (2024).' },
          ],
          good: 'Không thấy cụm nào chép lại, và nguồn đã có. Đọc lại xem nghĩa còn đúng không.',
          sample: { text: 'Theo Lê và Phạm (2024), trong các bạn được khảo sát, 62% vẫn lướt mạng trong nửa tiếng ngay trước lúc ngủ, từ bốn tối một tuần trở lên.', why: 'Cách mở câu và thứ tự ý đều mới, con số và điều kiện giữ nguyên, tác giả được nêu tên.' },
        },
      ],
    },
    {
      id: 'intext',
      name: 'Trong bài',
      title: 'Viết trích dẫn trong bài',
      say: { who: 'an', text: 'Trích dẫn trong bài theo APA 7 ngắn thôi, nhưng sai một dấu là khác. Mình cần bốn cái, bạn chọn giúp.' },
      blocks: [
        {
          type: 'ask',
          id: 'paren',
          question: 'Bạn diễn giải nguồn A (2023). Trích dẫn trong ngoặc nào đúng?',
          options: [
            { id: 'va', text: '(Nguyễn và Trần, 2023)', why: 'Trong ngoặc, APA nối hai tác giả bằng dấu &. Chữ “và” dành cho câu văn.' },
            { id: 'amp', text: '(Nguyễn & Trần, 2023)', right: true, why: 'Hai họ nối bằng &, dấu phẩy rồi tới năm. Diễn giải không bắt buộc có số trang.' },
            { id: 'one', text: '(Nguyễn, 2023)', why: 'Bài có hai tác giả thì lần nào cũng phải ghi cả hai.' },
          ],
        },
        {
          type: 'ask',
          id: 'page',
          question: 'Bạn chép nguyên văn một câu ở trang 38 của nguồn A. Trích dẫn trong ngoặc nào đúng?',
          options: [
            { id: 'full', text: '(Nguyễn & Trần, 2023, tr. 38)', right: true, why: 'Trích nguyên văn cần tác giả, năm và số trang, để người đọc tìm đúng câu đó.' },
            { id: 'nopage', text: '(Nguyễn & Trần, 2023)', why: 'Cách này đủ cho diễn giải. Chép nguyên văn thì phải thêm số trang.' },
            { id: 'noyear', text: '(Nguyễn & Trần, tr. 38)', why: 'Có số trang nhưng mất năm. Khi trích dẫn trong ngoặc, APA cần cả năm.' },
          ],
        },
        {
          type: 'ask',
          id: 'narr',
          question: 'Bạn muốn đưa tên tác giả nguồn B vào câu “... cho thấy nhiều học sinh dùng mạng xã hội trước khi ngủ.” Bạn sẽ điền gì vào chỗ trống?',
          options: [
            { id: 'amp', text: 'Lê & Phạm (2024)', why: 'Dấu & chỉ dùng trong ngoặc. Khi tên nằm trong câu văn, viết “và”.' },
            { id: 'inside', text: '(Lê và Phạm, 2024)', why: 'Cả tên nằm trong ngoặc thì câu “... cho thấy” mất chủ ngữ.' },
            { id: 'va', text: 'Lê và Phạm (2024)', right: true, why: 'Đây là narrative citation: tên là một phần của câu, chỉ năm nằm trong ngoặc.' },
          ],
        },
        { type: 'read', id: 'three-read', title: 'Một bài khác (giả định)', text: ['An tìm thêm một bài năm 2022 của ba tác giả giả định: Bùi, Đặng và Hồ.'] },
        {
          type: 'ask',
          id: 'three',
          question: 'Trích bài ba tác giả này trong ngoặc thế nào?',
          options: [
            { id: 'all', text: '(Bùi, Đặng, & Hồ, 2022)', why: 'APA 7 không liệt kê cả ba trong bài. Từ ba tác giả trở lên chỉ ghi người đầu và “và cộng sự” (tiếng Anh là “et al.”).' },
            { id: 'etal', text: '(Bùi và cộng sự, 2022)', right: true, why: '“và cộng sự” (tiếng Anh là “et al.”) được dùng ngay từ lần đầu khi có từ ba tác giả. Danh mục cuối bài thì vẫn ghi đủ.' },
            { id: 'two', text: '(Bùi & Đặng, 2022)', why: 'Cách này làm người đọc tưởng bài chỉ có hai tác giả, và bỏ mất người thứ ba.' },
          ],
        },
      ],
    },
    {
      id: 'list',
      name: 'Danh mục',
      title: 'Lập danh mục tài liệu tham khảo',
      say: { who: 'khoi', text: 'Mỗi nguồn được trích dẫn trong bài cần một mục đầy đủ trong danh mục tài liệu tham khảo. Thứ tự là: tác giả, năm, nhan đề, rồi nơi đăng.' },
      blocks: [
        {
          type: 'order',
          id: 'entry-a',
          title: 'Ghép dòng tham khảo cho nguồn A',
          text: 'Đưa các mảnh về đúng thứ tự APA 7.',
          items: [
            { id: 'journal', text: 'Tạp chí Tuổi trẻ và Học tập,' },
            { id: 'year', text: '(2023).' },
            { id: 'pages', text: '34–46.' },
            { id: 'author', text: 'Nguyễn, M. T., & Trần, H. P.' },
            { id: 'issue', text: '(2),' },
            { id: 'title', text: 'Dùng mạng xã hội trước giờ ngủ và chất lượng giấc ngủ của học sinh trung học.' },
            { id: 'volume', text: '8' },
          ],
          answer: ['author', 'year', 'title', 'journal', 'volume', 'issue', 'pages'],
          why: 'Tác giả, năm, nhan đề, tạp chí, tập, số, trang. Nhan đề chỉ viết hoa chữ đầu, chữ đầu sau dấu hai chấm và tên riêng. Khi đánh máy, in nghiêng tên tạp chí và số tập; số (2) đứng sát sau số tập, không in nghiêng.',
        },
        {
          type: 'ask',
          id: 'entry-b',
          question: 'Dòng nào đúng cho nguồn B?',
          options: [
            { id: 'caps', text: 'Lê, A. Q., & Phạm, N. D. (2024). Nếp Sinh Hoạt Số Của Thanh Thiếu Niên Thành Thị: Kết Quả Khảo Sát Tại Trường Học. Tạp chí Nghiên cứu Vị thành niên Việt Nam, 5(1), 12–25.', why: 'Nhan đề viết hoa mọi chữ. APA viết hoa như trong một câu (sentence case): chỉ viết hoa chữ đầu, chữ đầu sau dấu hai chấm và tên riêng.' },
            { id: 'good', text: refB, right: true, why: 'Đủ bốn phần theo thứ tự, tên viết tắt, có dấu &, nhan đề viết hoa đúng kiểu.' },
            { id: 'late', text: 'Lê, A. Q., & Phạm, N. D. Nếp sinh hoạt số của thanh thiếu niên thành thị: Kết quả khảo sát tại trường học. Tạp chí Nghiên cứu Vị thành niên Việt Nam, 5(1), 12–25. (2024).', why: 'Năm phải đứng ngay sau tác giả, không phải cuối dòng.' },
          ],
        },
        {
          type: 'order',
          id: 'alphabet',
          title: 'Xếp danh mục theo chữ cái',
          text: 'Xếp theo họ của tác giả đứng đầu. Hai nguồn này đều giả định.',
          items: [
            { id: 'a', text: refA },
            { id: 'b', text: refB },
          ],
          answer: ['b', 'a'],
          why: 'L đứng trước N, nên Lê đứng trước Nguyễn, dù nguồn A ra năm sớm hơn. Trong bài trích nguồn nào thì danh mục có nguồn đó, không thừa, không thiếu.',
        },
      ],
    },
    {
      id: 'check',
      name: 'Soát lỗi',
      title: 'Đoạn nháp có lỗi gì?',
      say: { who: 'linh', text: 'Mình viết nháp bốn câu, dựa trên hai nguồn giả định của nhóm. Đọc kỹ giúp mình nhé, mình nghĩ có vài chỗ không ổn.' },
      blocks: [
        {
          type: 'sort',
          id: 'faults',
          title: 'Mỗi câu mắc lỗi gì?',
          kinds: [
            { id: 'cite', name: 'Thiếu nguồn', vi: '' },
            { id: 'quotes', name: 'Thiếu ngoặc kép', vi: '' },
            { id: 'patch', name: 'Diễn giải sai', vi: '' },
            { id: 'claim', name: 'Nói quá', vi: 'vượt quá bằng chứng' },
            { id: 'fine', name: 'Không lỗi', vi: '' },
          ],
          cards: [
            { id: 'one', short: 'Câu 1', text: 'Nhiều học sinh có thói quen cầm điện thoại trước khi ngủ, và bài này xem xét thói quen đó.', answer: ['fine'], why: 'Đây là câu giới thiệu đề tài, chưa mượn kết quả của ai.' },
            { id: 'two', short: 'Câu 2', text: 'Gần hai phần ba học sinh được khảo sát lướt mạng sát giờ ngủ từ bốn tối một tuần.', answer: ['cite'], why: 'Lời đã khác, nhưng con số là của Lê và Phạm. Cần thêm (Lê & Phạm, 2024).' },
            { id: 'three', short: 'Câu 3', text: `${quoteA}.`, answer: ['quotes', 'cite'], why: 'Câu chép từng chữ từ nguồn A. Cần cả ngoặc kép lẫn (Nguyễn & Trần, 2023, tr. 38).' },
            { id: 'four', short: 'Câu 4', text: 'Vì vậy, dùng mạng xã hội trước khi ngủ làm học sinh ngủ kém (Nguyễn & Trần, 2023).', answer: ['claim'], why: 'Có nguồn, nhưng nguồn A chỉ nói hai điều đi cùng nhau, không nói điều này gây ra điều kia.' },
          ],
        },
        {
          type: 'write',
          id: 'fix',
          label: 'Sửa lại câu 4 cho đúng với nguồn A',
          hint: 'Câu cần sửa: Vì vậy, dùng mạng xã hội trước khi ngủ làm học sinh ngủ kém (Nguyễn & Trần, 2023).',
          tips: ['Nguồn A thấy điều gì đi cùng điều gì?', 'Chữ nào trong câu nói về nguyên nhân?'],
          max: 400,
          rules: [
            { rule: 'cause', say: 'Chữ “{word}” vẫn nói về nguyên nhân. Nguồn A chỉ cho thấy hai điều đi cùng nhau.' },
            { rule: 'unlike', re: 'Nguyễn\\s*&\\s*Trần,\\s*2023|Nguyễn và Trần\\s*\\(2023', say: 'Sửa xong vẫn phải giữ nguồn: (Nguyễn & Trần, 2023).' },
            { rule: 'short', least: 10, say: 'Câu mới có {word} chữ. Hãy nói rõ ai, điều gì đi cùng điều gì.' },
          ],
          good: 'Không thấy chữ nói về nguyên nhân, và nguồn vẫn còn.',
          sample: { text: 'Những học sinh cho biết họ dùng mạng xã hội trong nửa tiếng trước giờ ngủ cũng thường tự đánh giá mình ngủ kém hơn (Nguyễn & Trần, 2023).', why: '“Cũng thường” nói hai điều đi cùng nhau, đúng mức nguồn cho phép.' },
        },
      ],
    },
    {
      id: 'final',
      name: 'Đoạn văn',
      title: 'Hoàn thành đoạn văn của nhóm',
      say: { who: 'an', text: 'Giờ ghép lại thôi. Viết một đoạn ngắn về việc dùng mạng xã hội buổi tối và giấc ngủ của học sinh: một câu trích nguyên văn, một ý diễn giải, đủ nguồn. Các nút dưới ô giúp bạn chèn phần đã làm.' },
      blocks: [
        { type: 'read', id: 'refs', title: 'Danh mục tài liệu tham khảo của nhóm', source: 'Cả hai nguồn đều giả định', text: [refB, refA] },
        {
          type: 'write',
          id: 'paragraph',
          label: 'Đoạn văn của bạn',
          hint: 'Ba đến năm câu. Sau khi chèn, hãy thêm lời nối của chính bạn.',
          tips: ['Câu đầu có giới thiệu bạn đang bàn chuyện gì không?', 'Mỗi ý mượn đã có nguồn ngay bên cạnh chưa?', 'Câu cuối có nói quá điều hai nguồn cho thấy không?'],
          rows: 8,
          max: 1500,
          insert: [
            { name: 'Chèn câu trích', of: 'quote' },
            { name: 'Chèn câu diễn giải', of: 'say' },
            { name: 'Chèn trích dẫn nguồn A', of: 'paren' },
            { name: 'Chèn tác giả nguồn B', of: 'narr' },
          ],
          rules: [
            { rule: 'unlike', re: '[“"][^”"]{20,}[”"]', say: 'Đoạn văn chưa có câu trích nguyên văn trong ngoặc kép.' },
            { rule: 'unlike', re: '(p|tr)\\.\\s*\\d', say: 'Câu trích cần số trang, ví dụ tr. 38.' },
            { rule: 'unlike', re: 'Nguyễn (&|và) Trần', say: 'Chưa thấy nguồn A (Nguyễn và Trần), mà danh mục cuối bài có nguồn này.' },
            { rule: 'unlike', re: 'Lê (&|và) Phạm', say: 'Chưa thấy nguồn B (Lê và Phạm), mà danh mục cuối bài có nguồn này.' },
            { rule: 'like', re: '\\([^()]*(Nguyễn và Trần|Lê và Phạm)', say: 'Trong ngoặc dùng &, không dùng “và”.' },
            { rule: 'like', re: '(Nguyễn & Trần|Lê & Phạm)\\s*\\(', say: 'Khi tên nằm trong câu văn, viết “và” thay cho &.' },
            { rule: 'like', re: '\\.\\s*[”"]\\s*\\(', say: 'Dấu chấm đặt sau phần trích dẫn, không đặt trước ngoặc kép đóng.' },
            { rule: 'cause', say: 'Chữ “{word}” nói về nguyên nhân. Hai nguồn này không chứng minh điều đó.' },
            { rule: 'short', least: 40, say: 'Đoạn mới có {word} chữ. Thêm câu giới thiệu hoặc câu nối của bạn.' },
          ],
          good: 'Không phát hiện lỗi nào trong số các lỗi đã kiểm tra. Bước này chỉ kiểm tra vài lỗi định sẵn, không thể phát hiện đạo văn.',
          sample: {
            text: `Cầm điện thoại trước khi ngủ là chuyện quen với nhiều học sinh. Lê và Phạm (2024) thấy 62% bạn được khảo sát lướt mạng trong nửa tiếng trước lúc ngủ, từ bốn tối một tuần trở lên. Một nghiên cứu khác ghi nhận: “${quoteA}” (Nguyễn & Trần, 2023, tr. 38). Hai kết quả này chưa cho biết điều nào gây ra điều nào.`,
            why: 'Có lời mở của người viết, một ý diễn giải, một câu trích, và câu kết không đi xa hơn bằng chứng.',
          },
          self: ['Mỗi nguồn trong đoạn đều có một dòng trong danh mục.', 'Mình đã so câu trích với bản gốc từng chữ.', 'Danh mục xếp theo chữ cái: Lê trước Nguyễn.'],
        },
      ],
    },
  ],
  piece: {
    title: 'Đoạn văn có trích dẫn và danh mục tài liệu tham khảo',
    name: { text: 'Đoạn văn có nguồn' },
    rows: [
      { label: 'Đoạn văn của mình (dựa trên hai nguồn giả định)', of: ['paragraph'] },
      { label: 'Danh mục tài liệu tham khảo (nguồn giả định)', of: ['alphabet'] },
      { label: 'Câu trích nguyên văn', of: ['quote'] },
      { label: 'Câu diễn giải', of: ['say'] },
      { label: 'Trích dẫn trong bài', of: ['paren', 'page', 'narr', 'three'] },
      { label: 'Câu nói quá đã sửa', of: ['fix'] },
      { label: 'Câu nào cần nguồn nào', of: ['needs'] },
    ],
  },
  close: 'Ý hay lời mượn của ai thì ghi người đó, và đổi vài chữ chưa phải là viết bằng lời của mình.',
};
export default mission;
