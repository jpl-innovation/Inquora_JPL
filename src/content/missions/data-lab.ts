import type { Mission } from '../../lib/missions/type.ts';

const mission: Mission = {
  lesson: 'research-report',
  tone: 'green',
  art: 'report',
  minutes: '10-15',
  real: true,
  note: 'Bảng 1 và kết quả ở Bảng 2 là số liệu thật của bài nghiên cứu. Bảng tính 12 học sinh và biểu đồ dùng số liệu giả định để luyện tập, không phải của nghiên cứu. Linh, Khôi và An là nhân vật giả định.',
  stages: [
    {
      id: 'read',
      name: 'Đọc bảng',
      title: 'Đọc bảng mô tả dữ liệu',
      say: {
        who: 'khoi',
        text: 'Trước khi tính, bạn hãy xem Table 1 trong bài nghiên cứu gốc. Bảng này mô tả những người tham gia khảo sát. Lưu ý là cả giờ đi ngủ và chất lượng giấc ngủ đều được quy thành điểm, không tính bằng giờ.',
      },
      blocks: [
        {
          type: 'read',
          id: 'table1',
          title: 'Table 1 (bảng thống kê mô tả), số liệu thật',
          text: ['T1 là lần hỏi đầu, T2 là lần hỏi sau một năm. M là [[số trung bình|mean]], SD là [[độ lệch chuẩn|sd]].'],
          table: {
            caption: '2.021 thanh thiếu niên',
            head: ['Biến', 'M', 'SD', 'Thang hoặc khoảng'],
            rows: [
              ['Tuổi, T1', '13,86', '1,25', '11 đến 17'],
              ['Tần suất dùng mạng xã hội, T1', '23,01', '8,10', '4 đến 42'],
              ['Dùng mạng xã hội có vấn đề, T1', '10,25', '1,54', '9 đến 18'],
              ['Giờ đi ngủ (điểm), T1', '6,49', '2,09', '1 đến 10'],
              ['Giờ đi ngủ (điểm), T2', '7,17', '1,89', '1 đến 10'],
              ['Chất lượng giấc ngủ, T1', '3,32', '0,92', '1 đến 5'],
              ['Chất lượng giấc ngủ, T2', '3,35', '0,89', '1 đến 5'],
            ],
          },
          source: 'Table 1 của bài gốc. Trong phần Results, tác giả còn cho biết 65,8% đi ngủ lúc 10 giờ tối hoặc muộn hơn ở T1, và 81,8% ở T2.',
        },
        {
          type: 'ask',
          id: 'age',
          question: 'Tuổi trung bình của những người tham gia là bao nhiêu?',
          options: [
            { id: 'sd', text: '1,25 tuổi', why: '1,25 là độ lệch chuẩn, cho biết độ tuổi của người tham gia phân tán thế nào quanh tuổi trung bình. Bạn xem tuổi trung bình ở cột M.' },
            { id: 'mean', text: '13,86 tuổi', right: true, why: 'Đọc ở cột M, dòng Tuổi.' },
            { id: 'max', text: '17 tuổi', why: '17 là tuổi lớn nhất trong khoảng, không phải trung bình.' },
          ],
        },
        {
          type: 'ask',
          id: 'spread',
          question: 'Biến số nào có độ lệch chuẩn (SD) lớn nhất?',
          options: [
            { id: 'age', text: 'Tuổi', why: 'Tuổi có M là 13,86 nhưng SD chỉ 1,25. Đừng nhầm cột M với cột SD.' },
            { id: 'bed', text: 'Giờ đi ngủ ở T1', why: 'SD của giờ đi ngủ là 2,09, còn có biến lớn hơn nhiều.' },
            {
              id: 'freq',
              text: 'Tần suất dùng mạng xã hội',
              right: true,
              why: 'SD là 8,10. Nhưng thang điểm này cũng rộng nhất (4 đến 42), nên chưa thể kết luận rằng điểm số của học sinh ở biến số này phân tán hơn ở mọi biến số khác.',
            },
          ],
        },
        {
          type: 'ask',
          id: 'mean',
          question: 'Điểm trung bình 23,01 của tần suất dùng cho biết điều gì?',
          options: [
            {
              id: 'typical',
              text: 'Một mức tiêu biểu của cả nhóm trên thang 4 đến 42.',
              right: true,
              why: 'Để tính điểm trung bình, bạn cộng điểm của tất cả người tham gia rồi chia cho số người. Kết quả là điểm trên thang đo, không phải số lần hay số giờ.',
            },
            { id: 'hours', text: 'Trung bình mỗi em dùng 23 giờ một tuần.', why: 'Đây là điểm cộng của phiếu hỏi, không đo bằng giờ.' },
            { id: 'half', text: 'Đúng một nửa số em được dưới 23 điểm.', why: 'Trung vị (median) là giá trị ở giữa khi xếp điểm theo thứ tự. Chỉ biết điểm trung bình thì chưa biết có bao nhiêu bạn dưới 23 điểm.' },
          ],
        },
        {
          type: 'ask',
          id: 'sd',
          question: 'SD 2,09 của giờ đi ngủ cho biết gì?',
          options: [
            { id: 'wrong', text: 'Phép đo bị sai khoảng 2 điểm.', why: 'SD không nói về lỗi đo. Nó nói các câu trả lời khác nhau bao nhiêu.' },
            {
              id: 'spread',
              text: 'Điểm của học sinh thường lệch khoảng 2 điểm so với điểm trung bình.',
              right: true,
              why: 'Trên cùng một thang đo, SD càng lớn thì điểm số càng phân tán quanh mức trung bình. SD càng nhỏ thì điểm số càng gần mức trung bình.',
              then: 'Đọc bảng xong rồi. Giờ tự tính trên một bộ nhỏ để hiểu các con số này sinh ra thế nào.',
            },
            {
              id: 'max',
              text: 'Em đi ngủ muộn nhất hơn trung bình đúng 2,09 điểm.',
              why: 'SD cho biết mức độ phân tán của cả nhóm. Bạn không thể dựa vào SD để biết điểm cao nhất cách điểm trung bình bao xa. Thang điểm này có mức tối đa là 10 và điểm trung bình là 6,49.',
            },
          ],
        },
      ],
    },
    {
      id: 'calculate',
      name: 'Tính toán',
      title: 'Tính trên bảng tính',
      say: {
        who: 'an',
        text: 'Vì không có dữ liệu gốc của từng học sinh, mình đã tạo một bộ dữ liệu giả định gồm 12 bạn để bạn luyện tập. Số liệu này không phải của nghiên cứu. Mình đã xếp sẵn theo số phút: dòng 2 đến 7 dùng dưới 60 phút, dòng 8 đến 13 từ 60 phút trở lên.',
      },
      blocks: [
        {
          type: 'sheet',
          id: 'sheet',
          title: 'Bảng tính của nhóm',
          text: 'Gõ công thức vào từng ô, bắt đầu bằng dấu =, rồi bấm Enter. “Ngủ kém” ở đây là điểm chất lượng giấc ngủ từ 2 trở xuống, trên thang 1 đến 5.',
          note: 'Số liệu giả định để luyện tập (12 học sinh), không phải của nghiên cứu.',
          head: ['Học sinh', 'Phút mạng xã hội mỗi ngày', 'Chất lượng giấc ngủ (1 đến 5)'],
          rows: [
            ['HS1', 20, 4],
            ['HS2', 30, 5],
            ['HS3', 35, 3],
            ['HS4', 40, 4],
            ['HS5', 45, 2],
            ['HS6', 50, 4],
            ['HS7', 70, 3],
            ['HS8', 90, 2],
            ['HS9', 100, 4],
            ['HS10', 120, 2],
            ['HS11', 150, 1],
            ['HS12', 180, 3],
          ],
          cells: [
            {
              id: 'avg-low',
              label: 'Điểm chất lượng giấc ngủ trung bình, nhóm dưới 60 phút (C2 đến C7)',
              answer: 22 / 6,
              how: 'Cần số trung bình của cột C, từ dòng 2 đến dòng 7.',
              why: 'AVERAGE cộng 6 điểm rồi chia cho 6, được khoảng 3,7 trên thang 1 đến 5.',
              slips: [
                [2.5, 'Đây là nhóm dùng từ 60 phút trở lên (dòng 8 đến 13). Ô này hỏi nhóm dưới 60 phút.'],
                [220 / 6, 'Bạn đang tính cột B, là số phút. Câu hỏi về điểm chất lượng giấc ngủ, ở cột C.'],
                [37 / 12, 'Đây là trung bình của cả 12 bạn. Ô này chỉ hỏi một nhóm, gồm 6 bạn.'],
                [22, 'Đây là tổng điểm, chưa chia cho số bạn. Dùng AVERAGE để lấy trung bình.'],
              ],
            },
            {
              id: 'avg-high',
              label: 'Điểm chất lượng giấc ngủ trung bình, nhóm từ 60 phút (C8 đến C13)',
              answer: 2.5,
              how: 'Cần số trung bình của cột C, từ dòng 8 đến dòng 13.',
              why: 'Nhóm này trung bình 2,5 điểm, thấp hơn nhóm kia.',
              slips: [
                [22 / 6, 'Đây là nhóm dùng dưới 60 phút (dòng 2 đến 7). Ô này hỏi nhóm từ 60 phút trở lên.'],
                [710 / 6, 'Bạn đang tính cột B, là số phút. Câu hỏi về điểm chất lượng giấc ngủ, ở cột C.'],
                [37 / 12, 'Đây là trung bình của cả 12 bạn. Ô này chỉ hỏi một nhóm, gồm 6 bạn.'],
                [15, 'Đây là tổng điểm, chưa chia cho số bạn. Dùng AVERAGE để lấy trung bình.'],
              ],
            },
            {
              id: 'count-high',
              label: 'Số bạn ngủ kém (điểm từ 2 trở xuống) trong nhóm từ 60 phút',
              answer: 3,
              how: 'Dùng COUNTIF trên C8 đến C13, với điều kiện "<=2".',
              why: 'Trong 6 bạn có 3 bạn được 2 điểm trở xuống. Đây là tần số (frequency), tức là số lần đếm được.',
              slips: [
                [1, 'Đây là số bạn ngủ kém của nhóm dưới 60 phút. Hãy đếm trên C8 đến C13.'],
                [4, 'Đây là cả hai nhóm cộng lại. Ô này chỉ hỏi nhóm từ 60 phút.'],
                [5, 'Điều kiện của bạn đếm cả điểm 3. Ở đây ngủ kém là 2 điểm trở xuống: "<=2".'],
                [6, 'Đây là cả 6 bạn trong nhóm. Cần chỉ đếm những bạn thỏa điều kiện.'],
              ],
            },
            {
              id: 'pct-high',
              label: 'Tỷ lệ phần trăm ngủ kém trong nhóm từ 60 phút',
              answer: 50,
              percent: true,
              how: 'Phần trăm = số bạn ngủ kém trong nhóm, chia cho số bạn của nhóm đó, nhân 100.',
              why: '3 trên 6 bạn là 50%. Mẫu số là số bạn của chính nhóm đó.',
              slips: [
                [25, 'Bạn chia cho 12, là cả hai nhóm. Tỷ lệ của một nhóm thì chia cho số bạn của nhóm đó.'],
                [100 / 6, 'Đây là nhóm dùng dưới 60 phút (dòng 2 đến 7). Ô này hỏi nhóm từ 60 phút trở lên.'],
                [100 / 3, 'Đây là tỷ lệ của cả 12 bạn. Ô này chỉ hỏi một nhóm.'],
                [3, 'Đây mới là số bạn. Cần chia cho 6 rồi nhân 100.'],
              ],
            },
            {
              id: 'pct-low',
              label: 'Tỷ lệ phần trăm ngủ kém trong nhóm dưới 60 phút',
              answer: 100 / 6,
              percent: true,
              how: 'Làm như ô trên, nhưng với C2 đến C7.',
              why: '1 trên 6 bạn, khoảng 16,7%. Giờ hai tỷ lệ đã so sánh được với nhau.',
              slips: [
                [50, 'Đây là nhóm dùng từ 60 phút trở lên (dòng 8 đến 13). Ô này hỏi nhóm dưới 60 phút.'],
                [100 / 12, 'Bạn chia cho 12, là cả hai nhóm. Hãy chia cho số bạn của nhóm này.'],
                [100 / 3, 'Đây là tỷ lệ của cả 12 bạn. Ô này chỉ hỏi một nhóm.'],
                [1, 'Đây mới là số bạn. Cần chia cho 6 rồi nhân 100.'],
              ],
            },
            {
              id: 'median',
              label: 'Trung vị (median) số phút mỗi ngày của cả 12 bạn',
              answer: 60,
              how: 'Xếp các giá trị từ nhỏ đến lớn. Nếu có một số ở giữa thì đó là trung vị. Nếu có hai số ở giữa, lấy trung bình của hai số đó. Dùng MEDIAN cho vùng B2 đến B13.',
              why: 'Một nửa số bạn dùng ít hơn 60 phút, một nửa dùng nhiều hơn. Trung bình là 77,5 phút vì vài bạn dùng rất lâu kéo nó lên.',
              slips: [[77.5, 'Đây là số trung bình (mean), không phải trung vị.'], [180, 'Đây là số lớn nhất.'], [20, 'Đây là số nhỏ nhất.']],
            },
          ],
        },
      ],
    },
    {
      id: 'compare',
      name: 'So sánh',
      title: 'So sánh nhóm và đọc kết quả thật',
      say: { who: 'linh', text: 'Bạn tính xong hai nhóm rồi. Giờ xem mình được phép nói gì, rồi đọc kết quả thật ở Table 2.' },
      blocks: [
        {
          type: 'ask',
          id: 'groups',
          question: 'Trong bộ giả định, nhóm dưới 60 phút có 16,7% ngủ kém, nhóm từ 60 phút có 50%. Câu nào nói đúng?',
          options: [
            {
              id: 'cause',
              text: 'Dùng mạng xã hội trên 60 phút làm chất lượng giấc ngủ giảm.',
              why: 'Chỉ so hai nhóm thì chưa biết điều gì gây ra điều gì. Có thể bạn ngủ kém nên mới dùng nhiều, hoặc do chuyện khác.',
            },
            {
              id: 'seen',
              text: 'Trong 12 bạn này, nhóm dùng lâu hơn có tỷ lệ ngủ kém cao hơn.',
              right: true,
              why: 'Câu này dừng đúng ở điều số liệu cho thấy, và nói rõ là của 12 bạn.',
            },
            {
              id: 'all',
              text: 'Cứ hai học sinh dùng trên 60 phút thì một bạn ngủ kém.',
              why: '6 bạn trong bộ giả định không đại diện cho mọi học sinh.',
            },
          ],
        },
        {
          type: 'read',
          id: 'table2',
          title: 'Table 2, số liệu thật',
          rows: [
            ['Tần suất dùng T1 và giờ đi ngủ T2', '[[β|beta]] = 0,14, [[p|p-value]] < 0,001'],
            ['Dùng có vấn đề T1 và giờ đi ngủ T2 (xét riêng)', 'β = 0,07, p < 0,01'],
            ['Tần suất dùng T1 và chất lượng giấc ngủ T2', 'β = −0,04, không có [[ý nghĩa thống kê|significant]]'],
          ],
          source: 'Results 3.3, Table 2',
        },
        {
          type: 'ask',
          id: 'beta',
          question: 'β = 0,14 mang dấu dương nghĩa là gì ở đây?',
          options: [
            {
              id: 'direction',
              text: 'Dùng thường xuyên hơn ở T1 đi cùng điểm giờ đi ngủ muộn hơn ở T2.',
              right: true,
              why: 'Ở đây, β dương nghĩa là những bạn dùng mạng xã hội thường xuyên hơn ở T1 có xu hướng đi ngủ muộn hơn ở T2. Giá trị 0,14 cho thấy mối liên hệ yếu.',
            },
            { id: 'percent', text: '14% số em đi ngủ muộn vì mạng xã hội.', why: 'β không phải phần trăm số người, và cũng không nói về nguyên nhân.' },
            {
              id: 'good',
              text: 'Mạng xã hội có tác động tốt, vì con số là số dương.',
              why: '“Dương” chỉ là chiều: điểm cao hơn ở đây nghĩa là ngủ muộn hơn, không phải tốt hơn.',
            },
          ],
        },
        {
          type: 'ask',
          id: 'pvalue',
          question: 'p < 0,001 cho biết điều gì?',
          options: [
            {
              id: 'big',
              text: 'Mối liên hệ rất mạnh và rất quan trọng.',
              why: 'Giá trị p nhỏ không có nghĩa là mối liên hệ mạnh. Với mẫu hơn hai nghìn học sinh, ngay cả một mối liên hệ yếu cũng có thể cho giá trị p rất nhỏ.',
            },
            { id: 'proof', text: 'Chắc chắn mạng xã hội là nguyên nhân.', why: 'p không kiểm tra nguyên nhân.' },
            {
              id: 'chance',
              text: 'Nếu thật ra không có liên hệ, khó mà thấy kết quả như vậy chỉ do may rủi.',
              right: true,
              why: 'Nếu thật sự không có mối liên hệ, rất hiếm khi bạn thấy kết quả như vậy hoặc cực đoan hơn. Giá trị p không cho biết mối liên hệ mạnh hay yếu.',
            },
          ],
        },
      ],
    },
    {
      id: 'chart',
      name: 'Biểu đồ',
      title: 'Chọn và dựng biểu đồ',
      say: { who: 'khoi', text: 'Một biểu đồ tốt giúp người đọc thấy sự khác nhau trong vài giây. Chọn dạng trước, rồi mình dựng.' },
      blocks: [
        {
          type: 'ask',
          id: 'which',
          question: 'Muốn so sánh điểm chất lượng giấc ngủ trung bình của bốn nhóm học sinh, nên dùng dạng nào?',
          options: [
            { id: 'line', text: 'Biểu đồ đường', why: 'Đường hợp với thứ thay đổi liên tục hoặc theo thời gian. Bốn nhóm rời nhau thì không.' },
            { id: 'pie', text: 'Biểu đồ tròn', why: 'Bốn số trung bình không cộng thành một tổng thể.' },
            { id: 'bar', text: 'Biểu đồ cột', right: true, why: 'Mỗi nhóm một cột, so chiều cao là thấy.' },
          ],
        },
        {
          type: 'chart',
          id: 'chart',
          title: 'Vẽ biểu đồ từ kết quả của bạn',
          text: 'Biểu đồ cần cho thấy tỷ lệ ngủ kém ở hai nhóm khác nhau thế nào. Mỗi lần bạn chọn một mục, biểu đồ sẽ cập nhật ngay, kể cả khi lựa chọn đó chưa phù hợp. Biểu đồ chỉ có một chuỗi dữ liệu (data series) nên không cần chú giải (legend).',
          made: 'Số liệu giả định',
          table: {
            caption: 'Số liệu giả định sau khi tính',
            head: ['Nhóm', 'Số bạn', 'Số bạn ngủ kém', 'Tỷ lệ ngủ kém', 'Phút trung bình'],
            rows: [['Dưới 60 phút', '6', '1', '16,7%', '36,7'], ['Từ 60 phút', '6', '3', '50%', '118,3']],
          },
          noScatter: 'Biểu đồ phân tán ở bài này cần hai số đo cho mỗi người. Ở đây chỉ còn một số cho mỗi nhóm.',
          fields: [
            {
              id: 'type',
              label: 'Loại biểu đồ',
              options: [
                { id: 'bar', text: 'Biểu đồ cột (Bar chart)', right: true, why: 'Hai nhóm rời nhau, cột cho thấy ngay nhóm nào cao hơn.' },
                {
                  id: 'line',
                  text: 'Biểu đồ đường (Line graph)',
                  why: 'Đường nối làm người xem nghĩ có điều gì chạy liên tục giữa hai nhóm. Ở đây chỉ có hai nhóm rời nhau.',
                },
                {
                  id: 'pie',
                  text: 'Biểu đồ tròn (Pie chart)',
                  why: '16,7% và 50% thuộc hai nhóm khác nhau, không cộng thành một tổng thể. Nhìn số phần trăm cạnh mỗi lát: chúng không còn là tỷ lệ ngủ kém nữa.',
                },
                {
                  id: 'scatter',
                  text: 'Biểu đồ phân tán (Scatter plot)',
                  why: 'Biểu đồ phân tán ở bài này cần hai số đo cho mỗi người. Ở đây chỉ còn một số cho mỗi nhóm.',
                },
              ],
            },
            {
              id: 'x',
              label: 'Dữ liệu trục ngang',
              options: [
                {
                  id: 'name',
                  text: 'Tên từng học sinh',
                  why: 'Tỷ lệ ngủ kém tính cho cả nhóm, không tính được cho từng bạn.',
                  none: 'Với tên từng học sinh thì không có tỷ lệ để vẽ: tỷ lệ tính cho cả nhóm.',
                },
                {
                  id: 'group',
                  text: 'Nhóm thời gian dùng mạng xã hội',
                  right: true,
                  why: 'Đúng thứ bạn muốn so sánh: hai nhóm.',
                  labels: ['Dưới 60 phút', 'Từ 60 phút'],
                },
              ],
            },
            {
              id: 'y',
              label: 'Dữ liệu trục đứng',
              options: [
                {
                  id: 'count',
                  text: 'Số bạn ngủ kém',
                  why: 'Hai nhóm ở đây bằng nhau nên trông giống tỷ lệ, nhưng nhóm không bằng nhau thì số đếm sẽ đánh lừa. Câu chuyện là về tỷ lệ.',
                  values: [1, 3],
                },
                {
                  id: 'share',
                  text: 'Tỷ lệ ngủ kém (%)',
                  right: true,
                  why: 'Tỷ lệ so sánh được giữa các nhóm, và đúng với câu chuyện.',
                  values: [16.7, 50],
                },
                {
                  id: 'minutes',
                  text: 'Phút dùng trung bình',
                  why: 'Số phút là thứ dùng để chia nhóm, không phải kết quả về giấc ngủ.',
                  values: [36.7, 118.3],
                },
              ],
            },
            {
              id: 'base',
              label: 'Trục đứng bắt đầu từ',
              options: [
                { id: '10', text: '10', why: 'Cắt trục ở 10 làm cột thứ hai cao gấp khoảng sáu lần cột đầu, trong khi 50% chỉ gấp ba lần 16,7%.' },
                { id: '0', text: '0', right: true, why: 'Bắt đầu từ 0 thì chiều cao cột đúng với con số.' },
              ],
            },
            {
              id: 'title',
              label: 'Tiêu đề',
              options: [
                { id: 'cause', text: 'Mạng xã hội làm học sinh ngủ kém', why: 'Tiêu đề này nói về nguyên nhân. Số liệu chỉ cho thấy hai nhóm khác nhau.' },
                {
                  id: 'clear',
                  text: 'Tỷ lệ ngủ kém ở hai nhóm dùng mạng xã hội',
                  right: true,
                  why: 'Nói rõ đo cái gì, ở nhóm nào, mà không kết luận thay người đọc.',
                },
                { id: 'plain', text: 'Biểu đồ 1', why: 'Đọc tiêu đề này không biết biểu đồ nói về gì.' },
              ],
            },
            {
              id: 'xname',
              label: 'Nhãn trục ngang',
              options: [
                { id: 'full', text: 'Thời gian dùng mạng xã hội mỗi ngày (phút)', right: true, why: 'Có tên điều được đo và đơn vị.' },
                { id: 'short', text: 'Nhóm', why: 'Nhóm theo cái gì? Người đọc không đoán được.' },
                { id: 'none', text: '(để trống)', why: 'Không có nhãn thì không biết hai cột là gì.', blank: true },
              ],
            },
            {
              id: 'yname',
              label: 'Nhãn trục đứng',
              options: [
                { id: 'short', text: 'Phần trăm', why: 'Phần trăm của cái gì? Cần nói rõ.' },
                { id: 'none', text: '(để trống)', why: 'Người đọc sẽ không biết các con số đo gì.', blank: true },
                { id: 'full', text: 'Học sinh ngủ kém trong nhóm (%)', right: true, why: 'Đủ: đo ai, đo gì, đơn vị nào.' },
              ],
            },
            {
              id: 'source',
              label: 'Dòng ghi nguồn',
              options: [
                {
                  id: 'paper',
                  text: 'van den Eijnden và cộng sự, 2021',
                  why: 'Bài báo đó không có những con số này. Gắn tên họ vào số liệu giả định là ghi nguồn sai.',
                },
                { id: 'practice', text: 'Số liệu giả định để luyện tập, n = 12', right: true, why: 'Nói thật số liệu từ đâu và của bao nhiêu người.' },
                { id: 'none', text: '(không ghi nguồn)', why: 'Không có nguồn thì người đọc không kiểm tra được.', blank: true },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'interpret',
      name: 'Diễn giải',
      title: 'Viết phần diễn giải',
      say: {
        who: 'linh',
        text: 'Bước cuối: viết vài câu cho biểu đồ. Nói xu hướng chính, hai nhóm khác nhau bao nhiêu, và số liệu cho phép kết luận tới đâu.',
      },
      blocks: [
        {
          type: 'write',
          id: 'interpretation',
          label: 'Diễn giải biểu đồ của bạn',
          hint: 'Hai đến bốn câu. Nhớ nói đây là số liệu giả định.',
          tips: ['Nhóm nào cao hơn, hơn bao nhiêu?', 'Có chữ nào nói điều này gây ra điều kia không?', 'Còn điều gì khác có thể ảnh hưởng tới giấc ngủ?'],
          rows: 4,
          max: 600,
          rules: [
            {
              rule: 'cause',
              say: 'Chữ “{word}” nói về nguyên nhân. Số liệu có thể cho thấy hai điều đi cùng nhau, nhưng chưa cho thấy điều này gây ra điều kia. Những thứ khác cũng ảnh hưởng tới giấc ngủ.',
            },
            { rule: 'unlike', re: 'giả định|luyện tập|bịa|thực hành', say: 'Hãy nói rõ đây là số liệu giả định, để không ai tưởng là kết quả thật.' },
            { rule: 'unlike', re: '\\d', say: 'Chưa thấy con số nào. Người đọc cần biết hai nhóm khác nhau bao nhiêu.' },
            { rule: 'short', least: 15, say: 'Mới có {word} chữ. Thêm xu hướng, sự khác nhau và giới hạn.' },
          ],
          good: 'Không thấy lỗi thường gặp. Đọc lại xem một bạn chưa xem biểu đồ có hiểu không.',
          sample: {
            text: 'Trong bộ số liệu giả định gồm 12 học sinh, tỷ lệ ngủ kém là 50% ở nhóm dùng mạng xã hội từ 60 phút trở lên mỗi ngày và 16,7% ở nhóm dùng dưới 60 phút mỗi ngày. Nhóm dùng lâu hơn có tỷ lệ ngủ kém cao hơn, nhưng số liệu này chưa cho biết nguyên nhân. Mẫu quá nhỏ để khái quát kết quả cho các học sinh khác.',
            why: 'Có số của cả hai nhóm, nói rõ số liệu giả định, và nêu giới hạn.',
          },
        },
      ],
    },
  ],
  piece: {
    title: 'Phiếu phân tích dữ liệu',
    name: { text: 'Phân tích giấc ngủ' },
    rows: [
      { label: 'Diễn giải của mình', of: ['interpretation'] },
      { label: 'Các phép tính trên số liệu giả định', of: ['sheet'] },
      { label: 'Biểu đồ của mình', of: ['chart'] },
      { label: 'So sánh hai nhóm', of: ['groups'] },
      { label: 'β dương trong Table 2 nghĩa là', of: ['beta'] },
    ],
  },
  close: 'Tính đúng là một việc, nói đúng điều con số cho phép là việc khác.',
};
export default mission;
