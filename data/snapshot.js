/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-19T23:10:15.000Z",
    "opened_at": "2026-12-19T22:10:15.000Z",
    "window_hours": 1,
    "head_block": 142226071,
    "start_block": 142197521,
    "blocks_scanned": 28550,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 245,
    "unnamed_contracts": 3,
    "via_factory": 216,
    "no_receipt": 0,
    "candidates": 248,
    "mint_events": 8290,
    "deployers": 169,
    "roots": 383,
    "cleared_multiple": 271,
    "failed_gates": 270,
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
      "declaude"
    ],
    "top": {
      "root": "declaude",
      "launches": 12,
      "deployers": 12,
      "baseline_share": 0.0004,
      "multiple": 122.4,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "declaude",
        "launches": 12,
        "deployers": 12,
        "baseline_share": 0.0004,
        "multiple": 122.4,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "usdg",
        "launches": 10,
        "deployers": 9,
        "baseline_share": 0.0203,
        "multiple": 2,
        "state": "BELOW",
        "reason": "usdg: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0509,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "uniswap: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 9,
        "deployers": 7,
        "baseline_share": 0.0513,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "robinhood: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0424,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "uni: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "ghood",
        "launches": 6,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 61.2,
        "state": "THIN",
        "reason": "ghood: 4 deployers < 6 required"
      },
      {
        "root": "staked",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0069,
        "multiple": 3,
        "state": "BELOW",
        "reason": "staked: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0073,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "weth: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "banthropic",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 40.8,
        "state": "THIN",
        "reason": "banthropic: 4 launches < 5 required"
      },
      {
        "root": "chop",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0041,
        "multiple": 4,
        "state": "BELOW",
        "reason": "chop: 4.0x over baseline < 6.0x required"
      },
      {
        "root": "prd",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 3.4,
        "state": "BELOW",
        "reason": "prd: 3.4x over baseline < 6.0x required"
      },
      {
        "root": "ctr",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 3.3,
        "state": "BELOW",
        "reason": "ctr: 3.3x over baseline < 6.0x required"
      },
      {
        "root": "counterparty",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 3,
        "state": "BELOW",
        "reason": "counterparty: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "predictor",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 3,
        "state": "BELOW",
        "reason": "predictor: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0056,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "aero: 2.9x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0072,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "cow: 2.3x over baseline < 6.0x required"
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
        "root": "ostr",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 30.6,
        "state": "THIN",
        "reason": "ostr: 3 launches < 5 required"
      },
      {
        "root": "gang",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 24.5,
        "state": "THIN",
        "reason": "gang: 3 launches < 5 required"
      },
      {
        "root": "super",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0032,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "super: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "layerbank",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0053,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "layerbank: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0058,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "dog: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "amm",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0062,
        "multiple": 2,
        "state": "BELOW",
        "reason": "amm: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "elon",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0065,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "elon: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0083,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "volatile: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "ab",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.4,
        "state": "THIN",
        "reason": "ab: 2 launches < 5 required"
      },
      {
        "root": "anime",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.4,
        "state": "THIN",
        "reason": "anime: 2 launches < 5 required"
      },
      {
        "root": "antg",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.4,
        "state": "THIN",
        "reason": "antg: 2 launches < 5 required"
      },
      {
        "root": "antgentic",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.4,
        "state": "THIN",
        "reason": "antgentic: 2 launches < 5 required"
      },
      {
        "root": "beok",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.4,
        "state": "THIN",
        "reason": "beok: 2 launches < 5 required"
      },
      {
        "root": "brok",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.4,
        "state": "THIN",
        "reason": "brok: 2 launches < 5 required"
      },
      {
        "root": "cfrog",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.4,
        "state": "THIN",
        "reason": "cfrog: 2 launches < 5 required"
      },
      {
        "root": "charlie",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.4,
        "state": "THIN",
        "reason": "charlie: 2 launches < 5 required"
      },
      {
        "root": "engine",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.4,
        "state": "THIN",
        "reason": "engine: 2 launches < 5 required"
      },
      {
        "root": "fullrange",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.4,
        "state": "THIN",
        "reason": "fullrange: 2 launches < 5 required"
      },
      {
        "root": "gopump",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.4,
        "state": "THIN",
        "reason": "gopump: 2 launches < 5 required"
      },
      {
        "root": "gopumpme",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.4,
        "state": "THIN",
        "reason": "gopumpme: 2 launches < 5 required"
      },
      {
        "root": "growblocks",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.4,
        "state": "THIN",
        "reason": "growblocks: 2 launches < 5 required"
      },
      {
        "root": "he",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.4,
        "state": "THIN",
        "reason": "he: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x8bf5fa59a05a4e313350463fec76a1f74fe063fd",
        "name": "HashBlokz",
        "symbol": "HASH",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 142225994,
        "ts": "2026-12-19T23:10:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5adb130108acbc12432ba4ec6f622215b9ab3b7c",
        "name": "Goat Cultist (Robinhood)",
        "symbol": "GCRH",
        "deployer": "0x6c1fe3b2ad71c1a454aae18504f1e7ed6016cd49",
        "block": 142225983,
        "ts": "2026-12-19T23:10:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc6aaf37e3ae98392f88437af3f2f15f574457bf5",
        "name": "Declaude",
        "symbol": "Declaude",
        "deployer": "0xf3737e06d73d381e29cc0e8264a5dccc5b0f45a7",
        "block": 142225880,
        "ts": "2026-12-19T23:09:48.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x5e9d2f059a65cbf25e8913a7a83b17cd047ca9bb",
        "name": "NUDDIES FAN",
        "symbol": "NDF",
        "deployer": "0x4198ffa761d0430eb40562813d997fc1f77c7c14",
        "block": 142225820,
        "ts": "2026-12-19T23:09:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0b805bfd100da4fd81a5e046e5c9010bd7a2fa82",
        "name": "GROWBLOCKS RALLY Cards SEASON 2",
        "symbol": "GBRALLY2",
        "deployer": "0x62c749fcff5ab757ea3010a919d1ae0b30759650",
        "block": 142225607,
        "ts": "2026-12-19T23:09:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2d51ad9319eb1e13dd9a0394a845a2663f8163a9",
        "name": "SILO",
        "symbol": "SILO",
        "deployer": "0xd6dbb8a7dc683e569e376b4c6da37d3ce443ac27",
        "block": 142225569,
        "ts": "2026-12-19T23:09:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x40697a177b234a6aa32c3d4b647ba3d567207777",
        "name": "The Killer Raccoon",
        "symbol": "MEEKO",
        "deployer": "0x7485fbfd99993dab4c9964f53791e40d14253c97",
        "block": 142225444,
        "ts": "2026-12-19T23:08:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x65d9dc84a27ca173e741a21e4874dca6d75407f1",
        "name": "Declaude",
        "symbol": "Declaude",
        "deployer": "0x6c69268e124f46a1aa3e655993244d00aed1e334",
        "block": 142225346,
        "ts": "2026-12-19T23:08:34.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x3a49a0c3164a08908bf2263ceb6745d8a7b17777",
        "name": "LAGUZ",
        "symbol": "LGZ",
        "deployer": "0xa7ba884561771e707f7f29bd5388b77f1e470daf",
        "block": 142225255,
        "ts": "2026-12-19T23:08:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe33322da1380e61e5ae5dfb21e7f62924c73004c",
        "name": "Orbio Credit",
        "symbol": "CREDIT",
        "deployer": "0xfe4e11aca92f73b421daab1e473308c104d4c45a",
        "block": 142224990,
        "ts": "2026-12-19T23:07:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8d052900b1bcf858e920d60ee961f3bd1dd21e18",
        "name": "Thorlon",
        "symbol": "THORLON",
        "deployer": "0xe1e4c524dafeb5d5f4a7ca6746f261d8687bcc7e",
        "block": 142224792,
        "ts": "2026-12-19T23:07:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x508244bf6dd106d2facf875243de58676e857777",
        "name": "Instarball",
        "symbol": "INSTARBALL",
        "deployer": "0x1b4ebe73585b94578dc055c6ac7e89333fdadcf7",
        "block": 142224696,
        "ts": "2026-12-19T23:07:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc5795df149f1adfa6644950ef1396118b93a1e18",
        "name": "HEROLON",
        "symbol": "HEROLON",
        "deployer": "0xf7093908040391c187f7644c4e42f7fe6f76cc88",
        "block": 142224550,
        "ts": "2026-12-19T23:06:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x50a61c893e6294dbd2c5e99bda76db73120d4556",
        "name": "OSTR",
        "symbol": "OSTR",
        "deployer": "0xd69971ed9c7cb388cd8232a07d257b8a4dbf3b94",
        "block": 142224279,
        "ts": "2026-12-19T23:06:17.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x3db744585f892dc77750b2f4376b4fc1dd66d510",
        "name": "Pyramid",
        "symbol": "PYR",
        "deployer": "0x9d915ceb820b5243d4a609f149799b540ecd5c67",
        "block": 142224224,
        "ts": "2026-12-19T23:06:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa4cd90a2e3dd820fd2d45e96290bfa5568a6c69e",
        "name": "Banthropic",
        "symbol": "Banthropic",
        "deployer": "0xc4bbec0efa5edd1f7027f840c3ba203581f5d066",
        "block": 142224018,
        "ts": "2026-12-19T23:05:44.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x972e856b83853b4cfecb685fecab3a3c25077777",
        "name": "American Bitcoin Fund",
        "symbol": "ABF",
        "deployer": "0xfe2cb6b8c284d632390268d8007873ac5865db0b",
        "block": 142223904,
        "ts": "2026-12-19T23:05:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2708aebca02c3b13188543ed669fdd4b3d075f70",
        "name": "MovitOn Token",
        "symbol": "MVON",
        "deployer": "0xe93685f3bba03016f02bd1828badd6195988d950",
        "block": 142223537,
        "ts": "2026-12-19T23:04:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9172983cd263e01ca3bd971f597b8d41b7677777",
        "name": "MUU THE BULL",
        "symbol": "MUU",
        "deployer": "0x498b1bee7a146a4d10514f2d8eb1201b447ad384",
        "block": 142223266,
        "ts": "2026-12-19T23:04:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbe3fb2778530859cf9e55cc5df9201626ff197ad",
        "name": "Retro Hood Shiba",
        "symbol": "RETROSHIBA",
        "deployer": "0x9a96f975ba73af4a21f0600e5cfa3a12850b69c2",
        "block": 142223220,
        "ts": "2026-12-19T23:04:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x62117cbbe120ba5c3ce27df57a0ad92e38525b24",
        "name": "Banthropic",
        "symbol": "Banthropic",
        "deployer": "0x44d98655562c52a5119e07a497b853e7942e7189",
        "block": 142223155,
        "ts": "2026-12-19T23:03:52.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x0744edc32086c85bbfd6549ccf4da3e891c9764d",
        "name": "GrowBlocks Driver License",
        "symbol": "GBDL",
        "deployer": "0xe987496ef36d0acda9834eb8b0f95878155021c3",
        "block": 142222852,
        "ts": "2026-12-19T23:03:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x46a767f1bf80e14e41cbd12fae32103856ab1b6a",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x02f106b3e75e72325f8dc2c4b936ad47b7486250",
        "block": 142222851,
        "ts": "2026-12-19T23:03:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb66c94257bda4b93b2cda043cf251f15133855e4",
        "name": "Predictor-ab44c444",
        "symbol": "PRD-ab44c444",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 142222742,
        "ts": "2026-12-19T23:02:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6a81b663dbb1136514a1d2a223ad9780cb26cb25",
        "name": "Counterparty-ab44c444",
        "symbol": "CTR-ab44c444",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 142222742,
        "ts": "2026-12-19T23:02:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x36ee6334c587711dac54ac42569c5f879e9d9c05",
        "name": "Volatile AMM - WETH/UTTER",
        "symbol": "vAMM-WETH/UTTER",
        "deployer": "0xb06944278beaacf3912cca12ef42477d2a6d5c9f",
        "block": 142222427,
        "ts": "2026-12-19T23:02:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xed3b9e68dacaea73c48c4c5a9818ac8c5f8f47bf",
        "name": "Predictor-700f3c0e",
        "symbol": "PRD-700f3c0e",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 142221986,
        "ts": "2026-12-19T23:01:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6257a05c320b952ea20c95791118f48deac0625d",
        "name": "Counterparty-700f3c0e",
        "symbol": "CTR-700f3c0e",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 142221986,
        "ts": "2026-12-19T23:01:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaeb2232f7c5819211c165a4ae2d9560741e78602",
        "name": "Lard Lad Donuts",
        "symbol": "LLD",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 142221945,
        "ts": "2026-12-19T23:01:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x556f6d981eeb12454691e6ba6e1e2e1d5b9f6ba7",
        "name": "KittyCoin",
        "symbol": "KITTY",
        "deployer": "0xab50e81362c2e1b78172c459c63cf2b65822885f",
        "block": 142221735,
        "ts": "2026-12-19T23:00:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb7b9fb010525354d9141bc50e05cb613628931ae",
        "name": "Warren Currency",
        "symbol": "WARREN",
        "deployer": "0x02f106b3e75e72325f8dc2c4b936ad47b7486250",
        "block": 142221638,
        "ts": "2026-12-19T23:00:45.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x7d3411ce879937c5fac14e6a9418f17a51c0b7c2",
        "name": "Special Charlie",
        "symbol": "Charlie",
        "deployer": "0xcdfaca2ce615a9ee8a9dd97c4c2a02b52cfdc39b",
        "block": 142221557,
        "ts": "2026-12-19T23:00:35.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x02bec3ebb93ed971309f3382079840191f68743a",
        "name": "Quantum",
        "symbol": "QUANTUM",
        "deployer": "0x00b66f82d0129d10cace0ddd7e397b1304dc22da",
        "block": 142221507,
        "ts": "2026-12-19T23:00:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbd5483883869264e525b5a99ba4a97c7db1b7777",
        "name": "Tuzki",
        "symbol": "TUZKI",
        "deployer": "0x7485fbfd99993dab4c9964f53791e40d14253c97",
        "block": 142221361,
        "ts": "2026-12-19T23:00:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x193078f042d7c8898c3ddf481b9e26fae3e9b02e",
        "name": "Flock Lend Borrowable",
        "symbol": "bFLOCK",
        "deployer": "0x097ba31b7acffd75b909fc7bef2e55424d2dacdc",
        "block": 142221142,
        "ts": "2026-12-19T22:59:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaf8cfcc44e13bc66cd236e681f4e421a7273f371",
        "name": "GoPumpMe",
        "symbol": "GoPump",
        "deployer": "0xb90790c96edf74fbb10ebe66a89bc75398d7dcec",
        "block": 142221130,
        "ts": "2026-12-19T22:59:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb6e8f05ae738767d741ce4920a4c71378d777fe4",
        "name": "BABOON",
        "symbol": "BABOON",
        "deployer": "0xd47e4608a65ae7b90cf19656e75e6687ed36a60a",
        "block": 142221007,
        "ts": "2026-12-19T22:59:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x95891489645b653c810866c2fa8a8d9e04da59fb",
        "name": "Cyber Frogs",
        "symbol": "CFROG",
        "deployer": "0x80e23c193b3dd4d4270b8469327e7e96745324b3",
        "block": 142220346,
        "ts": "2026-12-19T22:58:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1f753928cd50a9f150a94a74818de3d8114a1400",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x60d15cbb6482aecc77e14466eea611d46a55d0b3",
        "block": 142220281,
        "ts": "2026-12-19T22:58:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x11e327eab56e3f4fd01c13d9fffb78b37a408908",
        "name": "Brok",
        "symbol": "BEOK",
        "deployer": "0x60d15cbb6482aecc77e14466eea611d46a55d0b3",
        "block": 142220151,
        "ts": "2026-12-19T22:57:48.000Z",
        "ts_exact": true,
        "direct": true
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
