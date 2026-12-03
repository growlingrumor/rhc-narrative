/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-03T18:44:54.000Z",
    "opened_at": "2026-12-03T17:44:54.000Z",
    "window_hours": 1,
    "head_block": 129206001,
    "start_block": 129170073,
    "blocks_scanned": 35928,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 264,
    "unnamed_contracts": 1,
    "via_factory": 254,
    "no_receipt": 0,
    "candidates": 265,
    "mint_events": 15939,
    "deployers": 179,
    "roots": 388,
    "cleared_multiple": 242,
    "failed_gates": 241,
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
      "quantum"
    ],
    "top": {
      "root": "quantum",
      "launches": 16,
      "deployers": 11,
      "baseline_share": 0.0014,
      "multiple": 43.3,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "quantum",
        "launches": 16,
        "deployers": 11,
        "baseline_share": 0.0014,
        "multiple": 43.3,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "robinhood",
        "launches": 18,
        "deployers": 6,
        "baseline_share": 0.0513,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "robinhood: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 16,
        "deployers": 10,
        "baseline_share": 0.0203,
        "multiple": 3,
        "state": "BELOW",
        "reason": "usdg: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "nvda",
        "launches": 8,
        "deployers": 2,
        "baseline_share": 0.0024,
        "multiple": 12.6,
        "state": "THIN",
        "reason": "nvda: 2 deployers < 6 required"
      },
      {
        "root": "qi",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 56.8,
        "state": "THIN",
        "reason": "qi: 2 deployers < 6 required"
      },
      {
        "root": "borrowable",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0027,
        "multiple": 8.4,
        "state": "THIN",
        "reason": "borrowable: 2 deployers < 6 required"
      },
      {
        "root": "lend",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0027,
        "multiple": 8.4,
        "state": "THIN",
        "reason": "lend: 2 deployers < 6 required"
      },
      {
        "root": "flock",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0032,
        "multiple": 7.1,
        "state": "THIN",
        "reason": "flock: 2 deployers < 6 required"
      },
      {
        "root": "vault",
        "launches": 5,
        "deployers": 3,
        "baseline_share": 0.0024,
        "multiple": 7.9,
        "state": "THIN",
        "reason": "vault: 3 deployers < 6 required"
      },
      {
        "root": "staked",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0069,
        "multiple": 2.7,
        "state": "BELOW",
        "reason": "staked: 2.7x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0167,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "positions: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "nft: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0509,
        "multiple": 0.4,
        "state": "BELOW",
        "reason": "uniswap: 0.4x over baseline < 6.0x required"
      },
      {
        "root": "inc",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0057,
        "multiple": 2.7,
        "state": "BELOW",
        "reason": "inc: 2.7x over baseline < 6.0x required"
      },
      {
        "root": "post",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 28.4,
        "state": "THIN",
        "reason": "post: 3 launches < 5 required"
      },
      {
        "root": "sentio",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 28.4,
        "state": "THIN",
        "reason": "sentio: 3 launches < 5 required"
      },
      {
        "root": "synthood",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 28.4,
        "state": "THIN",
        "reason": "synthood: 3 launches < 5 required"
      },
      {
        "root": "vt",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 28.4,
        "state": "THIN",
        "reason": "vt: 3 launches < 5 required"
      },
      {
        "root": "pons",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0013,
        "multiple": 8.7,
        "state": "THIN",
        "reason": "pons: 3 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0025,
        "multiple": 4.5,
        "state": "BELOW",
        "reason": "brownfi: 4.5x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0027,
        "multiple": 4.2,
        "state": "BELOW",
        "reason": "bf: 4.2x over baseline < 6.0x required"
      },
      {
        "root": "digital",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0034,
        "multiple": 3.3,
        "state": "BELOW",
        "reason": "digital: 3.3x over baseline < 6.0x required"
      },
      {
        "root": "trust",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0036,
        "multiple": 3.2,
        "state": "BELOW",
        "reason": "trust: 3.2x over baseline < 6.0x required"
      },
      {
        "root": "chop",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0041,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "chop: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "prd",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "prd: 2.4x over baseline < 6.0x required"
      },
      {
        "root": "ctr",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "ctr: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "counterparty",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "counterparty: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "position",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0054,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "position: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "predictor",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "predictor: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0058,
        "multiple": 2,
        "state": "BELOW",
        "reason": "dog: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "hood",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0108,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "hood: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.013,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "cat: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0424,
        "multiple": 0.3,
        "state": "BELOW",
        "reason": "uni: 0.3x over baseline < 6.0x required"
      },
      {
        "root": "ac",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "ac: 2 launches < 5 required"
      },
      {
        "root": "aurelio",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "aurelio: 2 launches < 5 required"
      },
      {
        "root": "back",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "back: 2 launches < 5 required"
      },
      {
        "root": "broadcom",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "broadcom: 2 launches < 5 required"
      },
      {
        "root": "buck",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "buck: 2 launches < 5 required"
      },
      {
        "root": "cce",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "cce: 2 launches < 5 required"
      },
      {
        "root": "ethereunm",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "ethereunm: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xd9fb9c864326935ac43f44daa210eb1edad32887",
        "name": "Wrapped Palo Alto Networks • Robinhood Token",
        "symbol": "wPANW",
        "deployer": "0x772890c605342bcd69fc712ac242674156195028",
        "block": 129205762,
        "ts": "2026-12-03T18:44:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x75bff9bdf43ee36dfb03c31488d030eb41d6931d",
        "name": "No Fee App",
        "symbol": "NFA",
        "deployer": "0xa1c9fc0ce143118bbbcd86d617cd4bfff4a350e6",
        "block": 129205523,
        "ts": "2026-12-03T18:44:06.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x252e9f1cc235e5fd8f7568d8bb5b18ca23678764",
        "name": "Predictor-ac830c34",
        "symbol": "PRD-ac830c34",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 129205346,
        "ts": "2026-12-03T18:43:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7138a43a3530f783d3f524d6bd1c71fe16a65dab",
        "name": "Counterparty-ac830c34",
        "symbol": "CTR-ac830c34",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 129205346,
        "ts": "2026-12-03T18:43:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe3c7292f7525a6d077e8253b3349c05414b61111",
        "name": "Gear Vault",
        "symbol": "GEAR",
        "deployer": "0x33846e485a216166dd40989904cba6d7e87d3e99",
        "block": 129205223,
        "ts": "2026-12-03T18:43:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0f9b147d54f1b5ca3b6641ec7965cee19b5bfeb3",
        "name": "Pixel Birds",
        "symbol": "A",
        "deployer": "0xfc73a4fa307f3ed61bbfe6a7a3734b346ce9a3d0",
        "block": 129204715,
        "ts": "2026-12-03T18:42:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8c7454d4d64abd04fbf5f5ffe0dbcd5e3abcecf6",
        "name": "SY Pfizer • Robinhood Token",
        "symbol": "SY-PFE",
        "deployer": "0x2e289b139b1bfbc2573412821764324f14ae6401",
        "block": 129204705,
        "ts": "2026-12-03T18:42:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbd411fdf06eb82520d1860fad12cb5af4c6aa41f",
        "name": "SCAMCAT",
        "symbol": "SCAMCAT",
        "deployer": "0xe56205339037a8c7335cacec9b0d4615312806fd",
        "block": 129204665,
        "ts": "2026-12-03T18:42:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5183a3b399dc444dc32a7e519ae5f5067d96c9c2",
        "name": "CallPut",
        "symbol": "CALLPUT",
        "deployer": "0xde4438b8a38b0ad177281fa3543dd2fc6e8d5d70",
        "block": 129204428,
        "ts": "2026-12-03T18:42:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4508c19a96f46c58613e4b609194aad2f7fb9d31",
        "name": "Furtive",
        "symbol": "FURTIVE",
        "deployer": "0x9e98146d44fe866ba9349b6dd03b7957b905af8d",
        "block": 129204353,
        "ts": "2026-12-03T18:42:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf7642659376a8e0e5369176ecb271ff998c0fe8c",
        "name": "ETH",
        "symbol": "Ethereum",
        "deployer": "0x0089fbc26f4792fe78d386c5bcfbc4f6a29ebecb",
        "block": 129204271,
        "ts": "2026-12-03T18:42:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x560a171b6806b2f065bf46398d35b6bc56cb4a60",
        "name": "Quantum hood",
        "symbol": "QHOOD",
        "deployer": "0x4c650d58a93606198cbf9c6697160e8cddcc0aa6",
        "block": 129204183,
        "ts": "2026-12-03T18:41:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x46a15b0b27311cedf172ab29e4f4766fbe7f4364",
        "name": "Pancake V3 Positions NFT-V1",
        "symbol": "PCS-V3-POS",
        "deployer": "0x0089fbc26f4792fe78d386c5bcfbc4f6a29ebecb",
        "block": 129202644,
        "ts": "2026-12-03T18:39:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5fc5360d0400a0fd4f2af552add042d716f1d168",
        "name": "Global Dollar",
        "symbol": "USDG",
        "deployer": "0x7ddb0773e979cd36ef0dc8b6e594a6ebc876e654",
        "block": 129202407,
        "ts": "2026-12-03T18:38:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4d3f37a965b21ab4122e92dd41d2693e742c883b",
        "name": "Ripe DAO Governance Token",
        "symbol": "RIPE",
        "deployer": "0xd00c6f01c8bd5afe556f4226e0e5269667fbe781",
        "block": 129202209,
        "ts": "2026-12-03T18:38:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd04d8f42f5a0d04b77f7806171400839f9701f9a",
        "name": "Chrome Squirrel",
        "symbol": "CHRM",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 129202084,
        "ts": "2026-12-03T18:38:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x803925daceccc32343cdac0c731db07a1a384bfb",
        "name": "MELEGA",
        "symbol": "MARCO",
        "deployer": "0x0c4a2e6c374cc4abd9e2265de93179f9d2b46dd9",
        "block": 129202082,
        "ts": "2026-12-03T18:38:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7afe98d143a78decb8d8f9882259d93c658d7777",
        "name": "Post Quantum Stonks",
        "symbol": "PQS",
        "deployer": "0x35ad2b9e33ba4d448c2d2387135a164dd86c01ab",
        "block": 129202047,
        "ts": "2026-12-03T18:38:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5650d795ef9c80a1d29d5a24ef472cdc7e5c0087",
        "name": "Migratecoin",
        "symbol": "MIGRATE",
        "deployer": "0x000ece0e598f89c0c567f652e2ab48d6edac7bf6",
        "block": 129202046,
        "ts": "2026-12-03T18:38:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x522bf4b5c9280bb6bb719f2ce7f514dd63c8c0c5",
        "name": "Topaz CL Position",
        "symbol": "TOPAZ-CL-POS",
        "deployer": "0x69218c6f102e3bb7b2733eb597ba29b55621045d",
        "block": 129201968,
        "ts": "2026-12-03T18:38:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1d11f0496982706c5e14a514d4e79f2e6bde4516",
        "name": "Trump Media & Technology Group • Robinhood Token",
        "symbol": "DJT",
        "deployer": "0x2b94105fff37630f98e1f24811dad588fc5c3a87",
        "block": 129201830,
        "ts": "2026-12-03T18:37:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x48faf78c2dd1425dddfb663d6f8ec8282b2c0c3f",
        "name": "Quantum inu",
        "symbol": "QI",
        "deployer": "0x57adddb4de5243292f6f5b833ec15b4203033a8e",
        "block": 129201727,
        "ts": "2026-12-03T18:37:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd5e0ed9ef1a1ff49e5720431506b79866e7bd6d6",
        "name": "officialnfts1",
        "symbol": "4663",
        "deployer": "0xe0baeec0c3a93a595ee87690aa1c5220726b47da",
        "block": 129201629,
        "ts": "2026-12-03T18:37:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x48f74c3e297039bb658bab4ebcf7f13095b7264e",
        "name": "Leeway",
        "symbol": "LEEWAY",
        "deployer": "0x529799f76a8790052afaf5ce019760b172f6edbd",
        "block": 129201012,
        "ts": "2026-12-03T18:36:35.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xf9a0ef5d7d07a894a93d54ce645a67169c32dfa1",
        "name": "Predictor-4c0cce29",
        "symbol": "PRD-4c0cce29",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 129200900,
        "ts": "2026-12-03T18:36:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb1c229218342215f089b75153996b235dc5379b4",
        "name": "Counterparty-4c0cce29",
        "symbol": "CTR-4c0cce29",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 129200900,
        "ts": "2026-12-03T18:36:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc72b96e0e48ecd4dc75e1e45396e26300bc39681",
        "name": "Intel • Robinhood Token",
        "symbol": "INTC",
        "deployer": "0x2b94105fff37630f98e1f24811dad588fc5c3a87",
        "block": 129200665,
        "ts": "2026-12-03T18:36:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2beb1537533e7f472819043d28adf50c6db9db22",
        "name": "Willow",
        "symbol": "willow",
        "deployer": "0x29e9dd5ddad1de3f21ba8d091e79e6d648f5251c",
        "block": 129200487,
        "ts": "2026-12-03T18:35:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x596af0871d710b3a4a5edf8ff6a70f59c9e602d8",
        "name": "Quantum Inu",
        "symbol": "QI",
        "deployer": "0x922ca4cf36e4effdbf4811218bfb970e8ebe644a",
        "block": 129200303,
        "ts": "2026-12-03T18:35:23.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xf6db7f052975b1fe3de66bf58e9a0558f47b4e78",
        "name": "triton",
        "symbol": "4663",
        "deployer": "0xe0baeec0c3a93a595ee87690aa1c5220726b47da",
        "block": 129200278,
        "ts": "2026-12-03T18:35:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc27e13051340f51cf7ee281e3daf57e5e18fcef7",
        "name": "Giga Volatile AMM - evaUSDC/RVH",
        "symbol": "GIGA-vAMM-evaUSDC/RVH",
        "deployer": "0x734c6d8ad360dee39a72f63641da9574e1421396",
        "block": 129200240,
        "ts": "2026-12-03T18:35:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb4590c624a65f9fd1372413e93f115017e479891",
        "name": "LAPTOP",
        "symbol": "LAPTOP",
        "deployer": "0x17176d60b599aa95b800979eac5391c877362da0",
        "block": 129200009,
        "ts": "2026-12-03T18:34:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2a6c7423df8e66182120f714857138fe25d67777",
        "name": "SQLANA",
        "symbol": "SQL",
        "deployer": "0xe3b8cfacd7b3eb73beb5fd43d8df624bf333a39b",
        "block": 129199986,
        "ts": "2026-12-03T18:34:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa5c9fe627a996bb33a05312d48d622d975ea4176",
        "name": "BOSUN",
        "symbol": "bosun",
        "deployer": "0xcfbc3313a5538e6ea7e82d8289e52de5ccb8dedb",
        "block": 129199791,
        "ts": "2026-12-03T18:34:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb2af2d0c68ff3b2b7ed2966699f83b4da85bf982",
        "name": "QUANTUM",
        "symbol": "QUANTUM",
        "deployer": "0x0d459f23f801c1833b393877d3835f4992d310ac",
        "block": 129199386,
        "ts": "2026-12-03T18:33:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x20309bc81707ae7d3839c1237481dd24515d2222",
        "name": "Qlab",
        "symbol": "QLAB",
        "deployer": "0xf60af5d3124c220439b8ac9edf957604267eba06",
        "block": 129199132,
        "ts": "2026-12-03T18:33:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4f14d2263a94d937d228e271623e9e495773b875",
        "name": "officialnfts",
        "symbol": "4663",
        "deployer": "0xe0baeec0c3a93a595ee87690aa1c5220726b47da",
        "block": 129199079,
        "ts": "2026-12-03T18:33:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1289a682cbed566967964c5f59fc0ab93f91f6ea",
        "name": "Test",
        "symbol": "TEST",
        "deployer": "0xc5d22a7d5b203164bfa6479d72de9297cff19bf5",
        "block": 129198608,
        "ts": "2026-12-03T18:32:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3899e33db05ac16b60682719489c75084dccb1a9",
        "name": "Hood Ducks",
        "symbol": "Hood Ducks",
        "deployer": "0x39978317f72e715818b8fd18db5edea235eeff8e",
        "block": 129198571,
        "ts": "2026-12-03T18:32:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x77f3f760780583368603d8772d33d03f81399992",
        "name": "Qlab",
        "symbol": "QLAB",
        "deployer": "0xf60af5d3124c220439b8ac9edf957604267eba06",
        "block": 129198455,
        "ts": "2026-12-03T18:32:17.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
