/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-11-30T12:52:23.000Z",
    "opened_at": "2026-11-30T11:52:23.000Z",
    "window_hours": 1,
    "head_block": 126531461,
    "start_block": 126497305,
    "blocks_scanned": 34156,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 254,
    "unnamed_contracts": 3,
    "via_factory": 237,
    "no_receipt": 0,
    "candidates": 257,
    "mint_events": 16174,
    "deployers": 177,
    "roots": 363,
    "cleared_multiple": 232,
    "failed_gates": 231,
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
      "bf"
    ],
    "top": {
      "root": "bf",
      "launches": 6,
      "deployers": 6,
      "baseline_share": 0.0027,
      "multiple": 8.7,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "bf",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0027,
        "multiple": 8.7,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "uniswap",
        "launches": 21,
        "deployers": 15,
        "baseline_share": 0.0509,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "uniswap: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 18,
        "deployers": 12,
        "baseline_share": 0.0424,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "uni: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 17,
        "deployers": 5,
        "baseline_share": 0.0513,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "robinhood: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "deposit",
        "launches": 11,
        "deployers": 2,
        "baseline_share": 0.0049,
        "multiple": 8.8,
        "state": "THIN",
        "reason": "deposit: 2 deployers < 6 required"
      },
      {
        "root": "safety",
        "launches": 10,
        "deployers": 1,
        "baseline_share": 0.0031,
        "multiple": 12.7,
        "state": "THIN",
        "reason": "safety: 1 deployers < 6 required"
      },
      {
        "root": "box",
        "launches": 10,
        "deployers": 1,
        "baseline_share": 0.0034,
        "multiple": 11.6,
        "state": "THIN",
        "reason": "box: 1 deployers < 6 required"
      },
      {
        "root": "nvda",
        "launches": 9,
        "deployers": 3,
        "baseline_share": 0.0024,
        "multiple": 14.8,
        "state": "THIN",
        "reason": "nvda: 3 deployers < 6 required"
      },
      {
        "root": "usdg",
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0203,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "usdg: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "flock",
        "launches": 7,
        "deployers": 3,
        "baseline_share": 0.0032,
        "multiple": 8.6,
        "state": "THIN",
        "reason": "flock: 3 deployers < 6 required"
      },
      {
        "root": "borrowable",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0027,
        "multiple": 8.7,
        "state": "THIN",
        "reason": "borrowable: 2 deployers < 6 required"
      },
      {
        "root": "lend",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0027,
        "multiple": 8.7,
        "state": "THIN",
        "reason": "lend: 2 deployers < 6 required"
      },
      {
        "root": "staked",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0069,
        "multiple": 3.4,
        "state": "BELOW",
        "reason": "staked: 3.4x over baseline < 6.0x required"
      },
      {
        "root": "bully",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 49.2,
        "state": "THIN",
        "reason": "bully: 5 deployers < 6 required"
      },
      {
        "root": "brownfi",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0025,
        "multiple": 7.9,
        "state": "THIN",
        "reason": "brownfi: 5 deployers < 6 required"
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
        "root": "mutant",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 39.4,
        "state": "THIN",
        "reason": "mutant: 4 launches < 5 required"
      },
      {
        "root": "tesla",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0013,
        "multiple": 12.1,
        "state": "THIN",
        "reason": "tesla: 4 launches < 5 required"
      },
      {
        "root": "chop",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0041,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "chop: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "layerbank",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0053,
        "multiple": 3,
        "state": "BELOW",
        "reason": "layerbank: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0073,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "weth: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "apes",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.5,
        "state": "THIN",
        "reason": "apes: 3 launches < 5 required"
      },
      {
        "root": "wave",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 29.5,
        "state": "THIN",
        "reason": "wave: 3 launches < 5 required"
      },
      {
        "root": "game",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 23.6,
        "state": "THIN",
        "reason": "game: 3 launches < 5 required"
      },
      {
        "root": "bond",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 14.8,
        "state": "THIN",
        "reason": "bond: 3 launches < 5 required"
      },
      {
        "root": "trade",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0009,
        "multiple": 13.1,
        "state": "THIN",
        "reason": "trade: 3 launches < 5 required"
      },
      {
        "root": "global",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0033,
        "multiple": 3.6,
        "state": "BELOW",
        "reason": "global: 3.6x over baseline < 6.0x required"
      },
      {
        "root": "liquid",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0044,
        "multiple": 2.7,
        "state": "BELOW",
        "reason": "liquid: 2.7x over baseline < 6.0x required"
      },
      {
        "root": "amm",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0062,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "amm: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0083,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "volatile: 1.4x over baseline < 6.0x required"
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
        "root": "aea",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.7,
        "state": "THIN",
        "reason": "aea: 2 launches < 5 required"
      },
      {
        "root": "claudia",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.7,
        "state": "THIN",
        "reason": "claudia: 2 launches < 5 required"
      },
      {
        "root": "fish",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.7,
        "state": "THIN",
        "reason": "fish: 2 launches < 5 required"
      },
      {
        "root": "fuck",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.7,
        "state": "THIN",
        "reason": "fuck: 2 launches < 5 required"
      },
      {
        "root": "isolated",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.7,
        "state": "THIN",
        "reason": "isolated: 2 launches < 5 required"
      },
      {
        "root": "kskd",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.7,
        "state": "THIN",
        "reason": "kskd: 2 launches < 5 required"
      },
      {
        "root": "liqcat",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.7,
        "state": "THIN",
        "reason": "liqcat: 2 launches < 5 required"
      },
      {
        "root": "pinata",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.7,
        "state": "THIN",
        "reason": "pinata: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xd85973d408d7b7915317e6dd0eb9dc4cdd807939",
        "name": "TickerSpring Uniswap V4 SNDK/USDG Vault",
        "symbol": "tsV4-SNDK",
        "deployer": "0xcb4c130cd776ff8b98e25d99251adecfb8ded971",
        "block": 126531430,
        "ts": "2026-11-30T12:52:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x06e10a833c2447ba5ec840fb80c64eb099976d1e",
        "name": "MEMO",
        "symbol": "MEMO",
        "deployer": "0x0478ce6c290f722cdc00e64147035ec4c1cd2b24",
        "block": 126531312,
        "ts": "2026-11-30T12:52:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdcd738652ceb5347cf619582e3fc0696d84c6907",
        "name": "BLEB",
        "symbol": "BLEB",
        "deployer": "0xeac6f1f352fbf456a8fbf533d5e1a88d08137eff",
        "block": 126530877,
        "ts": "2026-11-30T12:51:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x30783290f965fc0e1234252457d16d63505f17ac",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x1a23e7743c97334f10c0c9a7a2a7eff96eb5b919",
        "block": 126530857,
        "ts": "2026-11-30T12:51:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4f6e59a27f27762bfcedf7702ba71159b483d85c",
        "name": "BrownFi V3",
        "symbol": "BF-V3",
        "deployer": "0x9dda4b7034666185739bd2a48e54f628e698f5a6",
        "block": 126530844,
        "ts": "2026-11-30T12:51:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2088941982c33c66a5ec0635da6046b16db37de2",
        "name": "kelseko",
        "symbol": "KELSEKO",
        "deployer": "0x1a23e7743c97334f10c0c9a7a2a7eff96eb5b919",
        "block": 126530472,
        "ts": "2026-11-30T12:50:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4f29c7ae1d200d6fc5e8ad4121e7ee9dc98f193b",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x4160ccd35d4d1cb547c4b38548621d04b298cc6c",
        "block": 126530205,
        "ts": "2026-11-30T12:50:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8f20de4c4f3740208f8674e6f694abe5e17e0b72",
        "name": "Predictor-aea58e13",
        "symbol": "PRD-aea58e13",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 126530157,
        "ts": "2026-11-30T12:50:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5af72a9d48959961b81517cc73e1381685648954",
        "name": "Counterparty-aea58e13",
        "symbol": "CTR-aea58e13",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 126530157,
        "ts": "2026-11-30T12:50:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x914e4d506c9e6a2ccb54ab59302ecf4771617305",
        "name": "Arrow Steakhouse USDG",
        "symbol": "arrowSteakUSDG",
        "deployer": "0x58fbfe2f6b566d17861a03f2b9f4f2cc2231b18a",
        "block": 126529899,
        "ts": "2026-11-30T12:49:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2fd19ea472762650b7aeb4271b8969db2775b36c",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x1a5d33282547f93382f5dbe44f0f66113b0c089e",
        "block": 126529404,
        "ts": "2026-11-30T12:48:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3b9b49d596d3a6a341152a12d0ac4566bc9efb64",
        "name": "Broccoli",
        "symbol": "BROCCOLI",
        "deployer": "0x4160ccd35d4d1cb547c4b38548621d04b298cc6c",
        "block": 126528804,
        "ts": "2026-11-30T12:47:44.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xf0ac8f401f5a70efdf069a50969638b9b31883dd",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x02978a299d74520efc4da399df8140ffe32ef355",
        "block": 126528749,
        "ts": "2026-11-30T12:47:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb7961e8dfcd4dd5b06ee9f3eae9410a16940c332",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x40fbf7ebf2d1bd08c8d8d9bf8649d509e0173b0e",
        "block": 126528153,
        "ts": "2026-11-30T12:46:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2a8d50933a9b7fafaf461976428db40696dd55e9",
        "name": "Hyper Doge Yacht Club",
        "symbol": "HDYC",
        "deployer": "0x0c4f44ff438fa12020c385a3a622fe4c7676289d",
        "block": 126527965,
        "ts": "2026-11-30T12:46:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x189547d980f335a258f586c907ba003251690087",
        "name": "WOOPYFIONA",
        "symbol": "WOOPYFIONA",
        "deployer": "0x975472687dafa559792952705f02e1d2e22756c2",
        "block": 126527620,
        "ts": "2026-11-30T12:45:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6078d15ba22a58840fb35b4626740a3fb290de9d",
        "name": "$Bond Game Token",
        "symbol": "SPICE",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 126527273,
        "ts": "2026-11-30T12:45:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x03bd9cb281029894235c61bee17d7ec29a777a0c",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x8088bbb3435c87d6d62c0f55dc4cdf143146533d",
        "block": 126526974,
        "ts": "2026-11-30T12:44:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd5188f57ef56821dbe035143f249900ed77df35a",
        "name": "TSL TOKEN",
        "symbol": "TSL",
        "deployer": "0x8088bbb3435c87d6d62c0f55dc4cdf143146533d",
        "block": 126526851,
        "ts": "2026-11-30T12:44:17.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x3b7a8deb3f7c4848e6d54965f9b7bd4e67b868db",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x8bc57f56cd117eeb70ccb2e85abded2ccbb74075",
        "block": 126526719,
        "ts": "2026-11-30T12:44:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x43d0eb1c3a4d6b089358d22267cc5b9239086845",
        "name": "Ashlars",
        "symbol": "STONE",
        "deployer": "0xdce6fb43fd27d6ae88041477e0dd23d244adefac",
        "block": 126526455,
        "ts": "2026-11-30T12:43:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbae82fe744444eed628ed5a7f74f894b4e1bbc4c",
        "name": "Magnificent 7 Basket",
        "symbol": "MAG7",
        "deployer": "0x56025d64543a85a04fb678f518983985ec13bab8",
        "block": 126526412,
        "ts": "2026-11-30T12:43:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdf012c062ef7a2198c98ca21f752f39b94663407",
        "name": "GIFTWRAP",
        "symbol": "GIFTWRAP",
        "deployer": "0x219976bf0e8d16c5cc0cacc3c84ba833866acc50",
        "block": 126526118,
        "ts": "2026-11-30T12:43:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa365c5d4b35875a5732aa3a80074ba563435471a",
        "name": "the tremps",
        "symbol": "tremps",
        "deployer": "0xcf426bb81e3127216914545d1b99d0b476ff3829",
        "block": 126526004,
        "ts": "2026-11-30T12:42:49.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xa618fd146d8506fe2ea76ac258abe95fa5fed03a",
        "name": "MUTATION · XII · II · MMXXVI",
        "symbol": "Robinhood chain",
        "deployer": "0xb363fe6b1f063ad96905eaf4ceb68a9e76bf5d27",
        "block": 126525950,
        "ts": "2026-11-30T12:42:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5ab3d4c385b400f3abb49e80de2faf6a88a7b691",
        "name": "FLock.io",
        "symbol": "FLOCK",
        "deployer": "0x23a1ac7c9233abdacb475f1a7f6c5c7d0405125b",
        "block": 126525718,
        "ts": "2026-11-30T12:42:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0da81ce3e239466c5fcac020e9bdbd2042ef98d5",
        "name": "Tech & Bitcoin Exposure Fund",
        "symbol": "FV5",
        "deployer": "0xeeb6671c15d503584cc868c0456b4eb8e730646e",
        "block": 126525503,
        "ts": "2026-11-30T12:41:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb2babc4731c9bc67c40105ac6dae07757d3f4364",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x8bc57f56cd117eeb70ccb2e85abded2ccbb74075",
        "block": 126525118,
        "ts": "2026-11-30T12:41:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfbdf13934219c81a59e132d4f42a8e0a64ea7052",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x1dea8af0b58dd8c206696ac0fcec684d8a7b5b17",
        "block": 126524968,
        "ts": "2026-11-30T12:41:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8da184498f89f4d78330b1d04dc640ae131ed62c",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x8bc57f56cd117eeb70ccb2e85abded2ccbb74075",
        "block": 126524749,
        "ts": "2026-11-30T12:40:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xda28e6a25315c645dd92fc2ffa471c0993168198",
        "name": "Wrapped IREN Limited • Robinhood Token",
        "symbol": "wIREN",
        "deployer": "0x4a438c7c4052209b71cc403f28b9976300bffbbe",
        "block": 126524667,
        "ts": "2026-11-30T12:40:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1ec6243e565a75163249c1b531b2d04768150680",
        "name": "Tesla Wave",
        "symbol": "TWAVE",
        "deployer": "0x1dea8af0b58dd8c206696ac0fcec684d8a7b5b17",
        "block": 126524440,
        "ts": "2026-11-30T12:40:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd076f8715859f7fc8f084fedb9e54d3a9f356536",
        "name": "Bugz Mint Check",
        "symbol": "BUGZMC",
        "deployer": "0x50dc4834f63d7008e4840ecf6ed75673d1f015c4",
        "block": 126524400,
        "ts": "2026-11-30T12:40:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xeaaa3b5d1c0a030aa038764825d62726ea118244",
        "name": "TEST101HOO",
        "symbol": "TEST101HOO",
        "deployer": "0xd5f08ac20df1542c07a06bae2526fb09cef7fa13",
        "block": 126524005,
        "ts": "2026-11-30T12:39:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc29561bdf252efd6bc5dd4c7d3e1429c9e0490b2",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x02978a299d74520efc4da399df8140ffe32ef355",
        "block": 126523536,
        "ts": "2026-11-30T12:38:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf7f1ec68c67c0b390e8b62ac9d66707de302f42f",
        "name": "zeus mode",
        "symbol": "ZEUSMODE",
        "deployer": "0xc49ff5a955b1788e6a17b93e3d366394cc074702",
        "block": 126523009,
        "ts": "2026-11-30T12:37:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5acb7cf7ea9f97416f51be7b6488f35ef005ab48",
        "name": "Bully",
        "symbol": "Bully",
        "deployer": "0xbe1f30add1fc46aaa87eba553d9e08201e9dbe64",
        "block": 126522860,
        "ts": "2026-11-30T12:37:20.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4658971f0b563ad86decace4efa32ebabbe00087",
        "name": "Neilcoin",
        "symbol": "Neil",
        "deployer": "0xd4875af0ae4491868c1ad20c752232a6b54a3568",
        "block": 126522675,
        "ts": "2026-11-30T12:37:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdef7aa12a03f7340756d7d20b6d92ad81be8a449",
        "name": "StreamLab TEST",
        "symbol": "STRM",
        "deployer": "0x2149a7a01df1fee690ac1129490adf81004d015e",
        "block": 126522667,
        "ts": "2026-11-30T12:37:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xff90778f787f318ebb885c72bcbbc72014ae04d6",
        "name": "7BIT",
        "symbol": "bitt",
        "deployer": "0x665e8d88fc44b0160e8f1019768e293c6009b645",
        "block": 126522587,
        "ts": "2026-11-30T12:36:51.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
