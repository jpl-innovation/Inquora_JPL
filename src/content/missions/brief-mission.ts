import type { Mission, Rule } from '../../lib/missions/type.ts';

// Only the telling clauses of the three cards. The topic words are left out: Vietnamese counts each syllable, so naming the topic would read as copying.
const cards = [
  'những học sinh dành nhiều thời gian cho', 'thường cho biết chất lượng giấc ngủ của mình thấp hơn', 'lúc khuya có thể đi cùng với những thay đổi trong thói quen ngủ và nghỉ ngơi',
  'việc trò chuyện trên mạng có thể làm gián đoạn nếp đi ngủ', 'hoặc nói chuyện trên mạng sát giờ ngủ có thể khiến các bạn khó giữ giờ giấc đều đặn',
  'khác nhau tùy thói quen của từng người và những yếu tố lối sống khác', 'riêng mạng xã hội có thể chưa giải thích hết',
].join(' | zz | ');

const copied: Rule = { rule: 'copied', from: cards, say: '“{word}” giống hệt chữ trên thẻ nguồn. Che thẻ lại và diễn đạt ý đó theo cách của bạn.' };
const cause: Rule = { rule: 'cause', say: 'Chữ “{word}” nói rằng điều này gây ra điều kia. Không nguồn nào cho thấy [[quan hệ nhân quả|causation]], chỉ thấy hai điều đi cùng nhau hoặc có thể liên quan.' };
const wide: Rule = { rule: 'like', re: 'luôn luôn|tất cả (học sinh|mọi)|mọi (học sinh|người|bạn)|ai cũng|chứng minh (?!được)', say: '“{word}” mạnh hơn điều ba nguồn nói. Các nguồn dùng những chữ dè dặt: “thường”, “có thể”, “tùy người”.' };
const numbers: Rule = { rule: 'like', re: '\\d+([.,]\\d+)?\\s*(%|phần trăm|giờ|tiếng|phút|học sinh)', say: '“{word}” ở đâu ra? Ba thẻ nguồn không có con số nào, nên bản tổng hợp cũng không được thêm.' };

const none = 'Nguồn giả định, viết để luyện tập';

