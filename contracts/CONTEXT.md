# contracts - hợp đồng, giao diện, kịch bản mẫu (bước 04)

Ghi chú: `app/` và `dev/` không có `CONTEXT.md` riêng, dùng chung hợp đồng này (bất biến
"mỗi thư mục làm việc một contract" được nới có chủ ý vì ba thư mục cùng thay đổi trong một bước).

## Đọc (tham chiếu, dùng mọi lần)
- [`docs/SPEC.md`](../docs/SPEC.md) — văn bản luật và tham số ở mục 3.
- Dòng mới nhất trong [`docs/DECISIONS.md`](../docs/DECISIONS.md) — phạm vi và lý do thay đổi.

## Viết
- Hợp đồng: `src/CampaignEscrow.sol`, `src/JudgeCourt.sol` (`src/MockUSDC.sol` chỉ để test/local).
- Test: `test/Protocol.t.sol` (một test cho mỗi luật SPEC), `test/Invariant.t.sol`, cùng
  `test/Base.t.sol`, `test/Deposit.t.sol`, `test/FiveSeats.t.sol`.
- Triển khai: tham số ở `script/Deploy.s.sol` và `script/DeployPublic.s.sol` phải khớp SPEC mục 3.
- Cùng thay đổi đó cập nhật `../app/src/` (React + viem, đọc thẳng chain) và
  `../app/scripts/seed.mjs` (kịch bản đầu-cuối) cho luật mới.

## Chạy
- `npm test` — chạy `forge test` qua WSL (`../dev/test.mjs`).
- `npm run dev` + `npm run seed` — chạy chain local, triển khai và nạp kịch bản mẫu;
  chi tiết ở [`README.md`](../README.md).

## Kiểm tra
`npm test` xanh; luật mới trong SPEC có test tên rõ ràng trong `test/Protocol.t.sol`;
`npm run seed` chạy hết không lỗi.
