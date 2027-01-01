import type { Option, StarterTopic } from '../../lib/types.ts';

// Name in the tree (English, Vietnamese), then the words inside a question when they differ.
const o = (id: string, en: string, vi: string, phraseEn = en, phraseVi = vi): Option => ({
  id,
  name: { en, vi },
  phrase: { en: phraseEn, vi: phraseVi },
});

const hoursOfSleep = o('hours-of-sleep', 'hours of sleep', 'số giờ ngủ');
const totalTime = o(
  'total-time',
  'total time on social media each day',
  'tổng thời gian dùng mạng xã hội mỗi ngày',
  'total daily time on social media',
  'tổng thời gian dùng mạng xã hội mỗi ngày',
);
const travelTime = o('travel-time', 'travel time', 'thời gian đi đường', 'travel time to school', 'thời gian đi đến trường');

export const topics: StarterTopic[] = [
  {
    ...o('social-media', 'Social media', 'Mạng xã hội', 'social media', 'mạng xã hội'),
    opening: { en: 'Is {social media} {bad} for {us}?', vi: '{Mạng xã hội} có {hại} cho {chúng mình} không?' },
    asks: ['Phần nào?', 'Hại thế nào?', 'Những ai?', 'Khi nào?'],
    areas: [
      {
        ...o('sleep', 'sleep', 'giấc ngủ'),
        example: { en: 'on school nights', vi: 'vào đêm trước ngày đi học' },
        factors: [
          o('before-bed', 'time on social media before bedtime', 'thời gian sử dụng mạng xã hội trước khi ngủ', 'time spent on social media before bedtime'),
          o('notifications', 'notifications at night', 'thông báo ban đêm', 'getting notifications at night', 'việc nhận thông báo vào ban đêm'),
          totalTime,
        ],
        outcomes: [
          o('sleep-quality', 'sleep quality', 'chất lượng giấc ngủ'),
          hoursOfSleep,
          o('tired', 'feeling tired in class', 'cảm giác mệt trong lớp'),
        ],
      },
      {
        ...o('study-focus', 'study focus', 'sự tập trung khi học'),
        example: { en: 'in exam weeks', vi: 'trong tuần thi' },
        factors: [
          o('phone-on-desk', 'phone on the desk', 'để điện thoại trên bàn', 'keeping a phone on the desk', 'việc để điện thoại trên bàn học'),
          o('messages', 'checking messages', 'xem tin nhắn', 'checking messages while studying', 'việc xem tin nhắn khi đang học'),
          totalTime,
        ],
        outcomes: [
          o('homework-focus', 'focus during homework', 'mức tập trung khi làm bài', 'focus during homework', 'mức tập trung khi làm bài tập'),
          o('homework-on-time', 'homework done on time', 'làm xong bài tập đúng hạn', 'finishing homework on time', 'việc hoàn thành bài tập đúng hạn'),
        ],
      },
      {
        ...o('friendships', 'friendships', 'tình bạn'),
        example: { en: 'in a new class', vi: 'trong một lớp mới' },
        factors: [
          o('group-chats', 'group chats', 'nhóm chat', 'daily use of group chats', 'việc dùng nhóm chat mỗi ngày'),
          o('commenting', 'commenting on posts', 'bình luận bài đăng', 'commenting on friends’ posts', 'việc bình luận bài đăng của bạn bè'),
          o('silent-scrolling', 'scrolling without replying', 'chỉ lướt, không trả lời', 'scrolling without replying', 'việc chỉ lướt mà không trả lời'),
        ],
        outcomes: [
          o('included', 'feeling included', 'cảm giác được hòa nhập'),
          o('time-in-person', 'time with friends in person', 'thời gian gặp bạn trực tiếp', 'time with friends in person', 'thời gian gặp bạn bè trực tiếp'),
        ],
      },
    ],
  },
  {
    ...o('school-transport', 'School transport', 'Đi lại đến trường', 'school transport', 'việc đi lại đến trường'),
    opening: { en: 'Is {getting to school} {hard} for {students}?', vi: '{Việc đến trường} có {khó} với {học sinh} không?' },
    asks: ['Phần nào?', 'Khó thế nào?', 'Học sinh nào?', 'Khi nào?'],
    areas: [
      {
        ...o('punctuality', 'being on time', 'đúng giờ', 'being on time', 'việc đúng giờ'),
        example: { en: 'on rainy days', vi: 'vào ngày mưa' },
        factors: [
          travelTime,
          o('way-of-travel', 'way of travelling', 'phương tiện đi học', 'the way students get to school', 'phương tiện đi học'),
          o('leaving-time', 'time of leaving home', 'giờ rời khỏi nhà', 'the time of leaving home', 'giờ rời khỏi nhà'),
        ],
        outcomes: [
          o('arriving-on-time', 'arriving on time', 'đến lớp đúng giờ', 'arriving on time', 'việc đến lớp đúng giờ'),
          o('ready-first-lesson', 'ready for the first lesson', 'sẵn sàng cho tiết đầu', 'feeling ready for the first lesson', 'cảm giác sẵn sàng cho tiết học đầu'),
        ],
      },
      {
        ...o('safety', 'safety', 'an toàn', 'safety', 'sự an toàn'),
        example: { en: 'near the school gate', vi: 'trước cổng trường' },
        factors: [
          o('helmets', 'wearing a helmet', 'đội mũ bảo hiểm', 'wearing a helmet', 'việc đội mũ bảo hiểm'),
          o('e-bikes', 'riding an e-bike', 'đi xe đạp điện', 'riding an e-bike to school', 'việc đi xe đạp điện đến trường'),
          o('crowded-gate', 'heavy traffic outside the school gate', 'cổng trường đông xe', 'traffic congestion outside the school gate', 'tình trạng đông xe trước cổng trường'),
        ],
        outcomes: [
          o('feeling-safe', 'feeling safe on the road', 'cảm giác an toàn trên đường'),
          o('near-misses', 'number of near misses', 'số lần suýt va chạm', 'the number of near misses', 'số lần suýt va chạm'),
        ],
      },
      {
        ...o('energy', 'energy for learning', 'năng lượng để học'),
        example: { en: 'on Monday mornings', vi: 'vào sáng thứ Hai' },
        factors: [
          travelTime,
          o('standing-on-bus', 'standing on a full bus', 'đứng trên xe buýt đông', 'standing on a full bus', 'việc phải đứng trên xe buýt đông'),
          o('walking-cycling', 'walking or cycling', 'đi bộ hoặc đạp xe', 'walking or cycling to school', 'việc đi bộ hoặc đạp xe đến trường'),
        ],
        outcomes: [
          o('morning-energy', 'energy in the morning', 'mức năng lượng buổi sáng'),
          o('mood', 'mood before class', 'tâm trạng trước giờ học'),
        ],
      },
    ],
  },
  {
    ...o('food-waste', 'Food waste', 'Lãng phí thức ăn', 'food waste', 'việc lãng phí thức ăn'),
    opening: { en: 'Do {people} waste {too much} {food}?', vi: '{Mọi người} có lãng phí {quá nhiều} {thức ăn} không?' },
    asks: ['Thức ăn nào?', 'Bao nhiêu?', 'Những ai?', 'Ở đâu?'],
    areas: [
      {
        ...o('school-lunch', 'school lunch', 'bữa trưa ở trường'),
        example: { en: 'at my school', vi: 'ở trường mình' },
        factors: [
          o('portion-size', 'portion size', 'khẩu phần', 'portion size at lunch', 'khẩu phần bữa trưa'),
          o('time-to-eat', 'time to eat', 'thời gian ăn', 'the time allowed for lunch', 'thời gian dành cho bữa trưa'),
          o('choosing-dishes', 'choosing dishes', 'được chọn món', 'being able to choose dishes', 'việc được tự chọn món'),
        ],
        outcomes: [
          o('left-over', 'food left on the tray', 'thức ăn bỏ lại', 'the amount of food left on the tray', 'lượng thức ăn bỏ lại trên khay'),
          o('full-afternoon', 'feeling full in the afternoon', 'cảm giác no buổi chiều', 'feeling full in the afternoon', 'cảm giác no vào buổi chiều'),
        ],
      },
      {
        ...o('snacks', 'snacks and drinks', 'đồ ăn vặt', 'snacks and drinks', 'đồ ăn vặt và đồ uống'),
        example: { en: 'after school', vi: 'sau giờ học' },
        factors: [
          o('with-friends', 'buying with friends', 'mua cùng bạn', 'buying snacks with friends', 'việc mua đồ ăn vặt cùng bạn'),
          o('combo-deals', 'combo deals', 'combo giảm giá', 'buying combo deals', 'việc mua theo combo giảm giá'),
          o('skipping-breakfast', 'skipping breakfast', 'bỏ bữa sáng', 'skipping breakfast', 'việc bỏ bữa sáng'),
        ],
        outcomes: [
          o('unfinished-snacks', 'unfinished snacks', 'đồ ăn vặt bỏ dở', 'the amount of unfinished snacks', 'lượng đồ ăn vặt bỏ dở'),
          o('money-on-snacks', 'money spent on snacks', 'tiền mua đồ ăn vặt', 'the money spent on snacks', 'số tiền mua đồ ăn vặt'),
        ],
      },
      {
        ...o('at-home', 'habits at home', 'thói quen ở nhà'),
        example: { en: 'at weekends', vi: 'vào cuối tuần' },
        factors: [
          o('helping-cook', 'helping to cook', 'phụ nấu ăn', 'helping to cook', 'việc phụ nấu ăn'),
          o('family-meals', 'eating with family', 'ăn cùng gia đình', 'eating with family', 'việc ăn cơm cùng gia đình'),
          o('expiry-dates', 'reading expiry dates', 'đọc hạn sử dụng', 'reading expiry dates', 'việc đọc hạn sử dụng'),
        ],
        outcomes: [
          o('thrown-away', 'food thrown away each week', 'thức ăn bỏ đi mỗi tuần', 'the amount of food thrown away each week', 'lượng thức ăn bỏ đi mỗi tuần'),
          o('using-leftovers', 'using leftovers', 'dùng lại thức ăn thừa', 'using leftovers', 'việc dùng lại thức ăn thừa'),
        ],
      },
    ],
  },
  {
    ...o('study-habits', 'Study habits', 'Thói quen học tập', 'study habits', 'thói quen học tập'),
    opening: { en: 'Do {good study habits} help {students} {succeed}?', vi: '{Thói quen học tốt} có giúp {học sinh} {thành công} không?' },
    asks: ['Thói quen nào?', 'Thành công là gì?', 'Học sinh nào?', 'Khi nào?'],
    areas: [
      {
        ...o('homework', 'homework', 'bài tập về nhà'),
        example: { en: 'on weekday evenings', vi: 'vào buổi tối trong tuần' },
        factors: [
          o('music', 'studying with music', 'vừa học vừa nghe nhạc', 'listening to music while studying', 'việc nghe nhạc khi học'),
          o('late-study', 'studying after 10 p.m.', 'học sau 10 giờ tối', 'studying after 10 p.m.', 'việc học sau 10 giờ tối'),
          o('ai-chat', 'using AI chatbots', 'dùng chatbot AI', 'using AI chatbots for homework', 'việc dùng chatbot AI để làm bài tập'),
        ],
        outcomes: [
          o('homework-time', 'time to finish homework', 'thời gian làm xong bài', 'the time needed to finish homework', 'thời gian cần để làm xong bài tập'),
          o('understanding', 'understanding of the lesson', 'mức hiểu bài'),
        ],
      },
      {
        ...o('exam-prep', 'exam preparation', 'ôn thi', 'exam preparation', 'việc ôn thi'),
        example: { en: 'before the mid-term exam', vi: 'trước kỳ thi giữa kỳ' },
        factors: [
          o('daily-review', 'short daily review', 'ôn ngắn mỗi ngày', 'a short daily review', 'việc dành một ít thời gian mỗi ngày để ôn bài'),
          o('group-study', 'group study', 'học nhóm', 'group study', 'việc học nhóm'),
          o('practice-tests', 'practice tests', 'làm đề thi thử', 'doing practice tests', 'việc làm đề thi thử'),
        ],
        outcomes: [
          o('exam-stress', 'exam stress', 'mức căng thẳng khi thi'),
          o('confidence', 'confidence before a test', 'sự tự tin trước bài thi'),
        ],
      },
      {
        ...o('extra-classes', 'extra classes', 'học thêm', 'extra classes', 'việc học thêm'),
        example: { en: 'during the school year', vi: 'trong năm học' },
        factors: [
          o('classes-per-week', 'classes per week', 'số buổi mỗi tuần', 'the number of extra classes per week', 'số buổi học thêm mỗi tuần'),
          o('online-classes', 'online classes', 'học thêm trực tuyến', 'taking extra classes online', 'việc học thêm trực tuyến'),
          o('self-chosen', 'choosing the subject', 'tự chọn môn', 'choosing which subjects to study in extra classes', 'việc tự chọn môn học thêm'),
        ],
        outcomes: [
          o('free-time', 'free time', 'thời gian rảnh'),
          o('interest', 'interest in the subject', 'hứng thú với môn học'),
          hoursOfSleep,
        ],
      },
    ],
  },
];
