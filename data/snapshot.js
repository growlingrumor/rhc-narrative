/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-05T08:57:44.000Z",
    "opened_at": "2026-12-05T07:57:44.000Z",
    "window_hours": 1,
    "head_block": 130533028,
    "start_block": 130501018,
    "blocks_scanned": 32010,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 170,
    "unnamed_contracts": 1,
    "via_factory": 152,
    "no_receipt": 0,
    "candidates": 171,
    "mint_events": 7966,
    "deployers": 134,
    "roots": 258,
    "cleared_multiple": 173,
    "failed_gates": 169,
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
      "freeze",
      "quantum-aura-qaura"
    ],
    "top": {
      "root": "freeze",
      "launches": 6,
      "deployers": 6,
      "baseline_share": 0.0004,
      "multiple": 88.2,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "freeze",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 88.2,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "quantum",
        "launches": 12,
        "deployers": 12,
        "baseline_share": 0.0014,
        "multiple": 50.4,
        "state": "MERGED",
        "reason": "quantum + aura co-occur 100%, merged to quantum-aura-qaura"
      },
      {
        "root": "qaura",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 117.6,
        "state": "MERGED",
        "reason": "quantum + aura co-occur 100%, merged to quantum-aura-qaura"
      },
      {
        "root": "aura",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0034,
        "multiple": 13.8,
        "state": "MERGED",
        "reason": "quantum + aura co-occur 100%, merged to quantum-aura-qaura"
      },
      {
        "root": "uniswap",
        "launches": 17,
        "deployers": 10,
        "baseline_share": 0.0509,
        "multiple": 2,
        "state": "BELOW",
        "reason": "uniswap: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 15,
        "deployers": 8,
        "baseline_share": 0.0424,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "uni: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 11,
        "deployers": 11,
        "baseline_share": 0.0203,
        "multiple": 3.2,
        "state": "BELOW",
        "reason": "usdg: 3.2x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 6,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 6.3,
        "state": "THIN",
        "reason": "aero: 3 deployers < 6 required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "nft: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0072,
        "multiple": 3.3,
        "state": "BELOW",
        "reason": "cow: 3.3x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "positions: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0513,
        "multiple": 0.5,
        "state": "BELOW",
        "reason": "robinhood: 0.5x over baseline < 6.0x required"
      },
      {
        "root": "satoshi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 44.1,
        "state": "THIN",
        "reason": "satoshi: 3 launches < 5 required"
      },
      {
        "root": "tax",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 44.1,
        "state": "THIN",
        "reason": "tax: 3 launches < 5 required"
      },
      {
        "root": "dog",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0058,
        "multiple": 3,
        "state": "BELOW",
        "reason": "dog: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "arcus",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "arcus: 2.4x over baseline < 6.0x required"
      },
      {
        "root": "bip",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "bip: 2 launches < 5 required"
      },
      {
        "root": "edge",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "edge: 2 launches < 5 required"
      },
      {
        "root": "ff",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "ff: 2 launches < 5 required"
      },
      {
        "root": "nis",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "nis: 2 launches < 5 required"
      },
      {
        "root": "rent",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "rent: 2 launches < 5 required"
      },
      {
        "root": "rentcoin",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "rentcoin: 2 launches < 5 required"
      },
      {
        "root": "safemoon",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "safemoon: 2 launches < 5 required"
      },
      {
        "root": "tok",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "tok: 2 launches < 5 required"
      },
      {
        "root": "tokedge",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "tokedge: 2 launches < 5 required"
      },
      {
        "root": "wsm",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "wsm: 2 launches < 5 required"
      },
      {
        "root": "zoqo",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "zoqo: 2 launches < 5 required"
      },
      {
        "root": "great",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0006,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "great: 2 launches < 5 required"
      },
      {
        "root": "trade",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0009,
        "multiple": 13.1,
        "state": "THIN",
        "reason": "trade: 2 launches < 5 required"
      },
      {
        "root": "meridian",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.001,
        "multiple": 11.8,
        "state": "THIN",
        "reason": "meridian: 2 launches < 5 required"
      },
      {
        "root": "stray",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0011,
        "multiple": 10.7,
        "state": "THIN",
        "reason": "stray: 2 launches < 5 required"
      },
      {
        "root": "no",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.002,
        "multiple": 5.9,
        "state": "BELOW",
        "reason": "no: 5.9x over baseline < 6.0x required"
      },
      {
        "root": "bitcoin",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.003,
        "multiple": 3.9,
        "state": "BELOW",
        "reason": "bitcoin: 3.9x over baseline < 6.0x required"
      },
      {
        "root": "flock",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0032,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "flock: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "reward",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0037,
        "multiple": 3.2,
        "state": "BELOW",
        "reason": "reward: 3.2x over baseline < 6.0x required"
      },
      {
        "root": "chop",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0041,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "chop: 2.9x over baseline < 6.0x required"
      },
      {
        "root": "slvr",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0041,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "slvr: 2.9x over baseline < 6.0x required"
      },
      {
        "root": "pos",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0044,
        "multiple": 2.7,
        "state": "BELOW",
        "reason": "pos: 2.7x over baseline < 6.0x required"
      },
      {
        "root": "layerbank",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0053,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "layerbank: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "position",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0054,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "position: 2.2x over baseline < 6.0x required"
      }
    ],
    "recent": [
      {
        "address": "0x67f9200f86524ed72e16d9d7ab5391c8c38e39a6",
        "name": "p=nis",
        "symbol": "P=NIS",
        "deployer": "0x07117a27d73a585be0794db5fb399e3326df86a2",
        "block": 130532984,
        "ts": "2026-12-05T08:57:39.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc195dd5e5583647fbfd196940f01d06a8a2e7c27",
        "name": "BitZuki",
        "symbol": "bb",
        "deployer": "0x0217d0c146b6a9cb64ae4a1aeafcfc3747b40b01",
        "block": 130532805,
        "ts": "2026-12-05T08:57:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5adb130108acbc12432ba4ec6f622215b9ab3b7c",
        "name": "Goat Cultist (Robinhood)",
        "symbol": "GCRH",
        "deployer": "0x6c1fe3b2ad71c1a454aae18504f1e7ed6016cd49",
        "block": 130532704,
        "ts": "2026-12-05T08:57:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x14c49e6118f46525de9ab41a51cbaa3c6ebf181d",
        "name": "Rare Friends Generations",
        "symbol": "GENERATIONS",
        "deployer": "0x56c262027e0de4aea31d2489529cb25d23e58a8b",
        "block": 130532623,
        "ts": "2026-12-05T08:56:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb70fe407209fe2d82a486d5e13b1ccbe0ce2c076",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x279e7ca0d4078ea32016d9e1d22ffee6cfaa4dd5",
        "block": 130532420,
        "ts": "2026-12-05T08:56:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4ec8dac65b6a60fb904f3d900c39ce0343242663",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x279e7ca0d4078ea32016d9e1d22ffee6cfaa4dd5",
        "block": 130532282,
        "ts": "2026-12-05T08:56:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9b96d19d519694a991b9ffb34e5a200bd8fb8fbb",
        "name": "WSM",
        "symbol": "WSM",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 130531920,
        "ts": "2026-12-05T08:55:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x35e21e50f547396efc8b6fd040af1c32b4d1e74a",
        "name": "Kitty",
        "symbol": "KITTY",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 130531779,
        "ts": "2026-12-05T08:55:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3c9b164bf8d44aea229626447173000bbc9073bd",
        "name": "SNURPS by Catapult Trade",
        "symbol": "SNURPS",
        "deployer": "0x736fccc7ea7e7101face730d16abd7921ab3ad11",
        "block": 130531677,
        "ts": "2026-12-05T08:54:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3e761e78f304032250f6738d2a24eae0944bf274",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x279e7ca0d4078ea32016d9e1d22ffee6cfaa4dd5",
        "block": 130531589,
        "ts": "2026-12-05T08:54:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x060f532c825135416b6589e8bb9e4ac1d430970b",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x154bb56e58493814ef0f2e71a59ac9dfd2c323be",
        "block": 130531380,
        "ts": "2026-12-05T08:54:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7391a6fbdffa3644c7a90d2022196073e104a095",
        "name": "meta pot",
        "symbol": "META/K",
        "deployer": "0xc68571a8f592cc560edacebf77200b5ed79ce495",
        "block": 130531232,
        "ts": "2026-12-05T08:54:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfd26ce92f8ba861955236f6b9b89542520da8824",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x279e7ca0d4078ea32016d9e1d22ffee6cfaa4dd5",
        "block": 130531164,
        "ts": "2026-12-05T08:53:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4e93ea44076ba060e6be50eb235ed2212a6629ad",
        "name": "nvda tax",
        "symbol": "NVDA/T",
        "deployer": "0xc68571a8f592cc560edacebf77200b5ed79ce495",
        "block": 130530875,
        "ts": "2026-12-05T08:53:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc4e9803dc285ec91e6357269a047002df79619b0",
        "name": "Quantum Aura",
        "symbol": "QAURA",
        "deployer": "0x94da2220a041920b2b9ed254022f5092895cb5b5",
        "block": 130530748,
        "ts": "2026-12-05T08:53:07.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x366c446c406b137a572029e1376468c3ef4e8d41",
        "name": "Safemoon",
        "symbol": "SAFEMOON",
        "deployer": "0xf74323e41d3ed7b79a909872c7747136281a475a",
        "block": 130530724,
        "ts": "2026-12-05T08:53:04.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x546f0500bd317db99bcba43398949e50d1b17c44",
        "name": "BTC",
        "symbol": "BTC",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 130530576,
        "ts": "2026-12-05T08:52:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x06e10a833c2447ba5ec840fb80c64eb099976d1e",
        "name": "MEMO",
        "symbol": "MEMO",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 130530440,
        "ts": "2026-12-05T08:52:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x18184cd5c6656dcf438b5426fce54dac5e56578c",
        "name": "หมูชาซู",
        "symbol": "Suzy",
        "deployer": "0x154bb56e58493814ef0f2e71a59ac9dfd2c323be",
        "block": 130530148,
        "ts": "2026-12-05T08:51:53.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc6911796042b15d7fa4f6cde69e245ddcd3d9c31",
        "name": "Virtuals Protocol",
        "symbol": "VIRTUAL",
        "deployer": "0x27118a27de81068018a39e17e0869d38cb8a9903",
        "block": 130530138,
        "ts": "2026-12-05T08:51:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdd622bb29cd4e20f7f67f95770c0d090bea00087",
        "name": "The Great Freeze",
        "symbol": "BIP-361",
        "deployer": "0x34800796b9af08ff48370c1023601d0597f3b431",
        "block": 130529981,
        "ts": "2026-12-05T08:51:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x51a21bbd3554028774ac87b76c4efcc41bb8050f",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x279e7ca0d4078ea32016d9e1d22ffee6cfaa4dd5",
        "block": 130529781,
        "ts": "2026-12-05T08:51:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x65cfa09448d3c73c3932ec8acbdac5f1afd2cbd8",
        "name": "Safemoon",
        "symbol": "SAFEMOON",
        "deployer": "0x1444b446beebcf670457eda21525f737dc8a4f54",
        "block": 130529731,
        "ts": "2026-12-05T08:51:04.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xd6ff4c0bc8ad2e0b9ccde75606ba0cf58f85b1e3",
        "name": "Quantum Aura",
        "symbol": "QAURA",
        "deployer": "0x092bcd4a63321a4f664b3ac1ec233b800ffba770",
        "block": 130529653,
        "ts": "2026-12-05T08:50:54.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc67819c8b343cb6383e28030c61a0ad05db8bbfa",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x1e2bce6ae42c64033a0f601ea7cc66e0337d8b16",
        "block": 130529640,
        "ts": "2026-12-05T08:50:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb28576b714cb9e6ddb0f259d27405ac1294b5ab3",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x279e7ca0d4078ea32016d9e1d22ffee6cfaa4dd5",
        "block": 130529620,
        "ts": "2026-12-05T08:50:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x44ff37734f54028d40c4ad8a3a50fb60d92095b2",
        "name": "gld tax",
        "symbol": "GLD/T",
        "deployer": "0xc68571a8f592cc560edacebf77200b5ed79ce495",
        "block": 130529581,
        "ts": "2026-12-05T08:50:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x76cf788606f3d968b93b8a243d0e185c974ee407",
        "name": "Origami hOHM",
        "symbol": "hOHM",
        "deployer": "0xd0dcacd0135d463b553bf7ac8c68f32fa178c279",
        "block": 130529555,
        "ts": "2026-12-05T08:50:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1017e0c80fcd54b82b7e6cf2fe45a00a3acf9a5a",
        "name": "Delta Pool Share",
        "symbol": "DELTA-LP",
        "deployer": "0x7e2c47660a647214dc1be7137e362d84135cdee1",
        "block": 130529162,
        "ts": "2026-12-05T08:50:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe272f9193e44d2d666a9558b5e253c19dacd45de",
        "name": "PaperRonin",
        "symbol": "PaperRonin",
        "deployer": "0xf316fc68d6e49dd9834eb420ab62c0806a383ad5",
        "block": 130528777,
        "ts": "2026-12-05T08:49:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x79bbf4508b1391af3a0f4b30bb5fc4aa9ab0e07c",
        "name": "HeyAnon",
        "symbol": "Anon",
        "deployer": "0x0e183f1d7286cc260761d15fc07514a39b5a36c2",
        "block": 130528646,
        "ts": "2026-12-05T08:49:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb2a5ccfd2df672e97ff1107e465bfbc392ba2d8e",
        "name": "Aetheryn V3",
        "symbol": "AETH3",
        "deployer": "0x65306d0feb5fd03fb02f8d6ce670662e5cdd7dc0",
        "block": 130528228,
        "ts": "2026-12-05T08:48:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x679852cf781baf062d8b993fc7151cccc7307777",
        "name": "Freeze",
        "symbol": "FREEZE",
        "deployer": "0x502dfca61644567906129b86719fd9948dbf20ca",
        "block": 130528210,
        "ts": "2026-12-05T08:48:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x22235ae6302eb6499851825538f0730150c5df06",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x279e7ca0d4078ea32016d9e1d22ffee6cfaa4dd5",
        "block": 130527850,
        "ts": "2026-12-05T08:47:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf9cf59c4ad09c0efc7baf63f99dce9b37eaf853d",
        "name": "Quantum Resistant Bitcoin",
        "symbol": "QBTC",
        "deployer": "0x81722c2b7d9a4cf4950522e21785fe112a6cbbc6",
        "block": 130527772,
        "ts": "2026-12-05T08:47:23.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x2c4064aa7c85617c8b66b0445d779de331733e47",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x279e7ca0d4078ea32016d9e1d22ffee6cfaa4dd5",
        "block": 130527698,
        "ts": "2026-12-05T08:47:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa9e9918de35127776aefa61b51061695380f8379",
        "name": "alphamorph",
        "symbol": "MORPH",
        "deployer": "0x9ff26568ea0b172f00786ab44389b22236c2fad8",
        "block": 130527629,
        "ts": "2026-12-05T08:47:07.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xa3c0b746c19efc82bca46a9ca77ab5ba3c6c6fcf",
        "name": "Lottery NFT",
        "symbol": "LOTTERY",
        "deployer": "0x643df4e99bab458d83c231b7a0f9cf348f538a1b",
        "block": 130526985,
        "ts": "2026-12-05T08:45:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb6d63ae5d312cb9de0620d527333861acc00b3b0",
        "name": "Quantum Aura",
        "symbol": "QAURA",
        "deployer": "0x1e3372020c766822ce1632d630617c187e04b283",
        "block": 130526625,
        "ts": "2026-12-05T08:45:19.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x00596ab513f5f3533e1b2580ebb203b617a0d5b0",
        "name": "Spacerz Rebels",
        "symbol": "rspacerz",
        "deployer": "0x733ab4fecce45bb925c499a9fc91982740697701",
        "block": 130526307,
        "ts": "2026-12-05T08:44:43.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
