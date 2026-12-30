import type { Mission } from '../../lib/missions/type.ts';

// Retold from each abstract (europepmc) or, for Scott and Woods, from what the 2021 paper says about it.
const cain: [string, string][] = [
  ['Nơi công bố', 'Sleep Medicine 11, 735-742 (2010). DOI 10.1016/j.sleep.2010.02.006'],
  ['Câu hỏi nghiên cứu', 'Các nghiên cứu về thiết bị điện tử và giấc ngủ của trẻ em, thanh thiếu niên đã thấy gì?'],
  ['Phương pháp', 'Một [[bài tổng quan|review]]: tổng hợp 36 bài đã công bố về việc xem tivi, dùng máy tính, chơi trò chơi điện tử, dùng Internet, điện thoại và nghe nhạc.'],
  ['Kết quả chính', 'Hai kết quả được ghi nhận nhất quán nhất qua các nghiên cứu là người dùng thiết bị thường đi ngủ muộn hơn và ngủ ít hơn. Bài cũng đề xuất một mô hình giải thích.'],
];
const woods: [string, string][] = [
  ['Nơi công bố', 'Journal of Adolescence 51, 41-49 (2016). DOI 10.1016/j.adolescence.2016.05.008'],
  ['Câu hỏi nghiên cứu', 'Dùng mạng xã hội liên hệ thế nào với giấc ngủ, lòng tự trọng, lo âu và trầm cảm?'],
  ['Phương pháp', '467 thanh thiếu niên ở Scotland. Đo mức dùng nói chung, dùng buổi đêm, và mức gắn bó cảm xúc với mạng xã hội.'],
  ['Kết quả chính', 'Những bạn dùng mạng xã hội nhiều hơn thường ngủ kém hơn, ít tự tin vào giá trị bản thân hơn và có mức lo âu, trầm cảm cao hơn. Ngay cả khi đã tính đến lo âu, trầm cảm và lòng tự trọng, việc dùng mạng xã hội ban đêm vẫn dự đoán được chất lượng giấc ngủ kém hơn.'],
];
const schuur: [string, string][] = [
  ['Nơi công bố', 'Health Communication 34, 552-559 (đăng trực tuyến 2018). DOI 10.1080/10410236.2017.1422101'],
  ['Câu hỏi nghiên cứu', 'Dùng mạng xã hội và căng thẳng vì mạng xã hội liên hệ thế nào với việc khó vào giấc và buồn ngủ ban ngày, xét cả một thời điểm và theo thời gian?'],
  ['Phương pháp', '1.441 em 11 đến 15 tuổi, khảo sát ba đợt cách nhau ba đến bốn tháng.'],
  ['Kết quả chính', 'Ở từng đợt khảo sát, cả mức dùng mạng xã hội và căng thẳng vì mạng xã hội đều liên quan đến khó ngủ và buồn ngủ ban ngày. Khi xét cả hai cùng lúc, mức dùng không giúp dự đoán chính xác hơn. Qua các đợt khảo sát, chỉ căng thẳng dự đoán được hai vấn đề này về sau, và chỉ ở nhóm nữ.'],
];
const pieters: [string, string][] = [
  ['Nơi công bố', 'Behavioral Sleep Medicine 12, 427-443 (2014). DOI 10.1080/15402002.2012.694381'],
  ['Câu hỏi nghiên cứu', 'Việc dùng các thiết bị như tivi, điện thoại hay máy tính trong một giờ trước khi ngủ có liên hệ thế nào với giấc ngủ? Sự kiểm soát của cha mẹ có làm thay đổi mối liên hệ đó không?'],
  ['Phương pháp', 'Hỏi một lần, 1.926 học sinh Bỉ, trung bình 16,9 tuổi.'],
  ['Kết quả chính', 'Ngoại trừ việc xem tivi, dùng thiết bị trước khi ngủ có liên quan đến việc đi ngủ muộn hơn và mất nhiều thời gian hơn để ngủ thiếp đi. Vào ngày đi học, mối liên hệ giữa giờ đi ngủ và việc dùng máy tính hoặc máy nghe nhạc khác nhau tùy mức độ kiểm soát của cha mẹ.'],
];
const scott: [string, string][] = [
  ['Nơi công bố', 'Current Sleep Medicine Reports 5, 141-149 (2019). DOI 10.1007/s40675-019-00148-9'],
  ['Tên bài', 'Understanding links between social media use, sleep and mental health: recent progress and current challenges'],
  ['Đọc được tới đâu', 'Nhóm mình chưa đọc được tóm tắt (abstract) của bài này. Những dòng dưới là điều bài Hà Lan năm 2021 nói khi dẫn nó.'],
  ['Được dẫn cho ý thứ nhất', 'Nên coi tần suất dùng và dùng có vấn đề là hai mặt khác nhau (dẫn cùng hai bài khác).'],
  ['Được dẫn cho ý thứ hai', 'Có người lập luận rằng lúc dùng mạng xã hội có thể quan trọng hơn dùng bao lâu.'],
];
const retold = [cain, woods, schuur, pieters, scott].flatMap((rows) => rows.map(([, value]) => value)).join(' ');

