/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-25T23:34:04.000Z",
    "opened_at": "2026-12-25T22:34:04.000Z",
    "window_hours": 1,
    "head_block": 146692957,
    "start_block": 146665489,
    "blocks_scanned": 27468,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 217,
    "unnamed_contracts": 1,
    "via_factory": 204,
    "no_receipt": 0,
    "candidates": 218,
    "mint_events": 5234,
    "deployers": 152,
    "roots": 298,
    "cleared_multiple": 209,
    "failed_gates": 208,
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
      "tapp"
    ],
    "top": {
      "root": "tapp",
      "launches": 13,
      "deployers": 13,
      "baseline_share": 0.0004,
      "multiple": 149.8,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "tapp",
        "launches": 13,
        "deployers": 13,
        "baseline_share": 0.0004,
        "multiple": 149.8,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "uniswap",
        "launches": 15,
        "deployers": 12,
        "baseline_share": 0.0509,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "uniswap: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 13,
        "deployers": 10,
        "baseline_share": 0.0424,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "uni: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "game",
        "launches": 7,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 64.5,
        "state": "THIN",
        "reason": "game: 1 deployers < 6 required"
      },
      {
        "root": "bond",
        "launches": 7,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 40.3,
        "state": "THIN",
        "reason": "bond: 1 deployers < 6 required"
      },
      {
        "root": "usdg",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0203,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "usdg: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "credit",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0046,
        "multiple": 5,
        "state": "BELOW",
        "reason": "credit: 5.0x over baseline < 6.0x required"
      },
      {
        "root": "counterparty",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 4.2,
        "state": "BELOW",
        "reason": "counterparty: 4.2x over baseline < 6.0x required"
      },
      {
        "root": "predictor",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 4.2,
        "state": "BELOW",
        "reason": "predictor: 4.2x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0513,
        "multiple": 0.4,
        "state": "BELOW",
        "reason": "robinhood: 0.4x over baseline < 6.0x required"
      },
      {
        "root": "parichka",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 46.1,
        "state": "THIN",
        "reason": "parichka: 4 launches < 5 required"
      },
      {
        "root": "compute",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0023,
        "multiple": 8,
        "state": "THIN",
        "reason": "compute: 4 launches < 5 required"
      },
      {
        "root": "ctr",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "ctr: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "prd",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "prd: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 3.3,
        "state": "BELOW",
        "reason": "aero: 3.3x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "positions: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0201,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "nft: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "moulin",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 34.6,
        "state": "THIN",
        "reason": "moulin: 3 launches < 5 required"
      },
      {
        "root": "twitchai",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 34.6,
        "state": "THIN",
        "reason": "twitchai: 3 launches < 5 required"
      },
      {
        "root": "town",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 27.6,
        "state": "THIN",
        "reason": "town: 3 launches < 5 required"
      },
      {
        "root": "street",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0009,
        "multiple": 15.4,
        "state": "THIN",
        "reason": "street: 3 launches < 5 required"
      },
      {
        "root": "pos",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0044,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "pos: 3.1x over baseline < 6.0x required"
      },
      {
        "root": "layerbank",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0053,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "layerbank: 2.6x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0069,
        "multiple": 2,
        "state": "BELOW",
        "reason": "staked: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "weth: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.013,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "cat: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "cb",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 23,
        "state": "THIN",
        "reason": "cb: 2 launches < 5 required"
      },
      {
        "root": "check",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23,
        "state": "THIN",
        "reason": "check: 2 launches < 5 required"
      },
      {
        "root": "checkincat",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23,
        "state": "THIN",
        "reason": "checkincat: 2 launches < 5 required"
      },
      {
        "root": "chonk",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23,
        "state": "THIN",
        "reason": "chonk: 2 launches < 5 required"
      },
      {
        "root": "dbc",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 23,
        "state": "THIN",
        "reason": "dbc: 2 launches < 5 required"
      },
      {
        "root": "miau",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23,
        "state": "THIN",
        "reason": "miau: 2 launches < 5 required"
      },
      {
        "root": "miaunova",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23,
        "state": "THIN",
        "reason": "miaunova: 2 launches < 5 required"
      },
      {
        "root": "motherboard",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23,
        "state": "THIN",
        "reason": "motherboard: 2 launches < 5 required"
      },
      {
        "root": "mouliin",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23,
        "state": "THIN",
        "reason": "mouliin: 2 launches < 5 required"
      },
      {
        "root": "north",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23,
        "state": "THIN",
        "reason": "north: 2 launches < 5 required"
      },
      {
        "root": "nova",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23,
        "state": "THIN",
        "reason": "nova: 2 launches < 5 required"
      },
      {
        "root": "ntown",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23,
        "state": "THIN",
        "reason": "ntown: 2 launches < 5 required"
      },
      {
        "root": "os",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23,
        "state": "THIN",
        "reason": "os: 2 launches < 5 required"
      },
      {
        "root": "shitmas",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23,
        "state": "THIN",
        "reason": "shitmas: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xf214130719f7cc416eaa6b561498e197a0925cfc",
        "name": "ORBI A100 Compute Credit",
        "symbol": "ORBI",
        "deployer": "0x057c0caad52fff035a890cf93003ba82c9f395ee",
        "block": 146692793,
        "ts": "2026-12-25T23:33:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe4320041f338217f4533da25919c5f7fcd177777",
        "name": "Trench Mate",
        "symbol": "TRENCHMATE",
        "deployer": "0x7724b3b8945b40ed09fc6518fe4d660ef6fada21",
        "block": 146692534,
        "ts": "2026-12-25T23:33:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5412422b8fba735cc080aaa316a2956b073ac93a",
        "name": "TwitchAI",
        "symbol": "TWITCHAI",
        "deployer": "0xf9f3deae47c0e16e8aa7d61663b8160584df4bde",
        "block": 146692503,
        "ts": "2026-12-25T23:33:02.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x3de81a2b6cafdfa3c124999b0de54beb98e26cc5",
        "name": "iwards",
        "symbol": "iwards",
        "deployer": "0x480e39759a30316d4de45d94b60e00121f90963c",
        "block": 146692365,
        "ts": "2026-12-25T23:32:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9b96d19d519694a991b9ffb34e5a200bd8fb8fbb",
        "name": "WSM",
        "symbol": "WSM",
        "deployer": "0x37d214e2958b9ed16a54c44a28c950173acaeaf7",
        "block": 146692318,
        "ts": "2026-12-25T23:32:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x881a93e0836ee71e396292fa14ca477b36af6cba",
        "name": "Predictor-9f0f6dbc",
        "symbol": "PRD-9f0f6dbc",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 146692281,
        "ts": "2026-12-25T23:32:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x50fb0df6762c14b56c150132e224dfe5e5f99b93",
        "name": "Counterparty-9f0f6dbc",
        "symbol": "CTR-9f0f6dbc",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 146692281,
        "ts": "2026-12-25T23:32:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2d3ca20b34a17d556416300e8845722878a87642",
        "name": "test",
        "symbol": "test",
        "deployer": "0x6637d79ae7ce598294fd5050f3424e2e24e1b4a7",
        "block": 146692263,
        "ts": "2026-12-25T23:32:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x18831b32815eb728b353fde2883eb14ba8dc761e",
        "name": "Twin Town Villas",
        "symbol": "TTVILLA",
        "deployer": "0xccd850809299b1637def79a6d058819a0682618a",
        "block": 146692252,
        "ts": "2026-12-25T23:32:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0cf333f0c8aeb8de92cc305f29d126ac95862d69",
        "name": "DARN",
        "symbol": "DARN",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 146692116,
        "ts": "2026-12-25T23:32:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe56ed597f0b6ee915d60b11dcfa7711783806cab",
        "name": "Predictor-664cb8ba",
        "symbol": "PRD-664cb8ba",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 146691866,
        "ts": "2026-12-25T23:31:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf37af197a3eee992aebc342496dfb0f6491c6a41",
        "name": "Counterparty-664cb8ba",
        "symbol": "CTR-664cb8ba",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 146691866,
        "ts": "2026-12-25T23:31:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x74f6730babb9d2e43f091f0ee3c1d5a071bd7dff",
        "name": "Deblock Steakhouse USDG Premium",
        "symbol": "db-pr-stk-usdg",
        "deployer": "0x98a77f3003f543d041b4c20b7cf69c191ca5e0c3",
        "block": 146691856,
        "ts": "2026-12-25T23:31:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4ab0093f6a27b61350c5086aab30e769f68f7352",
        "name": "Predictor-73d68142",
        "symbol": "PRD-73d68142",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 146691807,
        "ts": "2026-12-25T23:31:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xef4cecee765da6815310c4f23814e50ad31391cf",
        "name": "Counterparty-73d68142",
        "symbol": "CTR-73d68142",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 146691807,
        "ts": "2026-12-25T23:31:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9f10a757eee6062fed6a37e9a4c66092fee6c0d9",
        "name": "MAX//V4x",
        "symbol": "MAX",
        "deployer": "0xada5bb90d0de0bd1b6f3938708f49295a8d1f7cb",
        "block": 146691209,
        "ts": "2026-12-25T23:30:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x555ec089ba3a4e2e0999a245cbb465b54a232027",
        "name": "TEST BOT",
        "symbol": "TEST",
        "deployer": "0x9a631e7f0f3ffeb1263d0a07e1fa8a4fb29db687",
        "block": 146690910,
        "ts": "2026-12-25T23:29:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc10f75194c40fde91c5531dfb7d31d11db3c7777",
        "name": "TwitchAI",
        "symbol": "TWITCHAI",
        "deployer": "0xf23c3a3d96d504c4c889ce37bd2b0e35edd38c52",
        "block": 146690675,
        "ts": "2026-12-25T23:28:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9025139cf057cb395c80b7da74204a402895a164",
        "name": "Panther Elixir",
        "symbol": "PELIXIR",
        "deployer": "0x9cf3c3685cb1b832895a0337e6a61f19f34a57e5",
        "block": 146690674,
        "ts": "2026-12-25T23:28:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1fe58be1d62b9c468d6b73445e4c30f9c2557777",
        "name": "TwitchAI",
        "symbol": "TwitchAI",
        "deployer": "0xd93b0085514e2ddfc5e7e31c21e433326402eead",
        "block": 146690517,
        "ts": "2026-12-25T23:28:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf30584bfca918415b950b180956e2f17f8fd098a",
        "name": "tapp",
        "symbol": "TAPP",
        "deployer": "0xf8c44bd6547f5d7589c611a6894580543025d95e",
        "block": 146690451,
        "ts": "2026-12-25T23:28:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xae8a8791e6ec493cfdcba0ca6e2be2eb16f27777",
        "name": "Jesus Christ Is KING",
        "symbol": "KING",
        "deployer": "0x5be0d1cb177400455c766055cc634261d5e109df",
        "block": 146690215,
        "ts": "2026-12-25T23:27:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x79c76ced1a190a8fd6f52a99d3428d0a5b9c7777",
        "name": "ALLINU",
        "symbol": "ALLINU",
        "deployer": "0xd5439b776bcb5746001d44eac9cba8b988f2ad6b",
        "block": 146690169,
        "ts": "2026-12-25T23:27:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xed08739557fdbda0e43d34b6769690f568df7777",
        "name": "Infinity",
        "symbol": "INFINITY",
        "deployer": "0xa2cff289bf88fc2e4e0af0a9e95c4460876dae0e",
        "block": 146690031,
        "ts": "2026-12-25T23:27:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x63c6f954736a84fde9a1da00f142df6db1cf6b9d",
        "name": "ComboTrade copy 4",
        "symbol": "COMBO",
        "deployer": "0x3ef8bfb34673214c51901108818c351f9fa1fe21",
        "block": 146689502,
        "ts": "2026-12-25T23:25:47.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x3d326f1017685db43aae4c92e148c878d6dcaf2e",
        "name": "VOID LEGENDS (by ETHERBORN)",
        "symbol": "VOID LEGENDS (by ETH",
        "deployer": "0x5443d84b8ab23b0c3a911507bcfbf1e8a9947e8a",
        "block": 146689104,
        "ts": "2026-12-25T23:24:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfda2d6055ae13ccf26662ed56b6bbaa8a01f29c6",
        "name": "More Easter Of The United States",
        "symbol": "MEOTUS",
        "deployer": "0x2c7645f4f2e6ca34b126080e976a8c634387b631",
        "block": 146689062,
        "ts": "2026-12-25T23:24:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2e4eb5db27598bfee973918eae3ef3657c9e5ca8",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x047d0c396942107f886174b41eccbf2605036df2",
        "block": 146688695,
        "ts": "2026-12-25T23:23:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xee3bd5b40b3107dbc583ed6e4be3b06422607878",
        "name": "Real World Assets",
        "symbol": "RWA",
        "deployer": "0x047d0c396942107f886174b41eccbf2605036df2",
        "block": 146688396,
        "ts": "2026-12-25T23:23:15.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xfdce85a3bfb6dad7ca5010f8ac6764c1501c7777",
        "name": "t3os",
        "symbol": "t3os",
        "deployer": "0x38a60de2dd8937c3a016878e56ba3a74a885f99f",
        "block": 146688396,
        "ts": "2026-12-25T23:23:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa3b299eaa4623fdbd46ac94a6861db8cfcc8f036",
        "name": "RARITY   LAB",
        "symbol": "Rarity",
        "deployer": "0x160c2deba0e58cfbf42d1d56cfa61f263c6de28a",
        "block": 146688345,
        "ts": "2026-12-25T23:23:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x79ae071c8288c3b4fbc1ba0e9fdd5dd1cd3a39a0",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x98b69d0b81fb1966ebe0af76789425706e5afe7b",
        "block": 146688068,
        "ts": "2026-12-25T23:22:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x63db6758e6f126815825d810d9f4b0021a3a7777",
        "name": "Miau Nova",
        "symbol": "MIAUNOVA",
        "deployer": "0x0f99a51fc9f7f2687e11b71be5e1a59a84d338f4",
        "block": 146687949,
        "ts": "2026-12-25T23:22:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe98505fb4076f3dc38e40ae3ed8b28cf8f387777",
        "name": "Miau Nova",
        "symbol": "MIAUNOVA",
        "deployer": "0x7af917d45a4900bb0e56eb162f519a19a3b81918",
        "block": 146687877,
        "ts": "2026-12-25T23:22:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5625e1f160f9f401982018a60ecef42bdc9a89e9",
        "name": "tapp",
        "symbol": "TAPP",
        "deployer": "0x7826c22ce8ae7c4a44ebd52b114e29ad07545602",
        "block": 146687376,
        "ts": "2026-12-25T23:21:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf8e0ab443098c0738489b5baffbd32a1341f2289",
        "name": "Borro USDG",
        "symbol": "bUSDG",
        "deployer": "0x3a17bfff7c6fb05f8c49d3d7181849e531026896",
        "block": 146686891,
        "ts": "2026-12-25T23:20:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3f7d630612b6d1c8d16912e865531ef8044d11e3",
        "name": "tapp",
        "symbol": "TAPP",
        "deployer": "0x1b8727990760b01c6a80c8ae5a47f0515f72fd3b",
        "block": 146686827,
        "ts": "2026-12-25T23:19:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x38768d8174fb1d4f07091c69bfab5f0da4169bd2",
        "name": "Chonk",
        "symbol": "CHONK",
        "deployer": "0x76abf58cbde367b644f3870854d5752d7abbfba5",
        "block": 146686626,
        "ts": "2026-12-25T23:19:28.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x50b45cf11975ab6c933319118e7fc02aaaa141f6",
        "name": "tapp",
        "symbol": "TAPP",
        "deployer": "0x854402eb6157e96f83d9cb857ecf8f7dac33f736",
        "block": 146686078,
        "ts": "2026-12-25T23:18:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x448010cb79dba7aa9a2238ef7bb2cb72f46d7777",
        "name": "meme + dog",
        "symbol": "mog",
        "deployer": "0x2e800641a2c22e273d7ed6aa54df5803908ddc12",
        "block": 146686008,
        "ts": "2026-12-25T23:18:02.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
