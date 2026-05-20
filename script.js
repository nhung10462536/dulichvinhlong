// ==========================
// 1. KHỞI TẠO BẢN ĐỒ
// ==========================
var map = L.map('map', {
    minZoom: 2
}).setView([10.25, 105.95], 11);

// ==========================
// 2. LỚP BẢN ĐỒ OSM
// ==========================
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    noWrap: true
}).addTo(map);

// ==========================
// 3. DỮ LIỆU ĐỊA ĐIỂM
// ==========================
var locations = [

{
    id: 1,
    lat: 10.252,
    lng: 105.961,

    title: `
    <span style="font-size:30px;">
        <b>Cầu Mỹ Thuận</b>
    </span>
    `,

    desc: `
    <span style="font-size:20px; line-height:1.8;">

    <b>Cầu Mỹ Thuận – biểu tượng hiện đại nối đôi bờ sông Tiền miền Tây</b><br>

    <b>Công trình giao thông mang tính biểu tượng của miền Tây</b><br>
    Bắc qua Sông Tiền, Cầu Mỹ Thuận nối liền tỉnh Tiền Giang và Vĩnh Long, được xem là một trong những công trình giao thông nổi bật và có ý nghĩa quan trọng nhất của miền Tây Nam Bộ. Trước khi cây cầu xuất hiện, việc di chuyển qua sông chủ yếu dựa vào phà Mỹ Thuận, thường mất nhiều thời gian và phụ thuộc vào lượng nước, thời tiết.
Sự ra đời của cầu không chỉ giúp việc đi lại thuận tiện hơn mà còn mở ra bước phát triển lớn về kinh tế, giao thương và du lịch cho toàn khu vực Đồng bằng sông Cửu Long.
<br><br>

    <b>Cây cầu dây văng đầu tiên của Việt Nam</b><br>
    Khánh thành vào năm 2000, Cầu Mỹ Thuận là cây cầu dây văng đầu tiên được xây dựng tại Việt Nam. Đây từng được xem là công trình mang tính đột phá về kỹ thuật và kiến trúc giao thông thời bấy giờ.
Thiết kế dây văng hiện đại cùng hai trụ tháp cao vươn lên giữa dòng sông tạo nên hình ảnh rất ấn tượng. Không chỉ mang vai trò giao thông, cây cầu còn trở thành biểu tượng cho sự đổi mới và phát triển của miền Tây.
<br><br>
    <img class="content-body-img" src="img/CauMyThuan2.png" alt="Cầu Mỹ Thuận góc nhìn từ xa"><br>

    <b>Vẻ đẹp nổi bật giữa dòng sông Tiền</b><br>
    Từ xa nhìn lại, Cầu Mỹ Thuận nổi bật với những dây cáp trắng tỏa rộng như cánh quạt giữa nền trời xanh và dòng sông mênh mông. Ban ngày, cây cầu mang vẻ đẹp hiện đại, mạnh mẽ; còn khi đêm xuống, hệ thống đèn chiếu sáng khiến toàn bộ công trình trở nên lung linh và cực kỳ nổi bật.
Đặc biệt vào lúc bình minh hoặc hoàng hôn, ánh nắng phản chiếu lên mặt nước và thân cầu tạo nên khung cảnh rất đẹp, trở thành background yêu thích của nhiều du khách và nhiếp ảnh gia.
<br><br>

    <b>Góc check-in nổi tiếng miền Tây</b><br>
    Không chỉ là công trình giao thông, Cầu Mỹ Thuận còn là điểm check-in nổi tiếng mỗi khi du khách ghé Vĩnh Long hoặc Tiền Giang. Từ các bến sông, quán cà phê ven sông hay trên những con đường dẫn lên cầu, du khách đều có thể ngắm nhìn toàn cảnh cây cầu vô cùng ấn tượng.
Nhiều người thích dừng chân ngắm cảnh, chụp ảnh hoặc đơn giản là tận hưởng gió sông mát rượi và cảm giác thư thái giữa không gian rộng lớn của miền Tây sông nước.
<br><br>

    <b>Gắn liền với ký ức của nhiều thế hệ miền Tây</b><br>
    Đối với người dân miền Tây, Cầu Mỹ Thuận không chỉ là cây cầu giao thông mà còn gắn liền với nhiều ký ức và sự thay đổi của vùng đất này. Từ những ngày còn chen chúc qua phà đến khi có cây cầu hiện đại nối liền đôi bờ, nơi đây đã chứng kiến bước chuyển mình mạnh mẽ của cả khu vực.
Chính vì vậy, cây cầu mang ý nghĩa không chỉ về kinh tế mà còn về tinh thần và niềm tự hào của người dân Đồng bằng sông Cửu Long.<br><br>

<img class="content-body-img" src="img/CauMyThuan4.png" alt="Cầu Mỹ Thuận góc nhìn từ xa"><br>

    <b>Điểm kết nối du lịch miền Tây</b><br>
    Nhờ vị trí quan trọng, Cầu Mỹ Thuận cũng là cửa ngõ kết nối nhiều điểm du lịch nổi tiếng của miền Tây như Cù Lao An Bình, Chùa Phật Ngọc Xá Lợi hay các vườn trái cây đặc trưng của Vĩnh Long và Tiền Giang.
Nhiều du khách xem việc đi qua cầu như một dấu mốc “chính thức đặt chân đến miền Tây”, bởi từ đây khung cảnh sông nước, vườn cây và nhịp sống miền quê bắt đầu hiện ra rõ nét.<br><br>

    <b>Giá trị và ý nghĩa đặc biệt</b><br>
    Cầu Mỹ Thuận không chỉ là công trình giao thông hiện đại mà còn là biểu tượng cho sự phát triển của miền Tây Nam Bộ. Cây cầu đại diện cho sự kết nối, đổi mới và khát vọng vươn lên của vùng đất sông nước giàu tiềm năng.
Giữa dòng sông Tiền rộng lớn, hình ảnh Cầu Mỹ Thuận vẫn luôn nổi bật như một dấu ấn đặc biệt — vừa hiện đại, vừa gần gũi, gắn bó với đời sống và ký ức của nhiều thế hệ người miền Tây.

    </span>
    `,
    img: "img/CauMyThuan3.png"
},

{
    id: 2,
    lat: 10.240,
    lng: 105.970,

    title: `
    <span style="font-size:30px;">
        <b>Khu du lịch Vinh Sang</b>
    </span>
    `,

    desc: `
    <span style="font-size:20px; line-height:1.8;">

    <b>Điểm du lịch nổi tiếng giữa lòng sông nước Vĩnh Long</b><br>

    Nằm tại xã An Bình, huyện Long Hồ, tỉnh Vĩnh Long, Khu du lịch Vinh Sang là một trong những điểm tham quan sinh thái nổi tiếng nhất miền Tây Nam Bộ. Bao quanh bởi những con rạch nhỏ, vườn cây xanh mát và không gian sông nước đặc trưng, nơi đây mang đến cảm giác vừa thư giãn vừa cực kỳ gần gũi với thiên nhiên.
Nhờ vị trí nằm gần Cù Lao An Bình, du khách có thể dễ dàng kết hợp tham quan nhiều địa điểm nổi tiếng khác của Vĩnh Long trong cùng chuyến đi.
<br><br>

    <b>Không gian miệt vườn xanh mát đậm chất miền Tây</b><br>
    Điểm khiến nhiều người yêu thích Vinh Sang chính là không gian rộng rãi, phủ đầy cây xanh và mang đậm nét miệt vườn Nam Bộ. Những hàng dừa, ao cá, vườn trái cây cùng các con đường nhỏ ven sông tạo nên khung cảnh rất yên bình và thư thái.
Dù là đi cùng gia đình, bạn bè hay theo đoàn du lịch, nơi đây đều mang lại cảm giác gần gũi như đang về quê miền Tây thật sự.<br><br>

<img class="content-body-img" src="img/khudulichvinhsang.png" alt="Khu du lịch Vinh Sang"><br>

    <b>Trải nghiệm “làm nông dân miền Tây” cực thú vị</b><br>
    Một trong những hoạt động hấp dẫn nhất tại Vinh Sang là trải nghiệm các trò chơi dân gian và cuộc sống nông thôn miền Tây. Du khách có thể thử đi cầu khỉ, chèo xuồng, bắt cá dưới mương hay tham gia tát mương bắt cá — những hoạt động vừa vui vừa đậm chất miền quê.
Đặc biệt, cảm giác lội bùn bắt cá cùng bạn bè khiến nhiều người thích thú vì vừa giải trí vừa tạo ra những khoảnh khắc cực kỳ đáng nhớ.<br><br>

    <b>Vườn trái cây sai trĩu quanh năm</b><br>
    Đến Khu du lịch Vinh Sang, du khách còn được tham quan các vườn trái cây đặc sản miền Tây như chôm chôm, măng cụt, nhãn hay sầu riêng tùy mùa.
Việc tự tay hái trái và thưởng thức ngay tại vườn mang lại trải nghiệm rất “miền Tây chính hiệu” — tươi ngon, dân dã nhưng cực kỳ cuốn hút.<br><br>

    <b>Khu vui chơi dân gian phù hợp mọi lứa tuổi</b><br>
    Ngoài trải nghiệm sinh thái, Vinh Sang còn có nhiều trò chơi dân gian và hoạt động ngoài trời phù hợp cho cả trẻ em lẫn người lớn. Những trò như đua heo, câu cá sấu, đi xe đạp qua cầu hay chèo thuyền luôn tạo không khí sôi động và vui nhộn cho du khách.
Chính sự kết hợp giữa thiên nhiên và giải trí đã khiến nơi đây trở thành địa điểm du lịch cuối tuần được nhiều gia đình yêu thích.<br><br>
    
<img class="content-body-img" src="img/khudulichvinhsang 4.png" alt="Khu du lịch Vinh Sang"><br>

<b>Thưởng thức đặc sản miền Tây hấp dẫn</b><br>
    Ẩm thực tại Vinh Sang mang đậm hương vị miền Tây với nhiều món đặc sản dân dã như:
Cá tai tượng chiên xù<br>
Lẩu mắm<br>
Bánh xèo<br>
Các món ăn được chế biến từ nguyên liệu tươi ngon địa phương, mang hương vị đậm đà và rất phù hợp để thưởng thức sau khi tham gia các hoạt động vui chơi ngoài trời.<br><br>

<b>Không gian nghỉ dưỡng gần gũi thiên nhiên</b><br>
Không quá hiện đại hay sang trọng theo kiểu resort lớn, Vinh Sang hấp dẫn bởi sự mộc mạc và thư thái. Nhiều du khách đến đây đơn giản chỉ để tận hưởng không khí trong lành, ngồi ngắm sông nước hay nghe tiếng chim giữa vườn cây xanh mát.
Đây cũng là nơi phù hợp để “đổi gió” cuối tuần, tránh xa nhịp sống thành phố ồn ào và tìm lại cảm giác nhẹ nhàng, bình yên. <br><br>

<img class="content-body-img" src="img/khudulichvinhsang 3.png" alt="Khu du lịch Vinh Sang"><br>

<b>Giá trị và sức hút đặc biệt của Vinh Sang</b><br>
Khu du lịch Vinh Sang không chỉ là khu du lịch sinh thái nổi tiếng mà còn góp phần quảng bá văn hóa miệt vườn và đời sống miền Tây Nam Bộ đến với du khách gần xa.
Sự kết hợp giữa thiên nhiên, trò chơi dân gian, ẩm thực và trải nghiệm nông nghiệp đã tạo nên nét cuốn hút rất riêng cho nơi đây — một điểm đến vừa vui nhộn, vừa bình yên, đậm chất miền Tây khó quên. <br><br>

    </span>
    `,

    img: "img/khudulichvinhsang 2.png"
},

{
    id: 3,
    lat: 9.619,
    lng: 106.558,

    title: `
    <span style="font-size:30px;">
        <b>Biển Ba Động</b>
    </span>
    `,

    desc: `
    <span style="font-size:20px; line-height:1.8;">

    <b>Biển Ba Động – bãi biển hoang sơ hiếm hoi của miền Tây</b><br>

    Nằm tại thị xã Duyên Hải, tỉnh Trà Vinh, Biển Ba Động cách Vĩnh Long khoảng 60–70 km và là một trong số ít bãi biển nổi tiếng của miền Tây Nam Bộ. Không quá náo nhiệt hay đông đúc như nhiều điểm du lịch biển khác, nơi đây gây ấn tượng bởi vẻ đẹp giản dị, nguyên sơ và cực kỳ thư thái.
Ngay từ khi đặt chân tới Ba Động, nhiều người đã cảm nhận được bầu không khí mát lành đặc trưng của vùng biển miền Tây — nhẹ nhàng, yên bình và rất dễ chịu.<br><br>

    <b>Vẻ đẹp hoang sơ khiến ai cũng muốn “đi trốn”</b><br>
    Điều đặc biệt nhất của Biển Ba Động chính là nét đẹp tự nhiên chưa bị du lịch hóa quá nhiều. Không có quá nhiều công trình hiện đại hay sự ồn ào của các khu vui chơi đông đúc, nơi đây vẫn giữ được vẻ mộc mạc vốn có của biển miền Tây.
Chính sự yên tĩnh ấy lại trở thành điều khiến nhiều người yêu thích Ba Động — một nơi lý tưởng để tạm rời xa nhịp sống vội vã và tìm lại cảm giác thư giãn thật sự.<br><br>

<img class="content-body-img" src="img/BaDong3.png" alt="Biển Ba Động"><br>

    <b>Rừng phi lao xanh mát ven biển</b><br>
   Dọc theo bờ biển là những hàng phi lao cao vút chạy dài tạo nên khung cảnh rất đặc trưng của Ba Động. Những tán cây xanh không chỉ giúp chắn gió, giữ cát mà còn mang đến không gian mát mẻ và cực kỳ chill cho du khách.
Tiếng gió biển hòa cùng tiếng lá phi lao xào xạc tạo cảm giác rất yên bình, nhất là vào buổi chiều khi ánh nắng bắt đầu dịu xuống.<br><br>

    <b>Bãi cát dài và không gian cực kỳ thư thái</b><br>
    Biển Ba Động sở hữu bãi cát dài, thoải và khá rộng, rất thích hợp để đi dạo, thư giãn hoặc ngồi ngắm sóng biển. Dù không quá sôi động, nơi đây lại có kiểu đẹp nhẹ nhàng khiến người ta càng ở lâu càng thấy dễ chịu.
Nhiều du khách thích đơn giản chỉ là đi chân trần trên cát, nghe tiếng sóng biển và tận hưởng bầu không khí trong lành — cảm giác rất khác với sự ồn ào thường thấy ở các thành phố lớn. <br><br>

<img class="content-body-img" src="img/BaDong5.png" alt="Biển Ba Động"><br>

    <b>Bình minh và hoàng hôn đẹp như phim</b><br>
Một trong những khoảnh khắc được yêu thích nhất tại Ba Động chính là lúc bình minh và hoàng hôn. Ánh nắng nhẹ phủ lên mặt biển cùng sắc trời chuyển màu tạo nên khung cảnh cực kỳ “ăn ảnh” và lãng mạn.
Đây cũng là thời điểm nhiều người tranh thủ chụp ảnh, check-in hoặc đơn giản là ngồi yên ngắm biển. Không cần quá nhiều góc decor cầu kỳ, chính vẻ đẹp tự nhiên nơi đây đã đủ tạo nên những khung hình rất cuốn hút. <br><br>

<b>Những trải nghiệm gần gũi với thiên nhiên</b><br>
Đến Ba Động, du khách có thể tham gia nhiều hoạt động thư giãn như tắm biển, dạo chơi ven bờ hay cắm trại dưới rừng phi lao. Không gian rộng rãi và thoáng đãng khiến nơi đây rất phù hợp cho các buổi picnic cùng gia đình hoặc bạn bè.
Ngoài ra, việc ngồi bên bờ biển nghe sóng vỗ, tận hưởng gió mát và không khí yên bình cũng đã là một trải nghiệm đáng nhớ đối với nhiều người.<br><br>

<img class="content-body-img" src="img/BaDong4.png" alt="Biển Ba Động"><br>

<b>Hải sản tươi ngon đậm vị miền biển</b><br>
Một điều không thể bỏ qua khi đến Ba Động chính là các món hải sản tươi sống như nghêu, sò, cua hay tôm biển. Hải sản ở đây thường được chế biến đơn giản nhưng vẫn giữ được vị ngọt tự nhiên rất hấp dẫn.
Ngồi thưởng thức hải sản giữa không gian biển lộng gió mang lại cảm giác rất chill và đúng chất du lịch miền biển miền Tây.<br><br>

<b>Giá trị và ý nghĩa đặc biệt của Ba Động</b><br>
Biển Ba Động không chỉ là điểm nghỉ dưỡng gần gũi với thiên nhiên mà còn góp phần thúc đẩy du lịch biển của tỉnh Trà Vinh nói riêng và miền Tây Nam Bộ nói chung.
Giữa thời điểm nhiều bãi biển ngày càng đông đúc và hiện đại hóa, Ba Động vẫn giữ được vẻ đẹp nguyên sơ, không khí trong lành và sự bình yên rất riêng. Chính điều đó đã khiến nơi đây trở thành điểm đến lý tưởng cho những ai muốn “đi trốn” khỏi sự ồn ào để tìm lại cảm giác thư thái và nhẹ nhàng giữa thiên nhiên.<br><br>

    </span>
    `,

    img: "img/BaDong.png"
},

{
    id: 4,
    lat: 10.279,
    lng: 105.952,

    title: `
    <span style="font-size:30px;">
        <b>Cù Lao An Bình</b>
    </span>
    `,

    desc: `
    <span style="font-size:20px; line-height:1.8;">

    <b>Vị trí đặc biệt giữa dòng sông Tiền</b><br>

    Nằm yên bình giữa dòng Sông Tiền, Cù Lao An Bình thuộc huyện Long Hồ, tỉnh Vĩnh Long và được xem là một trong những điểm du lịch sinh thái nổi tiếng nhất miền Tây Nam Bộ. Từ xa nhìn lại, cù lao như một “ốc đảo xanh” nổi bật giữa mênh mông sông nước với những vườn cây trĩu quả, hàng dừa nghiêng bóng và không khí cực kỳ trong lành. Chỉ cần đặt chân tới đây thôi là cảm giác ồn ào, áp lực gần như tan biến hết.<br><br>

    <b>Thiên đường trái cây ngọt ngào quanh năm</b><br>
    Nhắc đến Cù Lao An Bình là nhắc đến những khu vườn trái cây rộng bạt ngàn với đủ loại đặc sản miền Tây như chôm chôm, nhãn, xoài, măng cụt hay sầu riêng. Vào mùa trái chín, cả khu vườn rực rỡ sắc màu, thơm lừng khiến ai đi ngang cũng khó cưỡng lại. Điều thú vị nhất là du khách có thể tự tay hái trái cây và thưởng thức ngay tại chỗ — vừa tươi, vừa ngọt, vừa đúng chuẩn trải nghiệm miệt vườn chính hiệu.<br><br>

    <img class="content-body-img" src="img/Cu Lao An Binh 4.png" alt="Cù Lao An Bình"><br>

    <b>Không gian xanh mát và bình yên</b><br>
    Điểm khiến nhiều người yêu thích Cù Lao An Bình không chỉ nằm ở cảnh đẹp mà còn ở cảm giác thư thái hiếm có. Những con rạch nhỏ len lỏi dưới bóng dừa, tiếng chim hót, tiếng nước chảy nhẹ và gió sông mát rượi tạo nên khung cảnh rất dễ chịu. Đây là nơi mà chỉ cần ngồi ngắm cảnh thôi cũng đủ thấy lòng nhẹ nhàng hơn rất nhiều.<br><br>

    <b>Nét đẹp miền Tây mộc mạc và gần gũi</b><br>
    Cù lao vẫn giữ được vẻ đẹp đặc trưng của làng quê Nam Bộ với nhà vườn truyền thống, cầu khỉ, xuồng ghe và những con đường nhỏ rợp bóng cây. Người dân nơi đây thân thiện, hiếu khách và chân chất. Nếu ở homestay, du khách còn có cơ hội sinh hoạt cùng người dân địa phương, tự nấu ăn, chèo xuồng hay nghe kể chuyện miền Tây — mang lại cảm giác gần gũi như đang về quê.<br><br>

<img class="content-body-img" src="img/Cu Lao An Binh 2.png" alt="Cù Lao An Bình"><br>

    <b>Trải nghiệm chèo xuồng đậm chất miền Tây</b><br>
Một hoạt động mà hầu như du khách nào cũng muốn thử là chèo xuồng qua những con kênh nhỏ. Ngồi trên chiếc xuồng len lỏi giữa hai hàng dừa nước xanh rì, nghe tiếng mái chèo khua nhẹ mặt nước mới cảm nhận rõ nét vẻ đẹp rất riêng của miền Tây: không quá náo nhiệt nhưng lại khiến người ta nhớ mãi.
Đờn ca tài tử – nét văn hóa đặc trưng Nam Bộ
Ngoài cảnh đẹp, Cù Lao An Bình còn hấp dẫn bởi Đờn ca tài tử Nam Bộ — loại hình nghệ thuật truyền thống đặc trưng của miền Tây. Những giai điệu mộc mạc, sâu lắng vang lên giữa không gian sông nước tạo nên cảm giác vừa thư giãn vừa đầy hoài niệm. Đây cũng là nét văn hóa góp phần gìn giữ bản sắc Nam Bộ xưa. <br><br>

<img class="content-body-img" src="img/Cu Lao An Binh 3.png" alt="Cù Lao An Bình"><br>

   <b> Ẩm thực miền Tây hấp dẫn</b><br>
Đến cù lao mà bỏ qua ẩm thực thì thật đáng tiếc. Nơi đây có nhiều món đặc sản hấp dẫn như Cá tai tượng chiên xù vàng giòn, Lẩu mắm đậm vị hay Bánh xèo nóng hổi ăn cùng rau vườn tươi xanh. Các món ăn đều mang hương vị dân dã nhưng rất đậm đà và khó quên.<br><br>
    <b>Giá trị đặc biệt của Cù Lao An Bình</b><br>
Không chỉ là điểm du lịch sinh thái nổi tiếng, Cù Lao An Bình còn là nơi lưu giữ vẻ đẹp văn hóa, lối sống và nghề làm vườn truyền thống của người dân miền Tây. Giữa nhịp sống hiện đại ngày càng phát triển, nơi đây vẫn giữ được nét bình dị, chân thật và yên bình hiếm có.
Điều đặc sắc nhất của Cù Lao An Bình chính là cảm giác được hòa mình vào thiên nhiên miệt vườn đúng nghĩa — gần gũi, thư thái và đậm chất Nam Bộ trong từng khoảnh khắc.<br><br>

    </span>
    `,

    img: "img/Cu Lao An Binh.png"
},

{
    id: 5,
    lat: 9.960,
    lng: 105.919,

    title: `
    <span style="font-size:30px;">
        <b>Chợ nổi Trà Ôn</b>
    </span>
    `,

    desc: `
    <span style="font-size:20px; line-height:1.8;">

    <b>Nơi giao nhau của những dòng sông</b><br>

    Nằm tại ngã ba giữa Sông Hậu và Sông Mang Thít, Chợ nổi Trà Ôn thuộc huyện Trà Ôn, tỉnh Vĩnh Long, gần khu vực giáp ranh với Trà Vinh. Đây được xem là một trong những chợ nổi lâu đời nhất miền Tây Nam Bộ với lịch sử hình thành hơn 100 năm. Không quá đông đúc hay hiện đại như nhiều khu du lịch khác, nơi đây vẫn giữ được vẻ đẹp mộc mạc, chân chất và đậm hơi thở miền sông nước.<br><br>

    <b>Vẻ đẹp văn hóa truyền thống còn lưu giữ đến hôm nay</b><br>
    Điều làm nên sức hút đặc biệt của Chợ nổi Trà Ôn chính là nét văn hóa giao thương trên sông vẫn được duy trì qua nhiều thế hệ. Những chiếc ghe, xuồng chở đầy nông sản lênh đênh giữa dòng nước tạo nên khung cảnh rất đặc trưng của miền Tây xưa. Cuộc sống nơi đây diễn ra chậm rãi nhưng đầy sức sống, phản ánh rõ nét nếp sinh hoạt và lao động của người dân vùng hạ lưu sông Hậu.<br><br>

<img class="content-body-img" src="img/Chợ Nổi 2.png" alt="Chợ nổi Trà Ôn"><br>

    <b>Chợ họp theo con nước – nét riêng hiếm nơi nào có</b><br>
    Không giống nhiều chợ nổi khác thường họp vào sáng sớm theo giờ cố định, Chợ nổi Trà Ôn lại nhộn nhịp nhất khi nước bắt đầu lớn. Nước càng dâng cao thì ghe xuồng từ khắp nơi càng tập trung đông đúc, tạo nên khung cảnh tấp nập giữa mênh mông sông nước. Chính nhịp sống “theo con nước” ấy đã làm nên nét riêng rất đặc biệt của chợ nổi này.<br><br>

    <b>“Cây bẹo” – cách quảng cáo độc đáo của miền Tây</b><br>
    Một hình ảnh cực kỳ quen thuộc tại chợ nổi là những cây sào dài được dựng trên ghe, gọi là “cây bẹo”. Người bán sẽ treo sản phẩm mình kinh doanh lên đó như cam sành, bưởi Năm Roi, khoai lang hay dưa hấu để khách từ xa có thể nhận biết. Không cần bảng hiệu hay loa quảng cáo, chỉ với cây bẹo đơn giản, cả khu chợ đã mang đậm màu sắc văn hóa thương hồ miền Tây.<br><br>

    <img class="content-body-img" src="img/Chợ Nổi 3.png" alt="Chợ nổi Trà Ôn"><br>

    <b>Nơi giao thoa văn hóa Kinh – Hoa – Khmer</b><br>
Chợ nổi Trà Ôn không chỉ là nơi buôn bán mà còn là điểm giao lưu văn hóa của nhiều cộng đồng dân cư khác nhau, đặc biệt là người Kinh, Hoa và Khmer. Chính sự giao thoa ấy đã tạo nên nét sinh hoạt độc đáo, từ tiếng nói, món ăn cho đến phong cách mua bán. Tất cả hòa quyện lại tạo nên bầu không khí rất riêng mà khó nơi nào có được.
Ẩm thực “trên sóng” mang hương vị khó quên
Một trong những trải nghiệm thú vị nhất khi đến chợ nổi là thưởng thức món ăn ngay trên ghe thuyền giữa không gian sông nước. Nổi tiếng nhất là món bún bò viên Trà Ôn nóng hổi với nước dùng đậm đà, ăn giữa buổi sáng se lạnh trên sông tạo cảm giác cực kỳ đặc biệt.
Ngoài ra còn có Cá cháy — loại cá đặc sản quý hiếm của vùng nước lợ nơi đây. Cá cháy kho rứa hoặc nấu canh chua là những món ăn được nhiều du khách săn đón bởi hương vị thơm ngon rất riêng và không phải lúc nào cũng có thể thưởng thức.<br><br>

<img class="content-body-img" src="img/Chợ Nổi 4.png" alt="Chợ nổi Trà Ôn"><br>

<b>Khu du lịch sinh thái Chợ nổi Trà Ôn – hơi thở mới cho văn hóa cũ</b><br>
Để bảo tồn nét đẹp chợ nổi đang dần mai một theo thời gian, địa phương đã phát triển mô hình du lịch sinh thái tại Cồn Long Hưng. Nơi đây mang đến nhiều trải nghiệm dân dã đậm chất miền Tây như chèo SUP, tắm bùn, bắt cá hay đi cầu khỉ.
Du khách còn có thể thưởng thức Đờn ca tài tử Nam Bộ ngay tại các nhà vườn hoặc trên ghe thuyền giữa không gian sông nước yên bình. Bên cạnh đó là những vườn trái cây sai trĩu với nhãn, cam sành, bưởi chín mọng cho khách tham quan và tự tay hái thưởng thức.<br><br>

<b>Giá trị đặc biệt của Chợ nổi Trà Ôn</b><br>
Không chỉ đơn thuần là nơi mua bán, Chợ nổi Trà Ôn còn là biểu tượng văn hóa lâu đời của miền Tây Nam Bộ. Giữa nhịp sống hiện đại ngày càng thay đổi, nơi đây vẫn lưu giữ được vẻ đẹp giản dị, chân thành và đậm chất thương hồ xưa. Chính sự mộc mạc ấy đã khiến nhiều du khách khi rời đi vẫn luôn nhớ về hình ảnh ghe xuồng, con nước và cuộc sống bình yên nơi miền sông nước.

    </span>
    `,

    img: "img/Chợ Nổi.png"
},

{
    id: 6,
    lat: 10.222,
    lng: 106.071,

    title: `
    <span style="font-size:30px;">
        <b>Làng gạch gốm Mang Thít</b>
    </span>
    `,

    desc: `
    <span style="font-size:20px; line-height:1.8;">

    <b>“Vương quốc đỏ” độc nhất miền Tây</b><br>

   Nằm tại huyện Mang Thít, tỉnh Vĩnh Long, Làng gạch gốm Mang Thít là một trong những làng nghề truyền thống lâu đời và độc đáo nhất Đồng bằng sông Cửu Long. Với lịch sử hình thành hơn 100 năm, nơi đây từng được xem là trung tâm sản xuất gạch ngói lớn nhất miền Tây, cung cấp vật liệu xây dựng cho nhiều tỉnh thành trong khu vực.
Ngày nay, dù nhiều lò gạch đã ngừng hoạt động, “Vương quốc đỏ” vẫn mang vẻ đẹp rất riêng với hàng nghìn lò nung san sát nhau dọc các dòng kênh, tạo nên khung cảnh vừa cổ kính vừa đầy chất nghệ thuật.<br><br>

    <b>Kiến trúc “kim tự tháp miền Tây” độc đáo</b><br>
    Điểm khiến bất kỳ ai đến đây cũng phải ấn tượng chính là những lò gạch hình tháp tròn cao từ 9 đến 12 mét mọc lên liên tiếp như một “thành phố đỏ” giữa miền sông nước. Từ xa nhìn lại, các lò gạch giống như những kim tự tháp thu nhỏ mang đậm dấu ấn thời gian và lao động của người dân Nam Bộ.
Mỗi lò được xây dựng bằng hàng trăm nghìn viên gạch thẻ xếp khít với nhau vô cùng chắc chắn. Dù trải qua hàng chục năm nắng mưa, nhiều công trình vẫn giữ nguyên nét bền vững và vẻ đẹp đặc trưng.<br><br>

<img class="content-body-img" src="img/Mang Thit 2.png" alt="Làng gạch gốm Mang Thít"><br>

    <b>Sắc đỏ cam tạo nên “vương quốc đỏ” giữa miền Tây</b><br>
    Điều làm nên thương hiệu của Mang Thít chính là gam màu đỏ cam rực rỡ phủ khắp không gian. Từ lò nung, gạch mộc đến các bãi phơi đều mang sắc đỏ đặc trưng nổi bật giữa màu xanh của cây trái và sông nước miền Tây.
Đặc biệt vào lúc hoàng hôn, ánh nắng vàng chiếu lên những dãy lò gạch cổ tạo nên khung cảnh cực kỳ tráng lệ và hoài niệm. Đây cũng là thời điểm đẹp nhất để cảm nhận vẻ đẹp nghệ thuật rất riêng của làng nghề hơn trăm năm tuổi này.<br><br>

    <b>Kênh Thầy Cai – nơi lưu giữ nhịp sống làng nghề xưa</b><br>
    Làng nghề trải dài hàng chục kilomet nhưng đoạn đẹp và nổi bật nhất nằm ven Kênh Thầy Cai. Đây là nơi tập trung mật độ lò gạch dày đặc nhất, tạo nên khung cảnh “trên bến dưới thuyền” đặc trưng của miền Tây xưa.
Hình ảnh những chiếc ghe chở đầy gạch đỏ bồng bềnh trên mặt nước tái hiện lại không khí giao thương sầm uất của thời kỳ hoàng kim — thời điểm Mang Thít từng được xem là mô hình sản xuất gạch gốm độc đáo hiếm có ở Đông Nam Á.<br><br>

<img class="content-body-img" src="img/Mang Thit 3.png" alt="Làng gạch gốm Mang Thít"><br>

    <b>Thiên đường check-in mang vẻ đẹp hoài cổ</b><br>
Những năm gần đây, Làng gạch gốm Mang Thít trở thành điểm check-in cực kỳ nổi tiếng với giới trẻ và các nhiếp ảnh gia. Những dãy lò gạch cũ phủ rêu xanh xen lẫn sắc đỏ tạo nên background đậm chất nghệ thuật, vừa cổ điển vừa rất điện ảnh.
Dù đứng giữa con đường nhỏ, ngồi trên ghe hay chụp ảnh lúc hoàng hôn, khung cảnh nơi đây đều mang cảm giác hoài niệm rất đặc biệt. Chính nét cũ kỹ ấy lại tạo nên sức hút khiến nhiều người mê mẩn.<br><br>

    <b>Nghệ thuật gốm đỏ không men độc đáo</b><br>
Khác với nhiều dòng gốm nổi tiếng ở Bình Dương hay Đồng Nai, gốm Mang Thít nổi bật với dòng gốm đỏ không men được làm từ đất sét địa phương. Những sản phẩm gốm mộc mang vẻ đẹp giản dị nhưng rất gần gũi và đậm chất thủ công truyền thống.
Du khách đến đây còn có thể ghé thăm các xưởng gốm nghệ thuật để tận mắt quan sát quá trình nhào đất, tạo hình và nung sản phẩm. Mỗi công đoạn đều thể hiện sự khéo léo và kinh nghiệm lâu năm của các nghệ nhân làng nghề.<br><br>

<img class="content-body-img" src="img/Mang Thit 4.png" alt="Làng gạch gốm Mang Thít"><br>

    <b>Giá trị văn hóa và ý nghĩa đặc biệt</b><br>
Không chỉ là làng nghề truyền thống, Làng gạch gốm Mang Thít còn là một di sản văn hóa phản ánh lịch sử phát triển của miền Tây Nam Bộ. Nơi đây lưu giữ dấu ấn lao động, đời sống thương hồ và nghề thủ công từng góp phần làm nên sự phồn thịnh của vùng đất Vĩnh Long.
Giữa nhịp sống hiện đại, “Vương quốc đỏ” vẫn tồn tại như một biểu tượng rất riêng — mộc mạc, cổ kính nhưng đầy sức hút nghệ thuật và giá trị văn hóa lâu đời.

    </span>
    `,

    img: "img/Mang Thit.png"
},

{
    id: 7,
    lat: 10.180,
    lng: 106.093,

    title: `
    <span style="font-size:30px;">
        <b>Somo Farm Cửu Long</b>
    </span>
    `,

    desc: `
    <span style="font-size:20px; line-height:1.8;">

    <b>Khu du lịch sinh thái hiện đại đậm chất miền Tây</b><br>

    Tọa lạc tại thị trấn Cái Nhum, huyện Mang Thít, tỉnh Vĩnh Long, Somo Farm Cửu Long nằm gần Sông Cổ Chiên — một trong những dòng sông lớn và nổi tiếng của miền Tây Nam Bộ. Nhờ vị trí gần sông cùng không gian rộng rãi, nơi đây mang vẻ đẹp thoáng đãng, xanh mát và cực kỳ yên bình, rất thích hợp cho các chuyến nghỉ dưỡng kết hợp trải nghiệm thiên nhiên.
<br><br>

    <b>Khu du lịch sinh thái kết hợp mô hình nông trại</b><br>
    Điểm đặc biệt của Somo Farm chính là mô hình du lịch sinh thái kết hợp nông trại hiện đại nhưng vẫn giữ được nét mộc mạc của miền Tây. Không gian nơi đây được bao phủ bởi cây xanh, vườn trái cây và những khu vực canh tác nông nghiệp tạo cảm giác gần gũi với thiên nhiên.
Khác với nhiều khu du lịch chỉ tập trung check-in, Somo Farm hướng đến trải nghiệm thực tế, giúp du khách vừa thư giãn vừa hiểu thêm về đời sống và văn hóa miền sông nước.<br><br>

<img class="content-body-img" src="img/Somo farm 2.png" alt="Somo Farm Cửu Long"><br>

    <b>Thiết kế lấy cảm hứng từ làng gạch Mang Thít</b><br>
    Một điểm gây ấn tượng mạnh với du khách là kiến trúc của khu du lịch mang nét đặc trưng của Làng gạch gốm Mang Thít. Những gam màu đỏ gạch, các công trình mang phong cách lò nung truyền thống cùng chất liệu mộc mạc tạo nên vẻ đẹp vừa hiện đại vừa đậm chất văn hóa địa phương.
Chính sự kết hợp này đã giúp Somo Farm trở nên khác biệt, vừa có nét nghệ thuật, vừa giữ được “hồn miền Tây” rất riêng.<br><br>

    <b>Trải nghiệm nông nghiệp thú vị</b><br>
   Đến Somo Farm, du khách có cơ hội tham gia nhiều hoạt động dân dã đậm chất miền Tây như tham quan vườn trái cây, trồng rau, bắt cá hay chăm sóc cây trồng. Những trải nghiệm tưởng chừng đơn giản lại mang đến cảm giác rất thư giãn và thú vị, đặc biệt với những người quen nhịp sống thành phố.
Đây cũng là dịp để nhiều bạn trẻ hiểu hơn về cuộc sống lao động và văn hóa nông nghiệp của người dân miền Tây Nam Bộ.<br><br>

<img class="content-body-img" src="img/Somo farm 3.png" alt="Somo Farm Cửu Long"><br>

    <b>Tự tay làm bánh dân gian và nấu món miền Tây</b><br>
    Không chỉ tham quan, du khách còn có thể trực tiếp tham gia làm các loại bánh dân gian truyền thống hay chế biến món ăn miền Tây cùng người dân địa phương. Từ công đoạn chuẩn bị nguyên liệu đến khi hoàn thành món ăn đều mang lại cảm giác gần gũi và vui vẻ.
Những món ăn dân dã được làm ngay tại chỗ không chỉ ngon mà còn giúp du khách cảm nhận rõ hơn nét văn hóa ẩm thực miền Tây mộc mạc nhưng đầy hấp dẫn. <br><br>

    <b>Không gian vui chơi ngoài trời xanh mát</b><br>
Ngoài các hoạt động trải nghiệm nông nghiệp, Somo Farm còn có nhiều hoạt động giải trí ngoài trời như chèo thuyền, đi dạo giữa vườn cây hay tham gia các trò chơi dân gian. Không gian rộng rãi và nhiều cây xanh giúp nơi đây trở thành điểm nghỉ dưỡng lý tưởng cho gia đình, nhóm bạn hoặc những ai muốn tìm nơi thư giãn cuối tuần.<br><br>

<img class="content-body-img" src="img/Somo farm 4.png" alt="Somo Farm Cửu Long"><br>

<b>Giá trị và ý nghĩa của Somo Farm Cửu Long</b><br>
Không chỉ là một khu du lịch sinh thái đơn thuần, Somo Farm còn góp phần quảng bá văn hóa miền Tây và hình ảnh du lịch của tỉnh Vĩnh Long. Đây là một trong những điểm du lịch chính thức nổi bật của địa phương, kết hợp hài hòa giữa nghỉ dưỡng, trải nghiệm nông nghiệp và bảo tồn giá trị văn hóa truyền thống.
Chính sự gần gũi với thiên nhiên, không khí yên bình cùng các hoạt động trải nghiệm chân thực đã khiến Somo Farm Cửu Long trở thành điểm đến hấp dẫn dành cho những ai muốn cảm nhận trọn vẹn vẻ đẹp miền Tây hiện đại nhưng vẫn đậm chất quê hương.

    </span>
    `,

    img: "img/Somo farm.png"
},

{
    id: 8,
    lat: 10.265,
    lng: 105.915,

    title: `
    <span style="font-size:30px;">
        <b>Chùa Phật Ngọc Xá Lợi</b>
    </span>
    `,

    desc: `
    <span style="font-size:20px; line-height:1.8;">

    <b>Điểm tâm linh nổi bật giữa miền Tây</b><br>
    Tọa lạc tại ấp Vĩnh Hòa, xã Tân Ngãi, thuộc Vĩnh Long, Chùa Phật Ngọc Xá Lợi là một trong những ngôi chùa nổi tiếng và thu hút du khách bậc nhất miền Tây Nam Bộ. Nhờ vị trí nằm gần Cầu Mỹ Thuận, nơi đây rất thuận tiện cho việc tham quan và khám phá các địa điểm du lịch khác trong tỉnh.<br><br>

    <b>Bảo tháp cao gần 45 mét</b><br>
    Một trong những công trình nổi bật nhất tại chùa chính là bảo tháp cao gần 45 mét vươn cao giữa không gian xanh mát. Từ xa, bảo tháp đã trở thành điểm nhận diện đặc biệt của chùa với vẻ đẹp uy nghi và linh thiêng. Đây cũng là nơi nhiều du khách lựa chọn để chiêm ngưỡng toàn cảnh khuôn viên chùa và lưu lại những bức ảnh ấn tượng.<br><br>

    <img class="content-body-img" src="img/Phật Ngọc Xá Lợi 2.png" alt="Chùa Phật Ngọc Xá Lợi"><br>

    <b>Không gian tâm linh thanh tịnh và bình yên</b><br>
   Bước vào Chùa Phật Ngọc Xá Lợi, nhiều người đều cảm nhận được sự yên bình rất đặc biệt. Không gian nơi đây rộng rãi, thoáng đãng với tiếng chuông chùa vang nhẹ cùng hương trầm dịu thoảng tạo nên cảm giác thư thái và an yên. Chính vì vậy, chùa không chỉ là nơi sinh hoạt tín ngưỡng của người dân địa phương mà còn là điểm hành hương quen thuộc của đông đảo phật tử và du khách gần xa.<br><br>

   <img class="content-body-img" src="img/Phật Ngọc Xá Lợi.png" alt="Chùa Phật Ngọc Xá Lợi"><br>

    <b>Công trình Phật giáo nổi bật giữa miền Tây</b><br>
    Trong khuôn viên chùa có nhiều công trình tiêu biểu như chánh điện, tượng Quan Thế Âm Bồ Tát cao lớn cùng các khu vực thờ tự được thiết kế công phu. Từng chi tiết kiến trúc đều mang đậm dấu ấn văn hóa Phật giáo Việt Nam, tạo nên vẻ đẹp vừa linh thiêng vừa cổ kính.<br><br

    <b>Điểm tham quan thu hút vào các dịp lễ, Tết</b><br>
    Vào những dịp lễ lớn hay Tết Nguyên đán, Chùa Phật Ngọc Xá Lợi đón rất đông du khách và phật tử đến tham quan, cầu bình an và chiêm bái. Khung cảnh lúc này vừa nhộn nhịp vừa trang nghiêm, tạo nên nét đẹp văn hóa tâm linh đặc trưng của miền Tây Nam Bộ. <br>
    
    <img class="content-body-img" src="img/Phật Ngọc Xá Lợi 4.png" alt="Chùa Phật Ngọc Xá Lợi"><br>

    </span>
    `,

    img: "img/PhatNgoc.png"
},

{
    id: 9,
    lat: 10.219,
    lng: 105.985,

    title: `
    <span style="font-size:30px;">
        <b>Khu du lịch Nhà Xưa</b>
    </span>
    `,

    desc: `
    <span style="font-size:20px; line-height:1.8;">

    <b>Điểm du lịch mang đậm nét Nam Bộ truyền thống</b><br>
Tọa lạc tại huyện Phong Điền, thành phố Cần Thơ, Khu du lịch sinh thái Nhà Xưa là điểm đến nổi tiếng dành cho những ai yêu thích vẻ đẹp cổ kính và văn hóa miền Tây Nam Bộ. Không quá ồn ào hay hiện đại, nơi đây mang cảm giác như đưa du khách quay trở lại không gian làng quê Nam Bộ xưa với nhà cổ, vườn cây và nhịp sống bình yên.
Ngay từ cổng vào, khung cảnh xanh mát cùng kiến trúc truyền thống đã tạo cảm giác rất thư thái và hoài niệm.<br><br>

<img class="content-body-img" src="img/Nhà Xưa 2.png" alt="Khu du lịch Nhà Xưa"><br>

    <b>Nhà cổ Nam Bộ hơn trăm năm tuổi</b><br>
Điểm nổi bật nhất tại khu du lịch chính là ngôi nhà cổ được xây dựng theo kiến trúc Nam Bộ truyền thống với tuổi đời hàng trăm năm. Công trình sử dụng nhiều loại gỗ quý, chạm khắc tinh xảo và mang đậm phong cách nhà rường xưa của miền Nam.
Những bộ bàn ghế cổ, hoành phi, câu đối cùng các chi tiết trang trí thủ công khiến không gian nơi đây vừa sang trọng vừa mang dấu ấn thời gian rất đặc biệt.<br><br>

    <b>Không gian xanh mát đậm chất miệt vườn</b><br>
Bao quanh khu nhà cổ là khuôn viên rộng lớn với nhiều cây ăn trái, ao cá, hàng cau và những con đường nhỏ rợp bóng cây. Không khí nơi đây luôn mát mẻ, yên tĩnh và rất gần gũi với thiên nhiên.
Nhiều du khách thích đi dạo quanh vườn, ngồi nghỉ dưới chòi lá hay đơn giản là tận hưởng cảm giác bình yên giữa không gian đậm chất miền Tây xưa. <br><br>

<img class="content-body-img" src="img/Nhà Xưa 3.png" alt="Khu du lịch Nhà Xưa"><br>

    <b>Trải nghiệm văn hóa miền Tây truyền thống</b><br>
Đến Khu du lịch sinh thái Nhà Xưa, du khách không chỉ tham quan mà còn có cơ hội tìm hiểu nhiều nét văn hóa đặc trưng của người Nam Bộ. Từ kiến trúc nhà ở, cách bài trí không gian sống cho đến những vật dụng sinh hoạt cổ đều phản ánh rõ đời sống miền Tây xưa.
Nơi đây giống như một “bảo tàng sống” giúp du khách hiểu hơn về văn hóa, phong tục và nếp sinh hoạt truyền thống của người dân miền sông nước.<br><br>
    
    <b>Ẩm thực dân dã nhưng cực kỳ hấp dẫn</b><br>
Một trong những điều khiến nhiều người yêu thích khu du lịch là các món ăn miền Tây mang hương vị quê nhà. Du khách có thể thưởng thức nhiều đặc sản dân dã như:<br>
Bánh xèo<br>
Lẩu mắm<br>
Cá tai tượng chiên xù<br>
Các món ăn được chế biến theo kiểu truyền thống, đậm đà và gần gũi như bữa cơm quê miền Tây. <br><br>

<img class="content-body-img" src="img/Nhà Xưa.png" alt="Khu du lịch Nhà Xưa"><br>

    <b>Góc check-in đậm chất hoài cổ</b><br>
Với kiến trúc cổ kính cùng không gian xanh mát, khu du lịch Nhà Xưa cũng là địa điểm check-in được nhiều bạn trẻ yêu thích. Những bức tường gỗ cũ, mái ngói rêu phong hay khu vườn đầy cây xanh đều tạo nên background cực kỳ nghệ thuật và mang vibe hoài niệm.
Đặc biệt vào buổi chiều, ánh nắng xuyên qua hàng cây và mái ngói tạo nên khung cảnh rất đẹp và “ăn ảnh”.<br><br>
    
    <b>Không gian nghỉ dưỡng nhẹ nhàng và thư thái</b><br>
Không quá nhiều trò chơi náo nhiệt, nơi đây phù hợp với kiểu du lịch nghỉ dưỡng nhẹ nhàng, tìm kiếm sự yên bình và thư giãn. Tiếng chim hót, tiếng lá cây xào xạc cùng không khí trong lành khiến nhiều người cảm thấy như đang tạm rời xa cuộc sống vội vã bên ngoài.
Đây là điểm đến rất thích hợp cho gia đình, người lớn tuổi hoặc những ai yêu thích văn hóa truyền thống và thiên nhiên. <br><br>

<img class="content-body-img" src="img/Nhà Xưa 4.png" alt="Khu du lịch Nhà Xưa"><br>

    <b>Giá trị và ý nghĩa đặc biệt</b><br>
Khu du lịch sinh thái Nhà Xưa không chỉ là khu du lịch sinh thái mà còn là nơi lưu giữ vẻ đẹp văn hóa, kiến trúc và lối sống truyền thống của người Nam Bộ xưa.
Giữa sự phát triển hiện đại ngày càng nhanh, nơi đây vẫn giữ được nét cổ kính và bình dị rất riêng — một không gian vừa mang giá trị văn hóa, vừa đem lại cảm giác chữa lành và thư thái cho du khách khi ghé thăm.


    </span>
    `,

    img: "img/nhaxua.png"
},

{
    id: 10,
    lat: 10.225,
    lng: 105.990,

    title: `
    <span style="font-size:30px;">
        <b>Đền thờ cố thủ tướng Phạm Hùng</b>
    </span>
    `,

    desc: `
    <span style="font-size:20px; line-height:1.8;">

    <b>Công trình mang ý nghĩa lịch sử đặc biệt của Vĩnh Long</b><br>
Tọa lạc tại xã Long Phước, huyện Long Hồ, tỉnh Vĩnh Long, Khu tưởng niệm Đền thờ Phạm Hùng là một công trình văn hóa – lịch sử quan trọng nhằm tưởng nhớ và tri ân cố Chủ tịch Hội đồng Bộ trưởng Phạm Hùng — người chiến sĩ cách mạng kiên trung và nhà lãnh đạo mẫu mực của đất nước.
Công trình được khánh thành vào năm 2004 và hiện là Di tích lịch sử – văn hóa cấp Quốc gia, thu hút nhiều du khách, học sinh, sinh viên và người dân đến tham quan, tìm hiểu lịch sử.<br><br>

<img class="content-body-img" src="img/Đền thờ Phạm Hùng 3.png" alt="Đền thờ Phạm Hùng"><br>

    <b>Không gian trang nghiêm mang đậm kiến trúc truyền thống</b><br>
Ngay từ khi bước vào khu tưởng niệm, du khách có thể cảm nhận được bầu không khí trang nghiêm và yên tĩnh. Toàn bộ công trình được thiết kế theo phong cách truyền thống Việt Nam với mái ngói cong, cột gỗ lớn cùng khuôn viên rộng rãi nhiều cây xanh.
Kiến trúc nơi đây vừa giản dị vừa uy nghiêm, tạo cảm giác thành kính và trang trọng, phù hợp với ý nghĩa tưởng niệm một vị lãnh đạo lớn của dân tộc.<br><br>

    <b>Nơi lưu giữ nhiều kỷ vật quý giá về cuộc đời cách mạng</b><br>
Bên trong khu tưởng niệm trưng bày rất nhiều hình ảnh, tư liệu và hiện vật gắn liền với cuộc đời hoạt động cách mạng của Phạm Hùng. Từ những vật dụng đời thường, tài liệu lịch sử đến các bức ảnh quý đều giúp tái hiện rõ nét hành trình cống hiến của ông cho đất nước.
Thông qua những kỷ vật ấy, du khách có thể hiểu thêm về cuộc sống giản dị, tinh thần kiên cường và sự tận tụy của một nhà lãnh đạo suốt đời vì nhân dân.<br><br>

<img class="content-body-img" src="img/Đền thờ Phạm Hùng 2.png" alt="Đền thờ Phạm Hùng"><br>

    <b>Tái hiện hành trình cách mạng đầy dấu ấn</b><br>
Không gian trưng bày tại đây được sắp xếp theo từng giai đoạn lịch sử, giúp người xem dễ dàng theo dõi quá trình hoạt động cách mạng của đồng chí Phạm Hùng từ thời kháng chiến đến khi giữ những trọng trách lớn của đất nước.
Mỗi tư liệu, mỗi câu chuyện đều phản ánh tinh thần yêu nước, ý chí đấu tranh mạnh mẽ và phẩm chất đạo đức mẫu mực của một người lãnh đạo cách mạng tiêu biểu của Việt Nam.<br><br>

    <b>Điểm đến giáo dục truyền thống cho thế hệ trẻ</b><br>
Khu tưởng niệm không chỉ là nơi tham quan mà còn mang giá trị giáo dục sâu sắc. Nhiều trường học và đoàn thể thường tổ chức cho học sinh, sinh viên đến đây để tìm hiểu lịch sử, học tập tinh thần yêu nước và ý chí vượt khó của thế hệ đi trước.
Không gian yên bình cùng những câu chuyện lịch sử chân thực giúp nơi đây trở thành địa điểm ý nghĩa trong việc gìn giữ và truyền tải truyền thống cách mạng cho thế hệ trẻ hôm nay.<br><br>

<img class="content-body-img" src="img/Đền thờ Phạm Hùng 4.png" alt="Đền thờ Phạm Hùng"><br>

    <b>Không gian xanh yên bình giữa miền quê Vĩnh Long</b>
Bao quanh khu tưởng niệm là khung cảnh xanh mát đặc trưng của miền Tây với cây cối, ao hồ và không khí trong lành. Sự kết hợp giữa thiên nhiên yên bình và kiến trúc trang nghiêm tạo nên cảm giác nhẹ nhàng nhưng đầy sâu lắng cho du khách khi ghé thăm.
Nhiều người khi đến đây không chỉ để tìm hiểu lịch sử mà còn để cảm nhận sự bình yên và lòng tự hào về những đóng góp của thế hệ cha ông cho đất nước.<br><br>

    <b>Giá trị lịch sử và ý nghĩa đặc biệt</b><br>
Khu tưởng niệm Đền thờ Phạm Hùng không chỉ là nơi tưởng nhớ một vị lãnh đạo lớn mà còn là biểu tượng của truyền thống cách mạng, lòng yêu nước và tinh thần cống hiến vì dân tộc.
Giữa nhịp sống hiện đại, công trình này vẫn giữ vai trò quan trọng trong việc bảo tồn giá trị lịch sử, giáo dục thế hệ trẻ và nhắc nhớ về một con người đã dành trọn cuộc đời cho sự nghiệp cách mạng Việt Nam.


    </span>
    `,

    img: "img/Đền Thờ Phạm Hùng.png"
},

{
    id: 11,
    lat: 10.255,
    lng: 105.978,

    title: `
    <span style="font-size:30px;">
        <b>Chùa Ông Thất Phủ Miếu</b>
    </span>
    `,

    desc: `
    <span style="font-size:20px; line-height:1.8;">

    <b>Công trình tâm linh lâu đời của người Hoa tại miền Tây</b><br>
Tọa lạc tại trung tâm Vĩnh Long, Chùa Ông Thất Phủ Miếu, còn gọi là Vĩnh An Cung, là một trong những công trình tín ngưỡng nổi bật và lâu đời nhất của cộng đồng người Hoa tại miền Tây Nam Bộ. Ngôi miếu được xây dựng trong khoảng thời gian từ năm 1892 đến 1909, mang đậm dấu ấn văn hóa, kiến trúc và tín ngưỡng truyền thống của người Hoa xưa.
Với giá trị đặc biệt về lịch sử và nghệ thuật, nơi đây đã được công nhận là Di tích kiến trúc nghệ thuật cấp Quốc gia vào năm 1994.<br><br>

<img class="content-body-img" src="img/Thất Phủ 2.png" alt="Chùa Ông Thất Phủ Miếu"><br>

    <b>Kiến trúc “nội công ngoại quốc” độc đáo</b><br>
Điểm nổi bật nhất của Chùa Ông chính là lối kiến trúc “nội công ngoại quốc” — kiểu thiết kế truyền thống đặc trưng trong kiến trúc Hoa cổ. Bố cục công trình được xây dựng cân đối, chặt chẽ với nhiều dãy nhà liên kết tạo nên không gian vừa uy nghi vừa linh thiêng.
Ngay từ cổng vào, du khách đã có thể cảm nhận được vẻ đẹp cổ kính qua mái ngói cong, những mảng phù điêu tinh xảo cùng sắc đỏ vàng nổi bật đặc trưng của kiến trúc người Hoa. Toàn bộ công trình mang vẻ đẹp vừa trang nghiêm vừa đầy tính nghệ thuật.<br><br>

    <b>Nghệ thuật chạm khắc tinh xảo đầy ấn tượng</b><br>
Một trong những điều khiến nhiều người thích thú khi tham quan chùa là hệ thống chạm khắc và trang trí cực kỳ công phu. Các chi tiết như rồng, phượng, hoa lá hay linh vật đều được chế tác tỉ mỉ trên gỗ, đá và gốm sứ.
Đặc biệt, những bức phù điêu gốm trên mái chùa tái hiện nhiều tích truyện dân gian và văn hóa truyền thống Trung Hoa với màu sắc sống động và đường nét tinh tế. Dù đã trải qua hơn một thế kỷ, nhiều chi tiết kiến trúc vẫn giữ được vẻ đẹp gần như nguyên vẹn. <br><br>

<img class="content-body-img" src="img/Thất Phủ 3.png" alt="Chùa Ông Thất Phủ Miếu"><br>

    <b>Nơi thờ Quan Thánh Đế Quân linh thiêng</b><br>
Chùa Ông Thất Phủ Miếu là nơi thờ Quan Thánh Đế Quân — vị thần biểu tượng cho lòng trung nghĩa, chính trực và bảo hộ việc làm ăn buôn bán của người Hoa. Chính vì vậy, nơi đây không chỉ là địa điểm tín ngưỡng mà còn là trung tâm sinh hoạt văn hóa tinh thần quan trọng của cộng đồng người Hoa tại Vĩnh Long.
Nhiều người dân và du khách thường đến chùa để cầu bình an, may mắn và thuận lợi trong công việc, đặc biệt vào các dịp lễ lớn đầu năm. <br><br>

    <b>Không gian cổ kính mang đậm dấu ấn thời gian</b><br>
Bước vào khuôn viên chùa, nhiều người đều ấn tượng bởi không khí yên tĩnh và cổ kính rất đặc biệt. Ánh đèn lồng đỏ, khói nhang nghi ngút cùng mùi trầm hương thoang thoảng tạo nên cảm giác linh thiêng nhưng vẫn rất gần gũi.
Dù nằm giữa thành phố, nơi đây vẫn giữ được vẻ trầm mặc của một công trình hơn trăm năm tuổi, khiến du khách có cảm giác như đang bước vào một góc phố cổ của người Hoa xưa.<br><br>

<img class="content-body-img" src="img/Thất Phủ 4.png" alt="Chùa Ông Thất Phủ Miếu"><br>

    <b>Các lễ hội tâm linh đặc sắc và sôi động</b><br>
Không chỉ nổi bật về kiến trúc, Chùa Ông còn thu hút đông đảo du khách nhờ các lễ hội truyền thống diễn ra hằng năm, đặc biệt vào các dịp vía Quan Công và những ngày lễ lớn của cộng đồng người Hoa.
Vào thời điểm này, không gian chùa trở nên vô cùng nhộn nhịp với múa lân, dâng hương, biểu diễn nghệ thuật truyền thống và nhiều hoạt động văn hóa đặc sắc. Đây cũng là dịp để người dân địa phương gìn giữ và lan tỏa nét đẹp văn hóa Hoa giữa lòng miền Tây Nam Bộ.<br><br>

    <b>Giá trị văn hóa và ý nghĩa đặc biệt</b><br>
Không chỉ là nơi tín ngưỡng linh thiêng, Chùa Ông Thất Phủ Miếu (Vĩnh An Cung) còn là biểu tượng cho sự giao thoa văn hóa giữa cộng đồng người Hoa và người Việt tại miền Tây. Công trình này góp phần lưu giữ những giá trị kiến trúc, nghệ thuật và tín ngưỡng truyền thống đã tồn tại suốt hơn một thế kỷ.
Giữa nhịp sống hiện đại, Chùa Ông vẫn giữ nguyên vẻ đẹp cổ kính và linh thiêng, trở thành điểm đến đặc biệt dành cho những ai yêu thích khám phá văn hóa, lịch sử và kiến trúc truyền thống.


    </span>
    `,

    img: "img/Thất Phủ.png"
},

{
    id: 12,
    lat: 10.243,
    lng: 105.985,

    title: `
    <span style="font-size:30px;">
        <b>Văn Thánh Miếu Vĩnh Long</b>
    </span>
    `,

    desc: `
    <span style="font-size:20px; line-height:1.8;">

    <b>Công trình văn hóa đặc biệt giữa lòng Vĩnh Long</b><br>
Tọa lạc trên đường Trần Phú, phường 4, thành phố Vĩnh Long, Văn Thánh Miếu Vĩnh Long là một trong những công trình văn hóa – lịch sử nổi bật nhất miền Tây Nam Bộ. Với khuôn viên rộng hơn 10.000 m² cùng vị trí thuận lợi cả đường bộ lẫn đường sông, nơi đây từ lâu đã trở thành điểm tham quan, học tập và tìm hiểu văn hóa quen thuộc của người dân và du khách.
Đặc biệt, đây còn là Văn miếu duy nhất ở Nam Bộ vẫn còn tồn tại đến ngày nay — một giá trị rất hiếm và mang ý nghĩa đặc biệt về lịch sử, giáo dục và văn hóa truyền thống.<br><br>
    
    <b>Dấu ấn Nho học hơn 150 năm tuổi</b><br>
Văn Thánh Miếu Vĩnh Long được xây dựng vào năm 1866 nhằm đề cao tư tưởng Nho giáo và tinh thần hiếu học của người dân Nam Bộ. Trải qua hơn một thế kỷ với nhiều biến động lịch sử, công trình vẫn giữ được nét cổ kính và trang nghiêm vốn có.
Không chỉ là nơi thờ tự, Văn Thánh Miếu còn từng là trung tâm sinh hoạt văn hóa, nơi gặp gỡ của các nhà nho, trí thức và những người yêu văn chương thời xưa.<br><br>

<img class="content-body-img" src="img/Van Thanh Mieu 2.png" alt="Văn Thánh Miếu Vĩnh Long"><br>

    <b>Nơi tôn vinh truyền thống hiếu học và tôn sư trọng đạo</b><br>
Văn Thánh Miếu là nơi thờ Khổng Tử cùng các bậc hiền triết Nho giáo, thể hiện tinh thần “tôn sư trọng đạo” và truyền thống hiếu học của dân tộc Việt Nam.
Không gian nơi đây mang vẻ trang nghiêm và thanh tịnh, như một lời nhắc nhở về giá trị của tri thức, đạo đức và việc học trong đời sống con người từ xưa đến nay. <br><br>

    <b>Gắn liền với nhiều nhân vật lịch sử nổi tiếng</b><br>
Văn Thánh Miếu Vĩnh Long còn gắn liền với nhiều danh nhân và học giả nổi tiếng của Nam Bộ như Phan Thanh Giản hay Võ Trường Toản — những người có đóng góp lớn cho giáo dục và văn hóa dân tộc.
Chính điều đó đã làm cho nơi đây không chỉ mang giá trị kiến trúc mà còn trở thành một “địa chỉ đỏ” về truyền thống học tập và tinh thần yêu nước của người Nam Bộ xưa.<br><br>

<img class="content-body-img" src="img/Van Thanh Mieu 3.png" alt="Văn Thánh Miếu Vĩnh Long"><br>

    <b>Cổng Tam quan cổ kính đậm dấu ấn truyền thống</b><br>
Một trong những điểm gây ấn tượng đầu tiên khi bước vào Văn Thánh Miếu chính là cổng Tam quan cổ kính với kiến trúc trang nghiêm và các họa tiết “lưỡng long chầu nhật” đặc trưng.
Mái ngói rêu phong cùng các chi tiết chạm khắc tinh tế tạo nên vẻ đẹp cổ điển rất riêng, khiến nơi đây vừa uy nghiêm vừa mang cảm giác bình yên giữa lòng thành phố hiện đại.<br><br>

    <b>Trục “thần đạo” và hàng cây sao trăm tuổi</b><br>
Đi sâu vào bên trong là trục “thần đạo” nổi bật với hàng cây sao cao lớn xanh mát chạy dọc lối đi. Không gian này tạo cảm giác rất thanh tịnh và cổ kính, đặc biệt khi ánh nắng xuyên qua những tán cây lâu năm.
Dọc theo lối đi còn có nhiều bia đá ghi lại dấu ấn lịch sử, giúp du khách hiểu thêm về quá trình hình thành và giá trị văn hóa của Văn Thánh Miếu qua nhiều thời kỳ.<br><br>

    <b>Văn Xương Các – nơi lưu giữ nét đẹp văn chương xưa</b><br>
Một công trình nổi bật khác trong khuôn viên là Văn Xương Các — nơi thờ thần văn học và từng là không gian sinh hoạt văn chương của các nho sĩ ngày trước.
Dù trải qua thời gian dài, nơi đây vẫn giữ được vẻ đẹp nhẹ nhàng, cổ kính và đậm chất học thuật, gợi nhớ về một thời kỳ Nho học phát triển mạnh mẽ ở Nam Bộ.<br><br>

<img class="content-body-img" src="img/Van Thanh Mieu 4.png" alt="Văn Thánh Miếu Vĩnh Long"><br>

    <b>Điện Đại Thành – trung tâm linh thiêng của Văn Thánh Miếu</b><br>
Khu vực quan trọng nhất chính là Điện Đại Thành — nơi thờ Khổng Tử và các học trò xuất sắc của ông. Không gian bên trong trang nghiêm với nhiều hoành phi, câu đối và kiến trúc gỗ truyền thống mang đậm dấu ấn văn hóa Á Đông.
Đây cũng là nơi diễn ra các hoạt động lễ nghi, tưởng niệm và nhiều sự kiện văn hóa mang tính giáo dục của địa phương.<br><br>

    <b>Không gian xanh yên bình giữa lòng thành phố</b><br>
Một điều khiến nhiều người yêu thích Văn Thánh Miếu chính là khuôn viên rộng lớn với nhiều cây xanh, hồ nước và không khí vô cùng yên tĩnh. Dù nằm ngay trung tâm thành phố, nơi đây vẫn giữ được vẻ thanh bình hiếm có, tạo cảm giác thư thái cho bất kỳ ai ghé thăm.
Không gian cổ kính xen lẫn thiên nhiên xanh mát khiến Văn Thánh Miếu trở thành địa điểm lý tưởng để tham quan, tìm hiểu lịch sử hoặc đơn giản là tận hưởng sự bình yên giữa cuộc sống hiện đại.<br><br>

    <b>Giá trị lịch sử và ý nghĩa đặc biệt</b><br>
Năm 1991, Văn Thánh Miếu Vĩnh Long được công nhận là Di tích lịch sử – văn hóa cấp Quốc gia nhờ những giá trị đặc biệt về lịch sử, kiến trúc và giáo dục.
Không chỉ là di tích cổ, nơi đây còn là biểu tượng cho truyền thống hiếu học, tinh thần tôn sư trọng đạo và nét đẹp văn hóa của người dân Vĩnh Long nói riêng và Nam Bộ nói chung. Giữa dòng chảy hiện đại, Văn Thánh Miếu vẫn như một khoảng lặng cổ kính lưu giữ hồn văn hóa xưa giữa lòng thành phố.<br><br>


    </span>
    `,

    img: "img/Van Thanh Mieu.png"
},

{
    id: 13,
    lat: 10.037,
    lng: 106.582,

    title: `
    <span style="font-size:30px;">
        <b>Khu di tích lăng mộ Nguyễn Đình Chiểu</b>
    </span>
    `,

    desc: `
    <span style="font-size:20px; line-height:1.8;">

    <b>Nơi lưu giữ tinh thần yêu nước của nhà thơ lớn Nam Bộ</b><br><br>

    Tọa lạc tại xã An Đức, huyện Ba Tri, tỉnh Bến Tre, Khu di tích lăng mộ Nguyễn Đình Chiểu là một trong những điểm du lịch văn hóa – lịch sử nổi bật của miền Tây Nam Bộ. Đây là nơi tưởng niệm Nguyễn Đình Chiểu — nhà thơ yêu nước, danh nhân văn hóa lớn của dân tộc Việt Nam.
Không chỉ mang giá trị lịch sử sâu sắc, nơi đây còn là điểm đến thể hiện lòng tri ân đối với một con người đã dành cả cuộc đời để dùng văn chương khơi dậy tinh thần yêu nước và đạo lý dân tộc.<br><br>

    <b>Không gian rộng lớn và trang nghiêm</b><br>
Khu di tích có diện tích rộng hơn 1,5 ha với nhiều công trình được bố trí hài hòa giữa cây xanh và kiến trúc truyền thống. Ngay khi bước vào, du khách sẽ cảm nhận được bầu không khí yên bình, trang nghiêm và cổ kính rất đặc biệt.
Không gian nơi đây vừa mang vẻ linh thiêng của một khu tưởng niệm, vừa tạo cảm giác thanh tịnh nhờ những hàng cây xanh mát và khung cảnh yên ả đặc trưng của miền quê Nam Bộ.<br><br>

<img class="content-body-img" src="img/Nguyen Dinh Chieu 2.png" alt="khu di tích lăng mộ Nguyễn Đình Chiểu"><br>

    <b>Kiến trúc truyền thống đậm bản sắc Việt Nam</b><br>
Một trong những điểm nổi bật của khu di tích chính là kiến trúc mang đậm nét truyền thống Việt Nam. Các công trình sử dụng mái ngói âm dương, hoa văn cổ cùng kiểu xây dựng “trùng thiềm điệp ốc” đặc trưng trong kiến trúc đình chùa xưa.
Những đường nét chạm khắc tinh tế, màu sắc trầm ấm và bố cục cân đối tạo nên vẻ đẹp cổ kính nhưng vẫn rất trang nghiêm, phù hợp với ý nghĩa tưởng niệm một danh nhân văn hóa lớn của dân tộc.<br><br>

    <b>Cổng tam quan bề thế mang dấu ấn đình chùa cổ</b>
Điểm gây ấn tượng đầu tiên với nhiều du khách là cổng tam quan rộng lớn mang phong cách đình chùa truyền thống Việt Nam. Với mái cong cổ kính và các họa tiết trang trí tinh xảo, công trình này tạo nên cảm giác uy nghiêm ngay từ lối vào.
Không chỉ là cổng chính, đây còn được xem như biểu tượng mở đầu cho hành trình tìm hiểu cuộc đời và sự nghiệp của Nguyễn Đình Chiểu.<br><br>

<img class="content-body-img" src="img/Nguyen Dinh Chieu 3.png" alt="Khu di tích lăng mộ Nguyễn Đình Chiểu"><br>

    <b>Nhà bia ghi dấu cuộc đời và công đức của Nguyễn Đình Chiểu</b><br>
Bên trong khu di tích là nhà bia — nơi lưu giữ những thông tin quan trọng về tiểu sử, sự nghiệp và công lao của Nguyễn Đình Chiểu đối với đất nước và nền văn học dân tộc.
Qua các tư liệu được trưng bày, du khách có thể hiểu thêm về cuộc đời đầy nghị lực của ông — một người dù bị mù vẫn dùng văn chương để cổ vũ tinh thần yêu nước và lòng chính nghĩa trong thời kỳ đất nước đầy biến động.<br><br>

    <b>Đền thờ mới – trung tâm tưởng niệm trang nghiêm</b><br>
Đền thờ mới là công trình nổi bật nhất trong khu di tích và là nơi thờ chính của Nguyễn Đình Chiểu. Bên trong có tượng đồng của ông cùng nhiều hình ảnh, tài liệu và hiện vật lịch sử quý giá liên quan đến cuộc đời và sự nghiệp văn chương yêu nước.
Không gian nơi đây luôn mang vẻ trang nghiêm và yên tĩnh, thu hút đông đảo người dân, học sinh và du khách đến dâng hương, tham quan và tìm hiểu lịch sử.<br><br>

<img class="content-body-img" src="img/Nguyen Dinh Chieu 4.png" alt="khu di tích lăng mộ Nguyễn Đình Chiểu"><br>

    <b>Đền thờ cũ và khu mộ – nơi an nghỉ của gia đình Nguyễn Đình Chiểu</b><br>
Ngoài đền thờ mới, khu di tích còn lưu giữ đền thờ cũ cùng khu mộ của Nguyễn Đình Chiểu và gia đình. Đây là nơi an nghỉ lâu đời mang nhiều giá trị lịch sử và tinh thần đặc biệt.
Khung cảnh xung quanh khu mộ yên bình, nhiều cây xanh và rất thanh tịnh, tạo cảm giác nhẹ nhàng nhưng đầy xúc động đối với những ai ghé thăm.<br><br>

    <b>Giá trị lịch sử và ý nghĩa đặc biệt</b><br>
Khu di tích lăng mộ Nguyễn Đình Chiểu không chỉ là di tích lịch sử – văn hóa quan trọng mà còn là biểu tượng cho tinh thần yêu nước, ý chí kiên cường và đạo lý “uống nước nhớ nguồn” của dân tộc Việt Nam.
Giữa nhịp sống hiện đại, nơi đây vẫn giữ được vẻ đẹp cổ kính và không gian thanh bình, trở thành điểm đến ý nghĩa để thế hệ hôm nay tưởng nhớ, tri ân và học hỏi từ tấm gương của một nhà thơ lớn suốt đời vì dân tộc và nhân dân.

    </span>
    `,

    img: "img/Nguyen Dinh Chieu.png"
},

{
    id: 14,
    lat: 10.103,
    lng: 105.959,

    title: `
    <span style="font-size:30px;">
        <b>Khu di tích lịch sử cách mạng Cái Ngang</b>
    </span>
    `,

    desc: `
    <span style="font-size:20px; line-height:1.8;">
    
    <b>Địa chỉ đỏ mang đậm giá trị lịch sử</b><br>
Tọa lạc tại tỉnh Vĩnh Long, Khu di tích lịch sử cách mạng Cái Ngang là một trong những “địa chỉ đỏ” quan trọng gắn liền với phong trào đấu tranh cách mạng của quân và dân miền Tây Nam Bộ trong thời kỳ kháng chiến.
Không chỉ là nơi ghi dấu nhiều sự kiện lịch sử quan trọng, khu di tích còn mang ý nghĩa giáo dục truyền thống yêu nước và tinh thần đấu tranh kiên cường của thế hệ cha ông.<br><br>

    <b>Không gian mang đậm dấu ấn thời kháng chiến</b><br>
Ngay khi bước vào khu di tích, du khách có thể cảm nhận được bầu không khí trang nghiêm và đầy chiều sâu lịch sử. Không gian nơi đây được bao phủ bởi cây xanh, mang nét yên bình nhưng vẫn gợi lên cảm giác thiêng liêng về một thời kỳ đấu tranh gian khổ của dân tộc.
Nhiều hạng mục trong khu di tích được phục dựng và bảo tồn nhằm tái hiện rõ nét cuộc sống, hoạt động cách mạng của lực lượng kháng chiến năm xưa.<br><br>

<img class="content-body-img" src="img/Cai ngang 2.png" alt="Di tích Cái Ngang"><br>

    <b>Nơi ghi dấu tinh thần đấu tranh kiên cường</b><br>
Khu di tích lịch sử cách mạng Cái Ngang từng là căn cứ hoạt động quan trọng của lực lượng cách mạng trong thời kỳ kháng chiến chống thực dân và đế quốc. Đây là nơi diễn ra nhiều hoạt động bí mật, tổ chức phong trào đấu tranh và bảo vệ lực lượng cách mạng ở miền Tây Nam Bộ.
Những câu chuyện lịch sử gắn liền với khu di tích giúp du khách hiểu thêm về tinh thần bất khuất, ý chí chiến đấu và lòng yêu nước mạnh mẽ của quân dân địa phương thời chiến.<br><br>
    
    <b>Các hạng mục tái hiện lịch sử chân thực</b><br>
Bên trong khu di tích có nhiều khu vực trưng bày hình ảnh, tài liệu và hiện vật lịch sử liên quan đến phong trào cách mạng địa phương. Các mô hình nhà ở, nơi hội họp hay khu hoạt động bí mật được phục dựng khá chân thực, giúp người xem dễ hình dung về hoàn cảnh chiến đấu gian khó ngày trước.
Thông qua những hiện vật và tư liệu này, nhiều thế hệ trẻ có cơ hội tiếp cận lịch sử theo cách trực quan và sinh động hơn.<br><br>

<img class="content-body-img" src="img/Cai ngang 3.png" alt="Di tích Cái Ngang"><br>

    <b>Không gian xanh yên bình giữa miền quê Vĩnh Long<br>
Một điểm khiến nhiều người ấn tượng khi đến đây là khung cảnh rất yên tĩnh và xanh mát. Bao quanh khu di tích là cây cối, vườn tược và nét bình dị đặc trưng của miền quê Nam Bộ.
Sự kết hợp giữa thiên nhiên thanh bình và không gian lịch sử tạo nên cảm giác vừa nhẹ nhàng vừa sâu lắng, khiến chuyến tham quan không chỉ mang ý nghĩa tìm hiểu lịch sử mà còn là dịp để cảm nhận vẻ đẹp bình dị của miền Tây.<br><br>
    
    <b>Điểm đến giáo dục truyền thống cho thế hệ trẻ</b><br>
Khu di tích thường được các trường học, đoàn thể và nhiều du khách lựa chọn làm nơi tham quan, học tập truyền thống cách mạng. Đây là nơi giúp thế hệ trẻ hiểu hơn về sự hy sinh của cha ông, từ đó thêm trân trọng hòa bình và giá trị của cuộc sống hôm nay.
Nhiều hoạt động dâng hương, sinh hoạt truyền thống hay tìm hiểu lịch sử cũng thường xuyên được tổ chức tại đây.<br><br>

<img class="content-body-img" src="img/Cai ngang 4.png" alt="di tích Cái Ngang"><br>

    <b>Giá trị và ý nghĩa đặc biệt</b><br>
Khu di tích lịch sử cách mạng Cái Ngang không chỉ là một di tích lịch sử quan trọng mà còn là biểu tượng cho tinh thần yêu nước và ý chí kiên cường của người dân miền Tây Nam Bộ trong thời chiến.
Giữa cuộc sống hiện đại, nơi đây vẫn giữ vai trò lưu giữ ký ức lịch sử, giáo dục truyền thống và nhắc nhở thế hệ hôm nay về những năm tháng đấu tranh đầy gian khổ nhưng vô cùng hào hùng của dân tộc Việt Nam.<br><br>

    </span>
    `,
    img:"img/Cai ngang.png"
   },
];
// ==========================================
// 4. VÒNG LẶP ĐỔ ĐIỂM GHIM (MARKER) VÀ XỬ LÝ SỰ KIỆN
// ==========================================
locations.forEach(loc => {

    // Tạo điểm ghim trên bản đồ dựa vào lat và lng của từng địa điểm
    var marker = L.marker([loc.lat, loc.lng]).addTo(map);

    // Gán nhãn tên nhanh khi rê chuột qua (đã lọc bỏ các thẻ HTML thừa nếu có)
    marker.bindTooltip(
        `<span style="font-size:18px;"><b>${loc.title.replace(/<[^>]*>/g, '')}</b></span>`,
        {
            permanent: false,
            direction: 'top',
            sticky: true,
            offset: [0, -10]
        }
    );

    // Hàm cốt lõi: Tự động bốc tách dữ liệu của địa điểm được click để nạp vào khung xương giao diện
    function openDetailPanel() {
        var detailPanel = document.getElementById('detail-panel');
        if(detailPanel){
            // 1. Kéo bảng thông tin trượt lên hiện ra
            detailPanel.classList.remove('hidden');
            
            // 2. Gán tên địa điểm vào thẻ h1 của phần Hero xé giấy đầu trang
            document.getElementById('title').innerHTML = loc.title;
            
            // 3. Gán nội dung văn bản (chứa sẵn các ảnh đan xen) vào phần thân bài viết
            document.getElementById('description').innerHTML = loc.desc;
            
            // 4. Gán ảnh đại diện tương ứng vào thẻ ảnh nền bự đầu trang
            var heroImg = document.getElementById('hero-img');
            if (heroImg) {
                heroImg.src = loc.img || "https://via.placeholder.com/800x400?text=No+Image";
            }
        }
    }

    // KÍCH HOẠT KHI DÙNG TRÊN MÁY TÍNH (Double Click chuột)
    marker.on('dblclick', () => {
        openDetailPanel();
    });

    // KÍCH HOẠT KHI DÙNG TRÊN ĐIỆN THOẠI (Chạm 2 lần liên tục - Double Tap)
    var lastTap = 0;
    marker.on('click', () => {
        var currentTime = new Date().getTime();
        var tapLength = currentTime - lastTap;

        if(tapLength < 300 && tapLength > 0){
            marker.closeTooltip(); // Ẩn nhãn chữ đi cho thoáng
            openDetailPanel();     // Mở bảng tạp chí ra
        } else {
            marker.openTooltip();
        }
        lastTap = currentTime;
    });

}); 

