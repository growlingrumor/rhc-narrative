/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-12T10:59:54.000Z",
    "opened_at": "2026-12-12T09:59:54.000Z",
    "window_hours": 1,
    "head_block": 136274130,
    "start_block": 136244122,
    "blocks_scanned": 30008,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 211,
    "unnamed_contracts": 0,
    "via_factory": 189,
    "no_receipt": 0,
    "candidates": 211,
    "mint_events": 26150,
    "deployers": 153,
    "roots": 303,
    "cleared_multiple": 213,
    "failed_gates": 213,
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
        "root": "uniswap",
        "launches": 24,
        "deployers": 23,
        "baseline_share": 0.0509,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "uniswap: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 22,
        "deployers": 21,
        "baseline_share": 0.0424,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "uni: 2.5x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0203,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "usdg: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0201,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "nft: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "ghood",
        "launches": 5,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 59.2,
        "state": "THIN",
        "reason": "ghood: 3 deployers < 6 required"
      },
      {
        "root": "ngt",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 59.2,
        "state": "THIN",
        "reason": "ngt: 5 deployers < 6 required"
      },
      {
        "root": "nogada",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 59.2,
        "state": "THIN",
        "reason": "nogada: 5 deployers < 6 required"
      },
      {
        "root": "calypso",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 47.4,
        "state": "THIN",
        "reason": "calypso: 4 launches < 5 required"
      },
      {
        "root": "claudeligula",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 47.4,
        "state": "THIN",
        "reason": "claudeligula: 4 launches < 5 required"
      },
      {
        "root": "theta",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 47.4,
        "state": "THIN",
        "reason": "theta: 4 launches < 5 required"
      },
      {
        "root": "wheel",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0006,
        "multiple": 31.6,
        "state": "THIN",
        "reason": "wheel: 4 launches < 5 required"
      },
      {
        "root": "cash",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0021,
        "multiple": 9,
        "state": "THIN",
        "reason": "cash: 4 launches < 5 required"
      },
      {
        "root": "dog",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0058,
        "multiple": 3.3,
        "state": "BELOW",
        "reason": "dog: 3.3x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0069,
        "multiple": 2.7,
        "state": "BELOW",
        "reason": "staked: 2.7x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "positions: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "drop",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 35.5,
        "state": "THIN",
        "reason": "drop: 3 launches < 5 required"
      },
      {
        "root": "goldstein",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 35.5,
        "state": "THIN",
        "reason": "goldstein: 3 launches < 5 required"
      },
      {
        "root": "pointless",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 35.5,
        "state": "THIN",
        "reason": "pointless: 3 launches < 5 required"
      },
      {
        "root": "rg",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 35.5,
        "state": "THIN",
        "reason": "rg: 3 launches < 5 required"
      },
      {
        "root": "game",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 28.4,
        "state": "THIN",
        "reason": "game: 3 launches < 5 required"
      },
      {
        "root": "bond",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 17.8,
        "state": "THIN",
        "reason": "bond: 3 launches < 5 required"
      },
      {
        "root": "quantum",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0014,
        "multiple": 10.2,
        "state": "THIN",
        "reason": "quantum: 3 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0025,
        "multiple": 5.7,
        "state": "BELOW",
        "reason": "brownfi: 5.7x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0027,
        "multiple": 5.3,
        "state": "BELOW",
        "reason": "bf: 5.3x over baseline < 6.0x required"
      },
      {
        "root": "ramses",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0068,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "ramses: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "ai",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0081,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "ai: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0083,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "volatile: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.013,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "cat: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "agentropic",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 23.7,
        "state": "THIN",
        "reason": "agentropic: 2 launches < 5 required"
      },
      {
        "root": "beat",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23.7,
        "state": "THIN",
        "reason": "beat: 2 launches < 5 required"
      },
      {
        "root": "dacitycoin",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23.7,
        "state": "THIN",
        "reason": "dacitycoin: 2 launches < 5 required"
      },
      {
        "root": "dcty",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23.7,
        "state": "THIN",
        "reason": "dcty: 2 launches < 5 required"
      },
      {
        "root": "eggs",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23.7,
        "state": "THIN",
        "reason": "eggs: 2 launches < 5 required"
      },
      {
        "root": "engine",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23.7,
        "state": "THIN",
        "reason": "engine: 2 launches < 5 required"
      },
      {
        "root": "growblocks",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23.7,
        "state": "THIN",
        "reason": "growblocks: 2 launches < 5 required"
      },
      {
        "root": "heartbeat",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23.7,
        "state": "THIN",
        "reason": "heartbeat: 2 launches < 5 required"
      },
      {
        "root": "pool",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23.7,
        "state": "THIN",
        "reason": "pool: 2 launches < 5 required"
      },
      {
        "root": "qepe",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23.7,
        "state": "THIN",
        "reason": "qepe: 2 launches < 5 required"
      },
      {
        "root": "rally",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23.7,
        "state": "THIN",
        "reason": "rally: 2 launches < 5 required"
      },
      {
        "root": "risky",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 23.7,
        "state": "THIN",
        "reason": "risky: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xa263ba3e1eff9224d50acad2de5106e859ff7cbb",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x0e28c2d0a5682541800a32c839741d3a129b00ca",
        "block": 136273586,
        "ts": "2026-12-12T10:58:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xacaaef8f4c22ca26c937205ce80830b2ff9306b4",
        "name": "Wrapped Hims & Hers Health • Robinhood Token",
        "symbol": "wHIMS",
        "deployer": "0x4a438c7c4052209b71cc403f28b9976300bffbbe",
        "block": 136273546,
        "ts": "2026-12-12T10:58:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe9a11b81fc82bc86afda4964001d864e510dd089",
        "name": "Tung Tung Tung Sahur",
        "symbol": "TripleT",
        "deployer": "0x0e28c2d0a5682541800a32c839741d3a129b00ca",
        "block": 136273526,
        "ts": "2026-12-12T10:58:47.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xaed5ab95b14629c572be0d3bd66f5a4395d4e85a",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x0e28c2d0a5682541800a32c839741d3a129b00ca",
        "block": 136273493,
        "ts": "2026-12-12T10:58:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x30b2b29cf0ab1f6d1484678fc742a82fd0950087",
        "name": "Matthew Prunce",
        "symbol": "PRUNCE",
        "deployer": "0xd4875af0ae4491868c1ad20c752232a6b54a3568",
        "block": 136273456,
        "ts": "2026-12-12T10:58:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6d0c7267d0410ae2a606d783c2a73ee971037777",
        "name": "Goatcoin",
        "symbol": "GOAT",
        "deployer": "0x650913df33fbc1e15172ac03fec81c96ebd058bb",
        "block": 136273291,
        "ts": "2026-12-12T10:58:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x254fd6645412ac16a30a72e056827cc8023c3320",
        "name": "POINTLESS COIN",
        "symbol": "POINTLESS",
        "deployer": "0x2c7398109bc001dad09d1fe24bfc66aa75b001e9",
        "block": 136273251,
        "ts": "2026-12-12T10:58:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1a9fe8a80853efe071c116be93f93507ec6c5aff",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xd309a77c03332040a72758558c1c8b19e5ef9683",
        "block": 136273097,
        "ts": "2026-12-12T10:58:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc5105699039a2dcabab6c35ad07769a5d0f689f5",
        "name": "PHANTOMS",
        "symbol": "PHNTM",
        "deployer": "0x6d542969fe331aa068c687a07bd47442b418f184",
        "block": 136273012,
        "ts": "2026-12-12T10:57:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1a31e8c44a285935db3884821f71f1644d6b1041",
        "name": "DacityCoin",
        "symbol": "DCTY",
        "deployer": "0xd309a77c03332040a72758558c1c8b19e5ef9683",
        "block": 136272984,
        "ts": "2026-12-12T10:57:46.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8fddb3b975d803203dfccf8ce4d6309a9d86d6da",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x15551198951a903d7e07a80bd1e00e95e0c96053",
        "block": 136272972,
        "ts": "2026-12-12T10:57:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0c4e78b5a7a2643f6f285396235b29d0cd913b27",
        "name": "QUANTAQUILL",
        "symbol": "QUILL",
        "deployer": "0x15551198951a903d7e07a80bd1e00e95e0c96053",
        "block": 136272586,
        "ts": "2026-12-12T10:57:00.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x9b20eeeb1b1dfd631657926aa62aff92a3eee50b",
        "name": "The Trading Journal Coin",
        "symbol": "TJCO",
        "deployer": "0x547dfaa35861958535a69642ee022002ebe1c3b9",
        "block": 136271421,
        "ts": "2026-12-12T10:54:24.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xbbf793c820e7bb4fd5ba48c0547f284758493ba3",
        "name": "Alian",
        "symbol": "ALIAN",
        "deployer": "0x36413091b449ae5dbaae147682435c614f71991a",
        "block": 136270612,
        "ts": "2026-12-12T10:52:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8825edff851f6fc8f0d91d3942c946910d38771b",
        "name": "BrownFi V3",
        "symbol": "BF-V3",
        "deployer": "0x329ca263df30c3e506c39081403ec95d5942ece8",
        "block": 136270568,
        "ts": "2026-12-12T10:52:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5313d3c9c5f6d48a0da32f27fda1201d25a99002",
        "name": "AGENTROPIC",
        "symbol": "AGENTROPIC",
        "deployer": "0x7c5aabd2764e64e8b0c06d848e9ed300da7b9b5c",
        "block": 136270432,
        "ts": "2026-12-12T10:52:15.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x5bb4128aa616e5d1f19140cb9f0acc1ad5d8f145",
        "name": "Glazzy Dog",
        "symbol": "GDOG",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 136270370,
        "ts": "2026-12-12T10:52:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf5fa3597a782e50e7dda821e8b3759188b8830cd",
        "name": "GLAZMEDADDY",
        "symbol": "GLAZDY",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 136269935,
        "ts": "2026-12-12T10:51:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcde1d84fdc4211eaa4b96959ded957dd6b084af7",
        "name": "Sane Alexander",
        "symbol": "alex",
        "deployer": "0x12ad2b4b6d817d50d2e034ee538a67e877dd34d5",
        "block": 136269855,
        "ts": "2026-12-12T10:51:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x565d24485e24219be36f7d8c67aae4aaf1081524",
        "name": "ROPECUTTER",
        "symbol": "ROPEC",
        "deployer": "0x197cd85d7065c7145ecdee8eb122191a22fd7b52",
        "block": 136269780,
        "ts": "2026-12-12T10:50:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x54668bcaefd1db3e7e8a5d8372e42f9d1a56fbe5",
        "name": "SPIRIT ALLEY",
        "symbol": "SPA",
        "deployer": "0xdc6bc9f5bad8dd013830c04a067635a891144733",
        "block": 136269780,
        "ts": "2026-12-12T10:50:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8c352279f7572f6ac181df84bae0169b28b00087",
        "name": "Everything's Gonna Work Out",
        "symbol": "EGWO",
        "deployer": "0x000ece0e598f89c0c567f652e2ab48d6edac7bf6",
        "block": 136269407,
        "ts": "2026-12-12T10:50:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x43883377966135d11bbed8bfa03a4117fdae43cd",
        "name": "Nogada rk1_11 1212",
        "symbol": "NGT",
        "deployer": "0x9b3f650b3efa97d622cb9eab52a61d2c2cdbc825",
        "block": 136269304,
        "ts": "2026-12-12T10:50:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x75f5dcc7563d7c588b1530d3eb737d6cbe215bfe",
        "name": "Tehter",
        "symbol": "ՍᲽᎠT‍",
        "deployer": "0x4a1ff6f79783d20a54810ce8c826e2d560e454f7",
        "block": 136269247,
        "ts": "2026-12-12T10:49:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc8da473ac83ed71d1715264976c3ef422b73ed1d",
        "name": "Ramses Volatile - r33/fBOMB on Robinhood💥",
        "symbol": "Volatile - r33/fBOMB on Robinhood💥",
        "deployer": "0xcbeb24e8fc568001e83430ec4929ce56b29ba9a2",
        "block": 136269211,
        "ts": "2026-12-12T10:49:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5cdefb8e47250da33a4d3b23b758a40d490daee0",
        "name": "Jingi Trade",
        "symbol": "JINGI",
        "deployer": "0x7851b45bcdab91d34bcc55ea14026d038230b39a",
        "block": 136268734,
        "ts": "2026-12-12T10:48:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0dc1d35928255982361de1e4c2f46076b9fbcf57",
        "name": "AGENTROPIC",
        "symbol": "AGENTROPIC",
        "deployer": "0x7c5aabd2764e64e8b0c06d848e9ed300da7b9b5c",
        "block": 136268633,
        "ts": "2026-12-12T10:48:39.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8b3cc54ed52d4b59c7cf1c6ec8589d9ba9487777",
        "name": "FALQON",
        "symbol": "FALQON",
        "deployer": "0x0842dea3b43da5fdc03a44b1aa6442c2726b686e",
        "block": 136268466,
        "ts": "2026-12-12T10:48:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8b12b8af8fc09797983f2389f8f61f5dbc2c10fa",
        "name": "DOGE",
        "symbol": "DOGE",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 136268376,
        "ts": "2026-12-12T10:48:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x38c0fb6e913ef5d7205713a2de1618bb7446cbe3",
        "name": "King monkey",
        "symbol": "King",
        "deployer": "0xdce6fb43fd27d6ae88041477e0dd23d244adefac",
        "block": 136268341,
        "ts": "2026-12-12T10:48:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd36dc4e316f9e4c903c82058e9502ebf3edae1cc",
        "name": "drop42",
        "symbol": "drop42",
        "deployer": "0xa55ef8a7d2f4979f7bc166dc09dd851a644c9a37",
        "block": 136268031,
        "ts": "2026-12-12T10:47:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe8a372e54474d6f4d9f1579fccbfb2240bcffc85",
        "name": "FullRange-SPRINK-USDG-100000-0",
        "symbol": "FullRange-SPRINK-USDG-100000-0",
        "deployer": "0xae5f7352f9d76951d96e1fefb8c1bac45ea58e18",
        "block": 136267833,
        "ts": "2026-12-12T10:47:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3d342a3c191f305e4b68f719c03cc54acc71ae7c",
        "name": "BOBs",
        "symbol": "BOBs",
        "deployer": "0x2cf7c4e016d86ceb949a23b9e2a17825ba140284",
        "block": 136267810,
        "ts": "2026-12-12T10:46:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa949d4b0280eda476989faa01b872283f03feefd",
        "name": "Tickrove",
        "symbol": "TICKROVE",
        "deployer": "0x6801eeab25a6a515d9fa6f16d173db78c77c1b34",
        "block": 136267808,
        "ts": "2026-12-12T10:46:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9d940137d23ffb507edfe9ad550363e7c7f51e18",
        "name": "Elon The Caveman",
        "symbol": "CAVEMAN",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 136267685,
        "ts": "2026-12-12T10:46:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1b5169f2fe63492d7892c0578cd75e0be787f1c1",
        "name": "Canna Sapiens",
        "symbol": "CS",
        "deployer": "0x06c5a22a328f67b4d295e30fdc2cb7a4e88fac00",
        "block": 136267307,
        "ts": "2026-12-12T10:45:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x41de68259755a7d723b28621871ba4ae7605dcbd",
        "name": "Theta Wheel QQQ/USDG - 750",
        "symbol": "thW-QQQ-750",
        "deployer": "0x4a4c7c5549359b9fff0137bb3ec4d48c4aa79cc7",
        "block": 136266970,
        "ts": "2026-12-12T10:45:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9f8548f573246415b00233869953ec79a8635acf",
        "name": "Theta Wheel QQQ/USDG - 720",
        "symbol": "thW-QQQ-720",
        "deployer": "0x4a4c7c5549359b9fff0137bb3ec4d48c4aa79cc7",
        "block": 136266907,
        "ts": "2026-12-12T10:45:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1aa89c4ab9884cb65b759a3cc3a1690744d687a6",
        "name": "Liquid Wrapped veTOPAZ",
        "symbol": "xTOPAZ",
        "deployer": "0x73a063c96b5d67863deaa7b163207e769a7c2cee",
        "block": 136266880,
        "ts": "2026-12-12T10:45:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x69c70477980f90155453416ea552523b8c30005b",
        "name": "Adekaleguada",
        "symbol": "ADEKALEGUA",
        "deployer": "0x7c5aabd2764e64e8b0c06d848e9ed300da7b9b5c",
        "block": 136266816,
        "ts": "2026-12-12T10:44:58.000Z",
        "ts_exact": true,
        "direct": true
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
