# Plan cải tổ UI "Vượt sóng giành độc lập"

> Gửi AI: chỉ làm lại phần giao diện, hình ảnh và hiệu ứng. KHÔNG đổi luật chơi, cách tính điểm, dữ liệu câu hỏi, API hay state. Trước khi sửa, đọc code để biết đang dùng framework nào (React/Vue/HTML thuần, Canvas hay SVG) rồi làm theo đúng framework đó. Làm theo từng giai đoạn, xong mỗi giai đoạn thì chụp màn hình ở 1920×1080 và 1366×768 để so với bản cũ.

## 0. Bối cảnh sử dụng (quyết định mọi lựa chọn bên dưới)
- Giáo viên chiếu lên máy chiếu hoặc TV trong lớp, học sinh ngồi cách bảng 3–8 m.
- Hệ quả: chữ to, độ tương phản cao, màu đội phải phân biệt được từ xa. Hiệu ứng phải rõ, nhưng không được làm chậm nhịp lớp học.
- Bảng có tỉ lệ 16:9, phải lấp đầy màn hình khi bấm toàn màn hình.

## 1. Vấn đề của bản hiện tại
| Vấn đề | Hậu quả |
|---|---|
| Thẻ vật phẩm (1–10) nằm lơ lửng trên và dưới đường đi, không gắn với nút tròn nào | Học sinh không biết chặng nào ứng với vật phẩm nào |
| Đường zigzag đều, nét đứt mảnh, nút tròn nhỏ | Trông như biểu đồ, không giống hải trình |
| Nền xanh phẳng, lưới mờ, đảo chỉ là vài mảng màu | Không có cảm giác biển hay bản đồ cổ, khoảng trống lớn |
| Nhãn chữ 11–12 px trên nền tối, có nhãn bị xuống dòng ("Mác-tan") | Đứng xa không đọc được |
| Thanh đội bị cắt tên ("T..."), đội thứ 6 tràn ra ngoài | Mất thông tin quan trọng nhất của lớp |
| Đội dẫn đầu chỉ có viền vàng mỏng và icon vương miện nhỏ | Không tạo cảm giác thi đua |
| Header giống trang quản trị (pill "0/10 chặng", nút xám) | Không ra chất game |
| Chỉ có một con tàu cho cả lớp, các đội không có mặt trên bản đồ | Đội không thấy mình đang ở đâu |

## 2. Định hướng hình ảnh: "Hải đồ cổ phiêu lưu"
- **Chất liệu:** biển xanh ngọc có chiều sâu (nông ở gần đảo, sâu ở giữa), viền bản đồ giấy da cũ. Có la bàn hoa gió, đường kinh vĩ mờ, sóng vẽ tay.
- **Phong cách:** minh họa 2D, viền dày vừa, bóng đổ mềm, giống game mobile casual (kiểu Kingdom Rush hay bản đồ chặng của Candy Crush), không phải flat UI.
- **Bảng màu (design token, đặt thành CSS variables):**
  - `--sea-deep #0b3a5b`, `--sea-mid #136b8a`, `--sea-shallow #3fb6b2`, `--foam #e8fbff`
  - `--parchment #f3e2b8`, `--parchment-dark #c9a46a`, `--ink #3b2a1a`
  - `--gold #ffc94a`, `--gold-dark #c98a12`, `--danger #e5484d`, `--success #3ccf7a`
  - 6 màu đội, giữ nguyên thứ tự đội hiện tại: đỏ `#e5484d`, xanh dương `#3b82f6`, xanh lá `#22c55e`, cam `#f59e0b`, tím `#a855f7`, ngọc `#14b8a6`. Mỗi đội thêm một **biểu tượng cờ riêng** (sao, mỏ neo, sóng, mặt trời, cá, chim) để học sinh mù màu vẫn phân biệt được.
- **Font (bắt buộc có tiếng Việt):** tiêu đề dùng `Baloo 2` 800 hoặc `Paytone One`, chữ thường dùng `Be Vietnam Pro` 600–700. Tự host hoặc lấy từ Google Fonts với `subset=vietnamese`.
- **Cỡ chữ tối thiểu ở 1920×1080:** nhãn chặng 20 px, điểm đội 32 px, tiêu đề 36 px. Mọi kích thước tính theo `clamp()` hoặc theo chiều rộng bảng để co giãn đúng tỉ lệ.

