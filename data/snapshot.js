/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2027-01-02T01:23:50.000Z",
    "opened_at": "2027-01-02T00:23:50.000Z",
    "window_hours": 1,
    "head_block": 151486178,
    "start_block": 151455741,
    "blocks_scanned": 30437,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 358,
    "unnamed_contracts": 0,
    "via_factory": 311,
    "no_receipt": 0,
    "candidates": 358,
    "mint_events": 10060,
    "deployers": 199,
    "roots": 435,
    "cleared_multiple": 304,
    "failed_gates": 298,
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
      "backed",
      "large-lm-model",
      "war-warcoin"
    ],
    "top": {
      "root": "backed",
      "launches": 6,
      "deployers": 6,
      "baseline_share": 0.0011,
      "multiple": 15.2,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "backed",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0011,
        "multiple": 15.2,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "war",
        "launches": 57,
        "deployers": 52,
        "baseline_share": 0.0004,
        "multiple": 398,
        "state": "MERGED",
        "reason": "war + warcoin co-occur 76%, merged to war-warcoin"
      },
      {
        "root": "warcoin",
        "launches": 45,
        "deployers": 44,
        "baseline_share": 0.0004,
        "multiple": 314.2,
        "state": "MERGED",
        "reason": "war + warcoin co-occur 76%, merged to war-warcoin"
      },
      {
        "root": "large",
        "launches": 13,
        "deployers": 13,
        "baseline_share": 0.0004,
        "multiple": 90.8,
        "state": "MERGED",
        "reason": "large + lm co-occur 100%, merged to large-lm-model"
      },
      {
        "root": "lm",
        "launches": 12,
        "deployers": 12,
        "baseline_share": 0.0004,
        "multiple": 83.8,
        "state": "MERGED",
        "reason": "large + lm co-occur 100%, merged to large-lm-model"
      },
      {
        "root": "model",
        "launches": 12,
        "deployers": 12,
        "baseline_share": 0.0004,
        "multiple": 83.8,
        "state": "MERGED",
        "reason": "large + lm co-occur 100%, merged to large-lm-model"
      },
      {
        "root": "usdg",
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0203,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "usdg: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "growblocks",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 41.9,
        "state": "THIN",
        "reason": "growblocks: 1 deployers < 6 required"
      },
      {
        "root": "trench",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0009,
        "multiple": 15.5,
        "state": "THIN",
        "reason": "trench: 5 deployers < 6 required"
      },
      {
        "root": "brownfi",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0025,
        "multiple": 5.6,
        "state": "BELOW",
        "reason": "brownfi: 5.6x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0027,
        "multiple": 5.2,
        "state": "BELOW",
        "reason": "bf: 5.2x over baseline < 6.0x required"
      },
      {
        "root": "fund",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0029,
        "multiple": 4.8,
        "state": "BELOW",
        "reason": "fund: 4.8x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.013,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "cat: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "nft: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0509,
        "multiple": 0.3,
        "state": "BELOW",
        "reason": "uniswap: 0.3x over baseline < 6.0x required"
      },
      {
        "root": "memes",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 27.9,
        "state": "THIN",
        "reason": "memes: 4 launches < 5 required"
      },
      {
        "root": "mother",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 27.9,
        "state": "THIN",
        "reason": "mother: 4 launches < 5 required"
      },
      {
        "root": "tucker",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 27.9,
        "state": "THIN",
        "reason": "tucker: 4 launches < 5 required"
      },
      {
        "root": "year",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 27.9,
        "state": "THIN",
        "reason": "year: 4 launches < 5 required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 2,
        "state": "BELOW",
        "reason": "aero: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "world",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0088,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "world: 1.3x over baseline < 6.0x required"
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
        "root": "alea",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.9,
        "state": "THIN",
        "reason": "alea: 3 launches < 5 required"
      },
      {
        "root": "approach",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.9,
        "state": "THIN",
        "reason": "approach: 3 launches < 5 required"
      },
      {
        "root": "bombs",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.9,
        "state": "THIN",
        "reason": "bombs: 3 launches < 5 required"
      },
      {
        "root": "cards",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.9,
        "state": "THIN",
        "reason": "cards: 3 launches < 5 required"
      },
      {
        "root": "cebollah",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.9,
        "state": "THIN",
        "reason": "cebollah: 3 launches < 5 required"
      },
      {
        "root": "cold",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.9,
        "state": "THIN",
        "reason": "cold: 3 launches < 5 required"
      },
      {
        "root": "degenerate",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.9,
        "state": "THIN",
        "reason": "degenerate: 3 launches < 5 required"
      },
      {
        "root": "drowned",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.9,
        "state": "THIN",
        "reason": "drowned: 3 launches < 5 required"
      },
      {
        "root": "experiment",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.9,
        "state": "THIN",
        "reason": "experiment: 3 launches < 5 required"
      },
      {
        "root": "gai",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.9,
        "state": "THIN",
        "reason": "gai: 3 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.9,
        "state": "THIN",
        "reason": "ghood: 3 launches < 5 required"
      },
      {
        "root": "gp",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.9,
        "state": "THIN",
        "reason": "gp: 3 launches < 5 required"
      },
      {
        "root": "hossein",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.9,
        "state": "THIN",
        "reason": "hossein: 3 launches < 5 required"
      },
      {
        "root": "impeach",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.9,
        "state": "THIN",
        "reason": "impeach: 3 launches < 5 required"
      },
      {
        "root": "impeached",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.9,
        "state": "THIN",
        "reason": "impeached: 3 launches < 5 required"
      },
      {
        "root": "iran",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.9,
        "state": "THIN",
        "reason": "iran: 3 launches < 5 required"
      },
      {
        "root": "livewar",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.9,
        "state": "THIN",
        "reason": "livewar: 3 launches < 5 required"
      },
      {
        "root": "moab",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.9,
        "state": "THIN",
        "reason": "moab: 3 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xcea13a8cf35d5b06096fa761a73013b04fa31e18",
        "name": "Mr Crookshanks",
        "symbol": "CROOK",
        "deployer": "0x25b882b8d9a6415ee35186467e6bbbee031564db",
        "block": 151485994,
        "ts": "2027-01-02T01:23:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x74546dc5a86ed480fc60de682eeca9eb90f21e18",
        "name": "welcome back sir.",
        "symbol": "BLUK",
        "deployer": "0x6ab98966641f6c9a5d4c3c5d0c558218d0469cd6",
        "block": 151485901,
        "ts": "2027-01-02T01:23:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc14d343aaa6e2a11c1c2faef823d216e9f7a2916",
        "name": "The Skull Punks RH",
        "symbol": "TSPR",
        "deployer": "0x4052657c83bc26981f17767fe0aa3ccb4819cd9d",
        "block": 151485757,
        "ts": "2027-01-02T01:23:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x88ad8ddf1e3898412146a534538d418c6f8a9062",
        "name": "STANDARD",
        "symbol": "STANDARD",
        "deployer": "0xc9c6007855c2427d56adc8ce0205d73eb096391a",
        "block": 151485726,
        "ts": "2027-01-02T01:23:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xba87522c7616850935dd8500ee51741428c91e18",
        "name": "Dean Vs Myron",
        "symbol": "DEBATE",
        "deployer": "0x80057488b0621fb9f6e6b580ac762912a02d6467",
        "block": 151485575,
        "ts": "2027-01-02T01:22:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb732797af8f4e9b98dee869fe34912f430ef1e18",
        "name": "The Drowned Reliquary",
        "symbol": "RELIQUARY",
        "deployer": "0xa08ee2f72cb737326e592a46db36b8fd617ee4a3",
        "block": 151485547,
        "ts": "2027-01-02T01:22:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7680542858d63b92f23c98acbfdd2f3e35f87d67",
        "name": "The Drowned Reliquary",
        "symbol": "RELIQUARY",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 151485503,
        "ts": "2027-01-02T01:22:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaea60a0c28f3483ce18122b2bc13d3277dca5712",
        "name": "Warcoin",
        "symbol": "WAR",
        "deployer": "0x9ddbb94a69e923378a0b13a94d07cd12ca3de056",
        "block": 151485477,
        "ts": "2027-01-02T01:22:29.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x6514f240db9c34f5029c0c72d0bba13375277777",
        "name": "Gold Onchain Living Digitally",
        "symbol": "GOLD",
        "deployer": "0x8df2971ac4dae868371b0b578387b8efe9bfaedf",
        "block": 151485420,
        "ts": "2027-01-02T01:22:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9e3a02c5b5af0844e3dcd62c388db6cb89e7aace",
        "name": "MEV Capital USDG",
        "symbol": "MEVUSDG",
        "deployer": "0x36f540acb848517ec9dd6b3b1ab6a92d9b3483ee",
        "block": 151485394,
        "ts": "2027-01-02T01:22:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdc644edbd24e53b800494e14fc07dd63969e7777",
        "name": "Gold Onchain Living Digitally",
        "symbol": "GOLD",
        "deployer": "0x0f99a51fc9f7f2687e11b71be5e1a59a84d338f4",
        "block": 151485365,
        "ts": "2027-01-02T01:22:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6d98ac1308e4f54b54f6acfa15911ce89cc2cccc",
        "name": "Higher",
        "symbol": "HIGH",
        "deployer": "0xba10260d43b3ea83ffbee8bf62425f9b538af95f",
        "block": 151485300,
        "ts": "2027-01-02T01:22:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1a6266c283eb88b05e2eeacd849fbc994fa67777",
        "name": "The Drowned Reliquary",
        "symbol": "TDR",
        "deployer": "0xc66ec3aee8a3c7caf1f301946fec524384d94693",
        "block": 151485208,
        "ts": "2027-01-02T01:21:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5fc5360d0400a0fd4f2af552add042d716f1d168",
        "name": "Global Dollar",
        "symbol": "USDG",
        "deployer": "0x264bd8291fae1d75db2c5f573b07faa6715997b5",
        "block": 151485074,
        "ts": "2027-01-02T01:21:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb51cb3cdbcee1e4c9945cc198f1f170e76cc2a78",
        "name": "War TV",
        "symbol": "WARTV",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 151484748,
        "ts": "2027-01-02T01:20:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3717443e8bec316701694abfd2aed06d9ecb7777",
        "name": "Nvidia GeForce 9600 GT",
        "symbol": "9600GT",
        "deployer": "0xe50644880ed317499fe725df4d7b593954afa6ce",
        "block": 151484587,
        "ts": "2027-01-02T01:20:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9b96d19d519694a991b9ffb34e5a200bd8fb8fbb",
        "name": "WSM",
        "symbol": "WSM",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151484472,
        "ts": "2027-01-02T01:20:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x546f0500bd317db99bcba43398949e50d1b17c44",
        "name": "BTC",
        "symbol": "BTC",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151484472,
        "ts": "2027-01-02T01:20:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x61bd43c1bda81573e3bcbada96aaa81690000a50",
        "name": "Edge Fund",
        "symbol": "EDGE",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151484472,
        "ts": "2027-01-02T01:20:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaeb2232f7c5819211c165a4ae2d9560741e78602",
        "name": "Lard Lad Donuts",
        "symbol": "LLD",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151484472,
        "ts": "2027-01-02T01:20:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7d9ec8330e2f766d66336302091303deb8c02e43",
        "name": "PEARL",
        "symbol": "PRL",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151484472,
        "ts": "2027-01-02T01:20:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9cf5e31e75dbeb8bc437a054b62e49d39e6fe171",
        "name": "Mars Fund",
        "symbol": "MARS",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151484472,
        "ts": "2027-01-02T01:20:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb8808261aedced4da90f68138eb6417d3f0c2212",
        "name": "DONUT",
        "symbol": "DONUT",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151484472,
        "ts": "2027-01-02T01:20:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe0ad9abea2473e0b766d316d332772ebd70fffa7",
        "name": "AI-Mafia-FUND",
        "symbol": "AIFUND",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151484472,
        "ts": "2027-01-02T01:20:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9c71cf5b8d39cce128e5bb0d84fe64d992038747",
        "name": "BurstingBagel",
        "symbol": "BAGEL",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151484472,
        "ts": "2027-01-02T01:20:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xce2ba9160ea833512a66a4ea788f7829642bdefc",
        "name": "Chickens By EGGS",
        "symbol": "EGGS",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151484472,
        "ts": "2027-01-02T01:20:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2ac0f457636ce3cf939a19f34713d446e841f0af",
        "name": "Cuck Capital",
        "symbol": "CUCK",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151484472,
        "ts": "2027-01-02T01:20:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf408c28f68a62842635246c7fbf5b10a478736b2",
        "name": "Banana Scale 42",
        "symbol": "BANANA",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151484472,
        "ts": "2027-01-02T01:20:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xde79ca23d1073369295c7b110a3b63120fba87eb",
        "name": "OnionSwap",
        "symbol": "ONION",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151484472,
        "ts": "2027-01-02T01:20:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6e51b79b41a8c55bde686fd7ff8e4743d8cc28b7",
        "name": "REVEX",
        "symbol": "REVX",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151484472,
        "ts": "2027-01-02T01:20:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdb724f04b72e9c3c5d08c44a9c07849edc829dda",
        "name": "Queen Ant Fund",
        "symbol": "QUEEN",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151484472,
        "ts": "2027-01-02T01:20:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x482d56d3f96351b068bd7ad83cc55837a2fd6e6c",
        "name": "Golden Hive",
        "symbol": "HIVE",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151484472,
        "ts": "2027-01-02T01:20:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xecfd7481b2145b6017f4bc80335e5d8fbabdf65f",
        "name": "Robo Foundry",
        "symbol": "ROBO",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151484472,
        "ts": "2027-01-02T01:20:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3d8ae0ad1c2c1b8630bd21b2384b33a44b11e9ed",
        "name": "Manlet",
        "symbol": "MANLET",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151484472,
        "ts": "2027-01-02T01:20:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x35e21e50f547396efc8b6fd040af1c32b4d1e74a",
        "name": "Kitty",
        "symbol": "KITTY",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151484421,
        "ts": "2027-01-02T01:20:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2074e9345ac7effeba16c8201a3406c71cab0087",
        "name": "Chungus The Frog",
        "symbol": "CHUNGUS",
        "deployer": "0xd4875af0ae4491868c1ad20c752232a6b54a3568",
        "block": 151484409,
        "ts": "2027-01-02T01:20:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf8e0ab443098c0738489b5baffbd32a1341f2289",
        "name": "Borro USDG",
        "symbol": "bUSDG",
        "deployer": "0x3a17bfff7c6fb05f8c49d3d7181849e531026896",
        "block": 151484339,
        "ts": "2027-01-02T01:20:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x907ed5e20bee6b73a733e583a2c145b074da0fe0",
        "name": "Warcoin",
        "symbol": "WAR",
        "deployer": "0xd8b4fee43cb51ac648efd2bd4515529c20477b1f",
        "block": 151484330,
        "ts": "2027-01-02T01:20:06.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x1aadced68ab8bc0c8e80127da79c55b840df8449",
        "name": "Optimus Acts Every 55ms",
        "symbol": "EVERY55MS",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 151484150,
        "ts": "2027-01-02T01:19:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x74680c9556ee6da911403906e7acc6ece6dbc1db",
        "name": "Resolver Access Token",
        "symbol": "RES",
        "deployer": "0x89c8eec57bd474816d407fe38354b8410b567da3",
        "block": 151484077,
        "ts": "2027-01-02T01:19:34.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
