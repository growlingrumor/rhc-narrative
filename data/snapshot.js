/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-01T03:20:17.000Z",
    "opened_at": "2026-12-01T02:20:17.000Z",
    "window_hours": 1,
    "head_block": 127033239,
    "start_block": 126998695,
    "blocks_scanned": 34544,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 229,
    "unnamed_contracts": 7,
    "via_factory": 207,
    "no_receipt": 0,
    "candidates": 236,
    "mint_events": 12503,
    "deployers": 141,
    "roots": 293,
    "cleared_multiple": 179,
    "failed_gates": 178,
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
      "lmsm"
    ],
    "top": {
      "root": "lmsm",
      "launches": 6,
      "deployers": 6,
      "baseline_share": 0.0004,
      "multiple": 65.5,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "lmsm",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 65.5,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "uniswap",
        "launches": 24,
        "deployers": 9,
        "baseline_share": 0.0509,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "uniswap: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 22,
        "deployers": 7,
        "baseline_share": 0.0424,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "uni: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "latens",
        "launches": 14,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 152.8,
        "state": "THIN",
        "reason": "latens: 2 deployers < 6 required"
      },
      {
        "root": "ltns",
        "launches": 14,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 152.8,
        "state": "THIN",
        "reason": "ltns: 2 deployers < 6 required"
      },
      {
        "root": "usdg",
        "launches": 14,
        "deployers": 7,
        "baseline_share": 0.0203,
        "multiple": 3,
        "state": "BELOW",
        "reason": "usdg: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 12,
        "deployers": 5,
        "baseline_share": 0.0513,
        "multiple": 1,
        "state": "BELOW",
        "reason": "robinhood: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "prd",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 5.5,
        "state": "BELOW",
        "reason": "prd: 5.5x over baseline < 6.0x required"
      },
      {
        "root": "ctr",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 5.3,
        "state": "BELOW",
        "reason": "ctr: 5.3x over baseline < 6.0x required"
      },
      {
        "root": "counterparty",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 4.8,
        "state": "BELOW",
        "reason": "counterparty: 4.8x over baseline < 6.0x required"
      },
      {
        "root": "predictor",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 4.8,
        "state": "BELOW",
        "reason": "predictor: 4.8x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 6,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 4.7,
        "state": "BELOW",
        "reason": "aero: 4.7x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0072,
        "multiple": 3.6,
        "state": "BELOW",
        "reason": "cow: 3.6x over baseline < 6.0x required"
      },
      {
        "root": "brownfi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 7,
        "state": "THIN",
        "reason": "brownfi: 4 launches < 5 required"
      },
      {
        "root": "bf",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0027,
        "multiple": 6.5,
        "state": "THIN",
        "reason": "bf: 4 launches < 5 required"
      },
      {
        "root": "layerbank",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0053,
        "multiple": 3.3,
        "state": "BELOW",
        "reason": "layerbank: 3.3x over baseline < 6.0x required"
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
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "nft: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "hamunigiri",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 32.8,
        "state": "THIN",
        "reason": "hamunigiri: 3 launches < 5 required"
      },
      {
        "root": "jack",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 32.8,
        "state": "THIN",
        "reason": "jack: 3 launches < 5 required"
      },
      {
        "root": "noesis",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 32.8,
        "state": "THIN",
        "reason": "noesis: 3 launches < 5 required"
      },
      {
        "root": "nvidia",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0019,
        "multiple": 6.9,
        "state": "THIN",
        "reason": "nvidia: 3 launches < 5 required"
      },
      {
        "root": "reward",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0037,
        "multiple": 3.5,
        "state": "BELOW",
        "reason": "reward: 3.5x over baseline < 6.0x required"
      },
      {
        "root": "chop",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0041,
        "multiple": 3.2,
        "state": "BELOW",
        "reason": "chop: 3.2x over baseline < 6.0x required"
      },
      {
        "root": "position",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0054,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "position: 2.4x over baseline < 6.0x required"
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
        "root": "aetheryn",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "aetheryn: 2 launches < 5 required"
      },
      {
        "root": "fad",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "fad: 2 launches < 5 required"
      },
      {
        "root": "fc",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "fc: 2 launches < 5 required"
      },
      {
        "root": "fluence",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "fluence: 2 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "ghood: 2 launches < 5 required"
      },
      {
        "root": "lista",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "lista: 2 launches < 5 required"
      },
      {
        "root": "pumpchan",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "pumpchan: 2 launches < 5 required"
      },
      {
        "root": "squirrel",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "squirrel: 2 launches < 5 required"
      },
      {
        "root": "tools",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "tools: 2 launches < 5 required"
      },
      {
        "root": "trenchy",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "trenchy: 2 launches < 5 required"
      },
      {
        "root": "upcember",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "upcember: 2 launches < 5 required"
      },
      {
        "root": "microsoft",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0005,
        "multiple": 17.5,
        "state": "THIN",
        "reason": "microsoft: 2 launches < 5 required"
      },
      {
        "root": "trench",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0009,
        "multiple": 9.7,
        "state": "THIN",
        "reason": "trench: 2 launches < 5 required"
      },
      {
        "root": "short",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.001,
        "multiple": 8.7,
        "state": "THIN",
        "reason": "short: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xf8e0ab443098c0738489b5baffbd32a1341f2289",
        "name": "Borro USDG",
        "symbol": "bUSDG",
        "deployer": "0x3a17bfff7c6fb05f8c49d3d7181849e531026896",
        "block": 127033128,
        "ts": "2026-12-01T03:20:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xda07741dad4b17bfb81a2897b29f4e65b48c0087",
        "name": "Joe",
        "symbol": "Joe",
        "deployer": "0x34800796b9af08ff48370c1023601d0597f3b431",
        "block": 127032475,
        "ts": "2026-12-01T03:18:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa3498fac3c5230b4fea1bf15180be8a064367777",
        "name": "luh twizzy",
        "symbol": "twizzy",
        "deployer": "0x526cfb19076d625e51e7d7107db9ba911cc59088",
        "block": 127032092,
        "ts": "2026-12-01T03:18:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x18a83d2074cfe3dcaa5244072ae03c7f8567226d",
        "name": "noesis",
        "symbol": "jack",
        "deployer": "0x334a34eff1cbfdd0a886a54b369c50e4233ddc1b",
        "block": 127031998,
        "ts": "2026-12-01T03:18:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2ac0f457636ce3cf939a19f34713d446e841f0af",
        "name": "Cuck Capital",
        "symbol": "CUCK",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 127031944,
        "ts": "2026-12-01T03:18:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x88ad8ddf1e3898412146a534538d418c6f8a9062",
        "name": "STANDARD",
        "symbol": "STANDARD",
        "deployer": "0xc873b7321e79597dd75a371cc9de7c55cac128cd",
        "block": 127031806,
        "ts": "2026-12-01T03:17:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x240e3317d22f1c8c8996ad4c56d8f1eb264f0bd5",
        "name": "Bones of the Wild",
        "symbol": "Bones of the Wild",
        "deployer": "0xc182328a9e6d424d37af44f8043196f8f6877230",
        "block": 127031646,
        "ts": "2026-12-01T03:17:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x88599809b1b6cee6a879c216eedb7f04e5f379f4",
        "name": "はむにぎり",
        "symbol": "Hamunigiri",
        "deployer": "0x7bfcb69a1f1f366266ebeba44320d4c1cd28869a",
        "block": 127031336,
        "ts": "2026-12-01T03:16:57.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xb2babc4731c9bc67c40105ac6dae07757d3f4364",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x279e7ca0d4078ea32016d9e1d22ffee6cfaa4dd5",
        "block": 127031274,
        "ts": "2026-12-01T03:16:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd881830feafb6ffc3a1d5ca26ed73ad02cdb9a42",
        "name": "Crack",
        "symbol": "CRACK",
        "deployer": "0x927b429b8ef1110b7fb3e9842fd135d0f2dc7cc5",
        "block": 127030744,
        "ts": "2026-12-01T03:15:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xba15ceb4359c7b324f9b4a3c47fd90317777efb4",
        "name": "MAG-7",
        "symbol": "MAG7",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 127030514,
        "ts": "2026-12-01T03:15:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1f5c1a978d605830b45e1050173b923332d3cec9",
        "name": "UNITREE • SSE Stock Token",
        "symbol": "UNITREE",
        "deployer": "0xa8fbf0120e1d25dc5b9bca877cd20eac18693341",
        "block": 127030442,
        "ts": "2026-12-01T03:15:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbbb6c29bcc3a1028a2b54310df73f4f7a3bcb373",
        "name": "Anthropic, PBC Class A Common Stock • Robinhood Token",
        "symbol": "ANT",
        "deployer": "0x2b94105fff37630f98e1f24811dad588fc5c3a87",
        "block": 127030262,
        "ts": "2026-12-01T03:15:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf1de2f92df8233a9b4256c0a8f318b828a7bb204",
        "name": "Latens",
        "symbol": "LTNS",
        "deployer": "0x56ee426b669998497b1ed662d9bd7546d95bffa5",
        "block": 127029553,
        "ts": "2026-12-01T03:13:50.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x1e1947fc8abac8fe43b22fa2f7d5c5744ee6683b",
        "name": "Giga Volatile AMM - WETH/WSM",
        "symbol": "GIGA-vAMM-WETH/WSM",
        "deployer": "0x6866a6a28129839f67da069ceb68ad258830363e",
        "block": 127028058,
        "ts": "2026-12-01T03:11:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x47acd463e711ad1ba3f5cf8240f91cc5f4c5a376",
        "name": "newoathvane",
        "symbol": "VANE",
        "deployer": "0x5df9489a8ad21beee7e9e6be9d43bd10c292a469",
        "block": 127027889,
        "ts": "2026-12-01T03:10:55.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x5032fea6fecc6366929fcbd552d0be8a4f947777",
        "name": "Whel",
        "symbol": "WHEL",
        "deployer": "0xa7ba884561771e707f7f29bd5388b77f1e470daf",
        "block": 127027825,
        "ts": "2026-12-01T03:10:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x41738f0e1e1a127d8e1e37c12309df142dad0087",
        "name": "Snibbu",
        "symbol": "SNIBBU",
        "deployer": "0x000ece0e598f89c0c567f652e2ab48d6edac7bf6",
        "block": 127027624,
        "ts": "2026-12-01T03:10:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd769a12e0e39c6ff357e205865e244cb6a1f40f0",
        "name": "GoldBerg",
        "symbol": "GLDBRG",
        "deployer": "0xfa322cfea4ede2a06e527f54f8273d36831a40de",
        "block": 127027209,
        "ts": "2026-12-01T03:09:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x14a6bd207764b466be174d885ad38ddeb7f7479d",
        "name": "FORTNITE INFINITE",
        "symbol": "INFINITE",
        "deployer": "0x8227682a9bb75077c48be5cfc7912290c78f3658",
        "block": 127027182,
        "ts": "2026-12-01T03:09:43.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xe835a81fbf1ec0ea4c495dd905c6577aafcadcd9",
        "name": "Wry",
        "symbol": "WRY",
        "deployer": "0x96111cc4867c5e1c22da4b79bb8852b9e2a07eb1",
        "block": 127027049,
        "ts": "2026-12-01T03:09:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb1d3d51cb75de34dd6b1035eda54bfae832695b9",
        "name": "Latens",
        "symbol": "LTNS",
        "deployer": "0x56ee426b669998497b1ed662d9bd7546d95bffa5",
        "block": 127026662,
        "ts": "2026-12-01T03:08:50.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xe39df96c19108ef19886e3312fad309fb3768d7e",
        "name": "gHOOD Short Engine",
        "symbol": "gsHOOD-E",
        "deployer": "0x8f48fff41a76c02210e3a695d31f2b1a9b8139a4",
        "block": 127026588,
        "ts": "2026-12-01T03:08:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6097c97446606f4d916286f73d381d032cde7757",
        "name": "gHOOD Short",
        "symbol": "gsHOOD",
        "deployer": "0x4f5afc62098c36e6d8d018f26f8f6785bba4dbd3",
        "block": 127026341,
        "ts": "2026-12-01T03:08:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa13263cd2b96bbcca8b07114d30a2bd9d73b7777",
        "name": "Jupiter 2011 incident",
        "symbol": "2011",
        "deployer": "0xcac862a1993dea9580a96535e3f48d99b0189b10",
        "block": 127026303,
        "ts": "2026-12-01T03:08:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x407ae6a3ec402ea6301c035d255654a7790e4e7f",
        "name": "noesis",
        "symbol": "jack",
        "deployer": "0x6f26462fed87f421bf4a84606ce03d2842d8d16e",
        "block": 127026248,
        "ts": "2026-12-01T03:08:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc29561bdf252efd6bc5dd4c7d3e1429c9e0490b2",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x8b6185efffaac1aa48d25c380bfcfcb245db63e8",
        "block": 127026233,
        "ts": "2026-12-01T03:08:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x16eb5e1be53a617abd24c4beec07dd5a80b41248",
        "name": "Predictor-b5092d32",
        "symbol": "PRD-b5092d32",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 127024999,
        "ts": "2026-12-01T03:06:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x350344f61cff7ba0966de852e935886cc746d70c",
        "name": "Counterparty-b5092d32",
        "symbol": "CTR-b5092d32",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 127024999,
        "ts": "2026-12-01T03:06:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2af83b7bedc2096a12eafab5b729d7ee03841e18",
        "name": "dolly",
        "symbol": "DOLLY",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 127024856,
        "ts": "2026-12-01T03:05:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe7d7f19c6f155a81a05a14f4e7344671b7fd105a",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x279e7ca0d4078ea32016d9e1d22ffee6cfaa4dd5",
        "block": 127024384,
        "ts": "2026-12-01T03:04:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf37c0c5996503fdd2b5ccce36e659cd30393ae59",
        "name": "ArcadiaV2 Global Dollar Debt",
        "symbol": "darcV2USDG",
        "deployer": "0x9e1ab503924edb64bec28c81bf1497d7f8f55735",
        "block": 127024193,
        "ts": "2026-12-01T03:04:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xea96888731e987d230817cdb8dda8c379a1fb724",
        "name": "RHT2",
        "symbol": "RHT2",
        "deployer": "0x107b73b007c26173492ffd3780420438b46db52f",
        "block": 127024042,
        "ts": "2026-12-01T03:04:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x374f9c18658b708a037513f7339d3248372cc948",
        "name": "Predictor-210c175e",
        "symbol": "PRD-210c175e",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 127024031,
        "ts": "2026-12-01T03:04:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcd56c66e37a6b3318f070c5b85058f373ec23b09",
        "name": "Counterparty-210c175e",
        "symbol": "CTR-210c175e",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 127024031,
        "ts": "2026-12-01T03:04:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7f880d69b0f790cd5621f1b4fe233a1723987777",
        "name": "Noesis",
        "symbol": "JACK",
        "deployer": "0x1b4ebe73585b94578dc055c6ac7e89333fdadcf7",
        "block": 127023997,
        "ts": "2026-12-01T03:04:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x62496467697419017958900bb77b314f32660bdd",
        "name": "Bad Panther Club",
        "symbol": "BPC",
        "deployer": "0xe8f60ee92ec3f5b426c7eb6e1b1c2c6b21571d7f",
        "block": 127023857,
        "ts": "2026-12-01T03:04:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4ec8dac65b6a60fb904f3d900c39ce0343242663",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x279e7ca0d4078ea32016d9e1d22ffee6cfaa4dd5",
        "block": 127023389,
        "ts": "2026-12-01T03:03:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa6d57c0e7212c6b8e34241e2141ec315010e3105",
        "name": "SPIKE",
        "symbol": "SPIKE",
        "deployer": "0x3e3546fb05bdf6c1926291411208a2e548b2735c",
        "block": 127023381,
        "ts": "2026-12-01T03:03:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x61bd43c1bda81573e3bcbada96aaa81690000a50",
        "name": "Edge Fund",
        "symbol": "EDGE",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 127023105,
        "ts": "2026-12-01T03:02:44.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
