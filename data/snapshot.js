/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-27T20:57:15.000Z",
    "opened_at": "2026-12-27T19:57:15.000Z",
    "window_hours": 1,
    "head_block": 147890646,
    "start_block": 147865837,
    "blocks_scanned": 24809,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 231,
    "unnamed_contracts": 1,
    "via_factory": 220,
    "no_receipt": 0,
    "candidates": 232,
    "mint_events": 4881,
    "deployers": 134,
    "roots": 362,
    "cleared_multiple": 277,
    "failed_gates": 277,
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
        "root": "usdg",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0203,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "usdg: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 8,
        "deployers": 7,
        "baseline_share": 0.0509,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "uniswap: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "game",
        "launches": 7,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 60.6,
        "state": "THIN",
        "reason": "game: 1 deployers < 6 required"
      },
      {
        "root": "bond",
        "launches": 7,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 37.9,
        "state": "THIN",
        "reason": "bond: 1 deployers < 6 required"
      },
      {
        "root": "fliq",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 64.9,
        "state": "THIN",
        "reason": "fliq: 5 deployers < 6 required"
      },
      {
        "root": "dog",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0058,
        "multiple": 4.5,
        "state": "BELOW",
        "reason": "dog: 4.5x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0424,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "uni: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "fund",
        "launches": 5,
        "deployers": 2,
        "baseline_share": 0.0029,
        "multiple": 7.5,
        "state": "THIN",
        "reason": "fund: 2 deployers < 6 required"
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
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "nft: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0513,
        "multiple": 0.4,
        "state": "BELOW",
        "reason": "robinhood: 0.4x over baseline < 6.0x required"
      },
      {
        "root": "quantum",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0014,
        "multiple": 12.4,
        "state": "THIN",
        "reason": "quantum: 4 launches < 5 required"
      },
      {
        "root": "compute",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0023,
        "multiple": 7.5,
        "state": "THIN",
        "reason": "compute: 4 launches < 5 required"
      },
      {
        "root": "united",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0033,
        "multiple": 5.2,
        "state": "BELOW",
        "reason": "united: 5.2x over baseline < 6.0x required"
      },
      {
        "root": "credit",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0046,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "credit: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "fliqgg",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 32.5,
        "state": "THIN",
        "reason": "fliqgg: 3 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 32.5,
        "state": "THIN",
        "reason": "ghood: 3 launches < 5 required"
      },
      {
        "root": "street",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0009,
        "multiple": 14.4,
        "state": "THIN",
        "reason": "street: 3 launches < 5 required"
      },
      {
        "root": "states",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0025,
        "multiple": 5.2,
        "state": "BELOW",
        "reason": "states: 5.2x over baseline < 6.0x required"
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
        "root": "staked",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0069,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "staked: 1.9x over baseline < 6.0x required"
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
        "root": "ai",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0081,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "ai: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "aetheryn",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "aetheryn: 2 launches < 5 required"
      },
      {
        "root": "alligator",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "alligator: 2 launches < 5 required"
      },
      {
        "root": "ani",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "ani: 2 launches < 5 required"
      },
      {
        "root": "claim",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "claim: 2 launches < 5 required"
      },
      {
        "root": "clawdbot",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "clawdbot: 2 launches < 5 required"
      },
      {
        "root": "clawdbotatg",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "clawdbotatg: 2 launches < 5 required"
      },
      {
        "root": "cuba",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "cuba: 2 launches < 5 required"
      },
      {
        "root": "donuts",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "donuts: 2 launches < 5 required"
      },
      {
        "root": "egg",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "egg: 2 launches < 5 required"
      },
      {
        "root": "eggs",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "eggs: 2 launches < 5 required"
      },
      {
        "root": "from",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "from: 2 launches < 5 required"
      },
      {
        "root": "gls",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "gls: 2 launches < 5 required"
      },
      {
        "root": "golive",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "golive: 2 launches < 5 required"
      },
      {
        "root": "grub",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "grub: 2 launches < 5 required"
      },
      {
        "root": "kekius",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "kekius: 2 launches < 5 required"
      },
      {
        "root": "leo",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "leo: 2 launches < 5 required"
      },
      {
        "root": "little",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "little: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x702747594138ee3ac73edd71e11236d1b8ee7777",
        "name": "United Oil Fund UOF",
        "symbol": "UOFF",
        "deployer": "0xa2cff289bf88fc2e4e0af0a9e95c4460876dae0e",
        "block": 147890609,
        "ts": "2026-12-27T20:57:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc3fad0f6321a40afef7f6b802fc99664c13e4a8b",
        "name": "Moody Panther Gang",
        "symbol": "MPG",
        "deployer": "0xbe922f499b19e4bad074f6a5a181e6965e2b7e9d",
        "block": 147890378,
        "ts": "2026-12-27T20:56:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3cd3e563635311a8de54493debabadb1c783658b",
        "name": "OffRouter",
        "symbol": "OFFROUTER",
        "deployer": "0x268804e539c56dd24f35a0f99e5d826ecb72526f",
        "block": 147890377,
        "ts": "2026-12-27T20:56:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaad0b2a8e92b5fc3f4c7246ddcba79f257f18065",
        "name": "Nemotron",
        "symbol": "NEMOTRON",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 147890263,
        "ts": "2026-12-27T20:56:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x44a28bd176e9dd43458ed1ceb890631e66fcc6ea",
        "name": "Golive Smoke 973654",
        "symbol": "GLS",
        "deployer": "0x45d03be123d4c6766f59e9c89b141cab72b15653",
        "block": 147890176,
        "ts": "2026-12-27T20:56:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x01dde41659ed1d75ea429c89025f3cb51dc3e789",
        "name": "Merovant 8",
        "symbol": "MERV",
        "deployer": "0xc1f412a51236bc6b3002d27b5fef21640256369c",
        "block": 147889903,
        "ts": "2026-12-27T20:55:40.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x89f5e30391bc9a92e2b344b0feb42b95507a73a7",
        "name": "OpenLatent",
        "symbol": "LATENT",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 147889861,
        "ts": "2026-12-27T20:55:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xac87a8354ad66b0fc5dfdbd73ee9fa968d5e164e",
        "name": "IRON",
        "symbol": "IRON",
        "deployer": "0xba5c75dfa9dcf18bf5efb45483c062f66edbe3e2",
        "block": 147889812,
        "ts": "2026-12-27T20:55:29.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4e7d59b37ed70923bd988ab3d8f871260a966f2b",
        "name": "Gas Bike",
        "symbol": "BIKE",
        "deployer": "0x554b30efcc7bf683b6e97170c1201ebfc69de4c8",
        "block": 147889485,
        "ts": "2026-12-27T20:54:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x966ea7e83ca62a39a029d9cc7e26a9dfcda55aff",
        "name": "Versus",
        "symbol": "VS",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 147889470,
        "ts": "2026-12-27T20:54:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8b7ee4229ee5311a662e5f5b9b048bdffd4b1e18",
        "name": "Google Earth Dog",
        "symbol": "JASPER",
        "deployer": "0x4e53e5d5620c154e2a03ccb1c9756020a54b1f4a",
        "block": 147889451,
        "ts": "2026-12-27T20:54:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfbcb53d0d923fbbd8427964da7011003b2d1f55e",
        "name": "Qantara",
        "symbol": "QANT",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 147889122,
        "ts": "2026-12-27T20:53:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x10b95a697ead1beeb4e6eacf9ff0d6cddc5000e8",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x433722d21737c3da7d92935886638fc6c37e5194",
        "block": 147888802,
        "ts": "2026-12-27T20:53:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x95eaa6e8bb67bb6306371c331ffcee419fe833d0",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x433722d21737c3da7d92935886638fc6c37e5194",
        "block": 147888802,
        "ts": "2026-12-27T20:53:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfef1500feb72343347e669594bae541ed3b83026",
        "name": "Divvum",
        "symbol": "DIV",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 147888709,
        "ts": "2026-12-27T20:52:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6accae0abd385b7f397b552c3bf82558b1727cfe",
        "name": "Hardcode",
        "symbol": "HARD",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 147888440,
        "ts": "2026-12-27T20:52:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf008e277df79b47c2d000d168737861b2d257f06",
        "name": "Moone",
        "symbol": "MOONE",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 147888312,
        "ts": "2026-12-27T20:51:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x87086329b677c94df4da5dfe9a8da90c73c535bf",
        "name": "Volatile AMM - UP/USDG",
        "symbol": "vAMM-UP/USDG",
        "deployer": "0x7e429027516a86acbd92605905803acfa258e20d",
        "block": 147888300,
        "ts": "2026-12-27T20:51:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x276bbb15f9e1f5e9e4bc029c546c911f7879908b",
        "name": "XoverPad",
        "symbol": "XOVER",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 147887942,
        "ts": "2026-12-27T20:51:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb2a5ccfd2df672e97ff1107e465bfbc392ba2d8e",
        "name": "Aetheryn V3",
        "symbol": "AETH3",
        "deployer": "0xb01caea8c6c47bbf4f4b4c5080ca642043359c2e",
        "block": 147887813,
        "ts": "2026-12-27T20:50:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcdbce79e9a7c6815e7e2926f410a92ab666fdfb5",
        "name": "Spinners",
        "symbol": "SPINNERS",
        "deployer": "0xe54fd5055c6b29e06cab8ebceb1970441b5e8ca2",
        "block": 147887650,
        "ts": "2026-12-27T20:50:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe9c10947404f969cda3d241a02227b8982d07777",
        "name": "The Neuron Trader",
        "symbol": "OTTO",
        "deployer": "0x7af917d45a4900bb0e56eb162f519a19a3b81918",
        "block": 147887631,
        "ts": "2026-12-27T20:50:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4f7b11427839cf2c822d221987b79d7416257777",
        "name": "Hitchiker'S Guide To Web Design",
        "symbol": "HITCH",
        "deployer": "0x7724b3b8945b40ed09fc6518fe4d660ef6fada21",
        "block": 147887445,
        "ts": "2026-12-27T20:49:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x327626d1c6f548f1003a810ce79bf83c75013e22",
        "name": "Snape Coin",
        "symbol": "SNAPECOIN",
        "deployer": "0x05fe707d433226375bd591109cee058d2fae340b",
        "block": 147887196,
        "ts": "2026-12-27T20:49:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4f6e59a27f27762bfcedf7702ba71159b483d85c",
        "name": "BrownFi V3",
        "symbol": "BF-V3",
        "deployer": "0x1838e3141ac5b63180da03caa3f87c5b268a07a0",
        "block": 147887173,
        "ts": "2026-12-27T20:49:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5a02fff215f30001430e090844b69ecf8fecc776",
        "name": "Xeno.cash",
        "symbol": "XENO",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 147887006,
        "ts": "2026-12-27T20:48:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8916af6a47b209c5db0aea7c2392d3a94ed8bfd6",
        "name": "Waifus",
        "symbol": "WAIFUS",
        "deployer": "0x3c71bbeb3ba9ce3c093dec7bb41c0a0b6a9d6ebe",
        "block": 147886825,
        "ts": "2026-12-27T20:48:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcebc2f440a79c2ef535425d0f16b8cf4ec37e5e3",
        "name": "Kekius++",
        "symbol": "KEKIUS++",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 147886688,
        "ts": "2026-12-27T20:48:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb4ac9038aed925ce4be78f42eeeb5b433975435a",
        "name": "Synthetic Inu",
        "symbol": "SINU",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 147886347,
        "ts": "2026-12-27T20:47:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x327d5b1b92cdb01ac2fa2ae4d880edecd14f7777",
        "name": "Stimmy",
        "symbol": "STIMMY",
        "deployer": "0xf23c3a3d96d504c4c889ce37bd2b0e35edd38c52",
        "block": 147886301,
        "ts": "2026-12-27T20:47:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6ddf52df4c25dc619c069ca59a2d4a89db2648ec",
        "name": "MARSLA",
        "symbol": "MARSLA",
        "deployer": "0xb2d8c700b05437547c2eeef189e117fdf0f4442d",
        "block": 147886088,
        "ts": "2026-12-27T20:46:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb03518022f7845e901f35ea39c64b0904cd36da8",
        "name": "Lista USDG Vault",
        "symbol": "ListaUSDG",
        "deployer": "0xe32c31738d753173c8de7424f1a83c320969c667",
        "block": 147885983,
        "ts": "2026-12-27T20:46:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa8e7001fb2f20e1c8c85895e0e039d42324fb70b",
        "name": "Elsa Ai",
        "symbol": "EAI",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 147885965,
        "ts": "2026-12-27T20:46:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdbe5fc5e82ed1f5c5a7d4da7e80911e107c87777",
        "name": "Midnight",
        "symbol": "NIGHT",
        "deployer": "0x5be0d1cb177400455c766055cc634261d5e109df",
        "block": 147885935,
        "ts": "2026-12-27T20:46:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfbf99a50d895cff2a4fbec93daab78e2bf5db190",
        "name": "Genesis  Grid",
        "symbol": "Grid",
        "deployer": "0x348465175d6a0c08ad27469c3e571dfe13795b31",
        "block": 147885731,
        "ts": "2026-12-27T20:45:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbfa1c7342632acad794fefc9f573b491ba46f3e8",
        "name": "Memory",
        "symbol": "MEMORY",
        "deployer": "0x1f6de13acc202fecd009c0f85f2728498794fd9e",
        "block": 147885687,
        "ts": "2026-12-27T20:45:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa1a0af785c75a26a6116cf4853e53335fdfe2d17",
        "name": "Made In Mines",
        "symbol": "MIM",
        "deployer": "0x8e06ed2fd1b940350a7ab5b93fc0783816597859",
        "block": 147885508,
        "ts": "2026-12-27T20:45:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x69e447d04108926769a6e9e16f6762eb558e9424",
        "name": "$Bond Game Token",
        "symbol": "GRAPE",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 147885438,
        "ts": "2026-12-27T20:45:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2008dad8ffb4b647c0453cdff390a5a0448c9a17",
        "name": "$Bond Game Token",
        "symbol": "OIL",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 147885424,
        "ts": "2026-12-27T20:45:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x75864a84a918eb02e2bdd4c78beb459c8f702b33",
        "name": "Froth House Claim V2",
        "symbol": "hCLAIMv2",
        "deployer": "0x88ab54f26c99f91dd6027147b0b0a67742f22248",
        "block": 147885295,
        "ts": "2026-12-27T20:44:43.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
