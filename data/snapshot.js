/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-25T00:19:43.000Z",
    "opened_at": "2026-12-24T23:19:43.000Z",
    "window_hours": 1,
    "head_block": 146018938,
    "start_block": 145988475,
    "blocks_scanned": 30463,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 355,
    "unnamed_contracts": 0,
    "via_factory": 339,
    "no_receipt": 0,
    "candidates": 355,
    "mint_events": 8484,
    "deployers": 166,
    "roots": 442,
    "cleared_multiple": 320,
    "failed_gates": 314,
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
      "jelly-ja-accounts",
      "santa-cult-hat"
    ],
    "top": null,
    "rows": [
      {
        "root": "jelly",
        "launches": 24,
        "deployers": 22,
        "baseline_share": 0.0004,
        "multiple": 169,
        "state": "MERGED",
        "reason": "jelly + ja co-occur 96%, merged to jelly-ja-accounts"
      },
      {
        "root": "ja",
        "launches": 23,
        "deployers": 21,
        "baseline_share": 0.0004,
        "multiple": 162,
        "state": "MERGED",
        "reason": "jelly + ja co-occur 96%, merged to jelly-ja-accounts"
      },
      {
        "root": "accounts",
        "launches": 22,
        "deployers": 20,
        "baseline_share": 0.0004,
        "multiple": 154.9,
        "state": "MERGED",
        "reason": "jelly + ja co-occur 96%, merged to jelly-ja-accounts"
      },
      {
        "root": "santa",
        "launches": 9,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 63.4,
        "state": "MERGED",
        "reason": "santa + cult co-occur 100%, merged to santa-cult-hat"
      },
      {
        "root": "cult",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 42.3,
        "state": "MERGED",
        "reason": "santa + cult co-occur 100%, merged to santa-cult-hat"
      },
      {
        "root": "hat",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 42.3,
        "state": "MERGED",
        "reason": "santa + cult co-occur 100%, merged to santa-cult-hat"
      },
      {
        "root": "counterparty",
        "launches": 17,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 8.7,
        "state": "THIN",
        "reason": "counterparty: 1 deployers < 6 required"
      },
      {
        "root": "predictor",
        "launches": 17,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 8.7,
        "state": "THIN",
        "reason": "predictor: 1 deployers < 6 required"
      },
      {
        "root": "prd",
        "launches": 15,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 8.8,
        "state": "THIN",
        "reason": "prd: 1 deployers < 6 required"
      },
      {
        "root": "ctr",
        "launches": 15,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 8.6,
        "state": "THIN",
        "reason": "ctr: 1 deployers < 6 required"
      },
      {
        "root": "uniswap",
        "launches": 10,
        "deployers": 9,
        "baseline_share": 0.0509,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "uniswap: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 8,
        "deployers": 7,
        "baseline_share": 0.0424,
        "multiple": 0.5,
        "state": "BELOW",
        "reason": "uni: 0.5x over baseline < 6.0x required"
      },
      {
        "root": "dd",
        "launches": 7,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 49.3,
        "state": "THIN",
        "reason": "dd: 2 deployers < 6 required"
      },
      {
        "root": "usdg",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0203,
        "multiple": 1,
        "state": "BELOW",
        "reason": "usdg: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "fund",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0029,
        "multiple": 4.9,
        "state": "BELOW",
        "reason": "fund: 4.9x over baseline < 6.0x required"
      },
      {
        "root": "credit",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0046,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "credit: 3.1x over baseline < 6.0x required"
      },
      {
        "root": "help",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 28.2,
        "state": "THIN",
        "reason": "help: 4 launches < 5 required"
      },
      {
        "root": "jellyjelly",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 28.2,
        "state": "THIN",
        "reason": "jellyjelly: 4 launches < 5 required"
      },
      {
        "root": "kekius",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 28.2,
        "state": "THIN",
        "reason": "kekius: 4 launches < 5 required"
      },
      {
        "root": "maximus",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 28.2,
        "state": "THIN",
        "reason": "maximus: 4 launches < 5 required"
      },
      {
        "root": "shift",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 28.2,
        "state": "THIN",
        "reason": "shift: 4 launches < 5 required"
      },
      {
        "root": "somebody",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 28.2,
        "state": "THIN",
        "reason": "somebody: 4 launches < 5 required"
      },
      {
        "root": "bf",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0027,
        "multiple": 4.2,
        "state": "BELOW",
        "reason": "bf: 4.2x over baseline < 6.0x required"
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
        "root": "agent",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0068,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "agent: 1.7x over baseline < 6.0x required"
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
        "root": "nft",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0201,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "nft: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "bloated",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "bloated: 3 launches < 5 required"
      },
      {
        "root": "butt",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "butt: 3 launches < 5 required"
      },
      {
        "root": "christmas",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "christmas: 3 launches < 5 required"
      },
      {
        "root": "gen",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "gen: 3 launches < 5 required"
      },
      {
        "root": "genie",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "genie: 3 launches < 5 required"
      },
      {
        "root": "gent",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "gent: 3 launches < 5 required"
      },
      {
        "root": "mcearly",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "mcearly: 3 launches < 5 required"
      },
      {
        "root": "miller",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "miller: 3 launches < 5 required"
      },
      {
        "root": "third",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "third: 3 launches < 5 required"
      },
      {
        "root": "tts",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "tts: 3 launches < 5 required"
      },
      {
        "root": "stonk",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.001,
        "multiple": 8.5,
        "state": "THIN",
        "reason": "stonk: 3 launches < 5 required"
      },
      {
        "root": "compute",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0023,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "compute: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "bitcoin",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.003,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "bitcoin: 2.8x over baseline < 6.0x required"
      }
    ],
    "recent": [
      {
        "address": "0x6b36783efa1a783629867f27f4b7afbc953d1e18",
        "name": "ElonDih Token",
        "symbol": "ELONDIH",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 146018868,
        "ts": "2026-12-25T00:19:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8004666eee140f604514eba479012ba60ce41e18",
        "name": "dicklon",
        "symbol": "DICKLON",
        "deployer": "0x458e9cfc2d830dc054c2023bdcdb10c9bd3b5d8c",
        "block": 146018835,
        "ts": "2026-12-25T00:19:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe85624b01a216f20215c45dc51e3081087427777",
        "name": "Elonbutt",
        "symbol": "ELONBUTT",
        "deployer": "0xa8315de60b9b42c00abe95041e8534e36d79eac4",
        "block": 146018673,
        "ts": "2026-12-25T00:19:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd1493c5253099fcf0c0428566c7112181a1c1e18",
        "name": "elonkini",
        "symbol": "ELONKINI",
        "deployer": "0xd20278dc748cfe4a381e8969751873f1ab80cce4",
        "block": 146018664,
        "ts": "2026-12-25T00:19:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb6b14b378418c8f1245410baf115d132d1b41e18",
        "name": "Golf Bikini",
        "symbol": "GOLF",
        "deployer": "0xa31a6d469979fd609ab85b79c8c78a002973daf4",
        "block": 146018658,
        "ts": "2026-12-25T00:19:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5683f3a806e9540569b4a5577518e7cc2bd97777",
        "name": "Seamus",
        "symbol": "SEAMUS",
        "deployer": "0x0467cca19bfa7950bd55d3fb8897f7bfaf8f70ec",
        "block": 146018607,
        "ts": "2026-12-25T00:19:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x745ed4cea9075fba8929556f0722bbfe32ca6932",
        "name": "Tokyo Futuro Upper City Apartment",
        "symbol": "TFHOME",
        "deployer": "0x554b30efcc7bf683b6e97170c1201ebfc69de4c8",
        "block": 146018565,
        "ts": "2026-12-25T00:19:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaf661b5ae76880231e2941d5c8c5a4538295bb3b",
        "name": "Kirby",
        "symbol": "KIRBY",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 146018436,
        "ts": "2026-12-25T00:18:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5ed4fa366dc128f1fa8aa7264a23dc023c6c9f51",
        "name": "Arrowblock",
        "symbol": "ARROWBLOCK",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 146018228,
        "ts": "2026-12-25T00:18:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7aa70da7389a565b9cba3d716db86c23c09c7777",
        "name": "Jelly Accounts",
        "symbol": "JA",
        "deployer": "0xf1b5608a5528db597cf1a1e596a184499266301a",
        "block": 146018201,
        "ts": "2026-12-25T00:18:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x32a42cbfc15ecded4018d73b601bb7ee6be6b042",
        "name": "Halcyon",
        "symbol": "HALCYON",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 146018163,
        "ts": "2026-12-25T00:18:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2270a96d629951ea3339963c426fcffe3e3ffa97",
        "name": "McEarly",
        "symbol": "McEarly",
        "deployer": "0xfe9420bdb1ceeb4c8f0e7c017c5a3e9e5e4025b8",
        "block": 146018115,
        "ts": "2026-12-25T00:18:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbfeb60ce1c208d68a91e9a26f213de49204537b9",
        "name": "Santa Coin",
        "symbol": "SANTACOIN",
        "deployer": "0x420ef173d58f9ac8bc6d37f3394056cdd6661f34",
        "block": 146018055,
        "ts": "2026-12-25T00:18:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb6e2315e1de1f74376361ca6641c8b61e2ea7777",
        "name": "Alma",
        "symbol": "ALMA",
        "deployer": "0x6bdc2c784bdb8ae63851d00b6a03febadb5c778b",
        "block": 146017925,
        "ts": "2026-12-25T00:17:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6c08f36999d9d4feea34a3c7077ff9dbbbe45d61",
        "name": "Rivvet.fun",
        "symbol": "RIVVET",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 146017923,
        "ts": "2026-12-25T00:17:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe40d6657e1b05f29b86983ce974c4ede5b307777",
        "name": "Maildrop",
        "symbol": "MAIL",
        "deployer": "0xb2aad75e999cc156b417d6370db2a72cf377af6c",
        "block": 146017761,
        "ts": "2026-12-25T00:17:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x210958ae600b3233dcfe784c2e26b78683aad704",
        "name": "Fug",
        "symbol": "FUG",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 146017495,
        "ts": "2026-12-25T00:16:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfa22dd89f19dc3689540f4a8c4c1f437b3208ecd",
        "name": "Predictor-0c4dd66a",
        "symbol": "PRD-0c4dd66a",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 146017376,
        "ts": "2026-12-25T00:16:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0a70bc7d0a96efab44ec4c80f644c96f98fafb0b",
        "name": "Counterparty-0c4dd66a",
        "symbol": "CTR-0c4dd66a",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 146017376,
        "ts": "2026-12-25T00:16:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb98ec1811a821edb3589817aceaac15c66b5d108",
        "name": "Vestigon",
        "symbol": "VESTIGON",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 146017301,
        "ts": "2026-12-25T00:16:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x57e2a51901d43bd0bb3abe69cd98b05b437401d4",
        "name": "This Could Be Us",
        "symbol": "US2",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 146017221,
        "ts": "2026-12-25T00:16:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbd74dc0fa0166a66635cc532cdc3ef9d885b4db8",
        "name": "Starbase Data Nvidia X SpaceX",
        "symbol": "STARBASE",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 146016738,
        "ts": "2026-12-25T00:15:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x67a2f0b42416fdb9f3a33f2d62b4769f25fe7777",
        "name": "Stonkd",
        "symbol": "STONKD",
        "deployer": "0x08cdbdf213de0383bd9a4b06389b7d56610a78de",
        "block": 146016717,
        "ts": "2026-12-25T00:15:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9c33545460a61472a56bae53d2ca2860d741ef1a",
        "name": "Kekius Maximus",
        "symbol": "KEK",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 146016619,
        "ts": "2026-12-25T00:15:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x68d9969ec71b09b703a291bec779033edeafc88c",
        "name": "eBTC",
        "symbol": "eBTC",
        "deployer": "0x5e1a23d13cc6debb06c0c4fed778f0e22d360201",
        "block": 146016574,
        "ts": "2026-12-25T00:15:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfdc462123ae3f031176ff6f91700377b9ba95465",
        "name": "Hexanova CLI",
        "symbol": "HEXANOVA",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 146016404,
        "ts": "2026-12-25T00:14:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5c2966c1ae03ed149d861695aba8f48c31b71e18",
        "name": "GROK XMAS",
        "symbol": "GROXMAS",
        "deployer": "0xf7093908040391c187f7644c4e42f7fe6f76cc88",
        "block": 146016367,
        "ts": "2026-12-25T00:14:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb6c96633e4732dfde36b3e8785dea789933676b4",
        "name": "The Art",
        "symbol": "art",
        "deployer": "0xe0ce1b9e1b75daa6b57e135fabf81b72dad976c1",
        "block": 146016139,
        "ts": "2026-12-25T00:14:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7b7d2f96d17b9576f8129be2ccf018dfdb45cc7f",
        "name": "stackup",
        "symbol": "STACK",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 146015892,
        "ts": "2026-12-25T00:13:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0f0fdee658e3f3962fda82df8b5d2877477aff5f",
        "name": "Bloated Miller Butt Token",
        "symbol": "BMBT",
        "deployer": "0x742917f8910a7eb17d0101209f7f4ee1f40e3259",
        "block": 146015747,
        "ts": "2026-12-25T00:13:24.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x04cd31383984aac50eb8ec7014e3c5489f557777",
        "name": "Der",
        "symbol": "DER",
        "deployer": "0xa8315de60b9b42c00abe95041e8534e36d79eac4",
        "block": 146015690,
        "ts": "2026-12-25T00:13:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x32070cddfb011b21bf2f4558b12a2e1cdcc11515",
        "name": "The Crypto Bull",
        "symbol": "VLAD",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 146015596,
        "ts": "2026-12-25T00:13:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbadb9e46057ce4b0261b31e3f9fe8adf25e61e18",
        "name": "NAKEDLON",
        "symbol": "NAKEDLON",
        "deployer": "0xf7093908040391c187f7644c4e42f7fe6f76cc88",
        "block": 146015535,
        "ts": "2026-12-25T00:13:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x35f5b08071c63b34d81c359f6f6d69399e3ed5df",
        "name": "Stature finance",
        "symbol": "STATURE",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 146015525,
        "ts": "2026-12-25T00:12:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd6bcc633b4f435eb90dc73209fa5bda951e56db2",
        "name": "Liquid Shares",
        "symbol": "aLS",
        "deployer": "0x30dc41538266121f9824997ff08fa1526b964c9a",
        "block": 146015512,
        "ts": "2026-12-25T00:12:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xad06411c91b83d2c96cd32a366edd7359d4c1e18",
        "name": "Elonbuttsandals To",
        "symbol": "EBS",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 146015494,
        "ts": "2026-12-25T00:12:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc7d36c1acbccfef3506caf3dc0463466cf8f1e18",
        "name": "Sandalon",
        "symbol": "SANDALON",
        "deployer": "0x458e9cfc2d830dc054c2023bdcdb10c9bd3b5d8c",
        "block": 146015372,
        "ts": "2026-12-25T00:12:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3e93d2691191e28fa1227a6bb2b6c9ead745d49c",
        "name": "FLOAT",
        "symbol": "FLOAT",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 146015224,
        "ts": "2026-12-25T00:12:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6a5892a35fc701f856ec72f0087d32e659581e18",
        "name": "Elonbutt",
        "symbol": "ELONBUTT",
        "deployer": "0xcae860b8724e0693123a2156ee8ef4f98859c402",
        "block": 146015218,
        "ts": "2026-12-25T00:12:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb3d29607604502473a34739ec721dc3688a07777",
        "name": "AnonAPI",
        "symbol": "ANONAPI",
        "deployer": "0x0467cca19bfa7950bd55d3fb8897f7bfaf8f70ec",
        "block": 146015101,
        "ts": "2026-12-25T00:12:11.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
