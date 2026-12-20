/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-20T17:55:00.000Z",
    "opened_at": "2026-12-20T16:55:00.000Z",
    "window_hours": 1,
    "head_block": 142760835,
    "start_block": 142730468,
    "blocks_scanned": 30367,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 243,
    "unnamed_contracts": 4,
    "via_factory": 232,
    "no_receipt": 0,
    "candidates": 247,
    "mint_events": 9371,
    "deployers": 173,
    "roots": 369,
    "cleared_multiple": 259,
    "failed_gates": 259,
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
        "root": "usdg",
        "launches": 18,
        "deployers": 12,
        "baseline_share": 0.0203,
        "multiple": 3.6,
        "state": "BELOW",
        "reason": "usdg: 3.6x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 17,
        "deployers": 15,
        "baseline_share": 0.0509,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "uniswap: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0424,
        "multiple": 1,
        "state": "BELOW",
        "reason": "uni: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "fake",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 61.7,
        "state": "THIN",
        "reason": "fake: 1 deployers < 6 required"
      },
      {
        "root": "robinhood",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0513,
        "multiple": 0.5,
        "state": "BELOW",
        "reason": "robinhood: 0.5x over baseline < 6.0x required"
      },
      {
        "root": "bucket",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0036,
        "multiple": 5.7,
        "state": "BELOW",
        "reason": "bucket: 5.7x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0167,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "positions: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 1,
        "state": "BELOW",
        "reason": "nft: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "avocado",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 41.2,
        "state": "THIN",
        "reason": "avocado: 4 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 41.2,
        "state": "THIN",
        "reason": "ghood: 4 launches < 5 required"
      },
      {
        "root": "niseai",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 41.2,
        "state": "THIN",
        "reason": "niseai: 4 launches < 5 required"
      },
      {
        "root": "nisemonoai",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 41.2,
        "state": "THIN",
        "reason": "nisemonoai: 4 launches < 5 required"
      },
      {
        "root": "quantum",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0014,
        "multiple": 11.8,
        "state": "THIN",
        "reason": "quantum: 4 launches < 5 required"
      },
      {
        "root": "cow",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0072,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "cow: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "ai",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0081,
        "multiple": 2,
        "state": "BELOW",
        "reason": "ai: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "santa",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 30.9,
        "state": "THIN",
        "reason": "santa: 3 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0025,
        "multiple": 4.9,
        "state": "BELOW",
        "reason": "brownfi: 4.9x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0027,
        "multiple": 4.6,
        "state": "BELOW",
        "reason": "bf: 4.6x over baseline < 6.0x required"
      },
      {
        "root": "chop",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0041,
        "multiple": 3,
        "state": "BELOW",
        "reason": "chop: 3.0x over baseline < 6.0x required"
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
        "root": "amm",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0062,
        "multiple": 2,
        "state": "BELOW",
        "reason": "amm: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0069,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "staked: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "weth: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0083,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "volatile: 1.5x over baseline < 6.0x required"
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
        "root": "abe",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "abe: 2 launches < 5 required"
      },
      {
        "root": "avocadocoin",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "avocadocoin: 2 launches < 5 required"
      },
      {
        "root": "banks",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "banks: 2 launches < 5 required"
      },
      {
        "root": "camelet",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "camelet: 2 launches < 5 required"
      },
      {
        "root": "currency",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "currency: 2 launches < 5 required"
      },
      {
        "root": "floki",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "floki: 2 launches < 5 required"
      },
      {
        "root": "flokimas",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "flokimas: 2 launches < 5 required"
      },
      {
        "root": "forgetoor",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "forgetoor: 2 launches < 5 required"
      },
      {
        "root": "ftoor",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "ftoor: 2 launches < 5 required"
      },
      {
        "root": "ikuzo",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "ikuzo: 2 launches < 5 required"
      },
      {
        "root": "loft",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "loft: 2 launches < 5 required"
      },
      {
        "root": "marg",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "marg: 2 launches < 5 required"
      },
      {
        "root": "noda",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "noda: 2 launches < 5 required"
      },
      {
        "root": "nodara",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "nodara: 2 launches < 5 required"
      },
      {
        "root": "nova",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "nova: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x530ffc1eeb54c5ae25a4944d3cea55cc32e91364",
        "name": "agenthoodcc",
        "symbol": "AGENTHOOD",
        "deployer": "0x7c375294ae1fc7ec156de87180ed6ee5e01a2bca",
        "block": 142760662,
        "ts": "2026-12-20T17:54:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7d03a4a28102e02d30b5d1e81ed050b1444e7777",
        "name": "Simulations.Run",
        "symbol": "SIMULATIONS",
        "deployer": "0x21853863aeec000ebfa52e46b366fdf2ac02ca6b",
        "block": 142760462,
        "ts": "2026-12-20T17:54:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xce000106498c9b2e3cf84a937e2ecef724162aab",
        "name": "ROSTR: Legends Genesis",
        "symbol": "ROSTR",
        "deployer": "0xd389e3272be2dd07aca708dd4055d7d5c2f94883",
        "block": 142760457,
        "ts": "2026-12-20T17:54:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbd13c607777ea2868ef46ef1bf4cb5a062375047",
        "name": "Borro.Markets",
        "symbol": "BORRO",
        "deployer": "0xa4eaa8f2525f12328cc6a6c7df55d776996c456a",
        "block": 142760421,
        "ts": "2026-12-20T17:54:12.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc96591de59a62246fff2ab15f95370d488e863fa",
        "name": "Fatty Dog",
        "symbol": "DOG",
        "deployer": "0x01fe004d770b24ebfe771e37090addf75183b065",
        "block": 142760055,
        "ts": "2026-12-20T17:53:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6b61c284de16544646b94323b195ce7ecfc034da",
        "name": "NisemonoAI Official",
        "symbol": "NISEAI",
        "deployer": "0xb911b20d01f69baa3dcd07582d064c48d236c80d",
        "block": 142760034,
        "ts": "2026-12-20T17:53:26.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xafc0aff1573fd750871eb07c8d5a4017e41e3e17",
        "name": "Sakura",
        "symbol": "SAKURA",
        "deployer": "0xa98093f4cb836f0a77db71f3851011af0e98bdd2",
        "block": 142759949,
        "ts": "2026-12-20T17:53:15.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x9a6586917e08c2d84a4bfeb8bb8355462cb01e18",
        "name": "Gubby",
        "symbol": "GUBBY",
        "deployer": "0xddf89499730e90469a4f3f8c18d5c8e3ba980d85",
        "block": 142759681,
        "ts": "2026-12-20T17:52:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3d5b5d72e3a6217b518089e4fcf61786fb67abfe",
        "name": "NisemonoAI Official",
        "symbol": "NISEAI",
        "deployer": "0x666468b987b6ca97d56223a7388a0d386ef80555",
        "block": 142759509,
        "ts": "2026-12-20T17:52:24.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4295688e1ff65ed089ed8ad95f139f19545b856e",
        "name": "Chop GHOOD",
        "symbol": "chGHOOD",
        "deployer": "0x068d498856a6834136f6f8b0ccd0e5d400849aed",
        "block": 142759480,
        "ts": "2026-12-20T17:52:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9971c2abc4d5c877860d6d13e8545a5df1247777",
        "name": "Floki Santa",
        "symbol": "FLOKIMAS",
        "deployer": "0x980b9bb5b3163638e0a35f8f26ff40547b16e2a9",
        "block": 142759251,
        "ts": "2026-12-20T17:51:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5fc5360d0400a0fd4f2af552add042d716f1d168",
        "name": "Global Dollar",
        "symbol": "USDG",
        "deployer": "0xcf96d0232cefb7b9476ba37b3b698875a796e80f",
        "block": 142759113,
        "ts": "2026-12-20T17:51:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x17e43a2761b6e19d726c3f0b015b2952e77c7777",
        "name": "MARG",
        "symbol": "MARG",
        "deployer": "0xe26a8a93a803f6dcc9355da3beac69d733ddfd5d",
        "block": 142759083,
        "ts": "2026-12-20T17:51:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x14c49e6118f46525de9ab41a51cbaa3c6ebf181d",
        "name": "Rare Friends Generations",
        "symbol": "GENERATIONS",
        "deployer": "0x511808449be470efaf4131838b2d4998500a6f72",
        "block": 142759027,
        "ts": "2026-12-20T17:51:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa9270fdcaace906a54003966b6dd40028af897ed",
        "name": "MARG",
        "symbol": "MARG",
        "deployer": "0xe009f787ec4a5e1be537ea9dd479e32852eae423",
        "block": 142759010,
        "ts": "2026-12-20T17:51:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2e35f0951cffaf89eb9adde94c60475e3745cc15",
        "name": "Cow Uniswap Robinhood USDG-GLD",
        "symbol": "cowUniswapRobinhoodUSDG-GLD",
        "deployer": "0xed52be44017ddb45e44127444932d65940ae2418",
        "block": 142758751,
        "ts": "2026-12-20T17:50:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x03b023542f20b0ff3b36c6091a3960daf1a29a3f",
        "name": "Reward Cow Uniswap Robinhood USDG-GLD",
        "symbol": "rcowUniswapRobinhoodUSDG-GLD",
        "deployer": "0xed52be44017ddb45e44127444932d65940ae2418",
        "block": 142758751,
        "ts": "2026-12-20T17:50:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5f813dd5b38cb6c864b53a6c9164efd882973b1d",
        "name": "DoSanPepe",
        "symbol": "DSP",
        "deployer": "0xf5e57ec9544186473df866003394624a088614da",
        "block": 142758736,
        "ts": "2026-12-20T17:50:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1f0302604e594d7e24d93b5a0235caf79d9c0e6a",
        "name": "Floki Santa",
        "symbol": "FLOKIMAS",
        "deployer": "0x05a6dd18d4e536c904f72a33e976ad7705551021",
        "block": 142758725,
        "ts": "2026-12-20T17:50:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb8e77a2e7a636a61d9697fa79dc5e5253563ca37",
        "name": "NisemonoAI Official",
        "symbol": "NISEAI",
        "deployer": "0xae803cc6aaa2f7fd9c05522d6afe70d97dce7e12",
        "block": 142758524,
        "ts": "2026-12-20T17:50:28.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x88ad8ddf1e3898412146a534538d418c6f8a9062",
        "name": "STANDARD",
        "symbol": "STANDARD",
        "deployer": "0x9dd1be57df8ff363629d7301211dd9dd5d30c466",
        "block": 142758084,
        "ts": "2026-12-20T17:49:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x87086329b677c94df4da5dfe9a8da90c73c535bf",
        "name": "Volatile AMM - UP/USDG",
        "symbol": "vAMM-UP/USDG",
        "deployer": "0x3a06a6a45cbc2bae7390262848af20d02ccdb62d",
        "block": 142757868,
        "ts": "2026-12-20T17:49:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc27e13051340f51cf7ee281e3daf57e5e18fcef7",
        "name": "Giga Volatile AMM - evaUSDC/RVH",
        "symbol": "GIGA-vAMM-evaUSDC/RVH",
        "deployer": "0x3a06a6a45cbc2bae7390262848af20d02ccdb62d",
        "block": 142757719,
        "ts": "2026-12-20T17:48:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5c1dad318547884dbf5540ed7a839cbbf5db1e18",
        "name": "Clarus the Dogcow",
        "symbol": "CLARUS",
        "deployer": "0x07066f4394c4bdfa15bb01712b8c7fc387aaea4e",
        "block": 142757670,
        "ts": "2026-12-20T17:48:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4ad66385bcf49cf754c0c6bd5a2b07b2516cd397",
        "name": "getshiftfun",
        "symbol": "SHIFT",
        "deployer": "0x06400386b158d4edf4f7aa4f25f9ca1dc25459b7",
        "block": 142757628,
        "ts": "2026-12-20T17:48:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2274919945663512082e3c11c161312c03dbc328",
        "name": "Avocado",
        "symbol": "Avocado",
        "deployer": "0xe009f787ec4a5e1be537ea9dd479e32852eae423",
        "block": 142757025,
        "ts": "2026-12-20T17:47:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x80168ca6a32e4f8c853fb350d8faf8e982b3eba3",
        "name": "GearVault",
        "symbol": "GEAR",
        "deployer": "0xe0fa7a32e0b7e72ab372660fc22a9ed757047306",
        "block": 142756953,
        "ts": "2026-12-20T17:47:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4f5976fd04188e7eaa03c67ffd40d18e82b702c7",
        "name": "Predictor-3a9c58a1",
        "symbol": "PRD-3a9c58a1",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 142756803,
        "ts": "2026-12-20T17:47:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1f6cfdf109a2d6e00b9476dc1758e7093acbca13",
        "name": "Counterparty-3a9c58a1",
        "symbol": "CTR-3a9c58a1",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 142756803,
        "ts": "2026-12-20T17:47:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xffd0e6216e618e119d79fd19a294c73c69d8b654",
        "name": "WIF AI SLOP",
        "symbol": "wifaislop",
        "deployer": "0x9f358c9359efd052b8316e75052718a6f47564c2",
        "block": 142756088,
        "ts": "2026-12-20T17:45:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb4154293d2ba2238b438743d000188aa0b2e8a8d",
        "name": "ARC Pulse",
        "symbol": "PULSE",
        "deployer": "0x89189c84dc95d0520aeec9c8cf3ba5b9d42611d0",
        "block": 142755221,
        "ts": "2026-12-20T17:44:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xccecf0cdb45618f951f4d60d7ab210b40e057777",
        "name": "Starship Flight",
        "symbol": "SF16",
        "deployer": "0x7485fbfd99993dab4c9964f53791e40d14253c97",
        "block": 142755183,
        "ts": "2026-12-20T17:43:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2dba3600c73801edf79f1628d4c9fd8ed37736a9",
        "name": "ORACLE2027",
        "symbol": "6666",
        "deployer": "0x2987ee411192f3ac88e25608e4702ae74fbf1cdc",
        "block": 142755049,
        "ts": "2026-12-20T17:43:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x566b5f861fe187027a3f443300890cc96fd51e18",
        "name": "/btw",
        "symbol": "BTW",
        "deployer": "0xf7093908040391c187f7644c4e42f7fe6f76cc88",
        "block": 142754698,
        "ts": "2026-12-20T17:43:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x76435832a934c5e9461f8069c67f5bda021e3272",
        "name": "AGGIE",
        "symbol": "AGGIE",
        "deployer": "0x38a15ba9d0ca84c88eb82607570161f8a35ae618",
        "block": 142754460,
        "ts": "2026-12-20T17:42:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc75cf1d378eaec505bd053ace973aa31425c3e0f",
        "name": "troyaagent",
        "symbol": "TROYAAGENT",
        "deployer": "0x18ec181cd40ba8825256757029e6d887a17d7439",
        "block": 142754429,
        "ts": "2026-12-20T17:42:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc17a287e0d47bb8a0ac47b392543b41695fae0ab",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x6b13cb9ebf392cd1839c2aa8bf531983e59cfe72",
        "block": 142754302,
        "ts": "2026-12-20T17:42:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x59c89fe8e8309b3d57823069e11effc7fb924bea",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xb2e96780cd36ba498e74f621ba2690460eb5618e",
        "block": 142753414,
        "ts": "2026-12-20T17:40:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe4fab1c185cd67566fa9e83313a6050945ca7282",
        "name": "PIXELS  PUDGY",
        "symbol": "PP",
        "deployer": "0xbf03738655e58a95033ac31f97f048e0afdd36e2",
        "block": 142753042,
        "ts": "2026-12-20T17:39:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd881830feafb6ffc3a1d5ca26ed73ad02cdb9a42",
        "name": "Crack",
        "symbol": "CRACK",
        "deployer": "0x927b429b8ef1110b7fb3e9842fd135d0f2dc7cc5",
        "block": 142752926,
        "ts": "2026-12-20T17:39:34.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
