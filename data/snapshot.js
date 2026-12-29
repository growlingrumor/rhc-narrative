/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-29T01:20:11.000Z",
    "opened_at": "2026-12-29T00:20:11.000Z",
    "window_hours": 1,
    "head_block": 148747908,
    "start_block": 148716863,
    "blocks_scanned": 31045,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 402,
    "unnamed_contracts": 1,
    "via_factory": 375,
    "no_receipt": 0,
    "candidates": 403,
    "mint_events": 7106,
    "deployers": 178,
    "roots": 619,
    "cleared_multiple": 446,
    "failed_gates": 442,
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
      "balls-blue",
      "cigar-cigarcoin"
    ],
    "top": null,
    "rows": [
      {
        "root": "cigar",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0004,
        "multiple": 62.2,
        "state": "MERGED",
        "reason": "cigar + cigarcoin co-occur 100%, merged to cigar-cigarcoin"
      },
      {
        "root": "cigarcoin",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0004,
        "multiple": 62.2,
        "state": "MERGED",
        "reason": "cigar + cigarcoin co-occur 100%, merged to cigar-cigarcoin"
      },
      {
        "root": "balls",
        "launches": 7,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 43.5,
        "state": "MERGED",
        "reason": "balls + blue co-occur 100%, merged to balls-blue"
      },
      {
        "root": "blue",
        "launches": 7,
        "deployers": 6,
        "baseline_share": 0.0013,
        "multiple": 13.4,
        "state": "MERGED",
        "reason": "balls + blue co-occur 100%, merged to balls-blue"
      },
      {
        "root": "robinhood",
        "launches": 18,
        "deployers": 7,
        "baseline_share": 0.0513,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "robinhood: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 18,
        "deployers": 11,
        "baseline_share": 0.0509,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "uniswap: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 13,
        "deployers": 3,
        "baseline_share": 0.0072,
        "multiple": 4.5,
        "state": "BELOW",
        "reason": "cow: 4.5x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0424,
        "multiple": 0.5,
        "state": "BELOW",
        "reason": "uni: 0.5x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 7,
        "deployers": 4,
        "baseline_share": 0.0056,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "aero: 3.1x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0203,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "usdg: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "reward",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0037,
        "multiple": 4,
        "state": "BELOW",
        "reason": "reward: 4.0x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.013,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "cat: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "ballsack",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 31.1,
        "state": "THIN",
        "reason": "ballsack: 4 deployers < 6 required"
      },
      {
        "root": "fund",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0029,
        "multiple": 4.3,
        "state": "BELOW",
        "reason": "fund: 4.3x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "nft: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "gopro",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 24.9,
        "state": "THIN",
        "reason": "gopro: 4 launches < 5 required"
      },
      {
        "root": "live",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 24.9,
        "state": "THIN",
        "reason": "live: 4 launches < 5 required"
      },
      {
        "root": "our",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 24.9,
        "state": "THIN",
        "reason": "our: 4 launches < 5 required"
      },
      {
        "root": "siqi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 24.9,
        "state": "THIN",
        "reason": "siqi: 4 launches < 5 required"
      },
      {
        "root": "until",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 24.9,
        "state": "THIN",
        "reason": "until: 4 launches < 5 required"
      },
      {
        "root": "wall",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 24.9,
        "state": "THIN",
        "reason": "wall: 4 launches < 5 required"
      },
      {
        "root": "will",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 24.9,
        "state": "THIN",
        "reason": "will: 4 launches < 5 required"
      },
      {
        "root": "year",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 24.9,
        "state": "THIN",
        "reason": "year: 4 launches < 5 required"
      },
      {
        "root": "street",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0009,
        "multiple": 11.1,
        "state": "THIN",
        "reason": "street: 4 launches < 5 required"
      },
      {
        "root": "borrowable",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "borrowable: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "lend",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "lend: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "flock",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0032,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "flock: 3.1x over baseline < 6.0x required"
      },
      {
        "root": "eggs",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "eggs: 3 launches < 5 required"
      },
      {
        "root": "everyone",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "everyone: 3 launches < 5 required"
      },
      {
        "root": "gi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "gi: 3 launches < 5 required"
      },
      {
        "root": "near",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "near: 3 launches < 5 required"
      },
      {
        "root": "nife",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "nife: 3 launches < 5 required"
      },
      {
        "root": "rainbow",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "rainbow: 3 launches < 5 required"
      },
      {
        "root": "like",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 14.9,
        "state": "THIN",
        "reason": "like: 3 launches < 5 required"
      },
      {
        "root": "mint",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0013,
        "multiple": 5.7,
        "state": "BELOW",
        "reason": "mint: 5.7x over baseline < 6.0x required"
      },
      {
        "root": "meta",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0017,
        "multiple": 4.4,
        "state": "BELOW",
        "reason": "meta: 4.4x over baseline < 6.0x required"
      },
      {
        "root": "spdr",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0018,
        "multiple": 4.1,
        "state": "BELOW",
        "reason": "spdr: 4.1x over baseline < 6.0x required"
      },
      {
        "root": "trust",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0036,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "trust: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "liquid",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0044,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "liquid: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1,
        "state": "BELOW",
        "reason": "weth: 1.0x over baseline < 6.0x required"
      }
    ],
    "recent": [
      {
        "address": "0xcb1172b34306cae952fa806a4930b8f05ea436ea",
        "name": "PVE",
        "symbol": "PVE",
        "deployer": "0x4e2bd87ec828601cedaee948d61f64c0a2673b84",
        "block": 148747806,
        "ts": "2026-12-29T01:20:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x56fd13ce2983ca557d6cc5f9798073e1e051e39e",
        "name": "Poliyo",
        "symbol": "POLIYO",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 148747655,
        "ts": "2026-12-29T01:19:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe91031c5f47472840a55896c77d8ba310fe73a85",
        "name": "Poliyo",
        "symbol": "POLIYO",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 148747604,
        "ts": "2026-12-29T01:19:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3719fda59de26c949fd6dc1d2a297ef134807777",
        "name": "Gronk",
        "symbol": "GRONK",
        "deployer": "0xb2aad75e999cc156b417d6370db2a72cf377af6c",
        "block": 148747557,
        "ts": "2026-12-29T01:19:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3d9299394172e635648fa54c8da09d1a919d7539",
        "name": "VECT",
        "symbol": "VECT",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 148747403,
        "ts": "2026-12-29T01:19:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc532c7f66967001fc90e0ca2ea8ad0941294dea3",
        "name": "VECT",
        "symbol": "VECT",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 148747352,
        "ts": "2026-12-29T01:19:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x78666445078164a618a7ffd5a272cad0360d6142",
        "name": "CigarCoin",
        "symbol": "Cigar",
        "deployer": "0x2ad72df76c9ffe508f64564c4b035efcac9e7403",
        "block": 148747136,
        "ts": "2026-12-29T01:18:41.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x31ffb82f124af82b142aff0664a644a7b0b1673e",
        "name": "Cimo",
        "symbol": "CIMO",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 148747135,
        "ts": "2026-12-29T01:18:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf930b913ebe2c0515fa87b638969dca354377777",
        "name": "Live Until 2027",
        "symbol": "2027",
        "deployer": "0x2896b2ca184edad37a60edee5128216c872a44a7",
        "block": 148746958,
        "ts": "2026-12-29T01:18:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2f26120c4e4a185ac88d19b5ee7295a5a559173c",
        "name": "Cimo",
        "symbol": "CIMO",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 148746928,
        "ts": "2026-12-29T01:18:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x34cc4a8b1b0b1260c604d3aa8d72415ece4f476d",
        "name": "PERCOLATOR",
        "symbol": "PERCOLATOR",
        "deployer": "0x3386cac72ff2a4acd5024541dfa94b2c70737000",
        "block": 148746896,
        "ts": "2026-12-29T01:18:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xee0ea88042d935ddef1eb95e0cf620dd30177777",
        "name": "GIGA",
        "symbol": "GIGA",
        "deployer": "0x08cdbdf213de0383bd9a4b06389b7d56610a78de",
        "block": 148746765,
        "ts": "2026-12-29T01:17:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9c09724bc319178bcae8f10200119355338e0d79",
        "name": "Krown",
        "symbol": "KROWN",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 148746736,
        "ts": "2026-12-29T01:17:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x261287f5aeb8d5b35bbfcfdda31e979f20057b6d",
        "name": "Krown",
        "symbol": "KROWN",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 148746651,
        "ts": "2026-12-29T01:17:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf181f6c3325fc124708c74631d7de0a8f4e993a7",
        "name": "Blot",
        "symbol": "BLOT",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 148746258,
        "ts": "2026-12-29T01:17:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x66c6da17e0c1caf5807b0f723baeb2996f5336ec",
        "name": "CigarCoin",
        "symbol": "Cigar",
        "deployer": "0x1ee64f67f866863a4c64bd75332f49fa283433a4",
        "block": 148746099,
        "ts": "2026-12-29T01:16:43.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xbc2cef8c45afb0bd8e6b9f56ec2905fac5c82ded",
        "name": "Blot",
        "symbol": "BLOT",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 148746098,
        "ts": "2026-12-29T01:16:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf1554c6ca335dbfd57c1eb653c7a53a61bf367b9",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xfabbfb7f30eef09107301c4d7cb3ff579d0d739b",
        "block": 148745930,
        "ts": "2026-12-29T01:16:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcc6e8dda466b310015e543c448550dcf01919a17",
        "name": "Clawd Code",
        "symbol": "CLAWD",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 148745879,
        "ts": "2026-12-29T01:16:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x38266ca3a4680463a67529c4ea798cba820eb235",
        "name": "Justice For Haruka Yanase",
        "symbol": "Haruka",
        "deployer": "0xfabbfb7f30eef09107301c4d7cb3ff579d0d739b",
        "block": 148745622,
        "ts": "2026-12-29T01:15:50.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x25f7e984235d5e9c43ac1c0ea59d4241c61537a8",
        "name": "ClinkFamily",
        "symbol": "CLINK",
        "deployer": "0xf61e06896238c68a031c39f2ac52778fd5d2e379",
        "block": 148745501,
        "ts": "2026-12-29T01:15:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa795892fe4942fed3dc6c57eaf3f5430e58a5292",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xf5f4977fffd545398b993b6a975026608b446c3a",
        "block": 148745482,
        "ts": "2026-12-29T01:15:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfdb84eed8959f04448e777aa9f488ee6e58a1d31",
        "name": "888",
        "symbol": "888",
        "deployer": "0xeb4f0912b9e6d36a805d106abd1e76a76bb2f4d9",
        "block": 148745455,
        "ts": "2026-12-29T01:15:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x550e828c3b9d6941865fc00f9b71a5876f441385",
        "name": "yield.app",
        "symbol": "YLD",
        "deployer": "0xf5f4977fffd545398b993b6a975026608b446c3a",
        "block": 148745394,
        "ts": "2026-12-29T01:15:24.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x3fe18fedbf2a133ba0ce42f09a81a6376e4d7777",
        "name": "PERCOLATOR",
        "symbol": "PERCOLATOR",
        "deployer": "0xa8315de60b9b42c00abe95041e8534e36d79eac4",
        "block": 148745287,
        "ts": "2026-12-29T01:15:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbddb335125260392eb15d145cb9042b1240b5d38",
        "name": "test759403",
        "symbol": "test759403",
        "deployer": "0xddfc51881f4684800eeda014e02371c8edd9af77",
        "block": 148745178,
        "ts": "2026-12-29T01:15:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbbb6c29bcc3a1028a2b54310df73f4f7a3bcb373",
        "name": "Anthropic, PBC Class A Common Stock • Robinhood Token",
        "symbol": "ANT",
        "deployer": "0x5fba9f0fcb897d1a9ac3510c1b7943a1663c9fd1",
        "block": 148744972,
        "ts": "2026-12-29T01:14:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbb054d655c49fcfe8118c20bbccc48210a021e18",
        "name": "Token",
        "symbol": "TOKEN",
        "deployer": "0x9cf33fc672c9c1c272ed45c72a1412cec93a4b37",
        "block": 148744404,
        "ts": "2026-12-29T01:13:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9230630c1a0addd98cc53af34f1c80b275081e18",
        "name": "Universal Token",
        "symbol": "UT",
        "deployer": "0x458e9cfc2d830dc054c2023bdcdb10c9bd3b5d8c",
        "block": 148744345,
        "ts": "2026-12-29T01:13:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2d713d20d7c1252b43a01e1eec2e73ead58f1e18",
        "name": "UNDO",
        "symbol": "UNDO",
        "deployer": "0xa31a6d469979fd609ab85b79c8c78a002973daf4",
        "block": 148744199,
        "ts": "2026-12-29T01:13:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1b83c3e6c96775af6647f9aafb4008828a025d4c",
        "name": "CigarCoin",
        "symbol": "Cigar",
        "deployer": "0xb53078e0e87cd4c5ee7e306665aa6c11fb5e5e93",
        "block": 148744084,
        "ts": "2026-12-29T01:12:57.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x5173d45a1191ee33cbb7d8c7e65f21b04ed54802",
        "name": "Ramses",
        "symbol": "RAM",
        "deployer": "0x8d2673f0c35e7eb5ae1f7352944d0b1c73d0be42",
        "block": 148743519,
        "ts": "2026-12-29T01:11:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0862ab7627ff4bf597e2462256ae825e1a8d8ee0",
        "name": "CigarCoin",
        "symbol": "Cigar",
        "deployer": "0x394506cd055341388e0b8d6b5c8ca5144875e93c",
        "block": 148743312,
        "ts": "2026-12-29T01:11:37.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x19993b3cf15c1055063468eb932f5e335a7526ea",
        "name": "memecoin",
        "symbol": "MEME",
        "deployer": "0x7ddb0773e979cd36ef0dc8b6e594a6ebc876e654",
        "block": 148743250,
        "ts": "2026-12-29T01:11:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x61e7c1b85e9ea74d4d7d29e5bfe9a77847e07777",
        "name": "Wall Street Market Maker",
        "symbol": "WSMM",
        "deployer": "0x8ab4034ef2ffb33397b8b1de1a6c379f1b400012",
        "block": 148742816,
        "ts": "2026-12-29T01:10:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xce210ffa2adde2dd6d8335e7468403d722587777",
        "name": "Wall Street Market Maker",
        "symbol": "WSMM",
        "deployer": "0xd5439b776bcb5746001d44eac9cba8b988f2ad6b",
        "block": 148742772,
        "ts": "2026-12-29T01:10:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x48f08a5cef81ba1bf1172ce8614a69835706d8b3",
        "name": "Cow Aero USDG-WETH",
        "symbol": "cowAeroUSDG-WETH",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 148742633,
        "ts": "2026-12-29T01:10:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3b1a5484c74975f9fea6fdb450f0de6585b3926d",
        "name": "Reward Cow Aero USDG-WETH",
        "symbol": "rcowAeroUSDG-WETH",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 148742633,
        "ts": "2026-12-29T01:10:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x39a2e50503abd80f620f874baf5996e13798ad51",
        "name": "CigarCoin",
        "symbol": "Cigar",
        "deployer": "0xf32dd882d4710271672dca69e4ea69825b0b22d6",
        "block": 148742539,
        "ts": "2026-12-29T01:10:15.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x29bbfc94f1a2c1ed37e4de01af4e8fedbbf99660",
        "name": "Space Sruptors",
        "symbol": "space",
        "deployer": "0xcf97387cf8e974a03b978284de2a3aa081bbcc87",
        "block": 148742202,
        "ts": "2026-12-29T01:09:37.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
