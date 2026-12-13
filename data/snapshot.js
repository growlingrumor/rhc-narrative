/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-13T02:35:44.000Z",
    "opened_at": "2026-12-13T01:35:44.000Z",
    "window_hours": 1,
    "head_block": 136772134,
    "start_block": 136742234,
    "blocks_scanned": 29900,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 251,
    "unnamed_contracts": 2,
    "via_factory": 197,
    "no_receipt": 0,
    "candidates": 253,
    "mint_events": 8986,
    "deployers": 154,
    "roots": 295,
    "cleared_multiple": 199,
    "failed_gates": 199,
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
    "themes": [],
    "top": null,
    "rows": [
      {
        "root": "uniswap",
        "launches": 25,
        "deployers": 25,
        "baseline_share": 0.0509,
        "multiple": 2,
        "state": "BELOW",
        "reason": "uniswap: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 23,
        "deployers": 23,
        "baseline_share": 0.0424,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "uni: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "hood",
        "launches": 19,
        "deployers": 3,
        "baseline_share": 0.0108,
        "multiple": 7,
        "state": "THIN",
        "reason": "hood: 3 deployers < 6 required"
      },
      {
        "root": "serpentar",
        "launches": 17,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 169.3,
        "state": "THIN",
        "reason": "serpentar: 1 deployers < 6 required"
      },
      {
        "root": "digger",
        "launches": 14,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 139.4,
        "state": "THIN",
        "reason": "digger: 4 deployers < 6 required"
      },
      {
        "root": "block",
        "launches": 14,
        "deployers": 4,
        "baseline_share": 0.0005,
        "multiple": 111.6,
        "state": "THIN",
        "reason": "block: 4 deployers < 6 required"
      },
      {
        "root": "robin",
        "launches": 14,
        "deployers": 4,
        "baseline_share": 0.0017,
        "multiple": 32.8,
        "state": "THIN",
        "reason": "robin: 4 deployers < 6 required"
      },
      {
        "root": "usdg",
        "launches": 9,
        "deployers": 8,
        "baseline_share": 0.0203,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "usdg: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "fatcoin",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 49.8,
        "state": "THIN",
        "reason": "fatcoin: 4 deployers < 6 required"
      },
      {
        "root": "poopcoin",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 49.8,
        "state": "THIN",
        "reason": "poopcoin: 5 deployers < 6 required"
      },
      {
        "root": "beat",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 39.8,
        "state": "THIN",
        "reason": "beat: 4 launches < 5 required"
      },
      {
        "root": "calypso",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 39.8,
        "state": "THIN",
        "reason": "calypso: 4 launches < 5 required"
      },
      {
        "root": "heartbeat",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 39.8,
        "state": "THIN",
        "reason": "heartbeat: 4 launches < 5 required"
      },
      {
        "root": "jewdolph",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 39.8,
        "state": "THIN",
        "reason": "jewdolph: 4 launches < 5 required"
      },
      {
        "root": "krillion",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 39.8,
        "state": "THIN",
        "reason": "krillion: 4 launches < 5 required"
      },
      {
        "root": "nosed",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 39.8,
        "state": "THIN",
        "reason": "nosed: 4 launches < 5 required"
      },
      {
        "root": "poop",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 39.8,
        "state": "THIN",
        "reason": "poop: 4 launches < 5 required"
      },
      {
        "root": "red",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0005,
        "multiple": 31.9,
        "state": "THIN",
        "reason": "red: 4 launches < 5 required"
      },
      {
        "root": "one",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0043,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "one: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "aero: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 1,
        "state": "BELOW",
        "reason": "positions: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0201,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "nft: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "anticipate",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.9,
        "state": "THIN",
        "reason": "anticipate: 3 launches < 5 required"
      },
      {
        "root": "claudeligula",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.9,
        "state": "THIN",
        "reason": "claudeligula: 3 launches < 5 required"
      },
      {
        "root": "eggs",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.9,
        "state": "THIN",
        "reason": "eggs: 3 launches < 5 required"
      },
      {
        "root": "fullrange",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 29.9,
        "state": "THIN",
        "reason": "fullrange: 3 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 29.9,
        "state": "THIN",
        "reason": "ghood: 3 launches < 5 required"
      },
      {
        "root": "dog",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0058,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "dog: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "long",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0059,
        "multiple": 2,
        "state": "BELOW",
        "reason": "long: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0069,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "staked: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "weth: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "fuckery",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.9,
        "state": "THIN",
        "reason": "fuckery: 2 launches < 5 required"
      },
      {
        "root": "mindshare",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.9,
        "state": "THIN",
        "reason": "mindshare: 2 launches < 5 required"
      },
      {
        "root": "mshr",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.9,
        "state": "THIN",
        "reason": "mshr: 2 launches < 5 required"
      },
      {
        "root": "ngt",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.9,
        "state": "THIN",
        "reason": "ngt: 2 launches < 5 required"
      },
      {
        "root": "nietzschean",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.9,
        "state": "THIN",
        "reason": "nietzschean: 2 launches < 5 required"
      },
      {
        "root": "nogada",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.9,
        "state": "THIN",
        "reason": "nogada: 2 launches < 5 required"
      },
      {
        "root": "shaolin",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.9,
        "state": "THIN",
        "reason": "shaolin: 2 launches < 5 required"
      },
      {
        "root": "shit",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.9,
        "state": "THIN",
        "reason": "shit: 2 launches < 5 required"
      },
      {
        "root": "twostrangers",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.9,
        "state": "THIN",
        "reason": "twostrangers: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xae58d1795c684d5f019b8779beb5fa3eb78abaf0",
        "name": "Serpentar Hood",
        "symbol": "SERPENTAR",
        "deployer": "0x47d478d6c188068f91f85e20528781c995258a00",
        "block": 136772052,
        "ts": "2026-12-13T02:35:34.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x6a1b5523a31598908a32832e3c75ac8f4e4b5544",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x8b6185efffaac1aa48d25c380bfcfcb245db63e8",
        "block": 136771977,
        "ts": "2026-12-13T02:35:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa8dd55def41809e49992973872da9308823a5eaa",
        "name": "Boner Coin",
        "symbol": "BONER",
        "deployer": "0xc83b19c19d7e50771892b85bc265d88a4e8d2b41",
        "block": 136771910,
        "ts": "2026-12-13T02:35:16.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x5bb4128aa616e5d1f19140cb9f0acc1ad5d8f145",
        "name": "Glazzy Dog",
        "symbol": "GDOG",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 136771846,
        "ts": "2026-12-13T02:35:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x135bc8d3e55dfc103630890cfdcdf4f17acb3173",
        "name": "Fatcoin",
        "symbol": "Fatcoin",
        "deployer": "0x1ceaac2a50fdb08f98544613bb3025e36b33f8f2",
        "block": 136771809,
        "ts": "2026-12-13T02:35:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf0dab59e87c8a02a4b8ebff363ad0a37d9170087",
        "name": "pump2",
        "symbol": "PUMP2",
        "deployer": "0x34800796b9af08ff48370c1023601d0597f3b431",
        "block": 136771709,
        "ts": "2026-12-13T02:34:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf7725b64e335a7c9942b4dfa9cce61743c228b6e",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x0f9ec48e99f6ea8ef221955a7b65a8e2a0c840a9",
        "block": 136771658,
        "ts": "2026-12-13T02:34:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe146fdf2cd8e134f89be92ae2d2c0eee699570cd",
        "name": "Fatcoin",
        "symbol": "Fatcoin",
        "deployer": "0x770ed10373ea5a87e154c50b9cf7ae33e3a21f79",
        "block": 136771243,
        "ts": "2026-12-13T02:33:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfb72e630ae921aa1feafe0c5dbc3217ffaafbba8",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xe84b201b275016af963648ab928ff1c9de7c5efe",
        "block": 136771142,
        "ts": "2026-12-13T02:33:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb7c49ee2c93673b855ca7146b9cbdcc67cdf1156",
        "name": "TwoStrangers",
        "symbol": "TWO",
        "deployer": "0xe84b201b275016af963648ab928ff1c9de7c5efe",
        "block": 136771029,
        "ts": "2026-12-13T02:33:30.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x2b2957b4d08bb9de8980bffa62ef9cbeb948bd05",
        "name": "Serpentar Hood",
        "symbol": "SERPENTAR",
        "deployer": "0x47d478d6c188068f91f85e20528781c995258a00",
        "block": 136770763,
        "ts": "2026-12-13T02:32:59.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8c6c3e9c3d9090b25a721e670974e20b6a577777",
        "name": "pengi.xyz",
        "symbol": "Pengi",
        "deployer": "0x0cf40c2c101a9996f6cb6553c28bfb2988938fe0",
        "block": 136770605,
        "ts": "2026-12-13T02:32:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x018486df60c41a7c616f7092a8fb561d33ad73bd",
        "name": "Serpentar Hood",
        "symbol": "SERPENTAR",
        "deployer": "0x47d478d6c188068f91f85e20528781c995258a00",
        "block": 136770118,
        "ts": "2026-12-13T02:31:40.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x026df18fbd2a7639089d0a16293383ec687a5ca1",
        "name": "Longbow Core USDG",
        "symbol": "lbcoreUSDG",
        "deployer": "0xf0031c5f57502724ef205bfe216468bec78e68e2",
        "block": 136770001,
        "ts": "2026-12-13T02:31:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x23bf86647dea0ad6debd72270e70d5de9d016a01",
        "name": "Serpentar Hood",
        "symbol": "SERPENTAR",
        "deployer": "0x47d478d6c188068f91f85e20528781c995258a00",
        "block": 136769579,
        "ts": "2026-12-13T02:30:38.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xf51fb54de60f6e16252e852a5ed0e60b8307606a",
        "name": "NVDA 3x Long",
        "symbol": "NVDAx3L",
        "deployer": "0x90f700bd2518564392a2b7e01c15e66fbd48dd69",
        "block": 136769401,
        "ts": "2026-12-13T02:30:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x764b4f601a78e3f1b718b2bc8e1506eb6cfdc4db",
        "name": "Masks",
        "symbol": "MASKS",
        "deployer": "0xc66e7ed66a0bfca2301166014a3332312bbbc189",
        "block": 136769391,
        "ts": "2026-12-13T02:30:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe767d3c7671fa609dfe3b9ae807acfdf9b6d19db",
        "name": "Vantum",
        "symbol": "VNTM",
        "deployer": "0xc455d59ac46250639c582c5a086b10cdbff496da",
        "block": 136769330,
        "ts": "2026-12-13T02:30:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x75d4d928c5fe844a290053df72795449d4c217c0",
        "name": "Serpentar Hood",
        "symbol": "SERPENTAR",
        "deployer": "0x47d478d6c188068f91f85e20528781c995258a00",
        "block": 136769192,
        "ts": "2026-12-13T02:29:54.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x803b4ff6234224b14b89d97b859863d0c528b5a7",
        "name": "DIVIDEND_TRACKER",
        "symbol": "DIVIDEND_TRACKER",
        "deployer": "0x69374f8233a4069d48f8994d84052ecae6277ef5",
        "block": 136769146,
        "ts": "2026-12-13T02:29:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7739db021d90343feab88212cf3a6cf10c95af69",
        "name": "Calypso",
        "symbol": "CALYPSO",
        "deployer": "0x784136566e62198e5298b4dc651b8e646b9088ba",
        "block": 136769015,
        "ts": "2026-12-13T02:29:31.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x0f626143761cda5a7e388f0a31627c00f69c33c7",
        "name": "Serpentar Hood",
        "symbol": "SERPENTAR",
        "deployer": "0x47d478d6c188068f91f85e20528781c995258a00",
        "block": 136768498,
        "ts": "2026-12-13T02:28:28.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x71da4ba821ef3ada89024367297e1d1271dad67e",
        "name": "Fatcoin",
        "symbol": "Fatcoin",
        "deployer": "0x3c23b07faba2c01de07e44fa265a0e83b0b72e87",
        "block": 136768377,
        "ts": "2026-12-13T02:28:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5fc5360d0400a0fd4f2af552add042d716f1d168",
        "name": "Global Dollar",
        "symbol": "USDG",
        "deployer": "0x7ddb0773e979cd36ef0dc8b6e594a6ebc876e654",
        "block": 136768329,
        "ts": "2026-12-13T02:28:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3b8d63b7206e709528d51f3bd93e229e9a631e18",
        "name": "Opencoin",
        "symbol": "OPENCOIN",
        "deployer": "0x770ed10373ea5a87e154c50b9cf7ae33e3a21f79",
        "block": 136768284,
        "ts": "2026-12-13T02:28:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x20a24ba15db7154c04ecea66c695a72fa17db0fa",
        "name": "Serpentar Hood",
        "symbol": "SERPENTAR",
        "deployer": "0x47d478d6c188068f91f85e20528781c995258a00",
        "block": 136768119,
        "ts": "2026-12-13T02:27:43.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x604e799babf2db41025410fe15a6a6da8d911e18",
        "name": "Fatcoin",
        "symbol": "FAT",
        "deployer": "0x0bc28c9edc911c7625346e25d686256e3a2a047a",
        "block": 136768049,
        "ts": "2026-12-13T02:27:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd6ea30b8c5b45f90f7393f05f3a6bf5fdd9c9aea",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xedb79e67abc732a403cf2c0014fc30a72383e979",
        "block": 136767844,
        "ts": "2026-12-13T02:27:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x57bbd2eb8e32a86b8d4e7305e7aeb718408709b0",
        "name": "GROWBLOCKS RALLY Cards SEASON 3",
        "symbol": "GBRALLY3",
        "deployer": "0x62c749fcff5ab757ea3010a919d1ae0b30759650",
        "block": 136767729,
        "ts": "2026-12-13T02:26:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5e88f57a3ecd0f5a0d2f39994f11b15a11dcbfb2",
        "name": "EYESC CAPPY",
        "symbol": "EYESC",
        "deployer": "0xbf5f3244ddbb1a60c3d010c5bd045e83296b9035",
        "block": 136767647,
        "ts": "2026-12-13T02:26:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa01b54974cf885ba294db573e42f08f2d4da8ad3",
        "name": "Tung Tung Tung Sahur",
        "symbol": "TripleT",
        "deployer": "0xedb79e67abc732a403cf2c0014fc30a72383e979",
        "block": 136767584,
        "ts": "2026-12-13T02:26:35.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x65cce9c3022cbddaf21d814563c34340d3841e18",
        "name": "Fatcoin",
        "symbol": "FATCOIN",
        "deployer": "0x770ed10373ea5a87e154c50b9cf7ae33e3a21f79",
        "block": 136767579,
        "ts": "2026-12-13T02:26:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6470b3310d895da4c31341ac943b69f681b90087",
        "name": "Noam Chomsky",
        "symbol": "CHOMSKY",
        "deployer": "0x3819f4757d8293e08bcc8d9cf2bf8320758c85d8",
        "block": 136767515,
        "ts": "2026-12-13T02:26:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xabaafa1d08e43dbd07a1b5921dab72f87994ed42",
        "name": "Serpentar Hood",
        "symbol": "SERPENTAR",
        "deployer": "0x47d478d6c188068f91f85e20528781c995258a00",
        "block": 136767238,
        "ts": "2026-12-13T02:25:55.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x7a6f949416cfb3e1a4391d42ba3d0bf6dacd8cc6",
        "name": "Serpentar Hood",
        "symbol": "SERPENTAR",
        "deployer": "0x47d478d6c188068f91f85e20528781c995258a00",
        "block": 136766809,
        "ts": "2026-12-13T02:25:05.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xda04b340dd4d751d6bd66e7d2edd20f566492e85",
        "name": "FullRange-BTC-USDG-10000-0",
        "symbol": "FullRange-BTC-USDG-10000-0",
        "deployer": "0xae5f7352f9d76951d96e1fefb8c1bac45ea58e18",
        "block": 136766751,
        "ts": "2026-12-13T02:24:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf50450b7b0bb345281ee4fd81b06e98a73068219",
        "name": "Hood Devils",
        "symbol": "HD",
        "deployer": "0x2cf7c4e016d86ceb949a23b9e2a17825ba140284",
        "block": 136766708,
        "ts": "2026-12-13T02:24:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc3a31210e13629f62b405b611a26aee50bd87f8f",
        "name": "Anticipate",
        "symbol": "Anticipate",
        "deployer": "0xe1b53e92da77f27e2a3ecaf5a80179d3c1dd6bc5",
        "block": 136766613,
        "ts": "2026-12-13T02:24:42.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x3ad9f1ada1ea4c094845a163fa88e3db975a3a63",
        "name": "Serpentar Hood",
        "symbol": "SERPENTAR",
        "deployer": "0x47d478d6c188068f91f85e20528781c995258a00",
        "block": 136766488,
        "ts": "2026-12-13T02:24:28.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xe3a10d0a678962ac5d6b65bf0cdb42e9fdaebf55",
        "name": "The Ramen Coin",
        "symbol": "RAMEN",
        "deployer": "0x2cd0dba337e76bc0de1a76eea6b7b81b4958ac2c",
        "block": 136766481,
        "ts": "2026-12-13T02:24:27.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
