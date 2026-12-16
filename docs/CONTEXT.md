# docs - luật và nhật ký

Hai kệ: `SPEC.md` là văn bản luật (mọi thay đổi là một phiên bản mới, không sửa chỗ cũ),
`DECISIONS.md` là kho ghi sổ (chỉ thêm dòng, không sửa dòng đã ghi).

## SPEC.md
- **Đọc:** số con số nào được dẫn vào luật phải có nguồn: mô hình ở `research/`, bằng chứng
  ở `research_notes/`. Mục 7 (giới hạn đã biết) là nơi ghi lại điều gì chưa sửa được và vì sao.
- **Viết:** bump phiên bản ở đầu (v1.7 → v1.8). Luật được đánh số; số luật không bao giờ tái
  dùng cho ý khác. Mỗi con số mới kèm tên mô hình hay file nguồn.
- **Kiểm tra:** người đọc SPEC nhận ra mọi con số có nguồn, mọi tham số ở mục 3 khớp với
  `contracts/script/Deploy.s.sol`, và một dòng mới đã có trong `DECISIONS.md`.

## DECISIONS.md
- **Đọc:** dòng mới trả lời "vì sao hình dạng này" (cột Lý do), dẫn tên mô hình/báo cáo.
- **Viết:** chỉ thêm dòng, đánh số tiếp; một dòng cho mỗi quyết định. Điều gì chưa có ở đây
  thì nằm ngoài phạm vi.
- **Kiểm tra:** mỗi lần bump SPEC có đúng một dòng bắt đầu bằng `SPEC v1.x:`; số dòng tăng liên tục, không nhảy;
  không dòng nào bị sửa lùi.

## RESEARCH.md
- Kế hoạch nghiên cứu (câu hỏi, cơ chế so sánh, bốn bậc bằng chứng). Ổn định; chỉ sửa khi
  câu hỏi đổi.
