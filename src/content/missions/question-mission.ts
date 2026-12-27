import type { Mission } from '../../lib/missions/type.ts';
import type { Direction, Topic, TreeData } from '../../lib/missions/tree.ts';
import { topics as starters } from '../question-builder/topics.ts';

// Contexts for the directions borrowed from the lesson's starter topics.
const borrowedWhen: Record<string, string[]> = {
  'homework': ['Vào buổi tối trong tuần', 'Khi làm bài ở nhà', 'Trong tuần thi'],
  'exam-prep': ['Trước kỳ thi giữa kỳ', 'Trong tuần thi', 'Vào cuối tuần'],
  'extra-classes': ['Trong năm học', 'Vào buổi tối', 'Trong kỳ nghỉ hè'],
  'school-lunch': ['Ở trường', 'Trong giờ ăn trưa', 'Vào những ngày học cả sáng lẫn chiều'],
  'snacks': ['Sau giờ học', 'Trong giờ ra chơi', 'Vào cuối tuần'],
  'at-home': ['Vào cuối tuần', 'Trong bữa tối', 'Vào dịp Tết'],
};
const cap = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const reuse = (id: string): Direction[] =>
  starters.find((x) => x.id === id)!.areas.map((area) => ({
    id: area.id,
    name: cap(area.name.vi),
    factors: area.factors.map((x) => ({ id: x.id, name: x.phrase.vi })),
    issues: area.outcomes.map((x) => ({ id: x.id, name: x.phrase.vi })),
    when: borrowedWhen[area.id]!,
  }));