const mission: Mission = {
  lesson: 'research-report',
  tone: 'coral',
  art: 'table',
  minutes: '10-15',
  real: true,
  note: 'Năm nghiên cứu ở đây có thật, INQUORA kể lại từ phần tóm tắt (abstract) của chúng, riêng Scott và Woods thì chỉ qua bài Hà Lan 2021. Linh, Khôi và An là nhân vật giả định.',
  stages: [
    {
      id: 'shelf',
      name: 'Đọc tài liệu',
      title: 'Hai nghiên cứu đầu tiên',
      say: { who: 'linh', text: 'Chào bạn. Muốn hỏi câu mới, mình phải biết người ta đã làm gì. Tổng quan tài liệu (literature review) là đặt nhiều nghiên cứu cạnh nhau. Đọc hai bài đầu nhé, chú ý cách làm của từng bài.' },
      blocks: [
        { type: 'read', id: 'cain', title: 'Cain và Gradisar (2010): Electronic media use and sleep in school-aged children and adolescents', rows: cain, source: 'Kể lại từ tóm tắt của bài' },
        { type: 'read', id: 'woods', title: 'Woods và Scott (2016): #Sleepyteens', rows: woods, source: 'Kể lại từ tóm tắt của bài. Theo bài Hà Lan 2021, đây là khảo sát một lần.' },
        {
          type: 'ask',
          id: 'kind',
          question: 'Bài Cain và Gradisar khác bài Woods và Scott ở điểm nào?',
          options: [
            { id: 'review', text: 'Cain và Gradisar gom các bài đã có, Woods và Scott tự đi hỏi học sinh.', right: true, why: 'Một [[bài tổng quan|review]] nói về nhiều nghiên cứu, còn một khảo sát nói về nhóm người của chính nó.' },
            { id: 'social', text: 'Cain và Gradisar chỉ xét mạng xã hội, Woods và Scott xét mọi thiết bị.', why: 'Ngược lại. Cain và Gradisar xét nhiều loại thiết bị, Woods và Scott xét mạng xã hội.' },
            { id: 'exp', text: 'Cain và Gradisar làm thí nghiệm, Woods và Scott chỉ đọc lại sách.', why: 'Không bài nào trong hai bài là thí nghiệm theo mô tả trên.' },
          ],
        },
        {
          type: 'ask',
          id: 'woods-design',
          who: 'khoi',
          question: 'Thiết kế nghiên cứu của Woods và Scott (2016) là gì?',
          options: [
            { id: 'exp', text: 'Thí nghiệm: chia nhóm rồi cho một nhóm ngừng dùng mạng xã hội.', why: 'Không có ai bị thay đổi thói quen. Họ chỉ đo mọi thứ như đang có.' },
            { id: 'cross', text: 'Cắt ngang: hỏi mọi thứ tại một thời điểm.', right: true, why: 'Nghiên cứu [[cắt ngang|cross-sectional]] thấy các điều đi cùng nhau, nhưng không biết điều nào có trước.' },
            { id: 'long', text: 'Theo chiều dọc: hỏi lại cùng các em sau một thời gian.', why: 'Chỉ có một lần đo. [[Nghiên cứu theo chiều dọc|longitudinal]] phải hỏi ít nhất hai lần.' },
          ],
        },
      ],
    },
    {
      id: 'more',
      name: 'Đọc thêm',
      title: 'Ba nghiên cứu nữa',
      say: { who: 'an', text: 'Thêm ba bài. Để ý: bài nào theo dõi theo thời gian, bài nào xét cha mẹ, và bài nào nhóm mình chưa đọc được phần tóm tắt. Chưa đọc được nguồn thì chưa được trích dẫn nguồn đó.' },
      blocks: [
        { type: 'read', id: 'schuur', title: 'Van der Schuur, Baumgartner và Sumter (2019): Social Media Use, Social Media Stress, and Sleep', rows: schuur, source: 'Kể lại từ tóm tắt của bài' },
        { type: 'read', id: 'pieters', title: 'Pieters và cộng sự (2014): Effects of pre-sleep media use on sleep/wake patterns and daytime functioning', rows: pieters, source: 'Kể lại từ tóm tắt của bài' },
        { type: 'read', id: 'scott', title: 'Scott và Woods (2019)', rows: scott, source: 'Theo mục 1 và 1.3 của van den Eijnden và cộng sự (2021)' },
        {
          type: 'ask',
          id: 'long',
          who: 'an',
          question: 'Van der Schuur và cộng sự thấy gì khi theo dõi theo thời gian?',
          options: [
            { id: 'use', text: 'Dùng mạng xã hội nhiều dự đoán được mọi loại rắc rối giấc ngủ ở tất cả các em.', why: 'Tóm tắt không nói vậy. Theo thời gian, chỉ căng thẳng vì mạng xã hội dự đoán được, ở nữ.' },
            { id: 'none', text: 'Không có gì dự đoán được ở bất kỳ ai, dù đo cái gì đi nữa.', why: 'Có một điều dự đoán được: căng thẳng vì mạng xã hội, ở các bạn nữ.' },
            { id: 'stress', text: 'Chỉ ở nhóm nữ, căng thẳng vì mạng xã hội dự đoán được tình trạng khó vào giấc và buồn ngủ ban ngày ở các đợt khảo sát sau.', right: true, why: 'Vì thế tác giả khuyên chú ý cách các em cảm nhận và đối phó, không chỉ đếm số lần dùng.' },
          ],
        },
      ],
    },
    {
      id: 'matrix',
      name: 'Literature Matrix',
      title: 'So sánh các nghiên cứu trong một bảng',
      say: { who: 'khoi', text: 'Bây giờ, mình lập Literature Matrix (bảng so sánh tài liệu). Trước hết xếp theo cách làm, vì cách làm quyết định ta được phép nói tới đâu.' },
      blocks: [
        {
          type: 'sort',
          id: 'designs',
          title: 'Mỗi nghiên cứu làm theo cách nào?',
          kinds: [
            { id: 'review', name: 'Tổng quan', vi: 'Review' },
            { id: 'cross', name: 'Cắt ngang', vi: 'Cross-sectional' },
            { id: 'time', name: 'Theo chiều dọc', vi: 'Longitudinal' },
          ],
          cards: [
            { id: 'c', short: 'Cain và Gradisar', text: 'Cain và Gradisar (2010)', answer: ['review'], why: 'Họ gom 36 bài đã công bố.' },
            { id: 'w', short: 'Woods và Scott', text: 'Woods và Scott (2016)', answer: ['cross'], why: 'Một lần hỏi. Không biết điều gì có trước.' },
            { id: 'p', short: 'Pieters', text: 'Pieters và cộng sự (2014)', answer: ['cross'], why: 'Tóm tắt ghi rõ là cắt ngang.' },
            { id: 's', short: 'Van der Schuur', text: 'Van der Schuur và cộng sự (2019)', answer: ['time'], why: 'Ba đợt khảo sát cho phép nhóm nghiên cứu xem xét mối liên hệ trong từng đợt và theo dõi sự thay đổi qua các đợt.' },
            { id: 'e', short: 'Bài Hà Lan 2021', text: 'Van den Eijnden và cộng sự (2021), bài Hà Lan', answer: ['time'], why: 'Hỏi hai lần cách nhau một năm.' },
          ],
        },
        {
          type: 'read',
          id: 'table',
          title: 'Literature Matrix của nhóm',
          source: 'Cột “Chưa cho biết” là nhóm mình suy ra từ cách làm và phạm vi, không phải lời tác giả.',
          table: {
            caption: 'Bốn nghiên cứu nhóm mình đọc được tóm tắt',
            head: ['Nghiên cứu', 'Mục đích', 'Phương pháp', 'Kết quả chính', 'Chưa cho biết'],
            rows: [
              ['Cain và Gradisar 2010', 'Gom hiểu biết về thiết bị và giấc ngủ', 'Tổng quan 36 bài', 'Ngủ muộn hơn, ngủ ít hơn', 'Riêng về mạng xã hội; điều gì có trước'],
              ['Woods và Scott 2016', 'Mạng xã hội, giấc ngủ và tâm trạng', 'Cắt ngang, 467 em', 'Dùng nhiều, nhất là đêm, đi cùng ngủ kém', 'Điều gì có trước; giờ đi ngủ'],
              ['Van der Schuur và cộng sự 2019', 'Mức dùng, căng thẳng và giấc ngủ', '3 đợt, 1.441 em', 'Ở nữ, căng thẳng dự đoán khó ngủ và buồn ngủ ban ngày', 'Giờ đi ngủ, chất lượng giấc ngủ'],
              ['Pieters và cộng sự 2014', 'Việc dùng thiết bị trước giờ ngủ và vai trò của cha mẹ', 'Cắt ngang, 1.926 em', 'Dùng thiết bị liên hệ với việc đi ngủ muộn; mối liên hệ này khác nhau tùy mức độ kiểm soát của cha mẹ', 'Điều gì có trước; riêng mạng xã hội'],
            ],
          },
        },
        {
          type: 'write',
          id: 'cell',
          label: 'Điền ô của bạn: chọn một nghiên cứu, viết nó thấy gì và chưa cho biết gì',
          hint: 'Bằng lời của bạn, đừng chép.',
          tips: ['Mục đích chính của bài là gì?', 'Nó hỏi một lần hay nhiều lần?', 'Kết quả quan trọng nhất là gì, và nó không trả lời được gì?'],
          max: 500,
          rules: [
            { rule: 'copied', from: retold, say: 'Đoạn “{word}” giống hệt phần kể ở trên. Đóng trang lại, nhớ ý rồi viết lại.' },
            { rule: 'cause', say: 'Bạn dùng chữ “{word}”. Hầu hết các bài ở đây chỉ thấy hai điều đi cùng nhau.' },
            { rule: 'short', least: 15, say: 'Mới có {word} chữ. Ô này cần cả điều thấy được lẫn điều chưa biết.' },
          ],
          good: 'Ô của bạn bằng lời riêng và không nói quá.',
          sample: { text: 'Pieters và cộng sự hỏi một lần học sinh ở Bỉ và thấy ai hay dùng máy tính hay điện thoại lúc tối thì thường đi ngủ trễ. Bài này không cho biết bên nào xảy ra trước.', why: 'Gọn, đủ hai ý, và không mượn câu của phần kể.' },
        },
      ],
    },
    {
      id: 'themes',
      name: 'Chủ đề',
      title: 'Nhóm theo chủ đề',
      say: { who: 'linh', text: 'Khi viết tổng quan tài liệu, bạn hãy nhóm các phát hiện theo chủ đề. Với mỗi chủ đề, các nghiên cứu có kết quả nào giống nhau, kết quả nào khác nhau?' },
      blocks: [
        {
          type: 'sort',
          id: 'topics',
          title: 'Mỗi kết quả thuộc chủ đề nào?',
          kinds: [
            { id: 'bed', name: 'Giờ đi ngủ', vi: '' },
            { id: 'sleep', name: 'Chất lượng giấc ngủ', vi: '' },
            { id: 'parents', name: 'Vai trò của cha mẹ', vi: '' },
          ],
          cards: [
            { id: 'cain', short: 'Cain: ngủ muộn', text: 'Cain và Gradisar: dùng thiết bị liên hệ đều nhất với đi ngủ muộn và ngủ ít.', answer: ['bed'], why: 'Đây là giờ giấc, không phải cảm nhận về giấc ngủ.' },
            { id: 'woods', short: 'Woods: ngủ kém', text: 'Woods và Scott: dùng mạng xã hội ban đêm dự đoán chất lượng giấc ngủ kém hơn.', answer: ['sleep'], why: 'Nói về chất lượng giấc ngủ các em cảm thấy.' },
            { id: 'pieters', short: 'Pieters: kiểm soát', text: 'Pieters và cộng sự: kiểm soát của cha mẹ làm thay đổi mối liên hệ giữa máy tính và giờ đi ngủ.', answer: ['parents', 'bed'], why: 'Câu này nói cả vai trò cha mẹ lẫn giờ đi ngủ, nên đặt ở đâu trong hai chỗ cũng hợp lý.' },
            { id: 'schuur', short: 'Schuur: buồn ngủ', text: 'Van der Schuur và cộng sự: căng thẳng vì mạng xã hội dự đoán buồn ngủ ban ngày ở nữ.', answer: ['sleep'], why: 'Buồn ngủ ban ngày là chuyện cảm thấy ngủ không đủ, không phải giờ lên giường.' },
          ],
        },
        {
          type: 'ask',
          id: 'agree',
          many: true,
          question: 'Đặt cạnh nhau, câu nào đúng?',
          options: [
            { id: 'link', text: 'Nhiều bài thấy dùng thiết bị hay mạng xã hội đi cùng với ngủ muộn hơn hoặc kém hơn.', right: true, why: 'Đó là điểm chung: Cain và Gradisar, Woods và Scott, Pieters đều thấy mối liên hệ ở cùng một thời điểm.' },
            { id: 'follow', text: 'Khi theo dõi cùng một nhóm qua nhiều đợt, các nhà nghiên cứu thấy mối liên hệ yếu hơn và kết quả tùy thuộc vào yếu tố được đo.', right: true, why: 'Van der Schuur thấy chủ yếu là căng thẳng, và chỉ ở nữ, chứ không phải mức dùng nói chung.' },
            { id: 'same', text: 'Mọi nghiên cứu đo cùng một thứ nên có thể cộng kết quả lại với nhau.', why: 'Không. Bài đo tivi và máy tính, bài đo mạng xã hội, bài đo buồn ngủ ban ngày. Phải để ý đo cái gì.' },
            { id: 'proof', text: 'Vì nhiều bài đồng ý nên mạng xã hội chắc chắn là nguyên nhân ngủ kém.', why: 'Nhiều khảo sát một lần cùng thấy một điều vẫn không cho biết điều nào có trước.' },
          ],
        },
      ],
    },
    {
      id: 'gap',
      name: 'Khoảng trống',
      title: 'Còn thiếu gì, và ai lấp?',
      say: { who: 'khoi', text: 'Giờ bạn có thể xác định khoảng trống nghiên cứu (Research Gap). Nhóm mình xem thêm bài Hà Lan 2021 (van den Eijnden và cộng sự) làm gì sau các bài này.' },
      blocks: [
        {
          type: 'read',
          id: 'dutch',
          title: 'Bài Hà Lan 2021 làm gì?',
          rows: [
            ['Đối tượng', '2.021 học sinh từ 11 đến 17 tuổi ở Hà Lan'],
            ['Phương pháp', 'Hỏi hai lần cách nhau một năm'],
            ['Đo', 'Tần suất dùng, dùng có vấn đề, giờ đi ngủ, chất lượng giấc ngủ, quy định của cha mẹ'],
            ['Kết quả chính', 'Tần suất dùng [[dự đoán|predict]] ngủ muộn hơn (β = 0,14) nhưng không dự đoán được chất lượng giấc ngủ'],
          ],
          source: 'Van den Eijnden và cộng sự (2021), mục 2 và 3.3',
        },
        {
          type: 'ask',
          id: 'studied',
          question: 'Trước bài Hà Lan, điều gì đã được xét nhiều?',
          options: [
            { id: 'bed-time', text: 'Giờ đi ngủ của cùng những em đó được theo dõi qua nhiều năm.', why: 'Đây mới là chỗ còn thiếu, chứ chưa được xét nhiều.' },
            { id: 'once', text: 'Mối liên hệ giữa việc dùng mạng xã hội hay thiết bị và giấc ngủ tại một thời điểm.', right: true, why: 'Phần lớn các bài trên hỏi một lần và thấy mối liên hệ.' },
            { id: 'exp', text: 'Thí nghiệm cấm điện thoại rồi đo giấc ngủ trong phòng thí nghiệm.', why: 'Không bài nào trong số nhóm mình đọc làm thí nghiệm.' },
          ],
        },
        {
          type: 'ask',
          id: 'missing',
          who: 'an',
          question: 'Câu nào nói đúng khoảng trống?',
          options: [
            { id: 'nothing', text: 'Trước đây chưa ai nghiên cứu mạng xã hội và giấc ngủ cả.', why: 'Quá rộng và sai. Bạn vừa đọc bốn bài nói tới chuyện đó.' },
            { id: 'country', text: 'Chưa có nghiên cứu nào hỏi học sinh ở nước khác ngoài Hà Lan.', why: 'Các bài trên đã hỏi ở Scotland và Bỉ.' },
            { id: 'gap', text: 'Còn ít bằng chứng theo thời gian về giờ đi ngủ, chất lượng giấc ngủ và vai trò của quy định cha mẹ.', right: true, why: 'Đây là [[khoảng trống|gap]] hẹp: biết điều gì còn thiếu và thiếu ở đâu.' },
          ],
        },
        {
          type: 'ask',
          id: 'how',
          question: 'Bài Hà Lan lấp khoảng trống ấy bằng cách nào?',
          options: [
            { id: 'follow', text: 'Hỏi hai lần, đo giờ đi ngủ và chất lượng giấc ngủ, và xét quy định của cha mẹ.', right: true, why: 'Nó đi đúng vào ba điều còn thiếu. Nó vẫn chưa cho biết điều này có gây ra điều kia không.' },
            { id: 'more', text: 'Chỉ hỏi nhiều người hơn hẳn, còn mọi thứ giống các bài cũ.', why: 'Đông hơn không tự lấp được khoảng trống về thời gian.' },
            { id: 'lab', text: 'Đo giấc ngủ bằng máy trong phòng thí nghiệm, không cần các em tự kể.', why: 'Bài Hà Lan dùng phiếu hỏi, các em [[tự trả lời|self-report]].' },
          ],
        },
      ],
    },
    {
      id: 'write',
      name: 'Viết',
      title: 'Viết đoạn nêu khoảng trống nghiên cứu (Research Gap)',
      say: { who: 'linh', text: 'Đoạn cuối: nói người trước đã biết gì, còn thiếu gì, và nghiên cứu mới xử lý ra sao. Viết theo ý, đừng liệt kê “bài này nói, bài kia nói”.' },
      blocks: [
        {
          type: 'write',
          id: 'statement',
          label: 'Đoạn nêu khoảng trống nghiên cứu của bạn',
          hint: 'Ba đến năm câu: đã biết gì, còn thiếu gì, nghiên cứu mới làm gì.',
          tips: ['Nhiều bài cùng thấy điều gì?', 'Điều gì còn chưa rõ, cụ thể ở đâu?', 'Bài Hà Lan xử lý khoảng trống ấy bằng cách nào?'],
          rows: 6,
          max: 1000,
          insert: [{ name: 'Lấy ô mình đã viết', of: 'cell' }],
          rules: [
            { rule: 'like', re: '(?:^|[.!?\\n])\\s*(?:theo |nghiên cứu của )?(?:cain|woods|scott|pieters|van der schuur)(?:et al\\.|[^.!?\\n])*[.!?\\n]+\\s*(?:theo |nghiên cứu của )?(?:cain|woods|scott|pieters|van der schuur)', say: 'Các câu liền nhau đều mở đầu bằng tên tác giả, nên đọc như một danh sách tóm tắt. Thử mở câu bằng một ý chung.' },
            { rule: 'copied', from: retold, say: 'Đoạn “{word}” giống hệt phần kể. Hãy diễn đạt lại.' },
            { rule: 'cause', say: 'Bạn dùng chữ “{word}”. Các bài này thấy liên hệ, chưa cho thấy nguyên nhân.' },
            { rule: 'like', re: 'chưa (từng )?(có )?(ai|nghiên cứu nào|bài nào) (nghiên cứu|tìm hiểu) (về )?mạng xã hội', say: '“{word}” rộng quá và không đúng. Chỉ rõ khía cạnh nào còn thiếu.' },
            { rule: 'unlike', re: 'nghiên cứu trước|các nghiên cứu|nhiều (bài|nghiên cứu)', say: 'Chưa thấy người trước đã tìm ra gì. Bắt đầu bằng “Các nghiên cứu trước…”.' },
            { rule: 'unlike', re: 'chưa|còn ít|thiếu|hạn chế', say: 'Chưa thấy khoảng trống. Điều gì còn thiếu hoặc còn ít?' },
            { rule: 'unlike', re: 'theo thời gian|theo dõi|hai lần|longitudinal|một năm', say: 'Chưa thấy nghiên cứu mới xử lý khoảng trống thế nào. Nó làm gì khác?' },
            { rule: 'short', least: 30, say: 'Mới có {word} chữ. Đoạn này cần đủ ba ý.' },
          ],
          good: 'Đoạn có đủ ba ý và đi theo chủ đề. Đọc to một lần xem có trôi không.',
          sample: {
            text: 'Các nghiên cứu trước thường thấy người trẻ lên mạng nhiều thì hay thức khuya hoặc ngủ không ngon. Tuy vậy, phần lớn chỉ khảo sát một lượt, nên còn ít hiểu biết về diễn biến theo thời gian, nhất là giờ lên giường và luật trong nhà. Bài của nhóm Hà Lan năm 2021 bổ sung bằng cách hỏi lại các em sau một năm và xét cả quy định của cha mẹ.',
            why: 'Câu đầu là điểm chung, câu giữa là khoảng trống, câu cuối là cách xử lý.',
          },
        },
        {
          type: 'read',
          id: 'summary',
          title: 'Literature Matrix rút gọn',
          text: [
            'Cain và Gradisar 2010, tổng quan 36 bài: thiết bị liên hệ với ngủ muộn và ngủ ít.',
            'Woods và Scott 2016, cắt ngang, 467 em: dùng mạng xã hội, nhất là ban đêm, đi cùng ngủ kém.',
            'Van der Schuur và cộng sự 2019, ba đợt, 1.441 em: chỉ ở nhóm nữ, căng thẳng vì mạng xã hội dự đoán được tình trạng khó vào giấc và buồn ngủ ban ngày về sau.',
            'Pieters và cộng sự 2014, cắt ngang, 1.926 em: kiểm soát của cha mẹ làm mối liên hệ khác đi.',
            'Scott và Woods 2019: chưa đọc được tóm tắt, cần đọc trước khi trích.',
            'Van den Eijnden và cộng sự 2021, hai đợt, 2.021 em: tần suất dùng dự đoán ngủ muộn hơn, không dự đoán chất lượng giấc ngủ.',
          ],
        },
      ],
    },
  ],
  piece: {
    title: 'Literature Matrix và khoảng trống nghiên cứu',
    name: { text: 'Tổng quan giấc ngủ' },
    rows: [
      { label: 'Đoạn nêu khoảng trống của mình', of: ['statement'] },
      { label: 'Ô mình viết trong Literature Matrix', of: ['cell'] },
      { label: 'Khoảng trống', of: ['missing'] },
      { label: 'Literature Matrix rút gọn', of: ['summary'] },
    ],
  },
  close: 'Đừng kể từng bài một. Đặt chúng cạnh nhau, tìm điểm chung, điểm khác, rồi chỗ còn thiếu.',
};
export default mission;
