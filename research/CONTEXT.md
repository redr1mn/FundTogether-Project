# research - máy nghiên cứu và kết quả

Máy (ổn định, chạy lại như cũ): `model.py` (công thức đóng) · `sim.py` (mô phỏng) ·
`run.py` (sinh `results/`) · `appeal_model.py`, `funding_model.py`, `sensitivity.py`,
`attack_cost.py`, `design_space.py` (các mô hình so khớp SPEC) · `test_*.py` (unittest).
Kết quả (sinh ra, không sửa tay): `results/` (CSV + `TABLES.md`) · `pilot/results/`.
Suy luận (viết tay): `FINDINGS.md`.

## Chạy
Từ gốc repo:
1. `python research/run.py` — sinh lại `results/`; số phải khớp `FINDINGS.md`.
2. `python -m unittest discover -s research -p "test_*.py"` — máy không được phép tự mâu thuẫn
   (mô phỏng phải tái hiện công thức đóng).
3. `python research/sensitivity.py`, `python research/attack_cost.py`, `python research/design_space.py`
   — các kết luận "đứng vững trên mọi điểm lưới" mà SPEC mục 7 dẫn.
4. Thử nghiệm trong nhóm: `python research/pilot/analyze.py` (cần `ket-qua-*.json` trong
   `pilot/results/`).

## Viết
Suy luận mới vào `FINDINGS.md`, kèm tên mô hình và giá trị tham số; bằng chứng nguồn vào
`research_notes/` (catalog từng kệ: [`Khắc phục giới hạn tòa Judge/_index.md`](../research_notes/Khắc%20phục%20giới%20hạn%20tòa%20Judge/_index.md)).
Con số nào chưa đo thì ghi rõ là giả định.

## Kiểm tra
Người đọc `FINDINGS.md` trả lời được: con số này đến từ mô hình nào, tham số gì, và chạy lại
được bằng lệnh nào. `check.md` không có: kiểm tra ở đây là chạy lệnh.