const topics: Topic[] = [
  {
    id: 'social-media',
    name: 'Mạng xã hội',
    about: 'Cách người ta dùng mạng xã hội và nó gắn với đời sống ra sao.',
    directions: [
    {
      id: 'education',
      name: 'Mạng xã hội và việc học',
      factors: [{ id: 'education-f0', name: 'dùng mạng xã hội khi làm bài tập' }, { id: 'education-f1', name: 'xem video học tập trên mạng xã hội' }, { id: 'education-f2', name: 'nhóm chat của lớp' }],
      issues: [{ id: 'education-i0', name: 'mức tập trung khi học' }, { id: 'education-i1', name: 'mức hiểu bài' }, { id: 'education-i2', name: 'việc nộp bài đúng hạn' }],
      when: ['Khi làm bài tập', 'Trong giờ học', 'Trong tuần thi', 'Vào cuối tuần'],
    },
    {
      id: 'sleep',
      name: 'Mạng xã hội và giấc ngủ',
      factors: [{ id: 'sleep-f0', name: 'việc dùng mạng xã hội trước khi ngủ' }, { id: 'sleep-f1', name: 'thời gian dùng mạng xã hội trong cả ngày' }, { id: 'sleep-f2', name: 'thông báo mạng xã hội khi đang ngủ' }, { id: 'sleep-f3', name: 'việc dùng mạng xã hội và thói quen ngủ' }],
      issues: [{ id: 'sleep-i0', name: 'chất lượng giấc ngủ' }, { id: 'sleep-i1', name: 'số giờ ngủ' }, { id: 'sleep-i2', name: 'thói quen trước khi ngủ' }, { id: 'sleep-i3', name: 'suy nghĩ của học sinh về việc dùng mạng xã hội trước khi ngủ' }],
      when: ['Trước khi ngủ', 'Trong giờ học', 'Trong cả ngày', 'Vào cuối tuần'],
    },
    {
      id: 'relationships',
      name: 'Mạng xã hội và các mối quan hệ',
      factors: [{ id: 'relationships-f0', name: 'việc nhắn tin trong nhóm chat' }, { id: 'relationships-f1', name: 'việc bình luận bài của bạn bè' }, { id: 'relationships-f2', name: 'việc chỉ lướt mà không trả lời' }],
      issues: [{ id: 'relationships-i0', name: 'cảm giác được hòa nhập' }, { id: 'relationships-i1', name: 'thời gian gặp bạn trực tiếp' }, { id: 'relationships-i2', name: 'những hiểu lầm giữa bạn bè' }],
      when: ['Trong một lớp mới', 'Vào buổi tối ở nhà', 'Trong kỳ nghỉ'],
    },
    {
      id: 'news',
      name: 'Mạng xã hội và việc đọc tin',
      factors: [{ id: 'news-f0', name: 'việc đọc tin qua mạng xã hội' }, { id: 'news-f1', name: 'việc chia sẻ tin cho bạn bè' }, { id: 'news-f2', name: 'việc đọc bình luận dưới bản tin' }],
      issues: [{ id: 'news-i0', name: 'cách kiểm tra tin thật giả' }, { id: 'news-i1', name: 'mức độ tin tưởng vào thông tin' }, { id: 'news-i2', name: 'sự quan tâm đến chuyện xã hội' }],
      when: ['Trong thời gian rảnh hằng ngày', 'Khi có sự kiện lớn', 'Khi làm bài ở trường'],
    },
    {
      id: 'self',
      name: 'Mạng xã hội và việc thể hiện bản thân',
      factors: [{ id: 'self-f0', name: 'việc đăng ảnh của mình' }, { id: 'self-f1', name: 'việc dùng tài khoản phụ' }, { id: 'self-f2', name: 'việc chia sẻ sở thích trên mạng' }],
      issues: [{ id: 'self-i0', name: 'sự tự tin' }, { id: 'self-i1', name: 'cảm giác được là chính mình' }, { id: 'self-i2', name: 'nỗi lo người khác đánh giá' }],
      when: ['Trên trang cá nhân', 'Trong các nhóm sở thích', 'Vào những dịp đặc biệt'],
    },
    ],
  },
  {
    id: 'education',
    name: 'Giáo dục',
    about: 'Chuyện học, cơ hội học tập và môi trường ở trường.',
    directions: reuse('study-habits'),
  },
  {
    id: 'mental-health',
    name: 'Sức khỏe tinh thần',
    about: 'Cảm xúc, căng thẳng và những trải nghiệm hằng ngày.',
    directions: [
    {
      id: 'stress',
      name: 'Căng thẳng vì học tập',
      factors: [{ id: 'stress-f0', name: 'lịch học thêm dày' }, { id: 'stress-f1', name: 'các kỳ thi dồn dập' }, { id: 'stress-f2', name: 'việc bị so sánh điểm số' }],
      issues: [{ id: 'stress-i0', name: 'mức căng thẳng' }, { id: 'stress-i1', name: 'số giờ ngủ' }, { id: 'stress-i2', name: 'hứng thú đến trường' }],
      when: ['Trong tuần thi', 'Trong năm học', 'Vào đầu học kỳ'],
    },
    {
      id: 'breaks',
      name: 'Nghỉ ngơi và tâm trạng',
      factors: [{ id: 'breaks-f0', name: 'giờ ra chơi' }, { id: 'breaks-f1', name: 'việc tập thể dục' }, { id: 'breaks-f2', name: 'thời gian ở ngoài trời' }],
      issues: [{ id: 'breaks-i0', name: 'tâm trạng trong ngày' }, { id: 'breaks-i1', name: 'cảm giác mệt mỏi' }, { id: 'breaks-i2', name: 'mức tập trung' }],
      when: ['Trong ngày đi học', 'Vào cuối tuần', 'Trong kỳ nghỉ hè'],
    },
    {
      id: 'support',
      name: 'Tìm sự giúp đỡ',
      factors: [{ id: 'support-f0', name: 'việc nói chuyện với bạn bè khi buồn' }, { id: 'support-f1', name: 'phòng tư vấn tâm lý ở trường' }, { id: 'support-f2', name: 'việc tâm sự trên mạng' }],
      issues: [{ id: 'support-i0', name: 'việc dám nhờ người khác giúp đỡ' }, { id: 'support-i1', name: 'cảm giác được lắng nghe' }, { id: 'support-i2', name: 'suy nghĩ của học sinh về việc này' }],
      when: ['Khi gặp áp lực học tập', 'Khi có chuyện ở lớp', 'Khi có chuyện gia đình'],
    },
    ],
  },
  {
    id: 'environment',
    name: 'Môi trường',
    about: 'Vấn đề môi trường và hành vi của con người, ví dụ lãng phí thức ăn.',
    directions: reuse('food-waste'),
  },
  {
    id: 'youth-culture',
    name: 'Văn hóa giới trẻ',
    about: 'Trào lưu, lối sống và sở thích của người trẻ.',
    directions: [
    {
      id: 'trends',
      name: 'Trào lưu',
      factors: [{ id: 'trends-f0', name: 'việc làm theo trào lưu trên mạng' }, { id: 'trends-f1', name: 'việc mua đồ theo trào lưu' }, { id: 'trends-f2', name: 'ảnh hưởng từ người nổi tiếng' }],
      issues: [{ id: 'trends-i0', name: 'số tiền chi tiêu' }, { id: 'trends-i1', name: 'cảm giác được thuộc về nhóm' }, { id: 'trends-i2', name: 'sự tự tin' }],
      when: ['Trong nhóm bạn', 'Khi mua sắm trên mạng', 'Vào dịp lễ'],
    },
    {
      id: 'reading',
      name: 'Đọc sách và sở thích',
      factors: [{ id: 'reading-f0', name: 'thói quen đọc sách' }, { id: 'reading-f1', name: 'việc tham gia câu lạc bộ' }, { id: 'reading-f2', name: 'việc tự học một kỹ năng mới' }],
      issues: [{ id: 'reading-i0', name: 'thời gian rảnh được dùng thế nào' }, { id: 'reading-i1', name: 'sự hứng thú với việc học' }, { id: 'reading-i2', name: 'số bạn mới quen' }],
      when: ['Sau giờ học', 'Vào cuối tuần', 'Trong kỳ nghỉ hè'],
    },
    {
      id: 'lifestyle',
      name: 'Lối sống',
      factors: [{ id: 'lifestyle-f0', name: 'việc uống trà sữa' }, { id: 'lifestyle-f1', name: 'việc thức khuya' }, { id: 'lifestyle-f2', name: 'việc tập thể thao' }],
      issues: [{ id: 'lifestyle-i0', name: 'cảm giác khỏe khoắn' }, { id: 'lifestyle-i1', name: 'số tiền chi tiêu' }, { id: 'lifestyle-i2', name: 'mức tập trung trong lớp' }],
      when: ['Vào ngày đi học', 'Vào cuối tuần', 'Trong tuần thi'],
    },
    ],
  },
  {
    id: 'technology',
    name: 'Công nghệ',
    about: 'Cách mọi người dùng công nghệ và cảm nhận khi sử dụng.',
    directions: [
    {
      id: 'ai',
      name: 'Công cụ AI',
      factors: [{ id: 'ai-f0', name: 'việc dùng chatbot AI để làm bài tập' }, { id: 'ai-f1', name: 'việc dùng AI để tìm ý tưởng' }, { id: 'ai-f2', name: 'việc dùng AI để học ngoại ngữ' }],
      issues: [{ id: 'ai-i0', name: 'mức hiểu bài' }, { id: 'ai-i1', name: 'thời gian làm bài' }, { id: 'ai-i2', name: 'suy nghĩ của học sinh về việc này' }],
      when: ['Khi làm bài tập ở nhà', 'Trước kỳ kiểm tra', 'Khi làm bài nhóm'],
    },
    {
      id: 'phones',
      name: 'Điện thoại ở trường',
      factors: [{ id: 'phones-f0', name: 'quy định cất điện thoại trong giờ học' }, { id: 'phones-f1', name: 'việc dùng điện thoại giờ ra chơi' }, { id: 'phones-f2', name: 'việc dùng điện thoại để tra bài' }],
      issues: [{ id: 'phones-i0', name: 'mức tập trung' }, { id: 'phones-i1', name: 'thời gian nói chuyện với bạn' }, { id: 'phones-i2', name: 'suy nghĩ của học sinh về quy định' }],
      when: ['Trong giờ học', 'Trong giờ ra chơi', 'Trên đường đến trường'],
    },
    {
      id: 'games',
      name: 'Trò chơi điện tử',
      factors: [{ id: 'games-f0', name: 'thời gian chơi game mỗi ngày' }, { id: 'games-f1', name: 'việc chơi game cùng bạn' }, { id: 'games-f2', name: 'việc chơi game buổi tối' }],
      issues: [{ id: 'games-i0', name: 'số giờ ngủ' }, { id: 'games-i1', name: 'tình bạn' }, { id: 'games-i2', name: 'việc hoàn thành bài tập' }],
      when: ['Vào ngày đi học', 'Vào cuối tuần', 'Trước khi ngủ'],
    },
    ],
  },
  {
    id: 'family',
    name: 'Gia đình và các mối quan hệ',
    about: 'Đời sống gia đình và quan hệ giữa người với người.',
    directions: [
    {
      id: 'talk',
      name: 'Trò chuyện trong gia đình',
      factors: [{ id: 'talk-f0', name: 'bữa cơm cả nhà' }, { id: 'talk-f1', name: 'việc dùng điện thoại khi cả nhà ngồi chung' }, { id: 'talk-f2', name: 'việc kể chuyện ở trường cho cha mẹ' }],
      issues: [{ id: 'talk-i0', name: 'cảm giác được hiểu' }, { id: 'talk-i1', name: 'thời gian trò chuyện' }, { id: 'talk-i2', name: 'số lần cãi nhau' }],
      when: ['Vào bữa tối', 'Vào cuối tuần', 'Trong tuần thi'],
    },
    {
      id: 'expect',
      name: 'Kỳ vọng của cha mẹ',
      factors: [{ id: 'expect-f0', name: 'kỳ vọng về điểm số' }, { id: 'expect-f1', name: 'việc cha mẹ kiểm tra bài' }, { id: 'expect-f2', name: 'việc chọn ngành học cùng cha mẹ' }],
      issues: [{ id: 'expect-i0', name: 'mức căng thẳng' }, { id: 'expect-i1', name: 'động lực học' }, { id: 'expect-i2', name: 'cảm giác được tin tưởng' }],
      when: ['Trước kỳ thi', 'Khi có điểm', 'Khi chọn trường'],
    },
    {
      id: 'friends',
      name: 'Bạn bè',
      factors: [{ id: 'friends-f0', name: 'việc kết bạn ở lớp mới' }, { id: 'friends-f1', name: 'việc học nhóm' }, { id: 'friends-f2', name: 'việc giữ liên lạc qua mạng' }],
      issues: [{ id: 'friends-i0', name: 'cảm giác được hòa nhập' }, { id: 'friends-i1', name: 'hứng thú đến trường' }, { id: 'friends-i2', name: 'sự tự tin' }],
      when: ['Đầu năm học', 'Trong giờ ra chơi', 'Sau giờ học'],
    },
    ],
  },
];

