import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sampleData } from '../../src/content/stage-two/sample.ts';
import { correlation, groups, median, pattern, ticks, toNumber, toPoints, toRows } from '../../src/lib/data.ts';
import { blocks, candidates, columnNames, donePath, firstVersion, layoutOf, move, posterText, rowsOf, sections, setRows } from '../../src/lib/project.ts';
import { reportRemarks } from '../../src/lib/report-check.ts';
import { inLink, pack, readBack, readWork, toShare, unpack } from '../../src/lib/share.ts';
import { emptyWork } from '../../src/lib/storage.ts';
import type { WorkDraft, LessonWork } from '../../src/lib/types.ts';
import { isWorkSaved, mainRows, rubricOf, workGaps, workTitle } from '../../src/lib/worksheet.ts';
import { finished, record } from '../samples.ts';

const project = finished['research-project'];
const with_ = (draft: WorkDraft, more: Partial<Record<'texts' | 'picks', Record<string, string>>>): WorkDraft => ({ ...draft, texts: { ...draft.texts, ...more.texts }, picks: { ...draft.picks, ...more.picks } });

test('numbers are read the Vietnamese and the English way', () => {
  assert.deepEqual(['6,5', '6.5', ' -2 ', '0'].map(toNumber), [6.5, 6.5, -2, 0]);
  assert.deepEqual(['', '6h', '1.000.000', '6,5,1', 'NaN', '1e5', undefined].map((x) => toNumber(x)), Array(7).fill(null));
});

test('pasted cells become rows', () => {
  assert.deepEqual(toRows('30\t7\r\n45\t6,5\r\n\r\n'), [{ x: '30', y: '7' }, { x: '45', y: '6,5' }]);
  assert.deepEqual(toRows('Nam;7\nNữ  8'), [{ x: 'Nam', y: '7' }, { x: 'Nữ', y: '8' }]);
  assert.deepEqual(toRows('one column'), [{ x: 'one column', y: '' }]);
});

test('the statistics are right', () => {
  assert.equal(median([9, 1, 5]), 5);
  assert.equal(median([4, 1, 3, 2]), 2.5);
  assert.equal(correlation([[1, 2], [2, 4], [3, 6]]), 1);
  assert.equal(Number(correlation([[1, 3], [2, 1], [3, 2]])!.toFixed(4)), -0.5);
  assert.equal(correlation([[1, 5], [2, 5], [3, 5]]), null);
  assert.equal(correlation([[1, 5], [2, 6]]), null);
  assert.deepEqual([0.1, 0.4, -0.4, 0.9, -0.9].map(pattern), ['none', 'up', 'down', 'strong-up', 'strong-down']);
});

test('groups keep names, and cut many numbers into three', () => {
  assert.deepEqual(groups([{ x: 'Nam', y: '6' }, { x: 'Nữ', y: '8' }, { x: 'Nam', y: '7' }, { x: 'Nam', y: '?' }, { x: '', y: '1' }]), [{ name: 'Nam', value: 6.5, n: 2 }, { name: 'Nữ', value: 8, n: 1 }]);
  const cut = groups(sampleData.map(([x, y]) => ({ x: String(x), y: String(y) })));
  assert.equal(cut.length, 3);
  assert.equal(cut.reduce((n, bar) => n + bar.n, 0), sampleData.length);
  assert.deepEqual(groups([]), []);
});

test('an axis covers its values with round marks', () => {
  for (const [low, high] of [[0, 10], [5.6, 8.6], [-3, 3], [7, 7], [0, 0.04], [120, 98_000]] as const) {
    const marks = ticks(low, high);
    assert.ok(marks[0]! <= low && marks.at(-1)! >= high && marks.length >= 3 && marks.length <= 8, `${low} to ${high}: ${marks.join()}`);
  }
});

test('the made-up report says what its made-up numbers say', () => {
  const r = correlation(sampleData.map(([x, y]) => [x, y]))!;
  assert.equal(pattern(r), 'strong-down');
  assert.deepEqual(groups(sampleData.map(([x, y]) => ({ x: String(x), y: String(y) }))).map((bar) => Number(bar.value.toFixed(1))), [7.7, 6.3, 4.8]); // the averages in its Results
});

test('a poster layout is put right, whatever was kept', () => {
  const all = (layout: string[][]) => layout.flat().sort();
  for (const layout of ['', 'chart|chart,oops|', 'question', '|||||findings', 'method,question|chart|findings']) {
    for (const columns of ['2', '3']) {
      const got = layoutOf(with_(emptyWork(), { picks: { layout, columns } }));
      assert.equal(got.length, Number(columns));
      assert.deepEqual(all(got), [...blocks].sort(), `${layout} in ${columns}`);
    }
  }
  const start = layoutOf(emptyWork());
  assert.equal(move(start, 'question', 1, 0), 'method|question,chart,findings|conclusion,references');
  assert.equal(move(start, 'question', 0, 1), 'method,question|chart,findings|conclusion,references');
  assert.equal(move(start, 'chart', 9, 99), 'question,method|findings|conclusion,references,chart');
});

