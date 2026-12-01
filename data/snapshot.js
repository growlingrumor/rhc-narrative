/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-01T21:40:50.000Z",
    "opened_at": "2026-12-01T20:40:50.000Z",
    "window_hours": 1,
    "head_block": 127659642,
    "start_block": 127625551,
    "blocks_scanned": 34091,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 327,
    "unnamed_contracts": 0,
    "via_factory": 320,
    "no_receipt": 0,
    "candidates": 327,
    "mint_events": 166693,
    "deployers": 164,
    "roots": 499,
    "cleared_multiple": 351,
    "failed_gates": 349,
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
      "sheep-sheepcoin"
    ],
    "top": null,
    "rows": [
      {
        "root": "sheep",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 45.9,
        "state": "MERGED",
        "reason": "sheep + sheepcoin co-occur 100%, merged to sheep-sheepcoin"
      },
      {
        "root": "sheepcoin",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 45.9,
        "state": "MERGED",
        "reason": "sheep + sheepcoin co-occur 100%, merged to sheep-sheepcoin"
      },
      {
        "root": "robinhood",
        "launches": 24,
        "deployers": 10,
        "baseline_share": 0.0513,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "robinhood: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 13,
        "deployers": 9,
        "baseline_share": 0.0201,
        "multiple": 2,
        "state": "BELOW",
        "reason": "nft: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "nvda",
        "launches": 9,
        "deployers": 3,
        "baseline_share": 0.0024,
        "multiple": 11.5,
        "state": "THIN",
        "reason": "nvda: 3 deployers < 6 required"
      },
      {
        "root": "usdg",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0203,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "usdg: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 8,
        "deployers": 7,
        "baseline_share": 0.0509,
        "multiple": 0.5,
        "state": "BELOW",
        "reason": "uniswap: 0.5x over baseline < 6.0x required"
      },
      {
        "root": "some",
        "launches": 6,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 45.9,
        "state": "THIN",
        "reason": "some: 4 deployers < 6 required"
      },
      {
        "root": "rh",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0036,
        "multiple": 5.1,
        "state": "BELOW",
        "reason": "rh: 5.1x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0167,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "positions: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "layerbank",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0053,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "layerbank: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0069,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "staked: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0424,
        "multiple": 0.3,
        "state": "BELOW",
        "reason": "uni: 0.3x over baseline < 6.0x required"
      },
      {
        "root": "hast",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.9,
        "state": "THIN",
        "reason": "hast: 3 launches < 5 required"
      },
      {
        "root": "rats",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.9,
        "state": "THIN",
        "reason": "rats: 3 launches < 5 required"
      },
      {
        "root": "wagies",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 22.9,
        "state": "THIN",
        "reason": "wagies: 3 launches < 5 required"
      },
      {
        "root": "wolf",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 22.9,
        "state": "THIN",
        "reason": "wolf: 3 launches < 5 required"
      },
      {
        "root": "wolfcoin",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 22.9,
        "state": "THIN",
        "reason": "wolfcoin: 3 launches < 5 required"
      },
      {
        "root": "exchange",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 18.3,
        "state": "THIN",
        "reason": "exchange: 3 launches < 5 required"
      },
      {
        "root": "street",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0009,
        "multiple": 10.2,
        "state": "THIN",
        "reason": "street: 3 launches < 5 required"
      },
      {
        "root": "technology",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.001,
        "multiple": 9.2,
        "state": "THIN",
        "reason": "technology: 3 launches < 5 required"
      },
      {
        "root": "robin",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0017,
        "multiple": 5.4,
        "state": "BELOW",
        "reason": "robin: 5.4x over baseline < 6.0x required"
      },
      {
        "root": "ramses",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0068,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "ramses: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "weth: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0083,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "volatile: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "aetheryn",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 15.3,
        "state": "THIN",
        "reason": "aetheryn: 2 launches < 5 required"
      },
      {
        "root": "afc",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 15.3,
        "state": "THIN",
        "reason": "afc: 2 launches < 5 required"
      },
      {
        "root": "ball",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 15.3,
        "state": "THIN",
        "reason": "ball: 2 launches < 5 required"
      },
      {
        "root": "claudia",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 15.3,
        "state": "THIN",
        "reason": "claudia: 2 launches < 5 required"
      },
      {
        "root": "dcty",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 15.3,
        "state": "THIN",
        "reason": "dcty: 2 launches < 5 required"
      },
      {
        "root": "fcd",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 15.3,
        "state": "THIN",
        "reason": "fcd: 2 launches < 5 required"
      },
      {
        "root": "feed",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 15.3,
        "state": "THIN",
        "reason": "feed: 2 launches < 5 required"
      },
      {
        "root": "fire",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 15.3,
        "state": "THIN",
        "reason": "fire: 2 launches < 5 required"
      },
      {
        "root": "hooja",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 15.3,
        "state": "THIN",
        "reason": "hooja: 2 launches < 5 required"
      },
      {
        "root": "lien",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 15.3,
        "state": "THIN",
        "reason": "lien: 2 launches < 5 required"
      },
      {
        "root": "mines",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 15.3,
        "state": "THIN",
        "reason": "mines: 2 launches < 5 required"
      },
      {
        "root": "mongodb",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 15.3,
        "state": "THIN",
        "reason": "mongodb: 2 launches < 5 required"
      },
      {
        "root": "note",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 15.3,
        "state": "THIN",
        "reason": "note: 2 launches < 5 required"
      },
      {
        "root": "pf",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 15.3,
        "state": "THIN",
        "reason": "pf: 2 launches < 5 required"
      },
      {
        "root": "price",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 15.3,
        "state": "THIN",
        "reason": "price: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xb532f26b9ddac0c3593b452682a68753fbf71e18",
        "name": "NVDA Doge",
        "symbol": "NVDGE",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 127658868,
        "ts": "2026-12-01T21:39:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe56f8fb67ea18f0ec2e3555b2694d70b40ab7777",
        "name": "Cleudia",
        "symbol": "CLEUDIA",
        "deployer": "0xe26a8a93a803f6dcc9355da3beac69d733ddfd5d",
        "block": 127658707,
        "ts": "2026-12-01T21:39:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x696bd01fcaa8cc8ea747b76cb409c9f809077777",
        "name": "Claudia",
        "symbol": "CLAUDIA",
        "deployer": "0xd268015207f2c8c1aa688d7458b03cbda5237c61",
        "block": 127658192,
        "ts": "2026-12-01T21:38:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd77d01e06256c67179932b8be7104904afc24e01",
        "name": "Sheepcoin",
        "symbol": "SHEEP",
        "deployer": "0x882dfbd61b8ace34c5fe887687448d7779c0d781",
        "block": 127658151,
        "ts": "2026-12-01T21:38:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x19993b3cf15c1055063468eb932f5e335a7526ea",
        "name": "memecoin",
        "symbol": "MEME",
        "deployer": "0x4e2bd87ec828601cedaee948d61f64c0a2673b84",
        "block": 127658080,
        "ts": "2026-12-01T21:38:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x29d51b9b86e7f872e69e94df980d964f4a27cd84",
        "name": "Attesta",
        "symbol": "ATTESTA",
        "deployer": "0x908e669dc6c838c11e469704b5997323dc0c8788",
        "block": 127657876,
        "ts": "2026-12-01T21:37:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4a35a5ec2a50a4d2957b2f2366e017f526cab318",
        "name": "Foundry Compute Dollar",
        "symbol": "USDF",
        "deployer": "0xc1f3547241fe1bc7cb4fb943c67ef5d0263da352",
        "block": 127657763,
        "ts": "2026-12-01T21:37:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x89deccf64e2fbba7ae6ce54c8a5161bfcb055164",
        "name": "The Black Bull 1x Long",
        "symbol": "ANSEM",
        "deployer": "0x7c4f9dfb2920aa66de38eee57b9fc5a949d787aa",
        "block": 127657545,
        "ts": "2026-12-01T21:37:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xed333c3c8f342eba5f2ff73a6d8938a0ed870087",
        "name": "PF Changs",
        "symbol": "PF",
        "deployer": "0x000ece0e598f89c0c567f652e2ab48d6edac7bf6",
        "block": 127657536,
        "ts": "2026-12-01T21:37:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0717c58dc5929bb6d704d68d3339e91d36e7d879",
        "name": "FullRange-TTWO-DCTY-10000-0",
        "symbol": "FullRange-TTWO-DCTY-10000-0",
        "deployer": "0xfbce537fa9841034ad1fd5708a4c8b7fe1436b60",
        "block": 127657377,
        "ts": "2026-12-01T21:36:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x87086329b677c94df4da5dfe9a8da90c73c535bf",
        "name": "Volatile AMM - UP/USDG",
        "symbol": "vAMM-UP/USDG",
        "deployer": "0x4da6fa436965c02fd72088e95eb84038ebc299aa",
        "block": 127656453,
        "ts": "2026-12-01T21:35:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1edf4648106c5c376266fca47e87a0053e49bb20",
        "name": "PonsID",
        "symbol": "PID",
        "deployer": "0x73ec8f27d8d08f7b223612449ba53b0c081b06f0",
        "block": 127655928,
        "ts": "2026-12-01T21:34:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa10c3308aaf77c74b610535e247e04a6fd1a7777",
        "name": "Super Thick Oversized Natural Knockers",
        "symbol": "STONK",
        "deployer": "0x21853863aeec000ebfa52e46b366fdf2ac02ca6b",
        "block": 127655034,
        "ts": "2026-12-01T21:32:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x55f2a9d3dee704cd51bbc20c7a45db8fe7723813",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x1db9c4b0fe53407ab261f67ce1fb53b9b92d0958",
        "block": 127654980,
        "ts": "2026-12-01T21:32:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x12e53e58d25ae623d6bf730c759613c73e656968",
        "name": "Rat Wardens",
        "symbol": "RATWA",
        "deployer": "0x39b725a5e58b62e66f3a5473e50fc091a2323c55",
        "block": 127654958,
        "ts": "2026-12-01T21:32:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc21df1bb620ebe7f5ae0144df50de28ce0d47ae7",
        "name": "GMCards",
        "symbol": "GM",
        "deployer": "0xd465496741c1f799e202acc0a6f8f01794a6e14a",
        "block": 127654932,
        "ts": "2026-12-01T21:32:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe4f6a7b4147675e9c041179b8ddfd6fe9abb2029",
        "name": "Sakura Inu",
        "symbol": "SI",
        "deployer": "0x1db9c4b0fe53407ab261f67ce1fb53b9b92d0958",
        "block": 127654833,
        "ts": "2026-12-01T21:32:22.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x0a126eea3c111ae5fa56637579f9cf4fcf4e8631",
        "name": "Runcheck Prisma",
        "symbol": "RCPR",
        "deployer": "0x67c588abf725fb246e347fe07cb77f32dfdc09c2",
        "block": 127654797,
        "ts": "2026-12-01T21:32:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc41b0b189eef09536a3cbafcc58c1e9f20b6904a",
        "name": "Reside copy 11",
        "symbol": "RESIDE",
        "deployer": "0x1d3935978646726443cbb85bc4be6a2e8d11733b",
        "block": 127654759,
        "ts": "2026-12-01T21:32:15.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x761166e11ec050f42f1d40ce8e7c3b5b90749e48",
        "name": "SHIESTY Ghosts",
        "symbol": "GHOST",
        "deployer": "0x123901a6e8119670c66014ff85e8eb1dca7a083b",
        "block": 127654501,
        "ts": "2026-12-01T21:31:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa5b52bbd467d86a02bfa083a7545408b0b808591",
        "name": "Sheepcoin",
        "symbol": "SHEEP",
        "deployer": "0x3c23b07faba2c01de07e44fa265a0e83b0b72e87",
        "block": 127654458,
        "ts": "2026-12-01T21:31:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb5bf3d2e181b95a0b4ba1cca7ba9b4ae5abf3e2e",
        "name": "Wolfcoin",
        "symbol": "WOLF",
        "deployer": "0xefc637680a35327439379bb6c2b80033f5bee870",
        "block": 127654217,
        "ts": "2026-12-01T21:31:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x565d24485e24219be36f7d8c67aae4aaf1081524",
        "name": "ROPECUTTER",
        "symbol": "ROPEC",
        "deployer": "0x39b725a5e58b62e66f3a5473e50fc091a2323c55",
        "block": 127653590,
        "ts": "2026-12-01T21:30:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x03dfbbe0ac4e7bcdafd08ed41a400326b77d8c80",
        "name": "Johnson & Johnson • Robinhood Token",
        "symbol": "JNJ",
        "deployer": "0x2b94105fff37630f98e1f24811dad588fc5c3a87",
        "block": 127653550,
        "ts": "2026-12-01T21:30:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x40858070814a57fdf33a613ae84fe0a8b4a874f7",
        "name": "syrupUSDG",
        "symbol": "syrupUSDG",
        "deployer": "0x23a1ac7c9233abdacb475f1a7f6c5c7d0405125b",
        "block": 127653488,
        "ts": "2026-12-01T21:30:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x12d2941d4639f9d032fef0e899cb086a7551a1ea",
        "name": "OUTLAWSx",
        "symbol": "Robinhood chain",
        "deployer": "0x2855008c7764fb35fc73407e2091f5de2c577ecf",
        "block": 127653368,
        "ts": "2026-12-01T21:29:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2440a487d69617f167fda54542d35ea7873a1225",
        "name": "Assetha Origins",
        "symbol": "AOS",
        "deployer": "0xc33672a4d3a39a430b25df90d90d95e020c68b14",
        "block": 127653367,
        "ts": "2026-12-01T21:29:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd460ca834be01de27e9606ce9f008d6dec9dad1c",
        "name": "Ribbit",
        "symbol": "RIBBI",
        "deployer": "0x39b725a5e58b62e66f3a5473e50fc091a2323c55",
        "block": 127653336,
        "ts": "2026-12-01T21:29:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd8b33a80a2e2b6889add7d6ea2f77a854e806bdd",
        "name": "Robin Thief",
        "symbol": "Robin Thief",
        "deployer": "0xc33672a4d3a39a430b25df90d90d95e020c68b14",
        "block": 127653106,
        "ts": "2026-12-01T21:29:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x14d24a643bd3aad408a1d007cb13dd3c5c7e6a74",
        "name": "Street Art",
        "symbol": "SET",
        "deployer": "0x39b725a5e58b62e66f3a5473e50fc091a2323c55",
        "block": 127652986,
        "ts": "2026-12-01T21:29:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x539d365b0cef045ae8de38bbe9d5c0e8c93c5801",
        "name": "elysns",
        "symbol": "sdds",
        "deployer": "0x61e433e1986cb1c65e7de8fa04fe9c4917d50536",
        "block": 127652985,
        "ts": "2026-12-01T21:29:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa71015247b8f41eb537cf4510a564023c904b4fe",
        "name": "Claudia",
        "symbol": "CLAUDIA",
        "deployer": "0xa44f62458830f9fccf4e717abd64f540c0164e66",
        "block": 127652714,
        "ts": "2026-12-01T21:28:41.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x80ae680481624c2e4f03c8b8a087141911f26332",
        "name": "Granary Test Index",
        "symbol": "GTIDX",
        "deployer": "0x414657f6828718fd70cffcf2ec9c667a28627f98",
        "block": 127652575,
        "ts": "2026-12-01T21:28:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x903c50abb52da9337f8b4be26d4a5b667b390087",
        "name": "Googoogaga",
        "symbol": "Googoogaga",
        "deployer": "0xd4875af0ae4491868c1ad20c752232a6b54a3568",
        "block": 127652526,
        "ts": "2026-12-01T21:28:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x79cb7f1ea25a68097e6e8ce70e4232a6dd407777",
        "name": "trencher",
        "symbol": "TRENCHER",
        "deployer": "0x09f8b989e9e3bd7dad3eda22645c87cb0b5580ad",
        "block": 127652444,
        "ts": "2026-12-01T21:28:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc3dad2ec9e1f6cdd8c8323991d4380a069180595",
        "name": "stonker",
        "symbol": "stonker",
        "deployer": "0x3a20068089d5481d5a28fdad4c1c54ace3b5a4f6",
        "block": 127652406,
        "ts": "2026-12-01T21:28:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x080268f87555bb60db95622a862f762a9e489a7a",
        "name": "Ghosties RH",
        "symbol": "GR",
        "deployer": "0x39b725a5e58b62e66f3a5473e50fc091a2323c55",
        "block": 127652220,
        "ts": "2026-12-01T21:27:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3d5ca5d4fb8ba7f5e704029953a513705e8b3eff",
        "name": "هذه سارق بن قحـ٪ـبة",
        "symbol": "ETH",
        "deployer": "0x39b725a5e58b62e66f3a5473e50fc091a2323c55",
        "block": 127652195,
        "ts": "2026-12-01T21:27:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd7babdd4276906cd92f248eb1f7aa7f970936919",
        "name": "Aether",
        "symbol": "AETHERCOR",
        "deployer": "0x61be71b9f1170235e8e0fdd6a62787a7d471c1ff",
        "block": 127652161,
        "ts": "2026-12-01T21:27:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa4b3ec499fb48eafb97161bd28df98dd898792ac",
        "name": "Luna Rekt",
        "symbol": "LUNAR",
        "deployer": "0x39b725a5e58b62e66f3a5473e50fc091a2323c55",
        "block": 127651964,
        "ts": "2026-12-01T21:27:23.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