const tree: TreeData = {
  topics,
  who: [
    { id: 'middle', name: 'học sinh THCS' },
    { id: 'high', name: 'học sinh THPT' },
    { id: 'university', name: 'sinh viên đại học' },
    { id: 'teens', name: 'thanh thiếu niên nói chung', broad: true },
  ],
  when: ['Trong giờ học', 'Ở nhà vào buổi tối', 'Trước khi ngủ', 'Vào cuối tuần'],
  words: {
    own: 'chủ đề bạn tự nhập',
    focus: 'Nghiên cứu này tìm hiểu mối liên hệ giữa {factor} và {what} ở {who}',
    context: ', trong hoàn cảnh: {when}',
    parts: ['Đối tượng', 'Hoàn cảnh', 'Vấn đề cụ thể'],
  },
};

const mission: Mission = {
  lesson: 'question-builder',
  tone: 'coral',
  art: 'tree',
  minutes: '10-15',
  real: false,
  note: 'Các chủ đề và nhánh ở đây chỉ là ví dụ để luyện tập, không lấy từ một nghiên cứu nào. Linh, Khôi và An là nhân vật giả định.',
  stages: [
    {
      id: 'choose',
      name: 'Chủ đề',
      title: 'Bạn đang tò mò điều gì?',
      say: { who: 'linh', text: 'Chào bạn. Nghiên cứu thường bắt đầu từ một điều khiến bạn tò mò. Cứ chọn một chủ đề trước, chưa cần có câu hỏi ngay đâu.' },
      blocks: [{ ...tree, type: 'tree', id: 'topic', title: 'Chọn một chủ đề', text: 'Có thể là điều bạn từng thấy, từng trải qua hay luôn muốn hiểu rõ hơn.' }],
    },
    {
      id: 'explore',
      name: 'Hướng đi',
      title: 'Cùng khám phá chủ đề của bạn',
      say: { who: 'khoi', text: 'Một chủ đề rẽ ra nhiều hướng. Bạn chọn từng nhánh, mỗi lần chọn là hẹp thêm một chút. Muốn đổi thì bấm vào nhánh cũ.' },
      blocks: [{ ...tree, type: 'tree', id: 'path', title: 'Cây chủ đề của bạn' }],
    },
    {
      id: 'narrow',
      name: 'Trọng tâm',
      title: 'Làm nghiên cứu cụ thể hơn',
      say: { who: 'an', text: 'Bạn đã chọn được hướng nghiên cứu rồi. Trước khi viết câu hỏi, hãy xác định bạn muốn tìm hiểu điều gì, ở nhóm người nào và trong hoàn cảnh nào.' },
      blocks: [{ ...tree, type: 'tree', id: 'focus', title: 'Xác định trọng tâm' }],
    },
    {
      id: 'write',
      name: 'Câu hỏi',
      title: 'Research Question (câu hỏi nghiên cứu) của bạn là gì?',
      say: { who: 'linh', text: 'Hãy tưởng tượng bạn kể ý tưởng cho một người khác. Nếu chỉ chọn một câu hỏi để tìm câu trả lời qua nghiên cứu này, bạn sẽ hỏi gì? Cứ viết bản nháp trước rồi sửa sau.' },
      blocks: [
        {
          ...tree,
          type: 'tree',
          id: 'question',
          title: 'Viết, đọc góp ý, rồi sửa',
          sample: {
            text: 'Việc dùng mạng xã hội trước khi ngủ liên hệ thế nào với chất lượng giấc ngủ của học sinh THPT?',
            why: 'Câu này nêu một hành vi, một điều có thể hỏi được và một nhóm người. Câu hỏi cũng để ngỏ câu trả lời, nên kết quả có thể theo nhiều hướng.',
          },
        },
      ],
    },
    {
      id: 'review',
      name: 'Rà soát',
      title: 'Research Question đầu tiên của bạn',
      say: { who: 'khoi', text: 'Từ một điều tò mò, bạn đã đi tới một câu hỏi rõ hơn nhiều. Cùng nhìn lại cả đường đi nhé.' },
      blocks: [
        {
          ...tree,
          type: 'tree',
          id: 'check',
          title: 'Những gì bạn đã tạo ra',
          self: [
            'Câu hỏi của mình nói về một điều cụ thể.',
            'Câu hỏi nêu rõ nhóm người mình tìm hiểu.',
            'Câu hỏi của mình dễ hiểu.',
            'Câu hỏi không đoán trước câu trả lời.',
            'Mình thật sự có thể tìm hiểu được câu hỏi này.',
          ],
        },
      ],
    },
  ],
  piece: {
    title: 'Hồ sơ: Research Question của mình',
    name: { of: 'topic/name' },
    rows: [
      { label: 'Câu hỏi cuối cùng', of: ['question'] },
      { label: 'Câu đầu tiên', of: ['question/first'] },
      { label: 'Các bản nháp đã gửi để nhận góp ý', of: ['question/history'] },
      { label: 'Chủ đề ban đầu', of: ['topic'] },
      { label: 'Hướng nghiên cứu', of: ['path/direction'] },
      { label: 'Các bước thu hẹp chủ đề', of: ['path'] },
      { label: 'Trọng tâm nghiên cứu', of: ['focus'] },
      { label: 'Đối tượng, hoàn cảnh, vấn đề', of: ['focus/parts'] },
      { label: 'Mình đã tự rà lại', of: ['check'] },
    ],
  },
  close: 'Một câu hỏi tốt nêu rõ bạn muốn tìm hiểu điều gì, về nhóm người nào và để ngỏ câu trả lời.',
};
export default mission;
