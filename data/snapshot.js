/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-19T20:19:21.000Z",
    "opened_at": "2026-12-19T19:19:21.000Z",
    "window_hours": 1,
    "head_block": 142142688,
    "start_block": 142113467,
    "blocks_scanned": 29221,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 255,
    "unnamed_contracts": 7,
    "via_factory": 234,
    "no_receipt": 0,
    "candidates": 262,
    "mint_events": 10825,
    "deployers": 168,
    "roots": 378,
    "cleared_multiple": 281,
    "failed_gates": 279,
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
      "effective-optimism"
    ],
    "top": null,
    "rows": [
      {
        "root": "effective",
        "launches": 16,
        "deployers": 16,
        "baseline_share": 0.0004,
        "multiple": 156.9,
        "state": "MERGED",
        "reason": "effective + optimism co-occur 100%, merged to effective-optimism"
      },
      {
        "root": "optimism",
        "launches": 16,
        "deployers": 16,
        "baseline_share": 0.0004,
        "multiple": 156.9,
        "state": "MERGED",
        "reason": "effective + optimism co-occur 100%, merged to effective-optimism"
      },
      {
        "root": "uniswap",
        "launches": 16,
        "deployers": 11,
        "baseline_share": 0.0509,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "uniswap: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 14,
        "deployers": 9,
        "baseline_share": 0.0424,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "uni: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0203,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "usdg: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "game",
        "launches": 7,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 54.9,
        "state": "THIN",
        "reason": "game: 1 deployers < 6 required"
      },
      {
        "root": "bond",
        "launches": 7,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 34.3,
        "state": "THIN",
        "reason": "bond: 1 deployers < 6 required"
      },
      {
        "root": "nft",
        "launches": 7,
        "deployers": 6,
        "baseline_share": 0.0201,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "nft: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "giga",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0041,
        "multiple": 5.7,
        "state": "BELOW",
        "reason": "giga: 5.7x over baseline < 6.0x required"
      },
      {
        "root": "amm",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0062,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "amm: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0083,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "volatile: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "counterparty",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "counterparty: 2.9x over baseline < 6.0x required"
      },
      {
        "root": "predictor",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "predictor: 2.9x over baseline < 6.0x required"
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
        "root": "chloe",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "chloe: 3 launches < 5 required"
      },
      {
        "root": "pixels",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "pixels: 3 launches < 5 required"
      },
      {
        "root": "pp",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "pp: 3 launches < 5 required"
      },
      {
        "root": "society",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0008,
        "multiple": 14.7,
        "state": "THIN",
        "reason": "society: 3 launches < 5 required"
      },
      {
        "root": "justice",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0022,
        "multiple": 5.3,
        "state": "BELOW",
        "reason": "justice: 5.3x over baseline < 6.0x required"
      },
      {
        "root": "vault",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0024,
        "multiple": 4.9,
        "state": "BELOW",
        "reason": "vault: 4.9x over baseline < 6.0x required"
      },
      {
        "root": "global",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0033,
        "multiple": 3.6,
        "state": "BELOW",
        "reason": "global: 3.6x over baseline < 6.0x required"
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
        "root": "ctr",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "ctr: 2.4x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0069,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "staked: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "agx",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "agx: 2 launches < 5 required"
      },
      {
        "root": "apes",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "apes: 2 launches < 5 required"
      },
      {
        "root": "bob",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "bob: 2 launches < 5 required"
      },
      {
        "root": "ca",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "ca: 2 launches < 5 required"
      },
      {
        "root": "claim",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "claim: 2 launches < 5 required"
      },
      {
        "root": "collateral",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "collateral: 2 launches < 5 required"
      },
      {
        "root": "eb",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "eb: 2 launches < 5 required"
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
        "root": "fox",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "fox: 2 launches < 5 required"
      },
      {
        "root": "froth",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "froth: 2 launches < 5 required"
      },
      {
        "root": "gage",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "gage: 2 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "ghood: 2 launches < 5 required"
      },
      {
        "root": "giving",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "giving: 2 launches < 5 required"
      },
      {
        "root": "knox",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "knox: 2 launches < 5 required"
      },
      {
        "root": "moai",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "moai: 2 launches < 5 required"
      },
      {
        "root": "overdrive",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "overdrive: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x762c0c7b64964e2a8142765c14e4fccaec2b841f",
        "name": "KaraLabsAi",
        "symbol": "KARA",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 142142642,
        "ts": "2026-12-19T20:19:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2481d913fdbda1341859ea2347834d3330b0000e",
        "name": "ERAFUN",
        "symbol": "ERA",
        "deployer": "0x4e59ac92334de60a9afd3d94a26ab273ef7a95ac",
        "block": 142142603,
        "ts": "2026-12-19T20:19:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf0f86a7b93eb0c553026ebac2d928df045cc1e18",
        "name": "Ape",
        "symbol": "APE",
        "deployer": "0xc3cace611140a47d1ed57a4a4b5fe759cc1c378d",
        "block": 142142465,
        "ts": "2026-12-19T20:18:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x86ae6ea8b30de34ccc566caae25db40e45c27777",
        "name": "ソラジロ",
        "symbol": "SORAJIRO",
        "deployer": "0x22be0787ea7621328214b466d07bf3d2f5cda2b2",
        "block": 142142443,
        "ts": "2026-12-19T20:18:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd1443582ba67b9bd7d8f336619ae3341819d1232",
        "name": "Effective Optimism",
        "symbol": "OPTIMISM",
        "deployer": "0xe578bc9606c4d00064c5f2653a00f3dbb75f1ded",
        "block": 142142357,
        "ts": "2026-12-19T20:18:41.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x3f381628ea98c235204070a4a0516127253da1a0",
        "name": "LaunchPoint",
        "symbol": "LCP",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 142142209,
        "ts": "2026-12-19T20:18:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x15eb6f9ace575a1e89e0af156124521ddb040abb",
        "name": "VEGAS Kings - Chillionaires",
        "symbol": "VEGAS Kings",
        "deployer": "0x52f02844b2a02b45a12d16b93585fa75fe985329",
        "block": 142142058,
        "ts": "2026-12-19T20:18:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xae7a86c21042b15e03f7289e6b3517561a836d98",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x51f79da5dce0cf4acbcbf10774e452054511eb1a",
        "block": 142142011,
        "ts": "2026-12-19T20:17:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x139156aa69e172259b52febcf0478dee453e35fe",
        "name": "honeypots inu",
        "symbol": "HUNNYINU",
        "deployer": "0x95787b77accd9491ed0658350c8145c304e14528",
        "block": 142142008,
        "ts": "2026-12-19T20:17:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xee5f474eb10e7ebb544631898c10611a6c44beac",
        "name": "Annum",
        "symbol": "ANNUM",
        "deployer": "0x88747098d05254366134c284df3052111e2546f7",
        "block": 142141627,
        "ts": "2026-12-19T20:17:04.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8d7c9fad2e7f18c67ab21c88c651a641dd35ce5e",
        "name": "Cyber Shinobi",
        "symbol": "RTE",
        "deployer": "0xa93cb5150e95c29028b21ba306954cd9942a706a",
        "block": 142141261,
        "ts": "2026-12-19T20:16:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcfeb1c11491572b7a97b79c02bcfe8e55e8dd6a0",
        "name": "WESTMAG",
        "symbol": "WESTMAG",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 142141181,
        "ts": "2026-12-19T20:16:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x19e2b52fc1607786d0645e4ef21a2bd45ad71943",
        "name": "WEN_VLAD?",
        "symbol": "WEN",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 142141029,
        "ts": "2026-12-19T20:15:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x78213659bf39ece82df8607a020b091693a37c7c",
        "name": "Toxic Saints",
        "symbol": "tos",
        "deployer": "0xed23199f795c5dc964973bbd8c4e97d94b2eb643",
        "block": 142140871,
        "ts": "2026-12-19T20:15:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x294704b098e3cab4cdba510cd384b0bb38b5db02",
        "name": "MOONCAT",
        "symbol": "MOONCAT",
        "deployer": "0x51f79da5dce0cf4acbcbf10774e452054511eb1a",
        "block": 142140847,
        "ts": "2026-12-19T20:15:30.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xfc381a21820ab29c914b1f558e582e396874570e",
        "name": "D Season NFT",
        "symbol": "seas",
        "deployer": "0xa93cb5150e95c29028b21ba306954cd9942a706a",
        "block": 142140801,
        "ts": "2026-12-19T20:15:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x04af240a2245a4ae65b503539483a7d40de2e210",
        "name": "Hood Apes",
        "symbol": "ha",
        "deployer": "0xa93cb5150e95c29028b21ba306954cd9942a706a",
        "block": 142140762,
        "ts": "2026-12-19T20:15:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7301e53c70cb28a33d40df22936e94b2951ee467",
        "name": "PIXELS  DIPS",
        "symbol": "PD",
        "deployer": "0xa93cb5150e95c29028b21ba306954cd9942a706a",
        "block": 142140755,
        "ts": "2026-12-19T20:15:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x611194831ff4d3251c2aeb82f96ba219484dcbaf",
        "name": "CHAMP",
        "symbol": "CHAMP",
        "deployer": "0xa93cb5150e95c29028b21ba306954cd9942a706a",
        "block": 142140720,
        "ts": "2026-12-19T20:15:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5c6589811a44dcedfb1fb43b89f868aec56fe392",
        "name": "Byzanlink",
        "symbol": "BYZANLINK",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 142140691,
        "ts": "2026-12-19T20:15:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5cdefb8e47250da33a4d3b23b758a40d490daee0",
        "name": "Jingi Trade",
        "symbol": "JINGI",
        "deployer": "0x7851b45bcdab91d34bcc55ea14026d038230b39a",
        "block": 142140690,
        "ts": "2026-12-19T20:15:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe6c765dde69b4aa39cc670538b46e99a3a29af52",
        "name": "Watermelon",
        "symbol": "water",
        "deployer": "0xa93cb5150e95c29028b21ba306954cd9942a706a",
        "block": 142140626,
        "ts": "2026-12-19T20:15:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x21f7ed83811d5f4ded57cbf066cf560e480a2d50",
        "name": "SPACE NFT",
        "symbol": "SPACE",
        "deployer": "0xa93cb5150e95c29028b21ba306954cd9942a706a",
        "block": 142140615,
        "ts": "2026-12-19T20:15:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb8c10f1eaf53ac1a4c780eb7e17ebf5a6e875838",
        "name": "GODFATHER",
        "symbol": "GODFATHER",
        "deployer": "0xa93cb5150e95c29028b21ba306954cd9942a706a",
        "block": 142140577,
        "ts": "2026-12-19T20:14:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x93359f9a9b562d3c25873d11a189c85e7681c2a1",
        "name": "ZeruAI",
        "symbol": "zeru",
        "deployer": "0xa93cb5150e95c29028b21ba306954cd9942a706a",
        "block": 142140553,
        "ts": "2026-12-19T20:14:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1021862a0b6f7a8279650e8749e85d841fc2bb41",
        "name": "UNDEAD",
        "symbol": "UNDEAD",
        "deployer": "0xa93cb5150e95c29028b21ba306954cd9942a706a",
        "block": 142140533,
        "ts": "2026-12-19T20:14:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9125ac7faca9b3abf7351243455f76e3c984707a",
        "name": "Effective Optimism",
        "symbol": "OPTIMISM",
        "deployer": "0x18f22a65971d8531f04f7d8f141cbc523e58e7dd",
        "block": 142140511,
        "ts": "2026-12-19T20:14:50.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xbbd216919be20c185a255c09b14132092ad60dfd",
        "name": "AGENTS",
        "symbol": "AGNTS",
        "deployer": "0xa93cb5150e95c29028b21ba306954cd9942a706a",
        "block": 142140496,
        "ts": "2026-12-19T20:14:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd1688bdc884503af4cdb2954a71dc3fe8c966455",
        "name": "Quantom Owlets",
        "symbol": "qowlets",
        "deployer": "0xa93cb5150e95c29028b21ba306954cd9942a706a",
        "block": 142140455,
        "ts": "2026-12-19T20:14:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2647715711a6dd48f14f2aa98e99ee2c7fa3cc2b",
        "name": "Lendr",
        "symbol": "LENDR",
        "deployer": "0xcfbfad4f14a67f3bafd4bb4421fa1223d70d7df1",
        "block": 142140435,
        "ts": "2026-12-19T20:14:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x75ee0a3626ebeb66e1edd7efed71a76853a6ba75",
        "name": "Moai Piglets",
        "symbol": "Moai Piglets",
        "deployer": "0xa93cb5150e95c29028b21ba306954cd9942a706a",
        "block": 142140388,
        "ts": "2026-12-19T20:14:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdd1aaacef2d7dd38b5d87b20931a1d9e5505543c",
        "name": "Fox Undeadz",
        "symbol": "fundead",
        "deployer": "0xa93cb5150e95c29028b21ba306954cd9942a706a",
        "block": 142140325,
        "ts": "2026-12-19T20:14:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb8950aa8bdd23d89fa8df41053e60778e90e502f",
        "name": "Moai Pass",
        "symbol": "moaipass",
        "deployer": "0xa93cb5150e95c29028b21ba306954cd9942a706a",
        "block": 142140279,
        "ts": "2026-12-19T20:14:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2e3af3c78dde94b51a703108eec05abb31064a52",
        "name": "New York Stock Exchange",
        "symbol": "NYSE",
        "deployer": "0xcfb917f007c217b659baf4f3fae7e44b3607e865",
        "block": 142140265,
        "ts": "2026-12-19T20:14:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x35cb27673edd1722489e87b7d1fbb14f69883dc0",
        "name": "frontrun Ventures",
        "symbol": "FRONTRUN",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 142140105,
        "ts": "2026-12-19T20:14:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x107c7f4c06ed0e88c0b958ed51701094ad012681",
        "name": "Stackers",
        "symbol": "STACKX",
        "deployer": "0xfdfe2883725dc71de8d7936f689e5a840b5722d6",
        "block": 142139205,
        "ts": "2026-12-19T20:12:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x820e6dcd25dd9fe58372f9da7ae9341ae5540fc0",
        "name": "Dyli.io",
        "symbol": "DYLI",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 142139205,
        "ts": "2026-12-19T20:12:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfbe945433b88f0e39c0fcd5bccbe8edc8f727777",
        "name": "Mwezi",
        "symbol": "MWEZI",
        "deployer": "0x5ac9b0e10acdc0437a7f5fb72d75c73fa8fea805",
        "block": 142139092,
        "ts": "2026-12-19T20:11:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1bdb892f50a1077648a993088c15fbf3b3e57369",
        "name": "Drowzy Apes Story",
        "symbol": "dro",
        "deployer": "0x8cdd1b179b003bf38a66586419a60c2e652933c2",
        "block": 142139086,
        "ts": "2026-12-19T20:11:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc9751f1950923a53cfaaf63ab0f6ca7bf1b01481",
        "name": "KleePay",
        "symbol": "KLEE",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 142138650,
        "ts": "2026-12-19T20:11:03.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
