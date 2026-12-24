/** Made up for practice: minutes on social media in the hour or two before bed, and sleep quality from 1 to 10. */
export const sampleData = [
  [0, 9], [5, 8], [10, 8], [10, 7], [15, 9], [20, 7], [20, 8], [25, 6], [30, 8], [35, 7], [40, 7], [45, 6],
  [50, 8], [55, 5], [60, 6], [65, 7], [70, 5], [75, 6], [80, 4], [85, 7], [90, 5], [100, 4], [110, 6], [120, 3],
] as const;
export const sampleNames = { x: 'Số phút dùng mạng trước khi ngủ', y: 'Chất lượng giấc ngủ (1 đến 10)' };

export type Part = { id: string; name: string; vi: string; text: string[]; role: string; needs: string[]; notice: string };

/** A short report written for practice from the numbers above. Replace it with a real one once its authors have agreed. */
export const report = {
  title: 'Dùng mạng xã hội trước khi ngủ và chất lượng giấc ngủ của học sinh lớp 10',
  byline: 'Báo cáo giả định, viết để luyện đọc',
  parts: [
    {
      id: 'introduction', name: 'Introduction', vi: 'giới thiệu',
      text: ['Nhiều học sinh cầm điện thoại đến tận lúc ngủ. Nếu thói quen này đi cùng với giấc ngủ kém, trường có thể giúp học sinh từ một việc rất nhỏ.', 'Báo cáo này trả lời câu hỏi: Việc dùng mạng xã hội trước khi ngủ liên quan thế nào đến chất lượng giấc ngủ của học sinh lớp 10?'],
      role: 'Cho người đọc biết vấn đề là gì và vì sao đáng tìm hiểu.',
      needs: ['Vấn đề, kể ngắn gọn', 'Vì sao nó quan trọng, với ai', 'Research question'],
      notice: 'Câu hỏi nằm ở cuối phần, sau khi người đọc đã hiểu vì sao nên quan tâm.',
    },
    {
      id: 'literature', name: 'Literature Review', vi: 'tổng quan tài liệu',
      text: ['Các tài liệu đã đọc đều thấy việc dùng mạng nhiều trước khi ngủ đi cùng với giấc ngủ kém hơn (Nguyễn & Trần, 2024; Viện Khảo sát Thanh niên, 2023). Tuy vậy, một cuốn sách cho rằng giờ vào học và áp lực học tập cũng có vai trò (Lê, 2009).', 'Chưa tài liệu nào hỏi riêng học sinh lớp 10. Báo cáo này tìm hiểu nhóm đó.'],
      role: 'Cho thấy người khác đã biết gì, và bài này đứng ở đâu.',
      needs: ['Điểm chung giữa các tài liệu', 'Điểm khác', 'Research gap: điều chưa ai trả lời', 'In-text citation cho mỗi ý mượn'],
      notice: 'Tác giả gom ba nguồn theo ý, không kể lần lượt từng nguồn. Câu cuối chỉ ra research gap.',
    },
    {
      id: 'methodology', name: 'Methodology', vi: 'phương pháp',
      text: ['24 học sinh lớp 10 ở một trường điền phiếu hỏi ẩn danh trong một tuần. Mỗi bạn ghi số phút dùng mạng xã hội trước khi ngủ và chấm giấc ngủ từ 1 đến 10.', 'Các bạn được giải thích mục đích trước, và có thể dừng bất cứ lúc nào.'],
      role: 'Cho người khác đủ chi tiết để làm lại, và để xét xem cách làm có ổn không.',
      needs: ['Hỏi ai, bao nhiêu người, chọn thế nào', 'Dùng công cụ gì', 'Làm theo những bước nào', 'Bảo vệ người tham gia ra sao'],
      notice: 'Phần này nói thật là chỉ có 24 bạn ở một trường. Người đọc nhờ đó biết kết quả đi được bao xa.',
    },
    {
      id: 'results', name: 'Results', vi: 'kết quả',
      text: ['Điểm giấc ngủ trung bình là 7,7 ở nhóm dùng mạng dưới 40 phút, 6,3 ở nhóm từ 40 đến 80 phút, và 4,8 ở nhóm trên 80 phút.', 'Trên biểu đồ, các chấm đi xuống về bên phải: dùng mạng lâu hơn thường đi cùng với điểm giấc ngủ thấp hơn.'],
      role: 'Đưa ra điều dữ liệu cho thấy, chưa giải thích.',
      needs: ['Số liệu chính', 'Bảng hoặc biểu đồ', 'Một câu mô tả xu hướng'],
      notice: 'Chỉ có số và mô tả. Không có chữ nào như “vì” hay “khiến cho”.',
    },
    {
      id: 'discussion', name: 'Discussion', vi: 'bàn luận',
      text: ['Kết quả giống với những tài liệu đã đọc. Tuy vậy, khảo sát này chưa cho biết mạng xã hội có làm ngủ kém hay không. Có thể bạn nào khó ngủ thì mới cầm điện thoại lâu hơn.', 'Học sinh tự ghi số phút nên có thể nhớ sai, và 24 bạn chưa đại diện cho cả trường.'],
      role: 'Giải thích kết quả có nghĩa gì, và nói rõ giới hạn.',
      needs: ['Kết quả trả lời câu hỏi thế nào', 'So với tài liệu đã đọc', 'Cách giải thích khác', 'Hạn chế'],
      notice: 'Tác giả tự nêu một cách giải thích ngược lại. Điều đó làm bài đáng tin hơn, không yếu đi.',
    },
    {
      id: 'conclusion', name: 'Conclusion', vi: 'kết luận',
      text: ['Ở nhóm học sinh này, dùng mạng xã hội lâu hơn trước khi ngủ đi cùng với giấc ngủ kém hơn. Bước tiếp theo là hỏi nhiều trường hơn, và đo giờ dùng bằng điện thoại thay vì nhờ các bạn nhớ lại.'],
      role: 'Trả lời câu hỏi lần cuối, thật ngắn.',
      needs: ['Câu trả lời cho research question', 'Vừa đúng với bằng chứng', 'Việc nên làm tiếp'],
      notice: 'Kết luận chỉ nói về “nhóm học sinh này”, không nói về mọi học sinh.',
    },
  ] satisfies Part[],
};

