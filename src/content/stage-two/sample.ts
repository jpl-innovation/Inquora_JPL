/** Made up for practice: minutes on social media in the hour or two before bed, and sleep quality from 1 to 10. */
export const sampleData = [
  [0, 9], [5, 8], [10, 8], [10, 7], [15, 9], [20, 7], [20, 8], [25, 6], [30, 8], [35, 7], [40, 7], [45, 6],
  [50, 8], [55, 5], [60, 6], [65, 7], [70, 5], [75, 6], [80, 4], [85, 7], [90, 5], [100, 4], [110, 6], [120, 3],
] as const;
export const sampleNames = { x: 'Số phút dùng mạng xã hội trước khi ngủ', y: 'Chất lượng giấc ngủ (1 đến 10)' };

export type Part = { id: string; name: string; vi: string; text: string[]; role: string; needs: string[]; notice: string };

/** A short report written for practice from the numbers above. Replace it with a real one once its authors have agreed. */
export const report = {
  title: 'Dùng mạng xã hội trước khi ngủ và chất lượng giấc ngủ của học sinh lớp 10',
  byline: 'Báo cáo giả định, viết để luyện đọc',
  parts: [
    {
      id: 'introduction', name: 'Introduction', vi: 'giới thiệu',
      text: ['Nhiều học sinh cầm điện thoại đến tận lúc ngủ. Nếu thói quen này đi cùng với giấc ngủ kém, trường có thể giúp học sinh từ một việc rất nhỏ.', 'Báo cáo này trả lời câu hỏi: Việc dùng mạng xã hội trước khi ngủ liên quan thế nào đến chất lượng giấc ngủ của học sinh lớp 10?'],
      role: 'Xác định vấn đề nghiên cứu và lý giải tầm quan trọng của đề tài.',
      needs: ['Bối cảnh và vấn đề nghiên cứu (trình bày ngắn gọn)', 'Ý nghĩa thực tiễn và đối tượng chịu tác động', 'Câu hỏi nghiên cứu (research question)'],
      notice: 'Câu hỏi nghiên cứu được đặt ở cuối đoạn, sau khi đã dẫn dắt đầy đủ bối cảnh giúp người đọc hiểu rõ tính cấp thiết của vấn đề.',
    },
    {
      id: 'literature', name: 'Literature Review', vi: 'tổng quan tài liệu',
      text: ['Học sinh dùng mạng xã hội nhiều trước khi ngủ thường có chất lượng giấc ngủ kém hơn (Nguyễn & Trần, 2024). Trong một khảo sát khác, 46% người trả lời từng ngủ muộn hơn dự định vì tin nhắn và thông báo (Viện Khảo sát Thanh niên, 2023). Ngoài ra, một cuốn sách cho rằng giờ vào học và áp lực học tập cũng có vai trò (Lê, 2009).', 'Trong các nguồn đã đọc, chưa có nghiên cứu nào khảo sát riêng học sinh lớp 10. Báo cáo này tập trung vào nhóm đó.'],
      role: 'Tổng hợp kết quả từ các nghiên cứu đi trước và xác định đóng góp mới của đề tài hiện tại.',
      needs: ['Điểm tương đồng giữa các nghiên cứu đã có', 'Điểm khác biệt hoặc mâu thuẫn trong các phát hiện trước', 'Khoảng trống nghiên cứu (research gap): khía cạnh chưa được giải quyết đầy đủ', 'Trích dẫn trong bài (in-text citation) cho mọi thông tin kế thừa'],
      notice: 'Tác giả tổng hợp các nguồn theo chủ đề chung thay vì liệt kê rời rạc từng tài liệu. Câu áp chót chỉ ra khoảng trống nghiên cứu, làm tiền đề cho câu cuối xác định phạm vi đối tượng của báo cáo.',
    },
    {
      id: 'methodology', name: 'Methodology', vi: 'phương pháp nghiên cứu',
      text: ['24 học sinh lớp 10 ở một trường, được chọn theo cách thuận tiện, điền phiếu hỏi ẩn danh mỗi ngày trong một tuần. Mỗi bạn ghi số phút dùng mạng xã hội trước khi ngủ và chấm giấc ngủ từ 1 (rất kém) đến 10 (rất tốt). Báo cáo dùng số trung bình cả tuần của mỗi bạn.', 'Phụ huynh và học sinh được giải thích mục đích và đồng ý trước khi khảo sát. Học sinh có thể dừng bất cứ lúc nào.'],
      role: 'Cung cấp đủ thông tin chi tiết để người khác có thể tái lập nghiên cứu và đánh giá tính tin cậy của quy trình.',
      needs: ['Đối tượng, quy mô mẫu và phương pháp chọn mẫu', 'Công cụ thu thập dữ liệu', 'Quy trình thực hiện từng bước', 'Biện pháp đảm bảo đạo đức nghiên cứu và bảo vệ người tham gia'],
      notice: 'Nghiên cứu chỉ khảo sát 24 học sinh tại một trường học. Do đó, cần thận trọng khi khái quát hóa kết quả cho các nhóm đối tượng rộng hơn.',
    },
    {
      id: 'results', name: 'Results', vi: 'kết quả nghiên cứu',
      text: ['Điểm giấc ngủ trung bình là 7,7 ở nhóm dùng mạng dưới 40 phút, 6,3 ở nhóm từ 40 đến dưới 80 phút, và 4,8 ở nhóm từ 80 phút trở lên.', 'Trên biểu đồ, các chấm đi xuống về bên phải: dùng mạng lâu hơn thường đi cùng với điểm giấc ngủ thấp hơn.'],
      role: 'Trình bày khách quan các phát hiện thu được từ dữ liệu, chưa đi sâu vào suy diễn hay giải thích nguyên nhân.',
      needs: ['Các số liệu thống kê trọng tâm', 'Bảng biểu hoặc biểu đồ trực quan', 'Nhận định mô tả xu hướng chính của dữ liệu'],
      notice: 'Nội dung chỉ tập trung vào số liệu và mô tả thực tế, không sử dụng các từ ngữ mang tính suy luận về nguyên nhân và kết quả như “bởi vì” hay “dẫn đến”.',
    },
    {
      id: 'discussion', name: 'Discussion', vi: 'thảo luận',
      text: ['Kết quả giống với những tài liệu đã đọc. Tuy vậy, khảo sát này chưa cho biết mạng xã hội có làm ngủ kém hay không. Có thể bạn nào khó ngủ thì mới cầm điện thoại lâu hơn.', 'Học sinh tự ghi số phút nên có thể nhớ sai, và 24 bạn chưa đại diện cho cả trường.'],
      role: 'Lý giải ý nghĩa của các kết quả nghiên cứu và chỉ ra những giới hạn của đề tài.',
      needs: ['Mức độ giải quyết câu hỏi nghiên cứu của kết quả thu được', 'Đối chiếu kết quả với các nghiên cứu trong phần tổng quan tài liệu', 'Các cách lý giải khác (alternative explanations)', 'Giới hạn của nghiên cứu (limitations)'],
      notice: 'Việc tác giả chủ động đề xuất một hướng giải thích trái chiều cho thấy tư duy phản biện khách quan, giúp tăng tính thuyết phục thay vì làm giảm giá trị của bài báo cáo.',
    },
    {
      id: 'conclusion', name: 'Conclusion', vi: 'kết luận',
      text: ['Ở nhóm học sinh được khảo sát, những bạn dùng mạng xã hội lâu hơn trước khi ngủ thường tự đánh giá giấc ngủ kém hơn. Bước tiếp theo là khảo sát học sinh ở nhiều trường hơn và dùng dữ liệu điện thoại ghi lại thay vì nhờ các bạn tự nhớ lại.'],
      role: 'Đưa ra câu trả lời trực tiếp, cô đọng nhất cho câu hỏi nghiên cứu.',
      needs: ['Câu trả lời chốt lại cho câu hỏi nghiên cứu (research question)', 'Khẳng định trong phạm vi bằng chứng thực tế thu được', 'Đề xuất hướng nghiên cứu hoặc giải pháp tiếp theo'],
      notice: 'Phần kết luận giới hạn phạm vi nhận định trong “nhóm học sinh được khảo sát”, tránh suy rộng thiếu căn cứ sang toàn bộ học sinh nói chung.',
    },
  ] satisfies Part[],
};

