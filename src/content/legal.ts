// What the site tells people about their data, the rules and who owns what. Every sentence must stay true:
// tests/e2e/legal.spec.ts checks that no page sends anything by itself or sets a cookie, and that a report holds only what
// this page names. What may arrive at all is in firebase/firestore.rules. Change this page before the site stores or sends more.
// Change `updated` with the words, and NOTICE in lib/account-state.ts with it. Checked by ChatGPT and Gemini on 28 December 2026, not by a lawyer.

/** A sentence, or a sentence with one link in it: before, the link's words, its address, after. */
export type Line = string | [before: string, label: string, href: string, after: string];
export type LegalId = 'privacy' | 'terms' | 'credits';
export type LegalPage = { title: string; lead: string; parts: { title: string; lines: Line[] }[] };

/** INQUORA's own address. It is public; the addresses of the people behind it are not. */
export const contact = 'inquora.learning@gmail.com';
export const mail = `mailto:${contact}`;
export const github = 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement';
export const google = 'https://firebase.google.com/support/privacy';

export const updated = 'Cập nhật ngày 30 tháng 12 năm 2026';
export const others = 'Đọc thêm';

export const legal: Record<LegalId, LegalPage> = {
  privacy: {
    title: 'Quyền riêng tư',
    lead: 'Bài của bạn nằm trong trình duyệt của bạn. INQUORA chỉ nhận được thông tin khi bạn chọn gửi hoặc đăng nhập.',
    parts: [
      {
        title: 'Ai làm trang này',
        lines: ['INQUORA là dự án học tập miễn phí của JPL Innovation, một nhóm học sinh ở Việt Nam. Nhóm chịu trách nhiệm về những thông tin bạn gửi qua trang này.', ['Bạn muốn hỏi điều gì, hoặc muốn xem hay xóa thông tin của mình? Hãy viết tới ', contact, mail, '.']],
      },
      {
        title: 'Trình duyệt lưu những gì',
        lines: [
          'Bài làm, bản nháp, tiến độ, câu đã tô màu và góp ý của bạn, để lần sau bạn học tiếp.',
          'Biệt danh và nhân vật bạn chọn. Bạn có thể bỏ trống. Đừng ghi họ tên đầy đủ, trường hay số điện thoại.',
          'Ba câu trả lời khi bạn mới vào trang, ngôn ngữ, chế độ sáng hay tối, có hiện bìa vở hay không, và lựa chọn lưu bài hay không.',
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
          ['Khi bạn mở trang: trang chạy trên GitHub Pages, một dịch vụ của công ty GitHub ở Mỹ. GitHub ghi lại địa chỉ IP của bạn vì lý do bảo mật, theo ', 'chính sách của GitHub', github, '.'],
          'Khi bạn gửi đường dẫn để xin góp ý: đường dẫn chứa một bản sao bài của bạn. Ai có đường dẫn đều đọc và gửi tiếp được, kể cả sau khi bạn xóa bài trên máy.',
          'Khi bạn dán bài hoặc câu lệnh vào một công cụ AI: công ty làm công cụ đó nhận được những gì bạn dán, theo quy định riêng của họ.',
          'Khi bạn tải file về hoặc in ra: từ lúc đó, bạn là người giữ bản ấy.',
          'Khi bạn gửi báo cáo, gửi ba câu trả lời, đăng nhập hoặc dùng Community: bốn phần dưới đây nói rõ INQUORA nhận được gì.',
        ],
      },
      {
        title: 'Khi bạn gửi báo cáo',
        lines: [
          'INQUORA nhận được loại vấn đề, những gì bạn viết, ngôn ngữ bạn đang dùng và thời gian gửi. Khi bạn báo trang bị lỗi, bài sai hoặc khó hiểu, báo cáo có thể kèm đường dẫn của trang bạn vừa xem, tên trình duyệt, hệ điều hành và cỡ màn hình. Ô gửi kèm được đánh dấu sẵn. Bạn thấy trước những thông tin này và có thể bỏ dấu để không gửi.',
          'Báo cáo không kèm tên hay email của bạn. Nhóm dùng báo cáo để sửa trang và giữ an toàn cho người học, rồi xóa khi không còn cần, chậm nhất là sau 12 tháng.',
          'Vì báo cáo không có tên, nhóm không biết báo cáo nào là của bạn. Nếu muốn nhóm xóa sớm, hãy viết email và cho biết bạn đã gửi gì, vào lúc nào.',
        ],
      },
      {
        title: 'Khi bạn gửi ba câu trả lời',
        lines: [
          'Lúc bạn mới vào, INQUORA hỏi ba câu để gợi ý bài học. Câu trả lời chỉ được gửi cho nhóm nếu bạn tự đánh dấu vào ô gửi. Đi kèm chỉ có ngôn ngữ bạn đang dùng và thời gian gửi, không có biệt danh.',
          'Nhóm dùng các câu trả lời để biết nên làm thêm bài nào, và xóa chậm nhất là sau 12 tháng.',
          'Nếu bạn đăng nhập, ba câu trả lời cũng được lưu trong tài khoản của bạn, dù bạn không đánh dấu vào ô đó.',
        ],
      },
      {
        title: 'Khi bạn đăng nhập bằng Google',
        lines: [
          'Bạn không cần tài khoản để học. Nếu muốn, bạn có thể đăng nhập bằng tài khoản Google. Nếu bạn chưa đủ 16 tuổi, cha mẹ hoặc người giám hộ cần đọc và đồng ý trước.',
          'Google cho INQUORA biết tên, địa chỉ email và ảnh đại diện của tài khoản bạn chọn. INQUORA không thấy mật khẩu của bạn. Cửa sổ đăng nhập là của Google, và Google dùng cookie ở đó theo quy định của họ.',
          'Bài làm, tiến độ, câu đã tô màu, góp ý, biệt danh và ba câu trả lời khi bạn mới vào được lưu thêm một bản trong tài khoản, để bạn mở được trên máy khác. INQUORA không dùng chúng vào việc khác.',
          'INQUORA cũng lưu câu trả lời của bạn về việc ai đã đồng ý, chính bạn hay cha mẹ, người giám hộ, và ngày cập nhật của trang này lúc đó. Nhờ vậy, nhóm biết sự đồng ý ấy dành cho bản nào.',
          'Trên máy chung ở trường hay quán net, hãy mở INQUORA trong cửa sổ ẩn danh rồi mới đăng nhập. Khi bạn đóng hết cửa sổ ẩn danh, trình duyệt không giữ lại bài của bạn và tự đăng xuất Google. File bạn đã tải về vẫn còn trên máy.',
          ['Bạn có thể xóa tài khoản bất cứ lúc nào trong ', 'Cài đặt', '/settings/', '. Mọi bài trong tài khoản sẽ bị xóa theo. Google có thể cần tới 180 ngày để xóa hết các bản sao lưu.'],
        ],
      },
      {
        title: 'Khi bạn dùng Community',
        lines: [
          'Phần đăng bài trong Community đang chạy thử trong nhóm INQUORA, nên chưa mở cho mọi người. Khi phần này mở, chỉ người đã đăng nhập mới đọc và đăng bài được.',
          'INQUORA lưu bài, câu trả lời và hồ sơ bạn gửi, tên bạn chọn để hiện trên đó, thời điểm gửi và mã tài khoản của bạn. Email của bạn không hiện trong Community.',
          'Nhóm đọc từng bài, câu trả lời và hồ sơ trước khi các bạn khác thấy. Sau khi được duyệt, mọi thành viên đã đăng nhập đều đọc được, và có thể chụp màn hình hoặc sao chép lại.',
          'Bạn không bắt buộc phải tạo hồ sơ. Nếu bạn từ 16 tuổi trở lên, bạn có thể thêm đường dẫn LinkedIn hoặc Facebook. Khi đó, các thành viên khác xem được những gì bạn để công khai trên trang đó, có thể gồm tên và ảnh thật.',
          'Khi bạn báo cáo một bài trong Community, báo cáo kèm đường dẫn của bài đó để nhóm tìm được. Nếu không muốn gửi đường dẫn, bạn bỏ chọn ô gửi kèm.',
          'Bạn có thể xóa bài và câu trả lời của mình bất cứ lúc nào. Khi bạn xóa tài khoản, mọi thứ bạn đã gửi trong Community cũng bị xóa.',
        ],
      },
      {
        title: 'Ai giữ những gì bạn đã gửi',
        lines: [
          ['Báo cáo, câu trả lời và bài trong tài khoản nằm trong Firebase, một dịch vụ của Google, trên máy chủ ở Singapore. Khi bạn gửi hoặc đăng nhập, Google cũng nhận được địa chỉ IP của bạn. Thông tin đăng nhập được xử lý ở Mỹ, và địa chỉ IP khi đăng nhập được giữ trong vài tuần, như nêu trong ', 'trang về quyền riêng tư của Firebase', google, '.'],
          'Không ai xem được dữ liệu này qua trang web. Những người quản lý INQUORA mở được trong Firebase, và họ chỉ mở bài trong tài khoản của bạn khi bạn nhờ, khi cần sửa lỗi, hoặc khi pháp luật yêu cầu.',
        ],
      },
      { title: 'INQUORA không làm gì', lines: ['Không dùng cookie, không quảng cáo, không theo dõi, không đếm người xem.', 'Không bán dữ liệu của ai.'] },
      {
        title: 'Xem, tải về và xóa',
        lines: [
          'Bạn xem và sửa bài đã lưu trong My Research.',
          ['Bạn tải mọi bài về, đổi ý về việc lưu hoặc xóa hết trong ', 'Cài đặt', '/settings/', '. Nếu bạn không có tài khoản, nhóm không có bản sao nên không thể tìm lại hay xóa giúp bạn.'],
          'Luật Bảo vệ dữ liệu cá nhân của Việt Nam (số 91/2025/QH15) cho bạn các quyền với dữ liệu của mình, như xem, sửa, xóa và rút lại sự đồng ý. Muốn dùng các quyền đó, hãy viết email cho nhóm. Với những gì GitHub hoặc Google tự ghi lại, bạn cần hỏi họ.',
          'Nếu bạn chưa đủ 16 tuổi, hãy đọc trang này cùng cha mẹ hoặc người giám hộ, và xin phép họ trước khi lưu bài, gửi câu trả lời, gửi báo cáo, đăng nhập hoặc chia sẻ bài. Họ cũng có thể thay bạn dùng các quyền ở trên.',
          'Riêng khi có điều làm bạn thấy không an toàn, bạn luôn có thể báo ngay, không cần xin phép trước.',
        ],
      },
      { title: 'Nếu sau này có thay đổi', lines: ['Trang này sẽ được sửa trước khi INQUORA lưu hoặc nhận thêm thông tin mới. Khi cần, INQUORA sẽ hỏi lại bạn có đồng ý không.'] },
    ],
  },
  terms: {
    title: 'Điều khoản sử dụng',
    lead: 'Vài quy tắc ngắn để ai cũng học thoải mái và an toàn.',
    parts: [
      { title: 'INQUORA dành cho ai', lines: ['INQUORA miễn phí, dành cho học sinh THPT và bất cứ ai muốn tập nghiên cứu.', 'Nếu bạn chưa đủ 16 tuổi, hãy xin phép cha mẹ hoặc người giám hộ trước khi dùng trang, lưu bài hoặc đăng nhập.'] },
      { title: 'Bài của bạn là của bạn', lines: ['Bạn giữ các quyền của mình với bài bạn viết. Bài được xử lý ngay trong trình duyệt để bạn xem, sửa, lưu hoặc tạo đường dẫn. Nếu bạn đăng nhập, INQUORA giữ thêm một bản để bạn mở được trên máy khác.', 'Hãy tải bài về nếu bạn cần giữ lâu. Nếu bạn không có tài khoản mà trình duyệt xóa dữ liệu, nhóm không lấy lại được.'] },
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
          'INQUORA miễn phí và vẫn có thể có lỗi. Hãy đối chiếu với tài liệu gốc và làm theo yêu cầu của thầy cô.',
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
          ['Thấy điều gì sai? Hãy báo cho nhóm ở trang ', 'Báo cáo vấn đề', '/report/', '.'],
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
          ['INQUORA cũng giữ một bản của ', 'bài báo đầy đủ (PDF)', '/ijerph-18-01346-v3.pdf', ', nguyên vẹn như khi được xuất bản.'],
          'INQUORA đã rút gọn, dịch, viết lại và vẽ lại bảng, biểu đồ từ số liệu của bài. Nếu có sai khác, hãy tin bài gốc.',
        ],
      },
      {
        title: 'Năm nghiên cứu được tóm tắt ngắn gọn',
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
        title: 'Ba câu trích nguyên văn trong bài The Citation Clinic',
        lines: [
          ['Buckhalt (2011), ', 'Child Development Perspectives 5(1), 59-65', 'https://doi.org/10.1111/j.1750-8606.2010.00151.x', ''],
          ['Nguyễn Tuấn Anh, Dương Quý Sỹ và Đào Xuân Vinh (2024), ', 'Tạp chí Nghiên cứu Y học 178(5), 276-285', 'https://doi.org/10.52852/tcncyh.v178i5.2351', ''],
          ['Trần Ngọc Trúc Quỳnh, Kim Xuân Loan và Mai Thị Thanh Thúy (2016), ', 'Tạp chí Y học Thành phố Hồ Chí Minh 20 (Phụ bản 1), 261-267', 'https://tapchiyhoctphcm.vn/upload/2016/20%201y%20te%20cong%20cong/261.pdf', ''],
          'Mỗi bài báo được trích đúng một câu, có ghi nguồn, để luyện tập cách trích dẫn. Bản quyền thuộc về tác giả và tạp chí. Các câu đúng, câu sai đi kèm là do đội ngũ INQUORA viết.',
        ],
      },
      {
        title: 'Phương pháp và công cụ',
        lines: [
          ['CRAAP Test do Sarah Blakeslee và các cộng sự phát triển tại Meriam Library, California State University, Chico. INQUORA dựa vào ', 'tài liệu gốc', 'https://library.csuchico.edu/sites/default/files/craap-test.pdf', ' để viết lại năm câu hỏi.'],
          ['Tài liệu gốc đó cũng dùng giấy phép ', 'CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/', '.'],
          'APA Style là của American Psychological Association. INQUORA giải thích cách ghi nguồn bằng lời và ví dụ của mình.',
          ['Phông chữ Bricolage Grotesque và Be Vietnam Pro dùng giấy phép SIL Open Font License. Trang dùng React, Next.js, Firebase và vài thư viện mã nguồn mở khác, theo giấy phép MIT và Apache 2.0. Đọc ', 'toàn văn các giấy phép', '/licences.txt', '.'],
          'Logo Google trên nút đăng nhập là nhãn hiệu của Google LLC, được dùng theo hướng dẫn của Google.',
        ],
      },
      { title: 'INQUORA là dự án độc lập', lines: ['Các tác giả, trường, nhà xuất bản và công ty có tên ở đây không tài trợ, không kiểm duyệt và không liên kết với INQUORA.', 'Những nguồn được ghi là tưởng tượng do nhóm tự viết. Nếu trùng tên với ai thì chỉ là ngẫu nhiên.'] },
      {
        title: 'Thấy nội dung của bạn ở đây?',
        lines: [
          ['Hãy viết tới ', contact, mail, ' và cho nhóm biết trang nào, phần nào cần xem lại, kèm đường dẫn tới bản gốc nếu có.'],
          'Nhóm sẽ xem lại. Nếu phản ánh đúng, nhóm sẽ ghi nguồn, sửa hoặc gỡ phần đó.',
        ],
      },
    ],
  },
};
