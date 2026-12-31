/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-31T10:57:49.000Z",
    "opened_at": "2026-12-31T09:57:49.000Z",
    "window_hours": 1,
    "head_block": 150438287,
    "start_block": 150412434,
    "blocks_scanned": 25853,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 219,
    "unnamed_contracts": 0,
    "via_factory": 213,
    "no_receipt": 0,
    "candidates": 219,
    "mint_events": 7584,
    "deployers": 128,
    "roots": 357,
    "cleared_multiple": 262,
    "failed_gates": 262,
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
        "launches": 9,
        "deployers": 8,
        "baseline_share": 0.0513,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "robinhood: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 8,
        "deployers": 7,
        "baseline_share": 0.0203,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "usdg: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "fund",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0029,
        "multiple": 7.9,
        "state": "THIN",
        "reason": "fund: 1 deployers < 6 required"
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
        "root": "self",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 45.7,
        "state": "THIN",
        "reason": "self: 4 launches < 5 required"
      },
      {
        "root": "first",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0008,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "first: 4 launches < 5 required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0056,
        "multiple": 3.3,
        "state": "BELOW",
        "reason": "aero: 3.3x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0073,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "weth: 2.5x over baseline < 6.0x required"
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
        "root": "fueling",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 34.2,
        "state": "THIN",
        "reason": "fueling: 3 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 34.2,
        "state": "THIN",
        "reason": "ghood: 3 launches < 5 required"
      },
      {
        "root": "kiribati",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 34.2,
        "state": "THIN",
        "reason": "kiribati: 3 launches < 5 required"
      },
      {
        "root": "mastra",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 34.2,
        "state": "THIN",
        "reason": "mastra: 3 launches < 5 required"
      },
      {
        "root": "ordmind",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 34.2,
        "state": "THIN",
        "reason": "ordmind: 3 launches < 5 required"
      },
      {
        "root": "republic",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 34.2,
        "state": "THIN",
        "reason": "republic: 3 launches < 5 required"
      },
      {
        "root": "squirrel",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 34.2,
        "state": "THIN",
        "reason": "squirrel: 3 launches < 5 required"
      },
      {
        "root": "game",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 27.4,
        "state": "THIN",
        "reason": "game: 3 launches < 5 required"
      },
      {
        "root": "bond",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 17.1,
        "state": "THIN",
        "reason": "bond: 3 launches < 5 required"
      },
      {
        "root": "market",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0011,
        "multiple": 12.5,
        "state": "THIN",
        "reason": "market: 3 launches < 5 required"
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
        "root": "dog",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0058,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "dog: 2.4x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0083,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "volatile: 1.7x over baseline < 6.0x required"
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
        "root": "chrome",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "chrome: 2 launches < 5 required"
      },
      {
        "root": "collateral",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "collateral: 2 launches < 5 required"
      },
      {
        "root": "colony",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "colony: 2 launches < 5 required"
      },
      {
        "root": "cuyt",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "cuyt: 2 launches < 5 required"
      },
      {
        "root": "donuts",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "donuts: 2 launches < 5 required"
      },
      {
        "root": "drop",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "drop: 2 launches < 5 required"
      },
      {
        "root": "eggs",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "eggs: 2 launches < 5 required"
      },
      {
        "root": "genny",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "genny: 2 launches < 5 required"
      },
      {
        "root": "genuary",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "genuary: 2 launches < 5 required"
      },
      {
        "root": "goldstein",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "goldstein: 2 launches < 5 required"
      },
      {
        "root": "growblocks",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "growblocks: 2 launches < 5 required"
      },
      {
        "root": "gym",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "gym: 2 launches < 5 required"
      },
      {
        "root": "january",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "january: 2 launches < 5 required"
      },
      {
        "root": "lista",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "lista: 2 launches < 5 required"
      },
      {
        "root": "membership",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "membership: 2 launches < 5 required"
      },
      {
        "root": "ore",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "ore: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x6abcfc2e9e09e66400f6b9c0c7822d69ae56a93a",
        "name": "Daisy3",
        "symbol": "Daisy3Symbol",
        "deployer": "0x6bb7d6eb77ee6d6d787d0a6cca39675a7ff95338",
        "block": 150437938,
        "ts": "2026-12-31T10:57:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x133b61fa852e71d96a17227e9b2ce18f62f209f3",
        "name": "Greatest Of All Tech",
        "symbol": "GOAT",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 150437859,
        "ts": "2026-12-31T10:56:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7c7e9717baaeac3c9d0c66c4e3307f96d7ee7777",
        "name": "IOTA",
        "symbol": "IOTA",
        "deployer": "0x3c5d6baf5144700031121bdc7ce5387efc3be54f",
        "block": 150437564,
        "ts": "2026-12-31T10:56:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x371df7cdb5507cd2eaa98f9b06a65caa8c10ad81",
        "name": "drop-nfts-0517",
        "symbol": "drop-nfts-0517",
        "deployer": "0xc475090d4c2276db1eb2d238cc507f83fdf90cd5",
        "block": 150437307,
        "ts": "2026-12-31T10:55:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8a0e6106d8d964be02e83783cfa09a6935e40087",
        "name": "Live From The Roof Till 1M",
        "symbol": "ROOF",
        "deployer": "0x3819f4757d8293e08bcc8d9cf2bf8320758c85d8",
        "block": 150437111,
        "ts": "2026-12-31T10:55:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x39c071ad58d9c1a9d75b23ace6f1d6a8af457777",
        "name": "Ordmind",
        "symbol": "ORDMIND",
        "deployer": "0x170e4d41d676e21196026ce6c5b84b9fdb0da2e6",
        "block": 150437092,
        "ts": "2026-12-31T10:54:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0ba48531107ab5993085b0879dead2b20e9724fe",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x4b0cd66a44de3a9eb3421e8f8e5755c2c1fb903f",
        "block": 150436766,
        "ts": "2026-12-31T10:54:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbc2295546fa9ca71e88fbea5dc71c3cda8a87351",
        "name": "Lazy Panther",
        "symbol": "LPANTH",
        "deployer": "0x4b0cd66a44de3a9eb3421e8f8e5755c2c1fb903f",
        "block": 150436444,
        "ts": "2026-12-31T10:53:30.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc96591de59a62246fff2ab15f95370d488e863fa",
        "name": "Fatty Dog",
        "symbol": "DOG",
        "deployer": "0x329ca263df30c3e506c39081403ec95d5942ece8",
        "block": 150435730,
        "ts": "2026-12-31T10:51:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa47cf27ba293a8f6a99e45ca62ee58e1094c7777",
        "name": "Ordmind",
        "symbol": "ORDMIND",
        "deployer": "0x78b484703f95fa9f4638b99e8fc3507ce7abcce5",
        "block": 150435521,
        "ts": "2026-12-31T10:51:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcc31298bd8e17ebfd4bce32be6827be7d93f7777",
        "name": "Ordmind",
        "symbol": "ORDMIND",
        "deployer": "0x0f99a51fc9f7f2687e11b71be5e1a59a84d338f4",
        "block": 150435460,
        "ts": "2026-12-31T10:51:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x73b11ecc763ce2ac4cb06bd535c587222d887777",
        "name": "STD",
        "symbol": "STD",
        "deployer": "0x05f6188bdfbe9850c74ab1676f5882d622d34289",
        "block": 150434875,
        "ts": "2026-12-31T10:49:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x198f7f3f0236a58e1ceeb59d70e2f7fd59b57777",
        "name": "Ondo IRC20",
        "symbol": "ONDO",
        "deployer": "0x9830733b5ca929c138447a189c00b11f62e65234",
        "block": 150434824,
        "ts": "2026-12-31T10:49:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x168b7fa7bc1cfb3887e2a02b16c1fa81fe74b0a3",
        "name": "Justice For Katniss",
        "symbol": "Katniss",
        "deployer": "0xa0a57b0eb8c0be342ed34207da49741869ad5996",
        "block": 150434792,
        "ts": "2026-12-31T10:49:34.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8441156b1647568dded6119d09c5c9615bbc1e18",
        "name": "space  kitty",
        "symbol": "SPACEKITT",
        "deployer": "0xaa3a85fdf25f418e982bf97f50694615cc2a8d98",
        "block": 150434655,
        "ts": "2026-12-31T10:49:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x384bed880a5bd6834504079d3a5ef097d9a0d560",
        "name": "Aether",
        "symbol": "AETH",
        "deployer": "0x89d1829ef606dccab86ea06364b1d962d89e5015",
        "block": 150434489,
        "ts": "2026-12-31T10:48:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x30de7ae4c9578d110a97367ede9f7765cdce06ea",
        "name": "Pangea",
        "symbol": "PANGEA",
        "deployer": "0xb092f2e1b4a02ad855b952fefa8e87bc805cd8fc",
        "block": 150434211,
        "ts": "2026-12-31T10:48:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7d7a13b48ad12584025234ac062ad3f412117777",
        "name": "Notecoin",
        "symbol": "NOTE",
        "deployer": "0xf4cfcabc3636603cb5052f7f90969f10a8d21c59",
        "block": 150434146,
        "ts": "2026-12-31T10:47:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc50fee19630e0412b2fbb3f0f98ed97f87bf7777",
        "name": "Hedera",
        "symbol": "HBAR",
        "deployer": "0x3c5d6baf5144700031121bdc7ce5387efc3be54f",
        "block": 150433434,
        "ts": "2026-12-31T10:46:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdfc978b0c792f65f5ae354320ddb9b55be067822",
        "name": "Base Sniper",
        "symbol": "BSNIPER",
        "deployer": "0xfab74fc51d0ed297332199d2d05998e9b8d14a01",
        "block": 150432635,
        "ts": "2026-12-31T10:44:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x88ad8ddf1e3898412146a534538d418c6f8a9062",
        "name": "STANDARD",
        "symbol": "STANDARD",
        "deployer": "0xa50f486e7fabfc3d95b1b2fca264f6d08e3c7754",
        "block": 150432336,
        "ts": "2026-12-31T10:43:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6f6f37608159c972faf2368243b2736846e01e18",
        "name": "Tai Lung",
        "symbol": "TL",
        "deployer": "0xc4579084357b052099767e7186456cba5e413e45",
        "block": 150432138,
        "ts": "2026-12-31T10:42:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe90632d40cdf8ad7f672348a14b3ab1df586dffe",
        "name": "Ponzi Corp",
        "symbol": "PONZI",
        "deployer": "0x35b34ae7a9883148554dde3fee1dc5ffc1910362",
        "block": 150431632,
        "ts": "2026-12-31T10:41:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6ce05a90f0a9266fb98e4db271f11675c889f3c8",
        "name": "Kaskad Robinhood WETH",
        "symbol": "aRhWETH",
        "deployer": "0x01a73b2621a7a277d942e70055b4f97c526bc77c",
        "block": 150431553,
        "ts": "2026-12-31T10:41:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9b96d19d519694a991b9ffb34e5a200bd8fb8fbb",
        "name": "WSM",
        "symbol": "WSM",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 150430487,
        "ts": "2026-12-31T10:39:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5bb4128aa616e5d1f19140cb9f0acc1ad5d8f145",
        "name": "Glazzy Dog",
        "symbol": "GDOG",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 150430487,
        "ts": "2026-12-31T10:39:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x546f0500bd317db99bcba43398949e50d1b17c44",
        "name": "BTC",
        "symbol": "BTC",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 150430487,
        "ts": "2026-12-31T10:39:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x61bd43c1bda81573e3bcbada96aaa81690000a50",
        "name": "Edge Fund",
        "symbol": "EDGE",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 150430487,
        "ts": "2026-12-31T10:39:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaeb2232f7c5819211c165a4ae2d9560741e78602",
        "name": "Lard Lad Donuts",
        "symbol": "LLD",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 150430487,
        "ts": "2026-12-31T10:39:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7d9ec8330e2f766d66336302091303deb8c02e43",
        "name": "PEARL",
        "symbol": "PRL",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 150430487,
        "ts": "2026-12-31T10:39:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8b12b8af8fc09797983f2389f8f61f5dbc2c10fa",
        "name": "DOGE",
        "symbol": "DOGE",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 150430487,
        "ts": "2026-12-31T10:39:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x19e2b52fc1607786d0645e4ef21a2bd45ad71943",
        "name": "WEN_VLAD?",
        "symbol": "WEN",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 150430487,
        "ts": "2026-12-31T10:39:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xba15ceb4359c7b324f9b4a3c47fd90317777efb4",
        "name": "MAG-7",
        "symbol": "MAG7",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 150430487,
        "ts": "2026-12-31T10:39:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9cf5e31e75dbeb8bc437a054b62e49d39e6fe171",
        "name": "Mars Fund",
        "symbol": "MARS",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 150430487,
        "ts": "2026-12-31T10:39:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8bf5fa59a05a4e313350463fec76a1f74fe063fd",
        "name": "HashBlokz",
        "symbol": "HASH",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 150430487,
        "ts": "2026-12-31T10:39:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf5fa3597a782e50e7dda821e8b3759188b8830cd",
        "name": "GLAZMEDADDY",
        "symbol": "GLAZDY",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 150430487,
        "ts": "2026-12-31T10:39:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe0ad9abea2473e0b766d316d332772ebd70fffa7",
        "name": "AI-Mafia-FUND",
        "symbol": "AIFUND",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 150430487,
        "ts": "2026-12-31T10:39:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9c71cf5b8d39cce128e5bb0d84fe64d992038747",
        "name": "BurstingBagel",
        "symbol": "BAGEL",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 150430487,
        "ts": "2026-12-31T10:39:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x77ed45aba441bd651dba3356637a778362128425",
        "name": "Diversified Donuts",
        "symbol": "DD",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 150430487,
        "ts": "2026-12-31T10:39:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd0aa68e99bf3dc609a3a28c3773087c99e0d0a52",
        "name": "CZ",
        "symbol": "CZGLAZ",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 150430487,
        "ts": "2026-12-31T10:39:26.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
