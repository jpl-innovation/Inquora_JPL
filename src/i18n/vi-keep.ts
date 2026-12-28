/** Whether INQUORA may keep work in this browser (lib/keep.ts), and the end of every page. Part of `t` in vi.ts. */
export const keep = {
  ask: 'INQUORA lưu bài của bạn trong trình duyệt này nhé?',
  text: 'Không quảng cáo, không theo dõi. Nếu không lưu, bài sẽ mất khi bạn đóng tab.',
  more: 'Lưu những gì',
  yes: 'Lưu bài của mình',
  no: 'Không lưu',
  sure: (saved: number, begun: number) => `Bạn có ${[saved && `${saved} bài đã lưu`, begun && `${begun} bài đang làm`].filter(Boolean).join(' và ')}. Nếu chọn không lưu, tất cả sẽ mất khi bạn đóng tab này. Nếu còn cần, hãy bấm Hủy và tải bài về trước.`,
  tabOnly: 'Bài của bạn sẽ mất khi bạn đóng tab này.',
  change: 'Lưu trong trình duyệt',
  title: 'Cookie và dữ liệu',
  list: [
    'INQUORA không dùng cookie. Trang này chỉ dùng bộ nhớ của trình duyệt để lưu bài làm, tiến độ, biệt danh, ba câu trả lời khi bạn mới vào, ngôn ngữ và giao diện bạn chọn.',
    'Dữ liệu này nằm trong trình duyệt trên thiết bị này. INQUORA không tự gửi đi đâu. Nó chỉ rời khỏi trình duyệt khi bạn chọn gửi, đăng nhập, tải về hoặc dán vào nơi khác.',
    'Không quảng cáo, không theo dõi, không đếm người xem.',
    'Trang web này chạy trên GitHub Pages. Khi bạn mở trang, GitHub ghi lại địa chỉ IP của bạn vì lý do bảo mật.',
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
