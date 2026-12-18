/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-18T13:57:39.000Z",
    "opened_at": "2026-12-18T12:57:39.000Z",
    "window_hours": 1,
    "head_block": 141172415,
    "start_block": 141136810,
    "blocks_scanned": 35605,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 288,
    "unnamed_contracts": 23,
    "via_factory": 288,
    "no_receipt": 0,
    "candidates": 311,
    "mint_events": 15926,
    "deployers": 193,
    "roots": 431,
    "cleared_multiple": 292,
    "failed_gates": 288,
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
      "adaptive-bounded-liquidity",
      "asscoin"
    ],
    "top": {
      "root": "asscoin",
      "launches": 6,
      "deployers": 6,
      "baseline_share": 0.0004,
      "multiple": 52.1,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "asscoin",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 52.1,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "adaptive",
        "launches": 10,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 86.8,
        "state": "MERGED",
        "reason": "adaptive + bounded co-occur 100%, merged to adaptive-bounded-liquidity"
      },
      {
        "root": "bounded",
        "launches": 10,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 86.8,
        "state": "MERGED",
        "reason": "adaptive + bounded co-occur 100%, merged to adaptive-bounded-liquidity"
      },
      {
        "root": "liquidity",
        "launches": 10,
        "deployers": 6,
        "baseline_share": 0.0008,
        "multiple": 43.4,
        "state": "MERGED",
        "reason": "adaptive + bounded co-occur 100%, merged to adaptive-bounded-liquidity"
      },
      {
        "root": "robinhood",
        "launches": 15,
        "deployers": 11,
        "baseline_share": 0.0513,
        "multiple": 1,
        "state": "BELOW",
        "reason": "robinhood: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0203,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "usdg: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 10,
        "deployers": 9,
        "baseline_share": 0.0509,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "uniswap: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "nvda",
        "launches": 8,
        "deployers": 2,
        "baseline_share": 0.0024,
        "multiple": 11.6,
        "state": "THIN",
        "reason": "nvda: 2 deployers < 6 required"
      },
      {
        "root": "uni",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0424,
        "multiple": 0.5,
        "state": "BELOW",
        "reason": "uni: 0.5x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 5,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "aero: 3.1x over baseline < 6.0x required"
      },
      {
        "root": "collegium",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 34.7,
        "state": "THIN",
        "reason": "collegium: 4 launches < 5 required"
      },
      {
        "root": "fox",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 34.7,
        "state": "THIN",
        "reason": "fox: 4 launches < 5 required"
      },
      {
        "root": "growblocks",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 34.7,
        "state": "THIN",
        "reason": "growblocks: 4 launches < 5 required"
      },
      {
        "root": "project",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0024,
        "multiple": 5.8,
        "state": "BELOW",
        "reason": "project: 5.8x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0072,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "cow: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "positions: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0201,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "nft: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "cards",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 26,
        "state": "THIN",
        "reason": "cards: 3 launches < 5 required"
      },
      {
        "root": "kumamon",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26,
        "state": "THIN",
        "reason": "kumamon: 3 launches < 5 required"
      },
      {
        "root": "nietzschean",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26,
        "state": "THIN",
        "reason": "nietzschean: 3 launches < 5 required"
      },
      {
        "root": "rally",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 26,
        "state": "THIN",
        "reason": "rally: 3 launches < 5 required"
      },
      {
        "root": "nvidia",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0019,
        "multiple": 5.5,
        "state": "BELOW",
        "reason": "nvidia: 5.5x over baseline < 6.0x required"
      },
      {
        "root": "compute",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0023,
        "multiple": 4.5,
        "state": "BELOW",
        "reason": "compute: 4.5x over baseline < 6.0x required"
      },
      {
        "root": "brownfi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0025,
        "multiple": 4.2,
        "state": "BELOW",
        "reason": "brownfi: 4.2x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0027,
        "multiple": 3.9,
        "state": "BELOW",
        "reason": "bf: 3.9x over baseline < 6.0x required"
      },
      {
        "root": "trust",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0036,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "trust: 2.9x over baseline < 6.0x required"
      },
      {
        "root": "layerbank",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0053,
        "multiple": 2,
        "state": "BELOW",
        "reason": "layerbank: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "position",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0054,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "position: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.013,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "cat: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "allowra",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.4,
        "state": "THIN",
        "reason": "allowra: 2 launches < 5 required"
      },
      {
        "root": "alra",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.4,
        "state": "THIN",
        "reason": "alra: 2 launches < 5 required"
      },
      {
        "root": "anonymous",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.4,
        "state": "THIN",
        "reason": "anonymous: 2 launches < 5 required"
      },
      {
        "root": "caligula",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 17.4,
        "state": "THIN",
        "reason": "caligula: 2 launches < 5 required"
      },
      {
        "root": "censum",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.4,
        "state": "THIN",
        "reason": "censum: 2 launches < 5 required"
      },
      {
        "root": "cgium",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.4,
        "state": "THIN",
        "reason": "cgium: 2 launches < 5 required"
      },
      {
        "root": "eggs",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.4,
        "state": "THIN",
        "reason": "eggs: 2 launches < 5 required"
      },
      {
        "root": "fake",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.4,
        "state": "THIN",
        "reason": "fake: 2 launches < 5 required"
      },
      {
        "root": "flowers",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 17.4,
        "state": "THIN",
        "reason": "flowers: 2 launches < 5 required"
      },
      {
        "root": "flr",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 17.4,
        "state": "THIN",
        "reason": "flr: 2 launches < 5 required"
      },
      {
        "root": "gaix",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.4,
        "state": "THIN",
        "reason": "gaix: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xd04d8f42f5a0d04b77f7806171400839f9701f9a",
        "name": "Chrome Squirrel",
        "symbol": "CHRM",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 141172249,
        "ts": "2026-12-18T13:57:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8a2e40e100760ea5c90dbc2845a6a302fd33b0a9",
        "name": "gAIX Short Engine",
        "symbol": "gsAIX-E",
        "deployer": "0x8f48fff41a76c02210e3a695d31f2b1a9b8139a4",
        "block": 141172143,
        "ts": "2026-12-18T13:57:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x103292b280b0241cd25a4a3e2a8c0f25437ff388",
        "name": "Collegium Ai",
        "symbol": "COLLEGIUM",
        "deployer": "0x2ba0c3819e428658d40269fd23f67e91f06c3413",
        "block": 141172051,
        "ts": "2026-12-18T13:57:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf5fa3597a782e50e7dda821e8b3759188b8830cd",
        "name": "GLAZMEDADDY",
        "symbol": "GLAZDY",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 141172003,
        "ts": "2026-12-18T13:56:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x823020b3a173dd8a67387ffcdc0c0214146f0302",
        "name": "Cat Intelligence",
        "symbol": "CATEL",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 141171645,
        "ts": "2026-12-18T13:56:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x41854e677af026ca9ab16d89d2cb4aab108a5be0",
        "name": "WildRush",
        "symbol": "WILD",
        "deployer": "0x0194f752d94870b40b8adbf030387009b35c5f5f",
        "block": 141171330,
        "ts": "2026-12-18T13:55:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf8cf6dfee31a96e6d8fd41c107d0e9a5d7b20c7c",
        "name": "swwsw",
        "symbol": "WSWS",
        "deployer": "0xd2ffd38191e6b4df807df3f13536d1cdbe8d059e",
        "block": 141171288,
        "ts": "2026-12-18T13:55:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbbb12b44696c833cd571709bdb71da7663f11e18",
        "name": "Roger",
        "symbol": "ROGER",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 141171189,
        "ts": "2026-12-18T13:55:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x241f864c87236c2abaf87e9567f1f020362390b7",
        "name": "gAIX Short",
        "symbol": "gsAIX",
        "deployer": "0x4f5afc62098c36e6d8d018f26f8f6785bba4dbd3",
        "block": 141170742,
        "ts": "2026-12-18T13:54:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4bd737fbd5e80b44c148f6be90fceb5a175cd8ff",
        "name": "Bullcember",
        "symbol": "BULLCEMBER",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 141170687,
        "ts": "2026-12-18T13:54:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9d0240104cb8a7efe5c25a438cb26ca793a05ae2",
        "name": "sasa",
        "symbol": "hg",
        "deployer": "0x66ae5e0d2acc2b023ead1745a27a4185053b580f",
        "block": 141170450,
        "ts": "2026-12-18T13:54:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x026cf492fdfa13753b3839f844c2297f6e7f7777",
        "name": "Collegium Compute",
        "symbol": "CGIUM",
        "deployer": "0xea5c98a6164850f6ace669bd753de6928881b65e",
        "block": 141170432,
        "ts": "2026-12-18T13:54:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd0d0f16d4c9de5ec27419bb03f7a980f662d5871",
        "name": "MixFits: Mix N' Match",
        "symbol": "mix",
        "deployer": "0x868e2ee846299f655495b195dbc4cf99f744ee86",
        "block": 141170414,
        "ts": "2026-12-18T13:54:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb8b7b4db63a678fce6f6260bbb772ef136a03d5d",
        "name": "Collegium Compute",
        "symbol": "CGIUM",
        "deployer": "0x2e74d13ba5a43442ffd4334ed21271083ccf7f45",
        "block": 141170328,
        "ts": "2026-12-18T13:54:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xde79ca23d1073369295c7b110a3b63120fba87eb",
        "name": "OnionSwap",
        "symbol": "ONION",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 141170246,
        "ts": "2026-12-18T13:53:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x091f0c7e675a787a4018eb47c30bed3fa2013b65",
        "name": "MintStakeShare 2",
        "symbol": "MSS2",
        "deployer": "0x7ddca859d0a6f4d9b4a4a9209e97ac0c73e454ec",
        "block": 141170226,
        "ts": "2026-12-18T13:53:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaf495a4f98121dd25bb6e95a7ef1695f4d047777",
        "name": "Holldora",
        "symbol": "HOLLDORA",
        "deployer": "0x21853863aeec000ebfa52e46b366fdf2ac02ca6b",
        "block": 141170196,
        "ts": "2026-12-18T13:53:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb35670e79edd1e315db6c3022f6787680698ece5",
        "name": "GameSeeker",
        "symbol": "GSK",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 141170045,
        "ts": "2026-12-18T13:53:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7e38c97329c68cf4c05fba4085af945d12d2113c",
        "name": "Holldora",
        "symbol": "HOLLDORA",
        "deployer": "0xc9f4f730c398e4064fd8db67f5ac7f75f2fd1571",
        "block": 141170020,
        "ts": "2026-12-18T13:53:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x53f9ed4253f67947fddf445363f3970fe99ad56e",
        "name": "Sprinkles",
        "symbol": "SPRINK",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 141169924,
        "ts": "2026-12-18T13:53:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6b0da3fee07a7977f5adecd16c7ce1ae41740087",
        "name": "dickcat",
        "symbol": "dickcat",
        "deployer": "0x975472687dafa559792952705f02e1d2e22756c2",
        "block": 141169894,
        "ts": "2026-12-18T13:53:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7a3d2b7bd07bae21c1273edc5cf065ae6ca21e18",
        "name": "DOOM",
        "symbol": "DOOM",
        "deployer": "0x49b389d3356e07f3a0a30d922445e005e1372b42",
        "block": 141169810,
        "ts": "2026-12-18T13:53:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbfcb903a2f7233c0a08dfb4f57cab54bfe806aa4",
        "name": "Wrapped Tesla • Robinhood Token",
        "symbol": "wTSLA",
        "deployer": "0x4a438c7c4052209b71cc403f28b9976300bffbbe",
        "block": 141169573,
        "ts": "2026-12-18T13:52:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x41ac33d37af1916c18f5515033f6c19d3d51aa54",
        "name": "Battle Cities",
        "symbol": "BAT",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 141169509,
        "ts": "2026-12-18T13:52:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x246ce3b11ab89e5035610a1ff11511bac67f92d7",
        "name": "QMWallet",
        "symbol": "QMWALLET",
        "deployer": "0x555547fd294f2edb0fc67053a2b3c5a9ba72c9b4",
        "block": 141169076,
        "ts": "2026-12-18T13:51:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x439da0c8680cf479641f3dee6022e43f120ac5b6",
        "name": "Playr",
        "symbol": "PLAYR",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 141169048,
        "ts": "2026-12-18T13:51:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1fcbeabe7de76c65c6dbb89777d78e8bfcd8b379",
        "name": "Sunkfall Drifter",
        "symbol": "DRIFTER",
        "deployer": "0x0e8302e90f5772ed850341f17ce40b7d1dc70de2",
        "block": 141168933,
        "ts": "2026-12-18T13:51:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe8cebbc54a99d209ec5e8ae169ed3f1dbdcc1e18",
        "name": "The Moon Landing Was Fake",
        "symbol": "FAKE",
        "deployer": "0x458e9cfc2d830dc054c2023bdcdb10c9bd3b5d8c",
        "block": 141168691,
        "ts": "2026-12-18T13:51:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x63d1be5563659f08298bb861f767150769cf5ba7",
        "name": "Inu On Smartphone",
        "symbol": "IOS",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 141168528,
        "ts": "2026-12-18T13:51:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x603a65d64bfbbe9eff58bfa9ce4cd3d1204f1e18",
        "name": "The Moon Landing Was Fake",
        "symbol": "MOON",
        "deployer": "0xf7093908040391c187f7644c4e42f7fe6f76cc88",
        "block": 141168462,
        "ts": "2026-12-18T13:50:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb76959d773df5e4784e2865ee661b15ead41b422",
        "name": "Veiled-Eyes",
        "symbol": "VEYS",
        "deployer": "0xa14d9b467207783c72b97583c251f0e77f012037",
        "block": 141168256,
        "ts": "2026-12-18T13:50:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x59a90ec84925aa310455194a212288a64719cd8b",
        "name": "Tessel",
        "symbol": "TESSEL",
        "deployer": "0xea076b83b26a507dce35bff9698a88c69dba19cb",
        "block": 141167750,
        "ts": "2026-12-18T13:49:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x77d30eed83f9bc675faa59b69fc459d44943cdf9",
        "name": "SCAT",
        "symbol": "SPACECAT",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 141167738,
        "ts": "2026-12-18T13:49:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8ac435266eb6e3d88b621ae30d4a53c4e58b1e18",
        "name": "billion",
        "symbol": "BILLION",
        "deployer": "0xcae860b8724e0693123a2156ee8ef4f98859c402",
        "block": 141167336,
        "ts": "2026-12-18T13:48:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe73205b25cca0bc1cbc824d9ebb29e629c7b0056",
        "name": "Onggi",
        "symbol": "ONGGI",
        "deployer": "0x80e99bb813b6f6d68371df85bb0a7bd1d7f9828a",
        "block": 141167315,
        "ts": "2026-12-18T13:48:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x968167246b432375c5a4ca41a83e54d33b297777",
        "name": "Gitworth",
        "symbol": "GITWORTH",
        "deployer": "0x980b9bb5b3163638e0a35f8f26ff40547b16e2a9",
        "block": 141167188,
        "ts": "2026-12-18T13:48:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x454738c83239d4480fd16e1e76034cbc92b8aee6",
        "name": "PROJECT XXX",
        "symbol": "XXX",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 141167170,
        "ts": "2026-12-18T13:48:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x976047323df8452c217f7821c02b7174bf76d00c",
        "name": "NEWYEAR",
        "symbol": "2027",
        "deployer": "0x4608e9ec20c4ff595bd513bb14573b119273ee2c",
        "block": 141167024,
        "ts": "2026-12-18T13:48:27.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x9a00539a737dfe9ddc36ce519fa9279e874fd5ea",
        "name": "GROWBLOCKS RALLY Cards SEASON 4",
        "symbol": "GBRALLY4",
        "deployer": "0x62c749fcff5ab757ea3010a919d1ae0b30759650",
        "block": 141166922,
        "ts": "2026-12-18T13:48:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaa8d68a89e450dc1aa398b3e7b34886fa6e248e2",
        "name": "NEWYEAR",
        "symbol": "2027",
        "deployer": "0x4608e9ec20c4ff595bd513bb14573b119273ee2c",
        "block": 141166853,
        "ts": "2026-12-18T13:48:09.000Z",
        "ts_exact": true,
        "direct": true
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
