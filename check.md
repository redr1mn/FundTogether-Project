pass

Lần chạy 16/12/2026:
- `npm test` — 4 test suites, 73 tests passed, 0 failed, 0 skipped (`DepositTest` 12, `FiveSeatsTest` 9, `ProtocolTest` 51, `InvariantTest` 1 với 4 invariants / 128 runs).
- `python research/run.py` — exit 0, `results/` không đổi số.
- `python -m unittest discover -s research -p "test_*.py"` — 33 tests OK.
- `python research/sensitivity.py` · `research/attack_cost.py` · `research/design_space.py` — exit 0.
- `python -I _tools/index.py "research_notes/Khắc phục giới hạn tòa Judge"` — exit 0, nội dung `_index.md` không đổi (5 notes).
- `python -I _tools/links.py --skip lib` — 25 files, 27 links and inputs checked, 0 broken (bỏ qua thư mục thư viện `contracts/lib/`).

Vòng qua cửa khi toàn bộ kiểm tra trên xanh và `docs/SPEC.md`, `docs/DECISIONS.md`, hợp đồng cùng phiên bản (dòng đầu `docs/SPEC.md`).
