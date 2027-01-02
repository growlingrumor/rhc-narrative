/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2027-01-02T14:59:05.000Z",
    "opened_at": "2027-01-02T13:59:05.000Z",
    "window_hours": 1,
    "head_block": 151847559,
    "start_block": 151818449,
    "blocks_scanned": 29110,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 247,
    "unnamed_contracts": 0,
    "via_factory": 238,
    "no_receipt": 0,
    "candidates": 247,
    "mint_events": 7476,
    "deployers": 165,
    "roots": 383,
    "cleared_multiple": 264,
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
    "themes": [
      "grok-boy-grokboy"
    ],
    "top": null,
    "rows": [
      {
        "root": "grok",
        "launches": 12,
        "deployers": 12,
        "baseline_share": 0.0011,
        "multiple": 44.2,
        "state": "MERGED",
        "reason": "grok + boy co-occur 100%, merged to grok-boy-grokboy"
      },
      {
        "root": "boy",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 81,
        "state": "MERGED",
        "reason": "grok + boy co-occur 100%, merged to grok-boy-grokboy"
      },
      {
        "root": "grokboy",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 81,
        "state": "MERGED",
        "reason": "grok + boy co-occur 100%, merged to grok-boy-grokboy"
      },
      {
        "root": "game",
        "launches": 27,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 218.6,
        "state": "THIN",
        "reason": "game: 1 deployers < 6 required"
      },
      {
        "root": "bond",
        "launches": 27,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 136.6,
        "state": "THIN",
        "reason": "bond: 1 deployers < 6 required"
      },
      {
        "root": "usdg",
        "launches": 9,
        "deployers": 8,
        "baseline_share": 0.0203,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "usdg: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "prd",
        "launches": 8,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 6.7,
        "state": "THIN",
        "reason": "prd: 1 deployers < 6 required"
      },
      {
        "root": "ctr",
        "launches": 8,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 6.6,
        "state": "THIN",
        "reason": "ctr: 1 deployers < 6 required"
      },
      {
        "root": "counterparty",
        "launches": 8,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 5.9,
        "state": "BELOW",
        "reason": "counterparty: 5.9x over baseline < 6.0x required"
      },
      {
        "root": "predictor",
        "launches": 8,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 5.9,
        "state": "BELOW",
        "reason": "predictor: 5.9x over baseline < 6.0x required"
      },
      {
        "root": "hood",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0108,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "hood: 2.2x over baseline < 6.0x required"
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
        "root": "positions",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0167,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "positions: 1.2x over baseline < 6.0x required"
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
        "root": "grokcade",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 40.5,
        "state": "THIN",
        "reason": "grokcade: 4 launches < 5 required"
      },
      {
        "root": "grokmaxxing",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 40.5,
        "state": "THIN",
        "reason": "grokmaxxing: 4 launches < 5 required"
      },
      {
        "root": "obtc",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 40.5,
        "state": "THIN",
        "reason": "obtc: 4 launches < 5 required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "aero: 2.9x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0069,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "staked: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0201,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "nft: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "apes",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 30.4,
        "state": "THIN",
        "reason": "apes: 3 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 30.4,
        "state": "THIN",
        "reason": "ghood: 3 launches < 5 required"
      },
      {
        "root": "nemotron",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 30.4,
        "state": "THIN",
        "reason": "nemotron: 3 launches < 5 required"
      },
      {
        "root": "vault",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0024,
        "multiple": 5.1,
        "state": "BELOW",
        "reason": "vault: 5.1x over baseline < 6.0x required"
      },
      {
        "root": "bucket",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0036,
        "multiple": 3.4,
        "state": "BELOW",
        "reason": "bucket: 3.4x over baseline < 6.0x required"
      },
      {
        "root": "fun",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0044,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "fun: 2.8x over baseline < 6.0x required"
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
        "root": "uni",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0424,
        "multiple": 0.3,
        "state": "BELOW",
        "reason": "uni: 0.3x over baseline < 6.0x required"
      },
      {
        "root": "ab",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.2,
        "state": "THIN",
        "reason": "ab: 2 launches < 5 required"
      },
      {
        "root": "bnkr",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.2,
        "state": "THIN",
        "reason": "bnkr: 2 launches < 5 required"
      },
      {
        "root": "cbb",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.2,
        "state": "THIN",
        "reason": "cbb: 2 launches < 5 required"
      },
      {
        "root": "colony",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.2,
        "state": "THIN",
        "reason": "colony: 2 launches < 5 required"
      },
      {
        "root": "de",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.2,
        "state": "THIN",
        "reason": "de: 2 launches < 5 required"
      },
      {
        "root": "infected",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.2,
        "state": "THIN",
        "reason": "infected: 2 launches < 5 required"
      },
      {
        "root": "jacket",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.2,
        "state": "THIN",
        "reason": "jacket: 2 launches < 5 required"
      },
      {
        "root": "jcat",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.2,
        "state": "THIN",
        "reason": "jcat: 2 launches < 5 required"
      },
      {
        "root": "parity",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.2,
        "state": "THIN",
        "reason": "parity: 2 launches < 5 required"
      },
      {
        "root": "wsm",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.2,
        "state": "THIN",
        "reason": "wsm: 2 launches < 5 required"
      },
      {
        "root": "xgames",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.2,
        "state": "THIN",
        "reason": "xgames: 2 launches < 5 required"
      },
      {
        "root": "corp",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0007,
        "multiple": 11.6,
        "state": "THIN",
        "reason": "corp: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x9f1dd9e159d3f6052ae9e44fcc5b197764b43e05",
        "name": "Predictor-55a12776",
        "symbol": "PRD-55a12776",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 151847351,
        "ts": "2027-01-02T14:58:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x727217075ef9fdf68dcf3702938bf5f3b2910587",
        "name": "Counterparty-55a12776",
        "symbol": "CTR-55a12776",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 151847351,
        "ts": "2027-01-02T14:58:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x130083a77eb384418d8edfa4e62b210b2c0cbda2",
        "name": "Bundled Blocks",
        "symbol": "BLOCKS",
        "deployer": "0x8a6c877cb5600021ebe25907c9bae76b50c7850f",
        "block": 151847318,
        "ts": "2027-01-02T14:58:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1a700dbd585df7d94f9afa445f529637c3267777",
        "name": "Grok Boy",
        "symbol": "GROKBOY",
        "deployer": "0x0842dea3b43da5fdc03a44b1aa6442c2726b686e",
        "block": 151847231,
        "ts": "2027-01-02T14:58:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6dded928f111e6a3e59b2f8104d18cba9554c794",
        "name": "Grok5.fun",
        "symbol": "GROK5FUN",
        "deployer": "0xc18647737e26e1402192b75a5d6f9b39171c0b4b",
        "block": 151847172,
        "ts": "2027-01-02T14:58:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6cd2a2432e6a561f8fe3d84ddd13ba6eb7e24686",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x08493630967083ca4d781ce77952b1f39ead6ffa",
        "block": 151846765,
        "ts": "2027-01-02T14:57:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9fc7962b3eec0c1031661ae937d3ceb127650087",
        "name": "One in a Krillion",
        "symbol": "Krillion",
        "deployer": "0x34800796b9af08ff48370c1023601d0597f3b431",
        "block": 151846524,
        "ts": "2027-01-02T14:56:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa33ef2d57044c815ad501eac269193b25ba32fe8",
        "name": "DIVIDEND_TRACKER",
        "symbol": "DIVIDEND_TRACKER",
        "deployer": "0x08493630967083ca4d781ce77952b1f39ead6ffa",
        "block": 151846436,
        "ts": "2027-01-02T14:56:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe49c2e5fcf2540f00f440124b2f3c8fe28e452d6",
        "name": "Hobnail",
        "symbol": "HOBNL",
        "deployer": "0x2088d7a1c3dc39082728b48ab1743b56ac35eb0b",
        "block": 151846142,
        "ts": "2027-01-02T14:55:56.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x72c3e0a31d4cc0f5a588f75219cc5c137e3a97d4",
        "name": "Predictor-a252879c",
        "symbol": "PRD-a252879c",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 151846038,
        "ts": "2027-01-02T14:55:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe170c35f1559c1b7328b36b40dba5c6007398eea",
        "name": "Counterparty-a252879c",
        "symbol": "CTR-a252879c",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 151846038,
        "ts": "2027-01-02T14:55:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x36d39f8191d3afe9a4e2a76c1df248d4c2ef705b",
        "name": "Predictor-79e9ab70",
        "symbol": "PRD-79e9ab70",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 151845731,
        "ts": "2027-01-02T14:55:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x33fb84a8dee4c9d04dc77c3fac9d75ab469dc176",
        "name": "Counterparty-79e9ab70",
        "symbol": "CTR-79e9ab70",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 151845731,
        "ts": "2027-01-02T14:55:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x63c12667638f2ae6fc6ae09b43d98ec84a8586ea",
        "name": "Wrapped Staked NET",
        "symbol": "wsNET",
        "deployer": "0xf111002193501afdbb3495d2fcae4d79f20e33df",
        "block": 151845721,
        "ts": "2027-01-02T14:54:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd2ae7ecce63a0444d487b708402e8f2436090800",
        "name": "Hexncoin",
        "symbol": "HEXN",
        "deployer": "0x329ca263df30c3e506c39081403ec95d5942ece8",
        "block": 151845710,
        "ts": "2027-01-02T14:54:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8b12b8af8fc09797983f2389f8f61f5dbc2c10fa",
        "name": "DOGE",
        "symbol": "DOGE",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151845248,
        "ts": "2027-01-02T14:53:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xac1d4ebaaf060d1309b74d6bef58aff07ad4a376",
        "name": "corp",
        "symbol": "437",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151845248,
        "ts": "2027-01-02T14:53:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x96659e7168d73f8bf14f7f5c99dd638e2db8819d",
        "name": "Mars Colony",
        "symbol": "MARS",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151845248,
        "ts": "2027-01-02T14:53:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaeacc68de97a25dca11f4d389d0a44d4f0457777",
        "name": "Project RatNES",
        "symbol": "RATNES",
        "deployer": "0x0f99a51fc9f7f2687e11b71be5e1a59a84d338f4",
        "block": 151845037,
        "ts": "2027-01-02T14:53:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe7e16e8f3b9979d7e31657e32a17cfeb665290e6",
        "name": "$Bond Game Token",
        "symbol": "CACAO",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 151844991,
        "ts": "2027-01-02T14:53:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc1e34666c197d7791b5089f5d79b78c4acd0a7d8",
        "name": "$Bond Game Token",
        "symbol": "FIG",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 151844963,
        "ts": "2027-01-02T14:53:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5b337a6fefb92602c7c1c2dd474bb4bd5baad24e",
        "name": "$Bond Game Token",
        "symbol": "TEA",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 151844802,
        "ts": "2027-01-02T14:52:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb12ad3c72e1d1206ccc50e5cec8e038a189c5795",
        "name": "$Bond Game Token",
        "symbol": "CHILI",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 151844779,
        "ts": "2027-01-02T14:52:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc077819c1d12594ade1a5fc8266793a39aa2a52c",
        "name": "Tundish",
        "symbol": "TNDSH",
        "deployer": "0x97859f45575ceea13a8fbea5be6a2100b1e434b6",
        "block": 151844751,
        "ts": "2027-01-02T14:52:46.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8ca6d144e4f0cd37db38562561c70794fd4a7044",
        "name": "$Bond Game Token",
        "symbol": "STONE",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 151844721,
        "ts": "2027-01-02T14:52:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1310bf955cc84d346393148bc475e1893c0a395c",
        "name": "Grok5.fun",
        "symbol": "GROK5FUN",
        "deployer": "0x282b8318541c4e0386d646ec1fb5cd5a4d0c3c83",
        "block": 151844205,
        "ts": "2027-01-02T14:51:35.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xb132c80905ee950b4928ef74d9375c8d4b5c1e18",
        "name": "God Bless the brave",
        "symbol": "GBB",
        "deployer": "0xbdefe5591eb93c3e8ae31a3af36173f86fcbb7a9",
        "block": 151844195,
        "ts": "2027-01-02T14:51:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd881830feafb6ffc3a1d5ca26ed73ad02cdb9a42",
        "name": "Crack",
        "symbol": "CRACK",
        "deployer": "0x927b429b8ef1110b7fb3e9842fd135d0f2dc7cc5",
        "block": 151843872,
        "ts": "2027-01-02T14:50:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe4c295e211465f43915a6fd316bb88216aaa1e18",
        "name": "X Theft Auto",
        "symbol": "XTA",
        "deployer": "0x4e53e5d5620c154e2a03ccb1c9756020a54b1f4a",
        "block": 151843606,
        "ts": "2027-01-02T14:50:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x19993b3cf15c1055063468eb932f5e335a7526ea",
        "name": "memecoin",
        "symbol": "MEME",
        "deployer": "0x73a063c96b5d67863deaa7b163207e769a7c2cee",
        "block": 151843352,
        "ts": "2027-01-02T14:49:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8697bb63743678640710b1270e98772a29642b3c",
        "name": "Volatile AMM - WETH/UP",
        "symbol": "vAMM-WETH/UP",
        "deployer": "0x3a03f93f585303ea44c0ffea9dcc3423e2304b30",
        "block": 151843325,
        "ts": "2027-01-02T14:49:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xac76d70ee8107422d1df14f7b75b5dae1a471e18",
        "name": "GUT BUDDY",
        "symbol": "GB",
        "deployer": "0x9542290aa33920970b0c73a92784bce6b66f90a6",
        "block": 151843201,
        "ts": "2027-01-02T14:49:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbdd4272ca796cb7cf1eede735e14d95e63efc4e2",
        "name": "Zombie Punk Hood",
        "symbol": "PMOD",
        "deployer": "0xdce6fb43fd27d6ae88041477e0dd23d244adefac",
        "block": 151843115,
        "ts": "2027-01-02T14:49:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x608d668ec4fab4a7700c29ea6cba17db518a114b",
        "name": "Kaoki Smoke Test",
        "symbol": "KSMOKE",
        "deployer": "0x30d3800de4c42f9fccb84f46d6632b18c1f70d4a",
        "block": 151843041,
        "ts": "2027-01-02T14:49:13.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x391be6eb5067df2d9725d70baa7bc153fcba9e02",
        "name": "Grok Boy",
        "symbol": "GROKBOY",
        "deployer": "0x0f2927f3717741ee738cb8106b5ea8cee1e0d3d1",
        "block": 151842842,
        "ts": "2027-01-02T14:48:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3ad512f170c481dd5031e65157969c074f18d80a",
        "name": "The 5th Companion by WFit",
        "symbol": "The 5th Companion",
        "deployer": "0x76443f52feb3561aaa71a01300602eb0b052bd45",
        "block": 151842722,
        "ts": "2027-01-02T14:48:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc20b5d671bc8e5c2f5b358473758e7a003e1c438",
        "name": "THE ELONVERSE",
        "symbol": "ELON",
        "deployer": "0x2ccc152ad68419f777531e6a40a52325e2a80ee2",
        "block": 151842706,
        "ts": "2027-01-02T14:48:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc5794898fa7680bb4953e52836ddc5114bd47777",
        "name": "Grok5.fun",
        "symbol": "GROK5FUN",
        "deployer": "0xca23ab070fc04b37635119fe23aac64d1119306a",
        "block": 151842592,
        "ts": "2027-01-02T14:48:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3e2a2edb44b11856e21aaf09b9a15db999a0ccff",
        "name": "Peter Bucket",
        "symbol": "bPeter",
        "deployer": "0x2ccc152ad68419f777531e6a40a52325e2a80ee2",
        "block": 151842588,
        "ts": "2027-01-02T14:48:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x48b39a6638c002c1d4bc21ebfe502b1dbe73a51c",
        "name": "Bucket: Big Tech",
        "symbol": "bTECH",
        "deployer": "0x2ccc152ad68419f777531e6a40a52325e2a80ee2",
        "block": 151842514,
        "ts": "2027-01-02T14:48:13.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