const mission: Mission = {
  lesson: 'knowledge-brief',
  tone: 'coral',
  art: 'brief',
  minutes: '10-15',
  real: false,
  note: 'Chủ đề và ba nguồn A, B, C trong bài này là giả định, viết để luyện tập: không phải bài nghiên cứu thật, không có tác giả, năm hay số liệu. Linh, Khôi và An là nhân vật giả định.',
  stages: [
    {
      id: 'read',
      name: 'Đọc nguồn',
      title: 'Mỗi nguồn thấy điều gì?',
      say: { who: 'linh', text: 'Thầy cô nhờ nhóm bạn viết một Knowledge Brief (bản tổng hợp kiến thức ngắn) về mạng xã hội và giấc ngủ của học sinh THPT. Cả ba nguồn ngắn dưới đây đều là nguồn giả định để bạn luyện tập. Bạn rút giúp mình phát hiện chính của từng nguồn, giữ đúng mức chắc chắn của nó nhé.' },
      blocks: [
        { type: 'read', id: 'card-a', title: 'Nguồn A: Dùng mạng xã hội và chất lượng giấc ngủ', source: none, rows: [['Nội dung', 'Những học sinh dành nhiều thời gian cho mạng xã hội trước giờ ngủ thường cho biết chất lượng giấc ngủ của mình thấp hơn. Điều này gợi ý rằng việc dùng mạng xã hội lúc khuya có thể đi cùng với những thay đổi trong thói quen ngủ và nghỉ ngơi của học sinh.']] },
        {
          type: 'ask',
          id: 'find-a',
          question: 'Phát hiện chính của Nguồn A là gì?',
          options: [
            { id: 'causes', text: 'Lướt mạng trước khi ngủ làm học sinh ngủ kém đi.', why: 'Nguồn A nói “thường” và “có thể đi cùng với”. Dùng chữ “làm” là khẳng định có [[quan hệ nhân quả|causation]], trong khi nguồn chỉ cho thấy hai điều có liên quan.' },
            { id: 'link', text: 'Học sinh dành nhiều thời gian hơn cho mạng xã hội trước giờ ngủ thường cho biết mình ngủ kém hơn.', right: true, why: 'Câu này nêu rõ thời điểm trước khi ngủ và cho biết học sinh tự đánh giá giấc ngủ của mình. Từ “thường” diễn tả xu hướng. Nguồn A chưa xác định được nguyên nhân.', then: 'Đúng mức luôn. Sang Nguồn B nhé.' },
            { id: 'all', text: 'Học sinh nào dùng mạng xã hội cũng ngủ không ngon.', why: 'Nguồn A so người dùng nhiều hơn với người dùng ít hơn, và nói “thường”. Nó không nói ai cũng vậy.' },
          ],
        },
        { type: 'read', id: 'card-b', title: 'Nguồn B: Tương tác trên mạng và nếp đi ngủ', source: none, rows: [['Nội dung', 'Thông báo và việc trò chuyện trên mạng có thể làm gián đoạn nếp đi ngủ của học sinh. Nhận tin nhắn hoặc nói chuyện trên mạng sát giờ ngủ có thể khiến các bạn khó giữ giờ giấc đều đặn.']] },
        {
          type: 'ask',
          id: 'find-b',
          question: 'Phát hiện chính của Nguồn B là gì?',
          options: [
            { id: 'disrupt', text: 'Tin nhắn và thông báo đến muộn có thể làm xáo trộn giờ đi ngủ.', right: true, why: 'Nguồn B nói về thông báo, trò chuyện và giờ giấc, với chữ “có thể”. Câu này giữ cả ba.', then: 'Chữ “có thể” quan trọng đấy. Còn Nguồn C.' },
            { id: 'time', text: 'Càng dùng mạng xã hội lâu thì giấc ngủ càng kém.', why: 'Đó là chuyện thời gian dùng, gần với Nguồn A. Nguồn B nói về thông báo và tin nhắn đến sát giờ ngủ.' },
            { id: 'off', text: 'Tắt thông báo thì học sinh sẽ ngủ đúng giờ.', why: 'Nghe hợp lý, nhưng Nguồn B không nói đã thử tắt thông báo. Brief chỉ ghi điều nguồn nói.' },
          ],
        },
        { type: 'read', id: 'card-c', title: 'Nguồn C: Khác biệt giữa mỗi người', source: none, rows: [['Nội dung', 'Mối liên hệ giữa việc dùng mạng xã hội và chất lượng giấc ngủ khác nhau tùy thói quen của từng người và những yếu tố lối sống khác. Vì vậy, riêng mạng xã hội có thể chưa giải thích hết vì sao học sinh ngủ ngon hay không.']] },
        {
          type: 'ask',
          id: 'find-c',
          question: 'Phát hiện chính của Nguồn C là gì?',
          options: [
            { id: 'nothing', text: 'Mạng xã hội không liên quan gì tới giấc ngủ của học sinh.', why: 'Nguồn C nói mạng xã hội “chưa giải thích hết”, không phải “không liên quan”. Hai câu này khác nhau nhiều.' },
            { id: 'habits', text: 'Thói quen cá nhân quan trọng hơn mạng xã hội nhiều lần.', why: 'Nguồn C không so cái nào quan trọng hơn. Nó chỉ nói còn những điều khác cũng có phần.' },
            { id: 'varies', text: 'Mối liên hệ này không giống nhau ở mỗi người, còn tùy thói quen và lối sống.', right: true, why: 'Đúng ý chính: liên hệ có thể mạnh yếu khác nhau, và mạng xã hội chỉ là một phần của câu chuyện.', then: 'Đủ ba phát hiện rồi. Giờ ta đặt chúng cạnh nhau.' },
          ],
        },
      ],
    },
    {
      id: 'connect',
      name: 'Nối nguồn',
      title: 'Ba nguồn nói gì khi đặt cạnh nhau?',
      say: { who: 'khoi', text: 'Kể xong A, rồi B, rồi C thì mới là ba bản tóm tắt. Tổng hợp là nói được điều cả ba cùng cho thấy. Mình chia nhé: chỗ nào giống, chỗ nào khác, và chỗ nào không nguồn nào nói.' },
      blocks: [
        {
          type: 'sort',
          id: 'link',
          title: 'Xếp từng nhận định vào đúng nhóm',
          kinds: [
            { id: 'same', name: 'Điểm giống', vi: '' },
            { id: 'diff', name: 'Điểm khác', vi: '' },
            { id: 'extra', name: 'Yếu tố bổ sung', vi: '' },
            { id: 'nobody', name: 'Không nguồn nào nói', vi: '' },
          ],
          cards: [
            { id: 'topic', short: 'Cùng bàn về giấc ngủ', text: 'Cả ba đều bàn về chuyện lên mạng và giấc ngủ của học sinh.', answer: ['same'], why: 'Đây là sợi dây nối ba nguồn, nên bản tổng hợp có thể bắt đầu từ đó.' },
            { id: 'bed', short: 'Sát giờ ngủ', text: 'Nguồn A và B đều nhìn vào khoảng thời gian sát giờ ngủ.', answer: ['same'], why: 'A nói “trước giờ ngủ”, B nói “sát giờ ngủ”. Một điểm chung mà không nguồn nào tự nói ra.' },
            { id: 'focus', short: 'Nhìn hai thứ', text: 'A xem thời gian dùng, còn B xem thông báo và tin nhắn.', answer: ['diff'], why: 'Cùng là buổi tối, nhưng hai nguồn nhìn vào hai thứ khác nhau.' },
            { id: 'person', short: 'Chung hay riêng', text: 'A nói điều thường thấy ở nhiều bạn, C nói mỗi người một khác.', answer: ['diff'], why: 'Khác nhau chưa phải là trái nhau: một xu hướng chung vẫn có thể mạnh yếu khác nhau ở từng người.' },
            { id: 'habit', short: 'Thói quen, lối sống', text: 'Thói quen riêng và lối sống cũng có thể ảnh hưởng tới giấc ngủ.', answer: ['extra'], why: 'Đây là điều Nguồn C thêm vào: ngoài mạng xã hội còn những thứ khác.' },
            { id: 'fix', short: 'Cấm điện thoại', text: 'Cấm điện thoại buổi tối thì học sinh sẽ ngủ ngon hơn.', answer: ['nobody'], why: 'Không nguồn nào thử cấm điện thoại. Đây là lời đoán, không được đưa vào bản tổng hợp như một phát hiện.' },
          ],
        },
        {
          type: 'ask',
          id: 'overall',
          who: 'khoi',
          question: 'Nhận định chung nào đúng với cả ba nguồn?',
          options: [
            { id: 'always', text: 'Dùng mạng xã hội lúc nào cũng làm học sinh ngủ kém.', why: '“Lúc nào cũng” và “làm” đều đi quá. Nguồn C nói mỗi người một khác, và không nguồn nào cho thấy nguyên nhân.' },
            { id: 'notify', text: 'Thông báo là yếu tố duy nhất ảnh hưởng tới giấc ngủ học sinh.', why: 'Chỉ Nguồn B nói về thông báo. Nguồn C nói thẳng là còn nhiều yếu tố khác.' },
            { id: 'may', text: 'Mạng xã hội có thể liên quan tới giấc ngủ, nhưng mỗi người một khác, tùy thói quen và lối sống.', right: true, why: 'Câu này dùng được cả ba nguồn: A và B cho phần “có thể liên quan”, C cho phần “mỗi người một khác”.', then: 'Đó là một câu tổng hợp: không kể từng nguồn, mà vẫn đứng được trên cả ba.' },
          ],
        },
      ],
    },
    {
      id: 'outline',
      name: 'Dàn ý',
      title: 'Ý nào nằm ở phần nào?',
      say: { who: 'an', text: 'Bản tổng hợp đã được chia sẵn thành năm phần. Bạn đặt từng mảnh vào đúng chỗ rồi thử sắp xếp các câu thành một đoạn dễ theo dõi.' },
      blocks: [
        {
          type: 'sort',
          id: 'parts',
          title: 'Xếp từng mảnh vào phần của brief',
          kinds: [
            { id: 'topic', name: 'Chủ đề và bối cảnh', vi: 'Topic & Background' },
            { id: 'findings', name: 'Phát hiện chính', vi: 'Key Findings' },
            { id: 'evidence', name: 'Bằng chứng hỗ trợ', vi: 'Supporting Evidence' },
            { id: 'takeaways', name: 'Điều rút ra', vi: 'Key Takeaways' },
            { id: 'refs', name: 'Tài liệu tham khảo', vi: 'References' },
          ],
          cards: [
            { id: 'about', short: 'Chủ đề', text: 'Mạng xã hội và chất lượng giấc ngủ ở học sinh THPT.', answer: ['topic'], why: 'Câu này nêu vấn đề và nhóm người được nghiên cứu nên đứng đầu.' },
            { id: 'fa', short: 'Ý của Nguồn A', text: 'Học sinh dùng mạng xã hội lâu hơn trước giờ ngủ thường tự đánh giá chất lượng giấc ngủ của mình thấp hơn.', answer: ['findings'], why: 'Đây là điều một nguồn tìm thấy.' },
            { id: 'fc', short: 'Ý của Nguồn C', text: 'Mức độ liên quan khác nhau giữa người này và người khác.', answer: ['findings'], why: 'Điểm khác biệt cũng là một phát hiện, không nên bỏ đi cho gọn.' },
            { id: 'detail', short: 'Chi tiết đỡ ý', text: 'Theo Nguồn B, nhận tin nhắn sát giờ ngủ có thể khiến học sinh khó đi ngủ đúng giờ mỗi ngày.', answer: ['evidence'], why: 'Đây là chi tiết cụ thể, có ghi nguồn, để đỡ cho một phát hiện.' },
            { id: 'take', short: 'Điều nên nhớ', text: 'Nên chú ý buổi tối, nhưng đừng coi mạng xã hội là lời giải thích duy nhất.', answer: ['takeaways'], why: 'Đây là điều người đọc mang theo sau khi đọc xong.' },
            { id: 'list', short: 'Danh sách nguồn', text: 'Nguồn A, Nguồn B, Nguồn C.', answer: ['refs'], why: 'Danh sách nguồn đứng cuối để người đọc tìm lại được.' },
          ],
        },
        {
          type: 'order',
          id: 'flow',
          title: 'Xếp bốn câu thành một đoạn mạch lạc',
          items: [
            { id: 'but', text: 'Tuy vậy, có một nguồn nhắc rằng chuyện này không giống nhau ở mọi bạn.' },
            { id: 'open', text: 'Vì thế, còn chưa rõ mạng xã hội góp bao nhiêu phần so với những thói quen khác.' },
            { id: 'start', text: 'Ba nguồn cùng bàn về chuyện lên mạng và giấc ngủ của học sinh.' },
            { id: 'two', text: 'Trong đó, hai nguồn để ý tới lúc sát giờ ngủ: lướt mạng lâu và tin nhắn đến muộn.' },
          ],
          answer: ['start', 'two', 'but', 'open'],
          why: 'Đi từ điều chung, tới điểm giống, rồi điểm khác, và kết bằng điều chưa biết. Những chữ “Trong đó”, “Tuy vậy”, “Vì thế” cho biết câu nào nối câu nào.',
        },
      ],
    },
    {
      id: 'findings',
      name: 'Phát hiện',
      title: 'Viết phần mở đầu và phát hiện chính',
      say: { who: 'linh', text: 'Giờ đến lượt bạn viết. Trong phần Key Findings, hãy thử nêu ý chính trước rồi ghi tên nguồn trong ngoặc ở cuối câu.' },
      blocks: [
        {
          type: 'write',
          id: 'background',
          label: 'Chủ đề và bối cảnh (Topic & Background)',
          hint: 'Hai câu: bản tổng hợp bàn về vấn đề gì, ở nhóm người nào, và vì sao đáng quan tâm. Chưa cần kể kết quả.',
          tips: ['Người chưa đọc nguồn nào cần biết gì trước?', 'Bạn đang nói về học sinh nào?'],
          max: 400,
          rules: [cause, wide, numbers, copied, { rule: 'short', least: 12, say: 'Mới có {word} chữ. Người đọc cần biết chủ đề, nói về ai, và bản tổng hợp gom những gì.' }],
          sample: { text: 'Với nhiều học sinh THPT, mạng xã hội là một phần của buổi tối. Bản tổng hợp này đặt ba nguồn cạnh nhau để xem thói quen đó liên quan ra sao đến giấc ngủ.', why: 'Câu đầu cho bối cảnh, câu sau nói bản tổng hợp sẽ làm gì. Chưa có kết quả nào bị kể sớm.' },
        },
        {
          type: 'write',
          id: 'joint',
          label: 'Phát hiện chính (Key Findings)',
          hint: 'Ba hoặc bốn câu: ba nguồn cùng cho thấy gì, và khác nhau ở đâu. Ghi (Nguồn A), (Nguồn B), (Nguồn C) sau ý của nó.',
          tips: ['Câu đầu của bạn nói về một ý chung, hay về một nguồn?', 'Hai nguồn nào gặp nhau ở cùng một chỗ?', 'Nguồn nào làm câu chuyện bớt đơn giản?'],
          rows: 5,
          max: 900,
          rules: [
            { rule: 'like', re: '(^|[.!?\\n])\\s*((theo|còn)\\s+)?nguồn\\s+[abc](?!\\p{L}|\\s*(và|,)\\s*[abc](?!\\p{L}))[^.!?\\n]*[.!?\\n]+\\s*((theo|còn)\\s+)?nguồn\\s+[abc](?!\\p{L}|\\s*(và|,)\\s*[abc](?!\\p{L}))', say: 'Hai câu liền nhau đều mở đầu bằng tên nguồn, nên đoạn đang kể lần lượt từng nguồn. Thử mở câu bằng ý chung, và đưa tên nguồn vào ngoặc ở cuối.' },
            { rule: 'unlike', re: 'cả (hai|ba)|đều|cùng|hai nguồn|ba nguồn', say: 'Chưa thấy chữ nào gom các nguồn lại, như “cả ba”, “hai nguồn đều”. Chúng giống nhau ở đâu?' },
            { rule: 'unlike', re: 'tuy|nhưng|trong khi|còn|khác|không giống', say: 'Đoạn này chưa nói điểm khác. Nguồn C thêm điều gì so với hai nguồn kia?' },
            { rule: 'unlike', re: 'nguồn\\s+[abc]', say: 'Chưa thấy tên nguồn nào. Người đọc cần biết mỗi ý đến từ đâu.' },
            cause, wide, numbers, copied,
          ],
          good: 'Ý đứng trước, nguồn đứng sau, và có cả điểm giống lẫn điểm khác. Đọc to một lần xem câu nọ có dẫn tới câu kia không.',
          sample: { text: 'Cả ba nguồn đều bàn về hoạt động trên mạng và giấc ngủ của học sinh. Hai nguồn cùng chú ý đến khoảng thời gian trước khi ngủ. Học sinh dùng mạng xã hội lâu hơn vào lúc này thường cho biết mình ngủ kém hơn (Nguồn A), còn tin nhắn đến muộn có thể làm lệch giờ lên giường (Nguồn B). Tuy vậy, mối liên hệ giữa việc dùng mạng xã hội và giấc ngủ có thể mạnh hay yếu tùy thói quen và lối sống của từng bạn (Nguồn C).', why: 'Mỗi câu đều mở đầu bằng một ý. “Cùng” cho thấy điểm chung, “còn” giúp so sánh hai phát hiện và “Tuy vậy” giới thiệu điểm khác biệt.' },
        },
      ],
    },
    {
      id: 'support',
      name: 'Bằng chứng',
      title: 'Nguồn nào đỡ cho ý nào?',
      say: { who: 'an', text: 'Ý nào trong bản tổng hợp cũng phải có chỗ đứng. Trước khi viết, mình kiểm tra: ý này dựa vào nguồn nào, hay chẳng dựa vào đâu cả?' },
      blocks: [
        {
          type: 'sort',
          id: 'claims',
          title: 'Ghép mỗi ý với nguồn làm căn cứ cho ý đó',
          kinds: [
            { id: 'a', name: 'Nguồn A', vi: '' },
            { id: 'b', name: 'Nguồn B', vi: '' },
            { id: 'c', name: 'Nguồn C', vi: '' },
            { id: 'ab', name: 'A và B cùng đỡ', vi: '' },
            { id: 'nobody', name: 'Không nguồn nào', vi: '' },
          ],
          cards: [
            { id: 'time', short: 'Dùng nhiều hơn', text: 'Những học sinh dùng mạng xã hội lâu hơn trước giờ ngủ thường cho biết mình ngủ kém hơn.', answer: ['a'], why: 'Chỉ Nguồn A nói về dùng nhiều hay ít.' },
            { id: 'ping', short: 'Giờ giấc bị xáo', text: 'Tin nhắn đến muộn có thể làm giờ đi ngủ kém đều đặn.', answer: ['b'], why: 'Đây là phát hiện của Nguồn B.' },
            { id: 'differ', short: 'Mỗi người một khác', text: 'Mức độ liên hệ giữa việc dùng mạng xã hội và giấc ngủ có thể khác nhau ở từng học sinh.', answer: ['c'], why: 'Nguồn C nói mối liên hệ khác nhau tùy người.' },
            { id: 'night', short: 'Lúc sát giờ ngủ', text: 'Điều diễn ra sát giờ ngủ đáng để ý khi nói về giấc ngủ.', answer: ['ab'], why: 'Ý này rộng hơn từng nguồn, và đứng được nhờ cả hai. Đó là chỗ tổng hợp tạo ra điều mới.' },
            { id: 'hours', short: 'Mốc hai giờ', text: 'Dùng quá hai giờ mỗi tối thì chắc chắn ngủ kém.', answer: ['nobody'], why: 'Không thẻ nào có con số hay chữ “chắc chắn”. Hãy bỏ những ý không có nguồn nào làm căn cứ.' },
          ],
        },
        {
          type: 'write',
          id: 'proof',
          label: 'Bằng chứng hỗ trợ (Supporting Evidence)',
          hint: 'Chọn một ý chính rồi nêu hai chi tiết làm bằng chứng cho ý đó. Ghi rõ nguồn của từng chi tiết.',
          tips: ['Ý bạn muốn đỡ là gì?', 'Chi tiết nào cụ thể hơn chính ý đó?', 'Người đọc tìm lại được chi tiết này ở nguồn nào?'],
          rows: 4,
          max: 700,
          insert: [{ name: 'Chèn ý chung của A và B', of: 'claims/ab' }],
          rules: [{ rule: 'unlike', re: 'nguồn\\s+[abc]', say: 'Chưa ghi chi tiết này từ nguồn nào. Bằng chứng không có nguồn thì người đọc không kiểm tra được.' }, cause, wide, numbers, copied, { rule: 'short', least: 15, say: 'Mới có {word} chữ. Hãy nêu ý được đỡ, rồi chi tiết từ nguồn.' }],
          sample: { text: 'Cả hai nguồn đều cho thấy nên chú ý đến những gì diễn ra sát giờ ngủ. Theo Nguồn A, học sinh dùng mạng xã hội lâu hơn trước khi ngủ thường cho biết mình ngủ kém hơn. Nguồn B bổ sung một khả năng khác: chuông báo và tin nhắn tới trễ có thể làm lệch giờ lên giường.', why: 'Người đọc thấy rõ ý chính và cách hai chi tiết từ hai nguồn cùng làm rõ ý đó.' },
        },
      ],
    },
    {
      id: 'finish',
      name: 'Hoàn thiện',
      title: 'Người đọc nên nhớ gì?',
      say: { who: 'linh', text: 'Còn danh mục tài liệu tham khảo và điều rút ra. Một bản tổng hợp tốt nói cả điều mình chưa biết, để người đọc không tin quá mức.' },
      blocks: [
        {
          type: 'ask',
          id: 'refs',
          question: 'Phần References nào ghi đúng những gì ta có?',
          text: '“n.d.” nghĩa là nguồn không ghi năm. Ba tên dưới đây là tên tài liệu giả định, không phải bài nghiên cứu thật.',
          options: [
            { id: 'invented', text: 'Nguyễn, A. (2024). Mạng xã hội và giấc ngủ. Trần, B. (2023). Thông báo ban đêm. Lê, C. (2022). Khác biệt cá nhân.', why: 'Thẻ nguồn không có tác giả hay năm. Tự thêm vào là bịa trích dẫn, lỗi nặng nhất của một bản tổng hợp.' },
            { id: 'honest', text: 'Nguồn A. (n.d.). Dùng mạng xã hội và chất lượng giấc ngủ. Nguồn B. (n.d.). Tương tác trên mạng và nếp đi ngủ. Nguồn C. (n.d.). Khác biệt giữa mỗi người.', right: true, why: 'Đủ cả ba nguồn đã dùng, ghi đúng điều mình biết, và nói rõ là không có năm.', then: 'Không thêm gì không có. Giờ tới câu cuối cùng.' },
            { id: 'two', text: 'Nguồn A. (n.d.). Dùng mạng xã hội và chất lượng giấc ngủ. Nguồn B. (n.d.). Tương tác trên mạng và nếp đi ngủ.', why: 'Brief có dùng Nguồn C cho điểm khác biệt, nên C cũng phải có trong danh sách.' },
          ],
        },
        {
          type: 'write',
          id: 'takeaway',
          label: 'Điều rút ra (Key Takeaways)',
          hint: 'Hai hoặc ba câu: người đọc nên nhớ gì, và ba nguồn còn chưa cho biết điều gì. Đừng chép lại phần phát hiện chính.',
          tips: ['Nếu người đọc chỉ nhớ một câu, đó là câu nào?', 'Ta có biết đã hỏi bao nhiêu học sinh không?', 'Ta có biết điều nào xảy ra trước không?'],
          rows: 4,
          max: 600,
          insert: [{ name: 'Chèn Key Findings của mình', of: 'joint' }],
          rules: [
            { rule: 'unlike', re: 'chưa\\s+(\\p{L}+\\s+)?(biết|rõ|trả lời|nói|cho)|không\\s+(rõ|cho biết|nói)|còn\\s+(thiếu|bỏ ngỏ|phải tìm)', say: 'Chưa thấy điều còn chưa biết. Ba nguồn chưa trả lời câu hỏi nào?' },
            cause, wide, numbers, copied,
            { rule: 'short', least: 15, say: 'Mới có {word} chữ. Hãy viết điều nên nhớ, và điều còn chưa biết.' },
          ],
          good: 'Có điều rút ra và có điều còn bỏ ngỏ. Kiểm tra lại: câu nào cũng đứng được trên ít nhất một nguồn chứ?',
          sample: { text: 'Khi nghĩ về giấc ngủ, nên để ý chuyện lên mạng lúc khuya, nhưng đó không phải lời giải thích duy nhất vì mỗi bạn một khác. Ba nguồn chưa cho biết điều nào là nguyên nhân, cũng không nói đã hỏi những học sinh nào.', why: 'Câu đầu là điều mang theo, câu sau chỉ ra khoảng trống để người sau tìm tiếp.' },
          self: ['Các phát hiện đúng với điều nguồn nói.', 'Thông tin từ nhiều nguồn đã được nối với nhau.', 'Ý chính nào cũng có bằng chứng đỡ.', 'Năm phần đi theo thứ tự dễ hiểu.', 'Cả ba nguồn đều có trong References.'],
        },
      ],
    },
  ],
  piece: {
    title: 'Knowledge Brief của mình',
    name: { text: 'Mạng xã hội và giấc ngủ' },
    rows: [
      { label: 'Chủ đề và bối cảnh', of: ['background'] },
      { label: 'Phát hiện chính', of: ['joint'] },
      { label: 'Bằng chứng hỗ trợ', of: ['proof'] },
      { label: 'Điều rút ra', of: ['takeaway'] },
      { label: 'Tài liệu tham khảo', of: ['refs'] },
      { label: 'Phát hiện của từng nguồn', of: ['find-a', 'find-b', 'find-c'] },
      { label: 'Điểm giống', of: ['link/same'] },
      { label: 'Điểm khác', of: ['link/diff'] },
      { label: 'Yếu tố bổ sung', of: ['link/extra'] },
    ],
  },
  close: 'Tổng hợp không phải kể lần lượt từng nguồn. Hãy nói điều chúng cùng cho thấy, chỗ chúng khác nhau, và điều còn chưa biết.',
};
export default mission;