## 3. Bố cục mới (khung 16:9)
```
┌──────────────────────────────────────────────────────────────┐
│ [Cuộn giấy tiêu đề: Vượt sóng giành độc lập]   ⚓ 3/10   🔊 ⛶ ↺ │  header 9%
├──────────────────────────────────────────────────────────────┤
│  Bến Thuộc Địa ~~~ 1 ~~~ 2 ~~~ 3 ~~~ ... ~~~ 10 ~~~ Đảo Độc Lập │
│  (đường cong chữ S qua 10 trạm, mỗi trạm = nút + thẻ vật phẩm) │  bản đồ 73%
│  tàu của các đội nằm trên đường                                 │
├──────────────────────────────────────────────────────────────┤
│ [Đội 1][Đội 2][Đội 3][Đội 4][Đội 5][Đội 6]  (đủ 6, không cuộn) │  bảng đội 18%
└──────────────────────────────────────────────────────────────┘
```
- **Đường hải trình:** thay zigzag bằng một đường cong Bézier mềm hình chữ S, chạy từ góc dưới trái (Bến Thuộc Địa) lên góc phải (Đảo Độc Lập). Vẽ bằng SVG `path`: một lớp nét đứt màu kem dày 6 px, dưới có một lớp bóng tối. Đoạn đã đi qua tô vàng liền nét, đoạn chưa đi giữ nét đứt mờ.
- **Trạm (gộp nút và thẻ làm một):** mỗi trạm là một huy hiệu tròn 96–110 px nằm **ngay trên đường**, bên trong là icon vật phẩm, góc trên có số thứ tự, tên vật phẩm nằm trong ruy băng ngay dưới huy hiệu. Bỏ hẳn các thẻ lơ lửng hiện tại. Tên dài như "Thanh gươm Mác-tan" phải nằm gọn trên 1 dòng (tăng độ rộng ruy băng hoặc rút gọn tên trong dữ liệu hiển thị, không đổi dữ liệu gốc).
- **Trạng thái trạm:**
  - Chưa tới: xám xanh, icon mờ, có ổ khóa nhỏ.
  - Đang hỏi: phóng to 1,15 lần, viền vàng phát sáng, có vòng sóng lan ra liên tục.
  - Đã qua: viền vàng, có dấu tick xanh, icon đủ màu.
- **Điểm đầu và điểm cuối:** Bến Thuộc Địa là pháo đài đá có cờ thực dân. Đảo Độc Lập là hòn đảo to có bãi cát, cây dừa và cờ đỏ sao vàng bay, phía sau có ánh nắng. Đảo phải đủ lớn để thành mục tiêu thị giác của cả màn.
- **Trang trí nền** (để lấp khoảng trống, độ mờ thấp để không tranh với trạm): la bàn hoa gió ở góc, 2–3 hòn đảo nhỏ, đá ngầm, cá voi hoặc cá heo nhảy, mòng biển, xoáy nước, sóng vẽ tay chuyển động chậm. Thêm viền bản đồ giấy da có góc cuộn.

## 4. Tàu của các đội
- Mỗi đội có một con tàu buồm riêng, buồm mang màu và biểu tượng cờ của đội.
- Tàu nằm trên trạm tương ứng với tiến độ của đội. Nhiều tàu cùng một trạm thì xếp lệch nhau thành hình quạt quanh trạm, không chồng lên nhau.
- Nếu luật hiện tại chỉ có một tàu chung cho cả lớp thì giữ một tàu lớn "Tàu lớp", nhưng ghi đội vừa trả lời đúng lên buồm khi tàu tiến. **Không tự đổi luật.**
- Khi tiến chặng: tàu chạy dọc đường cong trong 1,2–1,6 s (easing `easeInOutCubic`), mũi tàu xoay theo hướng đường đi, phía sau có vệt bọt nước, thân tàu nhấp nhô nhẹ.

## 5. Bảng đội (footer)
- Luôn hiển thị đủ 6 đội trong một hàng, mỗi thẻ rộng bằng nhau (CSS grid 6 cột). Không cuộn ngang, không cắt tên.
- Mỗi thẻ có cờ đội (màu và biểu tượng), tên đầy đủ (tối đa 2 dòng, tự giảm cỡ chữ nếu cần), điểm số to và thanh tiến độ nhỏ x/10.
- Đội dẫn đầu: thẻ nhô cao hơn 8 px, viền vàng dày, vương miện to trên góc, nền ánh vàng nhẹ.
- Khi đội được cộng điểm: số điểm nhảy lên kèm "+1" bay lên, thẻ nháy màu đội. Thứ hạng thay đổi thì thẻ trượt sang vị trí mới (FLIP animation), nếu UI có sắp xếp theo hạng.
- Giáo viên bấm vào thẻ đội để cộng hoặc trừ điểm (nếu tính năng này đã có thì giữ nguyên hành vi, chỉ làm lại giao diện).

