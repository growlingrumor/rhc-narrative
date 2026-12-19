/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-19T12:44:51.000Z",
    "opened_at": "2026-12-19T11:44:51.000Z",
    "window_hours": 1,
    "head_block": 141912416,
    "start_block": 141882908,
    "blocks_scanned": 29508,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 323,
    "unnamed_contracts": 6,
    "via_factory": 259,
    "no_receipt": 0,
    "candidates": 329,
    "mint_events": 8210,
    "deployers": 198,
    "roots": 450,
    "cleared_multiple": 325,
    "failed_gates": 321,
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
      "effective-optimism",
      "sowhosright-whosright"
    ],
    "top": null,
    "rows": [
      {
        "root": "effective",
        "launches": 35,
        "deployers": 35,
        "baseline_share": 0.0004,
        "multiple": 270.9,
        "state": "MERGED",
        "reason": "effective + optimism co-occur 100%, merged to effective-optimism"
      },
      {
        "root": "optimism",
        "launches": 35,
        "deployers": 35,
        "baseline_share": 0.0004,
        "multiple": 270.9,
        "state": "MERGED",
        "reason": "effective + optimism co-occur 100%, merged to effective-optimism"
      },
      {
        "root": "sowhosright",
        "launches": 14,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 108.4,
        "state": "MERGED",
        "reason": "sowhosright + whosright co-occur 100%, merged to sowhosright-whosright"
      },
      {
        "root": "whosright",
        "launches": 14,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 108.4,
        "state": "MERGED",
        "reason": "sowhosright + whosright co-occur 100%, merged to sowhosright-whosright"
      },
      {
        "root": "uniswap",
        "launches": 18,
        "deployers": 13,
        "baseline_share": 0.0509,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "uniswap: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 12,
        "deployers": 10,
        "baseline_share": 0.0424,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "uni: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 11,
        "deployers": 11,
        "baseline_share": 0.0203,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "usdg: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0201,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "nft: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 7,
        "deployers": 5,
        "baseline_share": 0.0513,
        "multiple": 0.4,
        "state": "BELOW",
        "reason": "robinhood: 0.4x over baseline < 6.0x required"
      },
      {
        "root": "inutility",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 46.4,
        "state": "THIN",
        "reason": "inutility: 5 deployers < 6 required"
      },
      {
        "root": "borrowable",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0027,
        "multiple": 6.9,
        "state": "THIN",
        "reason": "borrowable: 2 deployers < 6 required"
      },
      {
        "root": "lend",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0027,
        "multiple": 6.9,
        "state": "THIN",
        "reason": "lend: 2 deployers < 6 required"
      },
      {
        "root": "flock",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0032,
        "multiple": 5.8,
        "state": "BELOW",
        "reason": "flock: 5.8x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0072,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "cow: 2.6x over baseline < 6.0x required"
      },
      {
        "root": "robot",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 31,
        "state": "THIN",
        "reason": "robot: 4 launches < 5 required"
      },
      {
        "root": "gang",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0005,
        "multiple": 24.8,
        "state": "THIN",
        "reason": "gang: 4 launches < 5 required"
      },
      {
        "root": "punk",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 24.8,
        "state": "THIN",
        "reason": "punk: 4 launches < 5 required"
      },
      {
        "root": "rh",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0036,
        "multiple": 3.4,
        "state": "BELOW",
        "reason": "rh: 3.4x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "aero: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0058,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "dog: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "positions: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "altman",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 23.2,
        "state": "THIN",
        "reason": "altman: 3 launches < 5 required"
      },
      {
        "root": "apes",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23.2,
        "state": "THIN",
        "reason": "apes: 3 launches < 5 required"
      },
      {
        "root": "chrome",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 23.2,
        "state": "THIN",
        "reason": "chrome: 3 launches < 5 required"
      },
      {
        "root": "conductors",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 23.2,
        "state": "THIN",
        "reason": "conductors: 3 launches < 5 required"
      },
      {
        "root": "frame",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 23.2,
        "state": "THIN",
        "reason": "frame: 3 launches < 5 required"
      },
      {
        "root": "golden",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 23.2,
        "state": "THIN",
        "reason": "golden: 3 launches < 5 required"
      },
      {
        "root": "artificial",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.001,
        "multiple": 9.3,
        "state": "THIN",
        "reason": "artificial: 3 launches < 5 required"
      },
      {
        "root": "awards",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0013,
        "multiple": 7.1,
        "state": "THIN",
        "reason": "awards: 3 launches < 5 required"
      },
      {
        "root": "robin",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0017,
        "multiple": 5.5,
        "state": "BELOW",
        "reason": "robin: 5.5x over baseline < 6.0x required"
      },
      {
        "root": "pixel",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0022,
        "multiple": 4.2,
        "state": "BELOW",
        "reason": "pixel: 4.2x over baseline < 6.0x required"
      },
      {
        "root": "intelligence",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0036,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "intelligence: 2.6x over baseline < 6.0x required"
      },
      {
        "root": "reward",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0037,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "reward: 2.5x over baseline < 6.0x required"
      },
      {
        "root": "layerbank",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0053,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "layerbank: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "hood",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0108,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "hood: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "bc",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 15.5,
        "state": "THIN",
        "reason": "bc: 2 launches < 5 required"
      },
      {
        "root": "cac",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 15.5,
        "state": "THIN",
        "reason": "cac: 2 launches < 5 required"
      },
      {
        "root": "click",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 15.5,
        "state": "THIN",
        "reason": "click: 2 launches < 5 required"
      },
      {
        "root": "daemon",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 15.5,
        "state": "THIN",
        "reason": "daemon: 2 launches < 5 required"
      },
      {
        "root": "dino",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 15.5,
        "state": "THIN",
        "reason": "dino: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xdc9aa0da449c6766be4321a31061c9b92c2352d3",
        "name": "Effective Optimism",
        "symbol": "OPTIMISM",
        "deployer": "0xee4a58e46025de8734fcc9fae673ebe3e81a84ac",
        "block": 141912414,
        "ts": "2026-12-19T12:44:51.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x13cb00a5b37a4f2ec355edeab1620f2c81da0a30",
        "name": "SOWHOSRIGHT",
        "symbol": "WHOSRIGHT",
        "deployer": "0xccd53facb558870a8b8a2cd735129962c94f020f",
        "block": 141912014,
        "ts": "2026-12-19T12:43:59.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4233fea273390bd5ea99f11398642d0e00ab95fd",
        "name": "Inutility",
        "symbol": "INUTILITY",
        "deployer": "0x03ae415a62689a0fa2e0cefb924ac9bb85720d11",
        "block": 141912010,
        "ts": "2026-12-19T12:43:59.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x9060efdd1766425573f6ebfdf33851e674a17777",
        "name": "Daemon",
        "symbol": "DAEMON",
        "deployer": "0x21853863aeec000ebfa52e46b366fdf2ac02ca6b",
        "block": 141911943,
        "ts": "2026-12-19T12:43:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xadd8a5fcdb8bc8bcdbbd0dd6fd8e2e2479567777",
        "name": "Daemon",
        "symbol": "DAEMON",
        "deployer": "0x0cf40c2c101a9996f6cb6553c28bfb2988938fe0",
        "block": 141911890,
        "ts": "2026-12-19T12:43:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfdff298ef5d0b4633365d3a541563167095b4d2d",
        "name": "Effective Optimism",
        "symbol": "OPTIMISM",
        "deployer": "0x4e1278442a0651c69bf38b2e68b1b6710eed7a82",
        "block": 141911631,
        "ts": "2026-12-19T12:43:11.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x13df7da19cb1bb001207c0f646b7293b90b3ae6e",
        "name": "SOWHOSRIGHT",
        "symbol": "WHOSRIGHT",
        "deployer": "0xf462dfea2a50f7bbe9541786422707153668ba7e",
        "block": 141911366,
        "ts": "2026-12-19T12:42:41.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xd6adce5eac5f40d29e2101436c38cf1cee8f4856",
        "name": "Bridged HYPE",
        "symbol": "HYPE",
        "deployer": "0xf5f3ef3787a1c068c8cafef35f07fa784977bea1",
        "block": 141911283,
        "ts": "2026-12-19T12:42:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x73b0a79f8caf09af62dc68267bdbbd81540b1e18",
        "name": "Anthropic Haters",
        "symbol": "AH",
        "deployer": "0xc3cace611140a47d1ed57a4a4b5fe759cc1c378d",
        "block": 141911085,
        "ts": "2026-12-19T12:42:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3b8669dec8bcedf97fff2783216d0112c1923a49",
        "name": "THE MISTER FROG",
        "symbol": "THEMISTER",
        "deployer": "0x2fd98378f7c689369a8c5ba9310168e2e688dd60",
        "block": 141910959,
        "ts": "2026-12-19T12:41:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x57ef7063e319db3b945f8a33b6bf7c241cce1e18",
        "name": "Nivi",
        "symbol": "NIVI",
        "deployer": "0xd8841ff3a8dcbd0b7ba17d8dfb87116cc422f3ee",
        "block": 141910865,
        "ts": "2026-12-19T12:41:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd026191a73b04f59c4b5002401201bfa4ea07777",
        "name": "BEP 20",
        "symbol": "BEP20",
        "deployer": "0x980b9bb5b3163638e0a35f8f26ff40547b16e2a9",
        "block": 141910684,
        "ts": "2026-12-19T12:41:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x795cd6b0595ed421abbf07b888f003ce0113d8e1",
        "name": "Effective Optimism",
        "symbol": "OPTIMISM",
        "deployer": "0x4a771e1df11941a5c920a45011c8eecbaf37b888",
        "block": 141910530,
        "ts": "2026-12-19T12:41:05.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xe62a5f67516dbdba2aa28b1512c8ff44e42cb5c3",
        "name": "Alandale Positions NFT-V2",
        "symbol": "LUTE-POS",
        "deployer": "0x98f810222ed70e1623a7d91ff816e5127f691e49",
        "block": 141910428,
        "ts": "2026-12-19T12:40:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd94b08633ac67224c8e63b1949db29b250dbe3b8",
        "name": "LayerBank Robinhood WETH",
        "symbol": "lRobWETH",
        "deployer": "0x4219cda0b930e73f8e4f507365d9072dcbf4b685",
        "block": 141910332,
        "ts": "2026-12-19T12:40:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5685f0b21126d87f60810780ce23c43ea45cb61e",
        "name": "LayerBank Robinhood Variable Debt USDG",
        "symbol": "variableDebtRobUSDG",
        "deployer": "0x4219cda0b930e73f8e4f507365d9072dcbf4b685",
        "block": 141910332,
        "ts": "2026-12-19T12:40:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd2ae7ecce63a0444d487b708402e8f2436090800",
        "name": "Hexncoin",
        "symbol": "HEXN",
        "deployer": "0x329ca263df30c3e506c39081403ec95d5942ece8",
        "block": 141910219,
        "ts": "2026-12-19T12:40:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xac1d4ebaaf060d1309b74d6bef58aff07ad4a376",
        "name": "corp",
        "symbol": "437",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 141910110,
        "ts": "2026-12-19T12:40:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfe6275b4b6cc7acb6455250b9cb60cde74f1aa81",
        "name": "Hyperliquid 2x Long",
        "symbol": "HYPE2L",
        "deployer": "0x983325dc895755d9375cf98c06d7574ce4671114",
        "block": 141909904,
        "ts": "2026-12-19T12:39:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb0711574537f61298d43be9cebc05d8c5e6101e9",
        "name": "Stray Dog",
        "symbol": "DOG",
        "deployer": "0x67337a62e42f0e021323d4feeec22ddf431aa8ae",
        "block": 141909894,
        "ts": "2026-12-19T12:39:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf8d44a331e35051fc1710b75e00fa07fc3a27777",
        "name": "Hibidi Skibidi",
        "symbol": "HIBIDI",
        "deployer": "0xe26a8a93a803f6dcc9355da3beac69d733ddfd5d",
        "block": 141909708,
        "ts": "2026-12-19T12:39:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x35ea9a70a77444a9d9f6e864e9ef776793d28b1c",
        "name": "SOWHOSRIGHT",
        "symbol": "WHOSRIGHT",
        "deployer": "0xe2139db557d496b904be174dafd4487c736c001a",
        "block": 141909614,
        "ts": "2026-12-19T12:39:17.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xbe0cd9da2449e97633c58cef029b0034d80c131c",
        "name": "Effective Optimism",
        "symbol": "OPTIMISM",
        "deployer": "0xc0e22b8050d0ac4a7e6811bcc9a10d278e04ee44",
        "block": 141909502,
        "ts": "2026-12-19T12:39:02.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc50f9030745076959a50f65a3cb4f77fc1873ca5",
        "name": "Abraxus Realm Battle Pass",
        "symbol": "Robinhood chain",
        "deployer": "0xd17abe77a4b7f2d610c2fa62f9302b8559c50211",
        "block": 141909131,
        "ts": "2026-12-19T12:38:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x71b5c86cdfc934fb271ede56bbbc363679357777",
        "name": "MEMESEASON",
        "symbol": "MEMESZN",
        "deployer": "0xbbe076844ad4d976806a346e82bdb380b53d5f24",
        "block": 141909044,
        "ts": "2026-12-19T12:38:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1c7dddc2fa9bec0549fcdeabcfebd37452d2cdcb",
        "name": "Overcall Channel",
        "symbol": "OCCH",
        "deployer": "0xc21994e0a3495f59ad1937db6197fe061878d595",
        "block": 141908976,
        "ts": "2026-12-19T12:37:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc8613817e20d24710021b5be55dff7db27c838d7",
        "name": "Effective Optimism",
        "symbol": "OPTIMISM",
        "deployer": "0xeab4777ae8fc034c82975e0d65603f9187d0748c",
        "block": 141908811,
        "ts": "2026-12-19T12:37:36.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4335b33270d17890643cb37dec33fa7e1d796da7",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x30c6d4a064e0d3376f7de61cf3d478193a29d90f",
        "block": 141908743,
        "ts": "2026-12-19T12:37:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x132c6a7954737697f443f16e0ebd56811ca644f8",
        "name": "Santa Claus",
        "symbol": "Santa",
        "deployer": "0x30c6d4a064e0d3376f7de61cf3d478193a29d90f",
        "block": 141908642,
        "ts": "2026-12-19T12:37:15.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xabbff2b5c3cb95ab725feaeaa37e8b68a6d67534",
        "name": "gUSDG",
        "symbol": "gUSDG",
        "deployer": "0x7a953f8db4036076dd0f538981c36461ca2471ae",
        "block": 141908529,
        "ts": "2026-12-19T12:37:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa9b3901c3eb490a570deb143aab9c64eafdb2607",
        "name": "SOWHOSRIGHT",
        "symbol": "WHOSRIGHT",
        "deployer": "0xe2139db557d496b904be174dafd4487c736c001a",
        "block": 141908432,
        "ts": "2026-12-19T12:36:47.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xe422f7e1c261a7fc18d2fcad746e79f2a894d72f",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x4e73262f2a4a26cd3d8cdcd29430dc7938f93c33",
        "block": 141908356,
        "ts": "2026-12-19T12:36:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xace248b1a8c842a7a3276c5a8fa19be32a15f86a",
        "name": "Effective Optimism",
        "symbol": "OPTIMISM",
        "deployer": "0x2bf69adca50a2eafa231f2d2a120fa9b1795287c",
        "block": 141907930,
        "ts": "2026-12-19T12:35:42.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc1dbed1a022e8018619f3747925dd0e3547151a4",
        "name": "Predictor-bb8c13bc",
        "symbol": "PRD-bb8c13bc",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 141907854,
        "ts": "2026-12-19T12:35:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0b8c7c1e8b83a32de9e9e527a62078b553704753",
        "name": "Counterparty-bb8c13bc",
        "symbol": "CTR-bb8c13bc",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 141907854,
        "ts": "2026-12-19T12:35:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x619903ed95c255f31de1b80f3ac772eaf116ac23",
        "name": "Motes Genesis",
        "symbol": "mot",
        "deployer": "0xed23199f795c5dc964973bbd8c4e97d94b2eb643",
        "block": 141907731,
        "ts": "2026-12-19T12:35:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5fc5360d0400a0fd4f2af552add042d716f1d168",
        "name": "Global Dollar",
        "symbol": "USDG",
        "deployer": "0x0e183f1d7286cc260761d15fc07514a39b5a36c2",
        "block": 141907593,
        "ts": "2026-12-19T12:35:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x317f9bd0739ef32636ac22b91a4eaa788d719ec6",
        "name": "Effective Optimism",
        "symbol": "OPTIMISM",
        "deployer": "0xef7e96d2896ff66455998a79c27596ec7457eac6",
        "block": 141907178,
        "ts": "2026-12-19T12:34:13.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xf0b3da32bd6f2f6d4b859540281cbeb13a0052e3",
        "name": "Robin Markets",
        "symbol": "Markets",
        "deployer": "0x4e73262f2a4a26cd3d8cdcd29430dc7938f93c33",
        "block": 141907161,
        "ts": "2026-12-19T12:34:12.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8179144f351d26cac3a12618ef5d701bddf21e18",
        "name": "NIGHTSHIFT",
        "symbol": "NSHIFT",
        "deployer": "0xf7093908040391c187f7644c4e42f7fe6f76cc88",
        "block": 141907044,
        "ts": "2026-12-19T12:33:58.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