/** The same study as a poster. */
export const poster = {
  areas: [
    { id: 'title', name: 'Title', vi: 'tiêu đề', text: ['Càng lướt mạng lâu trước khi ngủ, giấc ngủ càng kém?'], role: 'Thu hút sự chú ý và cho biết chủ đề nghiên cứu.', needs: ['Đọc được từ xa ba mét', 'Nêu được điểm đáng chú ý nhất, không chỉ nêu chủ đề'], notice: 'Tiêu đề poster ngắn hơn tiêu đề báo cáo, và là một câu hỏi.' },
    { id: 'aim', name: 'Research Question', vi: 'câu hỏi nghiên cứu', text: ['Việc dùng mạng xã hội trước khi ngủ liên quan thế nào đến chất lượng giấc ngủ của học sinh lớp 10?'], role: 'Xác định vấn đề mà nghiên cứu cần giải đáp.', needs: ['Một câu, đúng như trong báo cáo'], notice: 'Cả phần giới thiệu của báo cáo được rút lại còn một câu hỏi.' },
    { id: 'method', name: 'Methods', vi: 'phương pháp', text: ['24 học sinh lớp 10, chọn mẫu thuận tiện', 'Phiếu hỏi ẩn danh, một tuần', 'Tự ghi số phút và chấm giấc ngủ từ 1 đến 10'], role: 'Giúp người xem hiểu cách bạn thu thập dữ liệu để họ tự đánh giá độ tin cậy của kết quả.', needs: ['Ai, bao nhiêu người, làm thế nào', 'Gạch đầu dòng, không viết thành đoạn'], notice: 'Phương pháp chỉ gồm ba ý ngắn. Thông tin chi tiết được trình bày khi người xem đặt câu hỏi.' },
    { id: 'results', name: 'Results', vi: 'kết quả', text: ['Từ 80 phút trở lên: 4,8 điểm', 'Dưới 40 phút: 7,7 điểm'], role: 'Trình bày các phát hiện chính. Đây là phần quan trọng nhất nên chiếm diện tích lớn nhất.', needs: ['Một biểu đồ rõ, có tên hai trục', 'Một hoặc hai con số đáng nhớ'], notice: 'Biểu đồ ở giữa và lớn nhất. Mắt người xem dừng ở đây trước.' },
    { id: 'conclusion', name: 'Conclusion', vi: 'kết luận', text: ['Trong nhóm này, những bạn dùng mạng xã hội lâu hơn trước khi ngủ thường tự đánh giá giấc ngủ kém hơn. Khảo sát này chưa chứng minh được quan hệ nhân quả.'], role: 'Nêu câu trả lời ngắn gọn cho câu hỏi nghiên cứu.', needs: ['Một hoặc hai câu', 'Một hạn chế quan trọng của nghiên cứu'], notice: 'Hạn chế nằm ngay trên poster, không đợi giám khảo hỏi.' },
    { id: 'references', name: 'References', vi: 'tài liệu tham khảo', text: ['Nguyễn, M. A., & Trần, T. H. (2024). Dùng mạng xã hội trước khi ngủ và chất lượng giấc ngủ của học sinh THPT. Tạp chí Giấc ngủ Học đường.', 'Lê, Q. V. (2009). Giấc ngủ tuổi thiếu niên. Nhà xuất bản Trăng Khuyết.'], role: 'Ghi nhận các nguồn mà nghiên cứu đã kế thừa.', needs: ['Vài nguồn chính, chữ nhỏ', 'Khớp với báo cáo'], notice: 'Đây là chữ nhỏ nhất trên poster, và đặt ở cuối.' },
  ] satisfies Part[],
};