## 6. Header
- Tiêu đề nằm trong một cuộn giấy da hoặc ruy băng gỗ, bên trái có icon la bàn.
- Tiến độ hiển thị dạng "⚓ 3/10 chặng" kèm một thanh tiến độ hình hải trình nhỏ.
- Ba nút âm thanh, toàn màn hình, thiết lập lại thành nút tròn gỗ hoặc đồng, có tooltip. Nút "Thiết lập lại" phải có hộp xác nhận trong game, không dùng `window.confirm`.

## 7. Câu hỏi và phản hồi (nếu game có màn câu hỏi)
- Câu hỏi hiện trong một cuộn giấy da mở ra từ trạm đang hỏi, chữ to (ít nhất 36 px), các đáp án là nút lớn có ký hiệu A/B/C/D.
- Trả lời đúng: pháo giấy, âm thanh chiến thắng ngắn, tàu tiến lên.
- Trả lời sai: màn rung nhẹ 200 ms, có sóng đánh vào tàu, âm "bụp" trầm. Không phạt bằng hình ảnh tiêu cực quá đà.
- Về tới Đảo Độc Lập: màn kết thúc có cờ bay, pháo hoa, bục vinh danh 3 đội đứng đầu và nút "Chơi lại".

## 8. Chuyển động và âm thanh
- Chuyển động liên tục nhưng nhẹ: sóng trôi, mây hoặc bóng mây lướt qua, cờ bay, ánh sáng lấp lánh trên mặt nước. Ưu tiên CSS transform/opacity, hoặc một canvas nền duy nhất. Không animate `box-shadow` hay `filter` liên tục.
- Tôn trọng `prefers-reduced-motion`: tắt hiệu ứng nền, giữ hiệu ứng tàu tiến.
- Âm thanh gồm sóng nền (rất nhỏ, có thể tắt), chuông tàu khi tiến, kèn khi thắng. Nút loa nhớ trạng thái qua `localStorage`, bọc trong try/catch.

## 9. Asset
- Toàn bộ icon và minh họa làm bằng **SVG tự vẽ**, cùng một phong cách: viền màu `--ink` dày 3 px, tô 2–3 tông, có highlight. Không dùng emoji, không trộn nhiều bộ icon.
- Danh sách asset cần làm: 10 icon vật phẩm (cuộn hải đồ, chiến thuyền, mỏ neo, xiềng xích, rương hàng, sách khóa, bó lúa, thanh gươm, ngọn đuốc, la bàn vàng), pháo đài, đảo độc lập, 2–3 đảo trang trí, la bàn hoa gió, sinh vật biển, 6 con tàu theo đội (hoặc 1 tàu và 6 buồm đổi màu), 6 biểu tượng cờ, khung giấy da, ruy băng, nút gỗ.
- Có trang gallery riêng (không đưa vào bản build chính) để xem toàn bộ asset.

## 10. Thứ tự triển khai
1. **Design token và font:** gom màu, font, cỡ chữ, bo góc, bóng đổ vào CSS variables. Thay toàn bộ màu đang hardcode.
2. **Bố cục 16:9:** khung 3 vùng, co giãn theo màn hình, toàn màn hình hoạt động đúng.
3. **Bản đồ:** nền biển, viền giấy da, đường cong Bézier, 10 trạm gắn trên đường, điểm đầu và điểm cuối.
4. **Bảng đội và header** theo mục 5–6.
5. **Tàu và hiệu ứng tiến chặng** theo mục 4.
6. **Màn câu hỏi, phản hồi và màn kết thúc** theo mục 7.
7. **Trang trí nền, chuyển động phụ, âm thanh** theo mục 8.
8. **Tinh chỉnh:** kiểm tra hiệu năng và độ dễ đọc.

## 11. Tiêu chí nghiệm thu
- [ ] Ở 1920×1080 và 1366×768: không có chữ bị cắt, tràn hoặc xuống dòng xấu. Đủ 6 đội hiển thị không cần cuộn.
- [ ] Mỗi vật phẩm nằm ngay trên trạm của nó, nhìn là biết chặng 1 → 10 theo thứ tự.
- [ ] Đứng cách màn hình 5 m (hoặc thu nhỏ ảnh chụp còn 25%) vẫn đọc được tên đội, điểm và tên chặng.
- [ ] Độ tương phản chữ trên nền đạt ít nhất 4.5:1.
- [ ] 6 đội phân biệt được cả khi chuyển ảnh sang thang xám (nhờ biểu tượng cờ).
- [ ] Hiệu ứng chạy ổn định ở 60 fps trên laptop phổ thông, không giật khi tàu di chuyển.
- [ ] Mọi chức năng cũ (cộng điểm, tiến chặng, âm thanh, toàn màn hình, thiết lập lại) hoạt động như trước. Không đổi luật, không đổi dữ liệu.
- [ ] Bàn giao kèm ảnh chụp trước và sau của từng giai đoạn.
