/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-26T20:15:01.000Z",
    "opened_at": "2026-12-26T19:15:01.000Z",
    "window_hours": 1,
    "head_block": 147257069,
    "start_block": 147229581,
    "blocks_scanned": 27488,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 278,
    "unnamed_contracts": 0,
    "via_factory": 262,
    "no_receipt": 0,
    "candidates": 278,
    "mint_events": 7364,
    "deployers": 160,
    "roots": 401,
    "cleared_multiple": 291,
    "failed_gates": 288,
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
      "checkitmorty-morty",
      "rh"
    ],
    "top": {
      "root": "rh",
      "launches": 8,
      "deployers": 6,
      "baseline_share": 0.0036,
      "multiple": 8,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "rh",
        "launches": 8,
        "deployers": 6,
        "baseline_share": 0.0036,
        "multiple": 8,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "checkitmorty",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 71.9,
        "state": "MERGED",
        "reason": "checkitmorty + morty co-occur 67%, merged to checkitmorty-morty"
      },
      {
        "root": "morty",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 62.9,
        "state": "MERGED",
        "reason": "checkitmorty + morty co-occur 67%, merged to checkitmorty-morty"
      },
      {
        "root": "uniswap",
        "launches": 11,
        "deployers": 11,
        "baseline_share": 0.0509,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "uniswap: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0424,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "uni: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0203,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "usdg: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "christmas",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 54,
        "state": "THIN",
        "reason": "christmas: 5 deployers < 6 required"
      },
      {
        "root": "nft",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "nft: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "nietzschean",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 45,
        "state": "THIN",
        "reason": "nietzschean: 5 deployers < 6 required"
      },
      {
        "root": "chop",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0041,
        "multiple": 4.4,
        "state": "BELOW",
        "reason": "chop: 4.4x over baseline < 6.0x required"
      },
      {
        "root": "ctr",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "ctr: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "prd",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "prd: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "counterparty",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 3.3,
        "state": "BELOW",
        "reason": "counterparty: 3.3x over baseline < 6.0x required"
      },
      {
        "root": "predictor",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 3.3,
        "state": "BELOW",
        "reason": "predictor: 3.3x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0058,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "dog: 3.1x over baseline < 6.0x required"
      },
      {
        "root": "brick",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 36,
        "state": "THIN",
        "reason": "brick: 4 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 36,
        "state": "THIN",
        "reason": "ghood: 4 launches < 5 required"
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
        "root": "blasted",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27,
        "state": "THIN",
        "reason": "blasted: 3 launches < 5 required"
      },
      {
        "root": "brooklyn",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27,
        "state": "THIN",
        "reason": "brooklyn: 3 launches < 5 required"
      },
      {
        "root": "dovekie",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27,
        "state": "THIN",
        "reason": "dovekie: 3 launches < 5 required"
      },
      {
        "root": "driver",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27,
        "state": "THIN",
        "reason": "driver: 3 launches < 5 required"
      },
      {
        "root": "mandy",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27,
        "state": "THIN",
        "reason": "mandy: 3 launches < 5 required"
      },
      {
        "root": "printer",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27,
        "state": "THIN",
        "reason": "printer: 3 launches < 5 required"
      },
      {
        "root": "uber",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27,
        "state": "THIN",
        "reason": "uber: 3 launches < 5 required"
      },
      {
        "root": "vest",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27,
        "state": "THIN",
        "reason": "vest: 3 launches < 5 required"
      },
      {
        "root": "invest",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0007,
        "multiple": 15.4,
        "state": "THIN",
        "reason": "invest: 3 launches < 5 required"
      },
      {
        "root": "infinite",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0008,
        "multiple": 13.5,
        "state": "THIN",
        "reason": "infinite: 3 launches < 5 required"
      },
      {
        "root": "money",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0018,
        "multiple": 6,
        "state": "THIN",
        "reason": "money: 3 launches < 5 required"
      },
      {
        "root": "zero",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.002,
        "multiple": 5.4,
        "state": "BELOW",
        "reason": "zero: 5.4x over baseline < 6.0x required"
      },
      {
        "root": "cash",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0021,
        "multiple": 5.1,
        "state": "BELOW",
        "reason": "cash: 5.1x over baseline < 6.0x required"
      },
      {
        "root": "project",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0024,
        "multiple": 4.5,
        "state": "BELOW",
        "reason": "project: 4.5x over baseline < 6.0x required"
      },
      {
        "root": "bucket",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0036,
        "multiple": 3,
        "state": "BELOW",
        "reason": "bucket: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "credit",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0046,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "credit: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "amm",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0062,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "amm: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0083,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "volatile: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.013,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "cat: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0167,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "positions: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0513,
        "multiple": 0.2,
        "state": "BELOW",
        "reason": "robinhood: 0.2x over baseline < 6.0x required"
      },
      {
        "root": "animals",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 18,
        "state": "THIN",
        "reason": "animals: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x84b40a9a919dde335594a9daca489ba4fe02d2f2",
        "name": "Parichka",
        "symbol": "PARICHKA",
        "deployer": "0x5f04552d7a8fbee82905c37db1a792682b063efa",
        "block": 147256911,
        "ts": "2026-12-26T20:14:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4d3f37a965b21ab4122e92dd41d2693e742c883b",
        "name": "Ripe DAO Governance Token",
        "symbol": "RIPE",
        "deployer": "0x99e06797c9feb52391e2c14718f001be71ec1519",
        "block": 147256764,
        "ts": "2026-12-26T20:14:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcfcf01eb73671d2cc6b56a71b68ec4db574de47a",
        "name": "Blockrons  RH",
        "symbol": "blockrons",
        "deployer": "0x01ab437154c1af656a20fc0c815f11641357bef4",
        "block": 147256723,
        "ts": "2026-12-26T20:14:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xef85fd22a88ccebdc9cea7174d8c6116f71a821e",
        "name": "Person Of The Decade",
        "symbol": "SAM",
        "deployer": "0x5661533d4ba494dbf85da5f5d1fd50bb090d5d53",
        "block": 147256602,
        "ts": "2026-12-26T20:13:57.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc82c135febdfb11f3bc50c3d8524821d851ff98f",
        "name": "Chop KUDO",
        "symbol": "chKUDO",
        "deployer": "0x363454c8813a82c929e44c64e767bc5e9347b6f8",
        "block": 147256163,
        "ts": "2026-12-26T20:13:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1ff03223146b11e7166137daa243a949ea097777",
        "name": "2026",
        "symbol": "2026",
        "deployer": "0xf23c3a3d96d504c4c889ce37bd2b0e35edd38c52",
        "block": 147255954,
        "ts": "2026-12-26T20:12:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2b5cd766b280dc57cd027dbdc268fd3fa4868eaa",
        "name": "Dog in Vest",
        "symbol": "INVEST",
        "deployer": "0x63084294c4d9cc40f8f1542a8a9f9ab8f8246fa1",
        "block": 147255935,
        "ts": "2026-12-26T20:12:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x35e21e50f547396efc8b6fd040af1c32b4d1e74a",
        "name": "Kitty",
        "symbol": "KITTY",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 147255930,
        "ts": "2026-12-26T20:12:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9522d96d39681bdd363f75b57eceea395b737b24",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x2f3fa9b474ea47065a8ccc711dbe4ce59062c130",
        "block": 147255915,
        "ts": "2026-12-26T20:12:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7531204a49dc529e96a592a1c05b3e1407ff7777",
        "name": "Dog In Vest",
        "symbol": "INVEST",
        "deployer": "0x5be0d1cb177400455c766055cc634261d5e109df",
        "block": 147255907,
        "ts": "2026-12-26T20:12:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x642ddc34189feff580fe5b0a9ed15c59cd5c1e18",
        "name": "Christmas Cat",
        "symbol": "CHRISTMAS",
        "deployer": "0x8221728d0d6d666c4f6d52805ff701268bce295a",
        "block": 147255825,
        "ts": "2026-12-26T20:12:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9881bb655d542a352abbb0a50970db7661d1170f",
        "name": "Pepe++",
        "symbol": "PEPE",
        "deployer": "0x2f3fa9b474ea47065a8ccc711dbe4ce59062c130",
        "block": 147255802,
        "ts": "2026-12-26T20:12:17.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x9780b6d5306f8bcdbea844a38bf92bcafd7b1e18",
        "name": "Dog in Vest",
        "symbol": "INVEST",
        "deployer": "0x63084294c4d9cc40f8f1542a8a9f9ab8f8246fa1",
        "block": 147255763,
        "ts": "2026-12-26T20:12:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0ab7a9a91aef0c16953cc3667d4be5a04a73a140",
        "name": "CheckitMorty",
        "symbol": "MORTY",
        "deployer": "0xa1634e8cbfce93f0514f1b72c001078db86b5863",
        "block": 147255659,
        "ts": "2026-12-26T20:11:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd88865e611f85730dbf7bdd1f97069cdcd6f5aad",
        "name": "The Investor",
        "symbol": "Investor",
        "deployer": "0x4c27c9f67169e90fd03f9baa45c29acb888c052d",
        "block": 147255320,
        "ts": "2026-12-26T20:11:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xef35b6974999e732acb79038d2b39ebed9a30cd9",
        "name": "Plumps Test",
        "symbol": "PLUMPSTEST",
        "deployer": "0xa77a24cadc2b818bee43246a05eeed3144500679",
        "block": 147255316,
        "ts": "2026-12-26T20:11:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x433babfcc38baf3425372f3e822445dadbcb3cd0",
        "name": "Cryptomas",
        "symbol": "CRYPTOMAS",
        "deployer": "0xae57055c8f388a4966073e8663d5421d898a71f6",
        "block": 147255245,
        "ts": "2026-12-26T20:11:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb28552aed1eedccae8e46b5dd57ec6d1b082a6d5",
        "name": "Christmas Inu",
        "symbol": "CI",
        "deployer": "0x63084294c4d9cc40f8f1542a8a9f9ab8f8246fa1",
        "block": 147255243,
        "ts": "2026-12-26T20:11:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbb2428a0bd42022771b488bee8c4fa6e08f57777",
        "name": "Christmas",
        "symbol": "CHRISTMAS",
        "deployer": "0xa2cff289bf88fc2e4e0af0a9e95c4460876dae0e",
        "block": 147255230,
        "ts": "2026-12-26T20:11:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4ab10466734ed85c384f3b34288877a4f62f7428",
        "name": "Christmas Coin",
        "symbol": "Christmas",
        "deployer": "0xd3f3b404a2bd51d2e65a75adbc495692cb8dffe8",
        "block": 147255226,
        "ts": "2026-12-26T20:11:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3a13506208ac9a0a3b43a5d85ba2e67251bfb3ca",
        "name": "Christmas",
        "symbol": "CHRISTMAS",
        "deployer": "0x63084294c4d9cc40f8f1542a8a9f9ab8f8246fa1",
        "block": 147255191,
        "ts": "2026-12-26T20:11:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdd881a4447f95d71b7b32bfd762f428531aaef35",
        "name": "Chill Pills",
        "symbol": "CHILL",
        "deployer": "0xe209e0047731aa494289e1af9a0d03da19c5ef08",
        "block": 147255189,
        "ts": "2026-12-26T20:11:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5fdb13fe427f1c24e017cbe7e824f256ca59d563",
        "name": "The Investor",
        "symbol": "INVESTOR",
        "deployer": "0xbd55481db320baf74e59028652c0d8ff6c51fb88",
        "block": 147255188,
        "ts": "2026-12-26T20:11:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4e164e8342055fcb25a770a711779119c78bd156",
        "name": "Christmas",
        "symbol": "Christmas",
        "deployer": "0xeed9ea57e39a7915d5e39ad43b361bee31e8696e",
        "block": 147255176,
        "ts": "2026-12-26T20:11:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbc31c6fcadf8588a8416e3496ba2f97136df514f",
        "name": "Cow Aero AI-USDG",
        "symbol": "cowAeroAI-USDG",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 147255145,
        "ts": "2026-12-26T20:10:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1d0ddf7eb33e50cc794a8071ccb93f426e8340f4",
        "name": "Reward Cow Aero AI-USDG",
        "symbol": "rcowAeroAI-USDG",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 147255145,
        "ts": "2026-12-26T20:10:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x281dc83152f4a954a9eef444628402e265a3cba3",
        "name": "Box Cat",
        "symbol": "BOXCAT",
        "deployer": "0xd664cdc2292ad55fc65840a42771436f7ca8d752",
        "block": 147255091,
        "ts": "2026-12-26T20:10:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd04d8f42f5a0d04b77f7806171400839f9701f9a",
        "name": "Chrome Squirrel",
        "symbol": "CHRM",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 147254898,
        "ts": "2026-12-26T20:10:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x90070ba627b3b6c7816f2a9184f22899558e7777",
        "name": "Afterparty",
        "symbol": "PARTY",
        "deployer": "0x7af917d45a4900bb0e56eb162f519a19a3b81918",
        "block": 147254874,
        "ts": "2026-12-26T20:10:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb2a5ccfd2df672e97ff1107e465bfbc392ba2d8e",
        "name": "Aetheryn V3",
        "symbol": "AETH3",
        "deployer": "0xb42f812a44c22cc6b861478900401ee759ebead6",
        "block": 147254748,
        "ts": "2026-12-26T20:10:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2bb9161da527ab872e7c0bc4c437a13cb149b371",
        "name": "Simian Mutant Syndicate",
        "symbol": "SMS",
        "deployer": "0x01ab437154c1af656a20fc0c815f11641357bef4",
        "block": 147254694,
        "ts": "2026-12-26T20:10:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8c42294ae6e7a22399ef41d89287bb8c1a93d7a3",
        "name": "Limo",
        "symbol": "LIMO",
        "deployer": "0x397707c35d586d07df98ce4fee50bc2e34c68c76",
        "block": 147254354,
        "ts": "2026-12-26T20:09:15.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xe47765c3e26f67de9773abb2b5d99ba67d320616",
        "name": "Rekt Hood Invaders",
        "symbol": "REKTINVADER",
        "deployer": "0xe209e0047731aa494289e1af9a0d03da19c5ef08",
        "block": 147254047,
        "ts": "2026-12-26T20:08:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x129b87f10e1f7e824434a3fc66d2e5e73bb57777",
        "name": "PIE",
        "symbol": "PIE",
        "deployer": "0x7724b3b8945b40ed09fc6518fe4d660ef6fada21",
        "block": 147254044,
        "ts": "2026-12-26T20:08:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe2643db764a61060b34b698f83f7d7e9d5698e4d",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x88943029ad438392f2a4b17b65a8dd55a2eae742",
        "block": 147253970,
        "ts": "2026-12-26T20:08:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfb5f15cc87f29132edadf5a768310d4826457777",
        "name": "The Nietzschean Uber Driver",
        "symbol": "UBERDRIVER",
        "deployer": "0xbabfd73a1156aaee103eb09573bb2eed32cbbc64",
        "block": 147253953,
        "ts": "2026-12-26T20:08:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdd3b38caa69716a27b9ab959d00af282c7ee2d46",
        "name": "Justice For Poppy",
        "symbol": "Poppy",
        "deployer": "0x88943029ad438392f2a4b17b65a8dd55a2eae742",
        "block": 147253869,
        "ts": "2026-12-26T20:08:13.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x68225e4214edd2adeef661a7f1399cf853592ff7",
        "name": "CheckitMorty",
        "symbol": "Morty",
        "deployer": "0x49eeaf0b7549db54f0192d2c4b75fd9d4f234bab",
        "block": 147253864,
        "ts": "2026-12-26T20:08:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x213870083d30fb6af571f609df3779225f350df7",
        "name": "Wallpad",
        "symbol": "WALLPAD",
        "deployer": "0xa1634e8cbfce93f0514f1b72c001078db86b5863",
        "block": 147253804,
        "ts": "2026-12-26T20:08:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x395dc7108e67e8dba313737d8dd0edb6fbdc7777",
        "name": "101 Quant Strategies",
        "symbol": "101",
        "deployer": "0xad88592f89673c3c4a60bf07bd612c9da57b7eaf",
        "block": 147253799,
        "ts": "2026-12-26T20:08:02.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
