/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2027-01-01T12:37:07.000Z",
    "opened_at": "2027-01-01T11:37:07.000Z",
    "window_hours": 1,
    "head_block": 151122136,
    "start_block": 151098836,
    "blocks_scanned": 23300,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 190,
    "unnamed_contracts": 3,
    "via_factory": 188,
    "no_receipt": 0,
    "candidates": 193,
    "mint_events": 4654,
    "deployers": 123,
    "roots": 284,
    "cleared_multiple": 194,
    "failed_gates": 193,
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
      "self"
    ],
    "top": {
      "root": "self",
      "launches": 6,
      "deployers": 6,
      "baseline_share": 0.0004,
      "multiple": 78.9,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "self",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 78.9,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "uniswap",
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0509,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "uniswap: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "obtc",
        "launches": 7,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 92.1,
        "state": "THIN",
        "reason": "obtc: 5 deployers < 6 required"
      },
      {
        "root": "uni",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0424,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "uni: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0203,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "usdg: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "borrowable",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 7.8,
        "state": "THIN",
        "reason": "borrowable: 4 launches < 5 required"
      },
      {
        "root": "lend",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 7.8,
        "state": "THIN",
        "reason": "lend: 4 launches < 5 required"
      },
      {
        "root": "flock",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0032,
        "multiple": 6.6,
        "state": "THIN",
        "reason": "flock: 4 launches < 5 required"
      },
      {
        "root": "bucket",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0036,
        "multiple": 5.8,
        "state": "BELOW",
        "reason": "bucket: 5.8x over baseline < 6.0x required"
      },
      {
        "root": "giga",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0041,
        "multiple": 5.1,
        "state": "BELOW",
        "reason": "giga: 5.1x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "aero: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "amm",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0062,
        "multiple": 3.4,
        "state": "BELOW",
        "reason": "amm: 3.4x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0083,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "volatile: 2.5x over baseline < 6.0x required"
      },
      {
        "root": "defence",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 39.5,
        "state": "THIN",
        "reason": "defence: 3 launches < 5 required"
      },
      {
        "root": "osai",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 39.5,
        "state": "THIN",
        "reason": "osai: 3 launches < 5 required"
      },
      {
        "root": "splitter",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 39.5,
        "state": "THIN",
        "reason": "splitter: 3 launches < 5 required"
      },
      {
        "root": "ssp",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 39.5,
        "state": "THIN",
        "reason": "ssp: 3 launches < 5 required"
      },
      {
        "root": "year",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 39.5,
        "state": "THIN",
        "reason": "year: 3 launches < 5 required"
      },
      {
        "root": "project",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0024,
        "multiple": 6.6,
        "state": "THIN",
        "reason": "project: 3 launches < 5 required"
      },
      {
        "root": "counterparty",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "counterparty: 2.9x over baseline < 6.0x required"
      },
      {
        "root": "predictor",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "predictor: 2.9x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "weth: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.013,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "cat: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0167,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "positions: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0201,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "nft: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0513,
        "multiple": 0.3,
        "state": "BELOW",
        "reason": "robinhood: 0.3x over baseline < 6.0x required"
      },
      {
        "root": "cd",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 26.3,
        "state": "THIN",
        "reason": "cd: 2 launches < 5 required"
      },
      {
        "root": "dex",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.3,
        "state": "THIN",
        "reason": "dex: 2 launches < 5 required"
      },
      {
        "root": "ewe",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.3,
        "state": "THIN",
        "reason": "ewe: 2 launches < 5 required"
      },
      {
        "root": "fd",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 26.3,
        "state": "THIN",
        "reason": "fd: 2 launches < 5 required"
      },
      {
        "root": "growing",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.3,
        "state": "THIN",
        "reason": "growing: 2 launches < 5 required"
      },
      {
        "root": "happy",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.3,
        "state": "THIN",
        "reason": "happy: 2 launches < 5 required"
      },
      {
        "root": "helper",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.3,
        "state": "THIN",
        "reason": "helper: 2 launches < 5 required"
      },
      {
        "root": "hydra",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.3,
        "state": "THIN",
        "reason": "hydra: 2 launches < 5 required"
      },
      {
        "root": "lernaean",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.3,
        "state": "THIN",
        "reason": "lernaean: 2 launches < 5 required"
      },
      {
        "root": "lifeboat",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.3,
        "state": "THIN",
        "reason": "lifeboat: 2 launches < 5 required"
      },
      {
        "root": "lista",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 26.3,
        "state": "THIN",
        "reason": "lista: 2 launches < 5 required"
      },
      {
        "root": "mold",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.3,
        "state": "THIN",
        "reason": "mold: 2 launches < 5 required"
      },
      {
        "root": "mutant",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.3,
        "state": "THIN",
        "reason": "mutant: 2 launches < 5 required"
      },
      {
        "root": "pip",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.3,
        "state": "THIN",
        "reason": "pip: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x09370fe62eab3ff223d8cc42c537e83cb9e3c118",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x767b82f646a320ae35c7dab729de622cbc2e85a9",
        "block": 151122120,
        "ts": "2027-01-01T12:37:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xeaf5f91540f43efcc546fd1d47a3ac1b8e3b1b2d",
        "name": "Vitamin B",
        "symbol": "B",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 151122008,
        "ts": "2027-01-01T12:36:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2e140e685bbc20621c6030ea8d1515d8139aa463",
        "name": "OSAI Defence",
        "symbol": "OSAI",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 151121736,
        "ts": "2027-01-01T12:36:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x88e6f07289e1c02bbae67c15afce5fd870607e13",
        "name": "jokerlaugh",
        "symbol": "JKL",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 151121346,
        "ts": "2027-01-01T12:35:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcf2ac1843a7b9b8f6d3d80325bd835b3c92efb69",
        "name": "nova popstar",
        "symbol": "NOVA",
        "deployer": "0x767b82f646a320ae35c7dab729de622cbc2e85a9",
        "block": 151121209,
        "ts": "2027-01-01T12:34:37.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xaf2c73a1edc5730ec0274da3d15fd5f29e8a9e10",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xc4ed2e48c60141b88d3385081db45e2137040e51",
        "block": 151120755,
        "ts": "2027-01-01T12:33:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x36a3631ef84b058b54c702e1c699388f59cf7777",
        "name": "Pip",
        "symbol": "PIP",
        "deployer": "0xb043b10cc3a04187e146332bf9bdfa9f1c1ccae7",
        "block": 151120562,
        "ts": "2027-01-01T12:32:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3a637723bd9dda306ebf045deed749474c760087",
        "name": "Self-Splitter Protocol",
        "symbol": "SSP",
        "deployer": "0x975472687dafa559792952705f02e1d2e22756c2",
        "block": 151120534,
        "ts": "2027-01-01T12:32:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb8a2c94e955e008c5b379a390649ff5b0e90eda3",
        "name": "Pip",
        "symbol": "PIP",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 151120394,
        "ts": "2027-01-01T12:32:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6057a41d72d1eb0d285159fad82aeb46ef29e890",
        "name": "Meynord Labs",
        "symbol": "MOD",
        "deployer": "0xc5f93f5aeb99757417d3f95a96e0efc8ef9cbfd8",
        "block": 151120331,
        "ts": "2027-01-01T12:32:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xadbf2f4a926577b416783f6680787a2c3bb82f4e",
        "name": "Cosmizzu",
        "symbol": "Cosmizzu",
        "deployer": "0x9f1e4ec7dc5a949e11aeea851ed7c79b28373aed",
        "block": 151120317,
        "ts": "2027-01-01T12:32:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3791d0ed99da172845ec5cfdb3540a59bbb2d121",
        "name": "Tuna Vault",
        "symbol": "TUNA",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 151120117,
        "ts": "2027-01-01T12:31:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb9df918b087c8c5b66f4c33e5914bc78a1811e18",
        "name": "Aster",
        "symbol": "ASTER",
        "deployer": "0xaa3a85fdf25f418e982bf97f50694615cc2a8d98",
        "block": 151119935,
        "ts": "2027-01-01T12:31:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1bcde9c9be7fb416eb48bba25bed46a3f9c57777",
        "name": "Callout Oriented Replicator",
        "symbol": "COR",
        "deployer": "0xb043b10cc3a04187e146332bf9bdfa9f1c1ccae7",
        "block": 151119681,
        "ts": "2027-01-01T12:30:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf7f82a55a5733e2f1b55457bc383aa1059676d86",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xc7b69b87c63dc5cc20d7341bd8af62ff80dc360c",
        "block": 151119641,
        "ts": "2027-01-01T12:30:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x803b4ff6234224b14b89d97b859863d0c528b5a7",
        "name": "DIVIDEND_TRACKER",
        "symbol": "DIVIDEND_TRACKER",
        "deployer": "0x229cebdf3f785d66c8fdbe0fa55ab207e7be2231",
        "block": 151119633,
        "ts": "2027-01-01T12:30:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x20c3e182e857832494d5f17d0d2d111e34445cac",
        "name": "Shaded Monke Club",
        "symbol": "SMC",
        "deployer": "0x3bd4b7cfdb96be80d6386bca9508ae906b4fffe6",
        "block": 151119596,
        "ts": "2027-01-01T12:30:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x94aa5200d9a1df6ac868560827d8fe051869e296",
        "name": "Robinhood Mutant Ghost",
        "symbol": "RMG",
        "deployer": "0x5e9d9972ec6d425e16d5a514a76e3d52db1f2f97",
        "block": 151118963,
        "ts": "2027-01-01T12:28:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x108242e64e076af8a3d9c406a25fd3b0d7177777",
        "name": "OSAI Defence",
        "symbol": "OSAI",
        "deployer": "0xb043b10cc3a04187e146332bf9bdfa9f1c1ccae7",
        "block": 151118893,
        "ts": "2027-01-01T12:28:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf49f200f8bfc1920f82b9068d5fdfc9dee887777",
        "name": "Psyop Cat",
        "symbol": "PCAT",
        "deployer": "0xb02804a21a01d37389e259d6a4be3339384d7e2e",
        "block": 151118636,
        "ts": "2027-01-01T12:27:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xffd8292ab3c9170f88735849f9a5dfe8384a7777",
        "name": "Psyop Cat",
        "symbol": "PCAT",
        "deployer": "0xad88592f89673c3c4a60bf07bd612c9da57b7eaf",
        "block": 151118580,
        "ts": "2027-01-01T12:27:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xeb80d2a6f3a5c540e57904595cae7271dc9de6dc",
        "name": "Self-Splitter Protocol",
        "symbol": "SSP",
        "deployer": "0x1c6164465036c71e6c68d83343f9910d32c2e910",
        "block": 151118565,
        "ts": "2027-01-01T12:27:47.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x3ad512f170c481dd5031e65157969c074f18d80a",
        "name": "The 5th Companion by WFit",
        "symbol": "The 5th Companion",
        "deployer": "0xb2e347ef47fbfad6220c6a55e7ed0955db50d1a7",
        "block": 151118513,
        "ts": "2027-01-01T12:27:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0cf36598d612e86c6606405088a175ce68eb1e18",
        "name": "OSAI Defence",
        "symbol": "OSAI",
        "deployer": "0xc4579084357b052099767e7186456cba5e413e45",
        "block": 151118488,
        "ts": "2027-01-01T12:27:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdaea543040f70111517fe13bb2376041b88c7777",
        "name": "Oblit",
        "symbol": "OBLIT",
        "deployer": "0xb043b10cc3a04187e146332bf9bdfa9f1c1ccae7",
        "block": 151118118,
        "ts": "2027-01-01T12:26:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x53ffeff3001f415c6ae6f0b84bdbd63e84efffac",
        "name": "Mutant Bats",
        "symbol": "MUTB",
        "deployer": "0xb38a349d6379be68a65f13945cbaab83cb081e08",
        "block": 151117868,
        "ts": "2027-01-01T12:26:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5fc5360d0400a0fd4f2af552add042d716f1d168",
        "name": "Global Dollar",
        "symbol": "USDG",
        "deployer": "0xcf96d0232cefb7b9476ba37b3b698875a796e80f",
        "block": 151117685,
        "ts": "2027-01-01T12:25:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcdd098576c0868d9bfadc37bb4db67f3a09d1e18",
        "name": "Kill The Sky",
        "symbol": "KTS",
        "deployer": "0x6ab98966641f6c9a5d4c3c5d0c558218d0469cd6",
        "block": 151117549,
        "ts": "2027-01-01T12:25:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa5a7327352d2b423189b49adc6e2c07c8688f837",
        "name": "zPass",
        "symbol": "ZPASS",
        "deployer": "0x877024f0b1864913175b17da2268d1816cd27a50",
        "block": 151117312,
        "ts": "2027-01-01T12:24:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x88b382858e48d95f5b994ca0d1504e54e6e77777",
        "name": "Ser",
        "symbol": "SER",
        "deployer": "0xb043b10cc3a04187e146332bf9bdfa9f1c1ccae7",
        "block": 151117260,
        "ts": "2027-01-01T12:24:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x24716244f0bb0327d572a64521bce8f163949f79",
        "name": "ser",
        "symbol": "SER",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 151117211,
        "ts": "2027-01-01T12:24:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfab9b6df2f130eeabf6b3959daae739efd5170a0",
        "name": "BTC 2027-01-08 49000 P",
        "symbol": "oBTC-20270108-49000P",
        "deployer": "0x4a438c7c4052209b71cc403f28b9976300bffbbe",
        "block": 151117007,
        "ts": "2027-01-01T12:24:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x056408c2d9e471b166683999b22797aaae2e0187",
        "name": "BTC 2027-01-08 49000 C",
        "symbol": "oBTC-20270108-49000C",
        "deployer": "0x9efc87801ffb0b27766d6c568e3c0d76bd59d605",
        "block": 151116939,
        "ts": "2027-01-01T12:23:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1676ff742a7c0c00bb03585a8a80eceb6406d1e6",
        "name": "Worthless Coin",
        "symbol": "WORTHLESS",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 151116884,
        "ts": "2027-01-01T12:23:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1fe0967b05606f636a1f0e2bd83143f96061461d",
        "name": "Roeh",
        "symbol": "ROEH",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 151116790,
        "ts": "2027-01-01T12:23:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbeb810c387dedcf905a5cbe710dac84db029561d",
        "name": "Cosmo",
        "symbol": "COSMO",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 151116736,
        "ts": "2027-01-01T12:23:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1e1947fc8abac8fe43b22fa2f7d5c5744ee6683b",
        "name": "Giga Volatile AMM - WETH/WSM",
        "symbol": "GIGA-vAMM-WETH/WSM",
        "deployer": "0x6abea5f14cae772a23f81462d532cb1ad4b7642a",
        "block": 151116699,
        "ts": "2027-01-01T12:23:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1c92485a9e25f382741084b463332b20d88287bc",
        "name": "Flock Lend Borrowable",
        "symbol": "bFLOCK",
        "deployer": "0xe808f3cf00ee276804d0685d20ae67d5cd320eca",
        "block": 151116675,
        "ts": "2027-01-01T12:23:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8705292533c47133ba496cb2053d0aa8cc5e82af",
        "name": "Ravenhood Isolated WETH Lending Vault (WETH/UP)",
        "symbol": "rvhiWETH",
        "deployer": "0xe808f3cf00ee276804d0685d20ae67d5cd320eca",
        "block": 151116675,
        "ts": "2027-01-01T12:23:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa21ceb4cf145a87760bc96619e03bc3e83f29d92",
        "name": "Flock Lend Borrowable",
        "symbol": "bFLOCK",
        "deployer": "0xe808f3cf00ee276804d0685d20ae67d5cd320eca",
        "block": 151116675,
        "ts": "2027-01-01T12:23:13.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
