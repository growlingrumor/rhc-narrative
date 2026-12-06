/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-06T13:20:24.000Z",
    "opened_at": "2026-12-06T12:20:24.000Z",
    "window_hours": 1,
    "head_block": 131475706,
    "start_block": 131441065,
    "blocks_scanned": 34641,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 229,
    "unnamed_contracts": 3,
    "via_factory": 211,
    "no_receipt": 0,
    "candidates": 232,
    "mint_events": 12126,
    "deployers": 165,
    "roots": 309,
    "cleared_multiple": 212,
    "failed_gates": 210,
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
      "blip",
      "quantum"
    ],
    "top": {
      "root": "blip",
      "launches": 10,
      "deployers": 10,
      "baseline_share": 0.0004,
      "multiple": 109.2,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "blip",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0004,
        "multiple": 109.2,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "quantum",
        "launches": 8,
        "deployers": 7,
        "baseline_share": 0.0014,
        "multiple": 25,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "uniswap",
        "launches": 23,
        "deployers": 20,
        "baseline_share": 0.0509,
        "multiple": 2,
        "state": "BELOW",
        "reason": "uniswap: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 21,
        "deployers": 18,
        "baseline_share": 0.0424,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "uni: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 17,
        "deployers": 11,
        "baseline_share": 0.0203,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "usdg: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "flock",
        "launches": 7,
        "deployers": 2,
        "baseline_share": 0.0032,
        "multiple": 9.6,
        "state": "THIN",
        "reason": "flock: 2 deployers < 6 required"
      },
      {
        "root": "cat",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.013,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "cat: 2.4x over baseline < 6.0x required"
      },
      {
        "root": "borrowable",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 9.7,
        "state": "THIN",
        "reason": "borrowable: 1 deployers < 6 required"
      },
      {
        "root": "lend",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 9.7,
        "state": "THIN",
        "reason": "lend: 1 deployers < 6 required"
      },
      {
        "root": "strategy",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0015,
        "multiple": 14.6,
        "state": "THIN",
        "reason": "strategy: 4 deployers < 6 required"
      },
      {
        "root": "positions",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0167,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "positions: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "blipblip",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 43.7,
        "state": "THIN",
        "reason": "blipblip: 4 launches < 5 required"
      },
      {
        "root": "pois",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 43.7,
        "state": "THIN",
        "reason": "pois: 4 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 7,
        "state": "THIN",
        "reason": "brownfi: 4 launches < 5 required"
      },
      {
        "root": "bf",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0027,
        "multiple": 6.5,
        "state": "THIN",
        "reason": "bf: 4 launches < 5 required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "aero: 3.1x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0073,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "weth: 2.4x over baseline < 6.0x required"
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
        "root": "calimero",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 32.8,
        "state": "THIN",
        "reason": "calimero: 3 launches < 5 required"
      },
      {
        "root": "entang",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 32.8,
        "state": "THIN",
        "reason": "entang: 3 launches < 5 required"
      },
      {
        "root": "haruka",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 32.8,
        "state": "THIN",
        "reason": "haruka: 3 launches < 5 required"
      },
      {
        "root": "option",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 32.8,
        "state": "THIN",
        "reason": "option: 3 launches < 5 required"
      },
      {
        "root": "theory",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 32.8,
        "state": "THIN",
        "reason": "theory: 3 launches < 5 required"
      },
      {
        "root": "third",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 32.8,
        "state": "THIN",
        "reason": "third: 3 launches < 5 required"
      },
      {
        "root": "yanase",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 32.8,
        "state": "THIN",
        "reason": "yanase: 3 launches < 5 required"
      },
      {
        "root": "justice",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0022,
        "multiple": 6,
        "state": "THIN",
        "reason": "justice: 3 launches < 5 required"
      },
      {
        "root": "chop",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0041,
        "multiple": 3.2,
        "state": "BELOW",
        "reason": "chop: 3.2x over baseline < 6.0x required"
      },
      {
        "root": "hood",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0108,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "hood: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "efb",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "efb: 2 launches < 5 required"
      },
      {
        "root": "gldbrg",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "gldbrg: 2 launches < 5 required"
      },
      {
        "root": "goldberg",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "goldberg: 2 launches < 5 required"
      },
      {
        "root": "hao",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "hao: 2 launches < 5 required"
      },
      {
        "root": "longbow",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "longbow: 2 launches < 5 required"
      },
      {
        "root": "miner",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "miner: 2 launches < 5 required"
      },
      {
        "root": "mstr",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "mstr: 2 launches < 5 required"
      },
      {
        "root": "ni",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "ni: 2 launches < 5 required"
      },
      {
        "root": "noxel",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "noxel: 2 launches < 5 required"
      },
      {
        "root": "post",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "post: 2 launches < 5 required"
      },
      {
        "root": "cashcat",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0006,
        "multiple": 14.6,
        "state": "THIN",
        "reason": "cashcat: 2 launches < 5 required"
      },
      {
        "root": "artificial",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.001,
        "multiple": 8.7,
        "state": "THIN",
        "reason": "artificial: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xf8e0ab443098c0738489b5baffbd32a1341f2289",
        "name": "Borro USDG",
        "symbol": "bUSDG",
        "deployer": "0x3a17bfff7c6fb05f8c49d3d7181849e531026896",
        "block": 131475529,
        "ts": "2026-12-06T13:20:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x67d3bf92de397de478b18c87f2a604414f8d408a",
        "name": "Mpuss Cats",
        "symbol": "9",
        "deployer": "0x078acc6da820f06269318c7637798f56df1ee0ad",
        "block": 131475223,
        "ts": "2026-12-06T13:19:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4084e31a8f5f314aed11c01927c458a05f9cfb70",
        "name": "Poofcoin",
        "symbol": "POOF",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 131475092,
        "ts": "2026-12-06T13:19:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc6709b358bd18d04b6d3300bce48886be00c1e18",
        "name": "gloop",
        "symbol": "GLOOP",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 131474853,
        "ts": "2026-12-06T13:18:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa8905a5eb37014d33b35c887dbbf2edaab66271f",
        "name": "everleaf-app.xyz",
        "symbol": "LEAFY",
        "deployer": "0xc985d26ea1e02a703785bb233ed207039ac77761",
        "block": 131474553,
        "ts": "2026-12-06T13:18:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x88ad8ddf1e3898412146a534538d418c6f8a9062",
        "name": "STANDARD",
        "symbol": "STANDARD",
        "deployer": "0x5978384d0aa527ecc7fe0fafde20c163efc8e06d",
        "block": 131474546,
        "ts": "2026-12-06T13:18:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb330163390cee5037da6cccde894f6970b92e274",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x472bedad7ea4493f9988055f234bd7ce621c8a12",
        "block": 131474545,
        "ts": "2026-12-06T13:18:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xff8b650b3bca7980c478e6c9e1c650b9b1dd524e",
        "name": "Blip",
        "symbol": "Blip",
        "deployer": "0x41e8b6bd95937c5190bf820eaed5e2744b09a8b5",
        "block": 131474441,
        "ts": "2026-12-06T13:18:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb425901efeaab4e1ddc3c4f9eff5d0b174f5b5a7",
        "name": "Uniswap Token",
        "symbol": "UNI",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 131474438,
        "ts": "2026-12-06T13:18:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4f306f367ed1af9a2aa6846f0d5574d40c2b7777",
        "name": "Quantum Cracker Fly",
        "symbol": "FLY",
        "deployer": "0xd93b0085514e2ddfc5e7e31c21e433326402eead",
        "block": 131474400,
        "ts": "2026-12-06T13:18:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x21729a33b46925ddca70e867e6af431551567922",
        "name": "Super Inu",
        "symbol": "SI",
        "deployer": "0x472bedad7ea4493f9988055f234bd7ce621c8a12",
        "block": 131474364,
        "ts": "2026-12-06T13:17:58.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xd04d8f42f5a0d04b77f7806171400839f9701f9a",
        "name": "Chrome Squirrel",
        "symbol": "CHRM",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 131474098,
        "ts": "2026-12-06T13:17:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x29bc28bd752535880436d303eae2cc47efd7ddd1",
        "name": "Xmas",
        "symbol": "XMAS",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 131473638,
        "ts": "2026-12-06T13:16:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3db744585f892dc77750b2f4376b4fc1dd66d510",
        "name": "Pyramid",
        "symbol": "PYR",
        "deployer": "0x0e946b4f7049c8af11a78e0681f6a2d426c01625",
        "block": 131473462,
        "ts": "2026-12-06T13:16:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbf0101e7d723dd474103d5594dc15a0847207a2d",
        "name": "VEIL Token",
        "symbol": "VEIL",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 131473098,
        "ts": "2026-12-06T13:15:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc4cac299264410b79b8f1c11e990281e7be39447",
        "name": "Predictor-efb47b0d",
        "symbol": "PRD-efb47b0d",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 131473054,
        "ts": "2026-12-06T13:15:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2655b526ae624ab4a8e6d98e96aeddd2420c2306",
        "name": "Counterparty-efb47b0d",
        "symbol": "CTR-efb47b0d",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 131473054,
        "ts": "2026-12-06T13:15:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x47346c26456d37c5e88744cb73d7e5cc43230087",
        "name": "The Miner",
        "symbol": "Miner",
        "deployer": "0x378447d1bc980ff876557e4debebc99a050b73d9",
        "block": 131472518,
        "ts": "2026-12-06T13:14:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2fed5b7c913d8e4270eb3cbca13be6458839d0c4",
        "name": "Oddkin",
        "symbol": "ODDKIN",
        "deployer": "0x757562992a28438fc84a9fd9e00e7128c593600a",
        "block": 131472237,
        "ts": "2026-12-06T13:14:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6abcfc2e9e09e66400f6b9c0c7822d69ae56a93a",
        "name": "Daisy3",
        "symbol": "Daisy3Symbol",
        "deployer": "0x21f2d99bc592e250bcd14ccd7f853fb3d62d2b3a",
        "block": 131472173,
        "ts": "2026-12-06T13:14:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x57298f2dc8ecab33e2a64970b390ad0360c25346",
        "name": "Gomble Skulls",
        "symbol": "gombleskull",
        "deployer": "0x7ec3527ffe3dab85303581865be820882ac97d0e",
        "block": 131471575,
        "ts": "2026-12-06T13:12:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbdb9ec4844115bbb5474472cb314e65fda617777",
        "name": "White Girl ETF",
        "symbol": "白女ETF",
        "deployer": "0xbbe076844ad4d976806a346e82bdb380b53d5f24",
        "block": 131471526,
        "ts": "2026-12-06T13:12:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4275886641d966205c700b5198cc89e279100e29",
        "name": "MoonPaw",
        "symbol": "MPAW",
        "deployer": "0x0b674d1255f507751ab68412a6afe428f9943877",
        "block": 131471324,
        "ts": "2026-12-06T13:12:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9c615c778b7cf64ceecf4883a318c808dffc0c5f",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x9e975d3024b9551e28245b4cec92e4deb1a5fb64",
        "block": 131471245,
        "ts": "2026-12-06T13:12:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x915dbb2bda2b7781f4710915f67c65358c8cb672",
        "name": "SQLANA",
        "symbol": "SQL",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 131471145,
        "ts": "2026-12-06T13:12:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaa5ed38c90da85f4ed437fdb6790d4ea72d7a016",
        "name": "Chop HEY",
        "symbol": "chHEY",
        "deployer": "0xc1913b388e133ff7466e965f73ae493c633201ec",
        "block": 131470995,
        "ts": "2026-12-06T13:11:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x104d8f490916146f9654d161892edcc718410000",
        "name": "Orbit",
        "symbol": "ORBIT",
        "deployer": "0xd738e043baf3ad66c9b1d2f5d189943c5a6fc75a",
        "block": 131470860,
        "ts": "2026-12-06T13:11:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x444085efd5494629e40f79a342adbd67330327f9",
        "name": "Cow Aero CASHCAT-WETH",
        "symbol": "cowAeroCASHCAT-WETH",
        "deployer": "0x1ac065f90ed2c3603e06dc20775b73ea821f2fa7",
        "block": 131470723,
        "ts": "2026-12-06T13:11:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8cbb0b3a31075dba01a5b5d2dfa849f7c639b14c",
        "name": "Reward Cow Aero CASHCAT-WETH",
        "symbol": "rcowAeroCASHCAT-WETH",
        "deployer": "0x1ac065f90ed2c3603e06dc20775b73ea821f2fa7",
        "block": 131470723,
        "ts": "2026-12-06T13:11:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9025139cf057cb395c80b7da74204a402895a164",
        "name": "Panther Elixir",
        "symbol": "PELIXIR",
        "deployer": "0x6e18b20e8b7f682ec4e562fabbe890eba172ccd8",
        "block": 131470549,
        "ts": "2026-12-06T13:11:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8697bb63743678640710b1270e98772a29642b3c",
        "name": "Volatile AMM - WETH/UP",
        "symbol": "vAMM-WETH/UP",
        "deployer": "0x4da6fa436965c02fd72088e95eb84038ebc299aa",
        "block": 131470514,
        "ts": "2026-12-06T13:11:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x21c850a18580af2d378275cb26db94fd0cfe9bc1",
        "name": "p=nis",
        "symbol": "P=NIS",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 131469920,
        "ts": "2026-12-06T13:09:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2477563e0dd45b8df7b931b0d88dc4fd054363cf",
        "name": "GROWBLOCKS RALLY Cards",
        "symbol": "GBRALLY",
        "deployer": "0x62c749fcff5ab757ea3010a919d1ae0b30759650",
        "block": 131469450,
        "ts": "2026-12-06T13:09:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd6b2b1cc5a57ef20d5d7512e0a689ebabaf54755",
        "name": "POPCAT",
        "symbol": "POPCAT",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 131469246,
        "ts": "2026-12-06T13:08:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8b9e28fb44d2ec6febd001337c793d49730d7777",
        "name": "カリメロ",
        "symbol": "CALIMERO",
        "deployer": "0x38a60de2dd8937c3a016878e56ba3a74a885f99f",
        "block": 131468941,
        "ts": "2026-12-06T13:08:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9b4d3299e71c4f5dcb5293aaecd4423e62e6dcf6",
        "name": "Blip",
        "symbol": "Blip",
        "deployer": "0xc31f3bcfe22f58f7798b56e8b7ebaf23c3541172",
        "block": 131468881,
        "ts": "2026-12-06T13:08:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xddcc402b1c12dabbd36054c58ee5524d10a34b97",
        "name": "FullRange-USDG-GLDBRG-10000-0",
        "symbol": "FullRange-USDG-GLDBRG-10000-0",
        "deployer": "0xfdf1bff1850f05641075588e380622d25774a7ec",
        "block": 131468746,
        "ts": "2026-12-06T13:07:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd870f5cb4810dd54a46380dbc74f12216d39c2b1",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xd7ec4f0607ac6fa9182d190fdc51e1b26176aa65",
        "block": 131468551,
        "ts": "2026-12-06T13:07:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xefe663a66ca33fe4f72e0b6813c043145c2b2c6f",
        "name": "Quantum Intelligence",
        "symbol": "QI",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 131468421,
        "ts": "2026-12-06T13:07:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x36531e93462fbdf7cf5f5883871da330e4972fb8",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x69d735ccae50334d3f5c4b13e2522da0e7a29d1e",
        "block": 131468252,
        "ts": "2026-12-06T13:06:59.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
