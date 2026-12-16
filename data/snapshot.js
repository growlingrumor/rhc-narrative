/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-16T09:50:55.000Z",
    "opened_at": "2026-12-16T08:50:55.000Z",
    "window_hours": 1,
    "head_block": 139404583,
    "start_block": 139369996,
    "blocks_scanned": 34587,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 243,
    "unnamed_contracts": 5,
    "via_factory": 230,
    "no_receipt": 0,
    "candidates": 248,
    "mint_events": 12945,
    "deployers": 187,
    "roots": 343,
    "cleared_multiple": 225,
    "failed_gates": 223,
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
      "calla",
      "fwog"
    ],
    "top": {
      "root": "calla",
      "launches": 10,
      "deployers": 10,
      "baseline_share": 0.0004,
      "multiple": 102.9,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "calla",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0004,
        "multiple": 102.9,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "fwog",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 72,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "uniswap",
        "launches": 27,
        "deployers": 25,
        "baseline_share": 0.0509,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "uniswap: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 25,
        "deployers": 23,
        "baseline_share": 0.0424,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "uni: 2.4x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 9,
        "deployers": 7,
        "baseline_share": 0.0513,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "robinhood: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0203,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "usdg: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "achi",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 51.4,
        "state": "THIN",
        "reason": "achi: 5 deployers < 6 required"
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
        "root": "brownfi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 6.6,
        "state": "THIN",
        "reason": "brownfi: 4 launches < 5 required"
      },
      {
        "root": "bf",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0027,
        "multiple": 6.1,
        "state": "THIN",
        "reason": "bf: 4 launches < 5 required"
      },
      {
        "root": "amm",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0062,
        "multiple": 2.7,
        "state": "BELOW",
        "reason": "amm: 2.7x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 1,
        "state": "BELOW",
        "reason": "positions: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "ghood",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 30.9,
        "state": "THIN",
        "reason": "ghood: 3 launches < 5 required"
      },
      {
        "root": "trust",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0036,
        "multiple": 3.4,
        "state": "BELOW",
        "reason": "trust: 3.4x over baseline < 6.0x required"
      },
      {
        "root": "chop",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0041,
        "multiple": 3,
        "state": "BELOW",
        "reason": "chop: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "position",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0054,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "position: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0069,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "staked: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "weth: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "ai",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0081,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "ai: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0083,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "volatile: 1.5x over baseline < 6.0x required"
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
        "root": "alley",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "alley: 2 launches < 5 required"
      },
      {
        "root": "banana",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "banana: 2 launches < 5 required"
      },
      {
        "root": "catnip",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "catnip: 2 launches < 5 required"
      },
      {
        "root": "colony",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "colony: 2 launches < 5 required"
      },
      {
        "root": "company",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "company: 2 launches < 5 required"
      },
      {
        "root": "dcty",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "dcty: 2 launches < 5 required"
      },
      {
        "root": "disney",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "disney: 2 launches < 5 required"
      },
      {
        "root": "egg",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "egg: 2 launches < 5 required"
      },
      {
        "root": "nana",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "nana: 2 launches < 5 required"
      },
      {
        "root": "ribbita",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "ribbita: 2 launches < 5 required"
      },
      {
        "root": "skynet",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "skynet: 2 launches < 5 required"
      },
      {
        "root": "tibbir",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "tibbir: 2 launches < 5 required"
      },
      {
        "root": "walt",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "walt: 2 launches < 5 required"
      },
      {
        "root": "silver",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0008,
        "multiple": 10.3,
        "state": "THIN",
        "reason": "silver: 2 launches < 5 required"
      },
      {
        "root": "trade",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0009,
        "multiple": 9.1,
        "state": "THIN",
        "reason": "trade: 2 launches < 5 required"
      },
      {
        "root": "stray",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0011,
        "multiple": 7.5,
        "state": "THIN",
        "reason": "stray: 2 launches < 5 required"
      },
      {
        "root": "topaz",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0011,
        "multiple": 7.5,
        "state": "THIN",
        "reason": "topaz: 2 launches < 5 required"
      },
      {
        "root": "dao",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0014,
        "multiple": 5.9,
        "state": "BELOW",
        "reason": "dao: 5.9x over baseline < 6.0x required"
      },
      {
        "root": "quantum",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0014,
        "multiple": 5.9,
        "state": "BELOW",
        "reason": "quantum: 5.9x over baseline < 6.0x required"
      }
    ],
    "recent": [
      {
        "address": "0x30de7ae4c9578d110a97367ede9f7765cdce06ea",
        "name": "Pangea",
        "symbol": "PANGEA",
        "deployer": "0xe93685f3bba03016f02bd1828badd6195988d950",
        "block": 139404534,
        "ts": "2026-12-16T09:50:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x81f40cbcfae7a1ad1f4474ed95a210dfa3b90b0f",
        "name": "Wrapped The Walt Disney Company ST0x",
        "symbol": "wtDIS",
        "deployer": "0xa9c16673f65ae808688cb18952afe3d9658c808f",
        "block": 139404164,
        "ts": "2026-12-16T09:50:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe18cb9df6357ec5d3625ead528e7928384e71b56",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x3c464aec168978bcb9fd05c6a5bc2367833bcd0f",
        "block": 139403962,
        "ts": "2026-12-16T09:49:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc286f965891ffeed545af3fccc53900fbef5bc49",
        "name": "YORI",
        "symbol": "YORI",
        "deployer": "0xfff37b9427c715fd6c6b319586812d8818eda940",
        "block": 139403878,
        "ts": "2026-12-16T09:49:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd0dace70434ff7567b108b5a8c2a36c150c830fe",
        "name": "Galaxy USDG RH Stock Tokens",
        "symbol": "gUSDGst",
        "deployer": "0x227030005813c8b9e2e0585c319d66bf0b24998b",
        "block": 139403481,
        "ts": "2026-12-16T09:48:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xde79ca23d1073369295c7b110a3b63120fba87eb",
        "name": "OnionSwap",
        "symbol": "ONION",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 139403423,
        "ts": "2026-12-16T09:48:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xda62b5f04ac5966662ee531f744cdf2419807777",
        "name": "Achi",
        "symbol": "Achi",
        "deployer": "0x0c1a9fd30f234fa522d12b98ccabb23dc76647cd",
        "block": 139403140,
        "ts": "2026-12-16T09:48:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfd86ea3c658c0d4c81a9d26cb305c297279321ec",
        "name": "Calla",
        "symbol": "Calla",
        "deployer": "0xe7d2f42fafec69de875cdc4467e1aac7d467f185",
        "block": 139403051,
        "ts": "2026-12-16T09:48:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x06613463d031a24312d4cd72a66e7cedde1343c0",
        "name": "Real World Assets",
        "symbol": "RWA",
        "deployer": "0x3c464aec168978bcb9fd05c6a5bc2367833bcd0f",
        "block": 139402611,
        "ts": "2026-12-16T09:47:25.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc9453c44788f86885c318efe3f67c072972c7544",
        "name": "Rogue Syndicate",
        "symbol": "roge",
        "deployer": "0x5c7aba405c28cc1220979017b173df356303fb44",
        "block": 139402538,
        "ts": "2026-12-16T09:47:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe2a3e99fc7202c963bfd9e7d8a2027c6d97b1e18",
        "name": "dumbsday",
        "symbol": "DUMBSDAY",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 139402532,
        "ts": "2026-12-16T09:47:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x55aed1a1406ad8821b3cd0b3a189757acf007447",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xbf5f3244ddbb1a60c3d010c5bd045e83296b9035",
        "block": 139402527,
        "ts": "2026-12-16T09:47:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x53f9ed4253f67947fddf445363f3970fe99ad56e",
        "name": "Sprinkles",
        "symbol": "SPRINK",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 139402514,
        "ts": "2026-12-16T09:47:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb06f3be6d2b2d04e6e9276d99b3f134f5429934b",
        "name": "Catnip DAO",
        "symbol": "NIP",
        "deployer": "0xc1143eef13b2e8b3b64381c8af1c6bf137b5a24d",
        "block": 139402446,
        "ts": "2026-12-16T09:47:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7bd50e57a1dd20ac63a555df16af0bd31f0e57ac",
        "name": "lockbox",
        "symbol": "LOCKBOX",
        "deployer": "0x4209d631cf9d89ba08813a86ef64c6da3774407a",
        "block": 139402367,
        "ts": "2026-12-16T09:46:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x73185b44c08ad0ce02ee9b2bac02d875ecd1831e",
        "name": "Skynet",
        "symbol": "SKYNET",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 139402223,
        "ts": "2026-12-16T09:46:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8b12b8af8fc09797983f2389f8f61f5dbc2c10fa",
        "name": "DOGE",
        "symbol": "DOGE",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 139401938,
        "ts": "2026-12-16T09:46:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb236e833c5b7a5b99d8099699d7e2baf36c2dd86",
        "name": "BrownFi V3",
        "symbol": "BF-V3",
        "deployer": "0x63ea136019f239c0233adefaf2fb8e11ecb7abc9",
        "block": 139400464,
        "ts": "2026-12-16T09:43:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1792f5986fc03369c54b3ec546ffdeff44e7d13e",
        "name": "BULLIES",
        "symbol": "BULLY",
        "deployer": "0xa69c67fb24a3cd451e5ae2f8e2090b262e84e5f5",
        "block": 139400395,
        "ts": "2026-12-16T09:43:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x88ad8ddf1e3898412146a534538d418c6f8a9062",
        "name": "STANDARD",
        "symbol": "STANDARD",
        "deployer": "0xc2f094439cd1fc45af3e8a679984927abab0d3d9",
        "block": 139400123,
        "ts": "2026-12-16T09:43:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfe09fb328be1c286b4f597ed34764b7472ae72c5",
        "name": "OPENAI 1x Long",
        "symbol": "OPENAIx1L",
        "deployer": "0x90f700bd2518564392a2b7e01c15e66fbd48dd69",
        "block": 139398969,
        "ts": "2026-12-16T09:40:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x358a1752a423bfe1c35cd24b39016a26e4eca0ea",
        "name": "Catnip Alley LP",
        "symbol": "NIP-PROWL",
        "deployer": "0x8571b5930819d7488bfa83d01d492036d6672b7f",
        "block": 139398960,
        "ts": "2026-12-16T09:40:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x60903e0e0cd8100a3b099127ab0e112704841e18",
        "name": "iDUCK",
        "symbol": "IDUCK",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 139398484,
        "ts": "2026-12-16T09:40:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6c3fd979a2b8fdcc7124b93549b53af9e0be1b6f",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x39601d65adac448e70e9046500b14eac2882fcc7",
        "block": 139398008,
        "ts": "2026-12-16T09:39:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x421f4f739db723f521980be91d5cfe0341db6d00",
        "name": "Achi",
        "symbol": "Achi",
        "deployer": "0x39601d65adac448e70e9046500b14eac2882fcc7",
        "block": 139397803,
        "ts": "2026-12-16T09:38:56.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xac1d4ebaaf060d1309b74d6bef58aff07ad4a376",
        "name": "corp",
        "symbol": "437",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 139397796,
        "ts": "2026-12-16T09:38:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7ec55ce038c0f79fa6255e5835671ab65e3b1e18",
        "name": "FLiTo",
        "symbol": "FLITO",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 139397670,
        "ts": "2026-12-16T09:38:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa81c1a513e3fc996955f780c4d24cd5d7cc17777",
        "name": "fwog",
        "symbol": "fwog",
        "deployer": "0xc00456efef8c321fc6b7b33cb201fa601cd91dfb",
        "block": 139397491,
        "ts": "2026-12-16T09:38:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2857e11fc8b920e47cb14dc706cf74a8b7c37035",
        "name": "Calla",
        "symbol": "Calla",
        "deployer": "0x562968e94bb623883be255778c2fbf797210f204",
        "block": 139397431,
        "ts": "2026-12-16T09:38:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc31cd857e284b1e0745ae64d8e8d586e8d47a86a",
        "name": "Raphael Slipstream Position",
        "symbol": "RAPH-CL-POS",
        "deployer": "0x9b981cc4efef5186f4436a349005daea13959b56",
        "block": 139397307,
        "ts": "2026-12-16T09:38:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x558378e000d634a36593e338ebacdd6207640efe",
        "name": "IonQ • Robinhood Token",
        "symbol": "IONQ",
        "deployer": "0x5fba9f0fcb897d1a9ac3510c1b7943a1663c9fd1",
        "block": 139397156,
        "ts": "2026-12-16T09:37:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdc7c79c3d65f71c5a1bb08ddcd480c3878093f80",
        "name": "Waste",
        "symbol": "WASTE",
        "deployer": "0xff29fa413e04f799dbcf78d6cfa4809cfc670703",
        "block": 139396666,
        "ts": "2026-12-16T09:36:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xff080c8ce2e5feadaca0da81314ae59d232d4afd",
        "name": "Micron Technology • Robinhood Token",
        "symbol": "MU",
        "deployer": "0x66cb0257e17a70f3dd47bd640e120d435ff4f1dc",
        "block": 139396654,
        "ts": "2026-12-16T09:36:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x207ce816507dd339b2656197e72b14370677e8d2",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x891d0b6ee940e05bbcb4bec03666f46413ed529d",
        "block": 139396295,
        "ts": "2026-12-16T09:36:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xce27e7e15cdd0e98cdd3e681cefeb64741707a44",
        "name": "blockrail",
        "symbol": "BLOCKRAIL",
        "deployer": "0xfb3cc283a7ebf6c67fc375fbe75e23604fcebaab",
        "block": 139396122,
        "ts": "2026-12-16T09:35:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x801d2880e62742ba5a41aec16a5cac04af9e99aa",
        "name": "VolatileV2 AMM - WETH/xAERO",
        "symbol": "vAMMV2-WETH/xAERO",
        "deployer": "0x400d6e2039db02bd173764cfc374308df8b50126",
        "block": 139396095,
        "ts": "2026-12-16T09:35:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa915e88c28e4ace509174e45bc9c9be4508f876b",
        "name": "qwer",
        "symbol": "QWER",
        "deployer": "0x2c228082132ed4d41c2ae2e36b8ca146a0b6dfc9",
        "block": 139396072,
        "ts": "2026-12-16T09:35:50.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x96659e7168d73f8bf14f7f5c99dd638e2db8819d",
        "name": "Mars Colony",
        "symbol": "MARS",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 139396042,
        "ts": "2026-12-16T09:35:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcec185eb182c47d1ba1efc84e6959e18cd620be4",
        "name": "Coinbase Wrapped BTC",
        "symbol": "cbBTC",
        "deployer": "0xb68a3516ef5ed8bc6c176fb489c9375eba67757f",
        "block": 139395739,
        "ts": "2026-12-16T09:35:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4d3f37a965b21ab4122e92dd41d2693e742c883b",
        "name": "Ripe DAO Governance Token",
        "symbol": "RIPE",
        "deployer": "0x27118a27de81068018a39e17e0869d38cb8a9903",
        "block": 139395717,
        "ts": "2026-12-16T09:35:12.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
