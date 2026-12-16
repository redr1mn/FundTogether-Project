# research_notes - giá kệ bằng chứng

Mỗi ghi chú là một chủ đề (một giới hạn, một câu hỏi dữ liệu), viết tay, dẫn nguồn:
trường đại học, blog, arXiv, subgraph. Quy ước nguồn của chủ đề
`Khắc phục giới hạn tòa Judge` nằm ở đầu
[`reports/Khắc phục giới hạn tòa Judge.md`](../reports/Khắc phục giới hạn tòa Judge.md)
(link trần = đã đọc toàn văn; "(snippet)" = chỉ thấy đoạn trích; "Tự đo RPC";
"Subgraph, tự tính"; "Suy luận"; "Tính toán của dự án").

Khi thêm ghi chú: đặt vào kệ của chủ đề, tiêu đề đầu file là tên chủ đề, dẫn nguồn ở
đáy. `SPEC.md` mục 7 và `research/FINDINGS.md` là nơi các con số từ đây được dẫn vào.

## Catalog

Mỗi kệ chủ đề có `_index.md` do `_tools/index.py` sinh ra, ví dụ
[`Khắc phục giới hạn tòa Judge/_index.md`](Khắc%20phục%20giới%20hạn%20tòa%20Judge/_index.md).
Sau khi thêm ghi chú, chạy `python -I _tools/index.py "research_notes/Khắc phục giới hạn tòa Judge"`.
Không sửa tay `_index.md`.
