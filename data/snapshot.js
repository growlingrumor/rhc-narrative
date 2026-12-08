/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-08T01:53:04.000Z",
    "opened_at": "2026-12-08T00:53:04.000Z",
    "window_hours": 1,
    "head_block": 132715266,
    "start_block": 132681558,
    "blocks_scanned": 33708,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 237,
    "unnamed_contracts": 22,
    "via_factory": 227,
    "no_receipt": 0,
    "candidates": 259,
    "mint_events": 10813,
    "deployers": 167,
    "roots": 332,
    "cleared_multiple": 234,
    "failed_gates": 230,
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
      "ballhog",
      "justice-poppy",
      "washington"
    ],
    "top": {
      "root": "ballhog",
      "launches": 7,
      "deployers": 7,
      "baseline_share": 0.0004,
      "multiple": 73.8,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "ballhog",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 73.8,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "washington",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 63.3,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "poppy",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 63.3,
        "state": "MERGED",
        "reason": "justice + poppy co-occur 100%, merged to justice-poppy"
      },
      {
        "root": "justice",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0022,
        "multiple": 11.5,
        "state": "MERGED",
        "reason": "justice + poppy co-occur 100%, merged to justice-poppy"
      },
      {
        "root": "uniswap",
        "launches": 24,
        "deployers": 13,
        "baseline_share": 0.0509,
        "multiple": 2,
        "state": "BELOW",
        "reason": "uniswap: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 22,
        "deployers": 11,
        "baseline_share": 0.0424,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "uni: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 11,
        "deployers": 11,
        "baseline_share": 0.0203,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "usdg: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 9,
        "deployers": 6,
        "baseline_share": 0.0513,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "robinhood: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "game",
        "launches": 5,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 42.2,
        "state": "THIN",
        "reason": "game: 3 deployers < 6 required"
      },
      {
        "root": "positions",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0167,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "positions: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "call",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 42.2,
        "state": "THIN",
        "reason": "call: 4 launches < 5 required"
      },
      {
        "root": "kaskad",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.001,
        "multiple": 16.9,
        "state": "THIN",
        "reason": "kaskad: 4 launches < 5 required"
      },
      {
        "root": "vault",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0024,
        "multiple": 7,
        "state": "THIN",
        "reason": "vault: 4 launches < 5 required"
      },
      {
        "root": "reward",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0037,
        "multiple": 4.6,
        "state": "BELOW",
        "reason": "reward: 4.6x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0056,
        "multiple": 3,
        "state": "BELOW",
        "reason": "aero: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0072,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "cow: 2.3x over baseline < 6.0x required"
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
        "root": "brian",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 31.6,
        "state": "THIN",
        "reason": "brian: 3 launches < 5 required"
      },
      {
        "root": "pepemas",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 31.6,
        "state": "THIN",
        "reason": "pepemas: 3 launches < 5 required"
      },
      {
        "root": "bond",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 15.8,
        "state": "THIN",
        "reason": "bond: 3 launches < 5 required"
      },
      {
        "root": "alandale",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0032,
        "multiple": 4,
        "state": "BELOW",
        "reason": "alandale: 4.0x over baseline < 6.0x required"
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
        "root": "amm",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0062,
        "multiple": 2,
        "state": "BELOW",
        "reason": "amm: 2.0x over baseline < 6.0x required"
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
        "root": "apes",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "apes: 2 launches < 5 required"
      },
      {
        "root": "called",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "called: 2 launches < 5 required"
      },
      {
        "root": "cap",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "cap: 2 launches < 5 required"
      },
      {
        "root": "fce",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "fce: 2 launches < 5 required"
      },
      {
        "root": "fullrange",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "fullrange: 2 launches < 5 required"
      },
      {
        "root": "informer",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "informer: 2 launches < 5 required"
      },
      {
        "root": "investor",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "investor: 2 launches < 5 required"
      },
      {
        "root": "jerkbot",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "jerkbot: 2 launches < 5 required"
      },
      {
        "root": "lil",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "lil: 2 launches < 5 required"
      },
      {
        "root": "neuralink",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "neuralink: 2 launches < 5 required"
      },
      {
        "root": "pbc",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "pbc: 2 launches < 5 required"
      },
      {
        "root": "print",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "print: 2 launches < 5 required"
      },
      {
        "root": "rcat",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "rcat: 2 launches < 5 required"
      },
      {
        "root": "taxless",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "taxless: 2 launches < 5 required"
      },
      {
        "root": "taxlesscoin",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "taxlesscoin: 2 launches < 5 required"
      },
      {
        "root": "term",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.1,
        "state": "THIN",
        "reason": "term: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x01c63b5cc25d6cb0a8effeecfcc66154334f7777",
        "name": "Monkey See, Monkey Do",
        "symbol": "Monkey",
        "deployer": "0x22b5fc5134a358185cd587c6113179efc034fe63",
        "block": 132715049,
        "ts": "2026-12-08T01:52:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5b46cc334c7ae10be543bb18906f7fcd1f1aee2b",
        "name": "Brian",
        "symbol": "BRIAN",
        "deployer": "0x53efc7cd69513bbad610573b82a9de2244e7e259",
        "block": 132714810,
        "ts": "2026-12-08T01:52:15.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc195dd5e5583647fbfd196940f01d06a8a2e7c27",
        "name": "BitZuki",
        "symbol": "bb",
        "deployer": "0x1b00cacbfb34d54e925d2a8ee5c51b5347aadb78",
        "block": 132714756,
        "ts": "2026-12-08T01:52:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaf7b6d9eec34286e2c8f742e976b841e354cf8e1",
        "name": "Kaskad Robinhood wtSPYM",
        "symbol": "aRhwtSPYM",
        "deployer": "0x6f22d468fbc1897e545be9f6afe76cdfb1c0fbae",
        "block": 132714721,
        "ts": "2026-12-08T01:52:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf5b85187ae4e2ffa730fe3858226eb0f4bd12169",
        "name": "Long-Term Investor",
        "symbol": "Investor",
        "deployer": "0x000c03fd06354d35a1e276719ea1ee8e35b8dead",
        "block": 132714692,
        "ts": "2026-12-08T01:52:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1bcd1c40e5b858be44db1c60442773f64ffe0087",
        "name": "QR Code Jacket",
        "symbol": "QRJACKET",
        "deployer": "0x34800796b9af08ff48370c1023601d0597f3b431",
        "block": 132714649,
        "ts": "2026-12-08T01:51:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf5a3eda689f38e33a36c7ef432c5ee6d62feb3ee",
        "name": "Smoking Christmas Fish",
        "symbol": "SCF",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 132714407,
        "ts": "2026-12-08T01:51:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6bacc4e0b0c9825675e5bef8c069bdee1f367562",
        "name": "FOMOmas",
        "symbol": "FOMOMAS",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 132714054,
        "ts": "2026-12-08T01:50:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4e0a1f9e11ffcc6058b9c15a18eb1d4df96a7777",
        "name": "BALLHOG",
        "symbol": "ballhog",
        "deployer": "0xeb011bcb0da5e2414973c189b6a4b6826e93f2aa",
        "block": 132714032,
        "ts": "2026-12-08T01:50:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3b7a8deb3f7c4848e6d54965f9b7bd4e67b868db",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x70e877869fb93d46ea0837287feda0baa4265a22",
        "block": 132713832,
        "ts": "2026-12-08T01:50:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0359514879867a36e8af740ac95d8ff488897fcf",
        "name": "Justice For Poppy",
        "symbol": "Poppy",
        "deployer": "0x102b35bf3a771b2aee117ab531f362b4e43c9adb",
        "block": 132713797,
        "ts": "2026-12-08T01:50:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe9f90daa51233effec9a555c5cd365214b181fc9",
        "name": "BALLHOG",
        "symbol": "ballhog",
        "deployer": "0x82f5524cd121511cb8ab572be921aeb9c4a59b9c",
        "block": 132713794,
        "ts": "2026-12-08T01:50:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5be5b092ad0d1f0c81f394f0e00086196115779c",
        "name": "Goldstein Robinhood Chain Index",
        "symbol": "gHOOD",
        "deployer": "0x56ac4f73acf7376c753d6c18ced8c860e38c0274",
        "block": 132713672,
        "ts": "2026-12-08T01:50:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf0ac8f401f5a70efdf069a50969638b9b31883dd",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x70e877869fb93d46ea0837287feda0baa4265a22",
        "block": 132713591,
        "ts": "2026-12-08T01:50:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0c216f6ee110183a4869df851630e0cf2ed6be66",
        "name": "Brian",
        "symbol": "BRIAN",
        "deployer": "0x8f721cdf0068985250d8a8b03a6da9da5a5bcc0a",
        "block": 132713390,
        "ts": "2026-12-08T01:49:41.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xe8e6554fc7408ad50acdfb031162be82f23a1d01",
        "name": "pSyOp",
        "symbol": "PSYOP",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 132713368,
        "ts": "2026-12-08T01:49:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4dcf9140880f374792b6bfe16dc53646aff57777",
        "name": "BALLHOG",
        "symbol": "ballhog",
        "deployer": "0x3739d33e46685847f186b798c57a01376261f402",
        "block": 132712629,
        "ts": "2026-12-08T01:48:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5df99debc41c62d938ff404256021cfcf3191db8",
        "name": "X Strategy",
        "symbol": "XSTR",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 132712554,
        "ts": "2026-12-08T01:48:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2d8cb4a3a8d2bc06240fb442104dfff2daae7a41",
        "name": "BALLHOG",
        "symbol": "ballhog",
        "deployer": "0x6ab38fe28e97fe8694af93fd3a59ccb68da7bdff",
        "block": 132712404,
        "ts": "2026-12-08T01:47:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x23819d9999a15954ed22a3beb940fa880de622f8",
        "name": "Chop HOOKR",
        "symbol": "chHOOKR",
        "deployer": "0xa2fde565ff260ddbb300f0aab5b57683440f1cd8",
        "block": 132712141,
        "ts": "2026-12-08T01:47:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2c24be6ac576ecf187579ee745c1a83270ed2b29",
        "name": "Shareholders",
        "symbol": "SHODL",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 132712127,
        "ts": "2026-12-08T01:47:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9917d318f27169649189a42891e795a2d65b6c67",
        "name": "Brian",
        "symbol": "BRIAN",
        "deployer": "0xe395d28df9a8ee1b04eeb7102a841824581abfcd",
        "block": 132711748,
        "ts": "2026-12-08T01:46:49.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x10b95a697ead1beeb4e6eacf9ff0d6cddc5000e8",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xe71e46a8dd85bb3818fbbdaf8179da50a12d7166",
        "block": 132711600,
        "ts": "2026-12-08T01:46:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x95eaa6e8bb67bb6306371c331ffcee419fe833d0",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xe71e46a8dd85bb3818fbbdaf8179da50a12d7166",
        "block": 132711600,
        "ts": "2026-12-08T01:46:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x63d6f829122751236b7ecc8099708ab80f4f7e1b",
        "name": "Nokia 3310",
        "symbol": "NOKIA",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 132711427,
        "ts": "2026-12-08T01:46:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb1125cbb0929f8240dd2a2ea30408749e1f132e8",
        "name": "Super Inu",
        "symbol": "SI",
        "deployer": "0x197fae683ea2ef2b89aa01d25b60b51b35f39b90",
        "block": 132711333,
        "ts": "2026-12-08T01:46:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x46120bebf62608392b8ec36b59513d64a5291e18",
        "name": "GRIMACECOIN",
        "symbol": "GRIMACE",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 132711013,
        "ts": "2026-12-08T01:45:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x70587e773a092baa50c106b6ae13d952f3e306ae",
        "name": "Call This",
        "symbol": "CT",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 132710983,
        "ts": "2026-12-08T01:45:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe7cca03d363fd6c94b81fedfc4eaa4dc52b78747",
        "name": "manku paxil",
        "symbol": "779276569",
        "deployer": "0xdce6fb43fd27d6ae88041477e0dd23d244adefac",
        "block": 132710888,
        "ts": "2026-12-08T01:45:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4212e74c483d41175f00c493a5fdcacaaea3b32f",
        "name": "BALLHOG",
        "symbol": "ballhog",
        "deployer": "0x326ceddabdcf77e5139a9360bf1d910a83583429",
        "block": 132710858,
        "ts": "2026-12-08T01:45:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa5a6d561481fca2163c56dd5d7b479d6ea977c32",
        "name": "$Bond Game Token",
        "symbol": "PLUM",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 132710767,
        "ts": "2026-12-08T01:45:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6078d15ba22a58840fb35b4626740a3fb290de9d",
        "name": "$Bond Game Token",
        "symbol": "SPICE",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 132710754,
        "ts": "2026-12-08T01:45:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x14664483edbf1dbbab92d0b25fb0ec12e9001b5b",
        "name": "Callmas",
        "symbol": "CALLMAS",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 132710542,
        "ts": "2026-12-08T01:44:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfebd33b7ec837716518614c7e79647ad1f60f35a",
        "name": "Pop Art Patchwork",
        "symbol": "PAP",
        "deployer": "0x10c689a1c96baff3bc080ae08fb35c8ca9597b4a",
        "block": 132710432,
        "ts": "2026-12-08T01:44:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x85ef156b5a3277d17abab81d40cd130973e72db0",
        "name": "Senpai Temple",
        "symbol": "stemple",
        "deployer": "0x42d9c42804780d382ce34ebf03ae5608537b2037",
        "block": 132710342,
        "ts": "2026-12-08T01:44:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa1d5ce8e314e1b2226e079d0d823eff2bc6a441e",
        "name": "Long-Term Investor",
        "symbol": "Investor",
        "deployer": "0x000c03fd06354d35a1e276719ea1ee8e35b8dead",
        "block": 132710236,
        "ts": "2026-12-08T01:44:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2423a2c13803a3cc36e87bb6f20a55545e2a01d9",
        "name": "TEARDROPS",
        "symbol": "TEARDROPS",
        "deployer": "0x0c7f408061cc78c2a49c0c699112e9ae8e87fb2c",
        "block": 132710147,
        "ts": "2026-12-08T01:43:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb1c4618d58cb24ec70e0db04cef27ec4994dcec4",
        "name": "The Gamer",
        "symbol": "GAMER",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 132710132,
        "ts": "2026-12-08T01:43:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9bc445368a707d05b6da50334e9d1cc19af4753c",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x9fe7f14ea7663ab9f7c5fb8e02f1940178c3f2fd",
        "block": 132710022,
        "ts": "2026-12-08T01:43:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0d44940d2f26e578e7fde2437492d92540096b71",
        "name": "Justice For Poppy",
        "symbol": "Poppy",
        "deployer": "0x9fe7f14ea7663ab9f7c5fb8e02f1940178c3f2fd",
        "block": 132710011,
        "ts": "2026-12-08T01:43:44.000Z",
        "ts_exact": true,
        "direct": true
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
