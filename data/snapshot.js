/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-18T01:48:17.000Z",
    "opened_at": "2026-12-18T00:48:17.000Z",
    "window_hours": 1,
    "head_block": 140770827,
    "start_block": 140737793,
    "blocks_scanned": 33034,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 208,
    "unnamed_contracts": 13,
    "via_factory": 195,
    "no_receipt": 0,
    "candidates": 221,
    "mint_events": 12116,
    "deployers": 149,
    "roots": 276,
    "cleared_multiple": 184,
    "failed_gates": 183,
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
      "ollie"
    ],
    "top": {
      "root": "ollie",
      "launches": 16,
      "deployers": 16,
      "baseline_share": 0.0004,
      "multiple": 192.3,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "ollie",
        "launches": 16,
        "deployers": 16,
        "baseline_share": 0.0004,
        "multiple": 192.3,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "uniswap",
        "launches": 18,
        "deployers": 16,
        "baseline_share": 0.0509,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "uniswap: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 16,
        "deployers": 14,
        "baseline_share": 0.0424,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "uni: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 8,
        "deployers": 7,
        "baseline_share": 0.0513,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "robinhood: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0203,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "usdg: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.013,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "cat: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "quantum",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0014,
        "multiple": 13.7,
        "state": "THIN",
        "reason": "quantum: 4 launches < 5 required"
      },
      {
        "root": "staked",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0069,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "staked: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0073,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "weth: 2.6x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "positions: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0201,
        "multiple": 1,
        "state": "BELOW",
        "reason": "nft: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "swarm",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 36.1,
        "state": "THIN",
        "reason": "swarm: 3 launches < 5 required"
      },
      {
        "root": "big",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0023,
        "multiple": 6.3,
        "state": "THIN",
        "reason": "big: 3 launches < 5 required"
      },
      {
        "root": "trust",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0036,
        "multiple": 4,
        "state": "BELOW",
        "reason": "trust: 4.0x over baseline < 6.0x required"
      },
      {
        "root": "layerbank",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0053,
        "multiple": 2.7,
        "state": "BELOW",
        "reason": "layerbank: 2.7x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0058,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "dog: 2.5x over baseline < 6.0x required"
      },
      {
        "root": "amm",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0062,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "amm: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "aetheryn",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "aetheryn: 2 launches < 5 required"
      },
      {
        "root": "agentic",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "agentic: 2 launches < 5 required"
      },
      {
        "root": "aifi",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "aifi: 2 launches < 5 required"
      },
      {
        "root": "air",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "air: 2 launches < 5 required"
      },
      {
        "root": "banana",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "banana: 2 launches < 5 required"
      },
      {
        "root": "bigcoin",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "bigcoin: 2 launches < 5 required"
      },
      {
        "root": "ebbdial",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "ebbdial: 2 launches < 5 required"
      },
      {
        "root": "effective",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "effective: 2 launches < 5 required"
      },
      {
        "root": "egg",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "egg: 2 launches < 5 required"
      },
      {
        "root": "eggs",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "eggs: 2 launches < 5 required"
      },
      {
        "root": "fi",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "fi: 2 launches < 5 required"
      },
      {
        "root": "grub",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "grub: 2 launches < 5 required"
      },
      {
        "root": "gruk",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "gruk: 2 launches < 5 required"
      },
      {
        "root": "nana",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "nana: 2 launches < 5 required"
      },
      {
        "root": "opt",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "opt: 2 launches < 5 required"
      },
      {
        "root": "optimism",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "optimism: 2 launches < 5 required"
      },
      {
        "root": "qinu",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "qinu: 2 launches < 5 required"
      },
      {
        "root": "santana",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "santana: 2 launches < 5 required"
      },
      {
        "root": "stockmon",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "stockmon: 2 launches < 5 required"
      },
      {
        "root": "trumpmas",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "trumpmas: 2 launches < 5 required"
      },
      {
        "root": "trade",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0009,
        "multiple": 10.7,
        "state": "THIN",
        "reason": "trade: 2 launches < 5 required"
      },
      {
        "root": "stray",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0011,
        "multiple": 8.7,
        "state": "THIN",
        "reason": "stray: 2 launches < 5 required"
      },
      {
        "root": "spdr",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0018,
        "multiple": 5.3,
        "state": "BELOW",
        "reason": "spdr: 5.3x over baseline < 6.0x required"
      }
    ],
    "recent": [
      {
        "address": "0x520dbd8354a0cb27a18a620ffacbd2ef56b6ea44",
        "name": "NEXORA",
        "symbol": "NEX",
        "deployer": "0xa4a2c9ca6cd4b4964749e58776e7d8847af4366e",
        "block": 140770584,
        "ts": "2026-12-18T01:47:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xda778d60cc2411f74bc2b0bf64ec651d9e707777",
        "name": "AID Coin",
        "symbol": "AID",
        "deployer": "0xa7ba884561771e707f7f29bd5388b77f1e470daf",
        "block": 140770513,
        "ts": "2026-12-18T01:47:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x905e842b046141ac44185b9fee0e956946827777",
        "name": "HOOD",
        "symbol": "HOOD",
        "deployer": "0x623efeb1c61a5a8922fd8386a5be9d0bbf2843a1",
        "block": 140770079,
        "ts": "2026-12-18T01:46:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x812ac1049861acf2d18925069cebc5306f4162b9",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xe2752431c692e55c669193af0b46120fa638411b",
        "block": 140769284,
        "ts": "2026-12-18T01:45:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xea1adb5abc3c5bef0fd774234d57b55deee7f133",
        "name": "effective optimism",
        "symbol": "e/opt",
        "deployer": "0xe5e088f04dd94d1c0fef49ec376641a3548adc34",
        "block": 140768782,
        "ts": "2026-12-18T01:44:26.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x411f5db8e9dce3227a0b9200270c154210a16a96",
        "name": "133-32",
        "symbol": "4663",
        "deployer": "0xfe5499d22b0c9b5c9b4cc12a985940d0337eb171",
        "block": 140768652,
        "ts": "2026-12-18T01:44:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2e0aeb35c168cfa458aabd2a6774c1616f2d7777",
        "name": "POLSIA",
        "symbol": "POLSIA",
        "deployer": "0x1b4ebe73585b94578dc055c6ac7e89333fdadcf7",
        "block": 140768585,
        "ts": "2026-12-18T01:44:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x15b1a006de8348e00987be34a2e8de3fd625034a",
        "name": "Ollie",
        "symbol": "Ollie",
        "deployer": "0x7f999db20e6ddea95f8d209e008655b050d20ff0",
        "block": 140768443,
        "ts": "2026-12-18T01:43:49.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x6204a9997ab25c6b6cded81d6b87189f1c0f7777",
        "name": "Swarm 001",
        "symbol": "SWARM001",
        "deployer": "0xfe2cb6b8c284d632390268d8007873ac5865db0b",
        "block": 140768266,
        "ts": "2026-12-18T01:43:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x18c8b2f1d8c36e3292182e2f8b5ad61fb0f67777",
        "name": "swarm-001",
        "symbol": "swarm-001",
        "deployer": "0xbbe076844ad4d976806a346e82bdb380b53d5f24",
        "block": 140768081,
        "ts": "2026-12-18T01:43:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x461a60cd5bc258dea87c732b8ff4b2ec761ce252",
        "name": "Eli Lilly • Robinhood Token",
        "symbol": "LLY",
        "deployer": "0xf149969a0606d279711735898eb25eca0c0f24f4",
        "block": 140767996,
        "ts": "2026-12-18T01:43:01.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xb412074bff2e8f52fe6518be3470f35869b4a112",
        "name": "Banana Cat",
        "symbol": "NANA",
        "deployer": "0xe2752431c692e55c669193af0b46120fa638411b",
        "block": 140767949,
        "ts": "2026-12-18T01:42:55.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xb459c341532fd2119f9daeb5f60f6fda96150087",
        "name": "swarm-001",
        "symbol": "swarm-001",
        "deployer": "0x975472687dafa559792952705f02e1d2e22756c2",
        "block": 140767862,
        "ts": "2026-12-18T01:42:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xada9c8af28252f5d457318df647968d3043b7777",
        "name": "Ebbdial",
        "symbol": "EBBDIAL",
        "deployer": "0x498b1bee7a146a4d10514f2d8eb1201b447ad384",
        "block": 140767829,
        "ts": "2026-12-18T01:42:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x312c57a1f3f64d5063ef84d836a93ff1a8390427",
        "name": "Ebbdial",
        "symbol": "Ebbdial",
        "deployer": "0xb59f3421cbcc2b12f6755e60dd4cb90167d76909",
        "block": 140767739,
        "ts": "2026-12-18T01:42:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2513ce3ae13d07f1ea5cad3afaf782696732cccc",
        "name": "CLANK NATION",
        "symbol": "NATION",
        "deployer": "0x396b4777efac0e2620efc5576bf16a6032baf9b1",
        "block": 140767706,
        "ts": "2026-12-18T01:42:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc2934d4607d51bf669e5d07b44f8ed5c756fde14",
        "name": "Ollie",
        "symbol": "Ollie",
        "deployer": "0xbb53b1942372fa3e62b91d951d58f069c2aebd2a",
        "block": 140767458,
        "ts": "2026-12-18T01:42:00.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x7861747968e680f9fdbcf6884b23faff4a7a8135",
        "name": "effective optimism",
        "symbol": "e/opt",
        "deployer": "0x9c88c10a89641483d3afb2b1bd9bab5843a9cf18",
        "block": 140767068,
        "ts": "2026-12-18T01:41:15.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8018ee3ad3c0321be0e69536733cd28e29564dd4",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x878ded9a1dc16e9e61d8e84ee627cd7016166caf",
        "block": 140766893,
        "ts": "2026-12-18T01:40:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xde770c84fe66e063336b31737cfe9790f18c4087",
        "name": "Spark Savings USDG",
        "symbol": "spUSDG",
        "deployer": "0xa56db045c69b7d34043c238ac4700b29335fe578",
        "block": 140766787,
        "ts": "2026-12-18T01:40:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa4e9ea4f52fb6832c7e401696e70770c9fe37777",
        "name": "GORF",
        "symbol": "GORF",
        "deployer": "0x7485fbfd99993dab4c9964f53791e40d14253c97",
        "block": 140766654,
        "ts": "2026-12-18T01:40:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xac1d4ebaaf060d1309b74d6bef58aff07ad4a376",
        "name": "corp",
        "symbol": "437",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 140766448,
        "ts": "2026-12-18T01:40:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x819e01cf1bdf03c3483a9be7dd998365a4f0b006",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xa55b15df22dbcc0b7c7e86948e03ce3646705d0d",
        "block": 140766343,
        "ts": "2026-12-18T01:39:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x87688d917e4b3cb3929e2960601364c1d4ee7c74",
        "name": "QQ人生",
        "symbol": "QQ人生",
        "deployer": "0xa55b15df22dbcc0b7c7e86948e03ce3646705d0d",
        "block": 140766240,
        "ts": "2026-12-18T01:39:45.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xcb579ab5a98e3a84cc10b42b11ea8ac37c9f7777",
        "name": "AgenticMM",
        "symbol": "AMM",
        "deployer": "0xa7ba884561771e707f7f29bd5388b77f1e470daf",
        "block": 140766091,
        "ts": "2026-12-18T01:39:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1e5c5e798cdbb78787c69c86ea8b0a5f69aacc34",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x9d127859cc68ce299ff8793b62436070ee5e08aa",
        "block": 140766059,
        "ts": "2026-12-18T01:39:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe2af438e76e03e3b2a3bb2e953bfe4572af170c6",
        "name": "poichonk",
        "symbol": "POICHONK",
        "deployer": "0x9d127859cc68ce299ff8793b62436070ee5e08aa",
        "block": 140765926,
        "ts": "2026-12-18T01:39:10.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xcb56d313056b10b3c24b32b4b1440fd0b6e67777",
        "name": "Naus",
        "symbol": "NAUS",
        "deployer": "0x1b4ebe73585b94578dc055c6ac7e89333fdadcf7",
        "block": 140765647,
        "ts": "2026-12-18T01:38:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7a1d28b6c9b89abc62d62c704341d9ab0b6d9f3f",
        "name": "catwifbeanie",
        "symbol": "BEANIE",
        "deployer": "0xfb6e6c00dece547c9d6f302d1d60b4c9c06f71c7",
        "block": 140765570,
        "ts": "2026-12-18T01:38:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe84ff3052478037494da30c655f400c24a2e7777",
        "name": "Great Ape Heart Project",
        "symbol": "ROGER",
        "deployer": "0xfe2cb6b8c284d632390268d8007873ac5865db0b",
        "block": 140765515,
        "ts": "2026-12-18T01:38:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdaea1430bf3beadc0566ba433150c7dcca8415ff",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x7a3b2c2b5e935f153494fbd45b6645764b73a333",
        "block": 140765383,
        "ts": "2026-12-18T01:38:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd0601ce157db5bdc3162bbac2a2c8af5320d9eec",
        "name": "NVIDIA • Robinhood Token",
        "symbol": "NVDA",
        "deployer": "0x66cb0257e17a70f3dd47bd640e120d435ff4f1dc",
        "block": 140765092,
        "ts": "2026-12-18T01:37:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8b12b8af8fc09797983f2389f8f61f5dbc2c10fa",
        "name": "DOGE",
        "symbol": "DOGE",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 140764914,
        "ts": "2026-12-18T01:37:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe03e568cbdaa830cfd003a5490de8edcc90869aa",
        "name": "Ollie",
        "symbol": "OLLIE",
        "deployer": "0xd0ed50dcef57808cad9c73a6b9830eb4f5732aac",
        "block": 140764783,
        "ts": "2026-12-18T01:37:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x68fe0eba483a1abbe3e7406e913af4928a91b22a",
        "name": "Wrapped SPDR S&P 500 ETF Trust • Robinhood Token",
        "symbol": "wSPY",
        "deployer": "0x1e9891b933c123eb860a4ae8ba75f7c5b506eed5",
        "block": 140763368,
        "ts": "2026-12-18T01:34:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc86fc5d2f95c45e46f1fe6afa0e09668c85f0087",
        "name": "BabyCoin",
        "symbol": "BABYCOIN",
        "deployer": "0xb326902c4327d61e6c89e4944c3ef3d8a3194c0b",
        "block": 140763265,
        "ts": "2026-12-18T01:34:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5cdefb8e47250da33a4d3b23b758a40d490daee0",
        "name": "Jingi Trade",
        "symbol": "JINGI",
        "deployer": "0x7851b45bcdab91d34bcc55ea14026d038230b39a",
        "block": 140762867,
        "ts": "2026-12-18T01:33:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x55b70223f04e675986df7fbf9da466e0c19ab936",
        "name": "Stockmon Grub Egg",
        "symbol": "GRUBEGG",
        "deployer": "0x8164f40495f059d63624a8a48a763d2e7dc5d161",
        "block": 140762482,
        "ts": "2026-12-18T01:32:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe8c38b5dfd5be5384bdde436bc799a7404c71951",
        "name": "Lil Omnis",
        "symbol": "OMNIS",
        "deployer": "0x73a063c96b5d67863deaa7b163207e769a7c2cee",
        "block": 140762400,
        "ts": "2026-12-18T01:32:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x07402f008b1dc283cda53a813a5ec22a9ac04c01",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xa4ba3c169aa85e30e78b87bd459d15a31fe2f1fb",
        "block": 140761845,
        "ts": "2026-12-18T01:31:43.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
