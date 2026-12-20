/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-20T20:51:46.000Z",
    "opened_at": "2026-12-20T19:51:46.000Z",
    "window_hours": 1,
    "head_block": 142847308,
    "start_block": 142817873,
    "blocks_scanned": 29435,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 248,
    "unnamed_contracts": 2,
    "via_factory": 233,
    "no_receipt": 0,
    "candidates": 250,
    "mint_events": 9692,
    "deployers": 164,
    "roots": 355,
    "cleared_multiple": 261,
    "failed_gates": 261,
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
        "launches": 17,
        "deployers": 11,
        "baseline_share": 0.0203,
        "multiple": 3.4,
        "state": "BELOW",
        "reason": "usdg: 3.4x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 14,
        "deployers": 13,
        "baseline_share": 0.0509,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "uniswap: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0424,
        "multiple": 1,
        "state": "BELOW",
        "reason": "uni: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "christmas",
        "launches": 7,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 70.6,
        "state": "THIN",
        "reason": "christmas: 4 deployers < 6 required"
      },
      {
        "root": "pepemas",
        "launches": 7,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 70.6,
        "state": "THIN",
        "reason": "pepemas: 4 deployers < 6 required"
      },
      {
        "root": "pepe",
        "launches": 7,
        "deployers": 4,
        "baseline_share": 0.0021,
        "multiple": 13.4,
        "state": "THIN",
        "reason": "pepe: 4 deployers < 6 required"
      },
      {
        "root": "float",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0008,
        "multiple": 30.2,
        "state": "THIN",
        "reason": "float: 5 deployers < 6 required"
      },
      {
        "root": "cat",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.013,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "cat: 1.9x over baseline < 6.0x required"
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
        "root": "adam",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 40.3,
        "state": "THIN",
        "reason": "adam: 4 launches < 5 required"
      },
      {
        "root": "back",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 40.3,
        "state": "THIN",
        "reason": "back: 4 launches < 5 required"
      },
      {
        "root": "hotdog",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 40.3,
        "state": "THIN",
        "reason": "hotdog: 4 launches < 5 required"
      },
      {
        "root": "satoshi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 40.3,
        "state": "THIN",
        "reason": "satoshi: 4 launches < 5 required"
      },
      {
        "root": "simple",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 40.3,
        "state": "THIN",
        "reason": "simple: 4 launches < 5 required"
      },
      {
        "root": "woof",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 40.3,
        "state": "THIN",
        "reason": "woof: 4 launches < 5 required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "aero: 2.9x over baseline < 6.0x required"
      },
      {
        "root": "amm",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0062,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "amm: 2.6x over baseline < 6.0x required"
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
        "root": "cow",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0072,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "cow: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0083,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "volatile: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "combo",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 30.2,
        "state": "THIN",
        "reason": "combo: 3 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 30.2,
        "state": "THIN",
        "reason": "ghood: 3 launches < 5 required"
      },
      {
        "root": "kooly",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 30.2,
        "state": "THIN",
        "reason": "kooly: 3 launches < 5 required"
      },
      {
        "root": "memes",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 30.2,
        "state": "THIN",
        "reason": "memes: 3 launches < 5 required"
      },
      {
        "root": "squirrel",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 30.2,
        "state": "THIN",
        "reason": "squirrel: 3 launches < 5 required"
      },
      {
        "root": "unstable",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 30.2,
        "state": "THIN",
        "reason": "unstable: 3 launches < 5 required"
      },
      {
        "root": "yee",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0006,
        "multiple": 20.2,
        "state": "THIN",
        "reason": "yee: 3 launches < 5 required"
      },
      {
        "root": "global",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0033,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "global: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "giga",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0041,
        "multiple": 3,
        "state": "BELOW",
        "reason": "giga: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "layerbank",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0053,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "layerbank: 2.3x over baseline < 6.0x required"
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
        "root": "positions",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0167,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "positions: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0201,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "nft: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "autism",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.2,
        "state": "THIN",
        "reason": "autism: 2 launches < 5 required"
      },
      {
        "root": "cardone",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.2,
        "state": "THIN",
        "reason": "cardone: 2 launches < 5 required"
      },
      {
        "root": "ccfb",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.2,
        "state": "THIN",
        "reason": "ccfb: 2 launches < 5 required"
      },
      {
        "root": "chart",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.2,
        "state": "THIN",
        "reason": "chart: 2 launches < 5 required"
      },
      {
        "root": "ct",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.2,
        "state": "THIN",
        "reason": "ct: 2 launches < 5 required"
      },
      {
        "root": "deskipelago",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.2,
        "state": "THIN",
        "reason": "deskipelago: 2 launches < 5 required"
      },
      {
        "root": "deskisle",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.2,
        "state": "THIN",
        "reason": "deskisle: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x19656fb0635c5f7130a99e0a86487838ab6f7777",
        "name": "YEETL",
        "symbol": "YEETL",
        "deployer": "0xe26a8a93a803f6dcc9355da3beac69d733ddfd5d",
        "block": 142847100,
        "ts": "2026-12-20T20:51:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe17ae4adf9915060a5002649b3b35c5ae18dee1c",
        "name": "YEETL",
        "symbol": "YEETL",
        "deployer": "0xe009f787ec4a5e1be537ea9dd479e32852eae423",
        "block": 142847035,
        "ts": "2026-12-20T20:51:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4cfc8865341624a4178af30a975b4a8f7a331ec3",
        "name": "Pepe’s Christmas",
        "symbol": "PEPEMAS",
        "deployer": "0xf519cec5e15ada2cc06bad8c36bbc39d4845db3e",
        "block": 142847000,
        "ts": "2026-12-20T20:51:13.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x08b2485d9c0d4702fe16d9c4873ba280fdf07777",
        "name": "Trilly",
        "symbol": "TRILLY",
        "deployer": "0x4f6d40378da3874cb49b6834b4c20ada43842691",
        "block": 142846772,
        "ts": "2026-12-20T20:50:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xabf452df508edb488ba81853668e8dad1b05a906",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xfc417f96515f846818d588bed93beffd51845b77",
        "block": 142846623,
        "ts": "2026-12-20T20:50:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1023e1ebb9b0b9796c35f9722fc66cc25c1d7b6c",
        "name": "The Shareholder",
        "symbol": "Shareholde",
        "deployer": "0x849a371a2a781cfa48cb8e9e1bceea1dcc35a2eb",
        "block": 142846288,
        "ts": "2026-12-20T20:49:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x221800ffc5f4714b04aff7ad30ab3643ecf4ca87",
        "name": "Ether AI",
        "symbol": "ETHER",
        "deployer": "0xfaeaedec8c382c82e1e9246749ddab586ca1f4bd",
        "block": 142845757,
        "ts": "2026-12-20T20:48:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa4a30b86ffdd7ab65ac6cfaf91773e9d2d280685",
        "name": "Cloned Pepes",
        "symbol": "CPEPE",
        "deployer": "0xadb3456b9f5ea1ac908b93aafa73c80fdf45beb5",
        "block": 142845739,
        "ts": "2026-12-20T20:48:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2d544c9f65ca30251fbfec23a1be16605db11e18",
        "name": "The Noid",
        "symbol": "NOID",
        "deployer": "0x8d551918970acb9e1746448b4a72ef416b19744f",
        "block": 142845470,
        "ts": "2026-12-20T20:48:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9e5166092a0a5acc672bcfe7a10710e3e5157777",
        "name": "Unstable Hotdog Combo Coin",
        "symbol": "UHCC",
        "deployer": "0xea5c98a6164850f6ace669bd753de6928881b65e",
        "block": 142845465,
        "ts": "2026-12-20T20:48:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x132a590b7bc606a56bac504f4b053286e933c7fa",
        "name": "Real World Assets",
        "symbol": "RWA",
        "deployer": "0xfc417f96515f846818d588bed93beffd51845b77",
        "block": 142845301,
        "ts": "2026-12-20T20:48:04.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc31cd857e284b1e0745ae64d8e8d586e8d47a86a",
        "name": "Raphael Slipstream Position",
        "symbol": "RAPH-CL-POS",
        "deployer": "0x9b981cc4efef5186f4436a349005daea13959b56",
        "block": 142845040,
        "ts": "2026-12-20T20:47:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbfa1c7342632acad794fefc9f573b491ba46f3e8",
        "name": "Memory",
        "symbol": "MEMORY",
        "deployer": "0x1f6de13acc202fecd009c0f85f2728498794fd9e",
        "block": 142845012,
        "ts": "2026-12-20T20:47:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x80c37516b57f70df12f8b1e0f4fcaf48ac32a7b2",
        "name": "YEE",
        "symbol": "YEE",
        "deployer": "0xe009f787ec4a5e1be537ea9dd479e32852eae423",
        "block": 142844932,
        "ts": "2026-12-20T20:47:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa812370b026e1a14f802fabddc9afa124084d9ad",
        "name": "Staked NOTE",
        "symbol": "sNOTE",
        "deployer": "0x1fad6dbc05bd7557c5c14b244315dbd2787da490",
        "block": 142844672,
        "ts": "2026-12-20T20:46:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x86c98aa3efc4059d6cbca87d5f3595207b220b15",
        "name": "CHART TEST 1 DO NOT BUY",
        "symbol": "CT1",
        "deployer": "0x1376b76358bad919e82a6dea2217458047fbd044",
        "block": 142844322,
        "ts": "2026-12-20T20:46:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xca90e1caae78f05a5dc16de4a4060ce80ded1e18",
        "name": "Costco Hotdog USD",
        "symbol": "CHUSD",
        "deployer": "0xe1e4c524dafeb5d5f4a7ca6746f261d8687bcc7e",
        "block": 142843965,
        "ts": "2026-12-20T20:45:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xec93b578ac407fc57ebed29d2e75ead4c2a5b67d",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x0e4895bf83d961ae1f77ec75930b86d5c8c78e75",
        "block": 142843913,
        "ts": "2026-12-20T20:45:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa9d60d268e9954f0c3230f720ec6bc7ac4c10d35",
        "name": "CHART TEST 100 DO NOT BUY",
        "symbol": "CT100",
        "deployer": "0x1376b76358bad919e82a6dea2217458047fbd044",
        "block": 142843911,
        "ts": "2026-12-20T20:45:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe8f6e6c7ba6569630160480be3223450a2fc1e18",
        "name": "pipeline punch",
        "symbol": "PUNCH",
        "deployer": "0x8d551918970acb9e1746448b4a72ef416b19744f",
        "block": 142843743,
        "ts": "2026-12-20T20:44:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe1a6d7988c6da634e32e60894b7a8ef7d120e916",
        "name": "Mylar Maniacs",
        "symbol": "MYMA",
        "deployer": "0xc249399cfa9efc924913adca2d7d585e4581568c",
        "block": 142843702,
        "ts": "2026-12-20T20:44:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd20cdc3d66016d6bea3dbf44acd61d7f4bf2c5bb",
        "name": "One souls",
        "symbol": "SOULS",
        "deployer": "0x42d25912dc9945236c646f72d179bfe4547b8fb1",
        "block": 142843699,
        "ts": "2026-12-20T20:44:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x469d6c7c782d3cd397715df51d080ff5d59e7777",
        "name": "Autism Mascot",
        "symbol": "YIPPEE",
        "deployer": "0x21853863aeec000ebfa52e46b366fdf2ac02ca6b",
        "block": 142843631,
        "ts": "2026-12-20T20:44:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc7392588e6aab110517d8dd816e2c06d188f4e82",
        "name": "The 333 Keys",
        "symbol": "KEYS",
        "deployer": "0x51a0ce4b5281c1f140855369b9204bb0a0f61100",
        "block": 142843451,
        "ts": "2026-12-20T20:44:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8d7a5b0ec69e85f6fad435e1e3cee87e7d737777",
        "name": "Autism Coin",
        "symbol": "AUTISM",
        "deployer": "0x980b9bb5b3163638e0a35f8f26ff40547b16e2a9",
        "block": 142843065,
        "ts": "2026-12-20T20:43:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x784f631fe2f48c7607ddd51f3f77b08afe371e18",
        "name": "Unstable Hotdog Combo Coin",
        "symbol": "UHCC",
        "deployer": "0x458e9cfc2d830dc054c2023bdcdb10c9bd3b5d8c",
        "block": 142842981,
        "ts": "2026-12-20T20:43:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa54b701fcec6acb5dd96de7f20536a9ae24cf1d0",
        "name": "Unstable Hotdog Combo Coin",
        "symbol": "UHCC",
        "deployer": "0xcb713821d5e5f8ca48789fd7dca0ee11f3e0ef4b",
        "block": 142842958,
        "ts": "2026-12-20T20:43:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb8f8d303375b029e01d3ad53121b6450b8f31e18",
        "name": "Xmas",
        "symbol": "XMAS",
        "deployer": "0xcae860b8724e0693123a2156ee8ef4f98859c402",
        "block": 142842912,
        "ts": "2026-12-20T20:43:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9997765a0d441e711c554a4b1f2988f0f3117777",
        "name": "The Sensorium",
        "symbol": "SENSE",
        "deployer": "0xe26a8a93a803f6dcc9355da3beac69d733ddfd5d",
        "block": 142842718,
        "ts": "2026-12-20T20:42:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8148b7ac9fdc54c1dbe11ba8ceb236e3a71b86fe",
        "name": "Kapso",
        "symbol": "KAPSO",
        "deployer": "0x2d7f843bd0b140de358c60ad6b54fa0a432c8747",
        "block": 142842489,
        "ts": "2026-12-20T20:42:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5bfe5993e569b3da48ba89138daac0d69ea07777",
        "name": "Vestflow",
        "symbol": "VEST",
        "deployer": "0x4f6d40378da3874cb49b6834b4c20ada43842691",
        "block": 142842340,
        "ts": "2026-12-20T20:41:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3cda5ff42f633974605ad4c52f2e1223c5eb7777",
        "name": "YEE",
        "symbol": "YEE",
        "deployer": "0xea5c98a6164850f6ace669bd753de6928881b65e",
        "block": 142842330,
        "ts": "2026-12-20T20:41:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xeb6362a7e1f95fe29304baca6cc189aece5f3a07",
        "name": "Vestflow",
        "symbol": "VEST",
        "deployer": "0x8bf833966d50e56321589a167c51d3d9c3ba6947",
        "block": 142842277,
        "ts": "2026-12-20T20:41:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa427e617dd6644eb5e2d98605b6edff3f94b802c",
        "name": "YEE",
        "symbol": "YEE",
        "deployer": "0xe009f787ec4a5e1be537ea9dd479e32852eae423",
        "block": 142842275,
        "ts": "2026-12-20T20:41:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x06f21f12500a552cf34a235cf85db4955018ffc4",
        "name": "Bankd",
        "symbol": "BANKD",
        "deployer": "0x8605536a2a17ec05d256b4cd6b26427a83a21698",
        "block": 142842249,
        "ts": "2026-12-20T20:41:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x87b0705bf6c404147e2be666779602be3f751e18",
        "name": "MonsterOriginal",
        "symbol": "OG",
        "deployer": "0x8d551918970acb9e1746448b4a72ef416b19744f",
        "block": 142842215,
        "ts": "2026-12-20T20:41:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5cdefb8e47250da33a4d3b23b758a40d490daee0",
        "name": "Jingi Trade",
        "symbol": "JINGI",
        "deployer": "0x7851b45bcdab91d34bcc55ea14026d038230b39a",
        "block": 142841620,
        "ts": "2026-12-20T20:40:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9b5ab6e22884aefcafc344669834ea3329380168",
        "name": "Adam Back",
        "symbol": "SATOSHI",
        "deployer": "0xa98093f4cb836f0a77db71f3851011af0e98bdd2",
        "block": 142841198,
        "ts": "2026-12-20T20:39:37.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x429d982c277d1e934e2ca533b6568ccb8624d4de",
        "name": "GOBLIN",
        "symbol": "GOBLIN",
        "deployer": "0xe009f787ec4a5e1be537ea9dd479e32852eae423",
        "block": 142840729,
        "ts": "2026-12-20T20:38:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb4f3b9d1fc1c1e446cd369682a6d9404163a1e18",
        "name": "XCAT",
        "symbol": "XCAT",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 142840618,
        "ts": "2026-12-20T20:38:30.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
