/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-20T13:36:05.000Z",
    "opened_at": "2026-12-20T12:36:05.000Z",
    "window_hours": 1,
    "head_block": 142629001,
    "start_block": 142599044,
    "blocks_scanned": 29957,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 246,
    "unnamed_contracts": 28,
    "via_factory": 267,
    "no_receipt": 0,
    "candidates": 274,
    "mint_events": 12459,
    "deployers": 158,
    "roots": 398,
    "cleared_multiple": 286,
    "failed_gates": 286,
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
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0203,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "usdg: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0509,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "uniswap: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "fake",
        "launches": 7,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 71.1,
        "state": "THIN",
        "reason": "fake: 1 deployers < 6 required"
      },
      {
        "root": "uni",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0424,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "uni: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0513,
        "multiple": 0.5,
        "state": "BELOW",
        "reason": "robinhood: 0.5x over baseline < 6.0x required"
      },
      {
        "root": "brownfi",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 8.1,
        "state": "THIN",
        "reason": "brownfi: 4 deployers < 6 required"
      },
      {
        "root": "bf",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0027,
        "multiple": 7.5,
        "state": "THIN",
        "reason": "bf: 4 deployers < 6 required"
      },
      {
        "root": "chop",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0041,
        "multiple": 4,
        "state": "BELOW",
        "reason": "chop: 4.0x over baseline < 6.0x required"
      },
      {
        "root": "agent",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0068,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "agent: 2.4x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0073,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "weth: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "hood",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0108,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "hood: 1.5x over baseline < 6.0x required"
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
        "root": "nft",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0201,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "nft: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "decoy",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 30.5,
        "state": "THIN",
        "reason": "decoy: 3 launches < 5 required"
      },
      {
        "root": "genesis",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0013,
        "multiple": 9.4,
        "state": "THIN",
        "reason": "genesis: 3 launches < 5 required"
      },
      {
        "root": "flock",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0032,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "flock: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "ctr",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "ctr: 2.5x over baseline < 6.0x required"
      },
      {
        "root": "prd",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "prd: 2.5x over baseline < 6.0x required"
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
        "root": "counterparty",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "counterparty: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "predictor",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "predictor: 2.2x over baseline < 6.0x required"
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
        "root": "alian",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.3,
        "state": "THIN",
        "reason": "alian: 2 launches < 5 required"
      },
      {
        "root": "anthro",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.3,
        "state": "THIN",
        "reason": "anthro: 2 launches < 5 required"
      },
      {
        "root": "ants",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.3,
        "state": "THIN",
        "reason": "ants: 2 launches < 5 required"
      },
      {
        "root": "collection",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.3,
        "state": "THIN",
        "reason": "collection: 2 launches < 5 required"
      },
      {
        "root": "crump",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.3,
        "state": "THIN",
        "reason": "crump: 2 launches < 5 required"
      },
      {
        "root": "eb",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.3,
        "state": "THIN",
        "reason": "eb: 2 launches < 5 required"
      },
      {
        "root": "fcfs",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.3,
        "state": "THIN",
        "reason": "fcfs: 2 launches < 5 required"
      },
      {
        "root": "gage",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.3,
        "state": "THIN",
        "reason": "gage: 2 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.3,
        "state": "THIN",
        "reason": "ghood: 2 launches < 5 required"
      },
      {
        "root": "goldberg",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.3,
        "state": "THIN",
        "reason": "goldberg: 2 launches < 5 required"
      },
      {
        "root": "growblocks",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.3,
        "state": "THIN",
        "reason": "growblocks: 2 launches < 5 required"
      },
      {
        "root": "harmoniq",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.3,
        "state": "THIN",
        "reason": "harmoniq: 2 launches < 5 required"
      },
      {
        "root": "lending",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.3,
        "state": "THIN",
        "reason": "lending: 2 launches < 5 required"
      },
      {
        "root": "nexum",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.3,
        "state": "THIN",
        "reason": "nexum: 2 launches < 5 required"
      },
      {
        "root": "noticed",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.3,
        "state": "THIN",
        "reason": "noticed: 2 launches < 5 required"
      },
      {
        "root": "pinkturn",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.3,
        "state": "THIN",
        "reason": "pinkturn: 2 launches < 5 required"
      },
      {
        "root": "ravenhood",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.3,
        "state": "THIN",
        "reason": "ravenhood: 2 launches < 5 required"
      },
      {
        "root": "rovion",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.3,
        "state": "THIN",
        "reason": "rovion: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x1c9b40ff410fc937fa750a67b9c3676989c43e2a",
        "name": "Liftir",
        "symbol": "LIFTR",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 142628997,
        "ts": "2026-12-20T13:36:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9cb82dbc7a4200fadec6b9b1dd93f2fdedf01909",
        "name": "mang collection",
        "symbol": "ff",
        "deployer": "0x004b06bbaf4b0e7bb486fbbecbe6f54579bb09ec",
        "block": 142628883,
        "ts": "2026-12-20T13:35:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x83f70d1fd874db7144759b02536fc6cb8a0e638b",
        "name": "Valid Identity",
        "symbol": "VALID",
        "deployer": "0x522313f2cb82949cf0c6a3dff983eec8716f1fcd",
        "block": 142628665,
        "ts": "2026-12-20T13:35:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5cdefb8e47250da33a4d3b23b758a40d490daee0",
        "name": "Jingi Trade",
        "symbol": "JINGI",
        "deployer": "0x7851b45bcdab91d34bcc55ea14026d038230b39a",
        "block": 142628339,
        "ts": "2026-12-20T13:34:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa0a6c3af3f5fa5f30ac26aa34396ecde6bd6c37b",
        "name": "Santa X",
        "symbol": "SANTAX",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 142628074,
        "ts": "2026-12-20T13:34:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6097c97446606f4d916286f73d381d032cde7757",
        "name": "gHOOD Short",
        "symbol": "gsHOOD",
        "deployer": "0x4f5afc62098c36e6d8d018f26f8f6785bba4dbd3",
        "block": 142627972,
        "ts": "2026-12-20T13:34:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7e460ad1aa96afc8e3b5f4ac157de6407fda1e18",
        "name": "nullfi",
        "symbol": "NULL",
        "deployer": "0x458e9cfc2d830dc054c2023bdcdb10c9bd3b5d8c",
        "block": 142627945,
        "ts": "2026-12-20T13:34:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf740b7b89c19e3ef6a1963d673c5f2b4b47d7919",
        "name": "Sherwood Wrapped Zcash",
        "symbol": "wZEC",
        "deployer": "0x3972bb95df1d18a214dd502d1d777d97a0744815",
        "block": 142627790,
        "ts": "2026-12-20T13:33:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb991f13dc27f8d4fcf7979bb8a23aab4fe72184c",
        "name": "Hood Drake",
        "symbol": "HOOD DRAKE",
        "deployer": "0xa182a476392b82973f008dbbf87d2d2d01fd7979",
        "block": 142627708,
        "ts": "2026-12-20T13:33:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbe2f440775338dbd06c8a8d3457cd8181a3d304b",
        "name": "Workmate",
        "symbol": "WORK",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 142627567,
        "ts": "2026-12-20T13:33:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbebf4a60d663891f232ff8a8cc24b9e5927e11eb",
        "name": "Predictor-6b591f0b",
        "symbol": "PRD-6b591f0b",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 142627247,
        "ts": "2026-12-20T13:32:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4edef521f1ef5a5a671e95d07a7f80d6ffe07173",
        "name": "Counterparty-6b591f0b",
        "symbol": "CTR-6b591f0b",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 142627247,
        "ts": "2026-12-20T13:32:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe945d89526906e2a5282b2cddec212e7d1947f23",
        "name": "Valid Identity",
        "symbol": "VALID",
        "deployer": "0x4a67bc9fd0c7a381f2ee78ae5061d3edd492a2db",
        "block": 142627204,
        "ts": "2026-12-20T13:32:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4295688e1ff65ed089ed8ad95f139f19545b856e",
        "name": "Chop GHOOD",
        "symbol": "chGHOOD",
        "deployer": "0xe04f85f9c9f4f14d624e1985f6c883bee80ca8eb",
        "block": 142626962,
        "ts": "2026-12-20T13:32:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3cabdbf326d84233f2908f2174605da1a56a8b26",
        "name": "Open Source Strategy",
        "symbol": "OSTR",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 142626958,
        "ts": "2026-12-20T13:32:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4df842c7513ca8067b52fc71306a6df32cc07d91",
        "name": "Chop GLDSTN",
        "symbol": "chGLDSTN",
        "deployer": "0x659933048ed5f8da1556c4a6aea936312c328b62",
        "block": 142626939,
        "ts": "2026-12-20T13:32:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x23819d9999a15954ed22a3beb940fa880de622f8",
        "name": "Chop HOOKR",
        "symbol": "chHOOKR",
        "deployer": "0x399dcfb04ef3822a2acfadf2ec1b97b44a4540dc",
        "block": 142626926,
        "ts": "2026-12-20T13:32:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4740e162af5cc06a03964a81e6535942b17643cc",
        "name": "runflock",
        "symbol": "FLOCK",
        "deployer": "0x5d5ac7e374956352d6db8da39efe4417567d7674",
        "block": 142626840,
        "ts": "2026-12-20T13:31:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8b12b8af8fc09797983f2389f8f61f5dbc2c10fa",
        "name": "DOGE",
        "symbol": "DOGE",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 142626815,
        "ts": "2026-12-20T13:31:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe98618088772da8c6dd7a3968f1759e9d90db0da",
        "name": "Acqord",
        "symbol": "AQRD",
        "deployer": "0xe657d3a44b02dd5009866fe68cff1ff86cbd3947",
        "block": 142626742,
        "ts": "2026-12-20T13:31:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4029ea1663efc645b667a39042dd60542560af15",
        "name": "Tao inu",
        "symbol": "TI",
        "deployer": "0x8cb439b467c79f12fc80cb27b34604157f7b3670",
        "block": 142626715,
        "ts": "2026-12-20T13:31:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbe129ed33e45d19d753ee480f2d6d99bfc4f7777",
        "name": "Simplex",
        "symbol": "SIMPLEX",
        "deployer": "0xbe969c5bc42f1e30814fbde46538451791e40187",
        "block": 142626317,
        "ts": "2026-12-20T13:30:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1aa89c4ab9884cb65b759a3cc3a1690744d687a6",
        "name": "Liquid Wrapped veTOPAZ",
        "symbol": "xTOPAZ",
        "deployer": "0x73a063c96b5d67863deaa7b163207e769a7c2cee",
        "block": 142625991,
        "ts": "2026-12-20T13:30:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb85002a54aab83ac4c0896977a867e446b03bf55",
        "name": "Open Sex",
        "symbol": "OS",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 142625434,
        "ts": "2026-12-20T13:29:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7835792a26f92fa01f588d2b810295ab5d7d1e18",
        "name": "pooop.fun",
        "symbol": "POOOP",
        "deployer": "0x458e9cfc2d830dc054c2023bdcdb10c9bd3b5d8c",
        "block": 142625379,
        "ts": "2026-12-20T13:29:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaf839df37a04f8c29637f9045f67f87907811e18",
        "name": "Caldera Run",
        "symbol": "CALDERA",
        "deployer": "0xf7093908040391c187f7644c4e42f7fe6f76cc88",
        "block": 142624986,
        "ts": "2026-12-20T13:28:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa0a6314a74fc7bd3087eb7e19b3d399f8911b4fe",
        "name": "Onecoin",
        "symbol": "ONE",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 142624906,
        "ts": "2026-12-20T13:28:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd881830feafb6ffc3a1d5ca26ed73ad02cdb9a42",
        "name": "Crack",
        "symbol": "CRACK",
        "deployer": "0x38d0ec72d1b2b9d3fb905df30d334591bf1ce913",
        "block": 142624863,
        "ts": "2026-12-20T13:28:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3ef34124e1bd8de98b729451008f5aed9cab7777",
        "name": "Mayhemruinedmylife",
        "symbol": "MAYHEM",
        "deployer": "0x22be0787ea7621328214b466d07bf3d2f5cda2b2",
        "block": 142624843,
        "ts": "2026-12-20T13:28:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe2d1aa9ed1219ae8a97d486bfca6c6649ac0f567",
        "name": "Rogue Syndicate",
        "symbol": "RS",
        "deployer": "0x353ff2588eca0dd403ce46c924e696ba53c63862",
        "block": 142624475,
        "ts": "2026-12-20T13:27:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd58b982e5e957421f80dfaa77ee317f82c1a78f7",
        "name": "Quarter Hood",
        "symbol": "QUARTER",
        "deployer": "0x66cc12af99cbbf8e1aec78cc923e09365bd0f1c1",
        "block": 142624298,
        "ts": "2026-12-20T13:27:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7be09567bdffd59327f3e9f9edd3c088b886a229",
        "name": "Kralx",
        "symbol": "KRALX",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 142624294,
        "ts": "2026-12-20T13:27:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8544a19b42cd041e5fb2b85611633ee6985600bc",
        "name": "crateum",
        "symbol": "CRATEUM",
        "deployer": "0x8ab1fc6fb453e22e5a8f96984bc3a3862afee6d4",
        "block": 142624195,
        "ts": "2026-12-20T13:26:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x45be3336f62231fdfce8a61fff283742563ee668",
        "name": "SHOOTER Awards",
        "symbol": "SHOOTAWARD",
        "deployer": "0x62c749fcff5ab757ea3010a919d1ae0b30759650",
        "block": 142624078,
        "ts": "2026-12-20T13:26:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x803b4ff6234224b14b89d97b859863d0c528b5a7",
        "name": "DIVIDEND_TRACKER",
        "symbol": "DIVIDEND_TRACKER",
        "deployer": "0xbb9e3400f847746bd27796f36e25e4bb37ba5366",
        "block": 142623844,
        "ts": "2026-12-20T13:26:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0ea23c214563ad5c6a6db7b5778fe10cecea7660",
        "name": "Scoria",
        "symbol": "SCORIA",
        "deployer": "0xea108ec6ac826d2c6548fd81c61e965215787c0e",
        "block": 142623750,
        "ts": "2026-12-20T13:26:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x76d79976ac3faecf20f53aac04d0faf31b71d2d0",
        "name": "Rynder Cash Genesis",
        "symbol": "RYNDER",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 142623702,
        "ts": "2026-12-20T13:25:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x262cca006b87f5b5cd1403e9705ada85b53b0da1",
        "name": "AtomicRune",
        "symbol": "ATR",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 142623194,
        "ts": "2026-12-20T13:25:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd04ff51891f767f4744a388fc3508423b63b6b48",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x7a947ba22b73e8005aad354ce652521fd600478b",
        "block": 142622834,
        "ts": "2026-12-20T13:24:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x09669f728d95e64d8cf8abd15d14e94f5f2bf5a8",
        "name": "Cubist Hoods (Genesis BMT Collection)",
        "symbol": "Cubist_Hoods",
        "deployer": "0x03071907327bbf04f6fec59f329bbeee34806718",
        "block": 142622765,
        "ts": "2026-12-20T13:24:14.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