// ==========================================
// 5. XỬ LÝ SỰ KIỆN NÚT ĐÓNG BẢNG (CLOSE PANEL)
// ==========================================
var closeBtn = document.getElementById('close-btn');
if(closeBtn){
    closeBtn.addEventListener('click', () => {
        var detailPanel = document.getElementById('detail-panel');
        if(detailPanel){
            // Kéo bảng sập xuống ẩn đi, trả lại màn hình bản đồ toàn cảnh
            detailPanel.classList.add('hidden');
        }
    });
}
// ==========================================
// 6. LOGIC TỰ ĐỘNG TẠO STICKER RANDOM SIÊU TO KHỔNG LỒ
// ==========================================
function generateCuteStickers() {
    var container = document.getElementById('sticker-container');
    if (!container) return;
    
    container.innerHTML = ''; // Làm sạch rổ trước khi rải hình mới

    // 🌟 PHÓNG TO KHUNG CẮT: Tăng ô chứa lên 260px để không bị mất rìa khi sticker to ra
    var stickerTypes = [
        { w: 260, h: 260, pos: "0px 0px" },       // Cụm 1: Bong bóng cầu vồng
        { w: 260, h: 260, pos: "-230px 0px" },   // Cụm 2: Sao lấp lánh hồng tím
        { w: 260, h: 260, pos: "0px -240px" },   // Cụm 3: Sao đôi mặt cười
        { w: 260, h: 260, pos: "-230px -240px" } // Cụm 4: Vòng xoáy vũ trụ tinh tú
    ];

    // Số lượng giữ nguyên 24 cái cho dày đặc
    var totalStickers = 24;

    for (var i = 0; i < totalStickers; i++) {
        var sticker = document.createElement('div');
        sticker.className = 'cute-sticker';
        
        var type = stickerTypes[Math.floor(Math.random() * stickerTypes.length)];
        
        sticker.style.width = type.w + 'px';
        sticker.style.height = type.h + 'px';
        sticker.style.backgroundPosition = type.pos;
        sticker.style.backgroundSize = "500px auto"; // Khớp lại tỉ lệ ảnh nền bự

        // 🎲 RANDOM SCALE SIÊU BỰ: 
        // Cũ là 0.4 đến 1.1 -> Mới là 1.0 đến 2.2 (Đảm bảo nhỏ nhất cũng bằng kích thước thật, to nhất là gấp đôi)
        var scale = (Math.random() * 1.2 + 1.0).toFixed(2);
        
        // Random xoay góc tự do
        var rotate = Math.floor(Math.random() * 90) - 45;
        sticker.style.transform = `scale(${scale}) rotate(${rotate}deg)`;

        // Random vị trí lấn sâu vào giữa để ôm lấy bài viết
        var side = Math.random() > 0.5 ? 'left' : 'right';
        if (side === 'left') {
            // Cho phép sticker lấn từ sát lề trái (0%) vào sâu tới 28% màn hình
            sticker.style.left = (Math.random() * 28) + '%';
        } else {
            // Cho phép sticker lấn từ sát lề phải (0%) vào sâu tới 28% màn hình
            sticker.style.right = (Math.random() * 28) + '%';
        }

        // Random chiều cao lơ lửng dọc trang
        sticker.style.top = (Math.random() * 85 + 5) + '%';

        container.appendChild(sticker);
    }
}
//====================
// INTRO
//====================
window.addEventListener('load', function() {
    const intro = document.getElementById('intro-screen');
    
    // Đợi 3 giây (3000ms) rồi cho intro biến mất
    setTimeout(() => {
        intro.classList.add('fade-out');
        
        // Xóa hẳn khỏi bộ nhớ sau khi hiệu ứng fade hoàn tất
        setTimeout(() => {
            intro.style.display = 'none';
        }, 800);
    }, 3000); 
});