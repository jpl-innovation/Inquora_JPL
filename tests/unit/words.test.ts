import assert from 'node:assert/strict';
import { test } from 'node:test';
import { authorsOf, cites, inText, plain, reference, refGaps, sortRefs } from '../../src/lib/citation.ts';
import { causeWord, copiedRuns, inOtherLanguage, sourceBySource } from '../../src/lib/hints.ts';

const line = (ref: Record<string, string>) => plain(reference(ref));
const article = { type: 'article', authors: 'Nguyễn, Minh An\nTrần, Thu Hà', year: '2024', title: 'Giấc ngủ của học sinh', place: 'Tạp chí Giấc ngủ', volume: '12', issue: '3', pages: '45 - 60', link: '10.1234/abc.5' };

test('APA 7: an article, a book and a web page', () => {
  assert.equal(line(article), 'Nguyễn, M. A., & Trần, T. H. (2024). Giấc ngủ của học sinh. Tạp chí Giấc ngủ, 12(3), 45–60. https://doi.org/10.1234/abc.5');
  assert.deepEqual(reference(article).filter((b) => b.italic).map((b) => b.text), ['Tạp chí Giấc ngủ, 12']);
  assert.equal(line({ type: 'book', authors: 'Smith, J. A.', year: '2022', title: 'Why sleep?', place: 'Penguin' }), 'Smith, J. A. (2022). Why sleep? Penguin.');
  assert.equal(line({ type: 'web', authors: 'Bộ Y tế', year: '2023', title: 'Ngủ đủ giấc', place: 'Bộ Y tế', link: 'https://example.org/a' }), 'Bộ Y tế. (2023). Ngủ đủ giấc. https://example.org/a');
});

test('APA 7: details that are missing', () => {
  assert.equal(line({ ...article, volume: '', issue: '', link: '' }), 'Nguyễn, M. A., & Trần, T. H. (2024). Giấc ngủ của học sinh. Tạp chí Giấc ngủ, 45–60.');
  assert.equal(line({ type: 'web', title: 'Ngủ ngon', link: 'https://example.org' }), 'Ngủ ngon. (n.d.). https://example.org');
  assert.deepEqual(refGaps({ type: 'article', title: 'x' }), ['authors', 'year', 'place']);
  assert.deepEqual(refGaps(article), []);
});

test('APA 7: names', () => {
  const by = (...authors: string[]) => ({ ...article, authors: authors.join('\n') });
  assert.deepEqual(authorsOf(by('  ', 'Đỗ ,  Lan   Chi')), [{ family: 'Đỗ', given: 'Lan Chi' }]);
  assert.match(line(by('Sartre, Jean-Paul')), /^Sartre, J\.-P\. \(2024\)/);
  assert.match(line(by('A, b', 'C, d', 'E, f')), /^A, B\., C, D\., & E, F\. \(2024\)/);
  assert.match(line(by(...Array.from({ length: 22 }, (_, i) => `N${i + 1}, X`))), /N19, X\., \. \. \. N22, X\. \(2024\)/);
  assert.deepEqual(inText(by('Smith, J')), { parenthetical: '(Smith, 2024)', narrative: 'Smith (2024)' });
  assert.deepEqual(inText(article), { parenthetical: '(Nguyễn & Trần, 2024)', narrative: 'Nguyễn và Trần (2024)' });
  assert.equal(inText(by('A, b', 'C, d', 'E, f')).parenthetical, '(A và cộng sự, 2024)');
  assert.deepEqual(sortRefs([by('Vũ, A'), by('Đỗ, A'), by('An, A')]).map((r) => authorsOf(r)[0]!.family), ['An', 'Đỗ', 'Vũ']);
});

test('a source counts as named in either form, but only with its year', () => {
  for (const text of ['Ngủ đủ thì học tốt hơn (Nguyễn & Trần, 2024).', 'Nguyễn và Trần (2024) cho biết…']) assert.ok(cites(text, article), text);
  assert.ok(!cites('Nguyễn và Trần cho biết…', article));
  assert.ok(!cites('Một nghiên cứu năm 2024 cho biết…', article));
});

test('copied words are found whatever the case and the commas, and own words are not', () => {
  const original = 'Khi ngủ đủ giấc, học sinh tập trung tốt hơn trong lớp và ghi nhớ bài lâu hơn.';
  assert.deepEqual(copiedRuns(original, 'Theo mình khi ngủ đủ giấc học sinh TẬP TRUNG tốt hơn.'), ['khi ngủ đủ giấc học sinh tập trung tốt hơn']);
  assert.deepEqual(copiedRuns(original, 'Ngủ đủ làm các bạn dễ chú ý nghe giảng và nhớ lâu.'), []);
  assert.deepEqual(copiedRuns(original, ''), []);
});

test('hints: a word that claims a cause, and a list of summaries', () => {
  assert.equal(causeWord('Ngủ nhiều khiến điểm cao hơn'), 'khiến');
  assert.equal(causeWord('Ngủ lâu hơn đi cùng với điểm cao hơn'), null);
  // saying that a cause is not shown is what we teach, so it is never pointed at
  for (const careful of ['It does not tell us whether social media is the cause', 'This doesn’t mean that one causes the other.', 'Nghiên cứu chưa cho biết mạng xã hội có gây ra ngủ muộn không', 'Điều này không có nghĩa là nó khiến các em ngủ muộn', 'Nó không gây ra điều đó']) assert.equal(causeWord(careful), null, careful);
  assert.equal(causeWord('Không phải ai cũng ngủ muộn, nhưng mạng xã hội gây ra ngủ muộn'), 'gây ra');
  assert.equal(causeWord('We do not know why, but it causes stress'), 'causes');
  assert.equal(causeWord('Không ngủ đủ khiến các em mệt'), 'khiến');
  assert.ok(sourceBySource('Nguồn A nói mạng làm ngủ kém. Nguồn B nói thông báo gây thức. Nguồn C nói tùy người.', []));
  assert.ok(sourceBySource('Lê (2009) nói một điều. Phạm (2025) nói điều khác.', ['Lê', 'Phạm']));
  assert.ok(!sourceBySource('Cả ba nguồn đều thấy mạng xã hội đi cùng giấc ngủ kém. Tuy vậy, mức độ khác nhau.', ['Lê']));
});

test('hints notice words in the other language', () => {
  const vi = 'Em nào dùng mạng xã hội nhiều hơn thì đi ngủ muộn hơn.';
  const en = 'Teenagers who used it more went to bed later one year after.';
  assert.ok(inOtherLanguage(vi, 'en') && inOtherLanguage(en, 'vi'));
  assert.ok(!inOtherLanguage(vi, 'vi') && !inOtherLanguage(en, 'en'));
  assert.ok(!inOtherLanguage('According to Lê and Phạm (2024), many of the students asked used it late.', 'en')); // names do not count
  assert.equal(inOtherLanguage('Ngủ muộn', 'en'), false); // too short to tell
});
