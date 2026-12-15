/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-15T02:47:59.000Z",
    "opened_at": "2026-12-15T01:47:59.000Z",
    "window_hours": 1,
    "head_block": 138345810,
    "start_block": 138312267,
    "blocks_scanned": 33543,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 255,
    "unnamed_contracts": 9,
    "via_factory": 231,
    "no_receipt": 0,
    "candidates": 264,
    "mint_events": 19659,
    "deployers": 192,
    "roots": 356,
    "cleared_multiple": 254,
    "failed_gates": 252,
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
      "flu-swine"
    ],
    "top": null,
    "rows": [
      {
        "root": "flu",
        "launches": 11,
        "deployers": 11,
        "baseline_share": 0.0004,
        "multiple": 107.8,
        "state": "MERGED",
        "reason": "flu + swine co-occur 100%, merged to flu-swine"
      },
      {
        "root": "swine",
        "launches": 11,
        "deployers": 11,
        "baseline_share": 0.0004,
        "multiple": 107.8,
        "state": "MERGED",
        "reason": "flu + swine co-occur 100%, merged to flu-swine"
      },
      {
        "root": "uniswap",
        "launches": 23,
        "deployers": 23,
        "baseline_share": 0.0509,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "uniswap: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 21,
        "deployers": 21,
        "baseline_share": 0.0424,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "uni: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 8,
        "deployers": 7,
        "baseline_share": 0.0203,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "usdg: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0058,
        "multiple": 4.1,
        "state": "BELOW",
        "reason": "dog: 4.1x over baseline < 6.0x required"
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
        "root": "hamx",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 39.2,
        "state": "THIN",
        "reason": "hamx: 4 launches < 5 required"
      },
      {
        "root": "fund",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0029,
        "multiple": 5.4,
        "state": "BELOW",
        "reason": "fund: 5.4x over baseline < 6.0x required"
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
        "root": "cat",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.013,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "cat: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "positions: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "banana",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "banana: 3 launches < 5 required"
      },
      {
        "root": "cryptoscamcoin",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "cryptoscamcoin: 3 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "ghood: 3 launches < 5 required"
      },
      {
        "root": "luci",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "luci: 3 launches < 5 required"
      },
      {
        "root": "skynet",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "skynet: 3 launches < 5 required"
      },
      {
        "root": "quantum",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0014,
        "multiple": 8.4,
        "state": "THIN",
        "reason": "quantum: 3 launches < 5 required"
      },
      {
        "root": "position",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0054,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "position: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "amm",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0062,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "amm: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0083,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "volatile: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0513,
        "multiple": 0.2,
        "state": "BELOW",
        "reason": "robinhood: 0.2x over baseline < 6.0x required"
      },
      {
        "root": "csc",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "csc: 2 launches < 5 required"
      },
      {
        "root": "currency",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "currency: 2 launches < 5 required"
      },
      {
        "root": "donuts",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "donuts: 2 launches < 5 required"
      },
      {
        "root": "eggs",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "eggs: 2 launches < 5 required"
      },
      {
        "root": "ehm",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "ehm: 2 launches < 5 required"
      },
      {
        "root": "kids",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "kids: 2 launches < 5 required"
      },
      {
        "root": "ko",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "ko: 2 launches < 5 required"
      },
      {
        "root": "koin",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "koin: 2 launches < 5 required"
      },
      {
        "root": "mdog",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "mdog: 2 launches < 5 required"
      },
      {
        "root": "mee",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "mee: 2 launches < 5 required"
      },
      {
        "root": "meem",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "meem: 2 launches < 5 required"
      },
      {
        "root": "mosh",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "mosh: 2 launches < 5 required"
      },
      {
        "root": "mutant",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "mutant: 2 launches < 5 required"
      },
      {
        "root": "nana",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "nana: 2 launches < 5 required"
      },
      {
        "root": "sahur",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "sahur: 2 launches < 5 required"
      },
      {
        "root": "squad",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "squad: 2 launches < 5 required"
      },
      {
        "root": "tired",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "tired: 2 launches < 5 required"
      },
      {
        "root": "triplet",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "triplet: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x6cd48f8055ffa40e76f31751b8cb5c9056527bf2",
        "name": "QProof",
        "symbol": "QPROOF",
        "deployer": "0xded97e7f59f29ff7fb20e4e8c1f832a21b65a709",
        "block": 138345695,
        "ts": "2026-12-15T02:47:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf2bc99c1fccd8c5a0cc8f22ebe583d2a50effb0b",
        "name": "Pons",
        "symbol": "PONS",
        "deployer": "0x7b96f377e964864b7fe56e0770aa251d3d4ed3e1",
        "block": 138345246,
        "ts": "2026-12-15T02:46:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x715dead3a80f8461d29aa6f9f7b39554c1294075",
        "name": "Chop OAK",
        "symbol": "chOAK",
        "deployer": "0x9dda4b7034666185739bd2a48e54f628e698f5a6",
        "block": 138344889,
        "ts": "2026-12-15T02:46:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x79bbf4508b1391af3a0f4b30bb5fc4aa9ab0e07c",
        "name": "HeyAnon",
        "symbol": "Anon",
        "deployer": "0x27118a27de81068018a39e17e0869d38cb8a9903",
        "block": 138344512,
        "ts": "2026-12-15T02:45:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x11d5c87da09ea68af8341246294f0b3562c1f578",
        "name": "Tired",
        "symbol": "TIRED",
        "deployer": "0x96aa2cf652fd0e2b689e50c000cf33c540ebfacd",
        "block": 138344487,
        "ts": "2026-12-15T02:45:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfe1e1964fe8f1a1d4d543668437a2987647c7777",
        "name": "ee nu",
        "symbol": "eenu",
        "deployer": "0xbbe076844ad4d976806a346e82bdb380b53d5f24",
        "block": 138344328,
        "ts": "2026-12-15T02:45:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x66df2e3ce4575481b53cf9558e029cd6ab5a20e8",
        "name": "$Bond Game Token",
        "symbol": "APPLE",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 138344203,
        "ts": "2026-12-15T02:45:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x19ba936827a199c0e376706a5d26a298975e9ca3",
        "name": "KOBITO",
        "symbol": "KOBITO",
        "deployer": "0x40d1f90a31b49b2305f1d9914a3adf02e2b81df0",
        "block": 138343264,
        "ts": "2026-12-15T02:43:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3e723728883744cf130ef95afb55889b91b4519c",
        "name": "Puddle Boot",
        "symbol": "BOOT",
        "deployer": "0x1f5a34eaf32d1784bb19b22b4706de5a3c0f9cba",
        "block": 138343256,
        "ts": "2026-12-15T02:43:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x53f9ed4253f67947fddf445363f3970fe99ad56e",
        "name": "Sprinkles",
        "symbol": "SPRINK",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 138343169,
        "ts": "2026-12-15T02:43:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5cdefb8e47250da33a4d3b23b758a40d490daee0",
        "name": "Jingi Trade",
        "symbol": "JINGI",
        "deployer": "0x7851b45bcdab91d34bcc55ea14026d038230b39a",
        "block": 138342872,
        "ts": "2026-12-15T02:42:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa1d7a061a39d404ad89949cf53396c8072231e18",
        "name": "CryptoScamCoin",
        "symbol": "CRYPTOSC",
        "deployer": "0xc3cace611140a47d1ed57a4a4b5fe759cc1c378d",
        "block": 138342715,
        "ts": "2026-12-15T02:42:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x23817eaccd142910ebbaa71e5c7aebeb5d5e0087",
        "name": "meem-koin",
        "symbol": "meem",
        "deployer": "0x378447d1bc980ff876557e4debebc99a050b73d9",
        "block": 138342426,
        "ts": "2026-12-15T02:41:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3597cd6906a3a9a451cb3d6910533cc065e11e18",
        "name": "Roach Raid",
        "symbol": "ROACHRAID",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 138342354,
        "ts": "2026-12-15T02:41:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xef091e4860e2de77add40bfe279cf2829ced7777",
        "name": "meem-koin",
        "symbol": "meem",
        "deployer": "0x4f845ba97596a596772ca8aebc94d459d3ef7eff",
        "block": 138342286,
        "ts": "2026-12-15T02:41:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x203aabd8d348be7f2501ccfe17b8b8944705e8ae",
        "name": "DogWifJob",
        "symbol": "JOB",
        "deployer": "0xa3863985395c0f62a0db3eac9e7fe34f1211a75c",
        "block": 138342210,
        "ts": "2026-12-15T02:41:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x69d9cb8eaa583137a5a2ff379d731f081c398411",
        "name": "Neetardio Nephews",
        "symbol": "NEETARD",
        "deployer": "0x7a5fff6406b5e66112fc55da125baa6f1cf501d6",
        "block": 138342150,
        "ts": "2026-12-15T02:41:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd38f3a2c15bb71374ed4c3b58612c12492ac4c5a",
        "name": "api3",
        "symbol": "API3",
        "deployer": "0x8de2534442529c0a189202a9dd3f1f7f5d9c801f",
        "block": 138341996,
        "ts": "2026-12-15T02:40:57.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xcec185eb182c47d1ba1efc84e6959e18cd620be4",
        "name": "Coinbase Wrapped BTC",
        "symbol": "cbBTC",
        "deployer": "0xb68a3516ef5ed8bc6c176fb489c9375eba67757f",
        "block": 138341651,
        "ts": "2026-12-15T02:40:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x75adca112d25e0f73d57d0d7bb1c03624ab50e2f",
        "name": "Solum Market build 200",
        "symbol": "SOLUM",
        "deployer": "0x0795bcdb3d67e2d159b712d7085b89a4e2c18c37",
        "block": 138341344,
        "ts": "2026-12-15T02:39:46.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xac1d4ebaaf060d1309b74d6bef58aff07ad4a376",
        "name": "corp",
        "symbol": "437",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 138340862,
        "ts": "2026-12-15T02:38:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4c554f16798e66848743165c110625b105347777",
        "name": "HAMX",
        "symbol": "HAMX",
        "deployer": "0x8e806609fd9ea0c145a7a1d7898889385848fe57",
        "block": 138340547,
        "ts": "2026-12-15T02:38:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x909308dff30f3f2f6849f08017501cde16b0df9b",
        "name": "light",
        "symbol": "4663",
        "deployer": "0xd87e5eb29ad4d64fc89d71cad666747b15a55654",
        "block": 138340490,
        "ts": "2026-12-15T02:38:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x61952f0558c41a543ee753e90daa0bc559a93c3b",
        "name": "mee ehm ko in",
        "symbol": "meehm",
        "deployer": "0xf0a59c8695e1e5206797fd1fe4732c67cc8e2e52",
        "block": 138340486,
        "ts": "2026-12-15T02:38:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0fd9a5092774c526bd2cd4bf0f9eaa7c7fa4a58d",
        "name": "cipher cash",
        "symbol": "CIPHER",
        "deployer": "0xa924968622cbdebab72b0c2c47ff7293f2504626",
        "block": 138340440,
        "ts": "2026-12-15T02:38:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2672402d9cc7e38b1b9dd6f40480b067eedbb2e7",
        "name": "Skynet",
        "symbol": "SKYNET",
        "deployer": "0x0f49dcc7dfcef245f7c1e73fb684947282d08d13",
        "block": 138340349,
        "ts": "2026-12-15T02:38:00.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x9b3a962834433b4eb14c4f5bc8449ccb85276175",
        "name": "tick",
        "symbol": "TICK",
        "deployer": "0xad8aa8b468b163988a2d84768922660fb6370bf3",
        "block": 138339843,
        "ts": "2026-12-15T02:37:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2eb64a27651a4bc6f6d5658a3b392fd4dac099c4",
        "name": "Tokyo Futuro Fighters",
        "symbol": "TFFIGHT",
        "deployer": "0x9bacee820a3d467728d043a931ab5cfc9584805e",
        "block": 138339458,
        "ts": "2026-12-15T02:36:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x387da0d17155fb3bc6fae7f51d87417c492dea22",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xd0f3f7d66f24096eeae8fdf075b4ce49d96d1619",
        "block": 138339381,
        "ts": "2026-12-15T02:36:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3e7b9dd95645bbd0e36e4819c42b4929ac113731",
        "name": "GLZCORP FUND",
        "symbol": "GCORP",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 138339305,
        "ts": "2026-12-15T02:36:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7f153f3d2f544e56cb242d269866cc159e8b113e",
        "name": "Qash",
        "symbol": "QASH",
        "deployer": "0xfd02851b4d9efafcf9b2f894b347cbf3546946b0",
        "block": 138338936,
        "ts": "2026-12-15T02:35:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1cabfee937ce87d2bfe0b4edf92be314fea59cf1",
        "name": "Pons Coin",
        "symbol": "PONS",
        "deployer": "0xcf4c598ffe2a2ad2451341158ce31bbdbd35105d",
        "block": 138338898,
        "ts": "2026-12-15T02:35:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4d3ebdc427eb986020bf3a6476178aecd836abca",
        "name": "layered",
        "symbol": "4663",
        "deployer": "0xd87e5eb29ad4d64fc89d71cad666747b15a55654",
        "block": 138338475,
        "ts": "2026-12-15T02:34:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa26f3db2f3d70116c3dc810a7b6bff0371d8357d",
        "name": "Shrinc Markets",
        "symbol": "SHRINC",
        "deployer": "0xeb702b565de728841cb0a8e10bff8da754134410",
        "block": 138338208,
        "ts": "2026-12-15T02:34:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8edcc7cae03b48b8d9f09300f26517254f0c287c",
        "name": "OP_CAT",
        "symbol": "OPCAT",
        "deployer": "0x8df30f2d7b69c0bde27e77a99a90450074649b45",
        "block": 138338121,
        "ts": "2026-12-15T02:34:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9e5c8e554d8930e46809016a2d3b4a81a4a792b6",
        "name": "Warren Currency",
        "symbol": "WARREN",
        "deployer": "0xd0f3f7d66f24096eeae8fdf075b4ce49d96d1619",
        "block": 138338018,
        "ts": "2026-12-15T02:33:48.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x3942f59f0d02cdb770b381f85d543d69abe7eda0",
        "name": "Wild Mutant Dogs",
        "symbol": "WMD",
        "deployer": "0x9bc462bce2acd6fbe2ef5470d55b439453451083",
        "block": 138337918,
        "ts": "2026-12-15T02:33:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbb3a3750b272799913dd07505864d14ea7b80581",
        "name": "CCFF00 Circle- StreetHood Official Membership",
        "symbol": "Circle",
        "deployer": "0xf644a50c36e6c99250e30f24e81d4df7cba0be3f",
        "block": 138337887,
        "ts": "2026-12-15T02:33:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4045ce0cfe76d3045a8c20b860769b715eeb8f14",
        "name": "OmniVein Owls",
        "symbol": "OWL",
        "deployer": "0x6d7e21ecafa5c12994d71fa9e4b79962cb7acaf5",
        "block": 138337829,
        "ts": "2026-12-15T02:33:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0ec1d83017c862ff4457882b50d53224c1ee0087",
        "name": "Toy4Kids",
        "symbol": "TOYS4KIDS",
        "deployer": "0x34800796b9af08ff48370c1023601d0597f3b431",
        "block": 138337743,
        "ts": "2026-12-15T02:33:18.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
