import type { Mission } from '../../lib/missions/type.ts';

const mission: Mission = {
  lesson: 'research-poster',
  tone: 'sky',
  art: 'poster',
  minutes: '10-15',
  real: false,
  note: 'Mọi số liệu trong nhiệm vụ này đều là giả định, đặt ra để luyện tập. Linh, Khôi và An là nhân vật giả định.',
  stages: [
    {
      id: 'choose',
      name: 'Chọn dạng',
      title: 'Chọn biểu đồ phù hợp với số liệu',
      say: {
        who: 'an',
        text: 'Nhóm mình làm poster về giấc ngủ. Mình có sáu bộ số liệu giả định để tập trước. Ba bộ đầu: với mỗi bộ, hãy hỏi người đọc cần thấy điều gì.',
      },
      blocks: [
        {
          type: 'read',
          id: 'd1',
          title: 'Bộ số liệu 1',
          table: {
            caption: 'Số liệu giả định, bộ 1',
            head: ['Nhóm thời gian dùng máy trước khi ngủ', 'Giờ ngủ trung bình (giờ/đêm)'],
            rows: [['Dưới 30 phút', '7,4'], ['30 đến 60 phút', '6,8'], ['Trên 60 phút', '5,9']],
          },
        },
        {
          type: 'ask',
          id: 'q1',
          question: 'Để so sánh giờ ngủ giữa ba nhóm, nên dùng dạng nào?',
          options: [
            { id: 'bar', text: 'Biểu đồ cột (Bar chart)', right: true, why: 'So sánh giá trị giữa các nhóm rời nhau: cột làm việc đó rõ nhất.' },
            { id: 'line', text: 'Biểu đồ đường (Line graph)', why: 'Biểu đồ đường dùng cho số liệu thay đổi theo thời gian. Ở đây mỗi con số thuộc một nhóm khác nhau, nên biểu đồ cột phù hợp hơn.' },
            { id: 'pie', text: 'Biểu đồ tròn (Pie chart)', why: 'Ba số giờ trung bình không cộng thành một tổng thể nào.' },
            { id: 'scatter', text: 'Biểu đồ phân tán (Scatter plot)', why: 'Biểu đồ phân tán cần hai số đo cho mỗi người.' },
          ],
        },
        {
          type: 'read',
          id: 'd2',
          title: 'Bộ số liệu 2',
          table: {
            caption: 'Số liệu giả định, n = 120',
            head: ['Hoạt động chính trên máy', 'Số học sinh'],
            rows: [['Mạng xã hội', '54'], ['Video', '36'], ['Nhắn tin', '18'], ['Học tập', '12']],
          },
        },
        {
          type: 'ask',
          id: 'q2',
          question: 'Muốn cho thấy mỗi hoạt động chiếm bao nhiêu trong tổng thể, nên dùng dạng nào?',
          options: [
            { id: 'bar', text: 'Biểu đồ cột (Bar chart)', why: 'Cột so được bốn số, nhưng không cho thấy chúng là các phần của một tổng.' },
            { id: 'line', text: 'Biểu đồ đường (Line graph)', why: 'Biểu đồ đường dùng cho số liệu thay đổi theo thời gian. Ở đây mỗi con số thuộc một nhóm khác nhau, nên biểu đồ cột phù hợp hơn.' },
            { id: 'pie', text: 'Biểu đồ tròn (Pie chart)', right: true, why: 'Bốn phần cộng lại đúng bằng 120 học sinh, tức 100%.' },
            { id: 'scatter', text: 'Biểu đồ phân tán (Scatter plot)', why: 'Biểu đồ phân tán cần hai số đo cho mỗi người.' },
          ],
        },
        {
          type: 'read',
          id: 'd3',
          title: 'Bộ số liệu 3',
          table: {
            caption: 'Số liệu giả định, bộ 3',
            head: ['Ngày', 'Phút dùng máy trung bình'],
            rows: [['Thứ Hai', '48'], ['Thứ Ba', '50'], ['Thứ Tư', '52'], ['Thứ Năm', '55'], ['Thứ Sáu', '70'], ['Thứ Bảy', '85'], ['Chủ nhật', '65']],
          },
        },
        {
          type: 'ask',
          id: 'q3',
          question: 'Muốn cho thấy số phút thay đổi theo ngày trong tuần, nên dùng dạng nào?',
          options: [
            {
              id: 'bar',
              text: 'Biểu đồ cột (Bar chart)',
              why: 'Cột hợp để so sánh các nhóm, nhưng chưa phải lựa chọn tốt nhất cho mục tiêu của câu này.',
            },
            { id: 'line', text: 'Biểu đồ đường (Line graph)', right: true, why: 'Các ngày có thứ tự thời gian, đường cho thấy lên và xuống.' },
            { id: 'pie', text: 'Biểu đồ tròn (Pie chart)', why: 'Số phút trung bình mỗi ngày không phải là một phần của cùng một tổng thể.' },
            { id: 'scatter', text: 'Biểu đồ phân tán (Scatter plot)', why: 'Biểu đồ phân tán cần hai số đo cho mỗi người.' },
          ],
        },
      ],
    },
    {
      id: 'harder',
      name: 'Nâng cao',
      title: 'Ba bộ số liệu khó hơn',
      say: { who: 'khoi', text: 'Ba bộ còn lại dễ nhầm hơn. Nhớ xem các con số có đơn vị gì, và có cộng thành một tổng thể không.' },
      blocks: [
        {
          type: 'read',
          id: 'd4',
          title: 'Bộ số liệu 4',
          table: {
            caption: 'Một mẫu giả định khác, 12 học sinh',
            head: ['Học sinh', 'Phút dùng máy', 'Giờ ngủ'],
            rows: [
              ['1', '10', '7,8'],
              ['2', '20', '7,5'],
              ['3', '25', '7,6'],
              ['4', '35', '7,1'],
              ['5', '40', '6,9'],
              ['6', '50', '6,7'],
              ['7', '55', '6,8'],
              ['8', '70', '6,2'],
              ['9', '80', '6,0'],
              ['10', '95', '5,8'],
              ['11', '110', '5,5'],
              ['12', '120', '5,4'],
            ],
          },
        },
        {
          type: 'ask',
          id: 'q4',
          question: 'Muốn xem quan hệ giữa số phút dùng máy và giờ ngủ, nên dùng dạng nào?',
          options: [
            {
              id: 'bar',
              text: 'Biểu đồ cột (Bar chart)',
              why: 'Cột hợp để so sánh các nhóm, nhưng chưa phải lựa chọn tốt nhất cho mục tiêu của câu này.',
            },
            {
              id: 'line',
              text: 'Biểu đồ đường (Line graph)',
              why: 'Mỗi điểm biểu diễn số liệu của một học sinh. Nối các điểm lại dễ khiến người xem tưởng đây là những lần đo liên tiếp của cùng một người.',
            },
            { id: 'pie', text: 'Biểu đồ tròn (Pie chart)', why: 'Biểu đồ tròn chỉ dùng khi các phần cộng thành một tổng thể.' },
            { id: 'scatter', text: 'Biểu đồ phân tán (Scatter plot)', right: true, why: 'Hai biến đều là số, mỗi điểm là một học sinh.' },
          ],
        },
        {
          type: 'read',
          id: 'd5',
          title: 'Bộ số liệu 5',
          table: {
            caption: 'Số liệu giả định, bộ 5',
            head: ['Nhóm thời gian dùng máy trước khi ngủ', 'Số học sinh', 'Giờ ngủ trung bình', 'Tỷ lệ ngủ kém'],
            rows: [['Dưới 30 phút', '10', '7,4', '20%'], ['30 đến 60 phút', '14', '6,8', '35,7%'], ['Trên 60 phút', '8', '5,9', '62,5%']],
          },
        },
        {
          type: 'ask',
          id: 'q5',
          question: 'Người đọc cần tra chính xác cả ba chỉ số của từng nhóm. Nên dùng dạng nào?',
          options: [
            { id: 'bar', text: 'Biểu đồ cột (Bar chart)', why: 'Cột cần một trục chung. Người, giờ và phần trăm không đứng chung một trục được.' },
            { id: 'line', text: 'Biểu đồ đường (Line graph)', why: 'Biểu đồ đường dùng cho số liệu thay đổi theo thời gian. Ở đây mỗi con số thuộc một nhóm khác nhau, và ba chỉ số dùng ba đơn vị khác nhau, nên bảng phù hợp hơn.' },
            {
              id: 'table',
              text: 'Bảng (Table)',
              right: true,
              why: 'Ba chỉ số khác đơn vị (người, giờ, phần trăm) và cần đọc số chính xác: bảng làm tốt nhất.',
            },
            { id: 'scatter', text: 'Biểu đồ phân tán (Scatter plot)', why: 'Biểu đồ phân tán cần hai số đo cho mỗi người.' },
          ],
        },
        {
          type: 'read',
          id: 'd6',
          title: 'Bộ số liệu 6',
          table: {
            caption: 'Số liệu giả định, bộ 6',
            head: ['Nhóm thời gian dùng máy trước khi ngủ', 'Tỷ lệ ngủ kém'],
            rows: [['Dưới 30 phút', '20%'], ['30 đến 60 phút', '35,7%'], ['Trên 60 phút', '62,5%']],
          },
        },
        {
          type: 'ask',
          id: 'q6',
          question: 'Muốn so sánh tỷ lệ ngủ kém giữa ba nhóm, nên dùng dạng nào?',
          options: [
            { id: 'bar', text: 'Biểu đồ cột (Bar chart)', right: true, why: 'Mỗi tỷ lệ được tính riêng cho một nhóm. Dùng biểu đồ cột để so sánh các tỷ lệ này vì chúng không phải là các phần của cùng một tổng thể 100%.' },
            { id: 'line', text: 'Biểu đồ đường (Line graph)', why: 'Biểu đồ đường dùng cho số liệu thay đổi theo thời gian. Ở đây mỗi con số thuộc một nhóm khác nhau, nên biểu đồ cột phù hợp hơn.' },
            { id: 'pie', text: 'Biểu đồ tròn (Pie chart)', why: '20%, 35,7% và 62,5% cộng lại hơn 100%: mỗi số tính trên một nhóm riêng.' },
            { id: 'scatter', text: 'Biểu đồ phân tán (Scatter plot)', why: 'Biểu đồ phân tán cần hai số đo cho mỗi người.' },
          ],
        },
      ],
    },
    {
      id: 'build',
      name: 'Tự dựng',
      title: 'Dựng một biểu đồ trung thực',
      say: {
        who: 'linh',
        text: 'Giờ bạn hãy tạo biểu đồ để đưa lên poster. Các mục đều đang để trống. Thử cả những lựa chọn bạn còn phân vân rồi xem biểu đồ thay đổi thế nào.',
      },
      blocks: [
        {
          type: 'chart',
          id: 'chart',
          title: 'Chart Builder: dựng biểu đồ cho poster',
          text: 'Hãy vẽ biểu đồ cho phần kết quả (Results) của poster để so sánh số giờ ngủ trung bình giữa ba nhóm có thời gian dùng máy khác nhau. Biểu đồ sẽ hiển thị theo lựa chọn của bạn, kể cả khi lựa chọn đó chưa phù hợp.',
          made: 'Số liệu giả định',
          table: {
            caption: 'Số liệu giả định của ba nhóm',
            head: ['Nhóm thời gian dùng máy trước khi ngủ', 'Số học sinh', 'Giờ ngủ trung bình', 'Tỷ lệ ngủ kém'],
            rows: [['Dưới 30 phút', '10', '7,4', '20%'], ['30 đến 60 phút', '14', '6,8', '35,7%'], ['Trên 60 phút', '8', '5,9', '62,5%']],
          },
          noScatter: 'Không vẽ được biểu đồ phân tán: bảng chỉ có số của ba nhóm, không có cặp số của từng học sinh.',
          fields: [
            {
              id: 'type',
              label: 'Loại biểu đồ',
              options: [
                { id: 'bar', text: 'Biểu đồ cột (Bar chart)', right: true, why: 'Ba nhóm rời nhau, so chiều cao cột là thấy.' },
                { id: 'line', text: 'Biểu đồ đường (Line graph)', why: 'Biểu đồ đường dùng cho số liệu thay đổi theo thời gian. Ở đây mỗi con số thuộc một nhóm khác nhau, nên biểu đồ cột phù hợp hơn.' },
                { id: 'pie', text: 'Biểu đồ tròn (Pie chart)', why: 'Biểu đồ tròn chỉ dùng khi các phần cộng thành một tổng thể.' },
                {
                  id: 'scatter',
                  text: 'Biểu đồ phân tán (Scatter plot)',
                  why: 'Biểu đồ phân tán cần hai con số trên từng học sinh. Ở đây chỉ có số của cả nhóm.',
                },
              ],
            },
            {
              id: 'x',
              label: 'Dữ liệu trục X (ngang)',
              options: [
                {
                  id: 'grade',
                  text: 'Khối lớp',
                  why: 'Câu hỏi không nói về khối lớp, và bảng cũng không có.',
                  none: 'Bảng này không có số liệu theo khối lớp nên không vẽ được.',
                },
                {
                  id: 'time',
                  text: 'Nhóm thời gian dùng máy',
                  right: true,
                  why: 'Đây là điều chia các nhóm, theo thứ tự từ ít đến nhiều.',
                  labels: ['Dưới 30', '30 đến 60', 'Trên 60'],
                },
                {
                  id: 'day',
                  text: 'Ngày trong tuần',
                  why: 'Câu hỏi so sánh các nhóm, không so các ngày.',
                  none: 'Bảng này không có số liệu theo ngày nên không vẽ được.',
                },
              ],
            },
            {
              id: 'y',
              label: 'Dữ liệu trục Y (đứng)',
              options: [
                { id: 'count', text: 'Số học sinh', why: 'Biểu đồ sẽ cho thấy nhóm nào đông, không phải ai ngủ nhiều hơn.', values: [10, 14, 8] },
                {
                  id: 'poor',
                  text: 'Tỷ lệ ngủ kém',
                  why: 'Tỷ lệ ngủ kém cũng đáng chú ý, nhưng ở đây bạn cần so sánh số giờ ngủ trung bình.',
                  values: [20, 35.7, 62.5],
                },
                { id: 'hours', text: 'Giờ ngủ trung bình', right: true, why: 'Đúng điều câu hỏi muốn so sánh.', values: [7.4, 6.8, 5.9] },
              ],
            },
            {
              id: 'base',
              label: 'Trục Y bắt đầu từ',
              options: [
                { id: '0', text: '0', right: true, why: 'Chiều cao cột tỷ lệ đúng với số giờ.' },
                { id: '5', text: '5', why: 'Cắt ở 5 thì cột 7,4 cao gần gấp ba cột 5,9, trong khi hai nhóm chỉ hơn nhau 1,5 giờ.' },
              ],
            },
            {
              id: 'title',
              label: 'Tiêu đề',
              options: [
                { id: 'cause', text: 'Điện thoại làm học sinh mất ngủ', why: 'Tiêu đề khẳng định nguyên nhân, số liệu không cho thấy điều đó.' },
                {
                  id: 'clear',
                  text: 'Giờ ngủ trung bình theo thời gian dùng điện thoại trước khi ngủ',
                  right: true,
                  why: 'Nói rõ đo gì và chia theo gì, không kết luận thay người đọc.',
                },
                { id: 'plain', text: 'Biểu đồ 1', why: 'Người xem poster không biết biểu đồ nói về gì.' },
              ],
            },
            {
              id: 'xname',
              label: 'Nhãn trục X',
              options: [
                { id: 'short', text: 'Nhóm', why: 'Nhóm theo cái gì, đơn vị nào?' },
                { id: 'full', text: 'Thời gian dùng máy trước khi ngủ (phút)', right: true, why: 'Có tên và đơn vị.' },
                { id: 'none', text: '(để trống)', why: 'Nếu thiếu đơn vị, người xem không biết 30 và 60 là phút hay giờ.', blank: true },
              ],
            },
            {
              id: 'yname',
              label: 'Nhãn trục Y',
              options: [
                { id: 'none', text: '(để trống)', why: 'Người đọc không biết 7,4 là giờ, điểm hay người.', blank: true },
                { id: 'short', text: 'Giờ', why: 'Giờ gì? Giờ ngủ hay giờ dùng máy, trong bao lâu?' },
                { id: 'full', text: 'Giờ ngủ trung bình (giờ/đêm)', right: true, why: 'Đủ tên và đơn vị.' },
              ],
            },
          ],
        },
        {
          type: 'write',
          id: 'caption',
          label: 'Viết chú thích một câu cho biểu đồ',
          hint: 'Người xem cần thấy gì? Một hoặc hai câu.',
          tips: [
            'Nhóm nào ngủ nhiều nhất, ít nhất, hơn kém bao nhiêu giờ?',
            'Người xem có biết đây là số liệu giả định không?',
            'Có chữ nào nói về nguyên nhân không?',
          ],
          max: 300,
          rules: [
            { rule: 'cause', say: 'Chữ “{word}” nói về nguyên nhân. Biểu đồ chỉ cho thấy các nhóm khác nhau.' },
            { rule: 'short', least: 10, say: 'Mới có {word} chữ. Nói thêm nhóm nào khác nhóm nào, bao nhiêu giờ.' },
          ],
          sample: {
            text: 'Trong bộ số liệu giả định này, nhóm dùng máy trên 60 phút trước khi đi ngủ có thời lượng ngủ trung bình là 5,9 giờ, ít hơn 1,5 giờ so với nhóm dùng máy dưới 30 phút.',
            why: 'Có số, có đơn vị, nói rõ là giả định và không nói nguyên nhân.',
          },
        },
      ],
    },
  ],
  piece: {
    title: 'Biểu đồ cho poster',
    name: { text: 'Biểu đồ giấc ngủ' },
    rows: [
      { label: 'Câu chú thích của mình', of: ['caption'] },
      { label: 'Biểu đồ mình dựng từ số liệu giả định', of: ['chart'] },
      { label: 'Dạng mình chọn cho sáu bộ số liệu', of: ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'] },
    ],
  },
  close: 'Chọn biểu đồ phù hợp với điều người đọc cần thấy. Đặt thang đo trên trục sao cho người xem thấy đúng mức chênh lệch giữa các nhóm.',
};
export default mission;
