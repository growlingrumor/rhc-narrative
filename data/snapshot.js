/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-17T14:14:59.000Z",
    "opened_at": "2026-12-17T13:14:59.000Z",
    "window_hours": 1,
    "head_block": 140367981,
    "start_block": 140333165,
    "blocks_scanned": 34816,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 364,
    "unnamed_contracts": 3,
    "via_factory": 331,
    "no_receipt": 0,
    "candidates": 367,
    "mint_events": 16336,
    "deployers": 274,
    "roots": 453,
    "cleared_multiple": 304,
    "failed_gates": 298,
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
      "alive-humanity-keep",
      "cancer-vaccine-intismeran"
    ],
    "top": null,
    "rows": [
      {
        "root": "cancer",
        "launches": 18,
        "deployers": 17,
        "baseline_share": 0.0004,
        "multiple": 123.6,
        "state": "MERGED",
        "reason": "cancer + vaccine co-occur 100%, merged to cancer-vaccine-intismeran"
      },
      {
        "root": "vaccine",
        "launches": 18,
        "deployers": 17,
        "baseline_share": 0.0004,
        "multiple": 123.6,
        "state": "MERGED",
        "reason": "cancer + vaccine co-occur 100%, merged to cancer-vaccine-intismeran"
      },
      {
        "root": "intismeran",
        "launches": 16,
        "deployers": 16,
        "baseline_share": 0.0004,
        "multiple": 109.9,
        "state": "MERGED",
        "reason": "cancer + vaccine co-occur 100%, merged to cancer-vaccine-intismeran"
      },
      {
        "root": "alive",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 48.1,
        "state": "MERGED",
        "reason": "alive + humanity co-occur 100%, merged to alive-humanity-keep"
      },
      {
        "root": "humanity",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 48.1,
        "state": "MERGED",
        "reason": "alive + humanity co-occur 100%, merged to alive-humanity-keep"
      },
      {
        "root": "keep",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 48.1,
        "state": "MERGED",
        "reason": "alive + humanity co-occur 100%, merged to alive-humanity-keep"
      },
      {
        "root": "uniswap",
        "launches": 16,
        "deployers": 15,
        "baseline_share": 0.0509,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "uniswap: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 14,
        "deployers": 13,
        "baseline_share": 0.0424,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "uni: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 12,
        "deployers": 10,
        "baseline_share": 0.0513,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "robinhood: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 11,
        "deployers": 10,
        "baseline_share": 0.0203,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "usdg: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "agent",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0068,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "agent: 2.4x over baseline < 6.0x required"
      },
      {
        "root": "biohybrid",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 34.3,
        "state": "THIN",
        "reason": "biohybrid: 5 deployers < 6 required"
      },
      {
        "root": "interface",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 34.3,
        "state": "THIN",
        "reason": "interface: 5 deployers < 6 required"
      },
      {
        "root": "neural",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 34.3,
        "state": "THIN",
        "reason": "neural: 5 deployers < 6 required"
      },
      {
        "root": "stock",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0021,
        "multiple": 6.5,
        "state": "THIN",
        "reason": "stock: 5 deployers < 6 required"
      },
      {
        "root": "trust",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0036,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "trust: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0073,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "weth: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0167,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "positions: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "nft: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "base",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 27.5,
        "state": "THIN",
        "reason": "base: 4 launches < 5 required"
      },
      {
        "root": "bodzin",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 27.5,
        "state": "THIN",
        "reason": "bodzin: 4 launches < 5 required"
      },
      {
        "root": "stephan",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 27.5,
        "state": "THIN",
        "reason": "stephan: 4 launches < 5 required"
      },
      {
        "root": "vault",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0024,
        "multiple": 4.6,
        "state": "BELOW",
        "reason": "vault: 4.6x over baseline < 6.0x required"
      },
      {
        "root": "catto",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "catto: 3 launches < 5 required"
      },
      {
        "root": "famelack",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "famelack: 3 launches < 5 required"
      },
      {
        "root": "ledger",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "ledger: 3 launches < 5 required"
      },
      {
        "root": "pouch",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "pouch: 3 launches < 5 required"
      },
      {
        "root": "retra",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "retra: 3 launches < 5 required"
      },
      {
        "root": "spacexy",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "spacexy: 3 launches < 5 required"
      },
      {
        "root": "stockledger",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "stockledger: 3 launches < 5 required"
      },
      {
        "root": "syphr",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.6,
        "state": "THIN",
        "reason": "syphr: 3 launches < 5 required"
      },
      {
        "root": "quantum",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0014,
        "multiple": 5.9,
        "state": "BELOW",
        "reason": "quantum: 5.9x over baseline < 6.0x required"
      },
      {
        "root": "spdr",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0018,
        "multiple": 4.6,
        "state": "BELOW",
        "reason": "spdr: 4.6x over baseline < 6.0x required"
      },
      {
        "root": "nvidia",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0019,
        "multiple": 4.3,
        "state": "BELOW",
        "reason": "nvidia: 4.3x over baseline < 6.0x required"
      },
      {
        "root": "justice",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0022,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "justice: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "compute",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0023,
        "multiple": 3.6,
        "state": "BELOW",
        "reason": "compute: 3.6x over baseline < 6.0x required"
      },
      {
        "root": "nvda",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0024,
        "multiple": 3.4,
        "state": "BELOW",
        "reason": "nvda: 3.4x over baseline < 6.0x required"
      },
      {
        "root": "bitcoin",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.003,
        "multiple": 2.7,
        "state": "BELOW",
        "reason": "bitcoin: 2.7x over baseline < 6.0x required"
      },
      {
        "root": "rh",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0036,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "rh: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "position",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0054,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "position: 1.5x over baseline < 6.0x required"
      }
    ],
    "recent": [
      {
        "address": "0x79d8acc1149bf1c857a785b6f911932209dd7fc1",
        "name": "Wrapped Domino's Pizza • Robinhood Token",
        "symbol": "wDPZ",
        "deployer": "0x772890c605342bcd69fc712ac242674156195028",
        "block": 140367800,
        "ts": "2026-12-17T14:14:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7607b9ee47034377cf246c0fe474851331c204b4",
        "name": "Qkey",
        "symbol": "QKEY",
        "deployer": "0x194b746caaadd5f8cfc831d31d1cabfef83d40a6",
        "block": 140367651,
        "ts": "2026-12-17T14:14:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x57bbd2eb8e32a86b8d4e7305e7aeb718408709b0",
        "name": "GROWBLOCKS RALLY Cards SEASON 3",
        "symbol": "GBRALLY3",
        "deployer": "0x62c749fcff5ab757ea3010a919d1ae0b30759650",
        "block": 140367492,
        "ts": "2026-12-17T14:14:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0477f19a0e48715a40d2191505379fa62f727777",
        "name": "Raul",
        "symbol": "RAUL",
        "deployer": "0x22be0787ea7621328214b466d07bf3d2f5cda2b2",
        "block": 140367434,
        "ts": "2026-12-17T14:14:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2f049f9938569bb5da731dad44ede225f1c10087",
        "name": "Paul",
        "symbol": "Paul",
        "deployer": "0xb326902c4327d61e6c89e4944c3ef3d8a3194c0b",
        "block": 140367357,
        "ts": "2026-12-17T14:13:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x08bda74320353924a52edede0c0b9742137060cb",
        "name": "Pouch",
        "symbol": "POUCH",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 140367300,
        "ts": "2026-12-17T14:13:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd7f1e501a7348532f47e9700e6527aa5e0e1cb33",
        "name": "Catto",
        "symbol": "Catto",
        "deployer": "0x99d284fc97c68d780aded977bf0a65e5e73a3173",
        "block": 140366899,
        "ts": "2026-12-17T14:13:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc7b899204c2618524df8931432ed00ce48fb2448",
        "name": "Quantum Bitcoin",
        "symbol": "QBTC",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 140366872,
        "ts": "2026-12-17T14:13:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe83030d231a13b34ae6ada3ac07ce57ea2eb04c0",
        "name": "Severin App",
        "symbol": "SEVERIN",
        "deployer": "0xefddf16de0bf972a7d5d1c3ad67b893419a0a29a",
        "block": 140366791,
        "ts": "2026-12-17T14:12:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x39c89db3f42ccbb07c5993e5c9556d89e51d7777",
        "name": "BRAYD",
        "symbol": "BRAYD",
        "deployer": "0x5ac9b0e10acdc0437a7f5fb72d75c73fa8fea805",
        "block": 140366717,
        "ts": "2026-12-17T14:12:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb39d14f0476b7052d3a1627a357a1d0cda818747",
        "name": "BRAYD",
        "symbol": "BRAYD",
        "deployer": "0x69c9a53b67fb2502c88271699986dea60c3eb69d",
        "block": 140366597,
        "ts": "2026-12-17T14:12:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3eb2c0228d0de11a5ba4a4e7dfd40dec21742c26",
        "name": "ProbScout",
        "symbol": "PROBSCOUT",
        "deployer": "0x0921a69553b27885d52c48c0432ace0e0fbe242e",
        "block": 140366595,
        "ts": "2026-12-17T14:12:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xac6fea8029f49b74f30765b908016fba75e67777",
        "name": "Catto",
        "symbol": "CATTO",
        "deployer": "0xb66a0d760090a9389b77a9b2726f797ab718e21b",
        "block": 140366581,
        "ts": "2026-12-17T14:12:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x886e16b1a101fc6795aae092546eef400331bfa9",
        "name": "NVDA 2026-12-21 130 C",
        "symbol": "oNVDA-20261221-130C",
        "deployer": "0x9efc87801ffb0b27766d6c568e3c0d76bd59d605",
        "block": 140366112,
        "ts": "2026-12-17T14:11:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf6a23db10eb7b2ee7a862f32c7ca2ddb57f083cb",
        "name": "Catto",
        "symbol": "Catto",
        "deployer": "0x24c81705a263794f30ee4cb08ca2321afa1e31a9",
        "block": 140366104,
        "ts": "2026-12-17T14:11:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xedd01e39771ca8555441409af7ee728f07707777",
        "name": "Guardrail",
        "symbol": "GUARDRAIL",
        "deployer": "0xa72d384419e08b0eeb43d96c73ba62b627de39a7",
        "block": 140365967,
        "ts": "2026-12-17T14:11:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd0f200ba2b8f3cacfb0df2c40a5e3869b18aa839",
        "name": "Wrapped Ether",
        "symbol": "WETH",
        "deployer": "0x5832558957811debb1de84267790f572714d2ae1",
        "block": 140365895,
        "ts": "2026-12-17T14:11:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf376be2197bb2c9212d2adea527167bde081ef0b",
        "name": "GameGive",
        "symbol": "GG",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 140365814,
        "ts": "2026-12-17T14:11:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc91c8ea02d463a07855f3f7afcbaf0ce1932d53a",
        "name": "Guardrail",
        "symbol": "GUARDRAIL",
        "deployer": "0xa3a88fec7f7cb4caa1c30798818f6bbcd17ab52b",
        "block": 140365809,
        "ts": "2026-12-17T14:11:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x00c9795ab08e1e5b11259ccc4e0c02067ee17777",
        "name": "UNITED OIL TRUST FUND",
        "symbol": "UOTF",
        "deployer": "0xbe969c5bc42f1e30814fbde46538451791e40187",
        "block": 140365599,
        "ts": "2026-12-17T14:10:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa50dc8edd7fd25ef9e8376986ec7234917de21d5",
        "name": "Give",
        "symbol": "GIVE",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 140365504,
        "ts": "2026-12-17T14:10:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc1d5adc963a57d24adaf63aae1bfbecab95f6edd",
        "name": "Vote-Escrowed Fables",
        "symbol": "veFABLES",
        "deployer": "0xbe93d14c5defb8f41af8fb092f58e3c71c712b85",
        "block": 140365444,
        "ts": "2026-12-17T14:10:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb00d1c78da011b9d83107d073a58f9930f687777",
        "name": "Monacoin",
        "symbol": "MONA",
        "deployer": "0x22be0787ea7621328214b466d07bf3d2f5cda2b2",
        "block": 140365370,
        "ts": "2026-12-17T14:10:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9aad2ebe739c2b0ad56075e07ea77a6f899573ba",
        "name": "Zerus",
        "symbol": "ZERUS",
        "deployer": "0x1142a75f737256360e417c7eb4d7c9ee48c0e4ec",
        "block": 140365307,
        "ts": "2026-12-17T14:10:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x68a74e57f733319dcfd160218c8e9f0298e83571",
        "name": "Variance",
        "symbol": "VARIANCE",
        "deployer": "0xd20cce37b20b4581c307206db57abaf2c6f0a6dd",
        "block": 140365282,
        "ts": "2026-12-17T14:10:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa9f603443820326fade4e1e7b19d1eec611d1331",
        "name": "Monacoin",
        "symbol": "Mona",
        "deployer": "0x28c01afac55115b70f3c5cad67df9d815115c145",
        "block": 140365281,
        "ts": "2026-12-17T14:10:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7ced7f3076a16e9f90309d1b35b2c72c7fe6aede",
        "name": "RETRA",
        "symbol": "RETRA",
        "deployer": "0x7676e3f7d542972f41a4584159f75886bdb886f9",
        "block": 140365054,
        "ts": "2026-12-17T14:09:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe1d55d49f7d1096ec2350e038e1fff1e6167edde",
        "name": "Let It Rip",
        "symbol": "RIP",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 140365000,
        "ts": "2026-12-17T14:09:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x45d761ebf7de85d8d3955ed212822e0088e8b16f",
        "name": "R0PE",
        "symbol": "R0PE",
        "deployer": "0xea94e8832cadd3c2da4ccbe78c5f889da2782ae0",
        "block": 140364994,
        "ts": "2026-12-17T14:09:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5e9d2f059a65cbf25e8913a7a83b17cd047ca9bb",
        "name": "NUDDIES FAN",
        "symbol": "NDF",
        "deployer": "0x2f2bdf2fc24180033dc0cbcb1f624a1c552ecb23",
        "block": 140364907,
        "ts": "2026-12-17T14:09:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb8f49eb22afdf41b8a33327ed4471d2cdd5216ea",
        "name": "Quibird",
        "symbol": "QUIBIRD",
        "deployer": "0xea82d6f12b759bca58b39ae460debf4429461d5e",
        "block": 140364626,
        "ts": "2026-12-17T14:09:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9cdbfebfe9400645c75c40a47d6faef9f2417777",
        "name": "SpaceXY",
        "symbol": "SPACEXY",
        "deployer": "0x5ac9b0e10acdc0437a7f5fb72d75c73fa8fea805",
        "block": 140364479,
        "ts": "2026-12-17T14:08:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc9dacd423aae7fd46e10897f788fdcb5de0b69ea",
        "name": "Stephan Bodzin",
        "symbol": "BODZIN",
        "deployer": "0x5031a784cae5d958b732e1cce88bde955afb6e90",
        "block": 140364337,
        "ts": "2026-12-17T14:08:42.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc5592178e2cd5b5c2d69ac899cd22840e91cdcf1",
        "name": "UЅDТ",
        "symbol": "UЅDТ",
        "deployer": "0x531dd0b4b35820888a45d586f4352b5865c2473b",
        "block": 140364302,
        "ts": "2026-12-17T14:08:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb59f84eba84e37a6c17b2f41d29aee28c112f645",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x91db856a3cefa8f99cdcd6d3a6920750dadf430a",
        "block": 140364257,
        "ts": "2026-12-17T14:08:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xda39b99a2d54ea0f9a35c65dbe9fb3e2bcb37777",
        "name": "SpaceXY",
        "symbol": "SpaceXY",
        "deployer": "0x1c20d162631b702d7d83093e940654f15ba8b9e9",
        "block": 140364184,
        "ts": "2026-12-17T14:08:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe39df96c19108ef19886e3312fad309fb3768d7e",
        "name": "gHOOD Short Engine",
        "symbol": "gsHOOD-E",
        "deployer": "0x8f48fff41a76c02210e3a695d31f2b1a9b8139a4",
        "block": 140364168,
        "ts": "2026-12-17T14:08:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xadbb99793a92b80b9d56e951b566465671ebc0f3",
        "name": "Biohybrid Neural Interface",
        "symbol": "BNI",
        "deployer": "0xf1ba0d0a3041a5450c82151559340719e83a32b2",
        "block": 140364090,
        "ts": "2026-12-17T14:08:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x41ac93e60e24ab0f09256a7c3040dc0cfad509ed",
        "name": "Crab Yuletide",
        "symbol": "CYULE",
        "deployer": "0xa2b2f10a3c542fed3a53654cca97d34f628f55e3",
        "block": 140364032,
        "ts": "2026-12-17T14:08:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x55a6d132504705d3378df73ad5eb8f4028fe1e18",
        "name": "SpaceXY",
        "symbol": "SPACEXY",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 140363827,
        "ts": "2026-12-17T14:07:50.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
