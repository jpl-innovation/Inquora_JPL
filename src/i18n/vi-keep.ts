/** Whether INQUORA may keep work in this browser (lib/keep.ts), and the end of every page. Part of `t` in vi.ts. */
export const keep = {
  ask: 'INQUORA lưu bài của bạn trong trình duyệt này nhé?',
  text: 'Không quảng cáo, không theo dõi. Nếu không lưu, bài sẽ mất khi bạn đóng tab.',
  more: 'Lưu những gì',
  yes: 'Lưu bài của mình',
  no: 'Không lưu',
  sure: (n: number) => `Bạn có ${n} bài đã lưu. Nếu chọn không lưu, tất cả sẽ mất khi bạn đóng tab này. Nếu còn cần, hãy bấm Hủy và tải bài về trước.`,
  tabOnly: 'Bài của bạn sẽ mất khi bạn đóng tab này.',
  change: 'Lưu trong trình duyệt',
  title: 'Cookie và dữ liệu',
  list: [
    'INQUORA không dùng cookie. Trang này chỉ dùng bộ nhớ của trình duyệt để lưu bài làm, tiến độ, biệt danh, ngôn ngữ và giao diện bạn chọn.',
    'Dữ liệu này chỉ nằm trong trình duyệt trên thiết bị này. INQUORA không tự gửi đi đâu. Bài chỉ rời khỏi máy khi bạn tự gửi đường dẫn, tải về hoặc dán vào nơi khác.',
    'Không có quảng cáo và không có công cụ theo dõi.',
    'Trang web này được lưu trữ trên GitHub. Khi bạn mở trang, GitHub có thể ghi lại địa chỉ IP của bạn.',
  ],
  legend: 'INQUORA có được lưu bài của bạn không?',
  choices: { yes: 'Lưu trong trình duyệt này', no: 'Không lưu. Bài sẽ mất khi bạn đóng tab' },
};
export const footer = {
  pages: 'Các phần của INQUORA',
  lessons: 'Năm bài học',
  made: '© 2026 JPL Innovation. INQUORA miễn phí cho mọi học sinh.',
  keep: 'Cookie và dữ liệu',
  rules: 'Quyền riêng tư và bản quyền',
};
