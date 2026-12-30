import type { Mission } from '../../lib/missions/type.ts';

const mission: Mission = {
  lesson: 'research-report',
  tone: 'ink',
  art: 'report',
  minutes: '10-15',
  real: false,
  note: 'Câu hỏi nghiên cứu (Research Question) và kế hoạch trong bài này chỉ dùng để luyện tập. Nhóm chưa khảo sát ai nên chưa có số liệu. Linh, Khôi và An là nhân vật hư cấu.',
  stages: [
    {
      id: 'design-stage',
      name: 'Thiết kế',
      title: 'Chọn phương pháp và thiết kế nghiên cứu',
      say: { who: 'linh', text: 'Nhóm mình đã có câu hỏi nghiên cứu (Research Question). Giờ đến phần phương pháp (Methods). Nhóm sẽ làm gì để trả lời câu hỏi đó? Bạn quyết định, cả nhóm sẽ làm theo.' },
      blocks: [
        {
          type: 'read',
          id: 'brief',
          title: 'Đề bài thiết kế',
          rows: [
            ['Câu hỏi nghiên cứu', 'Thời gian dùng mạng xã hội trước khi ngủ liên hệ thế nào với chất lượng giấc ngủ của học sinh THPT?'],
            ['Mục tiêu', 'Tìm hiểu xem hiện nay thời gian dùng mạng xã hội trước khi ngủ có liên hệ với chất lượng giấc ngủ không'],
            ['Đối tượng nghiên cứu', 'Học sinh THPT từ 15 đến 18 tuổi ở trường mình'],
            ['Hai biến số chính', 'Thời gian dùng mạng xã hội trước khi ngủ, chất lượng giấc ngủ'],
            ['Kiểu quan hệ', 'Một mối [[liên hệ|association]], chưa hỏi nguyên nhân'],
          ],
        },
        {
          type: 'ask',
          id: 'approach',
          question: 'Với câu hỏi này, hướng nghiên cứu nào hợp nhất?',
          options: [
            { id: 'qual', text: 'Định tính (qualitative): phỏng vấn sâu vài bạn về buổi tối của họ.', why: 'Phỏng vấn cho biết các bạn nghĩ gì và vì sao, hợp với câu hỏi “trải nghiệm thế nào”. Vài bạn thì chưa đủ để xem hai con số có đi cùng nhau không.' },
            { id: 'quant', text: 'Định lượng (quantitative): đo bằng con số ở nhiều bạn rồi so sánh.', right: true, why: 'Câu hỏi muốn biết hai điều có đi cùng nhau không. Muốn thấy điều đó, mình cần con số từ nhiều người.', then: 'Được, mình sẽ tính bằng con số. Khôi đang hỏi: hỏi một lần hay nhiều lần?' },
            { id: 'mixed', text: 'Hỗn hợp (mixed methods): vừa phát phiếu cho nhiều bạn, vừa phỏng vấn sâu.', why: 'Cách này hay khi bạn còn muốn hiểu lý do. Câu hỏi hiện tại chưa hỏi lý do, mà làm cả hai sẽ tốn thêm nhiều thời gian thu thập và phân tích dữ liệu.' },
          ],
        },
        {
          type: 'ask',
          id: 'design',
          question: 'Thiết kế nào phù hợp với câu hỏi và nguồn lực của nhóm?',
          options: [
            { id: 'longit', text: 'Nghiên cứu theo chiều dọc (longitudinal): hỏi cùng các bạn đó nhiều lần trong một năm.', why: 'Thiết kế này xem được điều gì thay đổi theo thời gian. Câu hỏi của mình chỉ hỏi về hiện tại, và một năm là quá dài cho nhóm.' },
            { id: 'experiment', text: 'Thực nghiệm (experimental): cấm một nửa số bạn dùng điện thoại buổi tối rồi so sánh.', why: 'Thử nghiệm phù hợp khi bạn muốn tìm hiểu nguyên nhân. Câu hỏi này chỉ xét mối liên hệ. Muốn đề nghị học sinh thay đổi thói quen ngủ, nhóm phải giải thích rõ và xin sự đồng ý trước.' },
            { id: 'cross', text: 'Nghiên cứu cắt ngang (cross-sectional): hỏi nhiều bạn một lần, trong cùng khoảng thời gian.', right: true, why: 'Một lần hỏi nhiều bạn đủ để xem hai điều có đi cùng nhau lúc này không. Đổi lại, [[nghiên cứu cắt ngang|cross-sectional]] không nói được điều nào có trước.', then: 'Mình ghi vào bản thiết kế. An có thêm một câu hỏi cho bạn.' },
            { id: 'case', text: 'Nghiên cứu trường hợp (case study): theo dõi thật kỹ một bạn hay dùng điện thoại về khuya.', why: 'Theo một người thì hiểu rất sâu về người đó, nhưng không cho biết các bạn khác ra sao.' },
          ],
        },
        {
          type: 'ask',
          id: 'change',
          who: 'an',
          if: { of: 'design', is: ['cross'] },
          question: 'Nếu câu hỏi đổi thành “giấc ngủ thay đổi thế nào trong một năm”, thiết kế nào hợp?',
          options: [
            { id: 'again', text: 'Nghiên cứu theo chiều dọc (longitudinal): hỏi lại chính các bạn đó sau một thời gian.', right: true, why: 'Muốn thấy thay đổi thì phải hỏi cùng những người đó ít nhất hai lần. Đây là [[nghiên cứu theo chiều dọc|longitudinal]].' },
            { id: 'bigger', text: 'Vẫn hỏi một lần, nhưng hỏi thật nhiều bạn hơn.', why: 'Hỏi một lần thì chỉ thấy được một thời điểm. Thêm người không tạo ra thêm thời điểm nào để so.' },
            { id: 'ages', text: 'Hỏi một lần, rồi nhờ các bạn nhớ lại năm ngoái ngủ ra sao.', why: 'Trí nhớ về giấc ngủ một năm trước rất dễ sai, nên khó tin được con số đó.' },
          ],
        },
      ],
    },
    {
      id: 'people-stage',
      name: 'Đối tượng và chọn mẫu',
      title: 'Xác định đối tượng và cách chọn mẫu',
      say: { who: 'khoi', text: 'Trường đồng ý cho nhóm xin danh sách lớp. Mỗi khối 10, 11, 12 có khoảng 300 bạn. Mình cần biết ai được vào, rồi chọn ra một [[mẫu|sample]].' },
      blocks: [
        {
          type: 'ask',
          id: 'criteria',
          question: 'Điều kiện nào nên đặt cho người tham gia?',
          many: true,
          options: [
            { id: 'school', text: 'Đang học lớp 10 đến 12 ở trường mình.', right: true, why: 'Đây đúng là [[nhóm mình muốn nói tới|population]].' },
            { id: 'poor', text: 'Đang thấy mình ngủ không ngon.', why: 'Nếu chỉ hỏi người ngủ kém thì không còn ai ngủ tốt để so sánh.' },
            { id: 'agree', text: 'Tự nguyện tham gia và được cha mẹ hoặc người giám hộ đồng ý nếu dưới 18 tuổi.', right: true, why: 'Không ai được đưa vào nghiên cứu khi chưa [[đồng ý|consent]].' },
            { id: 'heavy', text: 'Dùng mạng xã hội hơn 3 giờ mỗi ngày.', why: 'Mình muốn xem từ ít tới nhiều. Chỉ lấy người dùng nhiều thì mất một đầu để so.' },
          ],
        },
        {
          type: 'ask',
          id: 'sampling',
          who: 'khoi',
          question: 'Cách chọn nào làm cho mẫu giống cả trường nhất?',
          options: [
            { id: 'friends', text: 'Chọn mẫu thuận tiện (convenience sampling): phát phiếu cho các lớp mà nhóm mình quen.', why: 'Đây là [[chọn mẫu thuận tiện|convenience]]: nhanh và làm được, nhưng bạn quen thường giống nhau, nên có thể không giống cả trường.', then: 'Cách này dùng được khi không xin được danh sách. Nhưng mình phải nói thật về nó, bạn chọn giúp câu dưới.' },
            { id: 'random', text: 'Chọn mẫu ngẫu nhiên theo từng khối (stratified random sampling): bốc thăm 40 bạn trong danh sách của mỗi khối.', right: true, why: '[[Bốc thăm|random]] trong từng khối giúp các bạn cùng khối có cơ hội được chọn như nhau và bảo đảm khối nào cũng có người được chọn. Nhóm có thể khảo sát 120 bạn. Với cùng cách chọn mẫu, khảo sát thêm người thường giúp kết quả ổn định hơn.', then: 'Mình xin danh sách và bốc thăm. Ai từ chối thì mình ghi lại là có bao nhiêu người.' },
            { id: 'online', text: 'Chọn mẫu tình nguyện (volunteer sampling): đăng link lên mạng, ai thích thì trả lời.', why: 'Người chịu trả lời một link thường là người hay lên mạng, đúng điều mình đang đo. Mẫu dễ có quá nhiều bạn dùng mạng thường xuyên so với toàn trường.' },
          ],
        },
        {
          type: 'ask',
          id: 'honest',
          who: 'khoi',
          if: { of: 'sampling', is: ['friends'] },
          question: 'Nếu chọn mẫu thuận tiện, bản kế hoạch phải ghi điều gì?',
          options: [
            { id: 'all', text: 'Kết quả vẫn đúng cho mọi học sinh, vì số người đủ lớn.', why: 'Đông mà lệch thì vẫn lệch. Số người không sửa được cách chọn.' },
            { id: 'limit', text: 'Mẫu này có thể khác cả trường, nên chỉ nói về nhóm được hỏi.', right: true, why: 'Ghi giới hạn cho người đọc biết kết quả đi được tới đâu.' },
            { id: 'silent', text: 'Không cần ghi gì, miễn là phiếu được trả lời đầy đủ.', why: 'Người đọc cần biết người tham gia được chọn ra sao thì mới đánh giá được kết quả.' },
          ],
        },
      ],
    },
    {
      id: 'measure-stage',
      name: 'Biến số',
      title: 'Xác định và đo lường các biến số',
      say: { who: 'an', text: 'Mình đã liệt kê vài điều có thể hỏi. Mỗi điều là một [[biến số|variable]]. Bạn giúp mình phân loại nhé. Đâu là biến độc lập (yếu tố dùng để so sánh các nhóm), đâu là biến phụ thuộc (kết quả cần so sánh)?' },
      blocks: [
        {
          type: 'sort',
          id: 'vars',
          title: 'Phân loại biến số',
          text: 'Biến kiểm soát (control variable) là yếu tố khác có thể ảnh hưởng đến giấc ngủ. Nhóm cần [[ghi lại|control]] yếu tố này để tính đến khi so sánh.',
          kinds: [
            { id: 'iv', name: 'Biến độc lập', vi: 'Independent variable' },
            { id: 'dv', name: 'Biến phụ thuộc', vi: 'Dependent variable' },
            { id: 'cv', name: 'Biến kiểm soát', vi: 'Control variable' },
            { id: 'skip', name: 'Không đo', vi: '' },
          ],
          cards: [
            { id: 'use', short: 'Thời gian dùng mạng xã hội', text: 'Số phút dùng mạng xã hội trước khi ngủ', answer: ['iv'], why: 'Nhóm sẽ so sánh chất lượng giấc ngủ giữa những bạn dùng mạng xã hội ít và những bạn dùng nhiều trước khi ngủ.' },
            { id: 'quality', short: 'Chất lượng giấc ngủ', text: 'Chất lượng giấc ngủ', answer: ['dv'], why: 'Đây là kết quả mình quan tâm, điều được so giữa người dùng ít và dùng nhiều.' },
            { id: 'age', short: 'Tuổi', text: 'Tuổi', answer: ['cv'], why: 'Tuổi có thể ảnh hưởng cả giờ dùng máy lẫn giấc ngủ.' },
            { id: 'homework', short: 'Bài vở', text: 'Số giờ làm bài tập buổi tối', answer: ['cv'], why: 'Nhiều bài tập có thể làm ngủ muộn, dù có dùng mạng xã hội hay không.' },
            { id: 'colour', short: 'Màu ốp điện thoại', text: 'Màu ốp điện thoại', answer: ['skip'], why: 'Không có lý do nào để nghĩ nó liên quan tới câu hỏi. Mỗi câu thừa làm phiếu dài thêm.' },
          ],
        },
        {
          type: 'ask',
          id: 'sleep-measure',
          who: 'an',
          question: 'Nên đo “chất lượng giấc ngủ” bằng cách nào?',
          options: [
            { id: 'one', text: 'Hỏi một câu: “Bạn ngủ có ổn không?”, trả lời có hoặc không.', why: 'Mỗi người hiểu “ổn” một kiểu, và hai lựa chọn thì quá thô để thấy khác biệt.' },
            { id: 'teacher', text: 'Nhờ giáo viên ghi lại bạn nào hay ngáp trong giờ học.', why: 'Ngáp có nhiều lý do, và giáo viên không thấy giấc ngủ của ai cả.' },
            { id: 'scale', text: 'Dùng một thang đo giấc ngủ đã công bố, đã thử trên thanh thiếu niên.', right: true, why: 'Thang đo đã được thử thì câu hỏi rõ và người khác so lại được. Nó vẫn là [[tự trả lời|self-report]], nên phải ghi điều đó.', then: 'Mình sẽ tìm thang đo, xin phép dùng và dịch cẩn thận.' },
          ],
        },
      ],
    },
    {
      id: 'tool-stage',
      name: 'Công cụ',
      title: 'Chọn công cụ thu thập dữ liệu',
      say: { who: 'linh', text: 'Mình có 120 bạn và một tiết sinh hoạt. Chọn công cụ, rồi mình cùng soạn câu hỏi.' },
      blocks: [
        {
          type: 'ask',
          id: 'tool',
          question: 'Công cụ nào hợp với câu hỏi và mẫu này?',
          options: [
            { id: 'interview', text: 'Phỏng vấn (interview): phỏng vấn từng bạn, mỗi người 20 phút.', why: 'Tốn khoảng 40 giờ cho 120 bạn, và câu trả lời dài khó đổi thành con số để so.' },
            { id: 'survey', text: 'Khảo sát (survey): phiếu hỏi ẩn danh, ai cũng trả lời cùng một bộ câu hỏi.', right: true, why: 'Cùng câu hỏi cho mọi người thì so được, và 120 phiếu làm xong trong một tiết.', then: 'Vậy mình làm phiếu. Đừng hỏi thứ không cần.' },
            { id: 'observe', text: 'Quan sát (observation): quan sát các bạn dùng điện thoại lúc ra chơi.', why: 'Câu hỏi nói về trước khi ngủ, lúc đó mình không ở cạnh ai để quan sát.' },
            { id: 'secondary', text: 'Dữ liệu thứ cấp (secondary data): lấy số liệu có sẵn trên mạng.', why: 'Số liệu có sẵn hợp khi nó đúng nhóm và đúng biến. Ở đây mình cần học sinh trường mình.' },
          ],
        },
        {
          type: 'ask',
          id: 'items',
          question: 'Câu nào nên có trong phiếu?',
          many: true,
          options: [
            { id: 'minutes', text: 'Vào buổi tối gần nhất mà hôm sau bạn phải đi học, bạn đã dùng mạng xã hội bao nhiêu phút trước khi ngủ?', right: true, why: 'Hỏi một tối cụ thể thì dễ nhớ, và trả lời bằng con số.' },
            { id: 'leading', text: 'Mạng xã hội làm bạn ngủ không ngon, đúng không?', why: 'Câu này gợi sẵn câu trả lời và đã coi nguyên nhân là chuyện chắc chắn.' },
            { id: 'bedtime', text: 'Tối đó bạn đi ngủ lúc mấy giờ?', right: true, why: 'Giờ đi ngủ là phần dễ nhớ của giấc ngủ, hỏi kèm thang đo chất lượng.' },
            { id: 'name', text: 'Họ tên đầy đủ và lớp của bạn là gì?', why: 'Phiếu ẩn danh không cần tên. Có tên thì các bạn ngại trả lời thật.' },
          ],
        },
      ],
    },
    {
      id: 'steps-stage',
      name: 'Đạo đức nghiên cứu',
      title: 'Nhóm cần tuân thủ những nguyên tắc đạo đức nào?',
      say: { who: 'khoi', text: 'Trước khi phát phiếu, nhóm cần xin phép ai và bảo vệ người tham gia thế nào?' },
      blocks: [
        {
          type: 'ask',
          id: 'ethics',
          who: 'khoi',
          question: 'Nhóm cần tuân thủ những nguyên tắc nào?',
          many: true,
          options: [
            { id: 'both', text: 'Cha mẹ hoặc người giám hộ đồng ý, và chính học sinh cũng đồng ý.', right: true, why: 'Người dưới 18 tuổi cần cả hai. Đó là [[đồng thuận sau khi được giải thích|consent]]: hiểu rồi mới đồng ý.' },
            { id: 'teacher', text: 'Giáo viên chủ nhiệm đồng ý thay cho cả lớp là đủ.', why: 'Giáo viên cho phép làm ở lớp, nhưng không đồng ý thay cho gia đình và học sinh.' },
            { id: 'stop', text: 'Học sinh được bỏ qua câu hỏi hoặc dừng lại bất cứ lúc nào.', right: true, why: 'Đồng ý lúc đầu không phải là lời hứa làm tới cùng, và dừng lại không bị phạt.' },
            { id: 'finish', text: 'Ai đã nhận phiếu thì phải làm hết để khỏi thiếu dữ liệu.', why: 'Ép làm cho đủ là không tôn trọng người tham gia, và câu trả lời bị ép cũng khó tin.' },
            { id: 'keep', text: 'Không ghi tên, cất dữ liệu ở nơi chỉ nhóm nghiên cứu mở được.', right: true, why: 'Chuyện giấc ngủ là chuyện riêng. Giữ kín thì người tham gia mới an toàn.' },
          ],
        },
      ],
    },
    {
      id: 'plan-stage',
      name: 'Kế hoạch',
      title: 'Viết bản kế hoạch Methods',
      say: { who: 'linh', text: 'Đủ các quyết định rồi. Bạn viết lại thành một đoạn ngắn bằng lời của mình. Có thể chèn các lựa chọn trước đó vào rồi sửa cho thành câu.' },
      blocks: [
        {
          type: 'write',
          id: 'plan',
          label: 'Kế hoạch phương pháp của mình',
          hint: 'Nói: thiết kế nào, ai tham gia, chọn thế nào, đo gì bằng gì, xin đồng ý ra sao, và một giới hạn.',
          tips: ['Người khác đọc xong có làm lại được không?', 'Bạn đã nói về sự đồng ý của cha mẹ và học sinh chưa?', 'Kế hoạch này chưa trả lời được điều gì?'],
          rows: 7,
          max: 900,
          insert: [
            { name: 'Thiết kế', of: 'design' },
            { name: 'Cách chọn mẫu', of: 'sampling' },
            { name: 'Công cụ', of: 'tool' },
            { name: 'Đạo đức', of: 'ethics' },
          ],
          rules: [
            { rule: 'cause', say: 'Bạn dùng chữ “{word}”. Một khảo sát hỏi một lần không cho thấy điều này gây ra điều kia.' },
            { rule: 'unlike', re: 'đồng ý|chấp thuận|consent', say: 'Chưa thấy nói về sự đồng ý. Ai phải đồng ý trước khi bạn phát phiếu?' },
            { rule: 'short', least: 30, say: 'Đoạn này mới có {word} chữ. Người khác cần thêm chi tiết mới làm theo được.' },
          ],
          good: 'Bạn đã đề cập đến việc xin ý kiến đồng ý và tránh kết luận về nguyên nhân. Đọc lại xem kế hoạch còn thiếu gì nhé.',
          sample: {
            text: 'Nhóm mình sẽ làm nghiên cứu định lượng theo thiết kế cắt ngang (cross-sectional). Chúng mình sẽ bốc thăm chọn 40 học sinh ở mỗi khối 10, 11, 12. Sau khi cha mẹ và học sinh đồng ý, học sinh sẽ điền phiếu ẩn danh, ghi số phút dùng mạng xã hội trước khi ngủ, giờ đi ngủ và trả lời các câu hỏi trong một thang đo giấc ngủ đã công bố. Ai cũng có thể dừng bất cứ lúc nào. Nghiên cứu có hai hạn chế: học sinh tự báo cáo thông tin và nhóm chỉ khảo sát một lần.',
            why: 'Đoạn này nói đủ thiết kế, người tham gia, công cụ, đạo đức và giới hạn, và không hứa điều mà thiết kế không làm được.',
          },
          self: ['Người đọc biết hỏi ai và chọn thế nào', 'Hai biến chính và cách đo đã rõ', 'Có sự đồng ý và quyền dừng lại', 'Có ít nhất một giới hạn'],
        },
      ],
    },
  ],
  piece: {
    title: 'Bản thiết kế nghiên cứu',
    name: { text: 'Bản thiết kế Methods' },
    rows: [
      { label: 'Kế hoạch bằng lời của mình', of: ['plan'] },
      { label: 'Hướng và thiết kế', of: ['approach', 'design'] },
      { label: 'Đối tượng và cách chọn mẫu', of: ['criteria', 'sampling'] },
      { label: 'Biến độc lập', of: ['vars/iv'] },
      { label: 'Biến phụ thuộc', of: ['vars/dv'] },
      { label: 'Biến kiểm soát', of: ['vars/cv'] },
      { label: 'Cách đo và công cụ', of: ['sleep-measure', 'tool', 'items'] },
      { label: 'Đạo đức', of: ['ethics'] },
    ],
  },
  close: 'Phương pháp tốt là phương pháp trả lời đúng câu hỏi, làm được thật, và không làm hại ai.',
};
export default mission;
