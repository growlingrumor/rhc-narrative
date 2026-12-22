/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-22T02:34:28.000Z",
    "opened_at": "2026-12-22T01:34:28.000Z",
    "window_hours": 1,
    "head_block": 143786443,
    "start_block": 143755016,
    "blocks_scanned": 31427,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 227,
    "unnamed_contracts": 14,
    "via_factory": 211,
    "no_receipt": 0,
    "candidates": 241,
    "mint_events": 9469,
    "deployers": 167,
    "roots": 331,
    "cleared_multiple": 241,
    "failed_gates": 240,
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
      "ruby"
    ],
    "top": {
      "root": "ruby",
      "launches": 9,
      "deployers": 9,
      "baseline_share": 0.0004,
      "multiple": 99.1,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "ruby",
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0004,
        "multiple": 99.1,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "usdg",
        "launches": 18,
        "deployers": 11,
        "baseline_share": 0.0203,
        "multiple": 3.9,
        "state": "BELOW",
        "reason": "usdg: 3.9x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 17,
        "deployers": 16,
        "baseline_share": 0.0509,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "uniswap: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 15,
        "deployers": 14,
        "baseline_share": 0.0424,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "uni: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 11,
        "deployers": 8,
        "baseline_share": 0.0513,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "robinhood: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "classic",
        "launches": 6,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 66.1,
        "state": "THIN",
        "reason": "classic: 4 deployers < 6 required"
      },
      {
        "root": "game",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 52.9,
        "state": "THIN",
        "reason": "game: 1 deployers < 6 required"
      },
      {
        "root": "bond",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 33,
        "state": "THIN",
        "reason": "bond: 1 deployers < 6 required"
      },
      {
        "root": "staked",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0069,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "staked: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "grok",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0011,
        "multiple": 20,
        "state": "THIN",
        "reason": "grok: 4 deployers < 6 required"
      },
      {
        "root": "liquid",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0044,
        "multiple": 5,
        "state": "BELOW",
        "reason": "liquid: 5.0x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "nft: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "true",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 44.1,
        "state": "THIN",
        "reason": "true: 4 launches < 5 required"
      },
      {
        "root": "als",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0014,
        "multiple": 12.6,
        "state": "THIN",
        "reason": "als: 4 launches < 5 required"
      },
      {
        "root": "shares",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0014,
        "multiple": 12.6,
        "state": "THIN",
        "reason": "shares: 4 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 7,
        "state": "THIN",
        "reason": "brownfi: 4 launches < 5 required"
      },
      {
        "root": "bf",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0027,
        "multiple": 6.5,
        "state": "THIN",
        "reason": "bf: 4 launches < 5 required"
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
        "root": "bisignano",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 33,
        "state": "THIN",
        "reason": "bisignano: 3 launches < 5 required"
      },
      {
        "root": "frank",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 33,
        "state": "THIN",
        "reason": "frank: 3 launches < 5 required"
      },
      {
        "root": "obtc",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 33,
        "state": "THIN",
        "reason": "obtc: 3 launches < 5 required"
      },
      {
        "root": "pilly",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0007,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "pilly: 3 launches < 5 required"
      },
      {
        "root": "rh",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0036,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "rh: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "fun",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0044,
        "multiple": 3,
        "state": "BELOW",
        "reason": "fun: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "layerbank",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0053,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "layerbank: 2.5x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "weth: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "ccat",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22,
        "state": "THIN",
        "reason": "ccat: 2 launches < 5 required"
      },
      {
        "root": "christmas",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22,
        "state": "THIN",
        "reason": "christmas: 2 launches < 5 required"
      },
      {
        "root": "controlled",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 22,
        "state": "THIN",
        "reason": "controlled: 2 launches < 5 required"
      },
      {
        "root": "currency",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22,
        "state": "THIN",
        "reason": "currency: 2 launches < 5 required"
      },
      {
        "root": "egg",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22,
        "state": "THIN",
        "reason": "egg: 2 launches < 5 required"
      },
      {
        "root": "eli",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22,
        "state": "THIN",
        "reason": "eli: 2 launches < 5 required"
      },
      {
        "root": "lilly",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22,
        "state": "THIN",
        "reason": "lilly: 2 launches < 5 required"
      },
      {
        "root": "rehearsal",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 22,
        "state": "THIN",
        "reason": "rehearsal: 2 launches < 5 required"
      },
      {
        "root": "stan",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22,
        "state": "THIN",
        "reason": "stan: 2 launches < 5 required"
      },
      {
        "root": "tradebot",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 22,
        "state": "THIN",
        "reason": "tradebot: 2 launches < 5 required"
      },
      {
        "root": "warren",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22,
        "state": "THIN",
        "reason": "warren: 2 launches < 5 required"
      },
      {
        "root": "exchange",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0005,
        "multiple": 17.6,
        "state": "THIN",
        "reason": "exchange: 2 launches < 5 required"
      },
      {
        "root": "chaingreets",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0009,
        "multiple": 9.8,
        "state": "THIN",
        "reason": "chaingreets: 2 launches < 5 required"
      },
      {
        "root": "trade",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0009,
        "multiple": 9.8,
        "state": "THIN",
        "reason": "trade: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xa49b7dbb7b13b95918c46a625305e935019c70b5",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x1dde860eac21079a05886636c02e2c9dee409c5f",
        "block": 143786426,
        "ts": "2026-12-22T02:34:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb1e09e039c2c17335c3db943f509211adb331f8c",
        "name": "Liquid Shares",
        "symbol": "aLS",
        "deployer": "0x943317467eab4ed902606db70f19490ac99ceb4d",
        "block": 143786334,
        "ts": "2026-12-22T02:34:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe62a5f67516dbdba2aa28b1512c8ff44e42cb5c3",
        "name": "Alandale Positions NFT-V2",
        "symbol": "LUTE-POS",
        "deployer": "0x34a5bb5391baf3396204ed557026ba279e93b2e3",
        "block": 143786103,
        "ts": "2026-12-22T02:33:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6778dc6c12ac75f2314e09796f6c058d45689968",
        "name": "MOONCAT",
        "symbol": "MOONCAT",
        "deployer": "0x1dde860eac21079a05886636c02e2c9dee409c5f",
        "block": 143786057,
        "ts": "2026-12-22T02:33:49.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8825edff851f6fc8f0d91d3942c946910d38771b",
        "name": "BrownFi V3",
        "symbol": "BF-V3",
        "deployer": "0xab93e6d0886372ef255c6fc46706b8f6b82707a4",
        "block": 143785771,
        "ts": "2026-12-22T02:33:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8b12b8af8fc09797983f2389f8f61f5dbc2c10fa",
        "name": "DOGE",
        "symbol": "DOGE",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 143785566,
        "ts": "2026-12-22T02:32:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xef7878039ee9c87be350c6894fc1918d4e781c4b",
        "name": "Liquid Shares",
        "symbol": "aLS",
        "deployer": "0xb42f812a44c22cc6b861478900401ee759ebead6",
        "block": 143785454,
        "ts": "2026-12-22T02:32:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1c7dddc2fa9bec0549fcdeabcfebd37452d2cdcb",
        "name": "Overcall Channel",
        "symbol": "OCCH",
        "deployer": "0xd188c5e8bf3cc662a7ebded46b98f1711b0c7531",
        "block": 143784996,
        "ts": "2026-12-22T02:31:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9422379b8340718004c6f5f51d5fc18312121e18",
        "name": "Undo",
        "symbol": "UNDO",
        "deployer": "0xc3cace611140a47d1ed57a4a4b5fe759cc1c378d",
        "block": 143784818,
        "ts": "2026-12-22T02:31:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x68906d8b2a22d329b853ec650fa6a29fab6056ea",
        "name": "Pangea Test 4",
        "symbol": "PTEST4",
        "deployer": "0x2858e8628327ab695bb751a328cfb3d5dfd762f4",
        "block": 143784532,
        "ts": "2026-12-22T02:30:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5b337a6fefb92602c7c1c2dd474bb4bd5baad24e",
        "name": "$Bond Game Token",
        "symbol": "TEA",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 143784096,
        "ts": "2026-12-22T02:30:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb51f268e79f9a55faeb2e5522c6f3d9bfff2f726",
        "name": "Power NVDA",
        "symbol": "pNVDA",
        "deployer": "0xb42f812a44c22cc6b861478900401ee759ebead6",
        "block": 143784090,
        "ts": "2026-12-22T02:30:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb7f9595140acc4c6100eeaf9a92e7706f43f1427",
        "name": "RUBY",
        "symbol": "RUBY",
        "deployer": "0x6ea69d198642357e6974c610c56a2967ea90b7e8",
        "block": 143784088,
        "ts": "2026-12-22T02:30:12.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xfc373d0f612837f0a75cd7f8f2367bda915d7443",
        "name": "$Bond Game Token",
        "symbol": "TREE",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 143784081,
        "ts": "2026-12-22T02:30:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x66df2e3ce4575481b53cf9558e029cd6ab5a20e8",
        "name": "$Bond Game Token",
        "symbol": "APPLE",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 143784066,
        "ts": "2026-12-22T02:30:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2008dad8ffb4b647c0453cdff390a5a0448c9a17",
        "name": "$Bond Game Token",
        "symbol": "OIL",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 143784051,
        "ts": "2026-12-22T02:30:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6078d15ba22a58840fb35b4626740a3fb290de9d",
        "name": "$Bond Game Token",
        "symbol": "SPICE",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 143784019,
        "ts": "2026-12-22T02:30:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xba5a45631dad80a747094bed0125d25a6554cc13",
        "name": "$Bond Game Token",
        "symbol": "AIR",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 143784004,
        "ts": "2026-12-22T02:30:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xae0c7e9b21d49d540e5fd9f704be005c1f821e18",
        "name": "Crypto Inu",
        "symbol": "CRYPTOINU",
        "deployer": "0xbeb91b44db1d033a4b491ddc6c41a24e81288dde",
        "block": 143783929,
        "ts": "2026-12-22T02:29:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7281b387abb81fdffb6af901de58ea417dba70c3",
        "name": "Mudlark",
        "symbol": "MUD",
        "deployer": "0xb172423f668989fad527dcee73f976aa308682e8",
        "block": 143783694,
        "ts": "2026-12-22T02:29:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdceb10fdd0e14a5d3d2b1a32f3d4c1e2aa801e18",
        "name": "stan",
        "symbol": "STAN",
        "deployer": "0xc3cace611140a47d1ed57a4a4b5fe759cc1c378d",
        "block": 143783495,
        "ts": "2026-12-22T02:29:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb7f0ce6cccf295e214c2593bcc75ef129cc189a6",
        "name": "OnlyPairs sync test",
        "symbol": "SYNCT",
        "deployer": "0x7ddb0773e979cd36ef0dc8b6e594a6ebc876e654",
        "block": 143783320,
        "ts": "2026-12-22T02:28:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb105d9083166137d4756dda68031f35c1bb53867",
        "name": "stan",
        "symbol": "stan",
        "deployer": "0x69cdc4a2d81c138e73a01b4e55cfac4402878fa3",
        "block": 143783085,
        "ts": "2026-12-22T02:28:16.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4f11d7603d1b0d0f021db552d8a6d88d7fa38ecf",
        "name": "Arrow USD",
        "symbol": "aUSD",
        "deployer": "0xd7ad196009fbe5c4210db626719af5439d43e5b9",
        "block": 143782281,
        "ts": "2026-12-22T02:26:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe3efcab40a2e7dddbf1f46aa1d9e31fbd6fbb7e8",
        "name": "QR",
        "symbol": "QR",
        "deployer": "0x31348d214a57fc78fb1f5165a3a02f9d1b6109f0",
        "block": 143782161,
        "ts": "2026-12-22T02:26:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x47068106bd704c74e22e41c6075dfaa2d7cf2aac",
        "name": "Tokenizer",
        "symbol": "TKNZR",
        "deployer": "0x578e8a5ab1e13bfcb62ecc1f5ea014523b8c126c",
        "block": 143781972,
        "ts": "2026-12-22T02:26:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x435d013d79f535466eb7f4605acd380e7428385e",
        "name": "RUBY",
        "symbol": "RUBY",
        "deployer": "0x5a3fdd302f5d17a95beeae92137177d721d2d8d3",
        "block": 143781930,
        "ts": "2026-12-22T02:26:04.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x60c98daf5c2e855431d74e6b5cc95b7191d8810d",
        "name": "Classic Cat",
        "symbol": "CCAT",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 143781772,
        "ts": "2026-12-22T02:25:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x114be2506d9f504432c07eacb43c3e08a4c4dcde",
        "name": "ChainGreets NFT",
        "symbol": "CGNFT",
        "deployer": "0x718e5b4f5b007bceb7ad6ce8c2629cea767fc4ec",
        "block": 143781645,
        "ts": "2026-12-22T02:25:33.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x750cc5a2d361c4c4731539701fae474b473147ba",
        "name": "ChainGreets Token",
        "symbol": "CGT",
        "deployer": "0x718e5b4f5b007bceb7ad6ce8c2629cea767fc4ec",
        "block": 143781591,
        "ts": "2026-12-22T02:25:27.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8cf1ae567e9d462b775071727bfc00770715a96e",
        "name": "SEALWARDENS",
        "symbol": "SEALWARDEN",
        "deployer": "0xd0232a8aca1f269663021ba3da562c211e7fe94b",
        "block": 143781374,
        "ts": "2026-12-22T02:25:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x29c9396728a0b612c3a8a51e92bc76159d6c6c38",
        "name": "Pilly",
        "symbol": "PILLY",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 143781190,
        "ts": "2026-12-22T02:24:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5c878b0a6fd9499b596d6dd9181eef66d4157c61",
        "name": "RUBY",
        "symbol": "RUBY",
        "deployer": "0x1134f9b4fd110a0f055ea732ac36e6b9f231388a",
        "block": 143780409,
        "ts": "2026-12-22T02:23:12.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc4ce18d3596fe56c1f0c0cd086ef94157e99a396",
        "name": "Locked Staked MNTD",
        "symbol": "lsMNTD",
        "deployer": "0x144e2935d3b307c5be0efe194a3fb79511623a89",
        "block": 143780400,
        "ts": "2026-12-22T02:23:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3da04c0537c134faefac25f6072cde326ef4e003",
        "name": "Pickles",
        "symbol": "Pickles",
        "deployer": "0x653dc3b2c51cbf28a7142c7cc8605b515c424816",
        "block": 143780149,
        "ts": "2026-12-22T02:22:43.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x3e761e78f304032250f6738d2a24eae0944bf274",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x8b6185efffaac1aa48d25c380bfcfcb245db63e8",
        "block": 143779885,
        "ts": "2026-12-22T02:22:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xec127e99da1a2ed3d6c0433227154a99b7b29221",
        "name": "Zcash",
        "symbol": "ZEC",
        "deployer": "0xef2246725b29dec833c424af550bc5e336f260a1",
        "block": 143779583,
        "ts": "2026-12-22T02:21:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd7c0ebbaa2f5f1ca5de51d3e853d63f16acb057f",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x90e566f327020379f8cd0583be65cdba80425b4d",
        "block": 143779367,
        "ts": "2026-12-22T02:21:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x92b6071b232877ae5fd7a2f5db87688499ef1e18",
        "name": "Open Inu",
        "symbol": "OI",
        "deployer": "0x458e9cfc2d830dc054c2023bdcdb10c9bd3b5d8c",
        "block": 143779337,
        "ts": "2026-12-22T02:21:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x51a21bbd3554028774ac87b76c4efcc41bb8050f",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x8b6185efffaac1aa48d25c380bfcfcb245db63e8",
        "block": 143779124,
        "ts": "2026-12-22T02:20:48.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
