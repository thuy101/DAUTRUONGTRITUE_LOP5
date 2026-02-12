// Cấu hình đề thi Lịch sử & Địa lý lớp 5 - Cuối HK2
const EXAM_CONFIG_LSDL = { 
    C1: 10, // Trắc nghiệm
    N: 4    // Nối cặp/Đúng sai
};

const questionBank_LSDL = [
    // --- PHẦN LỊCH SỬ ---
    {
        id: 'ls_01',
        type: 'C1',
        text: 'Hiệp định Pa-ri về Việt Nam được ký kết vào thời gian nào?',
        options: [
            'Ngày 27/01/1973',
            'Ngày 30/04/1975',
            'Ngày 19/05/1959',
            'Ngày 21/07/1954'
        ],
        correctAnswer: 'Ngày 27/01/1973'
    },
    {
        id: 'ls_02',
        type: 'C1',
        text: 'Sự kiện nào đánh dấu bước ngoặt quyết định đưa cuộc kháng chiến chống Mỹ đến thắng lợi hoàn toàn?',
        options: [
            'Chiến thắng Điện Biên Phủ trên không.',
            'Chiến dịch Hồ Chí Minh lịch sử.',
            'Phong trào Đồng Khởi.',
            'Lễ ký kết Hiệp định Pa-ri.'
        ],
        correctAnswer: 'Chiến dịch Hồ Chí Minh lịch sử'
    },
    {
        id: 'ls_03',
        type: 'C1',
        text: 'Ngày tổng tuyển cử bầu Quốc hội chung cho cả nước (Khóa VI) là ngày nào?',
        options: [
            'Ngày 30/04/1975',
            'Ngày 25/04/1976',
            'Ngày 02/07/1976',
            'Ngày 19/08/1945'
        ],
        correctAnswer: 'Ngày 25/04/1976'
    },

    // --- PHẦN ĐỊA LÝ ---
    {
        id: 'dl_01',
        type: 'C1',
        text: 'Châu lục nào có diện tích lớn nhất thế giới?',
        options: [
            'Châu Phi',
            'Châu Mỹ',
            'Châu Âu',
            'Châu Á'
        ],
        correctAnswer: 'Châu Á'
    },
    {
        id: 'dl_02',
        type: 'C1',
        text: 'Đặc điểm khí hậu của Châu Phi là gì?',
        options: [
            'Ôn hòa, đủ bốn mùa.',
            'Nóng và khô bậc nhất thế giới.',
            'Lạnh quanh năm.',
            'Nóng ẩm mưa nhiều.'
        ],
        correctAnswer: 'Nóng và khô bậc nhất thế giới'
    },
    {
        id: 'dl_03',
        type: 'C1',
        text: 'Châu lục nào nằm ở vùng cực Nam của Trái Đất và không có dân cư sinh sống thường xuyên?',
        options: [
            'Châu Đại Dương',
            'Châu Nam Cực',
            'Châu Mỹ',
            'Châu Âu'
        ],
        correctAnswer: 'Châu Nam Cực'
    },

    // --- CÂU HỎI NỐI CẶP / ĐÚNG SAO (N) ---
    {
        id: 'lsdl_n01',
        type: 'N',
        text: 'Nối tên quốc gia/địa danh với thông tin tương ứng:',
        pairs: [
            { left: 'Liên Xô', right: 'Giúp ta xây dựng Nhà máy Thủy điện Hòa Bình' },
            { left: 'Dinh Độc Lập', right: 'Nơi xe tăng quân giải phóng húc đổ cổng ngày 30/4/1975' },
            { left: 'Sông Mê Công', right: 'Con sông lớn chảy qua nhiều nước châu Á' },
            { left: 'Hoa Kỳ', right: 'Nằm ở Bắc Mỹ, có nền kinh tế phát triển nhất thế giới' }
        ]
    },
    {
        id: 'lsdl_n02',
        type: 'N',
        text: 'Đánh dấu Đúng hoặc Sai cho các đặc điểm địa lý:',
        pairs: [
            { left: 'Châu Âu nằm ở phía Tây châu Á.', right: 'Đúng' },
            { left: 'Châu Đại Dương là châu lục có diện tích lớn nhất.', right: 'Sai' },
            { left: 'Đa số dân cư châu Âu là người da trắng.', right: 'Đúng' },
            { left: 'Châu Mỹ nằm ở nửa cầu Đông.', right: 'Sai' }
        ]
    }
];