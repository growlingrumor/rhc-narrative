/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-31T23:47:06.000Z",
    "opened_at": "2026-12-31T22:47:06.000Z",
    "window_hours": 1,
    "head_block": 150821262,
    "start_block": 150794167,
    "blocks_scanned": 27095,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 271,
    "unnamed_contracts": 0,
    "via_factory": 267,
    "no_receipt": 0,
    "candidates": 271,
    "mint_events": 8446,
    "deployers": 158,
    "roots": 381,
    "cleared_multiple": 261,
    "failed_gates": 261,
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
        "root": "robinhood",
        "launches": 16,
        "deployers": 10,
        "baseline_share": 0.0513,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "robinhood: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "obtc",
        "launches": 8,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 73.8,
        "state": "THIN",
        "reason": "obtc: 5 deployers < 6 required"
      },
      {
        "root": "uniswap",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0509,
        "multiple": 0.5,
        "state": "BELOW",
        "reason": "uniswap: 0.5x over baseline < 6.0x required"
      },
      {
        "root": "pause",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 46.1,
        "state": "THIN",
        "reason": "pause: 5 deployers < 6 required"
      },
      {
        "root": "pi",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0008,
        "multiple": 23.1,
        "state": "THIN",
        "reason": "pi: 5 deployers < 6 required"
      },
      {
        "root": "fund",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0029,
        "multiple": 6.4,
        "state": "THIN",
        "reason": "fund: 1 deployers < 6 required"
      },
      {
        "root": "dog",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0058,
        "multiple": 3.2,
        "state": "BELOW",
        "reason": "dog: 3.2x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0203,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "usdg: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0424,
        "multiple": 0.4,
        "state": "BELOW",
        "reason": "uni: 0.4x over baseline < 6.0x required"
      },
      {
        "root": "clock",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 36.9,
        "state": "THIN",
        "reason": "clock: 4 launches < 5 required"
      },
      {
        "root": "mathman",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 36.9,
        "state": "THIN",
        "reason": "mathman: 4 launches < 5 required"
      },
      {
        "root": "recursive",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 36.9,
        "state": "THIN",
        "reason": "recursive: 4 launches < 5 required"
      },
      {
        "root": "sat",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 36.9,
        "state": "THIN",
        "reason": "sat: 4 launches < 5 required"
      },
      {
        "root": "rush",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.001,
        "multiple": 14.8,
        "state": "THIN",
        "reason": "rush: 4 launches < 5 required"
      },
      {
        "root": "oil",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.003,
        "multiple": 4.9,
        "state": "BELOW",
        "reason": "oil: 4.9x over baseline < 6.0x required"
      },
      {
        "root": "layerbank",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0053,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "layerbank: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "aero: 2.6x over baseline < 6.0x required"
      },
      {
        "root": "ai",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0081,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "ai: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "positions: 0.9x over baseline < 6.0x required"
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
        "root": "ajax",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "ajax: 3 launches < 5 required"
      },
      {
        "root": "colony",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "colony: 3 launches < 5 required"
      },
      {
        "root": "engine",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "engine: 3 launches < 5 required"
      },
      {
        "root": "gai",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "gai: 3 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "ghood: 3 launches < 5 required"
      },
      {
        "root": "hoodcat",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "hoodcat: 3 launches < 5 required"
      },
      {
        "root": "innovation",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "innovation: 3 launches < 5 required"
      },
      {
        "root": "live",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "live: 3 launches < 5 required"
      },
      {
        "root": "miner",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "miner: 3 launches < 5 required"
      },
      {
        "root": "orange",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "orange: 3 launches < 5 required"
      },
      {
        "root": "pace",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "pace: 3 launches < 5 required"
      },
      {
        "root": "poi",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "poi: 3 launches < 5 required"
      },
      {
        "root": "pop",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "pop: 3 launches < 5 required"
      },
      {
        "root": "tart",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "tart: 3 launches < 5 required"
      },
      {
        "root": "goat",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 22.1,
        "state": "THIN",
        "reason": "goat: 3 launches < 5 required"
      },
      {
        "root": "white",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0008,
        "multiple": 13.8,
        "state": "THIN",
        "reason": "white: 3 launches < 5 required"
      },
      {
        "root": "short",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.001,
        "multiple": 11.1,
        "state": "THIN",
        "reason": "short: 3 launches < 5 required"
      },
      {
        "root": "united",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0033,
        "multiple": 3.4,
        "state": "BELOW",
        "reason": "united: 3.4x over baseline < 6.0x required"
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
        "root": "amm",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0062,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "amm: 1.8x over baseline < 6.0x required"
      }
    ],
    "recent": [
      {
        "address": "0xa333516a3d3876daefc6bd590fa7c80ce6e59f33",
        "name": "SHROOM/acc",
        "symbol": "accSHROOM",
        "deployer": "0x6667bb8eaa06ba51cd783af69d4639765f42b4d1",
        "block": 150821175,
        "ts": "2026-12-31T23:46:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdb482810bb054e620cf9c7631c63bc057bd57777",
        "name": "Mathman",
        "symbol": "MATHMAN",
        "deployer": "0xb02804a21a01d37389e259d6a4be3339384d7e2e",
        "block": 150820929,
        "ts": "2026-12-31T23:46:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xca756de7fbf9325414605b1b6794f69bb06f7777",
        "name": "Mathman",
        "symbol": "MATHMAN",
        "deployer": "0x0f99a51fc9f7f2687e11b71be5e1a59a84d338f4",
        "block": 150820879,
        "ts": "2026-12-31T23:46:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x42a3d533d849a4f8f779a5a27a41efa51e0d8cd9",
        "name": "Lovebugs Winter Carnival",
        "symbol": "CARNIVAL",
        "deployer": "0x0b426ed0fd85c78f1826f10e8c3a31f82781cd42",
        "block": 150820746,
        "ts": "2026-12-31T23:45:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfb734f992963a169a5e8d5d7161e3551b99a7777",
        "name": "Mathman",
        "symbol": "MATHMAN",
        "deployer": "0xa9d7d68b0ad77276ecad79e95e9e4fdaf75f3ae6",
        "block": 150820654,
        "ts": "2026-12-31T23:45:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc0d6457c16cc70d6790dd43521c899c87ce02f35",
        "name": "Meta Platforms • Robinhood Token",
        "symbol": "META",
        "deployer": "0x5fba9f0fcb897d1a9ac3510c1b7943a1663c9fd1",
        "block": 150820171,
        "ts": "2026-12-31T23:44:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x26df195c26ee93bc75b5d76b4a6444a7ee9365b8",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xdfcbd9a01a9a13c6bb831f800b87ef9b6320365e",
        "block": 150819508,
        "ts": "2026-12-31T23:43:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x498423ff598fb93bd6152d52c39943580c8fbcba",
        "name": "Open Weight Model",
        "symbol": "OWM",
        "deployer": "0xdfcbd9a01a9a13c6bb831f800b87ef9b6320365e",
        "block": 150819398,
        "ts": "2026-12-31T23:42:59.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x3b427e1a5be1ed4e57eb566668aeb58c8834b43a",
        "name": "AJAX",
        "symbol": "AJAX",
        "deployer": "0xd9c6921d68bb9aeb1537171422dce48718cacd96",
        "block": 150818831,
        "ts": "2026-12-31T23:41:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x96659e7168d73f8bf14f7f5c99dd638e2db8819d",
        "name": "Mars Colony",
        "symbol": "MARS",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 150818550,
        "ts": "2026-12-31T23:40:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa79f5775b0b49e51202c48ddf03f380faa96f641",
        "name": "Giga Positions",
        "symbol": "GIGA-POS",
        "deployer": "0x150f2176d2d214d4d64e57a59a989ab8d83da0b6",
        "block": 150818422,
        "ts": "2026-12-31T23:40:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd3e72a98f0663f30d5ba54cba53a6de553b10825",
        "name": "Cow Aero Robinhood WETH-NVDA",
        "symbol": "cowAeroRobinhoodWETH-NVDA",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 150818277,
        "ts": "2026-12-31T23:40:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x568dda5fc46b0281621def38fb1f5c620eb4c0d5",
        "name": "Reward Cow Aero Robinhood WETH-NVDA",
        "symbol": "rcowAeroRobinhoodWETH-NVDA",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 150818277,
        "ts": "2026-12-31T23:40:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6f8751bebaeeb4838d1160ef2cf5c66ea29a6672",
        "name": "BTC 2027-01-01 51000 C",
        "symbol": "oBTC-20270101-51000C",
        "deployer": "0xcd6d31bd8fb8e4100b9cb916cd9a92d884f58355",
        "block": 150817939,
        "ts": "2026-12-31T23:39:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6068522a27a00b658bf8dd5c6c66d1196bc98f17",
        "name": "BTC 2027-01-01 48000 P",
        "symbol": "oBTC-20270101-48000P",
        "deployer": "0x772890c605342bcd69fc712ac242674156195028",
        "block": 150817920,
        "ts": "2026-12-31T23:39:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x07e6500372203bb2175db0fe9936badaaa817777",
        "name": "NovarisPay",
        "symbol": "Nova",
        "deployer": "0xbe333d89df12bc9a22ee3d8d10e2101caa7653c2",
        "block": 150817456,
        "ts": "2026-12-31T23:38:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xedb31a622dd1c93d12a38cb6e307857bb4fbe864",
        "name": "Pace of Innovation",
        "symbol": "POI",
        "deployer": "0xf7c7969950ea5276df694a4e6f64aeabd0dd569a",
        "block": 150817373,
        "ts": "2026-12-31T23:38:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb950c1c8a34bd5fd255b980be83e001f8913e2f0",
        "name": "AJAX",
        "symbol": "AJAX",
        "deployer": "0x4cd52751111ea44650e40d74fa7bf450d177997a",
        "block": 150817329,
        "ts": "2026-12-31T23:38:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb2a5ccfd2df672e97ff1107e465bfbc392ba2d8e",
        "name": "Aetheryn V3",
        "symbol": "AETH3",
        "deployer": "0x720e54c2de34de691951c5281d8d34437ba306c4",
        "block": 150817247,
        "ts": "2026-12-31T23:38:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x63c12667638f2ae6fc6ae09b43d98ec84a8586ea",
        "name": "Wrapped Staked NET",
        "symbol": "wsNET",
        "deployer": "0xc1fa63bd4189a9c49a30010b6a3ab11194a95842",
        "block": 150817207,
        "ts": "2026-12-31T23:37:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2cb1bf4cc45a53a2f7d7d542f2548085255c0ea7",
        "name": "Pace of Innovation",
        "symbol": "POI",
        "deployer": "0xf7c7969950ea5276df694a4e6f64aeabd0dd569a",
        "block": 150817088,
        "ts": "2026-12-31T23:37:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf9456639e81e68cb04833e159bd8531bd2491e18",
        "name": "Pace of Innovation",
        "symbol": "POI",
        "deployer": "0x84be761546b4bf82e5bebd616a5dd1288f965d56",
        "block": 150817078,
        "ts": "2026-12-31T23:37:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6d0b311f6518ac2f40cf3f9c267d395409937777",
        "name": "Short",
        "symbol": "SHORT",
        "deployer": "0x5d92946a8071948c041b893e2f4cbd87a9f24c05",
        "block": 150816974,
        "ts": "2026-12-31T23:37:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x96f3bb614e86fc76e7c26b00bd7766c957777777",
        "name": "PERC",
        "symbol": "PERC",
        "deployer": "0xb043b10cc3a04187e146332bf9bdfa9f1c1ccae7",
        "block": 150816885,
        "ts": "2026-12-31T23:37:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6350585d3dc1682495120ad0ef5a8aab4e24e8aa",
        "name": "Pixel Dead Air",
        "symbol": "PDAIR",
        "deployer": "0x18dd3c14e34c1bc379f7538068c59160d9f68e25",
        "block": 150816684,
        "ts": "2026-12-31T23:36:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0be10e476b317f0e596d347d765302a5b1cb7777",
        "name": "Bloodline",
        "symbol": "BLOOD",
        "deployer": "0x950050d228e55fdf52d58e112f68d8f047b3d7e4",
        "block": 150816680,
        "ts": "2026-12-31T23:36:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd842e445caa5dd9ed52a139f8bf10cb87e137777",
        "name": "Bloodline",
        "symbol": "BLOOD",
        "deployer": "0xad88592f89673c3c4a60bf07bd612c9da57b7eaf",
        "block": 150816610,
        "ts": "2026-12-31T23:36:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x94022cad6fb7425a66760518448ed5a289977777",
        "name": "AJAX",
        "symbol": "AJAX",
        "deployer": "0x9790d5a8485e81994edc82f21b8f7ecfefb727dd",
        "block": 150816291,
        "ts": "2026-12-31T23:35:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xac56686d22891fa69ecc554554cbec8b5d9cdcb8",
        "name": "BTC 2027-01-01 52000 C",
        "symbol": "oBTC-20270101-52000C",
        "deployer": "0xcd6d31bd8fb8e4100b9cb916cd9a92d884f58355",
        "block": 150816166,
        "ts": "2026-12-31T23:35:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x600513bf10ec829b2886e56e140b840cae497777",
        "name": "Bufo",
        "symbol": "BUFO",
        "deployer": "0x186298ba60228c466d5b9750c2b7e769dcd186c4",
        "block": 150816013,
        "ts": "2026-12-31T23:35:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2c69028488c1501a1ddf59b148f03b77a03b56e7",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xdd52eec2c47d90989f6b484e839128d34146fa86",
        "block": 150815957,
        "ts": "2026-12-31T23:34:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x51cd1f701a1ca72ccb1d7cbdc39835af1b50fa1b",
        "name": "Tether USD",
        "symbol": "USDT",
        "deployer": "0xdd52eec2c47d90989f6b484e839128d34146fa86",
        "block": 150815828,
        "ts": "2026-12-31T23:34:41.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x50f1ab83db5e1a334c9a1328d4a8df95836b89d1",
        "name": "Loffy RH",
        "symbol": "LOFFYRH",
        "deployer": "0xde978b5e836e6362c334a7d943ced329c67c5c10",
        "block": 150815796,
        "ts": "2026-12-31T23:34:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3c7b35c1bd35b13846a8e7b62c096251ad5f0a5f",
        "name": "Predictor-a9b7ac92",
        "symbol": "PRD-a9b7ac92",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 150815469,
        "ts": "2026-12-31T23:33:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6d418c7cfce59a7778d02b55de5e8bfb03a6ad79",
        "name": "Counterparty-a9b7ac92",
        "symbol": "CTR-a9b7ac92",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 150815469,
        "ts": "2026-12-31T23:33:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x684c08b34659fef737c82209db241fba642e55a2",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xc27d376c628250448b98abd1982ff297c85192e2",
        "block": 150815446,
        "ts": "2026-12-31T23:33:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0717c58dc5929bb6d704d68d3339e91d36e7d879",
        "name": "FullRange-TTWO-DCTY-10000-0",
        "symbol": "FullRange-TTWO-DCTY-10000-0",
        "deployer": "0x5b309baae47ec693aa1f168004236826a558b42f",
        "block": 150815225,
        "ts": "2026-12-31T23:33:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdf9efda8e7831278881d7d6a5c130f5579a61e18",
        "name": "inuvation",
        "symbol": "INUVATION",
        "deployer": "0xab83458a0bfa9f19d68d68c54c943b0b1287c182",
        "block": 150815179,
        "ts": "2026-12-31T23:33:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x933566329264a6fca3a7b6971f5064b26cea7777",
        "name": "Self Transmitting Disease",
        "symbol": "STD",
        "deployer": "0xa9d7d68b0ad77276ecad79e95e9e4fdaf75f3ae6",
        "block": 150814315,
        "ts": "2026-12-31T23:30:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x40cc4b913218b16299cd80b41a58c0ea60777777",
        "name": "Recursive Shorthair Intelligence",
        "symbol": "RSI",
        "deployer": "0x5d92946a8071948c041b893e2f4cbd87a9f24c05",
        "block": 150814121,
        "ts": "2026-12-31T23:30:23.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
