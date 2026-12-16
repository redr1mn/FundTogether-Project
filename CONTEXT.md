# FundTogether - the loop

Một vòng lặp: bằng chứng nghiên cứu → một dòng quyết định → SPEC mới → hợp đồng + test →
hệ thống được kiểm tra. Mỗi bước có điểm dừng; không bước nào qua được bước trước khi điểm
dừng đó vượt.

| Bước | Việc | Ở đâu | Điểm dừng |
| --- | --- | --- | --- |
| 01_research | Mô hình, mô phỏng, đo | [`research/CONTEXT.md`](research/CONTEXT.md) · bằng chứng trong [`research_notes/`](research_notes/) | số liệu chạy lại bằng lệnh |
| 02_decide | Một dòng quyết định | [`docs/DECISIONS.md`](docs/DECISIONS.md) | người chủ dự án đọc dòng đó |
| 03_spec | Bump phiên bản SPEC | [`docs/CONTEXT.md`](docs/CONTEXT.md) · luật mới kèm mục giới hạn | người đọc SPEC nhận ra mọi con số có nguồn |
| 04_implement | Hợp đồng + giao diện + seed | [`contracts/CONTEXT.md`](contracts/CONTEXT.md) · `app/` · `dev/` | một test cho mỗi luật SPEC trong `contracts/test/Protocol.t.sol`, invariant trong `Invariant.t.sol` |
| 05_check | Kiểm tra vòng | [`check.md`](check.md) · `npm test` · `python research/run.py` · `python -I _tools/links.py` | `check.md` ghi `pass` |

Trạng thái nằm trên đĩa: phiên bản SPEC ở dòng đầu `docs/SPEC.md`, quyết định mới nhất là dòng cuối `docs/DECISIONS.md`,
báo cáo NCKH còn `[CẦN BỔ SUNG]` (đầu `reports/Báo cáo NCKH - bản nháp.md`), P4–P7 trong
bảng README chưa làm.