test('a report section starts from the earlier steps, and only from them', () => {
  assert.equal(firstVersion(emptyWork(), 'introduction') + firstVersion(emptyWork(), 'results') + firstVersion(emptyWork(), 'methodology'), '');
  assert.match(firstVersion(project, 'introduction'), /tiết đầu\.\n\nNghiên cứu này trả lời câu hỏi: Thời gian/);
  for (const part of ['Khảo sát bằng bảng hỏi', '24 học sinh', 'Số phút dùng', 'Phiếu hỏi 6 câu', 'Xin phép thầy cô', 'Không ghi tên']) assert.ok(firstVersion(project, 'methodology').includes(part), part);
  assert.match(firstVersion(project, 'results'), /7,7; .*6,3; .*4,8\./);
  assert.equal(firstVersion(project, 'references').split('\n').length, 2);
});

test('the report has the eleven sections of the team, and one finished before them stays finished', () => {
  assert.equal(sections.length, 11);
  assert.match(firstVersion(project, 'objectives'), /^Câu hỏi nghiên cứu: Thời gian.*\?$/);
  assert.ok(firstVersion(project, 'abstract').includes('24 học sinh'));
  assert.equal(firstVersion(emptyWork(), 'abstract') + firstVersion(emptyWork(), 'objectives'), '');
  assert.ok(!project.texts['r:abstract']);
});

test('own data is never called by the names of the example', () => {
  const own = with_({ ...emptyWork(), ...setRows(emptyWork(), 'data', [{ x: 'Nam', y: '6' }, { x: 'Nữ', y: '8' }]) }, {});
  assert.deepEqual(columnNames(own), { x: 'Cột thứ nhất', y: 'Cột thứ hai' });
  assert.match(columnNames(with_(own, { picks: { sample: 'yes' } })).x, /mạng xã hội/);
  assert.match(firstVersion(with_(own, { texts: { xName: 'GPA', yName: 'Điểm Toán' } }), 'results'), /^Điểm Toán, trung bình theo GPA: /);
  assert.match(firstVersion(with_(own, { texts: { xName: 'Lớp 10A1', yName: 'Giờ ngủ' } }), 'results'), /theo lớp 10A1: /);
});

test('a chart of the kind that fits the data needs only its title', () => {
  const progress = { step: 'chart', read: [], seconds: 0, savedId: null, completedAt: null } as const;
  const data = { ...emptyWork(), ...setRows(emptyWork(), 'data', [{ x: 'Nam', y: '6' }]) };
  const done = (draft: WorkDraft) => donePath('research-poster', { ...progress, read: [] }, draft, false).includes('chart');
  assert.deepEqual([done(data), done(with_(data, { texts: { 'chart:title': 'a' } })), done(with_(emptyWork(), { texts: { 'chart:title': 'a' } }))], [false, true, false]);
});

test('the checks of a report point at real things', () => {
  const said = (texts: Record<string, string>) => reportRemarks(with_(emptyWork(), { texts })).filter((r) => r.kind !== 'empty').map((r) => r.section + ' ' + r.kind);
  assert.equal(reportRemarks(emptyWork()).length, 11);
  assert.deepEqual(said({ 'r:results': 'Điện thoại khiến các bạn ngủ muộn' }), ['results noNumber', 'results cause']);
  assert.deepEqual(said({ 'r:literature': 'Các nghiên cứu đều thấy vậy (Nguyễn, 2021).' }), ['references noList']);
  assert.deepEqual(said({ 'r:literature': '2.021 học sinh đã trả lời' }), ['literature noCitation']);
  assert.deepEqual(said({ 'r:introduction': 'Theo Nguyễn (2021), nhiều bạn ngủ muộn.' }), ['references noList']);
  assert.deepEqual(said({ 'r:methodology': 'Phát phiếu vào tháng 3 năm 2026.' }), []);
  assert.deepEqual(said({ 'r:conclusion': 'Nghiên cứu này chưa chứng minh được điều gì là nguyên nhân.' }), []);
  assert.deepEqual(said({ 'r:conclusion': 'This does not prove it.' }), []);
  assert.deepEqual(said({ 'r:conclusion': 'Kết quả chứng minh điều đó.', 'r:objectives': 'Mô tả giấc ngủ', 'r:discussion': 'Kết quả thú vị' }), ['objectives noQuestion', 'discussion noStudies', 'conclusion strong']);
  assert.deepEqual(said({ 'r:discussion': 'Giống các nghiên cứu trước, nhóm dùng nhiều ngủ muộn hơn.', 'r:limitations': 'Ít người' }), ['limitations short']);
});

test('the poster takes its words from the report until the student writes shorter ones', () => {
  assert.equal(posterText(project, 'title'), project.texts['r:title']);
  assert.equal(posterText(with_(project, { texts: { 'p:title': ' Ngắn ' } }), 'title'), 'Ngắn');
  assert.ok(candidates(project).includes('Nhóm dùng trên 80 phút chấm 4,8 điểm.'));
  assert.equal(new Set(candidates(project)).size, candidates(project).length);
});

