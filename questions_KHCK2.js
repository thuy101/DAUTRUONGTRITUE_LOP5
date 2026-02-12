// Cấu hình đề thi Khoa học lớp 5 - Cuối HK2
const EXAM_CONFIG_KH = { 
    C1: 15, 
    N: 5   
};

const questionBank_KH = [
    // --- CÂU HỎI TRẮC NGHIỆM (C1) ---
    {
        id: 'kh_01',
        type: 'C1',
        text: 'Hỗn hợp nào dưới đây được gọi là dung dịch?',
        options: [
            'Nước muối',
            'Nước bột sắn dây (khuấy sống)',
            'Nước và dầu ăn',
            'Nước và cát'
        ],
        correctAnswer: 'Nước muối' // Dựa trên nội dung ôn tập về hỗn hợp và dung dịch
    },
    {
        id: 'kh_02',
        type: 'C1',
        text: 'Sự biến đổi hóa học là gì?',
        options: [
            'Sự biến đổi từ chất này thành chất khác.',
            'Sự thay đổi hình dáng của chất.',
            'Sự trộn lẫn các chất mà không tạo chất mới.',
            'Sự di chuyển của các phân tử chất.'
        ],
        correctAnswer: 'Sự biến đổi từ chất này thành chất khác.'
    },
    {
        id: 'kh_03',
        type: 'C1',
        text: 'Nguồn năng lượng nào dưới đây là năng lượng sạch, không gây ô nhiễm môi trường?',
        options: [
            'Năng lượng than đá',
            'Năng lượng dầu mỏ',
            'Năng lượng mặt trời',
            'Năng lượng khí đốt'
        ],
        correctAnswer: 'Năng lượng mặt trời'
    },
    {
        id: 'kh_04',
        type: 'C1',
        text: 'Cơ quan sinh sản của thực vật có hoa là:',
        options: [
            'Rễ',
            'Thân',
            'Lá',
            'Hoa'
        ],
        correctAnswer: 'Hoa'
    },
    {
        id: 'kh_05',
        type: 'C1',
        text: 'Động vật nào dưới đây đẻ con?',
        options: [
            'Chim câu',
            'Cá vàng',
            'Bò',
            'Bướm'
        ],
        correctAnswer: 'Bò'
    },
    {
        id: 'kh_06',
        type: 'C1',
        text: 'Hiện tượng đầu nhụy nhận được những hạt phấn gọi là gì?',
        options: [
            'Sự thụ tinh',
            'Sự thụ phấn',
            'Sự nảy mầm',
            'Sự phát tán'
        ],
        correctAnswer: 'Sự thụ phấn'
    },

    // --- CÂU HỎI NỐI CẶP / ĐÚNG SAI (N) ---
    {
        id: 'kh_n01',
        type: 'N',
        text: 'Nối các hiện tượng sau với loại biến đổi tương ứng:',
        pairs: [
            {
                left: 'Cho đường vào nước khuấy tan thành nước đường',
                right: 'Biến đổi vật lý'
            },
            {
                left: 'Cho đường vào chảo đun nóng đến khi cháy đen',
                right: 'Biến đổi hóa học'
            },
            {
                left: 'Đinh sắt để lâu ngày ngoài trời bị gỉ',
                right: 'Biến đổi hóa học'
            },
            {
                left: 'Vắt chanh vào nước rau muống luộc làm nước đổi màu',
                right: 'Biến đổi hóa học'
            }
        ]
    },
    {
        id: 'kh_n02',
        type: 'N',
        text: 'Nối tên các con vật với hình thức sinh sản phù hợp:',
        pairs: [
            { left: 'Thằn lằn, Gà, Ếch', right: 'Đẻ trứng' },
            { left: 'Chó, Lợn, Khỉ', right: 'Đẻ con' },
            { left: 'Cá vàng, Tôm, Ruồi', right: 'Đẻ trứng' }
        ]
    },
    {
        id: 'kh_n03',
        type: 'N',
        text: 'Đánh dấu Đúng hoặc Sai cho các hành động sử dụng năng lượng:',
        pairs: [
            {
                left: 'Ra khỏi phòng không tắt đèn, quạt để tiết kiệm thời gian.',
                right: 'Sai'
            },
            {
                left: 'Sử dụng bếp đun cải tiến để tiết kiệm củi, chất đốt.',
                right: 'Đúng'
            },
            {
                left: 'Tận dụng ánh sáng tự nhiên thay vì dùng đèn vào ban ngày.',
                right: 'Đúng'
            }
        ]
    }
];