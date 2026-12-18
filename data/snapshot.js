/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-18T18:35:22.000Z",
    "opened_at": "2026-12-18T17:35:22.000Z",
    "window_hours": 1,
    "head_block": 141335684,
    "start_block": 141301002,
    "blocks_scanned": 34682,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 355,
    "unnamed_contracts": 23,
    "via_factory": 338,
    "no_receipt": 0,
    "candidates": 378,
    "mint_events": 13480,
    "deployers": 239,
    "roots": 496,
    "cleared_multiple": 328,
    "failed_gates": 320,
    "baseline_ready": true,
    "baseline_days": 14,
    "config": {
      "window_minutes": 60,
      "baseline_days": 14,
      "baseline_multiple": 6,
      "min_launches": 5,
      "min_deployers": 6,
      "cooccurrence": 0.6,
      "floor_share": 0.0004,
      "roots_per_launch_max": 3,
      "root_min_length": 2,
      "root_max_length": 14
    },
    "themes": [
      "cafein-stupid-msc",
      "nullpoint-nullpts-security",
      "post-pqca"
    ],
    "top": null,
    "rows": [
      {
        "root": "cafein",
        "launches": 10,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 70.4,
        "state": "MERGED",
        "reason": "cafein + stupid co-occur 100%, merged to cafein-stupid-msc"
      },
      {
        "root": "stupid",
        "launches": 10,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 70.4,
        "state": "MERGED",
        "reason": "cafein + stupid co-occur 100%, merged to cafein-stupid-msc"
      },
      {
        "root": "msc",
        "launches": 9,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 63.4,
        "state": "MERGED",
        "reason": "cafein + stupid co-occur 100%, merged to cafein-stupid-msc"
      },
      {
        "root": "nullpoint",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 42.3,
        "state": "MERGED",
        "reason": "nullpoint + nullpts co-occur 100%, merged to nullpoint-nullpts-security"
      },
      {
        "root": "nullpts",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 42.3,
        "state": "MERGED",
        "reason": "nullpoint + nullpts co-occur 100%, merged to nullpoint-nullpts-security"
      },
      {
        "root": "post",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 42.3,
        "state": "MERGED",
        "reason": "post + pqca co-occur 100%, merged to post-pqca"
      },
      {
        "root": "pqca",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 42.3,
        "state": "MERGED",
        "reason": "post + pqca co-occur 100%, merged to post-pqca"
      },
      {
        "root": "security",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 42.3,
        "state": "MERGED",
        "reason": "nullpoint + nullpts co-occur 100%, merged to nullpoint-nullpts-security"
      },
      {
        "root": "robinhood",
        "launches": 20,
        "deployers": 11,
        "baseline_share": 0.0513,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "robinhood: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 12,
        "deployers": 10,
        "baseline_share": 0.0203,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "usdg: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 12,
        "deployers": 11,
        "baseline_share": 0.0509,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "uniswap: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 9,
        "deployers": 8,
        "baseline_share": 0.0424,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "uni: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "popt",
        "launches": 7,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 49.3,
        "state": "THIN",
        "reason": "popt: 2 deployers < 6 required"
      },
      {
        "root": "lp",
        "launches": 7,
        "deployers": 2,
        "baseline_share": 0.0009,
        "multiple": 21.9,
        "state": "THIN",
        "reason": "lp: 2 deployers < 6 required"
      },
      {
        "root": "borrowable",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0027,
        "multiple": 6.3,
        "state": "THIN",
        "reason": "borrowable: 2 deployers < 6 required"
      },
      {
        "root": "lend",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0027,
        "multiple": 6.3,
        "state": "THIN",
        "reason": "lend: 2 deployers < 6 required"
      },
      {
        "root": "flock",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0032,
        "multiple": 5.3,
        "state": "BELOW",
        "reason": "flock: 5.3x over baseline < 6.0x required"
      },
      {
        "root": "liquid",
        "launches": 6,
        "deployers": 3,
        "baseline_share": 0.0044,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "liquid: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0167,
        "multiple": 1,
        "state": "BELOW",
        "reason": "positions: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "recess",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 35.2,
        "state": "THIN",
        "reason": "recess: 5 deployers < 6 required"
      },
      {
        "root": "ripa",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 35.2,
        "state": "THIN",
        "reason": "ripa: 5 deployers < 6 required"
      },
      {
        "root": "national",
        "launches": 5,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 28.2,
        "state": "THIN",
        "reason": "national: 3 deployers < 6 required"
      },
      {
        "root": "brownfi",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0025,
        "multiple": 5.6,
        "state": "BELOW",
        "reason": "brownfi: 5.6x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0027,
        "multiple": 5.2,
        "state": "BELOW",
        "reason": "bf: 5.2x over baseline < 6.0x required"
      },
      {
        "root": "oil",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.003,
        "multiple": 4.7,
        "state": "BELOW",
        "reason": "oil: 4.7x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "nft: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "noderune",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 28.2,
        "state": "THIN",
        "reason": "noderune: 4 launches < 5 required"
      },
      {
        "root": "silicon",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 28.2,
        "state": "THIN",
        "reason": "silicon: 4 launches < 5 required"
      },
      {
        "root": "zenith",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 28.2,
        "state": "THIN",
        "reason": "zenith: 4 launches < 5 required"
      },
      {
        "root": "znsi",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 28.2,
        "state": "THIN",
        "reason": "znsi: 4 launches < 5 required"
      },
      {
        "root": "als",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0014,
        "multiple": 8,
        "state": "THIN",
        "reason": "als: 4 launches < 5 required"
      },
      {
        "root": "shares",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0014,
        "multiple": 8,
        "state": "THIN",
        "reason": "shares: 4 launches < 5 required"
      },
      {
        "root": "states",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 4.5,
        "state": "BELOW",
        "reason": "states: 4.5x over baseline < 6.0x required"
      },
      {
        "root": "bitcoin",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.003,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "bitcoin: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "united",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0033,
        "multiple": 3.4,
        "state": "BELOW",
        "reason": "united: 3.4x over baseline < 6.0x required"
      },
      {
        "root": "trust",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0036,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "trust: 3.1x over baseline < 6.0x required"
      },
      {
        "root": "elon",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0065,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "elon: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "asset",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "asset: 3 launches < 5 required"
      },
      {
        "root": "btcforge",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "btcforge: 3 launches < 5 required"
      },
      {
        "root": "federal",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "federal: 3 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xcf209afd3483c5ac78c57fc45fc5884d7f74561c",
        "name": "Zenith Silicon",
        "symbol": "ZNSI",
        "deployer": "0x1660b89e3e45a85ac3d2b7f4ec4dcf42806c52a6",
        "block": 141335564,
        "ts": "2026-12-18T18:35:09.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xfe5149ac4f39fcc2281e3189b7d5e4d7703a67d9",
        "name": "Madina",
        "symbol": "50",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 141335444,
        "ts": "2026-12-18T18:34:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8b12b8af8fc09797983f2389f8f61f5dbc2c10fa",
        "name": "DOGE",
        "symbol": "DOGE",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 141335432,
        "ts": "2026-12-18T18:34:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4cb1967bf60deeb4be4d3274dc319958eff2f0aa",
        "name": "Hasbro • Robinhood Token",
        "symbol": "HAS",
        "deployer": "0x48cca0b93a82b001e63f27fd55a74ec5bf5aadb0",
        "block": 141335333,
        "ts": "2026-12-18T18:34:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe62fa5af3b516a15ad9d8130d45f764752a27777",
        "name": "Fancy Ducky",
        "symbol": "FANCYDUCKY",
        "deployer": "0xb66a0d760090a9389b77a9b2726f797ab718e21b",
        "block": 141335180,
        "ts": "2026-12-18T18:34:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x860a9a8353f2190c079802941d546762f6c55323",
        "name": "Vorlance",
        "symbol": "VRLC",
        "deployer": "0x73b09b2e441c8f825d54a14b4661bc52554080a8",
        "block": 141335170,
        "ts": "2026-12-18T18:34:27.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x833fe61f92b4ab8d2465a81c4d738dcd5fad0087",
        "name": "LIL X",
        "symbol": "LILX",
        "deployer": "0x975472687dafa559792952705f02e1d2e22756c2",
        "block": 141335103,
        "ts": "2026-12-18T18:34:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x92b53456891132a320773372a4e89450d1a93d22",
        "name": "vibe",
        "symbol": "vibe",
        "deployer": "0x053b84b89791523a395aa942a0b935ea8c98224c",
        "block": 141334961,
        "ts": "2026-12-18T18:34:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0bf85d7dfa0de5d4ba8776bf848f187b53276bfc",
        "name": "Nami CL Positions",
        "symbol": "NAMI-CL-POS",
        "deployer": "0x4ad948127fcc4605886696d880455f218c4b0425",
        "block": 141334747,
        "ts": "2026-12-18T18:33:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9d248e3fdf89cc755c72cbda13b776cd402c7777",
        "name": "Qovel",
        "symbol": "QOVEL",
        "deployer": "0xa72d384419e08b0eeb43d96c73ba62b627de39a7",
        "block": 141334682,
        "ts": "2026-12-18T18:33:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2f36adda7992531e69dd0079a89d227d0c87db50",
        "name": "Qovel",
        "symbol": "QOVEL",
        "deployer": "0x41f331adc8d4987a42fc5107c45ecd681c31d6db",
        "block": 141334598,
        "ts": "2026-12-18T18:33:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x64f86357503531453192dd540f40d3b9ebeb0c99",
        "name": "tryPortola",
        "symbol": "PORTOLE",
        "deployer": "0x1a42a3415139384dff4bd5a63b0b0691b2cd5fa7",
        "block": 141334144,
        "ts": "2026-12-18T18:32:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7f28bc27d9f61a9de8a9bc2a0877820ebdec1e18",
        "name": "X Langauge Model",
        "symbol": "XLM",
        "deployer": "0xe1e4c524dafeb5d5f4a7ca6746f261d8687bcc7e",
        "block": 141334047,
        "ts": "2026-12-18T18:32:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xef15435fe2382587715a497eee05210cc018b13a",
        "name": "Zenith Silicon",
        "symbol": "ZNSI",
        "deployer": "0x1660b89e3e45a85ac3d2b7f4ec4dcf42806c52a6",
        "block": 141334017,
        "ts": "2026-12-18T18:32:23.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x0f952d385fe6fe8a14fb443ed873e7d80dbd1e18",
        "name": "First Ever AI Agent Civilization",
        "symbol": "PROJECTSID",
        "deployer": "0xf7093908040391c187f7644c4e42f7fe6f76cc88",
        "block": 141333970,
        "ts": "2026-12-18T18:32:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x14c49e6118f46525de9ab41a51cbaa3c6ebf181d",
        "name": "Rare Friends Generations",
        "symbol": "GENERATIONS",
        "deployer": "0x1af08d952afe5f201424507701a916ca3804664d",
        "block": 141333854,
        "ts": "2026-12-18T18:32:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0be662d06dc4b0255541a80d72de7cafb5587777",
        "name": "FRAGG",
        "symbol": "FRAGG",
        "deployer": "0xbe969c5bc42f1e30814fbde46538451791e40187",
        "block": 141333665,
        "ts": "2026-12-18T18:31:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4f6e59a27f27762bfcedf7702ba71159b483d85c",
        "name": "BrownFi V3",
        "symbol": "BF-V3",
        "deployer": "0xde321be27efd220aa141468768bd34639ff3b4da",
        "block": 141333624,
        "ts": "2026-12-18T18:31:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaf99812bbe2e9a386c2226f49f958d42d3b51e18",
        "name": "Lil X",
        "symbol": "LIL",
        "deployer": "0x458e9cfc2d830dc054c2023bdcdb10c9bd3b5d8c",
        "block": 141333444,
        "ts": "2026-12-18T18:31:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe22eb9c8c3784d1cbccb0d6ff857556df1df7777",
        "name": "FRAGG",
        "symbol": "FRAGG",
        "deployer": "0x0cf40c2c101a9996f6cb6553c28bfb2988938fe0",
        "block": 141333018,
        "ts": "2026-12-18T18:30:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x71f5b3149bb3f9be48fe4dd1d76b341a38ff7777",
        "name": "Grok 4.8",
        "symbol": "Grok 4.8",
        "deployer": "0x22be0787ea7621328214b466d07bf3d2f5cda2b2",
        "block": 141332937,
        "ts": "2026-12-18T18:30:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7754cd795b186dea09e896c813bf0bcc8ab336a0",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x3c687a23a736021ae34b77fb593df31cd600eea9",
        "block": 141332740,
        "ts": "2026-12-18T18:30:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x09669f728d95e64d8cf8abd15d14e94f5f2bf5a8",
        "name": "Cubist Hoods (Genesis BMT Collection)",
        "symbol": "Cubist_Hoods",
        "deployer": "0x7ca358abdd6ae825627e4ba4e2d70d180ac2a968",
        "block": 141332653,
        "ts": "2026-12-18T18:29:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0ec956722e315fb6b173d4da856cee7975618001",
        "name": "AsePad Founder Mining Pass",
        "symbol": "ASEPAD-PASS",
        "deployer": "0xb8834311e8a1146f26bfad8f75a614b63191d2fd",
        "block": 141332391,
        "ts": "2026-12-18T18:29:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x48d66260a6d336752e5542fd7fc9e070c65b5f18",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x87e023a8f3e661645720dbfc8d806c5bf03ca80b",
        "block": 141332007,
        "ts": "2026-12-18T18:28:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x73c467a087c6911bcfa1477eae15a498b1e3ed59",
        "name": "Hourglass",
        "symbol": "HRGL",
        "deployer": "0x87e023a8f3e661645720dbfc8d806c5bf03ca80b",
        "block": 141331878,
        "ts": "2026-12-18T18:28:34.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x112495a94b0ab18da95263b77513a7d40d65380a",
        "name": "Goldstein Group Seats",
        "symbol": "GSEAT",
        "deployer": "0xc685be68fda441145b29b1c02d1d5af324944d0d",
        "block": 141331797,
        "ts": "2026-12-18T18:28:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x799cfd024a403d94b5cb6beca61becf73e63d9ee",
        "name": "Zenith Silicon",
        "symbol": "ZNSI",
        "deployer": "0x1660b89e3e45a85ac3d2b7f4ec4dcf42806c52a6",
        "block": 141331612,
        "ts": "2026-12-18T18:28:05.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xbb1da640f37bd29236c1a8569dc712152f1a95ac",
        "name": "Kyravex",
        "symbol": "KYRX",
        "deployer": "0x6e4bdf0f82973630d74f1af5893005f96316c429",
        "block": 141331545,
        "ts": "2026-12-18T18:27:58.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x1e073616fb14356c9ee5139ae16611aa7144d7c2",
        "name": "Project Mandy",
        "symbol": "MANDY",
        "deployer": "0x3c687a23a736021ae34b77fb593df31cd600eea9",
        "block": 141331424,
        "ts": "2026-12-18T18:27:45.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x907865c2913c4f584b49c81abb98bf816c3c726b",
        "name": "Ethena",
        "symbol": "ETH",
        "deployer": "0x28e944ffce6f80a159cd8a431e9bd62da36dfca1",
        "block": 141331252,
        "ts": "2026-12-18T18:27:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x112895f928ceb7c02facc5cf6010784606dfdd92",
        "name": "NEVERFLIPPED",
        "symbol": "ned",
        "deployer": "0x7837ebd956c78b24df599244d96bfe2f68f66c3d",
        "block": 141330922,
        "ts": "2026-12-18T18:26:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf0ca4549a2b78f8dcdb192360b00ba9f6979a631",
        "name": "Pons",
        "symbol": "PONS",
        "deployer": "0xed396e9a6eb0d7184d4746392cbd139ff4ebc542",
        "block": 141330880,
        "ts": "2026-12-18T18:26:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3dedf96194690f84126c74483a4f16f63c0e7777",
        "name": "Clanker",
        "symbol": "CLANKER",
        "deployer": "0x5ac9b0e10acdc0437a7f5fb72d75c73fa8fea805",
        "block": 141330756,
        "ts": "2026-12-18T18:26:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x927347f25adfacfa59ae2a30da2a4a0b3900eaeb",
        "name": "Zenith Silicon",
        "symbol": "ZNSI",
        "deployer": "0x1660b89e3e45a85ac3d2b7f4ec4dcf42806c52a6",
        "block": 141330389,
        "ts": "2026-12-18T18:25:56.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xd863eef7ae706ff3c7d2669efb507c3bbeca0087",
        "name": "Elon Musk Metacoin",
        "symbol": "Rocketman",
        "deployer": "0x975472687dafa559792952705f02e1d2e22756c2",
        "block": 141330345,
        "ts": "2026-12-18T18:25:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x06e4679c9176bff4e5498e003f69256ea4e81e18",
        "name": "ElbowsApp",
        "symbol": "ELBOWSAPP",
        "deployer": "0x51994b01290087fc8deda00756af9192712f51c3",
        "block": 141330166,
        "ts": "2026-12-18T18:25:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaf3d76f1834a1d425780943c99ea8a608f8a93f9",
        "name": "Apple • Robinhood Token",
        "symbol": "AAPL",
        "deployer": "0x66cb0257e17a70f3dd47bd640e120d435ff4f1dc",
        "block": 141330114,
        "ts": "2026-12-18T18:25:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0a24dec4b68fc04c52c6ae36309187149a907777",
        "name": "Looooong",
        "symbol": "LOOOOONG",
        "deployer": "0xb66a0d760090a9389b77a9b2726f797ab718e21b",
        "block": 141329531,
        "ts": "2026-12-18T18:24:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7759011173f3f11d63a9f4e061dfe1260ddfe91e",
        "name": "predict FWA",
        "symbol": "PFWA",
        "deployer": "0x2c5986720450dca920f076ca0ea2a85a85ba12b1",
        "block": 141329388,
        "ts": "2026-12-18T18:24:10.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