test('a row that starts with an empty line is not lost on the way to a friend', () => {
  assert.equal(readWork({ id: 'a', kind: 'knowledge-brief', title: 'b', rows: [{ label: 'c', text: '\n Bài của mình' }, { label: 'd', text: ' \n ' }] })?.rows.length, 1);
});

test('rows of one kind do not touch the others', () => {
  const after = { ...project, ...setRows(project, 'finding', [{ text: 'Một' }]) };
  assert.equal(rowsOf(after, 'finding').length, 1);
  assert.deepEqual(rowsOf(after, 'data'), rowsOf(project, 'data'));
  assert.equal(toPoints(rowsOf(after, 'data')).length, sampleData.length);
});

test('a pathway step counts only when it holds work', () => {
  const none = { step: 'ask' as const, read: [], completedAt: null, savedId: null };
  const progress = { ...none, seconds: 0 } as unknown as Parameters<typeof donePath>[1];
  assert.deepEqual(donePath('research-report', progress, emptyWork(), false), []);
  assert.deepEqual(donePath('research-report', progress, project, true), ['read-report', 'ask', 'literature', 'method', 'data', 'write', 'finish']);
  assert.ok(!donePath('research-poster', progress, project, false).includes('present'), 'two answers are not three');
});

test('each kind of work knows what is missing', () => {
  for (const kind of Object.keys(finished) as LessonWork[]) {
    const madeIn = kind === 'research-project' ? 'exercise' : 'lesson';
    assert.deepEqual(workGaps(kind)(finished[kind], madeIn), [], kind);
    assert.ok(workGaps(kind)(emptyWork(), madeIn).length > 0, kind);
    assert.ok(workTitle(kind, finished[kind]) && !workTitle(kind, emptyWork()), kind);
    assert.ok(Object.keys(rubricOf(kind)).every((c) => finished[kind].scores[c]), kind);
    assert.ok(mainRows(kind, finished[kind]).length > 3 && mainRows(kind, emptyWork()).length === 0, kind);
  }
  assert.deepEqual(workGaps('knowledge-brief')(emptyWork(), 'exercise'), ['sources']);
});

test('work that is still being typed, or put back to empty, does not count as a change', () => {
  const a = finished['citation-record'];
  assert.ok(isWorkSaved(with_(a, { texts: { 'ref:title': 'half a sour', extra: '' } }), a));
  assert.ok(!isWorkSaved(with_(a, { texts: { paraphrase: 'other' } }), a));
});

test('work goes through a link and comes back whole', async () => {
  for (const kind of Object.keys(finished) as LessonWork[]) {
    const work = toShare(record(kind));
    const code = await pack(work);
    assert.match(code, /^[\w-]+$/);
    assert.deepEqual(readWork(await unpack(code)), work);
    assert.deepEqual(inLink(`Đọc giúp mình nhé: https://example.org/community/#r=${code} cảm ơn!`), { what: 'r', code });
    assert.ok(code.length < 8000, `${kind} makes a link of ${code.length} characters`);
  }
});

test('broken, cut, foreign or huge links are refused', async () => {
  const code = await pack(toShare(record('knowledge-brief')));
  for (const bad of ['', 'xxxxxxxxxxxx', code.slice(0, -20), `A${code}`, '%%%']) assert.equal(await unpack(bad), null, bad.slice(0, 12));
  assert.equal(await unpack(await pack('a'.repeat(5_000_000))), null); // a small link can hold a lot
  for (const bad of [null, 5, [], {}, { rows: [] }, { id: 'a', title: 'b', kind: 'virus', rows: [] }, { id: 'a', title: 'b', kind: 'toString', rows: [] }]) assert.equal(readWork(bad), null);
  const loose = readWork({ id: 'a', title: 'T'.repeat(9999), kind: 'knowledge-brief', rows: [null, 3, { label: 4, text: 'ok' }, { label: 'x', text: ' ' }, ...Array(500).fill({ label: 'l', text: 't'.repeat(50_000) })] })!;
  assert.equal(loose.title.length, 600);
  assert.ok(loose.rows.length <= 80 && loose.rows[0]!.label === '' && loose.rows.every((row) => row.text.length <= 20_000));
});

test('feedback is checked before it is shown', () => {
  const feedback = { from: 'Minh', at: '2026-12-21T09:00:00.000Z', scores: { claim: 3, hack: 99 }, good: 'g', ask: 'a' };
  assert.equal(readBack({ id: 'x', title: 't', feedback })!.feedback.scores.claim, 3);
  assert.equal((readBack({ id: 'x', title: 't', feedback })!.feedback.scores as Record<string, number>).hack, undefined);
  for (const bad of [null, {}, { id: 'x', title: 't' }, { id: '', title: 't', feedback }, { id: 'x', title: 't', feedback: 'hi' }]) assert.equal(readBack(bad), null);
});
