// Cấu hình đề thi Công nghệ lớp 5 - Cuối HK2
const EXAM_CONFIG_CN = { 
    C1: 10, 
    N: 3   
};

const questionBank_CN = [
    // --- CÂU HỎI TRẮC NGHIỆM (C1) ---
    {
        id: 'cn_01',
        type: 'C1',
        text: 'Bước thứ nhất trong quy trình thiết kế sản phẩm công nghệ là gì?',
        options: [
            'Vẽ phác thảo sản phẩm.',
            'Hình thành ý tưởng về sản phẩm.',
            'Lựa chọn vật liệu và dụng cụ.',
            'Làm sản phẩm mẫu.'
        ],
        correctAnswer: 'Hình thành ý tưởng về sản phẩm.'
    },
    {
        id: 'cn_02',
        type: 'C1',
        text: 'Trước khi thực hiện làm sản phẩm công nghệ, chúng ta cần làm gì?',
        options: [
            'Chuẩn bị vật liệu và dụng cụ.',
            'Làm sản phẩm mẫu.',
            'Đánh giá sản phẩm.',
            'Báo cáo dự án.'
        ],
        correctAnswer: 'Chuẩn bị vật liệu và dụng cụ.'
    },
    {
        id: 'cn_03',
        type: 'C1',
        text: 'Sử dụng mô hình điện mặt trời giúp chúng ta:',
        options: [
            'Tiết kiệm điện năng.',
            'Bảo vệ môi trường.',
            'Cả hai ý trên đều đúng.',
            'Cả hai ý trên đều sai.'
        ],
        correctAnswer: 'Cả hai ý trên đều đúng.'
    },
    {
        id: 'cn_04',
        type: 'C1',
        text: 'Khi lắp ráp mô hình điện mặt trời, tấm pin mặt trời có tác dụng gì?',
        options: [
            'Tạo ra gió.',
            'Chuyển đổi ánh sáng thành điện năng.',
            'Làm đẹp cho mô hình.',
            'Lưu trữ nước.'
        ],
        correctAnswer: 'Chuyển đổi ánh sáng thành điện năng.'
    },
    {
        id: 'cn_05',
        type: 'C1',
        text: 'Trong quy trình thiết kế, việc "vẽ phác thảo" giúp ích gì?',
        options: [
            'Để bán sản phẩm.',
            'Để hình dung rõ hơn về hình dáng, cấu tạo sản phẩm.',
            'Để thay thế cho việc làm sản phẩm mẫu.',
            'Không có tác dụng gì.'
        ],
        correctAnswer: 'Để hình dung rõ hơn về hình dáng, cấu tạo sản phẩm.'
    },
    {
        id: 'cn_06',
        type: 'C1',
        text: 'Vật liệu nào sau đây thường được dùng để làm mô hình nhà đồ chơi đơn giản?',
        options: [
            'Sắt, thép.',
            'Bìa các-tông, que kem, tre.',
            'Bê tông.',
            'Kính cường lực.'
        ],
        correctAnswer: 'Bìa các-tông, que kem, tre.'
    },
    {
        id: 'cn_07',
        type: 'C1',
        text: 'Khi sử dụng các dụng cụ như kéo, dao rọc giấy, em cần chú ý điều gì?',
        options: [
            'Đùa nghịch khi đang cầm dụng cụ.',
            'Sử dụng cẩn thận để tránh gây thương tích.',
            'Cắt vào bất cứ vật gì mình thích.',
            'Không cần quan tâm vì chúng không nguy hiểm.'
        ],
        correctAnswer: 'Sử dụng cẩn thận để tránh gây thương tích.'
    },

    // --- CÂU HỎI ĐÚNG/SAI & NỐI CẶP (N) ---
    {
        id: 'cn_n01',
        type: 'N',
        text: 'Đánh dấu Đúng hoặc Sai cho các phát biểu về quy trình thiết kế:',
        pairs: [
            {
                left: 'Bước cuối cùng của thiết kế là đánh giá và hoàn thiện sản phẩm.',
                right: 'Đúng'
            },
            {
                left: 'Có thể làm sản phẩm mẫu trước khi có ý tưởng.',
                right: 'Sai'
            },
            {
                left: 'Vật liệu tái chế giúp bảo vệ môi trường và tiết kiệm chi phí.',
                right: 'Đúng'
            }
        ]
    },
    {
        id: 'cn_n02',
        type: 'N',
        text: 'Nối các bộ phận của mô hình điện mặt trời với chức năng tương ứng:',
        pairs: [
            {
                left: 'Tấm pin mặt trời',
                right: 'Hấp thụ ánh sáng tạo ra dòng điện'
            },
            {
                left: 'Mô tơ (Động cơ)',
                right: 'Chuyển điện năng thành cơ năng làm quay cánh quạt'
            },
            {
                left: 'Dây dẫn',
                right: 'Truyền dẫn dòng điện trong mạch'
            }
        ]
    }
];