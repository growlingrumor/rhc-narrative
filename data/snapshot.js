/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-29T08:26:50.000Z",
    "opened_at": "2026-12-29T07:26:50.000Z",
    "window_hours": 1,
    "head_block": 148951981,
    "start_block": 148921925,
    "blocks_scanned": 30056,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 265,
    "unnamed_contracts": 0,
    "via_factory": 248,
    "no_receipt": 0,
    "candidates": 265,
    "mint_events": 15673,
    "deployers": 144,
    "roots": 363,
    "cleared_multiple": 266,
    "failed_gates": 264,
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
      "quant-quantperp"
    ],
    "top": null,
    "rows": [
      {
        "root": "quant",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 66,
        "state": "MERGED",
        "reason": "quant + quantperp co-occur 100%, merged to quant-quantperp"
      },
      {
        "root": "quantperp",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 66,
        "state": "MERGED",
        "reason": "quant + quantperp co-occur 100%, merged to quant-quantperp"
      },
      {
        "root": "game",
        "launches": 14,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 105.7,
        "state": "THIN",
        "reason": "game: 1 deployers < 6 required"
      },
      {
        "root": "bond",
        "launches": 14,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 66,
        "state": "THIN",
        "reason": "bond: 1 deployers < 6 required"
      },
      {
        "root": "uniswap",
        "launches": 12,
        "deployers": 7,
        "baseline_share": 0.0509,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "uniswap: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 10,
        "deployers": 5,
        "baseline_share": 0.0424,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "uni: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "counterparty",
        "launches": 9,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 6.2,
        "state": "THIN",
        "reason": "counterparty: 1 deployers < 6 required"
      },
      {
        "root": "predictor",
        "launches": 9,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 6.2,
        "state": "THIN",
        "reason": "predictor: 1 deployers < 6 required"
      },
      {
        "root": "rh",
        "launches": 8,
        "deployers": 5,
        "baseline_share": 0.0036,
        "multiple": 8.4,
        "state": "THIN",
        "reason": "rh: 5 deployers < 6 required"
      },
      {
        "root": "prd",
        "launches": 8,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 6.3,
        "state": "THIN",
        "reason": "prd: 1 deployers < 6 required"
      },
      {
        "root": "ctr",
        "launches": 8,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 6.2,
        "state": "THIN",
        "reason": "ctr: 1 deployers < 6 required"
      },
      {
        "root": "usdg",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0203,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "usdg: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "drop",
        "launches": 6,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 56.6,
        "state": "THIN",
        "reason": "drop: 3 deployers < 6 required"
      },
      {
        "root": "bf",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0027,
        "multiple": 8.4,
        "state": "THIN",
        "reason": "bf: 5 deployers < 6 required"
      },
      {
        "root": "fund",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0029,
        "multiple": 7.8,
        "state": "THIN",
        "reason": "fund: 2 deployers < 6 required"
      },
      {
        "root": "fidel",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 47.2,
        "state": "THIN",
        "reason": "fidel: 5 deployers < 6 required"
      },
      {
        "root": "nftdrop",
        "launches": 5,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 47.2,
        "state": "THIN",
        "reason": "nftdrop: 3 deployers < 6 required"
      },
      {
        "root": "spoderman",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 47.2,
        "state": "THIN",
        "reason": "spoderman: 5 deployers < 6 required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "nft: 0.9x over baseline < 6.0x required"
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
        "root": "just",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0013,
        "multiple": 11.6,
        "state": "THIN",
        "reason": "just: 4 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 6,
        "state": "THIN",
        "reason": "brownfi: 4 launches < 5 required"
      },
      {
        "root": "ai",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0081,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "ai: 1.9x over baseline < 6.0x required"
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
        "multiple": 28.3,
        "state": "THIN",
        "reason": "banana: 3 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 28.3,
        "state": "THIN",
        "reason": "ghood: 3 launches < 5 required"
      },
      {
        "root": "heyrobin",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 28.3,
        "state": "THIN",
        "reason": "heyrobin: 3 launches < 5 required"
      },
      {
        "root": "officialnft",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 28.3,
        "state": "THIN",
        "reason": "officialnft: 3 launches < 5 required"
      },
      {
        "root": "starshit",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 28.3,
        "state": "THIN",
        "reason": "starshit: 3 launches < 5 required"
      },
      {
        "root": "stint",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 28.3,
        "state": "THIN",
        "reason": "stint: 3 launches < 5 required"
      },
      {
        "root": "until",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 28.3,
        "state": "THIN",
        "reason": "until: 3 launches < 5 required"
      },
      {
        "root": "quantum",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0014,
        "multiple": 8.1,
        "state": "THIN",
        "reason": "quantum: 3 launches < 5 required"
      },
      {
        "root": "oil",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.003,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "oil: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0058,
        "multiple": 2,
        "state": "BELOW",
        "reason": "dog: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "abc",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "abc: 2 launches < 5 required"
      },
      {
        "root": "aetheryn",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "aetheryn: 2 launches < 5 required"
      },
      {
        "root": "basalt",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "basalt: 2 launches < 5 required"
      },
      {
        "root": "bbd",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "bbd: 2 launches < 5 required"
      },
      {
        "root": "bde",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "bde: 2 launches < 5 required"
      },
      {
        "root": "bsox",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "bsox: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x8916af6a47b209c5db0aea7c2392d3a94ed8bfd6",
        "name": "Waifus",
        "symbol": "WAIFUS",
        "deployer": "0xfd6bdfd31dd37b2c34575edd3fef83fececf3591",
        "block": 148951525,
        "ts": "2026-12-29T08:25:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1ba45658c493311ccdd8ac7c1235d86cb1e8ffff",
        "name": "Boost QA",
        "symbol": "BQA",
        "deployer": "0x4a4cb25719297360729ce908dae4ea7f1697023f",
        "block": 148951489,
        "ts": "2026-12-29T08:25:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb353ad216f91975c004fc120ef14ce25542be980",
        "name": "nftdrop9i",
        "symbol": "rh4663",
        "deployer": "0x1972df91c904bb72cdb10beebb2e7a5eb4d15987",
        "block": 148950974,
        "ts": "2026-12-29T08:24:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6ce4edbe021c41ad9f03741765c9a767b2f97777",
        "name": "Global Liquidity Teasry",
        "symbol": "GLT",
        "deployer": "0xb2aad75e999cc156b417d6370db2a72cf377af6c",
        "block": 148950761,
        "ts": "2026-12-29T08:24:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfd78d77d89bdd9063dc474d0d9655a92f4051ef6",
        "name": "WALL STREET",
        "symbol": "WS",
        "deployer": "0x160c2deba0e58cfbf42d1d56cfa61f263c6de28a",
        "block": 148950750,
        "ts": "2026-12-29T08:24:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x770b05674c6eab973d866ace1799cf543a524a07",
        "name": "ETH-USDT",
        "symbol": "ETH-USDT",
        "deployer": "0x3e83ba0672cd0b4213625c5bc4ffbb4071dea819",
        "block": 148950595,
        "ts": "2026-12-29T08:23:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x31a6b6780567783a442d2e4054a1ce89ebf77777",
        "name": "Catho Inu",
        "symbol": "CATHO",
        "deployer": "0x08cdbdf213de0383bd9a4b06389b7d56610a78de",
        "block": 148950376,
        "ts": "2026-12-29T08:23:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb1508164db84ba121c65b9f42588860e6fa07777",
        "name": "MIT NO CLAUDE",
        "symbol": "MITNC",
        "deployer": "0xa8315de60b9b42c00abe95041e8534e36d79eac4",
        "block": 148948929,
        "ts": "2026-12-29T08:20:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5355cb2a2621b3991746d5f3f5ce3dc1a839d1b2",
        "name": "Predictor-2a2bbd83",
        "symbol": "PRD-2a2bbd83",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 148948744,
        "ts": "2026-12-29T08:19:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd45958a0b44d6e06bca9db5d033ec7e8738d8a26",
        "name": "Counterparty-2a2bbd83",
        "symbol": "CTR-2a2bbd83",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 148948744,
        "ts": "2026-12-29T08:19:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc5f36aa6fc1dff0fb6fdd417a9874242fded7777",
        "name": "Just Wuf",
        "symbol": "WUF",
        "deployer": "0xf9228efed825b2a802a98e6e2c41d3b159c16cba",
        "block": 148948127,
        "ts": "2026-12-29T08:18:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4c2a30f8b2b5eb6212c9414e9ad14ec83be501b6",
        "name": "QUANTPERP",
        "symbol": "QUANT",
        "deployer": "0xf8c44bd6547f5d7589c611a6894580543025d95e",
        "block": 148947919,
        "ts": "2026-12-29T08:18:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x728115e187fdd97e60994b93f8f2a28b0bc77777",
        "name": "PEPE2.0",
        "symbol": "PEPE2.0",
        "deployer": "0x0467cca19bfa7950bd55d3fb8897f7bfaf8f70ec",
        "block": 148947749,
        "ts": "2026-12-29T08:17:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x94f6135aa08772c63822e638dfec4b7c13f9443e",
        "name": "Aetheryn Egg V3",
        "symbol": "AEGG3",
        "deployer": "0x044c857138973e599d062113f6ac2fddd83b0075",
        "block": 148947533,
        "ts": "2026-12-29T08:17:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x669e6699cf726b28d6034d6e315c7187ae917777",
        "name": "Just A Yellow BANANA",
        "symbol": "BANANA",
        "deployer": "0x78e2e22e08845b6339beaebb00ccb9c9b2405f8c",
        "block": 148947469,
        "ts": "2026-12-29T08:17:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1ca0884b55e0ac91ec356e0f1db06a95327d7777",
        "name": "just a yellow BANANA",
        "symbol": "BANANA",
        "deployer": "0xd5439b776bcb5746001d44eac9cba8b988f2ad6b",
        "block": 148947405,
        "ts": "2026-12-29T08:17:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdc5e04d1d1e321cef8d331093a33227f6f35e317",
        "name": "nftdrop8hq",
        "symbol": "rh4663",
        "deployer": "0xedaa0eb4086a0a4684f8ee7b6f241f20ca209a74",
        "block": 148947084,
        "ts": "2026-12-29T08:16:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6222ecffb7f49cc3ae6c5deb7efcdc6d82451e18",
        "name": "DeClaude",
        "symbol": "DECLAUDE",
        "deployer": "0x813106f5eaff70ecd343cbe2e851f7f03c6f647f",
        "block": 148946905,
        "ts": "2026-12-29T08:16:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7f6a689a1475c00e8d4f22de19296303a3dd0202",
        "name": "$Bond Game Token",
        "symbol": "QUARTZ",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 148946500,
        "ts": "2026-12-29T08:15:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6a0bf7ee18af2d44e5bb9cdb66a9280706717c4f",
        "name": "jam set 3",
        "symbol": "jam set 3",
        "deployer": "0x8a4553c076c44ff9b93020e53ad789f3bcb0d845",
        "block": 148946495,
        "ts": "2026-12-29T08:15:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x66df2e3ce4575481b53cf9558e029cd6ab5a20e8",
        "name": "$Bond Game Token",
        "symbol": "APPLE",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 148946472,
        "ts": "2026-12-29T08:15:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2008dad8ffb4b647c0453cdff390a5a0448c9a17",
        "name": "$Bond Game Token",
        "symbol": "OIL",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 148946459,
        "ts": "2026-12-29T08:15:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe7e16e8f3b9979d7e31657e32a17cfeb665290e6",
        "name": "$Bond Game Token",
        "symbol": "CACAO",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 148946448,
        "ts": "2026-12-29T08:15:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1c0ef3b58e09edaed37bc634e86bb481c429d554",
        "name": "$Bond Game Token",
        "symbol": "COFFEE",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 148946433,
        "ts": "2026-12-29T08:15:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x578c69a80c90606535ded6ddb279781a945247d5",
        "name": "$Bond Game Token",
        "symbol": "GLASS",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 148946418,
        "ts": "2026-12-29T08:15:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfc9ec354aad8de0159ccf2457736b61f81cc0d58",
        "name": "$Bond Game Token",
        "symbol": "WINE",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 148946392,
        "ts": "2026-12-29T08:15:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc1e34666c197d7791b5089f5d79b78c4acd0a7d8",
        "name": "$Bond Game Token",
        "symbol": "FIG",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 148946380,
        "ts": "2026-12-29T08:15:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf25f96e1ab48017d8ea0eb8ec5f44918b7e9b5e2",
        "name": "$Bond Game Token",
        "symbol": "MARBLE",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 148946370,
        "ts": "2026-12-29T08:15:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x840bff98fb04bde3fdd97e596baece498882dc7f",
        "name": "$Bond Game Token",
        "symbol": "OLIVE",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 148946357,
        "ts": "2026-12-29T08:15:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8ca6d144e4f0cd37db38562561c70794fd4a7044",
        "name": "$Bond Game Token",
        "symbol": "STONE",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 148946344,
        "ts": "2026-12-29T08:15:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xba5a45631dad80a747094bed0125d25a6554cc13",
        "name": "$Bond Game Token",
        "symbol": "AIR",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 148946301,
        "ts": "2026-12-29T08:15:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x58aef047ddc6fbc256c1529e15fdc3f9a92a36b2",
        "name": "$Bond Game Token",
        "symbol": "WOOD",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 148946289,
        "ts": "2026-12-29T08:15:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6078d15ba22a58840fb35b4626740a3fb290de9d",
        "name": "$Bond Game Token",
        "symbol": "SPICE",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 148946276,
        "ts": "2026-12-29T08:15:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4a83ac37ace3bbbac8a1d433cdefaa6224937777",
        "name": "AquaCoin",
        "symbol": "AQUA",
        "deployer": "0x6bdc2c784bdb8ae63851d00b6a03febadb5c778b",
        "block": 148945967,
        "ts": "2026-12-29T08:14:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x548129a58bc230549df7f9e33f27e77f6779ff0f",
        "name": "Sablier Lockup NFT",
        "symbol": "SAB-LOCKUP",
        "deployer": "0xf46ef20c8c787f6b7f48dd8d1e2cd9f8bf32a820",
        "block": 148945592,
        "ts": "2026-12-29T08:13:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x39ba87ef3a129ef38b84d779eb1ee47c1310678b",
        "name": "BrownFi V3",
        "symbol": "BF-V3",
        "deployer": "0x60b22c9f78160fd857809dcbb0d6ed383612536d",
        "block": 148945446,
        "ts": "2026-12-29T08:13:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf70910c2dd87c8e96ea5e671e32d44411c747777",
        "name": "MemePacks",
        "symbol": "MEMEPACKS",
        "deployer": "0xb2aad75e999cc156b417d6370db2a72cf377af6c",
        "block": 148944675,
        "ts": "2026-12-29T08:11:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd8a6d6b46e00fa54e61d52908e28fa954d18107a",
        "name": "Hootly",
        "symbol": "Hty",
        "deployer": "0x2929eeeb83afae15291214ee0ba43c58290a37ea",
        "block": 148944651,
        "ts": "2026-12-29T08:11:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8cc9e4fec9f83151ebbef05c1b4632be5d641e18",
        "name": "EXCOIN",
        "symbol": "EXCOIN",
        "deployer": "0xab83458a0bfa9f19d68d68c54c943b0b1287c182",
        "block": 148944598,
        "ts": "2026-12-29T08:11:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5673be032f0145e24ff74432aa69e850cd140105",
        "name": "TEST Launch NXX1",
        "symbol": "TESTNXX1",
        "deployer": "0x690bfe2daf7436620e79a130a2dbd772b94d1f1f",
        "block": 148944331,
        "ts": "2026-12-29T08:11:17.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
