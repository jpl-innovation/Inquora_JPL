// What the site tells people about their data, the rules and who owns what. Every sentence must stay true:
// tests/e2e/legal.spec.ts checks that no page sends anything to another site or sets a cookie.
// Change `updated` with the words. Checked by ChatGPT and Gemini on 27 December 2026, not by a lawyer.

/** A sentence, or a sentence with one link in it: before, the link's words, its address, after. */
export type Line = string | [before: string, label: string, href: string, after: string];
export type LegalId = 'privacy' | 'terms' | 'credits';
export type LegalPage = { title: string; lead: string; parts: { title: string; lines: Line[] }[] };

export const contact = 'https://github.com/jpl-innovation/Inquora_JPL/issues/new';
export const github = 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement';

export const updated = 'Cập nhật ngày 27 tháng 12 năm 2026';
export const others = 'Đọc thêm';

export const legal: Record<LegalId, LegalPage> = {
  privacy: {
    title: 'Quyền riêng tư',
    lead: 'Bài của bạn nằm trong trình duyệt của bạn. INQUORA không tự gửi bài cho nhóm hay cho ai khác.',
    parts: [
      {
        title: 'Ai làm trang này',
        lines: ['INQUORA là dự án học tập miễn phí của JPL Innovation, một nhóm học sinh ở Việt Nam.', ['Bạn có thể hỏi hoặc báo lỗi công khai trên ', 'GitHub Issues', contact, '. Ai cũng đọc được và thấy tên tài khoản của bạn, nên đừng đăng thông tin cá nhân hay đường dẫn tới bài của bạn.']],
      },
      {
        title: 'Trình duyệt lưu những gì',
        lines: [
          'Bài làm, bản nháp, tiến độ và góp ý của bạn, để lần sau bạn học tiếp.',
          'Biệt danh và nhân vật bạn chọn. Bạn có thể bỏ trống. Đừng ghi họ tên đầy đủ, trường hay số điện thoại.',
          'Ngôn ngữ, chế độ sáng hay tối, và lựa chọn lưu bài hay không.',
        ],
      },
      {
        title: 'Lưu bao lâu, ai xem được',
        lines: [
          'Nếu bạn chọn lưu, bài ở lại cho đến khi bạn xóa hoặc trình duyệt tự xóa.',
          'Nếu bạn chọn không lưu, bài sẽ mất khi bạn đóng tab, kể cả bài đã lưu trước đó. Hãy tải bài cần giữ về trước khi đổi.',
          'Ai dùng chung trình duyệt này đều mở được bài của bạn. Khi dùng máy chung, hãy chọn không lưu, hoặc xóa hết khi học xong.',
        ],
      },
      {
        title: 'Khi nào có thông tin rời khỏi máy',
        lines: [
          ['Khi bạn mở trang: trang được lưu trữ trên GitHub, một công ty ở Mỹ. GitHub có thể ghi lại địa chỉ IP và vài thông tin truy cập khác, theo ', 'chính sách của GitHub', github, '.'],
          'Khi bạn gửi đường dẫn để xin góp ý: đường dẫn chứa một bản sao bài của bạn. Ai có đường dẫn đều đọc và gửi tiếp được, kể cả sau khi bạn xóa bài trên máy.',
          'Khi bạn dán bài hoặc câu lệnh vào một công cụ AI: công ty làm công cụ đó nhận được những gì bạn dán, theo quy định riêng của họ.',
          'Khi bạn tải file về hoặc in ra: từ lúc đó, bạn là người giữ bản ấy.',
        ],
      },
      { title: 'INQUORA không làm gì', lines: ['Không dùng cookie, không quảng cáo, không theo dõi, không đếm người xem.', 'Không yêu cầu tài khoản và không bán dữ liệu của ai.'] },
      {
        title: 'Xem, tải về và xóa',
        lines: [
          'Bạn xem và sửa bài đã lưu trong My Research.',
          ['Bạn tải mọi bài về, đổi ý về việc lưu hoặc xóa hết trong ', 'Cài đặt', '/settings/', '. Nhóm không có bản sao nên không thể tìm lại hay xóa giúp bạn.'],
          'Luật Bảo vệ dữ liệu cá nhân của Việt Nam (số 91/2025/QH15) cho bạn các quyền với dữ liệu của mình. Với những gì GitHub ghi lại, bạn cần hỏi GitHub.',
          'Nếu bạn chưa đủ 16 tuổi, hãy đọc trang này cùng cha mẹ hoặc người giám hộ, và hỏi họ trước khi gửi bài cho người khác.',
        ],
      },
      { title: 'Nếu sau này có thay đổi', lines: ['Nếu INQUORA có thêm tài khoản hoặc lưu bài trên mạng, trang này sẽ được sửa trước. Bài đang có trong máy bạn chỉ được gửi đi khi bạn đồng ý.'] },
    ],
  },
  terms: {
    title: 'Điều khoản sử dụng',
    lead: 'Vài quy tắc ngắn để ai cũng học thoải mái và an toàn.',
    parts: [
      { title: 'INQUORA dành cho ai', lines: ['INQUORA miễn phí, dành cho học sinh THPT và bất cứ ai muốn tập nghiên cứu.', 'Nếu bạn chưa đủ 16 tuổi, hãy xin phép cha mẹ hoặc người giám hộ trước khi dùng trang và lưu bài.'] },
      { title: 'Bài của bạn là của bạn', lines: ['Bạn giữ các quyền của mình với bài bạn viết. Bài được xử lý ngay trong trình duyệt để bạn xem, sửa, lưu hoặc tạo đường dẫn.', 'Hãy tải bài về nếu bạn cần giữ lâu. Khi trình duyệt xóa dữ liệu, nhóm không lấy lại được.'] },
      {
        title: 'Khi viết và gửi bài',
        lines: [
          'Đừng đưa thông tin riêng tư của bạn hay của người khác vào bài.',
          'Trước khi khảo sát hay phỏng vấn, hãy nói rõ bạn sẽ dùng câu trả lời thế nào và hỏi người tham gia có đồng ý không. Khi chia sẻ kết quả, hãy bỏ tên và những chi tiết khiến người khác nhận ra họ.',
          'Khi dùng bài viết, hình ảnh hay số liệu của người khác, hãy ghi nguồn. Có khi bạn còn phải xin phép người giữ bản quyền.',
          'Góp ý về bài, không xúc phạm người viết, và không gửi nội dung trái pháp luật. Nhóm không xem hay xóa được những gì nằm trong đường dẫn, nên người gửi chịu trách nhiệm về nội dung đó.',
          'Đừng phá trang hoặc dùng trang để làm hại người khác.',
        ],
      },
      {
        title: 'INQUORA giúp bạn tập, không thay thầy cô',
        lines: [
          'INQUORA miễn phí và vẫn có thể có lỗi. Hãy đối chiếu với nguồn gốc và làm theo yêu cầu của thầy cô.',
          'INQUORA không hứa điểm số, giải thưởng hay kết quả nào. Trong phạm vi pháp luật cho phép, nhóm không chịu trách nhiệm khi bài bị mất hoặc khi có thiệt hại do dùng trang.',
          'Bài báo về giấc ngủ ở đây dùng để tập nghiên cứu, không phải lời khuyên y tế.',
          'Những nguồn, số liệu và nhân vật được ghi là tưởng tượng chỉ dùng để luyện tập. Đừng trích dẫn chúng trong bài thật.',
        ],
      },
      { title: 'Công cụ AI và trang khác', lines: ['INQUORA không gửi gì cho AI. Nếu bạn dán câu lệnh vào một công cụ AI, hãy xem quy định về độ tuổi của công cụ đó và quy định của trường bạn, rồi tự kiểm tra câu trả lời.', 'Một số đường dẫn mở trang khác. Những trang đó có quy định riêng.'] },
      {
        title: 'Thay đổi và luật áp dụng',
        lines: [
          'Trang có thể được sửa, tạm dừng hoặc ngừng hẳn. Ngày ở đầu trang cho biết lần sửa gần nhất.',
          'Các quy tắc này theo pháp luật Việt Nam và không lấy đi quyền nào mà luật đã cho bạn.',
          ['Bạn có thể báo lỗi công khai trên ', 'GitHub Issues', contact, '. Đừng đăng thông tin cá nhân hay đường dẫn tới bài của bạn.'],
        ],
      },
    ],
  },
  credits: {
    title: 'Bản quyền và nguồn',
    lead: 'INQUORA dạy ghi nguồn, nên trang này ghi rõ thứ nào của ai.',
    parts: [
      { title: 'Của JPL Innovation', lines: ['© 2026 JPL Innovation: những bài học, bài tập, hình vẽ và thiết kế do nhóm tạo ra.', 'Bạn được dùng, in và chiếu những phần đó để học và dạy, không phải trả phí, miễn là ghi tên INQUORA. Muốn bán, dùng để kinh doanh hoặc đăng lại ở nơi khác, bạn cần xin phép nhóm.',
        'Phần có giấy phép riêng ở bên dưới thì theo giấy phép đó.'] },
      {
        title: 'Bài báo được dùng trong các nhiệm vụ',
        lines: [
          ['van den Eijnden, R. J. J. M., Geurts, S. M., ter Bogt, T. F. M., van der Rijst, V. G., & Koning, I. M. (2021). Social Media Use and Adolescents’ Sleep: A Longitudinal Study on the Protective Role of Parental Rules Regarding Internet Use before Sleep. International Journal of Environmental Research and Public Health, 18(3), 1346. ', 'Đọc bài gốc', 'https://doi.org/10.3390/ijerph18031346', ''],
          ['© 2021 các tác giả, MDPI xuất bản, theo giấy phép ', 'CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/', '.'],
          'INQUORA đã rút gọn, dịch, viết lại và vẽ lại bảng, biểu đồ từ số liệu của bài. Nếu có sai khác, hãy tin bài gốc.',
        ],
      },
      {
        title: 'Năm nghiên cứu được kể lại ngắn gọn',
        lines: [
          ['Cain và Gradisar (2010), ', 'Sleep Medicine 11, 735-742', 'https://doi.org/10.1016/j.sleep.2010.02.006', ''],
          ['Woods và Scott (2016), ', 'Journal of Adolescence 51, 41-49', 'https://doi.org/10.1016/j.adolescence.2016.05.008', ''],
          ['van der Schuur và cộng sự (2019), ', 'Health Communication 34, 552-559', 'https://doi.org/10.1080/10410236.2017.1422101', ''],
          ['Pieters và cộng sự (2014), ', 'Behavioral Sleep Medicine 12, 427-443', 'https://doi.org/10.1080/15402002.2012.694381', ''],
          ['Scott và Woods (2019), ', 'Current Sleep Medicine Reports 5, 141-149', 'https://doi.org/10.1007/s40675-019-00148-9', ''],
          'INQUORA tóm tắt ngắn ý chính của các bài này bằng lời của mình. Riêng bài cuối, nhóm chỉ biết qua bài báo năm 2021 ở trên.',
        ],
      },
      {
        title: 'Phương pháp và công cụ',
        lines: [
          ['CRAAP Test do Sarah Blakeslee, Meriam Library, California State University, Chico tạo ra. INQUORA dựa vào ', 'tài liệu gốc', 'https://library.csuchico.edu/sites/default/files/craap-test.pdf', ' để viết lại năm câu hỏi.'],
          ['Tài liệu gốc đó cũng dùng giấy phép ', 'CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/', '.'],
          'APA Style là của American Psychological Association. INQUORA giải thích cách ghi nguồn bằng lời và ví dụ của mình.',
          ['Phông chữ Bricolage Grotesque và Be Vietnam Pro dùng giấy phép SIL Open Font License. Trang dùng React, Next.js và vài thư viện mã nguồn mở khác, theo giấy phép MIT và Apache 2.0. Đọc ', 'toàn văn các giấy phép', '/licences.txt', '.'],
        ],
      },
      { title: 'INQUORA là dự án độc lập', lines: ['Các tác giả, trường, nhà xuất bản và công ty có tên ở đây không tài trợ, không kiểm duyệt và không liên kết với INQUORA.', 'Những nguồn được ghi là tưởng tượng do nhóm tự viết. Nếu trùng tên với ai thì chỉ là ngẫu nhiên.'] },
      {
        title: 'Thấy nội dung của bạn ở đây?',
        lines: [
          ['Hãy cho nhóm biết trên ', 'GitHub Issues', contact, ' trang nào, phần nào cần xem lại, kèm đường dẫn tới bản gốc nếu có. Trang đó công khai, nên đừng đăng giấy tờ cá nhân.'],
          'Nhóm sẽ xem lại. Nếu phản ánh đúng, nhóm sẽ ghi nguồn, sửa hoặc gỡ phần đó.',
        ],
      },
    ],
  },
};
