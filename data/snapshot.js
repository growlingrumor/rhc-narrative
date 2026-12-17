/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-17T01:06:07.000Z",
    "opened_at": "2026-12-17T00:06:07.000Z",
    "window_hours": 1,
    "head_block": 139933772,
    "start_block": 139899486,
    "blocks_scanned": 34286,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 278,
    "unnamed_contracts": 14,
    "via_factory": 282,
    "no_receipt": 0,
    "candidates": 292,
    "mint_events": 7595,
    "deployers": 192,
    "roots": 351,
    "cleared_multiple": 220,
    "failed_gates": 218,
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
      "whale-whalecoin"
    ],
    "top": null,
    "rows": [
      {
        "root": "whalecoin",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 54,
        "state": "MERGED",
        "reason": "whale + whalecoin co-occur 100%, merged to whale-whalecoin"
      },
      {
        "root": "whale",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0009,
        "multiple": 24,
        "state": "MERGED",
        "reason": "whale + whalecoin co-occur 100%, merged to whale-whalecoin"
      },
      {
        "root": "uniswap",
        "launches": 22,
        "deployers": 20,
        "baseline_share": 0.0509,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "uniswap: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 20,
        "deployers": 18,
        "baseline_share": 0.0424,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "uni: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 20,
        "deployers": 11,
        "baseline_share": 0.0513,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "robinhood: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 14,
        "deployers": 12,
        "baseline_share": 0.0203,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "usdg: 2.5x over baseline < 6.0x required"
      },
      {
        "root": "put",
        "launches": 8,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 71.9,
        "state": "THIN",
        "reason": "put: 1 deployers < 6 required"
      },
      {
        "root": "nvda",
        "launches": 7,
        "deployers": 4,
        "baseline_share": 0.0024,
        "multiple": 10.5,
        "state": "THIN",
        "reason": "nvda: 4 deployers < 6 required"
      },
      {
        "root": "borrowable",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 8,
        "state": "THIN",
        "reason": "borrowable: 1 deployers < 6 required"
      },
      {
        "root": "lend",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 8,
        "state": "THIN",
        "reason": "lend: 1 deployers < 6 required"
      },
      {
        "root": "flock",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0032,
        "multiple": 6.7,
        "state": "THIN",
        "reason": "flock: 1 deployers < 6 required"
      },
      {
        "root": "positions",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0167,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "positions: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "popt",
        "launches": 5,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 45,
        "state": "THIN",
        "reason": "popt: 2 deployers < 6 required"
      },
      {
        "root": "lp",
        "launches": 5,
        "deployers": 2,
        "baseline_share": 0.0009,
        "multiple": 20,
        "state": "THIN",
        "reason": "lp: 2 deployers < 6 required"
      },
      {
        "root": "tsla",
        "launches": 5,
        "deployers": 2,
        "baseline_share": 0.0009,
        "multiple": 20,
        "state": "THIN",
        "reason": "tsla: 2 deployers < 6 required"
      },
      {
        "root": "brownfi",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0025,
        "multiple": 7.2,
        "state": "THIN",
        "reason": "brownfi: 5 deployers < 6 required"
      },
      {
        "root": "bf",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0027,
        "multiple": 6.7,
        "state": "THIN",
        "reason": "bf: 5 deployers < 6 required"
      },
      {
        "root": "ai",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0081,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "ai: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "bank",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 36,
        "state": "THIN",
        "reason": "bank: 4 launches < 5 required"
      },
      {
        "root": "bankcoin",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 36,
        "state": "THIN",
        "reason": "bankcoin: 4 launches < 5 required"
      },
      {
        "root": "jarhead",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 36,
        "state": "THIN",
        "reason": "jarhead: 4 launches < 5 required"
      },
      {
        "root": "let",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 36,
        "state": "THIN",
        "reason": "let: 4 launches < 5 required"
      },
      {
        "root": "nothingburger",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 36,
        "state": "THIN",
        "reason": "nothingburger: 4 launches < 5 required"
      },
      {
        "root": "pnvda",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 36,
        "state": "THIN",
        "reason": "pnvda: 4 launches < 5 required"
      },
      {
        "root": "ptsla",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 36,
        "state": "THIN",
        "reason": "ptsla: 4 launches < 5 required"
      },
      {
        "root": "short",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.001,
        "multiple": 14.4,
        "state": "THIN",
        "reason": "short: 4 launches < 5 required"
      },
      {
        "root": "rip",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0016,
        "multiple": 9,
        "state": "THIN",
        "reason": "rip: 4 launches < 5 required"
      },
      {
        "root": "layerbank",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0053,
        "multiple": 2.7,
        "state": "BELOW",
        "reason": "layerbank: 2.7x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0056,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "aero: 2.6x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0201,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "nft: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "agenc",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27,
        "state": "THIN",
        "reason": "agenc: 3 launches < 5 required"
      },
      {
        "root": "lil",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27,
        "state": "THIN",
        "reason": "lil: 3 launches < 5 required"
      },
      {
        "root": "game",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "game: 3 launches < 5 required"
      },
      {
        "root": "bond",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 13.5,
        "state": "THIN",
        "reason": "bond: 3 launches < 5 required"
      },
      {
        "root": "universal",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0011,
        "multiple": 9.8,
        "state": "THIN",
        "reason": "universal: 3 launches < 5 required"
      },
      {
        "root": "si",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0019,
        "multiple": 5.7,
        "state": "BELOW",
        "reason": "si: 5.7x over baseline < 6.0x required"
      },
      {
        "root": "justice",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0022,
        "multiple": 4.9,
        "state": "BELOW",
        "reason": "justice: 4.9x over baseline < 6.0x required"
      },
      {
        "root": "super",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0032,
        "multiple": 3.4,
        "state": "BELOW",
        "reason": "super: 3.4x over baseline < 6.0x required"
      },
      {
        "root": "fun",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0044,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "fun: 2.5x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0058,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "dog: 1.9x over baseline < 6.0x required"
      }
    ],
    "recent": [
      {
        "address": "0x5faa10516fa12af30387ebddae1dbecdf281843b",
        "name": "whalecoin",
        "symbol": "whale",
        "deployer": "0xf4e24086c517227b9be13e91477d8310f24548fe",
        "block": 139933668,
        "ts": "2026-12-17T01:05:56.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xeb38e71beed914bb054a269571f66f833ab50087",
        "name": "Universal Basic Hallucination",
        "symbol": "UBH",
        "deployer": "0xb326902c4327d61e6c89e4944c3ef3d8a3194c0b",
        "block": 139933189,
        "ts": "2026-12-17T01:05:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x64c77912af5e2dd1d501ab8bad5a2276fbe77777",
        "name": "Universal Basic Hallucination",
        "symbol": "UBH",
        "deployer": "0xbbe076844ad4d976806a346e82bdb380b53d5f24",
        "block": 139933048,
        "ts": "2026-12-17T01:04:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1c7dddc2fa9bec0549fcdeabcfebd37452d2cdcb",
        "name": "Overcall Channel",
        "symbol": "OCCH",
        "deployer": "0x940d5090a30472fba2e4da55d7227b32ea8e0a4d",
        "block": 139932709,
        "ts": "2026-12-17T01:04:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6d48d8f19b26582b664d91a5d6aa93861243f39a",
        "name": "AgenTWO",
        "symbol": "TWO",
        "deployer": "0xf111d459b99af934d4835a281ef6c3e818d3197c",
        "block": 139932492,
        "ts": "2026-12-17T01:03:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcd7a1c9662794bfd6cdd182eac750313f30dd08f",
        "name": "whalecoin",
        "symbol": "whale",
        "deployer": "0xe3a7a3333f0589ca664ec203e1243762b7471eb5",
        "block": 139932371,
        "ts": "2026-12-17T01:03:39.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc195dd5e5583647fbfd196940f01d06a8a2e7c27",
        "name": "BitZuki",
        "symbol": "bb",
        "deployer": "0x0ec4e45f9ce3020024c0418a74cd31fbc487038f",
        "block": 139932240,
        "ts": "2026-12-17T01:03:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xccee82fe024c36fa15e1005ede3e9e4787e23d09",
        "name": "Hims & Hers Health • Robinhood Token",
        "symbol": "HIMS",
        "deployer": "0x676d0de611b0ac8b95c4f4875eccbd0c0b54c230",
        "block": 139931654,
        "ts": "2026-12-17T01:02:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x79bbf4508b1391af3a0f4b30bb5fc4aa9ab0e07c",
        "name": "HeyAnon",
        "symbol": "Anon",
        "deployer": "0xf5f3ef3787a1c068c8cafef35f07fa784977bea1",
        "block": 139931647,
        "ts": "2026-12-17T01:02:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8d3127aabf76f95fe2970a0480b8662b4ad4c286",
        "name": "SY Global Dollar",
        "symbol": "SY-USDG",
        "deployer": "0xc9140968cdf4435cb92d8f20f2cca7ddf751ee98",
        "block": 139931606,
        "ts": "2026-12-17T01:02:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5685f0b21126d87f60810780ce23c43ea45cb61e",
        "name": "LayerBank Robinhood Variable Debt USDG",
        "symbol": "variableDebtRobUSDG",
        "deployer": "0x4219cda0b930e73f8e4f507365d9072dcbf4b685",
        "block": 139931507,
        "ts": "2026-12-17T01:02:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5c840a69451c41e5afc634b2e1233c3528f82a5e",
        "name": "OpenDive",
        "symbol": "OpenDive",
        "deployer": "0x1a77383c208f021c82cb9f36daa3eb7ba15a5ffd",
        "block": 139931431,
        "ts": "2026-12-17T01:02:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x61d262c08387113958d0e7cf1bd03a2febc605b7",
        "name": "yoiko",
        "symbol": "YOIKO",
        "deployer": "0x31b40bc3188e40fe5d96dab564f199e0f9e92e43",
        "block": 139931156,
        "ts": "2026-12-17T01:01:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1792f5986fc03369c54b3ec546ffdeff44e7d13e",
        "name": "BULLIES",
        "symbol": "BULLY",
        "deployer": "0xa00eb408b8f7b0c39c9de9edff94ed403e1dd71e",
        "block": 139931059,
        "ts": "2026-12-17T01:01:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xed1df6ea46608d785eb1902045f19db94dd2cc66",
        "name": "DIME",
        "symbol": "DIME",
        "deployer": "0x4fc595b1a377467f1244ff7d2ce26aa6bf5a2697",
        "block": 139931013,
        "ts": "2026-12-17T01:01:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9b631622aa757d498f9f18aa7b47343cd45b5de3",
        "name": "Brok",
        "symbol": "BROK",
        "deployer": "0x85fc5be7a184ad8c7443a6394b7dfa6e719d5c99",
        "block": 139930586,
        "ts": "2026-12-17T01:00:38.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x3df69142af66313b54d19b8cf3d87cb308721ff3",
        "name": "Master's Maid Punk",
        "symbol": "MTMP",
        "deployer": "0xa0bdcd033da34f547674a641dc52b2bf484e480f",
        "block": 139930573,
        "ts": "2026-12-17T01:00:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x02bec3ebb93ed971309f3382079840191f68743a",
        "name": "Quantum",
        "symbol": "QUANTUM",
        "deployer": "0x00b66f82d0129d10cace0ddd7e397b1304dc22da",
        "block": 139930482,
        "ts": "2026-12-17T01:00:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9a9f4373cf1fcaae297209ef3b062d00f152c8f3",
        "name": "Tokyra",
        "symbol": "TOKYRA",
        "deployer": "0x58a18ed2545713dcfc4e9c859233a38f255d733d",
        "block": 139930196,
        "ts": "2026-12-17T00:59:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4e4508440f291277c61e68b629373f59a0db68d4",
        "name": "SETZ",
        "symbol": "SETZ",
        "deployer": "0x31b40bc3188e40fe5d96dab564f199e0f9e92e43",
        "block": 139929916,
        "ts": "2026-12-17T00:59:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x351032d2246389b31298a1c69cd830f5fb4f8249",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x356a7c5d939f19c397551c3455f90870ea2ced55",
        "block": 139929824,
        "ts": "2026-12-17T00:59:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2423a2c13803a3cc36e87bb6f20a55545e2a01d9",
        "name": "TEARDROPS",
        "symbol": "TEARDROPS",
        "deployer": "0xfed286396abc9e4116bb09948e9d861623ab1681",
        "block": 139929502,
        "ts": "2026-12-17T00:58:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8a2e40e100760ea5c90dbc2845a6a302fd33b0a9",
        "name": "gAIX Short Engine",
        "symbol": "gsAIX-E",
        "deployer": "0x8f48fff41a76c02210e3a695d31f2b1a9b8139a4",
        "block": 139929464,
        "ts": "2026-12-17T00:58:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0642ac2de7a4c8715446682d04c6ea00a2197777",
        "name": "UpSideDownCat",
        "symbol": "USDC",
        "deployer": "0xe8f90338b802101190eed82e172b10364994e4a8",
        "block": 139929386,
        "ts": "2026-12-17T00:58:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbbaf3ffecd15509dc366f3143e57fc4b191ded29",
        "name": "Memetoken",
        "symbol": "MEME",
        "deployer": "0xe6845c59a4a09488e3581b18b20f41fcac0acb8f",
        "block": 139929296,
        "ts": "2026-12-17T00:58:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x29a08cf7e5b425b397812d6d05d0195846e852e2",
        "name": "Brok",
        "symbol": "BROK",
        "deployer": "0x1bc26e1edf4e801bd1caa66313675e4204193991",
        "block": 139929286,
        "ts": "2026-12-17T00:58:14.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x2f43bac172d99098a8a34135fc3d301f344a1e18",
        "name": "Memetoken",
        "symbol": "MEMETOKEN",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 139929217,
        "ts": "2026-12-17T00:58:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8ab746b1d1b73dff7cfe5ce5930ac1dec1fa5161",
        "name": "Mini Gifts",
        "symbol": "GIF",
        "deployer": "0x381e0aa5965dd44ca0920577506bd1cc5677badb",
        "block": 139929076,
        "ts": "2026-12-17T00:57:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x90f9c3cfdc5155b27dec12a9e77a9173dfa91e18",
        "name": "SAFEMOON",
        "symbol": "SFM",
        "deployer": "0xc3cace611140a47d1ed57a4a4b5fe759cc1c378d",
        "block": 139928742,
        "ts": "2026-12-17T00:57:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8704251e51987903dfcfe3bdc2ffa95a289f3d3f",
        "name": "Justice for punch",
        "symbol": "パンチ",
        "deployer": "0x356a7c5d939f19c397551c3455f90870ea2ced55",
        "block": 139928445,
        "ts": "2026-12-17T00:56:49.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xd9dd01f8f3f65f1ab6be04f3e4c98d5e0f180087",
        "name": "ElonCoin",
        "symbol": "ElonCoin",
        "deployer": "0x975472687dafa559792952705f02e1d2e22756c2",
        "block": 139928331,
        "ts": "2026-12-17T00:56:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x27a9060e67f872c571a7d9ec620205ff0abf01d5",
        "name": "JIN",
        "symbol": "0X11CA591F2FBFA5",
        "deployer": "0x11ca591f2fbfa5de9f30f917230c450c82215952",
        "block": 139928329,
        "ts": "2026-12-17T00:56:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf5fa3597a782e50e7dda821e8b3759188b8830cd",
        "name": "GLAZMEDADDY",
        "symbol": "GLAZDY",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 139928200,
        "ts": "2026-12-17T00:56:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0eff55d26e9b342b3bd718826863caea6b722e11",
        "name": "POPT-V2 USDG LP on USDG/NVDA 5bps",
        "symbol": "poUSDG",
        "deployer": "0xe5f8a81f072150701c25fba31c910884fa33098c",
        "block": 139927873,
        "ts": "2026-12-17T00:55:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3766ca46482426b837131a85d464e50c88a3f128",
        "name": "DOGE",
        "symbol": "DOGE",
        "deployer": "0x59f31b7fad5018b587a6f64c2b2363e4068d626b",
        "block": 139927698,
        "ts": "2026-12-17T00:55:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x846bc44f1a4867aa55c50526db4f7e86fca19add",
        "name": "POPT-V2 NVDA LP on USDG/NVDA 5bps",
        "symbol": "poNVDA",
        "deployer": "0xe5f8a81f072150701c25fba31c910884fa33098c",
        "block": 139927347,
        "ts": "2026-12-17T00:54:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x241f864c87236c2abaf87e9567f1f020362390b7",
        "name": "gAIX Short",
        "symbol": "gsAIX",
        "deployer": "0x4f5afc62098c36e6d8d018f26f8f6785bba4dbd3",
        "block": 139927078,
        "ts": "2026-12-17T00:54:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc9c3802af99a6e9b9c3e7f5f8c5093e048fac1ca",
        "name": "POPT-V2 USDG LP on SPY/USDG 5bps",
        "symbol": "poUSDG",
        "deployer": "0x9208f6c4ff686e48a79f77f82c4a510950e07279",
        "block": 139927064,
        "ts": "2026-12-17T00:54:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8018ee3ad3c0321be0e69536733cd28e29564dd4",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xc066ac5d385419b1a8c43a0e146fa439837a8b8c",
        "block": 139927002,
        "ts": "2026-12-17T00:54:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0a4be7073bc336e451082502d768e8d644ca780c",
        "name": "Goldstein Global AI Leaders",
        "symbol": "gAIX",
        "deployer": "0x4f5afc62098c36e6d8d018f26f8f6785bba4dbd3",
        "block": 139926947,
        "ts": "2026-12-17T00:54:19.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
