import { samples as citations } from '../src/content/citation-clinic/lesson.ts';
import { evidence, reasonings, statements } from '../src/content/evidence-challenge/lesson.ts';
import { findings, themes } from '../src/content/knowledge-brief/lesson.ts';
import { poster, report, sampleData, sampleNames } from '../src/content/stage-two/sample.ts';
import type { Fields, SourceId, WorkDraft, LessonWork } from '../src/lib/types.ts';
import { rubricOf } from '../src/lib/worksheet.ts';

const picks = (prefix: string, items: { id: string; answer?: string }[]) => Object.fromEntries(items.map(({ id, answer }) => [`${prefix}:${id}`, answer ?? 'yes']));
const all = (kind: LessonWork) => Object.fromEntries(Object.keys(rubricOf(kind)).map((c) => [c, 3])) as WorkDraft['scores'];
const on: SourceId[] = ['journal', 'report', 'book'];
const rows = (row: string, items: Fields[]) => items.map((item) => ({ ...item, row }));

/** Finished work of each kind, as a student might leave it. */
export const finished: Record<LessonWork, WorkDraft> = {
  'evidence-argument': {
    texts: {
      first: 'Mình nghĩ là đúng, vì ngủ đủ thì tỉnh táo hơn.',
      link: 'Bảng so sánh đúng hai điều trong claim: giờ ngủ và điểm trung bình.',
      claim: 'Trong 120 học sinh được hỏi, nhóm ngủ lâu hơn thường có điểm trung bình cao hơn.',
      evidence: 'Nhóm ngủ trên 8 giờ có điểm trung bình 7,7. Nhóm ngủ dưới 6 giờ có điểm 6,4.',
      reasoning: 'Điểm tăng dần qua cả bốn nhóm, nhưng một khảo sát chỉ cho thấy hai điều đi cùng nhau.',
    },
    picks: { ...picks('s', statements), ...picks('e', evidence), ...picks('v', reasonings) },
    list: [], scores: all('evidence-argument'), reflection: 'Mình sẽ hỏi khảo sát có bao nhiêu người.', helpUsed: '',
  },
  'citation-record': {
    texts: { first: 'Để người khác tìm lại được nguồn.', paraphrase: 'Nhiều bạn trẻ khó ngủ hơn khi cầm điện thoại ngay trước giờ đi ngủ (Nguyễn, 2023).' },
    picks: picks('m', citations),
    list: [findings.journal.ref, findings.book.ref] as Fields[], scores: all('citation-record'), reflection: 'Mình sẽ ghi nguồn ngay khi đọc.', helpUsed: '',
  },
  'knowledge-brief': {
    texts: {
      first: 'Dùng nhiều thì ngủ ít.',
      ...Object.fromEntries(on.flatMap((id) => [[`point:${id}`, findings[id].found], [`data:${id}`, findings[id].data]])),
      same: 'Cả ba nguồn đều nói thời điểm dùng điện thoại quan trọng.', differ: 'Mỗi nguồn hỏi một nhóm người khác nhau.',
      topic: 'Mạng xã hội trước giờ ngủ và giấc ngủ của học sinh', findings: 'Dùng sát giờ ngủ đi cùng với ngủ muộn hơn.',
      support: 'Một khảo sát 412 học sinh và một báo cáo quốc gia cùng cho thấy điều này.', takeaways: 'Nên hỏi về thời điểm dùng, không chỉ số giờ dùng.',
    },
    picks: { ...picks('on', on.map((id) => ({ id }))), ...picks('theme', on.map((id, i) => ({ id, answer: themes[i % themes.length]!.id }))) },
    list: [], scores: all('knowledge-brief'), reflection: 'Khó nhất là tìm chỗ các nguồn khác nhau.', helpUsed: '',
  },
  'research-project': {
    texts: {
      topic: 'Mạng xã hội và giấc ngủ', problem: 'Nhiều bạn trong lớp kể rằng lướt mạng tới khuya và buồn ngủ ở tiết đầu', population: 'Học sinh lớp 10', context: 'Trường mình, trong một tuần học',
      question: 'Thời gian dùng mạng xã hội trước giờ ngủ liên hệ thế nào với chất lượng giấc ngủ của học sinh lớp 10 ở trường mình?',
      same: 'Các nguồn đều thấy dùng điện thoại sát giờ ngủ đi cùng với ngủ ít.', differ: 'Có nguồn hỏi tổng số giờ dùng, có nguồn hỏi thời điểm dùng.', gap: 'Chưa nguồn nào hỏi học sinh ở trường mình.',
      who: '24 học sinh của hai lớp 10, chọn theo số thứ tự', measure: 'Số phút dùng mạng xã hội trong hai giờ trước khi ngủ, và điểm chất lượng giấc ngủ từ 1 đến 10', tool: 'Phiếu hỏi 6 câu trên giấy',
      steps: 'Xin phép thầy cô. Phát phiếu vào giờ sinh hoạt. Thu phiếu sau một tuần.', ethics: 'Không ghi tên, ai không muốn thì không trả lời.',
      xName: sampleNames.x, yName: sampleNames.y, reading: 'Các bạn dùng lâu hơn thường chấm điểm giấc ngủ thấp hơn. Đây chỉ là mối liên hệ trong 24 bạn.',
      'r:title': 'Mạng xã hội trước giờ ngủ và giấc ngủ của học sinh lớp 10',
      'r:introduction': 'Nhiều bạn trong lớp kể rằng lướt mạng tới khuya và buồn ngủ ở tiết đầu.', 'r:literature': 'Các nguồn đều thấy dùng điện thoại sát giờ ngủ đi cùng với ngủ ít.',
      'r:methodology': 'Nhóm phát phiếu hỏi cho 24 học sinh của hai lớp 10.', 'r:results': 'Nhóm dùng dưới 40 phút chấm giấc ngủ trung bình 7,7 điểm. Nhóm dùng trên 80 phút chấm 4,8 điểm.',
      'r:discussion': 'Có thể các bạn ngủ không ngon vì nhiều bài tập, nên cũng dùng điện thoại khuya hơn.', 'r:conclusion': 'Trong 24 bạn, dùng mạng xã hội lâu hơn trước giờ ngủ đi cùng với giấc ngủ kém hơn.',
      'r:references': 'Nguồn thứ nhất (2023).\nNguồn thứ hai (2022).',
      'chart:title': 'Dùng càng lâu trước giờ ngủ, giấc ngủ càng kém', 'chart:note': '24 học sinh lớp 10, tự báo cáo trong một tuần', 'p:by': 'Nhóm 2, lớp 10A3, Trường THPT Mẫu',
      'say:why': 'Vì nhiều bạn buồn ngủ ở tiết đầu.', 'say:who': 'Tụi mình chọn theo số thứ tự để không chỉ hỏi bạn thân.',
    },
    picks: {
      ...picks('seen', report.parts), ...picks('saw', poster.areas), ...picks('can', [{ id: 'time' }, { id: 'people' }]),
      method: 'survey', view: 'scatter', chart: 'scatter', columns: '3', colour: 'green',
    },
    list: [
      ...rows('study', on.slice(0, 2).map((id) => ({ source: `Nguồn ${findings[id].ref.year}`, aim: 'Đo thói quen dùng điện thoại', method: findings[id].data, result: findings[id].found, limit: 'Chỉ hỏi một nơi' }))),
      ...rows('data', sampleData.map(([x, y]) => ({ x: String(x), y: String(y) }))),
      ...rows('finding', [{ text: 'Dùng trên 80 phút trước giờ ngủ: giấc ngủ trung bình chỉ 4,8 điểm.' }, { text: 'Dùng dưới 40 phút: giấc ngủ trung bình 7,7 điểm.' }]),
    ],
    scores: all('research-project'), reflection: 'Lần sau mình sẽ hỏi nhiều bạn hơn.', helpUsed: '',
  },
};

const at = '2026-12-20T09:00:00.000Z';
export const record = (kind: LessonWork, id = `rec-${kind}`) => ({ ...finished[kind], kind, id, createdAt: at, updatedAt: at, madeIn: 'lesson' as const });