/** The same study as a poster. */
export const poster = {
  areas: [
    { id: 'title', name: 'Title', vi: 'tiêu đề', text: ['Càng lướt mạng lâu trước khi ngủ, giấc ngủ càng kém?'], role: 'Giữ chân người đang đi ngang qua.', needs: ['Đọc được từ xa ba mét', 'Nói điều thú vị nhất, không chỉ nêu chủ đề'], notice: 'Tiêu đề poster ngắn hơn tiêu đề báo cáo, và là một câu hỏi.' },
    { id: 'aim', name: 'Research question', vi: 'câu hỏi nghiên cứu', text: ['Việc dùng mạng xã hội trước khi ngủ liên quan thế nào đến chất lượng giấc ngủ của học sinh lớp 10?'], role: 'Cho người xem biết bài này trả lời điều gì.', needs: ['Một câu, đúng như trong báo cáo'], notice: 'Cả phần giới thiệu của báo cáo được rút lại còn một câu hỏi.' },
    { id: 'method', name: 'Method', vi: 'phương pháp', text: ['24 học sinh lớp 10', 'Phiếu hỏi ẩn danh, một tuần', 'Tự ghi số phút và chấm giấc ngủ từ 1 đến 10'], role: 'Cho người xem đủ tin để đọc tiếp.', needs: ['Ai, bao nhiêu người, làm thế nào', 'Gạch đầu dòng, không viết thành đoạn'], notice: 'Ba dòng. Ai muốn biết thêm sẽ hỏi bạn.' },
    { id: 'results', name: 'Results', vi: 'kết quả', text: ['Trên 80 phút: 4,8 điểm', 'Dưới 40 phút: 7,7 điểm'], role: 'Phần quan trọng nhất của poster, nên chiếm chỗ lớn nhất.', needs: ['Một biểu đồ rõ, có tên hai trục', 'Một hoặc hai con số đáng nhớ'], notice: 'Biểu đồ ở giữa và lớn nhất. Mắt người xem dừng ở đây trước.' },
    { id: 'conclusion', name: 'Conclusion', vi: 'kết luận', text: ['Dùng mạng lâu hơn đi cùng với ngủ kém hơn. Khảo sát này chưa chứng minh được điều nào gây ra điều nào.'], role: 'Để lại một điều cho người xem mang về.', needs: ['Một hoặc hai câu', 'Một hạn chế, nói thật'], notice: 'Hạn chế nằm ngay trên poster, không đợi giám khảo hỏi.' },
    { id: 'references', name: 'References', vi: 'tài liệu tham khảo', text: ['Nguyễn, M. A., & Trần, T. H. (2024). Lê, Q. V. (2009).'], role: 'Cho thấy bài dựa trên những gì đã có.', needs: ['Vài nguồn chính, chữ nhỏ', 'Khớp với báo cáo'], notice: 'Đây là chữ nhỏ nhất trên poster, và đặt ở cuối.' },
  ] satisfies Part[],
};
