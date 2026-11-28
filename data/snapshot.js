/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-11-28T18:35:56.000Z",
    "opened_at": "2026-11-28T17:35:56.000Z",
    "window_hours": 1,
    "head_block": 125213925,
    "start_block": 125182067,
    "blocks_scanned": 31858,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 258,
    "unnamed_contracts": 1,
    "via_factory": 245,
    "no_receipt": 0,
    "candidates": 259,
    "mint_events": 13780,
    "deployers": 190,
    "roots": 363,
    "cleared_multiple": 242,
    "failed_gates": 241,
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
      "artcoin"
    ],
    "top": {
      "root": "artcoin",
      "launches": 12,
      "deployers": 12,
      "baseline_share": 0.0004,
      "multiple": 116.3,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "artcoin",
        "launches": 12,
        "deployers": 12,
        "baseline_share": 0.0004,
        "multiple": 116.3,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "uniswap",
        "launches": 11,
        "deployers": 8,
        "baseline_share": 0.0509,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "uniswap: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 9,
        "deployers": 6,
        "baseline_share": 0.0424,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "uni: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 9,
        "deployers": 5,
        "baseline_share": 0.0513,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "robinhood: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "ti",
        "launches": 7,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 67.8,
        "state": "THIN",
        "reason": "ti: 4 deployers < 6 required"
      },
      {
        "root": "tesla",
        "launches": 7,
        "deployers": 4,
        "baseline_share": 0.0013,
        "multiple": 20.9,
        "state": "THIN",
        "reason": "tesla: 4 deployers < 6 required"
      },
      {
        "root": "borrowable",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0027,
        "multiple": 8.6,
        "state": "THIN",
        "reason": "borrowable: 2 deployers < 6 required"
      },
      {
        "root": "lend",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0027,
        "multiple": 8.6,
        "state": "THIN",
        "reason": "lend: 2 deployers < 6 required"
      },
      {
        "root": "flock",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0032,
        "multiple": 7.3,
        "state": "THIN",
        "reason": "flock: 2 deployers < 6 required"
      },
      {
        "root": "positions",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0167,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "positions: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0203,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "usdg: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "moonboy",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 48.4,
        "state": "THIN",
        "reason": "moonboy: 5 deployers < 6 required"
      },
      {
        "root": "staked",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0069,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "staked: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 1,
        "state": "BELOW",
        "reason": "nft: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "layerbank",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0053,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "layerbank: 2.9x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "aero: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0072,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "cow: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "lets",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 29.1,
        "state": "THIN",
        "reason": "lets: 3 launches < 5 required"
      },
      {
        "root": "letsgame",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 29.1,
        "state": "THIN",
        "reason": "letsgame: 3 launches < 5 required"
      },
      {
        "root": "merx",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.1,
        "state": "THIN",
        "reason": "merx: 3 launches < 5 required"
      },
      {
        "root": "nelson",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.1,
        "state": "THIN",
        "reason": "nelson: 3 launches < 5 required"
      },
      {
        "root": "pyrl",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.1,
        "state": "THIN",
        "reason": "pyrl: 3 launches < 5 required"
      },
      {
        "root": "ubr",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.1,
        "state": "THIN",
        "reason": "ubr: 3 launches < 5 required"
      },
      {
        "root": "hype",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0008,
        "multiple": 14.5,
        "state": "THIN",
        "reason": "hype: 3 launches < 5 required"
      },
      {
        "root": "alandale",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0032,
        "multiple": 3.6,
        "state": "BELOW",
        "reason": "alandale: 3.6x over baseline < 6.0x required"
      },
      {
        "root": "global",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0033,
        "multiple": 3.5,
        "state": "BELOW",
        "reason": "global: 3.5x over baseline < 6.0x required"
      },
      {
        "root": "chop",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0041,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "chop: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "liquid",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0044,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "liquid: 2.6x over baseline < 6.0x required"
      },
      {
        "root": "deposit",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0049,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "deposit: 2.4x over baseline < 6.0x required"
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
        "root": "amm",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0062,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "amm: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "weth: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "ai",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0081,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "ai: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0083,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "volatile: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "aetheryn",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.4,
        "state": "THIN",
        "reason": "aetheryn: 2 launches < 5 required"
      },
      {
        "root": "flu",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.4,
        "state": "THIN",
        "reason": "flu: 2 launches < 5 required"
      },
      {
        "root": "frenzz",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.4,
        "state": "THIN",
        "reason": "frenzz: 2 launches < 5 required"
      },
      {
        "root": "groot",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.4,
        "state": "THIN",
        "reason": "groot: 2 launches < 5 required"
      },
      {
        "root": "magical",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.4,
        "state": "THIN",
        "reason": "magical: 2 launches < 5 required"
      },
      {
        "root": "mpw",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.4,
        "state": "THIN",
        "reason": "mpw: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xbe31a590f6c638d7906fe4fb9f06942749dbfb8e",
        "name": "猴子币",
        "symbol": "猴子币",
        "deployer": "0x4337004ec9c1417f1c7a26ebd4b4fbed6acf9e5d",
        "block": 125213639,
        "ts": "2026-11-28T18:35:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1dc94451241960e9f5197995aa89ca72fc3e68cc",
        "name": "SwapHood Token",
        "symbol": "SWT",
        "deployer": "0xe9ae971970599711a1cf82456bc78987709d4afc",
        "block": 125213501,
        "ts": "2026-11-28T18:35:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x27eacb875a11ec558b2c4b929259c2451765a388",
        "name": "punksondrugs",
        "symbol": "drugs",
        "deployer": "0x8ec7bb6051a2db4c2a3bfe89715e2e978b94d493",
        "block": 125213445,
        "ts": "2026-11-28T18:35:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x33a4ca5a9424d3661faa76fe2bf5c3f56dfa6e74",
        "name": "UBR",
        "symbol": "UBR",
        "deployer": "0x6414e3ba07e33608104af2b0a201e8888c414405",
        "block": 125213363,
        "ts": "2026-11-28T18:34:50.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xaf0d23665babc0fd8ea3c4d78904e4ca774c2459",
        "name": "BTCB Token",
        "symbol": "BTCB",
        "deployer": "0x84b09e3d28946e379c2d8da870373932b00cc825",
        "block": 125213362,
        "ts": "2026-11-28T18:34:50.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xbc22aedd055f5bb3da6c7d3005e1436e15e312fc",
        "name": "Spcex stock",
        "symbol": "SPCEXSTOCK",
        "deployer": "0x4337001fff419768e088ce247456c1b892888084",
        "block": 125213301,
        "ts": "2026-11-28T18:34:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5b20c9d06d759ad395e2d614ab3fbc86f317e13d",
        "name": "Chop RAETO",
        "symbol": "chRAETO",
        "deployer": "0xed4cdcfb1bcec383e63580faa48f5c62c8076f08",
        "block": 125213191,
        "ts": "2026-11-28T18:34:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x416d0c4b431cfa33b4a4974e3dfc9f5089137148",
        "name": "ARROWFARM",
        "symbol": "ARROWFARM",
        "deployer": "0x804528cbf2d6d27f3b0b35bddd7cbafbe06e83ba",
        "block": 125213010,
        "ts": "2026-11-28T18:34:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xeee9d1dc57e5afc5f96d32166ce14b89400c0087",
        "name": "Decu Merch Fund",
        "symbol": "DECU",
        "deployer": "0x000ece0e598f89c0c567f652e2ab48d6edac7bf6",
        "block": 125212986,
        "ts": "2026-11-28T18:34:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4533a21c19ca9afb88fde2a95e23d98e601de878",
        "name": "Flu",
        "symbol": "FLU",
        "deployer": "0x4337004ec9c1417f1c7a26ebd4b4fbed6acf9e5d",
        "block": 125212961,
        "ts": "2026-11-28T18:34:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x94d9a28f38ed7419cf7be5f2796885822625838f",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xf540d56146e3e71aeb31a18048804bc81d490b9f",
        "block": 125212860,
        "ts": "2026-11-28T18:33:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x45a45c988adb02a04f8d1cbf8baca64fa9bc42a6",
        "name": "Wrapped Staked liSLVR",
        "symbol": "wstliSLVR",
        "deployer": "0x44d32a666137d79806fa8bc6a1e297f3764315fa",
        "block": 125212830,
        "ts": "2026-11-28T18:33:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x55c63a62a4c76b00b363ab717e684fefb281abe4",
        "name": "ni hao cat",
        "symbol": "MIHAO",
        "deployer": "0x4337005db25dbad41da5692ba1188751ee5d98b6",
        "block": 125212515,
        "ts": "2026-11-28T18:33:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x23819d9999a15954ed22a3beb940fa880de622f8",
        "name": "Chop HOOKR",
        "symbol": "chHOOKR",
        "deployer": "0xc69f4bcfb5f60185adebea2313c9e0703e5e5101",
        "block": 125212487,
        "ts": "2026-11-28T18:33:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfbb37297cf31a471e890dd884d0bdf4998014202",
        "name": "Volatile AMM - WETH/RVH",
        "symbol": "vAMM-WETH/RVH",
        "deployer": "0x097ba31b7acffd75b909fc7bef2e55424d2dacdc",
        "block": 125212453,
        "ts": "2026-11-28T18:33:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5fc5360d0400a0fd4f2af552add042d716f1d168",
        "name": "Global Dollar",
        "symbol": "USDG",
        "deployer": "0xca7f4fe33822c8d259c230b3c544d6c80a04d3dd",
        "block": 125212252,
        "ts": "2026-11-28T18:32:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1aa89c4ab9884cb65b759a3cc3a1690744d687a6",
        "name": "Liquid Wrapped veTOPAZ",
        "symbol": "xTOPAZ",
        "deployer": "0x7ddb0773e979cd36ef0dc8b6e594a6ebc876e654",
        "block": 125211754,
        "ts": "2026-11-28T18:31:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x06e10a833c2447ba5ec840fb80c64eb099976d1e",
        "name": "MEMO",
        "symbol": "MEMO",
        "deployer": "0x0478ce6c290f722cdc00e64147035ec4c1cd2b24",
        "block": 125211723,
        "ts": "2026-11-28T18:31:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x310b033ca8ac980d416342c8706ca48bb484789e",
        "name": "1PLUSHKiSS",
        "symbol": "1PLUSHKISS",
        "deployer": "0xf41b8a9f21390c2b1996cc414d2a954d6fa6637e",
        "block": 125211385,
        "ts": "2026-11-28T18:31:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x91d5d2c999c35ce061fd4967e6764cdd9cf1b3e1",
        "name": "Ixs Token",
        "symbol": "IXS",
        "deployer": "0x96111cc4867c5e1c22da4b79bb8852b9e2a07eb1",
        "block": 125211297,
        "ts": "2026-11-28T18:30:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x38f150e5f3bffb3b67b9bc10d215af0ae159250d",
        "name": "FrenZz",
        "symbol": "FRENZZ",
        "deployer": "0xaabde148e5265733f6cbbc2710c62181063432a2",
        "block": 125211231,
        "ts": "2026-11-28T18:30:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7dad9a585f935aac39e2e74818ad347ef78de685",
        "name": "Hood Siege Heroes",
        "symbol": "HSHERO",
        "deployer": "0xeb297431d38386dc1b47a57cda5d1351534e61e4",
        "block": 125210916,
        "ts": "2026-11-28T18:30:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xed48d97646eed651ae56828ef8d5df3c53c558b2",
        "name": "Alchemist AI",
        "symbol": "ALCH",
        "deployer": "0x4337005db25dbad41da5692ba1188751ee5d98b6",
        "block": 125210783,
        "ts": "2026-11-28T18:30:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xef5b8a308d1e265367580524323984ae899f5d89",
        "name": "Quorumborn",
        "symbol": "QBRN",
        "deployer": "0x42760f35a94618a3ca12e54d71c15cbc2621e624",
        "block": 125210746,
        "ts": "2026-11-28T18:30:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb2a5ccfd2df672e97ff1107e465bfbc392ba2d8e",
        "name": "Aetheryn V3",
        "symbol": "AETH3",
        "deployer": "0x65306d0feb5fd03fb02f8d6ce670662e5cdd7dc0",
        "block": 125210728,
        "ts": "2026-11-28T18:29:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa7116bcbfb53557c290ec13dac20961afe051e18",
        "name": "R1R2L1X←↓→↑←↓→↑",
        "symbol": "IMG",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 125210411,
        "ts": "2026-11-28T18:29:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd881830feafb6ffc3a1d5ca26ed73ad02cdb9a42",
        "name": "Crack",
        "symbol": "CRACK",
        "deployer": "0x927b429b8ef1110b7fb3e9842fd135d0f2dc7cc5",
        "block": 125210370,
        "ts": "2026-11-28T18:29:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x03a4f0f39b0dd3628c51a6db19d0f4349073152b",
        "name": "FrenZz",
        "symbol": "Robinhood chain",
        "deployer": "0x304e5fd5b4b47539f20fb765911740d038b49df4",
        "block": 125210336,
        "ts": "2026-11-28T18:29:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x35a9a8dfe2314a2feb88eb66db53afb9e3478ef4",
        "name": "Flaset",
        "symbol": "FLASET",
        "deployer": "0xfa70e662ba0c53616a887a41b34ac0b0b6e6cc64",
        "block": 125210277,
        "ts": "2026-11-28T18:29:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0815e69858da7b14680179c2b6cc40bd3dcc226d",
        "name": "LayerBank Robinhood SGOV",
        "symbol": "lRobSGOV",
        "deployer": "0x16d54e0734adbeb708bd71ff3139a9d4c2fc103f",
        "block": 125210243,
        "ts": "2026-11-28T18:29:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa3874b9472d66d4e1b6affe0cc123cd8a517fb24",
        "name": "Purrps",
        "symbol": "PURRPS",
        "deployer": "0x4337005db25dbad41da5692ba1188751ee5d98b6",
        "block": 125210175,
        "ts": "2026-11-28T18:28:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7d58a9ad73a32579ff9db98963915abc03ba7777",
        "name": "balloon dog orange",
        "symbol": "BALLOON",
        "deployer": "0x442e63ede41fc0cd9f9a9ac2cb92092beb1438d2",
        "block": 125210097,
        "ts": "2026-11-28T18:28:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x62496467697419017958900bb77b314f32660bdd",
        "name": "Bad Panther Club",
        "symbol": "BPC",
        "deployer": "0x20e69b7ea0ac90fda2c23bff453bef71111d61ca",
        "block": 125210081,
        "ts": "2026-11-28T18:28:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x416d8b90c2642f7e0e35cadda80d1d3d568a8d23",
        "name": "Artcoin",
        "symbol": "Artcoin",
        "deployer": "0xf0e4ecb5015347ccc2124d8d33890ba0eeee0a8f",
        "block": 125209964,
        "ts": "2026-11-28T18:28:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe5cfb712cd5b514e5f8aad866859802b15ce7777",
        "name": "Penis = No Pussy",
        "symbol": "P=NP",
        "deployer": "0xa5836e65e193949ab21f2138a55ae725a729db8e",
        "block": 125209799,
        "ts": "2026-11-28T18:28:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3f3cc1a362cda23b7a0cebe74f0dc3784bf3db69",
        "name": "Hypest",
        "symbol": "HYPE",
        "deployer": "0x4337005db25dbad41da5692ba1188751ee5d98b6",
        "block": 125209771,
        "ts": "2026-11-28T18:28:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6a0d4041976ab90a0e2a90e9c77252d6beb6bcc7",
        "name": "ManyO AI",
        "symbol": "MANYO",
        "deployer": "0x9c377e15dd1426114c55a32e6d47f6bde7e5c359",
        "block": 125209726,
        "ts": "2026-11-28T18:28:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc18b0fd95687070deb959ad17289d9f77f76d4b4",
        "name": "Flu",
        "symbol": "FLU",
        "deployer": "0xfdc6e3216cc1bef64ddcd81a199f81addfc7cf63",
        "block": 125209718,
        "ts": "2026-11-28T18:28:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9289568d4a06e7c1ba6c0f40cddf9f140e255569",
        "name": "Artcoin",
        "symbol": "Artcoin",
        "deployer": "0x48039e69f22249e14207b44b52f3d202a40cccf4",
        "block": 125209718,
        "ts": "2026-11-28T18:28:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8b99b7ed24ac0b5e44956dcd1cb747cbffca631c",
        "name": "LayerBank Robinhood SPY",
        "symbol": "lRobSPY",
        "deployer": "0x16d54e0734adbeb708bd71ff3139a9d4c2fc103f",
        "block": 125209432,
        "ts": "2026-11-28T18:27:32.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
