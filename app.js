(() => {
  'use strict';

  /* =========================================================
     1. VERIFIED CHAT DATA (33,252 MESSAGES · 26/09 → 12/12)
     ========================================================= */
  const HOURLY_DATA = [
    { h: 0, count: 995, note: 'Thức qua nửa đêm (31/10 giải câu đố, 04/12 xin ôm chữa lành & 07/12 chờ Quỳnh đi concert về).' },
    { h: 1, count: 258, note: 'Những đêm khó ngủ hoặc thức muộn tâm sự nhẹ trước khi tắt đèn.' },
    { h: 2, count: 8, note: 'Thức chạy deadline hoặc 02h44 ngày 09/12 gửi voice thì thầm “meomeo”.' },
    { h: 3, count: 5, note: '3h21 sáng ngày 26/11 Quỳnh mất ngủ tỉnh giấc nhắn chúc An ngủ ngon.' },
    { h: 4, count: 302, note: '4h–4h30 sáng: cuộc gọi đánh thức đầu tiên ngày 02/11 cho Quỳnh ôn thi.' },
    { h: 5, count: 1125, note: 'Khung giờ huyền thoại: gọi đại ca dậy lúc 5h sáng & dặn mặc ấm.' },
    { h: 6, count: 1040, note: '6h sáng qua hẻm đón nhau đi học, giữ “chuỗi đi xe” mỗi ngày.' },
    { h: 7, count: 577, note: 'Tới trường, dặn nhau ăn sáng và 07h22 ngày 04/12 mang áo khoác sang 12A1.' },
    { h: 8, count: 808, note: 'Tranh thủ nhắn trêu nhau giữa giờ giải lao hoặc tiết trống ở trường.' },
    { h: 9, count: 639, note: 'Ra chơi chạy sang dãy đối diện nhìn Quỳnh một chút rồi lại chạy về lớp.' },
    { h: 10, count: 569, note: 'Hỏi thăm bài vở và nhắc nhau đừng bỏ bữa trưa.' },
    { h: 11, count: 666, note: 'Canh giờ tan tiết 5, hẹn đứng yên ở dãy quen để đèo nhau về.' },
    { h: 12, count: 2801, note: 'Đỉnh trưa: tan học về tới nhà, vừa ăn trưa vừa kể đủ thứ chuyện trên lớp.' },
    { h: 13, count: 2074, note: 'Chuyện trưa trước giờ ngủ: nhớ nhắc Quỳnh uống canxi trước 13:00!' },
    { h: 14, count: 903, note: 'Chuẩn bị lên phòng STEM hoặc đi học thêm buổi chiều.' },
    { h: 15, count: 1205, note: '15h40 ngày 08/11: suất chiếu “Bò sữa bay” dưới cơn mưa First Date.' },
    { h: 16, count: 1924, note: 'Tan ca chiều, ghé STEM gặp nhau 15 phút (nhưng hôm nào cũng ráng ghé).' },
    { h: 17, count: 1686, note: '17h19 ngày 26/09: tin nhắn đầu tiên Quỳnh hỏi An đề cast Ban Ro.' },
    { h: 18, count: 2039, note: '18h18 ngày 01/11: khoảnh khắc An lấy hết can đảm ngỏ ý tìm hiểu Quỳnh.' },
    { h: 19, count: 3289, note: 'Giờ cao điểm 19h: sau bữa tối vừa học bài, kể chuyện cả ngày vừa chuẩn bị đi dạo.' },
    { h: 20, count: 3187, note: '20h tối: tan học thêm, đi dạo hẻm Ngô Mây & nhắn không muốn dứt.' },
    { h: 21, count: 2845, note: 'Giờ vàng đi dạo (21h00), học Google Meet cùng nhau & đố chữ.' },
    { h: 22, count: 2662, note: 'Khuya lắng xuống: tâm sự thật lòng, nghe voice & chúc ngủ ngon.' },
    { h: 23, count: 1645, note: '23h04 ngày 06/11: xác nhận TRUE! Kèm lời chúc kèm 🐄💗 mỗi đêm.' }
  ];

  const STREAK_DATA = [
    { d: '30/10', c: 545, m: 'Đêm Quỳnh tung câu đố “có 1 chị 12 thích An:) / Hoặc ko:)”.' },
    { d: '31/10', c: 497, m: '“Xa tận chân trời, gần ngay trước mắt”, câu đố chính thức lộ đáp án.' },
    { d: '01/11', c: 977, m: '18h18: An ngỏ ý tìm hiểu thử & xin phép gọi Quỳnh dậy 4h30 sáng.' },
    { d: '02/11', c: 870, m: 'Cuộc gọi 4h37 đầu tiên & đêm Quỳnh mở lòng kể về sức khỏe.' },
    { d: '03/11', c: 1050, m: 'MỐC VÀNG: Ngày bắt đầu tìm hiểu! “Sáng h Quỳnh cứ spam hnay trời đẹp”.' },
    { d: '04/11', c: 1171, m: 'Giải mã note “ôi mất rìu”, lập chuỗi đi xe & phát hiện sinh nhật 03/09.' },
    { d: '05/11', c: 682, m: 'Quỳnh tựa vai An ngủ trên xe, An đoán trúng má lúm bên trái.' },
    { d: '06/11', c: 1489, m: 'KỶ LỤC 1.489 TIN: Đêm 23h04 xác nhận TRUE, “cái ôm là câu trả lời”.' },
    { d: '07/11', c: 941, m: '00h02: Lời nhắn “💗iu ạ” đầu tiên & chốt kèo xem Bò sữa bay.' },
    { d: '08/11', c: 623, m: 'First Date mưa bão ở Starlight (15h40), ba mẹ An đều nhìn thấy Quỳnh.' },
    { d: '09/11', c: 805, m: 'Xe cán đinh sáng mùng 1, đêm tâm sự áp lực lớp 12 rất sâu.' },
    { d: '10/11', c: 602, m: 'Tròn 1 tuần tìm hiểu, Quỳnh vẫn tranh thủ ghé STEM 15 phút.' },
    { d: '11/11', c: 442, m: 'Quỳnh mang dù sang dãy D: “Hôm nay biết tình yêu là chiếc ô nghiêng”.' },
    { d: '12/11', c: 524, m: 'An đổi mật khẩu máy thành 909030 (đảo ngược 03/09/2009).' },
    { d: '13/11', c: 484, m: 'An tựa vai Quỳnh ở STEM được xoa đầu, rồi giao acc Gemini “1 ngoại lệ”.' },
    { d: '14/11', c: 633, m: 'Quỳnh dỗ An khóc & cam kết không bao giờ xem đây là “trải nghiệm”.' },
    { d: '15/11', c: 230, m: 'Lần đầu An cắt gáy sau 3 năm theo ý Quỳnh: “Mẹ nói ko nghe / Gái nói thì cạo vội”.' },
    { d: '16/11', c: 585, m: '21h09: Quỳnh rủ An ra biển ngồi xíu để cùng chữa lành.' },
    { d: '17/11', c: 606, m: 'Ghi chú Quỳnh ghét Phở Nam, kể lại duyên từ lúc cast Ban Robotics.' },
    { d: '18/11', c: 512, m: 'Quỳnh mất 15 phút chọn nhạc Note đôi, ảnh An cười làm Quỳnh “dặm bùa”.' },
    { d: '19/11', c: 587, m: 'Quà 19/11 đầu tiên Quỳnh tự vẽ thiệp mặt trước, squishy & đi dạo tối.' },
    { d: '20/11', c: 1008, m: 'Hộp nhỏ đựng huy hiệu đoàn & con bò đeo cặp, tối đi dạo mưa nhẹ.' },
    { d: '21/11', c: 716, m: 'Quỳnh mặc áo mưa cá sấu, An lo tay áo ướt & cái ôm từ đằng trước đầu tiên.' },
    { d: '22/11', c: 782, m: 'Học Google Meet lần đầu (21h13), chốt lại mốc 03/11 thiêng liêng.' },
    { d: '23/11', c: 1298, m: 'Quỳnh mang cao gót trầy chân, đi dạo ngõ Big C rồi bàn xưng hô tương lai.' },
    { d: '24/11', c: 1175, m: 'Học bài ở quán Một nơi: An để ý Quỳnh uống nửa ly & Quỳnh tăng lên 38kg.' },
    { d: '25/11', c: 756, m: 'Quỳnh đột ngột đau đầu mờ mắt, An làm hộ 29 móc khóa Canva trong 25 phút.' },
    { d: '26/11', c: 1318, m: 'Đặt daily task ăn sáng.' },
    { d: '27/11', c: 1023, m: 'Chiều đi mưa về đan tay thật chặt, lần đầu An kẹp tóc cho Quỳnh.' },
    { d: '28/11', c: 1090, m: 'Quỳnh nghe voice sáng của An, dọa “chặt chân” nếu chạy xe ngập nước.' },
    { d: '29/11', c: 1274, m: 'Chốt 3 daily task, phát hiện quy ước ngược 🐄💗 và 💗🐄.' },
    { d: '30/11', c: 677, m: 'Cái ôm 2 giây (“hối hận rồi Ronaldo”) & Quỳnh tag An trên recap tháng 11.' },
    { d: '01/12', c: 604, m: '21h30: Quỳnh hỏi trúng phóc “10/12 hả 🙄” & kể thích cẩm tú cầu, capybara.' },
    { d: '02/12', c: 855, m: 'Nghe nhạc “In love” / “Lễ Đường”, tâm sự thật sâu về tương lai.' },
    { d: '03/12', c: 888, m: 'Ăn trưa bánh canh, áo mưa Capybara & tối Quỳnh nói “muốn chạy vào lòng ai đó”.' },
    { d: '04/12', c: 581, m: 'Quỳnh sốt lạnh mặc áo khoác của An, tối được ôm chữa lành & rcm “Từ bao giờ”.' },
    { d: '05/12', c: 696, m: 'Quỳnh tự giác uống thuốc sáng, cô An xem ảnh khen duyệt & đêm hỏi “khi nào đổi thành Bồ e”.' },
    { d: '06/12', c: 721, m: 'Chạy KHKT mệt lả được Quỳnh giục về nghỉ, tối Quỳnh đi coi concert còn An thức chờ nhắn tin về an toàn.' },
    { d: '07/12', c: 1035, m: 'Hơn 1.000 tin từ đêm 0h29 chờ Quỳnh về nhà tới ngày thi KHKT kẹt đường, tối Quỳnh kể thích “Chờ chút” & “Cứ thế”.' },
    { d: '08/12', c: 475, m: 'Chiều ở STEM Quỳnh lần đầu nằm tựa vào lòng An ngủ, nghe tim An đập khá nhanh mà tưởng tiếng gió.' },
    { d: '09/12', c: 606, m: 'Voice 2h44 sáng, Quỳnh bảo tỏ tình “phải vấp vấp run run mới thật” & đêm 23h55 dặn An bỏ bớt kính ngữ.' },
    { d: '10/12', c: 484, m: 'Khám ra viêm xoang nên giao nhiệm vụ nhắc mặc áo khoác, trêu An “vỡ kế hoạch” 10/12.' },
    { d: '11/12', c: null, m: 'Đếm ngược ngày cuối trước khi chốt kèo 12/12.' },
    { d: '12/12', c: null, m: 'Ngày 12/12: hai con số chẵn đứng cạnh nhau.' }
  ];

  const MILESTONES = [
    {
      id: 'm01',
      date: '02/08/2026',
      time: 'Sinh nhật chị Leo',
      category: 'origin',
      highlight: false,
      tag: 'Lần đầu gặp mặt',
      title: 'Cuốc xe đầu tiên ngày 02/08 & cảm giác run đến lạ',
      summary: 'Hôm sinh nhật chị Leo, hai đứa lần đầu gặp nhau và đèo nhau trên xe. Lúc đó An run và chạy xe cẩn thận hết mức, mà mãi về sau hai đứa mới kể lại cho nhau nghe.',
      messages: [
        { s: 'Q', t: '26/11 · 22:56', text: 'Ngày 2/8:) / Chị ms coi trên tấm ptb:)', react: '💗' },
        { s: 'A', t: '29/11 · 00:18', text: 'em đâu bt sao em lại thích chị đâu, như bị cảm nắng á' }
      ]
    },
    {
      id: 'm02',
      date: '26/09/2026',
      time: '17:19 – 18:55',
      category: 'origin',
      highlight: false,
      tag: 'Tin nhắn đầu tiên',
      title: 'Hai chữ “VEXCODE VR” mở đầu 33.252 tin nhắn',
      summary: 'Quỳnh nhắn hỏi đề cast Ban Robotics trên web gì để tìm hiểu sơ, còn An khi đó trả lời đúng 2 chữ khô khan chuẩn dân kỹ thuật.',
      messages: [
        { s: 'Q', t: '17:19', text: 'Em ơi / Bên ban Ro / Cast bài jz' },
        { s: 'Q', t: '18:22', text: 'Để chị tìm hỉu sơ cái web 🤡 / Nghe nói đề khó là t rén r:)' },
        { s: 'A', t: '18:48', text: 'VEXCODE VR' },
        { s: 'Q', t: '18:55', text: 'À oke c cảm ơn', react: '💗' }
      ]
    },
    {
      id: 'm03',
      date: '28/09/2026',
      time: '08:05 – 19:26',
      category: 'origin',
      highlight: false,
      tag: 'Phá băng',
      title: 'Cây bút chì Muji “2 triệu” & đề cast toàn số 0',
      summary: 'Quỳnh nhờ tìm cây bút chì Muji mua 29k nhưng tiền bay vô Sài Gòn 2 triệu, xong cà khịa đề cast O,T,T,F,F,S,S,E và câu con mã chữ N của An.',
      messages: [
        { s: 'Q', t: '13:50', text: 'Cây bút 29k tiền bay vô SG 2 triệu:)' },
        { s: 'Q', t: '19:20', text: 'Cái O,T,T,F,F,S,S,E á m / T đúng wow' },
        { s: 'Q', t: '19:22', text: 'Cái câu con mã t còn ko thèm đọc 😇' },
        { s: 'A', t: '19:23', text: 'Chữ / N / Á' }
      ]
    },
    {
      id: 'm04',
      date: '30/09/2026',
      time: '19:33',
      category: 'origin',
      highlight: false,
      tag: 'Lần đầu gọi tên',
      title: 'Lần đầu tiên Quỳnh gọi An là “An An”',
      summary: 'Chỉ hai tiếng “An An” lúc 19h33 tối hôm đó cũng đủ làm cuộc trò chuyện giữa hai đứa thân thiết và mềm mại hẳn ra.',
      messages: [
        { s: 'Q', t: '19:33', text: 'An An' },
        { s: 'A', t: '19:33', text: 'Sao á chị' }
      ]
    },
    {
      id: 'm05',
      date: '21/10/2026',
      time: '18:40 – 19:08',
      category: 'origin',
      highlight: false,
      tag: 'Màu phim',
      title: 'Tấm ảnh 10 điểm chỉnh màu phim & lời khen đầu tiên',
      summary: 'Bình thường An rất ngại chụp ảnh cho người khác, nhưng chụp cho Quỳnh thì cố hết sức. Quỳnh chỉnh lại màu phim rồi khen An đẹp trai và tươi tắn.',
      messages: [
        { s: 'Q', t: '18:40', text: '10 đỉmmmmm / Tấm này xinh mà' },
        { s: 'Q', t: '18:55', text: 'Màu phim / Chị thấy ổn hơn' },
        { s: 'A', t: '19:05', text: 'Mẫu ảnh thì đẹp chỉ có đứa chụp xâú thui' },
        { s: 'Q', t: '19:08', text: ':))) ủa nhìn e cx đẹp trai và tươi tắn mà:)' }
      ]
    },
    {
      id: 'm06',
      date: '26/10 – 27/10',
      time: '21:47 & 05:57',
      category: 'origin',
      highlight: false,
      tag: 'Sáng mưa ăn súp',
      title: 'Địa chỉ 85/44 Hoàng Văn Thụ',
      summary: 'Quỳnh quay “vòng quay quyết định số phận” chứng minh vận hành liêm chính, bắt con bò ra đầu hẻm cạnh Phú Tài để sáng mưa đi ăn súp đối diện chùa Minh Tịnh.',
      messages: [
        { s: 'Q', t: '26/10 · 21:50', text: 'Chị vận hành liêm chính / Ko phải nhà cái / Ý trời / Bò ra đi bé' },
        { s: 'A', t: '27/10 · 05:57', text: '85/44 Hoàng Văn Thụ nha' }
      ]
    },
    {
      id: 'm07',
      date: '30/10 → 31/10',
      time: '20:27 → 21:18',
      category: 'spark',
      highlight: false,
      tag: 'Câu đố huyền thoại',
      title: '“Xa tận chân trời, gần ngay trước mắt”',
      summary: 'Gần 24 tiếng thức xuyên nửa đêm giải đố “có 1 Quỳnh lớp 12 thích An”. An đoán trúng từ lần thứ 2–3 mà Quỳnh cứ chối đến khi tự bật cười nhận luôn.',
      messages: [
        { s: 'Q', t: '30/10 · 20:27', text: 'Còn chị bíc có 1 chị 12 thích em:) / Hoặc ko:)' },
        { s: 'Q', t: '31/10 · 00:23', text: 'Xa tận chân trời / Gần ngay trc mắt' },
        { s: 'A', t: '31/10 · 20:47', text: 'Chị hả / 💥' },
        { s: 'Q', t: '31/10 · 21:18', text: 'Tính chối nx mà thấy m đoán cực quá chị bcuoi' }
      ]
    },
    {
      id: 'm08',
      date: '01/11/2026',
      time: '18:18 – 22:21',
      category: 'spark',
      highlight: false,
      tag: 'Ngỏ ý tìm hiểu',
      title: 'Sau cú “đá note”, An lấy hết can đảm nói thật lòng',
      summary: 'Thức suy nghĩ tới 1–2h sáng, cuối cùng An nhắn rõ ràng mong muốn tìm hiểu Quỳnh và nhận luôn nhiệm vụ đầu tiên: 4h30 sáng gọi Quỳnh dậy ôn thi.',
      messages: [
        { s: 'A', t: '18:18', text: 'Hok thực ra là, em tính nói em muốn tìm hiểu thử thui nma nếu chị hok muốn thì thui quay lại chị em thân thiết, do qua giờ em cũng có suy nghĩ gì gì đó đó á k bt' },
        { s: 'Q', t: '18:19', text: 'Có vẻ cái này nên ns trực tiếp / Chị ko thích nói mấy này qua tn' },
        { s: 'Q', t: '22:20', text: 'òa z 4h30 gọi chị dậy nha' }
      ]
    },
    {
      id: 'm09',
      date: '02/11/2026',
      time: '04:37 & 19:18',
      category: 'spark',
      highlight: false,
      tag: 'Niềm tin đầu tiên',
      title: 'Cuộc gọi 4h37 sáng & đêm Quỳnh mở lòng về căn bệnh',
      summary: 'Quỳnh mặc áo mưa vô hẻm đón An đi thi, rồi buổi tối tin tưởng kể An nghe về chứng rối loạn lo âu dạng cơ thể của Quỳnh.',
      messages: [
        { s: 'A', t: '19:23', text: 'chị còn giữ tinh thần lạc quan yêu đời z mà em thấy siu nể chị rùi á' },
        { s: 'A', t: '21:28', text: 'Thích đi với chị hơn🐄' }
      ]
    },
    {
      id: 'm10',
      date: '03/11/2026',
      time: 'Cả ngày · 1.050 tin',
      category: 'spark',
      highlight: true,
      tag: 'MỐC VÀNG · TÌM HIỂU',
      title: 'Ngày 03/11: Ngày chính thức bắt đầu tìm hiểu nhau',
      summary: 'Ngoài trời mưa to mà Quỳnh cứ nhắn bạn “hôm nay trời đẹp”, nhắc An đi chậm hơn vì chân Quỳnh không dài bằng chân An, và bật mí thích được gọi là Bắp.',
      messages: [
        { s: 'Q', t: '13:44', text: 'Ý là bx sau đi vs chị, e đi chậm hơn xíu đk:) chân chị kco dài đc như chấn e 😡', react: '💗' },
        { s: 'Q', t: '16:01', text: 'sáng h chị cứ spam vs b chị là hnay trời đẹp:)' },
        { s: 'A', t: '16:14', text: 'Kiểu, điện thoại e giống kiểu trong đồng cỏ dại bỗng mộc một đoá hoa tươi ý', react: '💞' },
        { s: 'Q', t: '18:01', text: 'Kiểu chị thích đc gọi là Bắp lắm' }
      ]
    },
    {
      id: 'm11',
      date: '05/11/2026',
      time: '12:09 – 13:28',
      category: 'spark',
      highlight: false,
      tag: 'Gương chiếu hậu',
      title: 'Quỳnh ngủ gục trên vai An & bài kiểm tra má lúm bên trái',
      summary: 'Trên đường An chở về, Quỳnh tựa đầu ngủ ngon lành trên vai An. Về tới nơi Quỳnh thử dò bài xem An có nhớ má lúm nằm bên nào không, An trả lời trúng phóc “Bên trái”.',
      messages: [
        { s: 'A', t: '12:09', text: 'À nãy chị ngủ nhìn cute v😌🐄' },
        { s: 'Q', t: '12:37', text: 'Má lúm nằm bên nào?' },
        { s: 'A', t: '12:38', text: 'Bên trái' },
        { s: 'Q', t: '18:59', text: 'Sáng đi học chun zui mò 👉👈' }
      ]
    },
    {
      id: 'm12',
      date: '06/11/2026',
      time: '22:53 – 00:02',
      category: 'spark',
      highlight: true,
      tag: 'KỶ LỤC 1.489 TIN · TRUE',
      title: 'Đêm xác nhận TRUE: “Thật ra cái ôm là câu trả lời”',
      summary: 'Ngày nhắn nhiều nhất suốt 53 ngày. Quỳnh tiết lộ chưa từng ôm bạn khác giới nào khi ngồi sau xe, nên cái ôm eo hôm An ngỏ ý tìm hiểu chính là đáp án TRUE.',
      messages: [
        { s: 'Q', t: '22:53', text: 'chị đã từng ôm ai khác giới khi ngồi sau xe đâu?' },
        { s: 'Q', t: '23:04', text: 'thra cái ôm là câu trl:) / nhma t đã quên nói vs m rằng t chx ôm ai:)' },
        { s: 'A', t: '23:05', text: 'Yee vậy là True😘💗' },
        { s: 'A', t: '07/11 · 00:02', text: '💗iu ạ' }
      ]
    },
    {
      id: 'm13',
      date: '08/11/2026',
      time: 'Suất 15:40 · Starlight',
      category: 'closer',
      highlight: false,
      tag: 'First Date',
      title: 'Buổi hẹn hò đầu tiên giữa trời mưa: “Bò sữa bay”',
      summary: 'Mưa bão từ lúc Quỳnh vừa đánh xong lớp nền, hai đứa vẫn đi xem Bò sữa bay cùng nhau. Tối đưa Quỳnh về, cả ba và mẹ An đều thấy Quỳnh đứng trước cửa.',
      messages: [
        { s: 'Q', t: '07/11 · 20:45', text: 'Chị muốn coi Bò sữa bay:) / Tại chị muốn coi con bò bay:)' },
        { s: 'Q', t: '07/11 · 23:28', text: 'Mai An An có muốn đc công khai trên locket KQ khum 😏' },
        { s: 'Q', t: '08/11 · 15:15', text: 'Giờ qua' }
      ]
    },
    {
      id: 'm14',
      date: '11/11/2026',
      time: '12:52 – 22:35',
      category: 'closer',
      highlight: false,
      tag: 'Chiếc ô nghiêng',
      title: 'Lần đầu Quỳnh biết “tình yêu là chiếc ô nghiêng” là gì',
      summary: 'Trưa mưa Quỳnh mang dù qua dãy D đón An, còn tối đó An hứa làm “thùng rác cảm xúc” để Quỳnh trút bớt mệt mỏi. Đêm hôm sau (12/11), An đổi mật khẩu máy thành 909030.',
      messages: [
        { s: 'Q', t: '12:52', text: ':))) oke hnay t đã biết tình yêu là chiếc ô nghiêng là cái gì' },
        { s: 'Q', t: '12:55', text: 'Thì lần đầu đc khác giới che mà ko ướt:)' },
        { s: 'A', t: '22:32', text: 'Th quen e r xả bớt cx đc chị, e là cái thùng rác cảm xúc 😇' }
      ]
    },
    {
      id: 'm15',
      date: '13/11 – 15/11',
      time: 'Chiều STEM & 22:55',
      category: 'closer',
      highlight: false,
      tag: '1 ngoại lệ duy nhất',
      title: 'Tựa vai xoa đầu, lời hứa đêm 14/11 & cắt gáy sau 3 năm',
      summary: 'Quỳnh vốn ghét ai đụng vào tóc nhưng lại xoa đầu cho An ở STEM. An giao tài khoản chính cho “1 ngoại lệ duy nhất” và lần đầu cắt gáy sau 3 năm theo ý Quỳnh.',
      messages: [
        { s: 'A', t: '13/11 · 22:22', text: 'Tin ngoại lệ hoi / 1 duy nhất' },
        { s: 'Q', t: '14/11 · 22:55', text: 'Cái này chị để thời gian trả lời nhé, và để tôn trọng e thì từ hnay chị sẽ ko nhắc tới việc "xem mqh này như trải nghiệm hay tới đâu thì tới"🫰🏻💗', react: '💗' },
        { s: 'Q', t: '15/11 · 11:22', text: 'Kiểu mẹ nói ko nghe / Gái nói thì cạo vội' }
      ]
    },
    {
      id: 'm16',
      date: '16/11 – 22/11',
      time: '19/11, 21/11 & 22/11',
      category: 'closer',
      highlight: false,
      tag: 'Quà 19/11 & Meet',
      title: 'Hộp quà 19/11 & chiếc Google Meet đầu tiên',
      summary: 'Quỳnh quan sát 1 tuần để tặng squishy, huy hiệu đoàn và con bò. Chiều mưa 21/11 An chạy lại kiểm tra tay áo ướt rồi được nhận cái ôm từ đằng trước đầu tiên.',
      messages: [
        { s: 'Q', t: '19/11 · 19:15', text: 'E là ng đầu tiên đc chị des cái mặt đầu á 💔' },
        { s: 'Q', t: '21/11 · 19:22', text: 'Kiểu nảy cái vụ móc khóa chị sợ e dỗi đó nên đã phá lệ ôm từ đằng trc 😡', react: '🥹' },
        { s: 'Q', t: '22/11 · 08:58', text: 'Việc đầu tiên e làm là tới kiểm tra tay áo c / Khá là cute 👉👈' }
      ]
    },
    {
      id: 'm17',
      date: '24/11 – 30/11',
      time: 'Quán Một nơi & 27/11',
      category: 'love',
      highlight: false,
      tag: 'Tiểu tiết & đan tay',
      title: 'Nửa ly nước, 38kg, đan tay thật chặt & cái ôm 2 giây',
      summary: 'Ở quán Một nơi Quỳnh bất ngờ vì An để ý Quỳnh uống nửa ly. Quỳnh khoe tăng từ 37kg lên 38kg, rồi chiều 27/11 An đan tay chắc và kẹp tóc cho Quỳnh lần đầu.',
      messages: [
        { s: 'Q', t: '24/11 · 16:36', text: 'Kiểu đã quen vs việc sống ko ai để ý mấy tiểu tiết đó:) / Nay có ng để ý bị bất ngờ:)', react: '😆' },
        { s: 'A', t: '24/11 · 16:37', text: 'ai em đặc biệt quan tâm thì e sẽ để ý mấy cái bé xíu' },
        { s: 'Q', t: '24/11 · 18:52', text: 'Kiểu từ 37 lên 38 / Khá vĩ đại:)' },
        { s: 'Q', t: '27/11 · 17:48', text: 'Nên lúc e đan c ko phát hiện ra vì nó ko lỏng nên c ms ko phát hiện 🤡', react: '😮' }
      ]
    },
    {
      id: 'm18',
      date: '01/12 – 06/12',
      time: '01/12, 04/12 & 06/12',
      category: 'love',
      highlight: false,
      tag: 'Duyệt & Chờ về',
      title: '“10/12 hả 🙄”',
      summary: 'Quỳnh đoán trúng ngày dự định 10/12, cô của An xem ảnh xong chấm “duyệt”, rồi đêm 06/12 An thức đợi Quỳnh đi xem concert về tận cửa mới chịu ngủ.',
      messages: [
        { s: 'Q', t: '01/12 · 21:30', text: '10/12 hả 🙄' },
        { s: 'Q', t: '04/12 · 00:03', text: 'Ngày mai ai đó có đc đòi hỏi 1 cái ôm từ ai đó để chữa lành cho tối nay hong 👉👈' },
        { s: 'Q', t: '05/12 · 23:35', text: 'Kiểu chừng nào cụm "Chị e" sẽ đc thay bằng "Bồ e" 🤔' },
        { s: 'A', t: '07/12 · 00:25', text: 'đợi chị về rùi e mới ngủ', react: '💗' }
      ]
    },
    {
      id: 'm19',
      date: '07/12 – 08/12',
      time: 'Chiều STEM · 21:32',
      category: 'love',
      highlight: false,
      tag: 'Nhịp tim phòng STEM',
      title: 'Lần đầu nằm tựa vào lòng An & tiếng tim đập bị tưởng là tiếng gió',
      summary: 'Giữa tuần cảm cúm và thi KHKT mệt nhoài, Quỳnh vẫn ghé phòng STEM bên cạnh An rồi nằm tựa vào lòng An ngủ. Tối về Quỳnh bật cười kể nghe tim An đập nhanh mà tưởng tiếng gió.',
      messages: [
        { s: 'Q', t: '08/12 · 21:32', text: 'Hồi chìu / Ai đó phát hiện tim ai đó đập khá nhanh 🤪' },
        { s: 'Q', t: '08/12 · 21:35', text: 'Kiểu ban đầu chị tưởng là tiếng gió:) / Xong t mới "Này phòng kín mà":)' },
        { s: 'A', t: '08/12 · 21:38', text: 'cái đó k fake đc / nma kiểu, lần đầu có ai đó nằm vô lòng mik ý' },
        { s: 'Q', t: '08/12 · 21:30', text: 'Nay m ms unblock thêm cái sở thích mới là sờ má t đk 😏' }
      ]
    },
    {
      id: 'm20',
      date: '09/12 – 12/12',
      time: 'Lời hứa trước ngày 15 → Hôm nay',
      category: 'love',
      highlight: true,
      tag: 'ĐẾM NGƯỢC 12/12',
      title: '“Phải vấp vấp run run"',
      summary: 'Quỳnh bảo tỏ tình cứ vấp vấp run run mới thật, dặn An đừng kính ngữ nữa và giao thêm nhiệm vụ áo khoác khi khám ra viêm xoang. Kế hoạch 10/12 lùi lại hai ngày sang 12/12 — vẫn đúng hẹn trước ngày 15 và đủ hai số chẵn cho hai đứa.',
      messages: [
        { s: 'Q', t: '09/12 · 12:41', text: 'Kiểu m thoại mượt t mới thấy giả:) / Phải vấp vấp run run:)' },
        { s: 'A', t: '09/12 · 19:50', text: 'nếu 3 tháng trc thì EPIC là tất cả của e r / còn h thì hăm / h ai đó là tất cả của e' },
        { s: 'Q', t: '09/12 · 23:53', text: 'Kiểu chị đã xác định bước vào mqh vs e thì c đã ko coi e như thk e trai r, mqh của chị vs em có phải tiền bối - hậu bối đâu mà xin với lỗi 🥲', react: '💗' },
        { s: 'Q', t: '10/12 · 12:19', text: 'Nhma nhma m fake news vl / Tính ra t đoán đúng mờ 😡 / Cái đó là do vỡ kế hoạch mò, ai tính:)' }
      ]
    }
  ];

  const DOSSIER_TABS = {
    likes: [
      {
        badge: 'Hoa yêu thích · 01/12',
        title: 'Cẩm tú cầu & Hướng dương',
        body: 'Hôm 01/12 An hỏi khéo để chuẩn bị quà, Quỳnh bảo thích hoa cẩm tú cầu và hướng dương. Còn con vật dễ thương Quỳnh ưng nhất dạo này là capybara.'
      },
      {
        badge: 'Ăn uống · 17/11 & 29/11',
        title: 'Phở Bắc, kem, socola & bánh tráng trộn',
        body: 'Ghét Phở Nam nước đục nên chỉ ăn Phở Bắc. Quỳnh mê đồ Nhật, bánh canh, bánh căn, kem và bánh vị sicula, đang cáu ăn vô là dịu liền.'
      },
      {
        badge: 'Thủ công · 28/11',
        title: 'Mê đồ len & thích viết thư tay tỉ mỉ',
        body: 'Dù chê đồ len đắt Quỳnh vẫn chịu chi mua hoa len, thú móc len. Tự viết thư tay cũng cực cầu toàn, sai một chữ là bỏ viết lại, ký tên bằng hình người que bắn tim.'
      },
      {
        badge: 'Âm nhạc · 02/12 & 07/12',
        title: 'Nhạc Vũ, “Từ bao giờ”, “Chờ chút” & “Cứ thế”',
        body: 'Quỳnh tự nhận là “đạo nhạc cưới” (Lễ Đường, Một đời), nghe nhiều nhạc Vũ, ghiền “Từ bao giờ” và dạo này mê thêm “Chờ chút” với “Cứ thế” (“Ta cứ thế cứ thế iu nhìu thêm”).'
      },
      {
        badge: 'Phim & Sách · 06/11 & 23/11',
        title: 'Sách tâm lý tội phạm, phim nhẹ nhàng & Conan',
        body: 'Thích đọc truyện tâm lý tội phạm cốt truyện bùng nổ nhưng xem phim lại thích nhẹ nhàng, hóng Conan Movie 30 và tuyệt đối không xem phim ma.'
      },
      {
        badge: 'Thời trang · 24/11',
        title: 'Chỉnh màu phim, áo thể dục & kẹp tóc nhỏ',
        body: 'Sống bằng Instagram với 1 filter quen thuộc, thích kẹp tóc nhỏ thắt tóc dài (hay kẹp lên áo rồi quên mất), thích áo dài, đồ đoàn, đồ thể dục và ghét đồng phục.'
      }
    ],
    details: [
      {
        badge: 'Sinh nhật · 04/11',
        title: 'Sinh nhật thật 03/09/2009 (Rằm tháng 7)',
        body: 'Giấy khai sinh ghi 04/09 nhưng ngày thật là 03/09 (15/07 âm lịch). Mật khẩu điện thoại An còn đổi thành 909030 đảo ngược từ ngày sinh của Quỳnh.'
      },
      {
        badge: 'Nét riêng · 05/11',
        title: 'Má lúm bên trái & mái tóc nuôi hơn 1 năm',
        body: 'Má lúm nằm bên trái, An trả lời đúng không cần soi ảnh. Mái tóc là thứ Quỳnh thương nhất, chỉ tỉa mỏng chứ nhất quyết không nỡ cắt ngắn.'
      },
      {
        badge: 'Quán Một nơi · 24/11',
        title: 'Uống nước nửa ly, ăn ít & tăng lên 38kg',
        body: 'Quỳnh cao ~1m58, tay nhỏ xíu, đi bộ chậm hơn An. Uống nước chỉ uống nửa ly và mừng rơn khi từ 37kg đã tăng được 1kg lên 38kg.'
      },
      {
        badge: 'Trên đường · 06/11',
        title: 'Gạt gác chân xe & né đường Nguyễn Thái Học',
        body: 'An nhớ xuống xe phải gạt gác chân liền để Quỳnh khỏi đập đầu gối, đi đường tránh Nguyễn Thái Học – Tây Sơn kẻo họ hàng hay sếp lớn nhìn thấy.'
      },
      {
        badge: 'Đáng yêu · 23/11',
        title: 'Những pha “lag CPU” rất Khánh Quỳnh',
        body: 'Đau chân phải nhưng tưởng dán nhầm chân trái, mua bánh tráng trộn Nguyễn Lữ rẽ nhầm Nguyễn Nhạc, còn thích ngồi sau xe bóp cục mochi 68kg của An.'
      },
      {
        badge: 'Đôi mắt · 05/12',
        title: 'Cận loạn bẩm sinh & “không kính là phế 80%”',
        body: 'Quỳnh bị loạn bẩm sinh nên thiếu kính là nhìn đâu cũng thành mảng màu chồng lên nhau, còn đùa hỏi mai mốt làm cô dâu có được đeo kính không.'
      }
    ],
    care: [
      {
        badge: 'Thuốc mỗi ngày · 29/11',
        title: 'Thuốc thần kinh & Canxi trước 13:00',
        body: 'Quỳnh hễ không đau là hay quên thuốc, nên An có nhiệm vụ nhắc Quỳnh uống thuốc sau ăn sáng, tối, uống canxi trước 1h chiều và nhỏ mắt đủ 4 cữ.'
      },
      {
        badge: 'Mưa, Lạnh & Viêm xoang · 08/12 & 10/12',
        title: 'Sợ sét, viêm xoang & “nhiệm vụ áo khoác”',
        body: 'Trời mưa sấm sét Quỳnh sợ tới mức có thể khóc, lại mới khám ra viêm xoang nên Quỳnh giao thẳng nhiệm vụ: đi dạo là phải kiểm tra Quỳnh có mặc áo khoác và tuyệt đối cấm tắm đêm.'
      },
      {
        badge: 'Giấc ngủ · 20/11 & 01/12',
        title: 'Không tắm khuya, sấy khô tóc & tẩy trang',
        body: 'Mỗi đêm An nhắc Quỳnh không gội đầu quá khuya, tắm nước ấm và cố tẩy trang trước khi ngủ để da nghỉ ngơi. Sáng 4h30–5h An gọi dậy đúng giờ.'
      },
      {
        badge: 'Ngày mệt · 03/11',
        title: 'Yên lặng, một chiếc chăn ấm & socola',
        body: 'Những ngày tới tháng Quỳnh dễ sốt và mệt rũ giảm 80–90% sức lực. Lúc đó không hỏi nhiều làm Quỳnh nổ, chỉ cần để Quỳnh nằm yên với cái chăn và socola.'
      },
      {
        badge: 'Cảm xúc · 11/11',
        title: 'Không thả react rồi biến mất & không để nhắn cuối',
        body: 'Quỳnh sợ nhất bị bơ hoặc ngủ quên giữa chừng không báo. Dù bận hay buồn ngủ tới mấy An cũng phải nhắn một tiếng rồi mới tắt máy.'
      },
      {
        badge: 'Ngày cần né · 14/11 & 09/12',
        title: 'Né ngày lễ, đồng phục & tuyệt đối cấm câu kia',
        body: 'Chọn ngày thường trước 15/12 thay vì Giáng sinh, né ngày 9, 18, 22, 24, 25 (mà chiều 09/12 Quỳnh quên luôn lý do né 22 — tín hiệu siêu tốt!). Tránh ngày mặc đồng phục và tuyệt đối không nói câu bị cấm.'
      }
    ],
    code: [
      {
        badge: 'Quy ước · 29/11',
        title: '🐄💗 (An) vs 💗🐄 (Quỳnh)',
        body: 'An luôn gõ “con bò iu chị” (🐄💗), còn Quỳnh gõ ngược lại là 💗🐄. Thiếu một trong hai biểu tượng lúc chúc ngủ ngon là Quỳnh hỏi tìm ngay.'
      },
      {
        badge: 'Quy luật · 12/11',
        title: '“Còn nổ là còn thương” & Định luật bảo toàn Nổ',
        body: 'Mỗi ngày Quỳnh “nổ” 80 lần nhưng An biết còn mắng là còn thương. Lúc An mắng ngược vụ tắm khuya, nổ chỉ chuyển từ người này sang người khác thôi.'
      },
      {
        badge: 'Kỷ niệm · 30/11',
        title: 'Cái ôm 2 giây (“hối hận rồi Ronaldo”)',
        body: 'Sáng 30/11 ôm từ đằng trước mà An ngại quá buông sau đúng 2 giây, bị Quỳnh nhắc suốt cả tuần. Sau 12/12 An xin phép ôm lâu hơn hẳn để bù nha.'
      },
      {
        badge: 'Biệt danh · 03/11 & 24/11',
        title: 'Bắp 🌽 · Kon Pò 🐄 · Cục mochi 68kg',
        body: 'Quỳnh là Bắp (đại ca 12A1, nóc nhà), còn An là An An, Kon Pò, hồng hài nhi, cục squishy 68kg độc quyền không ai ngoài Quỳnh được đụng vào.'
      },
      {
        badge: 'Tỏ tình · 03/11 & 06/11',
        title: 'Hệ thống True / False / Not Given',
        body: 'Từ chuỗi ngày đe “kick” và “+1 ngữ liệu để đánh false” và đêm 06/11 thành chữ TRUE.'
      },
      {
        badge: 'Xưng hô · 09/12 & 10/12',
        title: '“Đằng ấy – Đằng này”, thang đo caplock & tên “Bắp ơi”',
        body: 'Nhắn nguyên tên in hoa “HUỲNH GIA AN” là lệnh rep gấp, còn Quỳnh thích nhất được gọi là “Bắp ơi” — nhưng cấm ghép chữ “chị” đi cùng, đợi chốt 12/12 xong mới được gọi.'
      }
    ]
  };

  const WISHES = [
    {
      title: 'Điều 01 · Bình an, khỏe mạnh & đừng quên thuốc',
      body: 'Quỳnh hay đau đầu lúc căng thẳng với dễ cảm lúc giao mùa. Nhớ ngủ đủ, ăn đúng bữa với uống thuốc đều để đỡ mệt hơn nha.'
    },
    {
      title: 'Điều 02 · Vững vàng qua năm cuối 12A1',
      body: 'Năm cuối cấp nhiều áp lực đề thi, ĐGNL lẫn việc lớp việc ban. Lúc nào mệt hay cần làm gấp Canva, slide, cắt giấy, Quỳnh cứ quăng qua cho An làm phụ nha.'
    },
    {
      title: 'Điều 03 · Chạm tới ước mơ',
      body: 'An tin Quỳnh làm được hết, miễn là giữ sức khỏe trước đã.'
    },
    {
      title: 'Điều 04 · Bớt gồng một mình lại xíu',
      body: 'Quỳnh không cần lúc nào cũng phải tự gồng hết mọi thứ một mình đâu. Từ 03/11 tới 12/12 và sau này nữa, có gì mệt hay muốn làm nũng thì cứ nói An nghe.'
    }
  ];

  const MOODS = [
    { cls: 'mood-sun', icon: '☀️', label: 'Nắng đông' },
    { cls: 'mood-rain', icon: '☂️', label: 'Ô nghiêng' },
    { cls: 'mood-sea', icon: '🌊', label: 'Biển đêm' }
  ];

  /* =========================================================
     2. DOM REFERENCES & CORE STATE
     ========================================================= */
  const body = document.body;
  const openingGate = document.getElementById('opening-gate');
  const openEnvelope = document.getElementById('open-envelope');
  const letterCardInside = document.getElementById('letter-card-inside');
  const openPrompt = document.getElementById('open-prompt');
  const openPromptText = document.getElementById('open-prompt-text');
  const doveLayer = document.getElementById('dove-layer');
  const doveCourier = document.getElementById('dove-courier');
  const topbar = document.getElementById('topbar');
  const scrollBar = document.getElementById('scroll-progress-bar');

  const btnMood = document.getElementById('btn-mood');
  const moodIcon = document.getElementById('mood-icon');
  const moodLabel = document.getElementById('mood-label');
  const btnMusic = document.getElementById('btn-music');
  const musicLabel = document.getElementById('music-label');
  const bgMusic = document.getElementById('bg-music');

  const rhythmChart = document.getElementById('rhythm-chart');
  const rhythmReadout = document.getElementById('rhythm-readout');
  const streakGrid = document.getElementById('streak-grid');
  const streakReadout = document.getElementById('streak-readout');

  const timelineList = document.getElementById('timeline-list');
  const timelineShell = document.getElementById('timeline-shell');
  const timelineSpineFill = document.getElementById('timeline-spine-fill');
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));

  const notebookGrid = document.getElementById('notebook-grid');
  const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));

  const polaroid = document.getElementById('polaroid');
  const polaroidPhoto = document.getElementById('polaroid-photo');
  const filmSlider = document.getElementById('film-slider');
  const btnDevelop = document.getElementById('btn-develop');
  const developPct = document.getElementById('develop-pct');

  const taskItems = Array.from(document.querySelectorAll('.task-item'));
  const hugBadge = document.getElementById('hug-badge');

  const wishCards = Array.from(document.querySelectorAll('.wish-card'));
  const wishDetail = document.getElementById('wish-detail');
  const wishDetailTitle = document.getElementById('wish-detail-title');
  const wishDetailBody = document.getElementById('wish-detail-body');
  const wishProgress = document.getElementById('wish-progress');

  const btnAcceptTrue = document.getElementById('btn-accept-true');
  const btnTease = document.getElementById('btn-tease');
  const teaseNote = document.getElementById('tease-note');
  const certificateCard = document.getElementById('certificate-card');
  const btnDownloadCard = document.getElementById('btn-download-card');

  const btnPetals = document.getElementById('btn-petals');
  const btnReplay = document.getElementById('btn-replay');

  const burstLayer = document.getElementById('burst-layer');
  const atmCanvas = document.getElementById('atmosphere-canvas');
  const morphEmblemBtn = document.getElementById('morph-emblem-btn');
  const morphEmblemPath = document.getElementById('morph-emblem-path');
  const morphEmblemLabel = document.getElementById('morph-emblem-label');

  const vinylWidget = document.getElementById('vinyl-widget');
  const vinylCaption = document.getElementById('vinyl-caption');
  const scenePager = document.getElementById('scene-pager');
  const btnPrevSec = document.getElementById('btn-prev-sec');
  const btnNextSec = document.getElementById('btn-next-sec');
  const pagerIndicator = document.getElementById('pager-indicator');
  const companionWrap = document.getElementById('companion-wrap');
  const companionBot = document.getElementById('companion-bot');
  const botBubble = document.getElementById('bot-bubble');
  const botEyeL = document.getElementById('bot-eye-l');
  const botEyeR = document.getElementById('bot-eye-r');

  let gateStep = 0; // 0 = closed, 1 = flap open, 2 = entered journey
  let gateAnimating = false;
  let currentSecIdx = 0;
  let moodIdx = 0;
  let musicAutoStarted = false;
  let musicFadeRaf = null;
  let currentTab = 'likes';
  let currentFilter = 'all';
  let readWishes = new Set([0]);
  let teaseCount = 0;
  let pointerPos = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5, active: false };
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =========================================================
     3. PARTICLE BURSTS & CELEBRATION PETALS
     ========================================================= */
  function spawnBurst(x, y, count = 16) {
    if (prefersReducedMotion) return;
    const colors = ['#D97B5E', '#B57435', '#DFA23A', '#5A879C', '#FFF1DC'];
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'burst-dot';
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const dist = 36 + Math.random() * 64;
      dot.style.left = `${x}px`;
      dot.style.top = `${y}px`;
      dot.style.background = colors[i % colors.length];
      dot.style.setProperty('--bx', `${Math.cos(angle) * dist}px`);
      dot.style.setProperty('--by', `${Math.sin(angle) * dist}px`);
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 880);
    }
  }

  function spawnPetals(count = 26) {
    if (prefersReducedMotion || !burstLayer) return;
    const colors = ['#F2B8A2', '#F7D6B5', '#D97B5E', '#DFA23A', '#E5EFF4'];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'petal';
      const size = 8 + Math.random() * 10;
      el.style.width = `${size}px`;
      el.style.height = `${size * 0.78}px`;
      el.style.left = `${6 + Math.random() * 88}%`;
      el.style.background = colors[i % colors.length];
      el.style.setProperty('--p-dur', `${3.2 + Math.random() * 2.4}s`);
      el.style.setProperty('--p-dx', `${(Math.random() - 0.5) * 160}px`);
      el.style.setProperty('--p-rot', `${(Math.random() > 0.5 ? 1 : -1) * (160 + Math.random() * 220)}deg`);
      el.style.animationDelay = `${Math.random() * 0.55}s`;
      burstLayer.appendChild(el);
      setTimeout(() => el.remove(), 6200);
    }
  }

  /* =========================================================
     4. ATMOSPHERIC CANVAS (SUNLIGHT / RAIN UMBRELLA / SEA)
     ========================================================= */
  function initAtmosphere() {
    if (!atmCanvas) return;
    const ctx = atmCanvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let motes = [];
    let drops = [];
    let splashes = [];
    let trail = [];
    let stars = [];
    let meteors = [];
    let lastTrailAt = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      atmCanvas.width = Math.floor(w * dpr);
      atmCanvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seedParticles() {
      motes = Array.from({ length: 28 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 2 + Math.random() * 4.5,
        vx: (Math.random() - 0.5) * 0.32,
        vy: -0.15 - Math.random() * 0.35,
        a: 0.25 + Math.random() * 0.45,
        hue: Math.random() > 0.5 ? '217,123,94' : '223,162,58'
      }));
      drops = Array.from({ length: 58 }, () => ({
        x: Math.random() * (w + 120) - 60,
        y: Math.random() * h,
        len: 12 + Math.random() * 14,
        speed: 5.5 + Math.random() * 4.5
      }));
      stars = Array.from({ length: 42 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h * 0.72,
        r: 0.7 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.02 + Math.random() * 0.03
      }));
    }

    function pushTrail(x, y) {
      if (prefersReducedMotion) return;
      const now = performance.now();
      if (now - lastTrailAt < 28 || trail.length > 36) return;
      lastTrailAt = now;
      const kinds = ['orb', 'diamond', 'plus'];
      trail.push({
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 0.7,
        vy: -0.4 - Math.random() * 0.8,
        r: 2.2 + Math.random() * 2.4,
        life: 1,
        kind: kinds[Math.floor(Math.random() * kinds.length)],
        color: Math.random() > 0.5 ? '217,123,94' : '223,162,58'
      });
    }

    resize();
    seedParticles();
    window.addEventListener('resize', () => {
      resize();
      seedParticles();
    });

    window.addEventListener('mousemove', (e) => {
      pointerPos.x = e.clientX;
      pointerPos.y = e.clientY;
      pointerPos.active = true;
      pushTrail(e.clientX, e.clientY);
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) {
        pointerPos.x = e.touches[0].clientX;
        pointerPos.y = e.touches[0].clientY;
        pointerPos.active = true;
        pushTrail(e.touches[0].clientX, e.touches[0].clientY);
      }
    }, { passive: true });

    let tick = 0;
    function frame() {
      tick += 0.016;
      ctx.clearRect(0, 0, w, h);
      const mood = MOODS[moodIdx].cls;

      if (mood === 'mood-sun') {
        for (const m of motes) {
          m.x += m.vx + Math.sin(tick + m.y * 0.01) * 0.14;
          m.y += m.vy;
          if (m.y < -12) m.y = h + 12;
          if (m.x < -12) m.x = w + 12;
          if (m.x > w + 12) m.x = -12;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${m.hue}, ${m.a * 0.48})`;
          ctx.fill();
        }
      } else if (mood === 'mood-rain') {
        // Gentle tilted rain + invisible tilted umbrella shield above pointer!
        const umbX = pointerPos.active ? pointerPos.x : w * 0.5;
        const umbY = pointerPos.active ? pointerPos.y - 12 : h * 0.45;
        const umbR = 86;

        // Draw subtle translucent umbrella arc hint
        ctx.save();
        ctx.beginPath();
        ctx.arc(umbX, umbY, umbR, Math.PI * 1.12, Math.PI * 1.88);
        ctx.strokeStyle = 'rgba(90, 135, 156, 0.28)';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.restore();

        ctx.strokeStyle = 'rgba(90, 135, 156, 0.34)';
        ctx.lineWidth = 1.2;
        for (const d of drops) {
          d.x -= d.speed * 0.18;
          d.y += d.speed;

          // Check deflection against top half of umbrella dome
          const dx = d.x - umbX;
          const dy = d.y - umbY;
          const dist = Math.hypot(dx, dy);
          if (dist < umbR && dy < 8) {
            const pushDir = dx >= 0 ? 1 : -1;
            d.x += pushDir * 5.2;
            d.y = umbY - Math.sqrt(Math.max(0, umbR * umbR - (d.x - umbX) * (d.x - umbX))) - 2;
            if (Math.random() < 0.25 && splashes.length < 36) {
              splashes.push({ x: d.x, y: d.y, vx: pushDir * (1 + Math.random() * 1.8), vy: -1.4, life: 1 });
            }
          }

          if (d.y > h + 20) {
            d.y = -20;
            d.x = Math.random() * (w + 140) - 40;
          }
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x + d.len * 0.18, d.y - d.len);
          ctx.stroke();
        }

        for (let i = splashes.length - 1; i >= 0; i--) {
          const s = splashes[i];
          s.x += s.vx;
          s.y += s.vy;
          s.vy += 0.12;
          s.life -= 0.05;
          if (s.life <= 0) {
            splashes.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(s.x, s.y, 1.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(90, 135, 156, ${s.life * 0.55})`;
          ctx.fill();
        }
      } else {
        // Sea twilight: twinkling stars, shooting meteors, warm fireflies & horizon waves
        for (const st of stars) {
          st.phase += st.speed;
          const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(st.phase));
          ctx.beginPath();
          ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 251, 242, ${a})`;
          ctx.fill();
        }
        if (Math.random() < 0.012 && meteors.length < 3) {
          meteors.push({
            x: w * (0.45 + Math.random() * 0.55),
            y: Math.random() * h * 0.28,
            vx: -7 - Math.random() * 4,
            vy: 3.5 + Math.random() * 2.5,
            len: 60 + Math.random() * 50,
            life: 1
          });
        }
        for (let i = meteors.length - 1; i >= 0; i--) {
          const mt = meteors[i];
          mt.x += mt.vx;
          mt.y += mt.vy;
          mt.life -= 0.022;
          if (mt.life <= 0) {
            meteors.splice(i, 1);
            continue;
          }
          const grad = ctx.createLinearGradient(mt.x, mt.y, mt.x - mt.vx * 8, mt.y - mt.vy * 8);
          grad.addColorStop(0, `rgba(255, 251, 242, ${mt.life * 0.95})`);
          grad.addColorStop(1, 'rgba(229, 239, 244, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(mt.x, mt.y);
          ctx.lineTo(mt.x - mt.vx * 8, mt.y - mt.vy * 8);
          ctx.stroke();
        }
        for (const m of motes) {
          m.x += m.vx * 0.8 + Math.cos(tick * 0.9 + m.y * 0.01) * 0.18;
          m.y += m.vy * 0.6;
          if (m.y < -12) m.y = h + 12;
          if (m.x < -12) m.x = w + 12;
          if (m.x > w + 12) m.x = -12;
          const glow = 0.35 + 0.3 * Math.sin(tick * 2 + m.x * 0.02);
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r * 0.9, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(248, 211, 170, ${glow})`;
          ctx.fill();
        }
        ctx.strokeStyle = 'rgba(229, 239, 244, 0.08)';
        ctx.lineWidth = 1.4;
        for (let row = 0; row < 3; row++) {
          const baseY = h - 46 + row * 16;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 24) {
            const y = baseY + Math.sin(x * 0.012 + tick * 1.4 + row) * 4;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }

      // Interactive cursor sparkle trail (20-10 inspired)
      for (let i = trail.length - 1; i >= 0; i--) {
        const tp = trail[i];
        tp.x += tp.vx;
        tp.y += tp.vy;
        tp.life -= 0.036;
        if (tp.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = tp.life * 0.72;
        ctx.fillStyle = `rgb(${tp.color})`;
        ctx.strokeStyle = `rgb(${tp.color})`;
        ctx.lineWidth = 1.2;
        if (tp.kind === 'plus') {
          const s = tp.r * 1.6;
          ctx.beginPath();
          ctx.moveTo(tp.x - s, tp.y);
          ctx.lineTo(tp.x + s, tp.y);
          ctx.moveTo(tp.x, tp.y - s);
          ctx.lineTo(tp.x, tp.y + s);
          ctx.stroke();
        } else if (tp.kind === 'diamond') {
          const s = tp.r * 1.5;
          ctx.beginPath();
          ctx.moveTo(tp.x, tp.y - s);
          ctx.lineTo(tp.x + s * 0.55, tp.y);
          ctx.lineTo(tp.x, tp.y + s);
          ctx.lineTo(tp.x - s * 0.55, tp.y);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(tp.x, tp.y, tp.r * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (!prefersReducedMotion) {
        requestAnimationFrame(frame);
      }
    }

    frame();
  }

  /* =========================================================
     5. AUDIO SMOOTH FADE-IN & ENVELOPE OPENING GATE
     ========================================================= */
  function updateMusicUI(playing) {
    if (btnMusic && musicLabel) {
      btnMusic.classList.toggle('is-playing', playing);
      btnMusic.setAttribute('aria-pressed', playing ? 'true' : 'false');
      musicLabel.textContent = playing ? 'Đang phát' : 'Tạm dừng';
    }
    if (vinylWidget) {
      vinylWidget.classList.toggle('is-playing', playing);
    }
    if (vinylCaption) {
      vinylCaption.textContent = playing
        ? 'Hãy đến đây bên anh trong một chiều trời thu · Đang phát'
        : 'Hãy đến đây bên anh trong một chiều trời thu · Tạm dừng';
    }
  }

  function fadeInMusic(targetVol = 0.65, duration = 1000) {
    if (!bgMusic) return;
    if (musicFadeRaf) cancelAnimationFrame(musicFadeRaf);
    bgMusic.volume = 0.02;
    const p = bgMusic.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => updateMusicUI(false));
    }
    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      bgMusic.volume = Math.min(targetVol, 0.02 + (targetVol - 0.02) * t);
      if (t < 1 && !bgMusic.paused) {
        musicFadeRaf = requestAnimationFrame(step);
      }
    }
    musicFadeRaf = requestAnimationFrame(step);
  }

  function toggleMusic() {
    if (!bgMusic) return;
    if (bgMusic.paused) {
      fadeInMusic();
    } else {
      bgMusic.pause();
    }
  }

  if (bgMusic) {
    bgMusic.addEventListener('play', () => updateMusicUI(true));
    bgMusic.addEventListener('pause', () => updateMusicUI(false));
  }

  if (btnMusic) {
    btnMusic.addEventListener('click', toggleMusic);
  }
  if (vinylWidget) {
    vinylWidget.addEventListener('click', toggleMusic);
  }

  function spawnFeather(x, y) {
    if (prefersReducedMotion || !doveLayer) return;
    const f = document.createElement('span');
    f.className = 'dove-feather';
    f.style.left = `${x}px`;
    f.style.top = `${y}px`;
    f.style.setProperty('--f-dur', `${1.2 + Math.random() * 0.7}s`);
    f.style.setProperty('--f-dx', `${(Math.random() - 0.65) * 44}px`);
    f.style.setProperty('--f-rot0', `${(Math.random() - 0.5) * 50}deg`);
    f.style.setProperty('--f-rot1', `${25 + Math.random() * 55}deg`);
    f.style.setProperty('--f-rot2', `${-35 + Math.random() * 40}deg`);
    doveLayer.appendChild(f);
    setTimeout(() => f.remove(), 2000);
  }

  function quadBezier(p0, p1, p2, t) {
    const u = 1 - t;
    return u * u * p0 + 2 * u * t * p1 + t * t * p2;
  }

  function spawnHeartExplosion(cx, cy) {
    if (prefersReducedMotion || !doveLayer) return;
    const colors = ['#D97B5E', '#BC5E42', '#F28B72', '#E5987E', '#DFA23A'];
    const count = 26;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'heart-particle';
      p.textContent = i % 5 === 0 ? '✦' : '♥';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const dist = 54 + Math.random() * 118;
      p.style.left = `${cx}px`;
      p.style.top = `${cy}px`;
      p.style.color = colors[i % colors.length];
      p.style.fontSize = `${13 + Math.random() * 14}px`;
      p.style.setProperty('--hx', `${(Math.cos(angle) * dist).toFixed(1)}px`);
      p.style.setProperty('--hy', `${(Math.sin(angle) * dist - 14).toFixed(1)}px`);
      p.style.setProperty('--h-sc', (0.75 + Math.random() * 0.7).toFixed(2));
      p.style.setProperty('--h-rot', `${((Math.random() - 0.5) * 70).toFixed(0)}deg`);
      p.style.setProperty('--h-dur', `${(0.85 + Math.random() * 0.45).toFixed(2)}s`);
      doveLayer.appendChild(p);
      setTimeout(() => p.remove(), 1400);
    }
    spawnBurst(cx, cy, 20);
  }

  function playDoveDelivery(onRevealJourney) {
    if (prefersReducedMotion || !doveCourier || !doveLayer || !letterCardInside) {
      onRevealJourney();
      return;
    }

    const letterRect = letterCardInside.getBoundingClientRect();
    const grabX = letterRect.left + letterRect.width * 0.5;
    const grabY = letterRect.top + 2;

    // Reset dove element so we can measure its exact rendered size
    doveCourier.style.opacity = '1';
    doveCourier.style.transformOrigin = '0 0';
    const doveRect = doveCourier.getBoundingClientRect();
    const doveW = doveRect.width || 184;
    const doveH = doveRect.height || (doveW * (160 / 220));
    // Beak tip in SVG coordinates is (192, 64) inside viewBox 220x160
    const beakLocalX = doveW * (192 / 220);
    const beakLocalY = doveH * (64 / 160);
    const centerLocalX = doveW * 0.52;
    const centerLocalY = doveH * 0.54;

    const startX = -200;
    const startY = Math.max(40, grabY - 175);
    const ctrlInX = grabX * 0.42;
    const ctrlInY = Math.max(20, grabY - 105);

    const outEndX = window.innerWidth + 240;
    const outEndY = -180;
    const ctrlOutX = grabX + (window.innerWidth - grabX) * 0.44;
    const ctrlOutY = Math.max(24, grabY - 170);

    const midX = window.innerWidth * 0.5;
    const midY = window.innerHeight * 0.5;
    const retStartX = window.innerWidth + 160;
    const retStartY = Math.max(60, window.innerHeight * 0.16);
    const retCtrlX = window.innerWidth * 0.78;
    const retCtrlY = window.innerHeight * 0.34;

    const T_ARRIVE = 740;
    const T_CARRY_END = 1860;
    const T_RETURN_END = 2620;
    const T_EXPLODE = 3040;
    const T_REVEAL = 3160;
    const T_TOTAL = 3980;

    let grabbed = false;
    let chargeHeart = null;
    let exploded = false;
    let revealed = false;
    let flyingLetter = null;
    let lastFeatherAt = 0;

    function positionDoveAtBeak(bx, by, deg) {
      const rad = (deg * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const tx = bx - (beakLocalX * cos - beakLocalY * sin);
      const ty = by - (beakLocalX * sin + beakLocalY * cos);
      doveCourier.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${deg.toFixed(2)}deg)`;
    }

    function positionDoveCenteredFlipped(cx, cy, deg, scale = 1) {
      // Flip horizontally (scaleX(-1)) so dove faces left returning from the right side
      doveCourier.style.transform = `translate3d(${(cx + centerLocalX * scale).toFixed(1)}px, ${(cy - centerLocalY * scale).toFixed(1)}px, 0) scale(${-scale}, ${scale}) rotate(${deg.toFixed(2)}deg)`;
    }

    const t0 = performance.now();
    function tick(now) {
      const elapsed = now - t0;

      // Phase 1: Swoop in from top-left to letter edge
      if (elapsed < T_ARRIVE) {
        const p = elapsed / T_ARRIVE;
        const eased = 1 - Math.pow(1 - p, 2.2);
        const bx = quadBezier(startX, ctrlInX, grabX, eased);
        const by = quadBezier(startY, ctrlInY, grabY, eased);
        const tilt = 16 * (1 - eased) - 4 * eased;
        doveCourier.style.opacity = String(Math.min(1, p * 4));
        positionDoveAtBeak(bx, by, tilt);

        if (elapsed - lastFeatherAt > 190 && p > 0.2) {
          lastFeatherAt = elapsed;
          spawnFeather(bx - doveW * 0.45, by + 10);
        }
        requestAnimationFrame(tick);
        return;
      }

      // Grab event at T_ARRIVE
      if (!grabbed) {
        grabbed = true;
        spawnBurst(grabX, grabY, 14);
        spawnFeather(grabX - 24, grabY + 6);
        spawnFeather(grabX - 48, grabY + 18);

        letterCardInside.classList.add('is-taken');
        openEnvelope.classList.add('is-letter-taken');
        openingGate.classList.add('is-letter-taken');
        doveCourier.classList.add('is-carrying');

        flyingLetter = document.createElement('div');
        flyingLetter.className = 'flying-letter';
        flyingLetter.style.width = `${letterRect.width}px`;
        flyingLetter.style.height = `${letterRect.height}px`;
        flyingLetter.innerHTML = letterCardInside.innerHTML;
        doveLayer.appendChild(flyingLetter);
      }

      // Phase 2: Carry the letter off-screen upper-right
      if (elapsed < T_CARRY_END) {
        const carryP = (elapsed - T_ARRIVE) / (T_CARRY_END - T_ARRIVE);
        const carryEased = Math.pow(carryP, 1.32);
        const bx = quadBezier(grabX, ctrlOutX, outEndX, carryEased);
        const by = quadBezier(grabY, ctrlOutY, outEndY, carryEased);
        const doveTilt = -8 - carryEased * 16;

        positionDoveAtBeak(bx, by, doveTilt);

        if (flyingLetter) {
          const anchorX = letterRect.width * 0.5;
          const anchorY = letterRect.height * 0.02;
          const sway = -10 + Math.sin(carryP * Math.PI * 3.2) * 5.5 - carryEased * 8;
          const sc = 1 - carryEased * 0.28;
          flyingLetter.style.transform = `translate3d(${(bx - anchorX).toFixed(1)}px, ${(by - anchorY).toFixed(1)}px, 0) rotate(${sway.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
          flyingLetter.style.opacity = String(carryP > 0.78 ? Math.max(0, 1 - (carryP - 0.78) * 4.6) : 1);
        }

        if (elapsed - lastFeatherAt > 170) {
          lastFeatherAt = elapsed;
          spawnFeather(bx - doveW * 0.35, by + 14);
        }

        doveCourier.style.opacity = String(carryP > 0.84 ? Math.max(0, 1 - (carryP - 0.84) * 6.2) : 1);
        requestAnimationFrame(tick);
        return;
      }

      if (flyingLetter) {
        flyingLetter.remove();
        flyingLetter = null;
      }
      doveCourier.classList.remove('is-carrying');

      // Phase 3: Return smoothly from upper-right to center of screen
      if (elapsed < T_RETURN_END) {
        const retP = (elapsed - T_CARRY_END) / (T_RETURN_END - T_CARRY_END);
        const retEased = 1 - Math.pow(1 - retP, 2.5);
        const cx = quadBezier(retStartX, retCtrlX, midX, retEased);
        const cy = quadBezier(retStartY, retCtrlY, midY, retEased);
        const tilt = 12 * (1 - retEased) - 4 * retEased;
        doveCourier.style.opacity = String(Math.min(1, retP * 3.5));
        positionDoveCenteredFlipped(cx, cy, tilt, 1.04);

        if (elapsed - lastFeatherAt > 180 && retP > 0.15) {
          lastFeatherAt = elapsed;
          spawnFeather(cx + 26, cy + 8);
        }
        requestAnimationFrame(tick);
        return;
      }

      // Phase 4: Hover at center, charge heart above dove, explode hearts!
      const hoverElapsed = elapsed - T_RETURN_END;
      const hoverBobY = Math.sin(hoverElapsed * 0.008) * 7;
      const ascP = elapsed > T_EXPLODE ? Math.min(1, (elapsed - T_EXPLODE) / (T_TOTAL - T_EXPLODE)) : 0;
      const curY = midY + hoverBobY - Math.pow(ascP, 1.6) * (midY + 140);
      const curX = midX - Math.pow(ascP, 1.4) * 60;
      const curTilt = -4 - ascP * 14;

      doveCourier.style.opacity = String(ascP > 0.55 ? Math.max(0, 1 - (ascP - 0.55) * 2.2) : 1);
      positionDoveCenteredFlipped(curX, curY, curTilt, 1.04 - ascP * 0.18);

      const heartX = midX;
      const heartY = midY - doveH * 0.54;

      if (!chargeHeart && elapsed < T_EXPLODE) {
        openPromptText.textContent = 'Đang gửi lá thư tới Quỳnh...';
        chargeHeart = document.createElement('div');
        chargeHeart.className = 'dove-heart-charge';
        chargeHeart.style.left = `${heartX}px`;
        chargeHeart.style.top = `${heartY}px`;
        chargeHeart.innerHTML = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none"><path d="M12 21s-7.4-4.7-9.7-8.8C.6 9.1 1.9 5.1 5.7 4.3c2.3-.5 4.5.4 6.3 2.4 1.8-2 4-2.9 6.3-2.4 3.8.8 5.1 4.8 3.4 7.9C19.4 16.3 12 21 12 21Z" fill="#D97B5E"/><path d="M7.8 7.8c-.9.5-1.5 1.3-1.7 2.3" stroke="#FFFBF2" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/></svg>`;
        doveLayer.appendChild(chargeHeart);
      }

      if (!exploded && elapsed >= T_EXPLODE) {
        exploded = true;
        if (chargeHeart) {
          chargeHeart.classList.add('is-popping');
          const oldHeart = chargeHeart;
          setTimeout(() => oldHeart.remove(), 260);
        }
        spawnHeartExplosion(heartX, heartY);
      }

      if (!revealed && elapsed >= T_REVEAL) {
        revealed = true;
        onRevealJourney();
      }

      if (elapsed < T_TOTAL) {
        requestAnimationFrame(tick);
      } else {
        doveCourier.style.opacity = '0';
        doveCourier.classList.remove('is-carrying');
        gateAnimating = false;
      }
    }

    requestAnimationFrame(tick);
  }

  function handleEnvelopeClick(e) {
    if (gateStep >= 2 || gateAnimating) return;
    const rect = openEnvelope.getBoundingClientRect();
    const cx = e && e.clientX ? e.clientX : rect.left + rect.width / 2;
    const cy = e && e.clientY ? e.clientY : rect.top + rect.height / 2;

    if (!musicAutoStarted) {
      musicAutoStarted = true;
      fadeInMusic();
    }

    if (gateStep === 0) {
      gateStep = 1;
      openEnvelope.classList.add('is-opening');
      openEnvelope.setAttribute('aria-label', 'Bấm vào tờ thư để bồ câu mang đi');
      openPromptText.textContent = 'Bấm vào tờ thư để bồ câu mang đi nhé';
      spawnBurst(cx, cy, 18);
      return;
    }

    gateAnimating = true;
    openPromptText.textContent = 'Bồ câu đang đến gắp lá thư...';
    playDoveDelivery(() => {
      gateStep = 2;
      spawnPetals(24);
      openingGate.classList.add('is-dismissed');
      body.classList.remove('is-locked');
      topbar.classList.add('is-visible');
      if (vinylWidget) vinylWidget.classList.add('is-visible');
      if (scenePager) scenePager.classList.add('is-visible');
      if (companionWrap) companionWrap.classList.add('is-visible');
      goToSection(0, true);
    });
  }

  if (openEnvelope) openEnvelope.addEventListener('click', handleEnvelopeClick);
  if (openPrompt) openPrompt.addEventListener('click', handleEnvelopeClick);

  window.addEventListener('keydown', (e) => {
    if (gateStep < 2 && (e.code === 'Space' || e.code === 'Enter')) {
      if (e.target.closest('button, a, input')) return;
      e.preventDefault();
      handleEnvelopeClick();
    }
  });

  if (btnMood) {
    btnMood.addEventListener('click', () => {
      body.classList.remove(MOODS[moodIdx].cls);
      moodIdx = (moodIdx + 1) % MOODS.length;
      const next = MOODS[moodIdx];
      body.classList.add(next.cls);
      moodIcon.textContent = next.icon;
      moodLabel.textContent = next.label;
    });
  }

  /* =========================================================
     6. SCROLL PROGRESS, REVEAL OBSERVER & TIMELINE SPINE
     ========================================================= */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const countEls = Array.from(document.querySelectorAll('[data-count]'));
  const counted = new Set();

  function animateCount(el) {
    if (counted.has(el)) return;
    counted.add(el);
    const target = Number(el.dataset.count || 0);
    if (!target || prefersReducedMotion) {
      el.textContent = target.toLocaleString('vi-VN');
      return;
    }
    const dur = 1100;
    const start = performance.now();
    function step(now) {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('vi-VN');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function triggerVisibleReveals() {
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94) {
        el.classList.add('is-visible');
        el.querySelectorAll('[data-count]').forEach(animateCount);
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          entry.target.querySelectorAll('[data-count]').forEach(animateCount);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    countEls.forEach(animateCount);
  }

  const sections = ['sec-hero', 'sec-timeline', 'sec-dossier', 'sec-play', 'sec-wishes', 'sec-finale']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const SECTION_NAMES = ['Con số', 'Mốc thời gian', 'Sổ tay', 'Góc vui', 'Lời chúc', '12/12'];

  function updateTimelineSpine() {
    if (!timelineShell || !timelineSpineFill) return;
    const sec = sections[1];
    if (!sec) return;
    const r = timelineShell.getBoundingClientRect();
    const viewMid = window.innerHeight * 0.55;
    const progress = Math.min(1, Math.max(0, (viewMid - r.top) / Math.max(1, r.height)));
    timelineSpineFill.style.height = `${(progress * 100).toFixed(1)}%`;
  }

  function revealSectionContent(sec) {
    if (!sec) return;
    sec.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    sec.querySelectorAll('[data-count]').forEach(animateCount);
  }

  const MORPH_VECTORS = [
    { x: 42, y: -58, sx: 0.72, sy: 1.18, rot: -3.5 },
    { x: 108, y: 16, sx: 0.64, sy: 1.2, rot: 6.5 },
    { x: -108, y: 22, sx: 1.2, sy: 0.68, rot: -6.5 },
    { x: 88, y: 68, sx: 0.7, sy: 1.16, rot: 5 },
    { x: -88, y: 64, sx: 1.16, sy: 0.72, rot: -5 },
    { x: 0, y: 88, sx: 0.76, sy: 1.22, rot: 3 }
  ];

  function morphSectionObjects(sec, dir = 1) {
    if (!sec || prefersReducedMotion) return;
    const targets = Array.from(sec.querySelectorAll('.reveal, .tl-item:not(.is-hidden)'));
    if (!targets.length) return;

    targets.forEach((el) => el.classList.remove('is-morph-enter'));
    // Force reflow so switching back and forth replays the morph-in animation every time
    void sec.offsetWidth;

    const sign = dir < 0 ? -1 : 1;
    targets.forEach((el, idx) => {
      const v = MORPH_VECTORS[idx % MORPH_VECTORS.length];
      const delay = Math.min(idx * 65, 480);
      el.style.setProperty('--morph-x', `${v.x * sign}vw`);
      el.style.setProperty('--morph-y', `${v.y}vh`);
      el.style.setProperty('--morph-sx', String(v.sx));
      el.style.setProperty('--morph-sy', String(v.sy));
      el.style.setProperty('--morph-rot', `${v.rot * sign}deg`);
      el.style.setProperty('--morph-delay', `${delay}ms`);
      el.classList.add('is-morph-enter');
    });
  }

  function goToSection(nextIdx, instant = false) {
    if (nextIdx < 0 || nextIdx >= sections.length) return;
    const prevIdx = currentSecIdx;
    const prevSec = sections[prevIdx];
    const nextSec = sections[nextIdx];
    const dir = nextIdx >= prevIdx ? 1 : -1;

    sections.forEach((s) => s.classList.remove('is-current', 'is-exit-left', 'is-exit-right'));

    if (!instant && prevSec && prevSec !== nextSec) {
      prevSec.classList.add(nextIdx > prevIdx ? 'is-exit-left' : 'is-exit-right');
      setTimeout(() => {
        prevSec.classList.remove('is-exit-left', 'is-exit-right');
      }, 420);
    }

    currentSecIdx = nextIdx;
    nextSec.classList.add('is-current');
    nextSec.scrollTop = 0;
    revealSectionContent(nextSec);
    morphSectionObjects(nextSec, dir);

    // Update bottom pager
    if (btnPrevSec) btnPrevSec.disabled = currentSecIdx <= 0;
    if (btnNextSec) btnNextSec.disabled = currentSecIdx >= sections.length - 1;
    if (pagerIndicator) {
      pagerIndicator.textContent = `${currentSecIdx + 1} / ${sections.length} · ${SECTION_NAMES[currentSecIdx] || ''}`;
    }
    if (scrollBar) {
      scrollBar.style.width = `${(((currentSecIdx + 1) / sections.length) * 100).toFixed(1)}%`;
    }

    if (currentSecIdx === 1) {
      setTimeout(updateTimelineSpine, 80);
    }
    if (currentSecIdx === sections.length - 1 && companionBot && botBubble) {
      companionBot.classList.add('is-happy');
      if (companionWrap) companionWrap.classList.add('is-speaking');
      botBubble.textContent = '12/12 rồi, Quỳnh bấm nút TRUE phía trên đi nha 💗🐄';
      setTimeout(() => {
        companionBot.classList.remove('is-happy');
        if (companionWrap) companionWrap.classList.remove('is-speaking');
      }, 3200);
    }
  }

  function onScroll() {
    updateTimelineSpine();
  }

  sections.forEach((sec) => {
    sec.addEventListener('scroll', onScroll, { passive: true });
  });

  if (btnPrevSec) {
    btnPrevSec.addEventListener('click', () => goToSection(currentSecIdx - 1));
  }
  if (btnNextSec) {
    btnNextSec.addEventListener('click', () => goToSection(currentSecIdx + 1));
  }

  window.addEventListener('keydown', (e) => {
    if (gateStep < 2) return;
    if (e.target.closest('button, a, input, textarea')) return;
    if (e.code === 'ArrowRight') {
      e.preventDefault();
      goToSection(currentSecIdx + 1);
    } else if (e.code === 'ArrowLeft') {
      e.preventDefault();
      goToSection(currentSecIdx - 1);
    }
  });

  /* =========================================================
     7. RENDER DATA ART (24H RHYTHM & 44-DAY STREAK)
     ========================================================= */
  function renderRhythmChart() {
    if (!rhythmChart) return;
    const maxVal = Math.max(...HOURLY_DATA.map((x) => x.count));
    rhythmChart.innerHTML = '';

    HOURLY_DATA.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'rhythm-bar';
      if (item.h >= 19 && item.h <= 22) btn.classList.add('is-peak');
      else if (item.h >= 4 && item.h <= 6) btn.classList.add('is-early');
      if (item.h === 19) btn.classList.add('is-active');

      const pct = Math.max(5, Math.round((item.count / maxVal) * 100));
      btn.style.setProperty('--bar-h', `${pct}%`);
      btn.setAttribute('aria-label', `${String(item.h).padStart(2, '0')}:00 có ${item.count.toLocaleString('vi-VN')} tin nhắn`);

      btn.addEventListener('click', () => {
        rhythmChart.querySelectorAll('.rhythm-bar').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const hh = String(item.h).padStart(2, '0');
        rhythmReadout.innerHTML = `<strong>${hh}:00 – ${hh}:59</strong><span>${item.count.toLocaleString('vi-VN')} tin nhắn</span>`;
      });

      rhythmChart.appendChild(btn);
    });
  }

  function renderStreakGrid() {
    if (!streakGrid) return;
    streakGrid.innerHTML = '';

    STREAK_DATA.forEach((day) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'streak-cell';
      const hasCount = typeof day.c === 'number';
      let lv = 1;
      if (hasCount) {
        if (day.c >= 1200) lv = 4;
        else if (day.c >= 900) lv = 3;
        else if (day.c >= 600) lv = 2;
      } else {
        lv = day.d === '12/12' ? 4 : 2;
      }
      btn.dataset.lv = String(lv);
      if (day.d === '06/11') btn.classList.add('is-record');
      if (day.d === '03/11') btn.classList.add('is-active');

      btn.textContent = day.d.slice(0, 2);
      btn.title = hasCount ? `${day.d}: ${day.c.toLocaleString('vi-VN')} tin` : day.d;
      btn.setAttribute('aria-label', hasCount ? `Ngày ${day.d}, ${day.c} tin nhắn` : `Ngày ${day.d}`);

      btn.addEventListener('click', () => {
        streakGrid.querySelectorAll('.streak-cell').forEach((c) => c.classList.remove('is-active'));
        btn.classList.add('is-active');
        const label = hasCount ? `${day.d} · ${day.c.toLocaleString('vi-VN')} tin` : day.d;
        streakReadout.innerHTML = `<strong>${label}</strong><span>${day.m}</span>`;
      });

      streakGrid.appendChild(btn);
    });
  }

  /* =========================================================
     8. RENDER INTERACTIVE TIMELINE (20 MILESTONES)
     ========================================================= */
  function renderTimeline() {
    if (!timelineList) return;
    timelineList.innerHTML = '';

    MILESTONES.forEach((m) => {
      const card = document.createElement('article');
      card.className = `tl-item${m.highlight ? ' tl-item--gold' : ''}`;
      card.dataset.category = m.category;
      if (currentFilter !== 'all' && m.category !== currentFilter) {
        card.classList.add('is-hidden');
      }

      const msgsHtml = m.messages.map((msg) => {
        const who = msg.s === 'Q' ? `Quỳnh · ${msg.t}` : `Gia An · ${msg.t}`;
        const reactHtml = msg.react ? `<span class="chat-react" aria-label="Biểu cảm">${msg.react}</span>` : '';
        return `
          <div class="chat-row chat-row--${msg.s}">
            <span class="chat-sender">${who}</span>
            <div class="chat-bubble">${msg.text}</div>
            ${reactHtml}
          </div>
        `;
      }).join('');

      card.innerHTML = `
        <div class="tl-top">
          <div class="tl-date-wrap">
            <span class="tl-date">${m.date}</span>
            <span class="tl-time">${m.time}</span>
          </div>
          <span class="tl-tag">${m.tag}</span>
        </div>
        <h3 class="tl-title">${m.title}</h3>
        <button type="button" class="tl-toggle" aria-expanded="false">Xem tin nhắn gốc ↓</button>
        <div class="tl-drawer">${msgsHtml}</div>
      `;

      const toggleBtn = card.querySelector('.tl-toggle');
      toggleBtn.addEventListener('click', () => {
        const open = card.classList.toggle('is-open');
        toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggleBtn.textContent = open ? 'Thu gọn tin nhắn ↑' : 'Xem tin nhắn gốc ↓';
      });

      timelineList.appendChild(card);
    });
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      currentFilter = pill.dataset.filter || 'all';
      filterPills.forEach((p) => p.classList.toggle('is-active', p === pill));
      timelineList.querySelectorAll('.tl-item').forEach((item) => {
        const show = currentFilter === 'all' || item.dataset.category === currentFilter;
        item.classList.toggle('is-hidden', !show);
      });
      onScroll();
    });
  });

  /* =========================================================
     9. MUJI NOTEBOOK DOSSIER TABS
     ========================================================= */
  function renderDossier(tabKey) {
    if (!notebookGrid) return;
    const items = DOSSIER_TABS[tabKey] || [];
    notebookGrid.innerHTML = '';

    items.forEach((item) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'note-card';
      card.innerHTML = `
        <div class="note-card-top">
          <span class="note-badge">${item.badge}</span>
          <span class="note-heart" aria-hidden="true">♡</span>
        </div>
        <h4>${item.title}</h4>
        <p>${item.body}</p>
      `;
      card.addEventListener('click', (e) => {
        const liked = card.classList.toggle('is-liked');
        card.querySelector('.note-heart').textContent = liked ? '♥' : '♡';
        if (liked && e.clientX) spawnBurst(e.clientX, e.clientY, 8);
      });
      notebookGrid.appendChild(card);
    });
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentTab = btn.dataset.tab || 'likes';
      tabButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderDossier(currentTab);
    });
  });

  /* =========================================================
     10. ANALOG FILM DARKROOM + POLAROID TILT + DAILY TASKS
     ========================================================= */
  function setDevelopLevel(val) {
    const pct = Math.max(0, Math.min(100, Number(val)));
    if (polaroidPhoto) {
      polaroidPhoto.style.setProperty('--develop', (pct / 100).toFixed(2));
    }
    if (filmSlider) {
      filmSlider.value = String(pct);
    }
    if (developPct) {
      developPct.textContent = pct >= 98 ? '100% ĐÃ RỬA' : `${Math.round(pct)}% ĐANG RỬA`;
    }
  }

  if (filmSlider) {
    setDevelopLevel(filmSlider.value);
    filmSlider.addEventListener('input', () => setDevelopLevel(filmSlider.value));
  }

  if (btnDevelop) {
    btnDevelop.addEventListener('click', () => {
      if (prefersReducedMotion) {
        setDevelopLevel(100);
        return;
      }
      const startVal = 0;
      setDevelopLevel(0);
      const start = performance.now();
      const dur = 1500;
      function anim(now) {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 2);
        setDevelopLevel(startVal + (100 - startVal) * eased);
        if (t < 1) requestAnimationFrame(anim);
      }
      requestAnimationFrame(anim);
    });
  }

  if (polaroid && !prefersReducedMotion) {
    polaroid.addEventListener('mousemove', (e) => {
      const r = polaroid.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - 0.5;
      const dy = (e.clientY - r.top) / r.height - 0.5;
      polaroid.style.transform = `rotateX(${-dy * 9}deg) rotateY(${dx * 9}deg) scale(1.02)`;
    });
    polaroid.addEventListener('mouseleave', () => {
      polaroid.style.transform = 'rotate(-1.2deg)';
    });
  }

  taskItems.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      btn.classList.toggle('is-done');
      const doneCount = taskItems.filter((item) => item.classList.contains('is-done')).length;
      if (hugBadge) {
        hugBadge.textContent = doneCount === taskItems.length
          ? `Điểm ngoan: ${taskItems.length}/${taskItems.length} (+${taskItems.length} cái ôm 💗)`
          : `Điểm ngoan: ${doneCount}/${taskItems.length}`;
      }
      if (btn.classList.contains('is-done') && e.clientX) {
        spawnBurst(e.clientX, e.clientY, 8);
      }
    });
  });

  /* =========================================================
     13. FOUR WISHES
     ========================================================= */
  wishCards.forEach((card) => {
    card.addEventListener('click', () => {
      const idx = Number(card.dataset.wish);
      const item = WISHES[idx];
      if (!item) return;

      readWishes.add(idx);
      card.classList.add('is-read');
      wishCards.forEach((c) => c.classList.toggle('is-selected', c === card));

      wishDetail.classList.add('is-switching');
      setTimeout(() => {
        wishDetailTitle.textContent = item.title;
        wishDetailBody.textContent = item.body;
        wishDetail.classList.remove('is-switching');
      }, 140);

      wishProgress.textContent = readWishes.size === WISHES.length
        ? 'Quỳnh đã mở trọn vẹn cả 4 điều An mong rồi ♥'
        : `Đã mở ${readWishes.size}/${WISHES.length} điều An mong`;
    });
  });

  /* =========================================================
     14. FINALE DECISION, KEEPSAKE PNG GENERATOR & REPLY
     ========================================================= */
  const TEASE_LINES = [
    'Con bò bình thường ngoan lắm, chỉ hay ngủ quên xíu thôi đại ca.',
    'Đừng “kick” nữa mà, chốt 12/12 cho con bò có danh phận đi Quỳnh 🐄',
    'Bắp ơi bấm nút bên trái mở Chứng nhận 12/12 đi nè.'
  ];

  if (btnTease) {
    btnTease.addEventListener('click', () => {
      teaseNote.textContent = TEASE_LINES[teaseCount % TEASE_LINES.length];
      teaseCount += 1;
    });
  }

  if (btnAcceptTrue) {
    btnAcceptTrue.addEventListener('click', (e) => {
      certificateCard.classList.add('is-unlocked');
      teaseNote.textContent = 'Chốt TRUE 100%! Hết cảnh “hong danh phận” rồi nha 💗🐄';
      const rect = btnAcceptTrue.getBoundingClientRect();
      const cx = e && e.clientX ? e.clientX : rect.left + rect.width / 2;
      const cy = e && e.clientY ? e.clientY : rect.top + rect.height / 2;
      spawnBurst(cx, cy, 26);
      spawnPetals(32);
    });
  }

  async function downloadKeepsakePNG() {
    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.all([
          document.fonts.load('600 96px "Newsreader"'),
          document.fonts.load('italic 600 96px "Newsreader"'),
          document.fonts.load('600 32px "Newsreader"'),
          document.fonts.load('500 20px "Be Vietnam Pro"'),
          document.fonts.load('600 23px "Be Vietnam Pro"'),
          document.fonts.load('700 22px "JetBrains Mono"'),
          document.fonts.load('700 34px "Dancing Script"')
        ]);
        await document.fonts.ready;
      } catch (e) {
        // Proceed with loaded fonts if any individual font fails
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const FONT_SERIF = '"Newsreader", "Times New Roman", serif';
    const FONT_SANS = '"Be Vietnam Pro", "Segoe UI", system-ui, sans-serif';
    const FONT_MONO = '"JetBrains Mono", Consolas, monospace';
    const FONT_SCRIPT = '"Dancing Script", "Newsreader", cursive';

    const drawCenteredFit = (text, x, y, maxWidth, fontSpec, color) => {
      const normalized = text.normalize('NFC');
      ctx.save();
      ctx.fillStyle = color;
      ctx.font = fontSpec;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(normalized, x, y, maxWidth);
      ctx.restore();
    };

    // 1. Warm parchment gradient background
    const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1350);
    bgGrad.addColorStop(0, '#FBF6EC');
    bgGrad.addColorStop(0.5, '#F7EFE1');
    bgGrad.addColorStop(1, '#F3E7D4');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1080, 1350);

    // Soft ambient radial glows
    const g1 = ctx.createRadialGradient(180, 180, 20, 180, 180, 460);
    g1.addColorStop(0, 'rgba(246, 206, 178, 0.55)');
    g1.addColorStop(1, 'rgba(250, 244, 232, 0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, 1080, 1350);

    const g2 = ctx.createRadialGradient(900, 1170, 20, 900, 1170, 500);
    g2.addColorStop(0, 'rgba(226, 204, 174, 0.55)');
    g2.addColorStop(1, 'rgba(250, 244, 232, 0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, 1080, 1350);

    // Subtle cotton-paper grain dots
    ctx.save();
    ctx.fillStyle = 'rgba(130, 95, 60, 0.035)';
    for (let gx = 24; gx < 1080; gx += 28) {
      for (let gy = 24; gy < 1350; gy += 28) {
        if ((gx * 13 + gy * 7) % 5 === 0) {
          ctx.fillRect(gx, gy, 2, 2);
        }
      }
    }
    ctx.restore();

    // 2. Main elevated stationery card
    ctx.save();
    ctx.shadowColor = 'rgba(88, 58, 30, 0.12)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 14;
    ctx.fillStyle = '#FFFDF8';
    ctx.beginPath();
    ctx.roundRect(64, 64, 952, 1222, 34);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = 'rgba(181, 116, 53, 0.30)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(64, 64, 952, 1222, 34);
    ctx.stroke();

    // Inner dashed stationery frame
    ctx.save();
    ctx.setLineDash([9, 8]);
    ctx.strokeStyle = 'rgba(188, 94, 66, 0.32)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(88, 88, 904, 1174, 24);
    ctx.stroke();
    ctx.restore();

    // Corner botanical / geometric accents
    const corners = [
      [112, 112],
      [968, 112],
      [112, 1238],
      [968, 1238]
    ];
    ctx.save();
    ctx.fillStyle = 'rgba(188, 94, 66, 0.45)';
    ctx.font = `600 16px ${FONT_SERIF}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    corners.forEach(([cx, cy]) => ctx.fillText('✦', cx, cy));
    ctx.restore();

    // 3. Top Stamp Pill & Eyebrow
    ctx.save();
    ctx.fillStyle = '#54785C';
    ctx.beginPath();
    ctx.roundRect(330, 126, 420, 48, 24);
    ctx.fill();
    ctx.restore();

    drawCenteredFit('CHỨNG NHẬN CHÍNH THỨC · TRUE ✓', 540, 157, 390, `700 17px ${FONT_MONO}`, '#FFFDF8');
    drawCenteredFit('LƯU TRỮ KỶ NIỆM · QUỐC HỌC QUY NHƠN', 540, 206, 760, `600 15px ${FONT_MONO}`, '#9B7B5B');

    // 4. Hero Date & Quote
    drawCenteredFit('12 · 12 · 2026', 540, 318, 820, `italic 600 96px ${FONT_SERIF}`, '#BC5E42');
    drawCenteredFit('“Ngày chúng ta lẻ loi hoặc là tạo thành một số chẵn”', 540, 376, 820, `italic 400 26px ${FONT_SERIF}`, '#6E5B4B');

    // Ornamental divider with heart
    ctx.save();
    ctx.strokeStyle = 'rgba(181, 116, 53, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(190, 424);
    ctx.lineTo(492, 424);
    ctx.moveTo(588, 424);
    ctx.lineTo(890, 424);
    ctx.stroke();
    ctx.restore();
    drawCenteredFit('♡', 540, 431, 40, `600 22px ${FONT_SERIF}`, '#BC5E42');

    // 5. Two side-by-side Nameplates
    const drawNameplate = (x, y, w, h, eyebrow, name, sub) => {
      ctx.save();
      ctx.fillStyle = '#FAF3E6';
      ctx.strokeStyle = 'rgba(181, 116, 53, 0.24)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 22);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      const cx = x + w / 2;
      drawCenteredFit(eyebrow, cx, y + 44, w - 36, `700 14px ${FONT_MONO}`, '#96612D');
      drawCenteredFit(name, cx, y + 96, w - 36, `600 32px ${FONT_SERIF}`, '#2C2119');
      drawCenteredFit(sub, cx, y + 138, w - 36, `500 17px ${FONT_SANS}`, '#6E5B4B');
    };

    drawNameplate(134, 466, 386, 174, 'ĐẰNG NÀY', 'Huỳnh Gia An', 'Con bò của Quỳnh 🐄');
    drawNameplate(560, 466, 386, 174, 'ĐẰNG ẤY', 'Ngô Khánh Quỳnh', 'Bắp nhỏ · Ngoại lệ duy nhất 🌽');

    // Connecting heart badge between the two nameplates
    ctx.save();
    ctx.fillStyle = '#FFFDF8';
    ctx.strokeStyle = 'rgba(188, 94, 66, 0.35)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(540, 553, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    drawCenteredFit('💗', 540, 561, 36, `400 20px ${FONT_SANS}`, '#BC5E42');

    // 6. Journey & Stats Summary Box
    ctx.save();
    ctx.fillStyle = '#F4E8D5';
    ctx.strokeStyle = 'rgba(181, 116, 53, 0.24)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(134, 680, 812, 326, 24);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    drawCenteredFit('26/09 (VEXCODE VR)  →  03/11  →  12/12', 540, 740, 740, `700 23px ${FONT_MONO}`, '#8F5620');

    ctx.save();
    ctx.strokeStyle = 'rgba(181, 116, 53, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(190, 772);
    ctx.lineTo(890, 772);
    ctx.stroke();
    ctx.restore();

    drawCenteredFit('33.252 tin nhắn  ·  44 ngày liên tiếp không nghỉ', 540, 834, 740, `600 23px ${FONT_SANS}`, '#2C2119');
    drawCenteredFit('Trạng thái: Hết cảnh hong danh phận · TRUE ✓', 540, 892, 740, `600 20px ${FONT_SANS}`, '#54785C');
    drawCenteredFit('Từ hai chữ VEXCODE VR tới cái gật đầu ngày 12/12', 540, 950, 740, `italic 400 19px ${FONT_SERIF}`, '#7A6655');

    // 7. Handwritten Footer & Keepsake Seal
    drawCenteredFit('Lưu lại một ngày thường đáng nhớ của hai đứa', 540, 1086, 800, `700 38px ${FONT_SCRIPT}`, '#6A5342');
    drawCenteredFit('Quốc Học Quy Nhơn  ·  12/12/2026  ·  🐄 💗 🌽', 540, 1158, 760, `600 20px ${FONT_SANS}`, '#8F5620');

    // Decorative circular wax/ink seal on bottom right
    ctx.save();
    ctx.translate(888, 1152);
    ctx.rotate(-0.22);
    ctx.strokeStyle = 'rgba(188, 94, 66, 0.48)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, 50, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, 0, 42, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(188, 94, 66, 0.65)';
    ctx.textAlign = 'center';
    ctx.font = `700 13px ${FONT_MONO}`;
    ctx.fillText('TRUE ✓', 0, -4);
    ctx.font = `600 12px ${FONT_MONO}`;
    ctx.fillText('12·12·26', 0, 14);
    ctx.restore();

    const link = document.createElement('a');
    link.download = 'an-gui-quynh-12-12.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  if (btnDownloadCard) {
    btnDownloadCard.addEventListener('click', downloadKeepsakePNG);
  }

  if (btnPetals) {
    btnPetals.addEventListener('click', () => spawnPetals(24));
  }

  if (btnReplay) {
    btnReplay.addEventListener('click', () => {
      gateStep = 0;
      gateAnimating = false;
      openEnvelope.classList.remove('is-opening', 'is-letter-taken');
      if (letterCardInside) letterCardInside.classList.remove('is-taken');
      if (doveCourier) {
        doveCourier.style.opacity = '0';
        doveCourier.classList.remove('is-carrying');
      }
      if (doveLayer) {
        doveLayer.querySelectorAll('.flying-letter, .dove-feather, .dove-heart-charge, .heart-particle').forEach((el) => el.remove());
      }
      openEnvelope.setAttribute('aria-label', 'Mở lá thư từ Gia An gửi Khánh Quỳnh');
      openPromptText.textContent = 'Bấm vào phong bì để mở nhé';
      openingGate.classList.remove('is-dismissed', 'is-letter-taken');
      topbar.classList.remove('is-visible');
      if (vinylWidget) vinylWidget.classList.remove('is-visible');
      if (scenePager) scenePager.classList.remove('is-visible');
      if (companionWrap) companionWrap.classList.remove('is-visible');
      goToSection(0, true);
      body.classList.add('is-locked');
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  }

  /* =========================================================
     15. KON PO INTERACTIVE COMPANION (EYE TRACKING & QUIPS)
     ========================================================= */
  function initCompanion() {
    if (!companionBot || !botBubble || !botEyeL || !botEyeR) return;

    const BOT_QUIPS = [
      'Quỳnh ơi uống thuốc và nhỏ mắt chưa á? 🐄💗',
      'Nhắc nhẹ: nhớ uống nước ấm với giữ ấm cổ nha 🐄',
      'An nhớ má lúm nằm bên trái của Quỳnh nè 🤭',
      'Đi đường nhớ né Nguyễn Thái Học nha đại ca!',
      'Từ 03/11 đến 12/12: 33.252 tin nhắn rồi đó 💗',
      'Đi dạo nhớ mặc áo khoác kẻo viêm xoang nha đại ca 🧥💗',
      'Lần này ôm lâu hơn 2 giây nha, không buông vội như 30/11 đâu!'
    ];
    let quipIdx = 0;
    let happyTimer = null;

    function updateEyeLook(clientX, clientY) {
      if (prefersReducedMotion || gateStep < 2) return;
      const r = companionBot.getBoundingClientRect();
      if (!r.width) return;
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = Math.max(-1, Math.min(1, (clientX - cx) / 260));
      const dy = Math.max(-1, Math.min(1, (clientY - cy) / 260));
      const px = (dx * 4.5).toFixed(1) + 'px';
      const py = (dy * 4.2).toFixed(1) + 'px';
      botEyeL.style.setProperty('--px', px);
      botEyeR.style.setProperty('--px', px);
      botEyeL.style.setProperty('--py', py);
      botEyeR.style.setProperty('--py', py);
    }

    window.addEventListener('mousemove', (e) => updateEyeLook(e.clientX, e.clientY), { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches[0]) updateEyeLook(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    // Natural autonomous blinking
    function scheduleBlink() {
      const wait = 2800 + Math.random() * 2400;
      setTimeout(() => {
        if (gateStep >= 2 && !companionBot.classList.contains('is-happy')) {
          botEyeL.classList.add('is-blink');
          botEyeR.classList.add('is-blink');
          setTimeout(() => {
            botEyeL.classList.remove('is-blink');
            botEyeR.classList.remove('is-blink');
          }, 130);
        }
        scheduleBlink();
      }, wait);
    }
    if (!prefersReducedMotion) scheduleBlink();

    // Tap companion for happy arc-eyes / wink + heart burst + quip
    companionBot.addEventListener('click', (e) => {
      if (happyTimer) clearTimeout(happyTimer);
      companionBot.classList.remove('is-happy', 'is-wink');
      const modeClass = quipIdx % 3 === 2 ? 'is-wink' : 'is-happy';
      companionBot.classList.add(modeClass);

      botBubble.textContent = BOT_QUIPS[quipIdx % BOT_QUIPS.length];
      if (companionWrap) companionWrap.classList.add('is-speaking');
      botBubble.classList.add('is-popping');
      setTimeout(() => botBubble.classList.remove('is-popping'), 260);
      quipIdx += 1;

      const r = companionBot.getBoundingClientRect();
      const bx = e && e.clientX ? e.clientX : r.left + r.width / 2;
      const by = e && e.clientY ? e.clientY : r.top + 10;
      spawnBurst(bx, by, 12);

      happyTimer = setTimeout(() => {
        companionBot.classList.remove('is-happy', 'is-wink');
        if (companionWrap) companionWrap.classList.remove('is-speaking');
      }, 3000);
    });
  }

  /* =========================================================
     16. SVG POLAR-PATH SHAPE MORPHING EMBLEM
     ========================================================= */
  function initMorphEmblem() {
    if (!morphEmblemPath || !morphEmblemBtn || !morphEmblemLabel) return;
    const N = 48;

    function buildHeart() {
      const pts = [];
      for (let i = 0; i < N; i++) {
        const t = (i / N) * Math.PI * 2;
        const x = 16 * Math.pow(Math.sin(t), 3) * 2.4;
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 2.4 - 4;
        pts.push([x, y]);
      }
      return pts;
    }

    function buildFlower() {
      const pts = [];
      for (let i = 0; i < N; i++) {
        const t = (i / N) * Math.PI * 2 - Math.PI / 2;
        const r = 30 + 13 * Math.cos(5 * (t + Math.PI / 2));
        pts.push([Math.cos(t) * r, Math.sin(t) * r]);
      }
      return pts;
    }

    function buildStar() {
      const pts = [];
      for (let i = 0; i < N; i++) {
        const t = (i / N) * Math.PI * 2 - Math.PI / 2;
        const wave = Math.pow(0.5 + 0.5 * Math.cos(5 * (t + Math.PI / 2)), 1.7);
        const r = 21 + 23 * wave;
        pts.push([Math.cos(t) * r, Math.sin(t) * r]);
      }
      return pts;
    }

    function buildClover() {
      const pts = [];
      for (let i = 0; i < N; i++) {
        const t = (i / N) * Math.PI * 2 - Math.PI / 2;
        const r = 27 + 14 * Math.cos(4 * (t + Math.PI / 2));
        pts.push([Math.cos(t) * r, Math.sin(t) * r]);
      }
      return pts;
    }

    const SHAPES = [
      { label: '03/11 · Trái tim', pts: buildHeart() },
      { label: 'Hoa của Quỳnh · Cẩm tú cầu', pts: buildFlower() },
      { label: '12/12 · Ngôi sao', pts: buildStar() },
      { label: 'Bình an · May mắn', pts: buildClover() }
    ];

    function ptsToPath(pts) {
      return 'M' + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join('L') + 'Z';
    }

    let shapeIdx = 0;
    let currentPts = SHAPES[0].pts.map((p) => [...p]);
    let morphRaf = null;
    morphEmblemPath.setAttribute('d', ptsToPath(currentPts));

    function morphTo(nextIdx) {
      if (morphRaf) cancelAnimationFrame(morphRaf);
      const fromPts = currentPts.map((p) => [...p]);
      const toPts = SHAPES[nextIdx].pts;
      shapeIdx = nextIdx;
      morphEmblemLabel.textContent = SHAPES[nextIdx].label;

      if (prefersReducedMotion) {
        currentPts = toPts.map((p) => [...p]);
        morphEmblemPath.setAttribute('d', ptsToPath(currentPts));
        return;
      }

      const start = performance.now();
      const dur = 760;
      function step(now) {
        const p = Math.min(1, (now - start) / dur);
        // Smooth elastic easeOutBack
        const c1 = 1.45;
        const c3 = c1 + 1;
        const eased = 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);

        currentPts = fromPts.map((fp, i) => [
          fp[0] + (toPts[i][0] - fp[0]) * eased,
          fp[1] + (toPts[i][1] - fp[1]) * eased
        ]);
        morphEmblemPath.setAttribute('d', ptsToPath(currentPts));

        if (p < 1) {
          morphRaf = requestAnimationFrame(step);
        } else {
          morphRaf = null;
        }
      }
      morphRaf = requestAnimationFrame(step);
    }

    morphEmblemBtn.addEventListener('click', (e) => {
      morphTo((shapeIdx + 1) % SHAPES.length);
      const r = morphEmblemBtn.getBoundingClientRect();
      spawnBurst(e.clientX || r.left + 20, e.clientY || r.top + 20, 10);
    });

    if (!prefersReducedMotion) {
      setInterval(() => {
        if (gateStep >= 2 && currentSecIdx === 0 && !document.hidden) {
          morphTo((shapeIdx + 1) % SHAPES.length);
        }
      }, 3800);
    }
  }

  /* =========================================================
     18. MEMORY ALBUM (11 PHOTOS + 1 VIDEO) & LIGHTBOX
     ========================================================= */
  function initMemoryAlbum() {
    const grid = document.getElementById('memory-grid');
    const videosGrid = document.getElementById('memory-videos-grid');
    const lightbox = document.getElementById('memory-lightbox');
    const backdrop = document.getElementById('lightbox-backdrop');
    const btnClose = document.getElementById('lightbox-close');
    const btnPrev = document.getElementById('lightbox-prev');
    const btnNext = document.getElementById('lightbox-next');
    const imgEl = document.getElementById('lightbox-img');
    const countEl = document.getElementById('lightbox-count');
    const captionEl = document.getElementById('lightbox-caption');
    const btnUsePolaroid = document.getElementById('lightbox-use-polaroid');

    const MEMORIES = [
      { src: 'assets/memories/vai-ke-vai-1.jpg', caption: 'Album của Quỳnh 🐄💗' },
      { src: 'assets/memories/vai-ke-vai-2.jpg', caption: 'Album của Quỳnh 🐄💗' },
      { src: 'assets/memories/chi-em-than-thiet.jpg', caption: 'Album của Quỳnh 🐄💗' },
      { src: 'assets/memories/chung-nhan-scip.jpg', caption: 'Album của Quỳnh 🐄💗' },
      { src: 'assets/memories/meet-chong-cam.jpg', caption: 'Album của Quỳnh 🐄💗' },
      { src: 'assets/memories/meet-hai-nguoi.jpg', caption: 'Album của Quỳnh 🐄💗' },
      { src: 'assets/memories/call-cuoi-mim.jpg', caption: 'Album của Quỳnh 🐄💗' },
      { src: 'assets/memories/photobooth-sao.jpg', caption: 'Album của Quỳnh 🐄💗' },
      { src: 'assets/memories/selfie-ao-trang.jpg', caption: 'Album của Quỳnh 🐄💗' },
      { src: 'assets/memories/selfie-can-mat.jpg', caption: 'Album của Quỳnh 🐄💗' },
      { src: 'assets/memories/selfie-buoi-toi.jpg', caption: 'Album của Quỳnh 🐄💗' },
      ...Array.from({ length: 23 }, (_, i) => {
        const num = String(i + 12).padStart(2, '0');
        return {
          src: `assets/memories/khanh-quynh/kq-photo-${num}.jpg`,
          caption: 'Album của Quỳnh 🐄💗'
        };
      })
    ];

    const MEMORY_VIDEOS = [
      { src: 'assets/memories/ky-niem.mp4', label: 'Video 1', caption: 'Thước phim nhỏ của hai đứa 🎞️' },
      { src: 'assets/memories/khanh-quynh/kq-video-01.mp4', label: 'Video 2', caption: 'Khoảnh khắc nhỏ của Quỳnh · 02 🎞️' },
      { src: 'assets/memories/khanh-quynh/kq-video-02.mp4', label: 'Video 3', caption: 'Khoảnh khắc nhỏ của Quỳnh · 03 🎞️' },
      { src: 'assets/memories/khanh-quynh/kq-video-04.mp4', label: 'Video 4', caption: 'Khoảnh khắc nhỏ của Quỳnh · 04 🎞️' },
      { src: 'assets/memories/khanh-quynh/kq-video-05.mp4', label: 'Video 5', caption: 'Khoảnh khắc nhỏ của Quỳnh · 05 🎞️' }
    ];

    const videoEls = [];
    if (videosGrid) {
      videosGrid.innerHTML = '';
      MEMORY_VIDEOS.forEach((v, idx) => {
        const card = document.createElement('div');
        card.className = 'memory-video-card';
        card.innerHTML = `
          <div class="memory-video-frame">
            <video class="memory-video" src="${v.src}" controls playsinline preload="metadata"></video>
          </div>
          <div class="memory-video-meta">
            <span class="memory-tag">VIDEO ${idx + 1} / ${MEMORY_VIDEOS.length} · KỶ NIỆM</span>
            <p>${v.caption}</p>
          </div>
        `;
        const vid = card.querySelector('video');
        if (vid) videoEls.push(vid);
        videosGrid.appendChild(card);
      });
    }

    let activeIdx = 0;
    let musicWasPlayingBeforeVideo = false;

    function openLightbox(idx) {
      if (!lightbox || !imgEl) return;
      activeIdx = (idx + MEMORIES.length) % MEMORIES.length;
      const item = MEMORIES[activeIdx];
      imgEl.src = item.src;
      imgEl.alt = item.caption;
      if (countEl) countEl.textContent = `${activeIdx + 1} / ${MEMORIES.length}`;
      if (captionEl) captionEl.textContent = item.caption;
      lightbox.hidden = false;
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.hidden = true;
    }

    if (grid) {
      grid.innerHTML = '';
      MEMORIES.forEach((item, idx) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'memory-card';
        card.innerHTML = `
          <div class="memory-thumb">
            <img src="${item.src}" alt="${item.caption}" loading="lazy">
          </div>
          <span class="memory-caption">${item.caption}</span>
        `;
        card.addEventListener('click', () => openLightbox(idx));
        grid.appendChild(card);
      });
    }

    if (backdrop) backdrop.addEventListener('click', closeLightbox);
    if (btnClose) btnClose.addEventListener('click', closeLightbox);
    if (btnPrev) btnPrev.addEventListener('click', () => openLightbox(activeIdx - 1));
    if (btnNext) btnNext.addEventListener('click', () => openLightbox(activeIdx + 1));

    if (btnUsePolaroid) {
      btnUsePolaroid.addEventListener('click', () => {
        const item = MEMORIES[activeIdx];
        if (polaroidPhoto && item) {
          polaroidPhoto.src = item.src;
          polaroidPhoto.alt = item.caption;
          setDevelopLevel(100);
        }
        closeLightbox();
        if (polaroid) {
          polaroid.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (!lightbox || lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') openLightbox(activeIdx - 1);
      else if (e.key === 'ArrowRight') openLightbox(activeIdx + 1);
    });

    if (videoEls.length) {
      const maybeResumeMusic = () => {
        const anyPlaying = videoEls.some((v) => !v.paused && !v.ended);
        if (!anyPlaying && musicWasPlayingBeforeVideo && bgMusic) {
          musicWasPlayingBeforeVideo = false;
          fadeInMusic();
        }
      };

      videoEls.forEach((vid) => {
        vid.addEventListener('play', () => {
          videoEls.forEach((other) => {
            if (other !== vid && !other.paused) other.pause();
          });
          if (bgMusic && !bgMusic.paused) {
            musicWasPlayingBeforeVideo = true;
            bgMusic.pause();
          }
        });
        vid.addEventListener('pause', maybeResumeMusic);
        vid.addEventListener('ended', maybeResumeMusic);
      });
    }
  }

  /* =========================================================
     17. INITIALIZE EVERYTHING
     ========================================================= */
  renderRhythmChart();
  renderStreakGrid();
  renderTimeline();
  renderDossier(currentTab);
  initAtmosphere();
  initCompanion();
  initMorphEmblem();
  initMemoryAlbum();
})();
