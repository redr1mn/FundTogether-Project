# FundTogether

Tài trợ có nghiệm thu: tiền nằm trong escrow, chỉ chi theo từng milestone sau khi tòa Judge
bốc ngẫu nhiên đủ 3 phiếu PASS. Điều rời khỏi workspace: hợp đồng đúng SPEC, giao diện đọc
trực tiếp chain, báo cáo và số liệu nghiên cứu tái lập được.

## Ở đâu có gì

| Thư mục | Giữ gì |
| --- | --- |
| `docs/` | `SPEC.md` (tài liệu chuẩn duy nhất; phiên bản ở dòng đầu) · `DECISIONS.md` (nhật ký quyết định) · `RESEARCH.md` (kế hoạch nghiên cứu) |
| `contracts/` | `CampaignEscrow.sol`, `JudgeCourt.sol`; test: một test cho mỗi luật SPEC + invariant |
| `app/` | Giao diện React + viem đọc thẳng chain; `scripts/seed.mjs` là kịch bản mẫu |
| `research/` | Factory: công thức, mô phỏng, kiểm thử. Product: `results/`, `FINDINGS.md`, `pilot/` |
| `reports/` | Điều rời khỏi: báo cáo NCKH, báo cáo chủ đề tòa Judge, `DEMO.md` (kịch bản trình bày), PDF tổng quan |
| `research_notes/` | Giá kệ bằng chứng: nguồn dữ liệu và suy luận nằm sau các con số ở SPEC mục 7 |
| `dev/` | `start.mjs` (khởi động một lệnh) · `deploy.mjs` (Arc testnet) · `test.mjs` |
| `_tools/` | `links.py` (kiểm tra link) · `index.py` (sinh index) |

## Đi đâu

| Muốn làm | Vào |
| --- | --- |
| Nhiệm vụ hiện tại, trạng thái pipeline | [`CONTEXT.md`](CONTEXT.md) ở gốc |
| Luật của hệ thống | `docs/SPEC.md` (hợp đồng lệch SPEC là lỗi) |
| Vì sao một luật có hình dạng đó | `docs/DECISIONS.md` |
| Số liệu để dẫn | `research/CONTEXT.md` rồi xuống `research_notes/` |
| Viết/đọc báo cáo, trình bày | `reports/` (kịch bản trình bày: `reports/DEMO.md`) |
| Chạy hệ thống | [`README.md`](README.md) (Node 20+, Foundry qua WSL) |

## Một luật

Mọi thay đổi luật = một phiên bản SPEC mới + một dòng trong `DECISIONS.md`.
Không có trạng thái "chờ duyệt": gì chưa có ở `DECISIONS.md` thì nằm ngoài phạm vi.
