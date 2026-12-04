/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-04T09:49:12.000Z",
    "opened_at": "2026-12-04T08:49:12.000Z",
    "window_hours": 1,
    "head_block": 129728757,
    "start_block": 129694522,
    "blocks_scanned": 34235,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 219,
    "unnamed_contracts": 12,
    "via_factory": 216,
    "no_receipt": 0,
    "candidates": 231,
    "mint_events": 11944,
    "deployers": 168,
    "roots": 296,
    "cleared_multiple": 190,
    "failed_gates": 182,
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
      "jesus-did",
      "pois",
      "quantum-bitcoin-proof",
      "si-simulation"
    ],
    "top": {
      "root": "pois",
      "launches": 14,
      "deployers": 14,
      "baseline_share": 0.0004,
      "multiple": 159.8,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "pois",
        "launches": 14,
        "deployers": 14,
        "baseline_share": 0.0004,
        "multiple": 159.8,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "jesus",
        "launches": 11,
        "deployers": 11,
        "baseline_share": 0.0004,
        "multiple": 125.6,
        "state": "MERGED",
        "reason": "jesus + did co-occur 82%, merged to jesus-did"
      },
      {
        "root": "did",
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0004,
        "multiple": 102.7,
        "state": "MERGED",
        "reason": "jesus + did co-occur 82%, merged to jesus-did"
      },
      {
        "root": "quantum",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0014,
        "multiple": 26.1,
        "state": "MERGED",
        "reason": "quantum + bitcoin co-occur 86%, merged to quantum-bitcoin-proof"
      },
      {
        "root": "si",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0019,
        "multiple": 16.8,
        "state": "MERGED",
        "reason": "si + simulation co-occur 86%, merged to si-simulation"
      },
      {
        "root": "bitcoin",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.003,
        "multiple": 10.7,
        "state": "MERGED",
        "reason": "quantum + bitcoin co-occur 86%, merged to quantum-bitcoin-proof"
      },
      {
        "root": "simulation",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 68.5,
        "state": "MERGED",
        "reason": "si + simulation co-occur 86%, merged to si-simulation"
      },
      {
        "root": "proof",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0008,
        "multiple": 34.2,
        "state": "MERGED",
        "reason": "quantum + bitcoin co-occur 86%, merged to quantum-bitcoin-proof"
      },
      {
        "root": "usdg",
        "launches": 20,
        "deployers": 12,
        "baseline_share": 0.0203,
        "multiple": 4.5,
        "state": "BELOW",
        "reason": "usdg: 4.5x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 18,
        "deployers": 13,
        "baseline_share": 0.0509,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "uniswap: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 16,
        "deployers": 11,
        "baseline_share": 0.0424,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "uni: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 11,
        "deployers": 5,
        "baseline_share": 0.0513,
        "multiple": 1,
        "state": "BELOW",
        "reason": "robinhood: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "chop",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0041,
        "multiple": 6.7,
        "state": "THIN",
        "reason": "chop: 5 deployers < 6 required"
      },
      {
        "root": "speter",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 45.7,
        "state": "THIN",
        "reason": "speter: 4 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 7.3,
        "state": "THIN",
        "reason": "brownfi: 4 launches < 5 required"
      },
      {
        "root": "bf",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0027,
        "multiple": 6.8,
        "state": "THIN",
        "reason": "bf: 4 launches < 5 required"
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
        "root": "nft",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0201,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "nft: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "promised",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 34.2,
        "state": "THIN",
        "reason": "promised: 3 launches < 5 required"
      },
      {
        "root": "cats",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 27.4,
        "state": "THIN",
        "reason": "cats: 3 launches < 5 required"
      },
      {
        "root": "game",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 27.4,
        "state": "THIN",
        "reason": "game: 3 launches < 5 required"
      },
      {
        "root": "bond",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 17.1,
        "state": "THIN",
        "reason": "bond: 3 launches < 5 required"
      },
      {
        "root": "alandale",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0032,
        "multiple": 4.3,
        "state": "BELOW",
        "reason": "alandale: 4.3x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0069,
        "multiple": 2,
        "state": "BELOW",
        "reason": "staked: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "collection",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "collection: 2 launches < 5 required"
      },
      {
        "root": "eggs",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "eggs: 2 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "ghood: 2 launches < 5 required"
      },
      {
        "root": "ibex",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "ibex: 2 launches < 5 required"
      },
      {
        "root": "qtimeline",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "qtimeline: 2 launches < 5 required"
      },
      {
        "root": "return",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "return: 2 launches < 5 required"
      },
      {
        "root": "rj",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "rj: 2 launches < 5 required"
      },
      {
        "root": "singularity",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.8,
        "state": "THIN",
        "reason": "singularity: 2 launches < 5 required"
      },
      {
        "root": "technology",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.001,
        "multiple": 9.1,
        "state": "THIN",
        "reason": "technology: 2 launches < 5 required"
      },
      {
        "root": "stray",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0011,
        "multiple": 8.3,
        "state": "THIN",
        "reason": "stray: 2 launches < 5 required"
      },
      {
        "root": "class",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0012,
        "multiple": 7.6,
        "state": "THIN",
        "reason": "class: 2 launches < 5 required"
      },
      {
        "root": "robin",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0017,
        "multiple": 5.4,
        "state": "BELOW",
        "reason": "robin: 5.4x over baseline < 6.0x required"
      },
      {
        "root": "technologies",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0019,
        "multiple": 4.8,
        "state": "BELOW",
        "reason": "technologies: 4.8x over baseline < 6.0x required"
      },
      {
        "root": "ishares",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.002,
        "multiple": 4.6,
        "state": "BELOW",
        "reason": "ishares: 4.6x over baseline < 6.0x required"
      },
      {
        "root": "crypto",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0022,
        "multiple": 4.2,
        "state": "BELOW",
        "reason": "crypto: 4.2x over baseline < 6.0x required"
      },
      {
        "root": "index",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0026,
        "multiple": 3.5,
        "state": "BELOW",
        "reason": "index: 3.5x over baseline < 6.0x required"
      }
    ],
    "recent": [
      {
        "address": "0xdb1e273537663a8b619d2a9ff9c73151b1d45062",
        "name": "Bangercoin",
        "symbol": "BANGER",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 129728624,
        "ts": "2026-12-04T09:48:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7d67fcfe813c471e20277370bd9649a37c400087",
        "name": "Keyboard Inu",
        "symbol": "KEYINU",
        "deployer": "0x34800796b9af08ff48370c1023601d0597f3b431",
        "block": 129728546,
        "ts": "2026-12-04T09:48:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5141554e777d3470ce4b1212108ee533e466cb06",
        "name": "SANTAMOON",
        "symbol": "SXM",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 129728342,
        "ts": "2026-12-04T09:48:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x66c0ed83d7490d1f620f493ed32245b3ffc27777",
        "name": "Pois",
        "symbol": "Pois",
        "deployer": "0xa1d12581484a434a493a7b05a7dc80f59ee1d38d",
        "block": 129728239,
        "ts": "2026-12-04T09:48:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf928b932ba6fd4e45ecd29df8a7d646c6f115bf8",
        "name": "Pois House",
        "symbol": "POISHOUSE",
        "deployer": "0x09313395abf71272b31f9070bed1e93aa81ebfe3",
        "block": 129728154,
        "ts": "2026-12-04T09:48:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa2d34cccee6593bb3bd9ff9c2684c92743197a5f",
        "name": "Compute Accelerationism",
        "symbol": "CA",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 129727854,
        "ts": "2026-12-04T09:47:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1991edc4bfc932468d177d30208fd4ca2211ae94",
        "name": "So Did Jesus",
        "symbol": "JESUS",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 129727359,
        "ts": "2026-12-04T09:46:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x55ef3220c0cc1ffd85ba958a61536a6852e780f6",
        "name": "JEET",
        "symbol": "JEET",
        "deployer": "0x53c770db9cc0b56c26fc6f4f71923138fecc25d4",
        "block": 129727269,
        "ts": "2026-12-04T09:46:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x411efb0e7f985935daec3d4c3ebaea0d0ad7d89f",
        "name": "iShares Silver Trust • Robinhood Token",
        "symbol": "SLV",
        "deployer": "0x2b94105fff37630f98e1f24811dad588fc5c3a87",
        "block": 129727220,
        "ts": "2026-12-04T09:46:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2423a2c13803a3cc36e87bb6f20a55545e2a01d9",
        "name": "TEARDROPS",
        "symbol": "TEARDROPS",
        "deployer": "0x48477b50818b75f4b4a5c86d5fcbb35d3c0fb14d",
        "block": 129725806,
        "ts": "2026-12-04T09:43:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd04d8f42f5a0d04b77f7806171400839f9701f9a",
        "name": "Chrome Squirrel",
        "symbol": "CHRM",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 129725361,
        "ts": "2026-12-04T09:43:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1c7dddc2fa9bec0549fcdeabcfebd37452d2cdcb",
        "name": "Overcall Channel",
        "symbol": "OCCH",
        "deployer": "0x8c2d16de83a06dac78c26e85fc3e3159a10f1ff6",
        "block": 129725076,
        "ts": "2026-12-04T09:42:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xce3a83ab43c3235e2d500aaa7654a092f013004f",
        "name": "stnkCAT",
        "symbol": "STNCAT",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 129724526,
        "ts": "2026-12-04T09:41:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7f8852bc1210102f7df7ada6c723a929ec78a14d",
        "name": "Pois",
        "symbol": "Pois",
        "deployer": "0x6bb50c28704ecfedbecaf5b7376d757ba3626016",
        "block": 129724501,
        "ts": "2026-12-04T09:41:37.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x87086329b677c94df4da5dfe9a8da90c73c535bf",
        "name": "Volatile AMM - UP/USDG",
        "symbol": "vAMM-UP/USDG",
        "deployer": "0x4da6fa436965c02fd72088e95eb84038ebc299aa",
        "block": 129724473,
        "ts": "2026-12-04T09:41:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3c5edcdd163afb2c0fb21f99bc6558e616360066",
        "name": "Cerulyn",
        "symbol": "CER",
        "deployer": "0x235cd6b1b54563b3b86e20613609dee66a16b077",
        "block": 129724411,
        "ts": "2026-12-04T09:41:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcd28061ada342202b109dffb983ad592cae88da7",
        "name": "Basalt Fund",
        "symbol": "BSLT",
        "deployer": "0x8f94a9f83855184c1dbd4a8090b0d7ef1ec84aea",
        "block": 129724124,
        "ts": "2026-12-04T09:40:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd9b95dcecf21528d5e98d4167ebd30eb5fd1666f",
        "name": "Cow Alandale Robinhood WETH-SPY",
        "symbol": "cowAlandaleRobinhoodWETH-SPY",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 129724114,
        "ts": "2026-12-04T09:40:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2fc28a2c2c8878ed084505b5ff840b17e6acf87f",
        "name": "Reward Cow Alandale Robinhood WETH-SPY",
        "symbol": "rcowAlandaleRobinhoodWETH-SPY",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 129724114,
        "ts": "2026-12-04T09:40:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1d11f0496982706c5e14a514d4e79f2e6bde4516",
        "name": "Trump Media & Technology Group • Robinhood Token",
        "symbol": "DJT",
        "deployer": "0x2b94105fff37630f98e1f24811dad588fc5c3a87",
        "block": 129724041,
        "ts": "2026-12-04T09:40:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5b69f1e127cb8cbe0b3880e8c1411185ae719e37",
        "name": "Heeshilio",
        "symbol": "HEESH",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 129723995,
        "ts": "2026-12-04T09:40:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7080d8b492858e0c6ee5dec25204a0857ce50087",
        "name": "Red Inu",
        "symbol": "RI",
        "deployer": "0x000ece0e598f89c0c567f652e2ab48d6edac7bf6",
        "block": 129723819,
        "ts": "2026-12-04T09:40:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1759434c8343d3d07c81bbcd2b4b3494cd6b4285",
        "name": "Hood Club",
        "symbol": "HOODCLUB",
        "deployer": "0xce54f65abb8b61b83c14cbe97de97fce75bbf556",
        "block": 129723358,
        "ts": "2026-12-04T09:39:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xce2ba9160ea833512a66a4ea788f7829642bdefc",
        "name": "Chickens By EGGS",
        "symbol": "EGGS",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 129723358,
        "ts": "2026-12-04T09:39:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa79f5775b0b49e51202c48ddf03f380faa96f641",
        "name": "Giga Positions",
        "symbol": "GIGA-POS",
        "deployer": "0xf96d102b0a213fc5d72e24c1454ab8652529bee4",
        "block": 129723204,
        "ts": "2026-12-04T09:39:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xccb7883f33ed8bd828a5439c2ae8b6ea0df807ea",
        "name": "Cyfrin Audit",
        "symbol": "CYFRIN",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 129723184,
        "ts": "2026-12-04T09:39:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xccee82fe024c36fa15e1005ede3e9e4787e23d09",
        "name": "Hims & Hers Health • Robinhood Token",
        "symbol": "HIMS",
        "deployer": "0x2b94105fff37630f98e1f24811dad588fc5c3a87",
        "block": 129722701,
        "ts": "2026-12-04T09:38:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x322f0929c4625ed5bad873c95208d54e1c003b2d",
        "name": "Tesla • Robinhood Token",
        "symbol": "TSLA",
        "deployer": "0x2b94105fff37630f98e1f24811dad588fc5c3a87",
        "block": 129722678,
        "ts": "2026-12-04T09:38:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1c62416f8bffac46dd3126ddb4488d3814987777",
        "name": "Pois",
        "symbol": "Pois",
        "deployer": "0x7d2e8728a878edbb591ff7f08f74468d4d739660",
        "block": 129722615,
        "ts": "2026-12-04T09:38:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7db45426000da6fd0b66a09ab5636c879f2548e1",
        "name": "Speter",
        "symbol": "Speter",
        "deployer": "0x10b4f50e94beb3012966d967e308035ed29474d5",
        "block": 129722548,
        "ts": "2026-12-04T09:38:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbbb6c29bcc3a1028a2b54310df73f4f7a3bcb373",
        "name": "Anthropic, PBC Class A Common Stock • Robinhood Token",
        "symbol": "ANT",
        "deployer": "0x2b94105fff37630f98e1f24811dad588fc5c3a87",
        "block": 129720944,
        "ts": "2026-12-04T09:35:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4231743b8b3772b8c772a05b77a13a89bf726c98",
        "name": "Chop VRAX",
        "symbol": "chVRAX",
        "deployer": "0xcb1d4eaf08f6a2cfde8d666abf1204c0ba05a455",
        "block": 129720903,
        "ts": "2026-12-04T09:35:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x49fcb0d629fafcffb8c93fa06e3cf47d0176d718",
        "name": "Index Basket FA",
        "symbol": "IB-FA",
        "deployer": "0x19e5bc1b78b720971438b965ac70939fcdde4d84",
        "block": 129720476,
        "ts": "2026-12-04T09:34:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x026df18fbd2a7639089d0a16293383ec687a5ca1",
        "name": "Longbow Core USDG",
        "symbol": "lbcoreUSDG",
        "deployer": "0xf0031c5f57502724ef205bfe216468bec78e68e2",
        "block": 129720448,
        "ts": "2026-12-04T09:34:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x568d3f6369a3fc349b07082233ef43809e421d57",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x0a3f449a023741bd594ed94088abb4f2bfdd2b52",
        "block": 129720157,
        "ts": "2026-12-04T09:34:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2f3b8b046272fe6533d25e373dc8256a8c6ebe37",
        "name": "Singularity",
        "symbol": "Singularity",
        "deployer": "0x0a3f449a023741bd594ed94088abb4f2bfdd2b52",
        "block": 129720034,
        "ts": "2026-12-04T09:33:48.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xe7f510023a5068a19881bb286a177a943bf91e18",
        "name": "asscoin",
        "symbol": "ASSCOIN",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 129719442,
        "ts": "2026-12-04T09:32:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x126c7d7762813ad647a9d0f599c3602d418f529e",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x5dc851090bbd75a9fc917b6e9fd34794447887ea",
        "block": 129719384,
        "ts": "2026-12-04T09:32:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xccdb46c737ce3959be24f887e51dc8b49ff47777",
        "name": "blindbench",
        "symbol": "Blindbench",
        "deployer": "0xbbe076844ad4d976806a346e82bdb380b53d5f24",
        "block": 129719342,
        "ts": "2026-12-04T09:32:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x690af42ce76571f68e58e1090e1e3eb7baf48ef6",
        "name": "The Return Collection",
        "symbol": "RETURNNFT",
        "deployer": "0x087ca506d00e0076fbd3aab5b811501d0505d438",
        "block": 129719063,
        "ts": "2026-12-04T09:32:04.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
