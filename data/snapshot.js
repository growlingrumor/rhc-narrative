/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-05T17:42:10.000Z",
    "opened_at": "2026-12-05T16:42:10.000Z",
    "window_hours": 1,
    "head_block": 130833981,
    "start_block": 130798687,
    "blocks_scanned": 35294,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 347,
    "unnamed_contracts": 4,
    "via_factory": 322,
    "no_receipt": 0,
    "candidates": 351,
    "mint_events": 19391,
    "deployers": 188,
    "roots": 582,
    "cleared_multiple": 442,
    "failed_gates": 439,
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
      "blep",
      "bro",
      "quantum"
    ],
    "top": {
      "root": "bro",
      "launches": 15,
      "deployers": 15,
      "baseline_share": 0.0004,
      "multiple": 108.1,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "bro",
        "launches": 15,
        "deployers": 15,
        "baseline_share": 0.0004,
        "multiple": 108.1,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "quantum",
        "launches": 11,
        "deployers": 11,
        "baseline_share": 0.0014,
        "multiple": 22.6,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "blep",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 57.6,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "usdg",
        "launches": 16,
        "deployers": 10,
        "baseline_share": 0.0203,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "usdg: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 14,
        "deployers": 13,
        "baseline_share": 0.0509,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "uniswap: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 10,
        "deployers": 2,
        "baseline_share": 0.0072,
        "multiple": 4,
        "state": "BELOW",
        "reason": "cow: 4.0x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0424,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "uni: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0201,
        "multiple": 1,
        "state": "BELOW",
        "reason": "nft: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 7,
        "deployers": 4,
        "baseline_share": 0.0513,
        "multiple": 0.4,
        "state": "BELOW",
        "reason": "robinhood: 0.4x over baseline < 6.0x required"
      },
      {
        "root": "prd",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 3.6,
        "state": "BELOW",
        "reason": "prd: 3.6x over baseline < 6.0x required"
      },
      {
        "root": "ctr",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 3.5,
        "state": "BELOW",
        "reason": "ctr: 3.5x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 6,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "aero: 3.1x over baseline < 6.0x required"
      },
      {
        "root": "counterparty",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "counterparty: 3.1x over baseline < 6.0x required"
      },
      {
        "root": "predictor",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "predictor: 3.1x over baseline < 6.0x required"
      },
      {
        "root": "reward",
        "launches": 5,
        "deployers": 2,
        "baseline_share": 0.0037,
        "multiple": 3.9,
        "state": "BELOW",
        "reason": "reward: 3.9x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 5,
        "deployers": 3,
        "baseline_share": 0.013,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "cat: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "positions: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "qi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 28.8,
        "state": "THIN",
        "reason": "qi: 4 launches < 5 required"
      },
      {
        "root": "chaingreets",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0009,
        "multiple": 12.8,
        "state": "THIN",
        "reason": "chaingreets: 4 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 4.6,
        "state": "BELOW",
        "reason": "brownfi: 4.6x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0027,
        "multiple": 4.3,
        "state": "BELOW",
        "reason": "bf: 4.3x over baseline < 6.0x required"
      },
      {
        "root": "chop",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0041,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "chop: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "ramses",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0068,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "ramses: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0069,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "staked: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "chord",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "chord: 3 launches < 5 required"
      },
      {
        "root": "nis",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "nis: 3 launches < 5 required"
      },
      {
        "root": "psyop",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "psyop: 3 launches < 5 required"
      },
      {
        "root": "cgnft",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0006,
        "multiple": 14.4,
        "state": "THIN",
        "reason": "cgnft: 3 launches < 5 required"
      },
      {
        "root": "intel",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0012,
        "multiple": 7.2,
        "state": "THIN",
        "reason": "intel: 3 launches < 5 required"
      },
      {
        "root": "ram",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0016,
        "multiple": 5.4,
        "state": "BELOW",
        "reason": "ram: 5.4x over baseline < 6.0x required"
      },
      {
        "root": "pepe",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0021,
        "multiple": 4.1,
        "state": "BELOW",
        "reason": "pepe: 4.1x over baseline < 6.0x required"
      },
      {
        "root": "alandale",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0032,
        "multiple": 2.7,
        "state": "BELOW",
        "reason": "alandale: 2.7x over baseline < 6.0x required"
      },
      {
        "root": "credit",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0046,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "credit: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "weth: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "hood",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0108,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "hood: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "bff",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 14.4,
        "state": "THIN",
        "reason": "bff: 2 launches < 5 required"
      },
      {
        "root": "cf",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 14.4,
        "state": "THIN",
        "reason": "cf: 2 launches < 5 required"
      },
      {
        "root": "clawlings",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 14.4,
        "state": "THIN",
        "reason": "clawlings: 2 launches < 5 required"
      },
      {
        "root": "dcty",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 14.4,
        "state": "THIN",
        "reason": "dcty: 2 launches < 5 required"
      },
      {
        "root": "dd",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 14.4,
        "state": "THIN",
        "reason": "dd: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x12ac6d988cf648ccf877d7c9961fd10fccbf8f84",
        "name": "Predictor-e97d1847",
        "symbol": "PRD-e97d1847",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 130833933,
        "ts": "2026-12-05T17:42:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x00499dff96f1efb8a31089a5fa754efba3bae41f",
        "name": "Counterparty-e97d1847",
        "symbol": "CTR-e97d1847",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 130833933,
        "ts": "2026-12-05T17:42:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbc712b9726e6346e9c700df14b2a6a558efd222a",
        "name": "Cow Alandale Robinhood USDG-NET",
        "symbol": "cowAlandaleRobinhoodUSDG-NET",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 130833874,
        "ts": "2026-12-05T17:41:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa9d7dad97aabee16252d71c699892be8a9cb8853",
        "name": "Reward Cow Alandale Robinhood USDG-NET",
        "symbol": "rcowAlandaleRobinhoodUSDG-NET",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 130833874,
        "ts": "2026-12-05T17:41:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x36759534741e28eb052238738963d684bfe719e4",
        "name": "Cow Up33 Robinhood WETH-UP",
        "symbol": "cowUp33RobinhoodWETH-UP",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 130833574,
        "ts": "2026-12-05T17:41:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcc3db04bb136a34e8569c1eff2ab19e3fa915d48",
        "name": "Reward Cow Up33 Robinhood WETH-UP",
        "symbol": "rcowUp33RobinhoodWETH-UP",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 130833574,
        "ts": "2026-12-05T17:41:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdf9ee84caf08874f6e6d964d85238634af89be90",
        "name": "psyop",
        "symbol": "psyop",
        "deployer": "0x033ddb38ae621e5be277d52cefd86deb135b4e18",
        "block": 130833487,
        "ts": "2026-12-05T17:41:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9f37a1287ff2fca32b5c154966d7f4486f10add9",
        "name": "YOULIP",
        "symbol": "LIP",
        "deployer": "0xca731eea11fec33b7e0fb70f9220fddb2319198d",
        "block": 130833306,
        "ts": "2026-12-05T17:41:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9e04a1991c0a828ca5aee91b9c9a276868e53d5d",
        "name": "Cow Aero AMD-USDG",
        "symbol": "cowAeroAMD-USDG",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 130833281,
        "ts": "2026-12-05T17:40:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1cca680dc620737ef43b0ddcfc529d0f1e3bec01",
        "name": "Reward Cow Aero AMD-USDG",
        "symbol": "rcowAeroAMD-USDG",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 130833281,
        "ts": "2026-12-05T17:40:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x803b4ff6234224b14b89d97b859863d0c528b5a7",
        "name": "DIVIDEND_TRACKER",
        "symbol": "DIVIDEND_TRACKER",
        "deployer": "0x919968a4238a54b381f022a360260ef5d7e015ac",
        "block": 130833231,
        "ts": "2026-12-05T17:40:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x683d509d2a0a24cc4bb2d939d5b73b862fea5f47",
        "name": "Sonderate",
        "symbol": "SNDRT",
        "deployer": "0xb1a95649c99147a48071098a23c4670b3624696d",
        "block": 130832474,
        "ts": "2026-12-05T17:39:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9667c655ee67aef6266b685fea837f1c97f85a7e",
        "name": "BTR Token",
        "symbol": "BTR",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 130832312,
        "ts": "2026-12-05T17:39:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7eddc2e0b0d76ba34424e8774476e5cd34507777",
        "name": "Lego Death Star",
        "symbol": "LDS",
        "deployer": "0x885473e505f238338009d3393aa94ea91b0fed00",
        "block": 130832241,
        "ts": "2026-12-05T17:39:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe554d24a7b0b339ff0e0dc0a08aba2ee25b3de65",
        "name": "Charms",
        "symbol": "CHARMS",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 130831650,
        "ts": "2026-12-05T17:38:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb401b5c8b3067e2850b55c216262cbcd21e07777",
        "name": "Quanticular",
        "symbol": "Quanticula",
        "deployer": "0xb772260e0a2198211cac1c570f991d0c4f2f5b9d",
        "block": 130831646,
        "ts": "2026-12-05T17:38:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb2e4fa9a9d29a9ba74dc1204ad3157c1cbb0d51f",
        "name": "psyop",
        "symbol": "psyop",
        "deployer": "0x5c72639769d9fdcfc0e435416dcaf5cddd7e28c6",
        "block": 130831583,
        "ts": "2026-12-05T17:38:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6f0ad337c0a64d43f8a36bc2ec9315943b80c3b3",
        "name": "Quanticular",
        "symbol": "Quanticular",
        "deployer": "0xc914c32f5a3b19b67b6545b2144bb9ebfd88ce86",
        "block": 130831501,
        "ts": "2026-12-05T17:37:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdaf08ca084dcba9e801549803de82160adcaa1de",
        "name": "Cow Uniswap Robinhood USDG-NVDA",
        "symbol": "cowUniswapRobinhoodUSDG-NVDA",
        "deployer": "0x4a16b6c9e5067db5daabc2b5d4b4d90eba08e9e8",
        "block": 130831261,
        "ts": "2026-12-05T17:37:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x11907281043b89f3b507159f37d254941b5f6525",
        "name": "Reward Cow Uniswap Robinhood USDG-NVDA",
        "symbol": "rcowUniswapRobinhoodUSDG-NVDA",
        "deployer": "0x4a16b6c9e5067db5daabc2b5d4b4d90eba08e9e8",
        "block": 130831261,
        "ts": "2026-12-05T17:37:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe035e407a2a8836c094088b4ac31d5d041f1c2cc",
        "name": "Brawler Rebels",
        "symbol": "BR",
        "deployer": "0x69374f8233a4069d48f8994d84052ecae6277ef5",
        "block": 130831186,
        "ts": "2026-12-05T17:37:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x59da61c343566e9aa958490556dd22a8a9230087",
        "name": "Gates",
        "symbol": "GATES",
        "deployer": "0x34800796b9af08ff48370c1023601d0597f3b431",
        "block": 130831013,
        "ts": "2026-12-05T17:37:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3118f55ab549ae8be63632d1a1720a89a86f885c",
        "name": "Pump Quantum Pepe",
        "symbol": "PEPE",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 130830348,
        "ts": "2026-12-05T17:36:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1c7dddc2fa9bec0549fcdeabcfebd37452d2cdcb",
        "name": "Overcall Channel",
        "symbol": "OCCH",
        "deployer": "0x8cab940122df3f106b21006d55573db70f8207c7",
        "block": 130830291,
        "ts": "2026-12-05T17:35:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd75e70cc44fa4fb5b6abd72b0fe329165f63e07d",
        "name": "PotLuck Ai",
        "symbol": "POTLUCK",
        "deployer": "0xe0043f6f8cbb7d41e5245e68b366759d23f31c00",
        "block": 130829969,
        "ts": "2026-12-05T17:35:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdc7c79c3d65f71c5a1bb08ddcd480c3878093f80",
        "name": "Waste",
        "symbol": "WASTE",
        "deployer": "0x06bbe2727cb099dc769b0ed48e109fde69de824a",
        "block": 130829604,
        "ts": "2026-12-05T17:34:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x62eaf9eb6c699194ad8092de0aacd9f3835c10f5",
        "name": "Pepe Long Cat",
        "symbol": "PLC",
        "deployer": "0xf25ee9aece5f5870f0dc3cdc42c4af7929f42b1a",
        "block": 130829480,
        "ts": "2026-12-05T17:34:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x43f437e3ed7f3df6f3ba71ee70a452a64d76f3d9",
        "name": "OP_CAT",
        "symbol": "OPCAT",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 130829427,
        "ts": "2026-12-05T17:34:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6f6b11619cb094ca9f4a9cdd5480be4e87e59c7e",
        "name": "Tokyo Futuro Operatives",
        "symbol": "TFOPS",
        "deployer": "0x6405ca93cb8a9233e2e4c552bbfbd57396cf93a0",
        "block": 130829092,
        "ts": "2026-12-05T17:33:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x241f3caad03db31137f641bef005a32176530024",
        "name": "Non-Playable Coin",
        "symbol": "NPC",
        "deployer": "0x30475b9d46d165e85e2013f40d26c76c3f4ef32a",
        "block": 130828749,
        "ts": "2026-12-05T17:33:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1ab3210db198746fb0968b7f4d185f90355d58d5",
        "name": "Blocky Chunks",
        "symbol": "BCS",
        "deployer": "0x7ec3527ffe3dab85303581865be820882ac97d0e",
        "block": 130828608,
        "ts": "2026-12-05T17:33:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfe195d70944ff55a09e300badaec8f8156f2e534",
        "name": "Hood Degens",
        "symbol": "HD",
        "deployer": "0x858499d175f3345f2b178b50098ee9aacebff96b",
        "block": 130828604,
        "ts": "2026-12-05T17:33:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6ccab30fb01f2d4a266230f905de3b2a3201c0b8",
        "name": "POPCAT",
        "symbol": "POPCAT",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 130828592,
        "ts": "2026-12-05T17:33:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5d2ba8c7d9f85a918747f74c54add045161d7777",
        "name": "p=yop",
        "symbol": "p=yop",
        "deployer": "0x4f845ba97596a596772ca8aebc94d459d3ef7eff",
        "block": 130827708,
        "ts": "2026-12-05T17:31:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xee1cea31589b966eb3e3db7ec9a53e2a16134207",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x4ee7deb8d94cd510f7542f42168db83763389041",
        "block": 130827650,
        "ts": "2026-12-05T17:31:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1fd8e3e11ee12b035bb263c4d63953f90a3e8601",
        "name": "Nosana Token",
        "symbol": "NOS",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 130827410,
        "ts": "2026-12-05T17:30:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x398440e66f18d88af152696b8e3c002b9431b90c",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x78b07972c1c0d719a52f2927eedea2f0cb836121",
        "block": 130827032,
        "ts": "2026-12-05T17:30:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x578c69a80c90606535ded6ddb279781a945247d5",
        "name": "$Bond Game Token",
        "symbol": "GLASS",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 130826901,
        "ts": "2026-12-05T17:30:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x58aef047ddc6fbc256c1529e15fdc3f9a92a36b2",
        "name": "$Bond Game Token",
        "symbol": "WOOD",
        "deployer": "0x65ce981b83b748197e0ff0747382035e78a2ab8d",
        "block": 130826886,
        "ts": "2026-12-05T17:30:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2bc038571b02d5aeebcae92799c6f83da366534d",
        "name": "Werevamps",
        "symbol": "WEREVAMP",
        "deployer": "0x81f71efd83c10707fc359003e0d8fcae32729ea2",
        "block": 130826860,
        "ts": "2026-12-05T17:30:00.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
