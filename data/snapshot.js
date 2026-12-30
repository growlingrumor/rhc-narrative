/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-30T17:36:51.000Z",
    "opened_at": "2026-12-30T16:36:51.000Z",
    "window_hours": 1,
    "head_block": 149937799,
    "start_block": 149905308,
    "blocks_scanned": 32491,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 378,
    "unnamed_contracts": 0,
    "via_factory": 356,
    "no_receipt": 0,
    "candidates": 378,
    "mint_events": 10096,
    "deployers": 206,
    "roots": 545,
    "cleared_multiple": 376,
    "failed_gates": 376,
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
        "launches": 20,
        "deployers": 11,
        "baseline_share": 0.0513,
        "multiple": 1,
        "state": "BELOW",
        "reason": "robinhood: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0509,
        "multiple": 0.5,
        "state": "BELOW",
        "reason": "uniswap: 0.5x over baseline < 6.0x required"
      },
      {
        "root": "game",
        "launches": 9,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 47.6,
        "state": "THIN",
        "reason": "game: 1 deployers < 6 required"
      },
      {
        "root": "bond",
        "launches": 9,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 29.8,
        "state": "THIN",
        "reason": "bond: 1 deployers < 6 required"
      },
      {
        "root": "nvda",
        "launches": 8,
        "deployers": 2,
        "baseline_share": 0.0024,
        "multiple": 8.8,
        "state": "THIN",
        "reason": "nvda: 2 deployers < 6 required"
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
        "root": "berries",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 39.7,
        "state": "THIN",
        "reason": "berries: 5 deployers < 6 required"
      },
      {
        "root": "gold",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0016,
        "multiple": 8.3,
        "state": "THIN",
        "reason": "gold: 5 deployers < 6 required"
      },
      {
        "root": "big",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0023,
        "multiple": 5.8,
        "state": "BELOW",
        "reason": "big: 5.8x over baseline < 6.0x required"
      },
      {
        "root": "bot",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0025,
        "multiple": 5.3,
        "state": "BELOW",
        "reason": "bot: 5.3x over baseline < 6.0x required"
      },
      {
        "root": "trump",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0032,
        "multiple": 4.1,
        "state": "BELOW",
        "reason": "trump: 4.1x over baseline < 6.0x required"
      },
      {
        "root": "rh",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0036,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "rh: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "one",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0043,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "one: 3.1x over baseline < 6.0x required"
      },
      {
        "root": "pangea",
        "launches": 5,
        "deployers": 2,
        "baseline_share": 0.0046,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "pangea: 2.9x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.013,
        "multiple": 1,
        "state": "BELOW",
        "reason": "cat: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "blackberry",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 26.5,
        "state": "THIN",
        "reason": "blackberry: 4 launches < 5 required"
      },
      {
        "root": "live",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26.5,
        "state": "THIN",
        "reason": "live: 4 launches < 5 required"
      },
      {
        "root": "times",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26.5,
        "state": "THIN",
        "reason": "times: 4 launches < 5 required"
      },
      {
        "root": "until",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26.5,
        "state": "THIN",
        "reason": "until: 4 launches < 5 required"
      },
      {
        "root": "bb",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0007,
        "multiple": 15.1,
        "state": "THIN",
        "reason": "bb: 4 launches < 5 required"
      },
      {
        "root": "stock",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0021,
        "multiple": 5,
        "state": "BELOW",
        "reason": "stock: 5.0x over baseline < 6.0x required"
      },
      {
        "root": "united",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0033,
        "multiple": 3.2,
        "state": "BELOW",
        "reason": "united: 3.2x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "aero: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "inc",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0057,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "inc: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "positions: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0201,
        "multiple": 0.5,
        "state": "BELOW",
        "reason": "nft: 0.5x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0203,
        "multiple": 0.5,
        "state": "BELOW",
        "reason": "usdg: 0.5x over baseline < 6.0x required"
      },
      {
        "root": "averent",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.8,
        "state": "THIN",
        "reason": "averent: 3 launches < 5 required"
      },
      {
        "root": "change",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.8,
        "state": "THIN",
        "reason": "change: 3 launches < 5 required"
      },
      {
        "root": "golf",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.8,
        "state": "THIN",
        "reason": "golf: 3 launches < 5 required"
      },
      {
        "root": "hands",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.8,
        "state": "THIN",
        "reason": "hands: 3 launches < 5 required"
      },
      {
        "root": "liberty",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.8,
        "state": "THIN",
        "reason": "liberty: 3 launches < 5 required"
      },
      {
        "root": "marshmallo",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.8,
        "state": "THIN",
        "reason": "marshmallo: 3 launches < 5 required"
      },
      {
        "root": "marshmallow",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.8,
        "state": "THIN",
        "reason": "marshmallow: 3 launches < 5 required"
      },
      {
        "root": "miner",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.8,
        "state": "THIN",
        "reason": "miner: 3 launches < 5 required"
      },
      {
        "root": "policy",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.8,
        "state": "THIN",
        "reason": "policy: 3 launches < 5 required"
      },
      {
        "root": "squirrel",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.8,
        "state": "THIN",
        "reason": "squirrel: 3 launches < 5 required"
      },
      {
        "root": "twohands",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.8,
        "state": "THIN",
        "reason": "twohands: 3 launches < 5 required"
      },
      {
        "root": "reserve",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 15.9,
        "state": "THIN",
        "reason": "reserve: 3 launches < 5 required"
      },
      {
        "root": "first",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0008,
        "multiple": 9.9,
        "state": "THIN",
        "reason": "first: 3 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x3a38af691bc067571bd0408fb2d219dc4898bc8a",
        "name": "Wrapped Firefly Aerospace Inc. • Robinhood Token",
        "symbol": "wFLY",
        "deployer": "0xcd6d31bd8fb8e4100b9cb916cd9a92d884f58355",
        "block": 149937759,
        "ts": "2026-12-30T17:36:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xde5ad0618aa801fade46fee21d75136626411e18",
        "name": "The New Woke Times",
        "symbol": "TNWT",
        "deployer": "0x25b882b8d9a6415ee35186467e6bbbee031564db",
        "block": 149937745,
        "ts": "2026-12-30T17:36:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfe061c24796dd3a722a0a8d7aa3da422efed1e18",
        "name": "The New Woke Times",
        "symbol": "NYWT",
        "deployer": "0x8cbc1c40afd1fe05610c9a0df6b901dcbe0d8f28",
        "block": 149937708,
        "ts": "2026-12-30T17:36:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6bedea22dd5b81c0a586c087ba0204e34e3d1e18",
        "name": "Tesla Owners",
        "symbol": "OWNERS",
        "deployer": "0xf3e2cfc54fefefdcf979cefa91a60aecf93181e7",
        "block": 149937682,
        "ts": "2026-12-30T17:36:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6af5defbdd9f4be20d70205faadb8f451a2d1e18",
        "name": "Tesla",
        "symbol": "TESLA",
        "deployer": "0x4f787ffe456552a561cd490468c0c24ba29428b1",
        "block": 149937652,
        "ts": "2026-12-30T17:36:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1aa89c4ab9884cb65b759a3cc3a1690744d687a6",
        "name": "Liquid Wrapped veTOPAZ",
        "symbol": "xTOPAZ",
        "deployer": "0xe93685f3bba03016f02bd1828badd6195988d950",
        "block": 149937616,
        "ts": "2026-12-30T17:36:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd640e8b37f3c3f65c2cb3512b1185dd4c6087777",
        "name": "Joycat",
        "symbol": "JOYCAT",
        "deployer": "0xb043b10cc3a04187e146332bf9bdfa9f1c1ccae7",
        "block": 149937433,
        "ts": "2026-12-30T17:36:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7adcc7844b3934dd61c1f5f5d04b9e2ffb861e18",
        "name": "RUDE BOT",
        "symbol": "RUDE",
        "deployer": "0x8ff6d3cb6631e1205b13c3d4dec7fb5c6fe0a7a7",
        "block": 149937237,
        "ts": "2026-12-30T17:35:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf258a99ee3c70964a7cbb685c53582f69cf68827",
        "name": "RUDE BOT",
        "symbol": "RUDE",
        "deployer": "0x455b1274c58b82605c3880227bfe31cfc8734385",
        "block": 149937204,
        "ts": "2026-12-30T17:35:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7b0f813d533504814de3dd8c5cfc7f6e97c91e18",
        "name": "New York Times",
        "symbol": "AHOLES",
        "deployer": "0x813106f5eaff70ecd343cbe2e851f7f03c6f647f",
        "block": 149937191,
        "ts": "2026-12-30T17:35:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa17c62052b238d66719ad3798cc33dae9f001e18",
        "name": "Joycat",
        "symbol": "JOYCAT",
        "deployer": "0xab83458a0bfa9f19d68d68c54c943b0b1287c182",
        "block": 149936747,
        "ts": "2026-12-30T17:34:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x76c15f322f248f23d2e4127ff520d7ea92571e18",
        "name": "Trumpaccount",
        "symbol": "TRUMPACCOUNT",
        "deployer": "0x9542290aa33920970b0c73a92784bce6b66f90a6",
        "block": 149936718,
        "ts": "2026-12-30T17:34:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa4a74cf6eca94f2e010e9a029ce2a2ae58911e18",
        "name": "Earlystart",
        "symbol": "EARLYSTART",
        "deployer": "0xaa3a85fdf25f418e982bf97f50694615cc2a8d98",
        "block": 149936681,
        "ts": "2026-12-30T17:34:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc5d90fe476ffe030af604b229cf91fe64ddb1e18",
        "name": "Stock",
        "symbol": "STOCK",
        "deployer": "0xc4579084357b052099767e7186456cba5e413e45",
        "block": 149936664,
        "ts": "2026-12-30T17:34:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8c42e53780edf4d1c9d88300f8ca58c74d7d1e18",
        "name": "Firststock",
        "symbol": "FIRSTSTOCK",
        "deployer": "0x6ab98966641f6c9a5d4c3c5d0c558218d0469cd6",
        "block": 149936621,
        "ts": "2026-12-30T17:34:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xea085885480098d7cafecee8e31765ba5061c924",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xac424064c7fdef049985856274412ac9edb59b81",
        "block": 149936608,
        "ts": "2026-12-30T17:34:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9693361fcba8549e72e97b33e27356c137e61e18",
        "name": "Kids",
        "symbol": "KIDS",
        "deployer": "0x80057488b0621fb9f6e6b580ac762912a02d6467",
        "block": 149936604,
        "ts": "2026-12-30T17:34:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb8042daf0ac68805ff5ca7ab46c9538ed1ce7777",
        "name": "New Yurk Tims",
        "symbol": "NYT",
        "deployer": "0x9790d5a8485e81994edc82f21b8f7ecfefb727dd",
        "block": 149936600,
        "ts": "2026-12-30T17:34:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x807b476f3e07527a36a2dfe0deaa2bd4cc6c1e18",
        "name": "Gift",
        "symbol": "GIFT",
        "deployer": "0xa08ee2f72cb737326e592a46db36b8fd617ee4a3",
        "block": 149936599,
        "ts": "2026-12-30T17:34:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb15075312dfa530cc376475ecaba4aac58461e18",
        "name": "Raydalio",
        "symbol": "RAYDALIO",
        "deployer": "0x2391fe6a7fdd34e2bd11e1b841189ffdb2703e39",
        "block": 149936587,
        "ts": "2026-12-30T17:34:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbfb929684a510ce811dfd29d4522cf49c8b91e18",
        "name": "Trumpaccounts",
        "symbol": "TRUMPACCOUNTS",
        "deployer": "0x488b361966f4041183fb68adcdaf1f3b5e158e27",
        "block": 149936567,
        "ts": "2026-12-30T17:34:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xddb764276fb88255c62da0a4d8f4c125c8dd1e18",
        "name": "Ray",
        "symbol": "RAY",
        "deployer": "0x721369cdd50184a8307c6e4181c7dc33acc5ac59",
        "block": 149936552,
        "ts": "2026-12-30T17:34:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x623a2b6ca34c7c73a1e60f301bbc741092261e18",
        "name": "Dalio",
        "symbol": "DALIO",
        "deployer": "0xe204f44f8aef2bf07f3d64d570c4fa43e697b58f",
        "block": 149936543,
        "ts": "2026-12-30T17:34:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x68628d0488bd2d33faf9e345c91640fcc0141e18",
        "name": "first stock",
        "symbol": "FIRST",
        "deployer": "0xabc0d375d1f538c4d95a038f991a41fa1c53644c",
        "block": 149936476,
        "ts": "2026-12-30T17:34:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaa477b2e5fd03c7895b8ca3cf2469fe4dd191e18",
        "name": "first stock Coin",
        "symbol": "FIRSTCOIN",
        "deployer": "0x84be761546b4bf82e5bebd616a5dd1288f965d56",
        "block": 149936464,
        "ts": "2026-12-30T17:34:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x44a88fe1db034140049dcae10da051a302605578",
        "name": "Drugged Cult Cats: Custom Culties",
        "symbol": "DCCX",
        "deployer": "0xab8c6f81069fc16b307e5a11c3e0f0680b4078a8",
        "block": 149936459,
        "ts": "2026-12-30T17:34:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4f0bc5582902e7a93efac75161b249f1ca4d4b58",
        "name": "first stock",
        "symbol": "FIRST",
        "deployer": "0x8384a4fefd40f600400aee01b17f05313e0f9428",
        "block": 149936429,
        "ts": "2026-12-30T17:34:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9248c703fa314cff556c50b5d4718cce849cb8f7",
        "name": "Rootlightcity",
        "symbol": "ROOT",
        "deployer": "0xa561d66534e95b334999abc63049594fddd50bae",
        "block": 149936389,
        "ts": "2026-12-30T17:34:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe0dd80e0ef44cfc3371d9b88643a4fd9a80e55f2",
        "name": "Heronmarl",
        "symbol": "HERONMARL",
        "deployer": "0x2d7232c0533f8d136c5974b86f988831816f6667",
        "block": 149936364,
        "ts": "2026-12-30T17:34:12.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xcf8061b0e2911dce6f79c0bc014ac5a37c9a5a9f",
        "name": "GTA VI",
        "symbol": "GTA6",
        "deployer": "0xac424064c7fdef049985856274412ac9edb59b81",
        "block": 149936280,
        "ts": "2026-12-30T17:34:04.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x903f4efe561856c942c5cd9768abdab920a01e18",
        "name": "shitrag",
        "symbol": "SHITRAG",
        "deployer": "0x8ff6d3cb6631e1205b13c3d4dec7fb5c6fe0a7a7",
        "block": 149936151,
        "ts": "2026-12-30T17:33:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x91d5d2c999c35ce061fd4967e6764cdd9cf1b3e1",
        "name": "Ixs Token",
        "symbol": "IXS",
        "deployer": "0x96111cc4867c5e1c22da4b79bb8852b9e2a07eb1",
        "block": 149936019,
        "ts": "2026-12-30T17:33:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcb0b6153b9f63c47330ea05aa4f2d1f36a911e18",
        "name": "New York Times",
        "symbol": "NYT",
        "deployer": "0x813106f5eaff70ecd343cbe2e851f7f03c6f647f",
        "block": 149935958,
        "ts": "2026-12-30T17:33:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd326d0e0658797716363279799be572d4a9e1e18",
        "name": "credibility coin",
        "symbol": "CRED",
        "deployer": "0xab83458a0bfa9f19d68d68c54c943b0b1287c182",
        "block": 149935908,
        "ts": "2026-12-30T17:33:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf6970f70131a04bbe1a4ced7d986bc5767730573",
        "name": "Thinking Vlads",
        "symbol": "Thinking Vlads",
        "deployer": "0x758509a377b224b8b85664e4ef30955e619ce92d",
        "block": 149935734,
        "ts": "2026-12-30T17:33:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3db744585f892dc77750b2f4376b4fc1dd66d510",
        "name": "Pyramid",
        "symbol": "PYR",
        "deployer": "0x7c937ae25a6f616cdcecdbc25ea6c21b6bbdd478",
        "block": 149935642,
        "ts": "2026-12-30T17:32:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf152ed8666c9a77527072bc2e054fa4c95b1783a",
        "name": "Automatic Sending System",
        "symbol": "ASS",
        "deployer": "0x394bed239c966587318a0e90edfaf09002d6a2f0",
        "block": 149935580,
        "ts": "2026-12-30T17:32:47.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x698a4bc3d51c29a6d48ed1f690f4273106937777",
        "name": "Brain Chain",
        "symbol": "BRAINCHAIN",
        "deployer": "0x186298ba60228c466d5b9750c2b7e769dcd186c4",
        "block": 149935568,
        "ts": "2026-12-30T17:32:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbfa1c7342632acad794fefc9f573b491ba46f3e8",
        "name": "Memory",
        "symbol": "MEMORY",
        "deployer": "0x1f6de13acc202fecd009c0f85f2728498794fd9e",
        "block": 149935130,
        "ts": "2026-12-30T17:31:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5b7120d79b1bb6de3e6f4348b9f8097c04070116",
        "name": "TwoHands",
        "symbol": "HANDS",
        "deployer": "0xa06ca30629c6f767c08ef997988ab8d1138669ea",
        "block": 149934926,
        "ts": "2026-12-30T17:31:35.000Z",
        "ts_exact": true,
        "direct": true
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
