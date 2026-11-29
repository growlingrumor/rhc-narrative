/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-11-29T05:08:06.000Z",
    "opened_at": "2026-11-29T04:08:06.000Z",
    "window_hours": 1,
    "head_block": 125521872,
    "start_block": 125495435,
    "blocks_scanned": 26437,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 175,
    "unnamed_contracts": 0,
    "via_factory": 157,
    "no_receipt": 0,
    "candidates": 175,
    "mint_events": 6363,
    "deployers": 129,
    "roots": 278,
    "cleared_multiple": 187,
    "failed_gates": 187,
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
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0509,
        "multiple": 1,
        "state": "BELOW",
        "reason": "uniswap: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0203,
        "multiple": 2,
        "state": "BELOW",
        "reason": "usdg: 2.0x over baseline < 6.0x required"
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
        "root": "shares",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0014,
        "multiple": 24.5,
        "state": "THIN",
        "reason": "shares: 2 deployers < 6 required"
      },
      {
        "root": "liquid",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0044,
        "multiple": 7.8,
        "state": "THIN",
        "reason": "liquid: 2 deployers < 6 required"
      },
      {
        "root": "pumpman",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 71.4,
        "state": "THIN",
        "reason": "pumpman: 5 deployers < 6 required"
      },
      {
        "root": "als",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0014,
        "multiple": 20.4,
        "state": "THIN",
        "reason": "als: 1 deployers < 6 required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 4.1,
        "state": "BELOW",
        "reason": "aero: 4.1x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "positions: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0201,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "nft: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "karenbench",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 42.9,
        "state": "THIN",
        "reason": "karenbench: 3 launches < 5 required"
      },
      {
        "root": "made",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 42.9,
        "state": "THIN",
        "reason": "made: 3 launches < 5 required"
      },
      {
        "root": "dog",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0058,
        "multiple": 3,
        "state": "BELOW",
        "reason": "dog: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "amm",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0062,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "amm: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "weth: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0083,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "volatile: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "eb",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 28.6,
        "state": "THIN",
        "reason": "eb: 2 launches < 5 required"
      },
      {
        "root": "fd",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 28.6,
        "state": "THIN",
        "reason": "fd: 2 launches < 5 required"
      },
      {
        "root": "mines",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 28.6,
        "state": "THIN",
        "reason": "mines: 2 launches < 5 required"
      },
      {
        "root": "reside",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 28.6,
        "state": "THIN",
        "reason": "reside: 2 launches < 5 required"
      },
      {
        "root": "exchange",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0005,
        "multiple": 22.9,
        "state": "THIN",
        "reason": "exchange: 2 launches < 5 required"
      },
      {
        "root": "monkey",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0006,
        "multiple": 19,
        "state": "THIN",
        "reason": "monkey: 2 launches < 5 required"
      },
      {
        "root": "genesis",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0013,
        "multiple": 8.8,
        "state": "THIN",
        "reason": "genesis: 2 launches < 5 required"
      },
      {
        "root": "slipstream",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0039,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "slipstream: 2.9x over baseline < 6.0x required"
      },
      {
        "root": "chop",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0041,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "chop: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "giga",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0041,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "giga: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "slvr",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0041,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "slvr: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "pos",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0044,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "pos: 2.6x over baseline < 6.0x required"
      },
      {
        "root": "deposit",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0049,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "deposit: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "counterparty",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "counterparty: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "position",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0054,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "position: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "predictor",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "predictor: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "inc",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0057,
        "multiple": 2,
        "state": "BELOW",
        "reason": "inc: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0069,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "staked: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0072,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "cow: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "hood",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0108,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "hood: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0513,
        "multiple": 0.2,
        "state": "BELOW",
        "reason": "robinhood: 0.2x over baseline < 6.0x required"
      },
      {
        "root": "aegg",
        "launches": 1,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 14.3,
        "state": "THIN",
        "reason": "aegg: 1 launches < 5 required"
      },
      {
        "root": "aetheryn",
        "launches": 1,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 14.3,
        "state": "THIN",
        "reason": "aetheryn: 1 launches < 5 required"
      },
      {
        "root": "again",
        "launches": 1,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 14.3,
        "state": "THIN",
        "reason": "again: 1 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x35e21e50f547396efc8b6fd040af1c32b4d1e74a",
        "name": "Kitty",
        "symbol": "KITTY",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 125521735,
        "ts": "2026-11-29T05:07:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd977209c5fb533ac1a26d20793e0d4b863b10087",
        "name": "penh",
        "symbol": "penh",
        "deployer": "0x34800796b9af08ff48370c1023601d0597f3b431",
        "block": 125521718,
        "ts": "2026-11-29T05:07:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8697bb63743678640710b1270e98772a29642b3c",
        "name": "Volatile AMM - WETH/UP",
        "symbol": "vAMM-WETH/UP",
        "deployer": "0x1f07ed80ec4074cf68a544e7049457e531cc5580",
        "block": 125521373,
        "ts": "2026-11-29T05:06:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb0537553dfef94ae3d042933546fa1b1aa63933b",
        "name": "NUBBIN",
        "symbol": "NUBB",
        "deployer": "0x10f446c76df8155cc97c6798c607b26adc1118c1",
        "block": 125521068,
        "ts": "2026-11-29T05:06:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3104eadf129e7bdaccdc5612fabb6411978a2ec2",
        "name": "Pax",
        "symbol": "PAX",
        "deployer": "0x2dc65c9ec0d7b174d451255240648643c3da8b55",
        "block": 125520912,
        "ts": "2026-11-29T05:05:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x482846c30c8801a03487a3ba6899e9dba4c237a7",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x0ae60b2fe989edf148337340d297e41835c92343",
        "block": 125520554,
        "ts": "2026-11-29T05:04:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf42b4e1a3fd374b1f849bf898edc64ab17df06ea",
        "name": "one coin",
        "symbol": "ONECOIN",
        "deployer": "0x4e2bd87ec828601cedaee948d61f64c0a2673b84",
        "block": 125520214,
        "ts": "2026-11-29T05:04:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x41d3af0420fb2739c8f0f7c0ebc651fffda83253",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x1af9ca0e30e1c1e4c7aaeda2bcad3da1ff035115",
        "block": 125519849,
        "ts": "2026-11-29T05:03:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb15f6fe298b151d4fe5db81a8f4f67283e681397",
        "name": "CommissionOnGovEfficiencyCoin",
        "symbol": "COGE",
        "deployer": "0x1af9ca0e30e1c1e4c7aaeda2bcad3da1ff035115",
        "block": 125519761,
        "ts": "2026-11-29T05:02:53.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xaa5ed38c90da85f4ed437fdb6790d4ea72d7a016",
        "name": "Chop HEY",
        "symbol": "chHEY",
        "deployer": "0x9dda4b7034666185739bd2a48e54f628e698f5a6",
        "block": 125519695,
        "ts": "2026-11-29T05:02:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xba15ceb4359c7b324f9b4a3c47fd90317777efb4",
        "name": "MAG-7",
        "symbol": "MAG7",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 125519616,
        "ts": "2026-11-29T05:02:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1635d3df46f2a73862d96a43518ceab8685b4251",
        "name": "Never Broke Again",
        "symbol": "NBA",
        "deployer": "0x0ae60b2fe989edf148337340d297e41835c92343",
        "block": 125519581,
        "ts": "2026-11-29T05:02:23.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xac00d7bdfe3d9243c356e6efd68cb0fabdf4e97e",
        "name": "Delta Pool Share",
        "symbol": "DELTA-LP",
        "deployer": "0x9cacc286f404fc73284e387df7e83208c9476709",
        "block": 125519281,
        "ts": "2026-11-29T05:01:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd366682c5d190138d6bdee7870623667efff3f7d",
        "name": "Sherwood Park Fair Cards",
        "symbol": "SPFC",
        "deployer": "0xa0bb665e3ebfea2ba706332bd0d177e327326ede",
        "block": 125519160,
        "ts": "2026-11-29T05:01:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc03931ad55b7dc171138777794b799380a13c3d6",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x8df864313ca0e79a6353c217b3401b18e06f3192",
        "block": 125519142,
        "ts": "2026-11-29T05:01:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbfa1c7342632acad794fefc9f573b491ba46f3e8",
        "name": "Memory",
        "symbol": "MEMORY",
        "deployer": "0x1f6de13acc202fecd009c0f85f2728498794fd9e",
        "block": 125519087,
        "ts": "2026-11-29T05:01:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x02bec3ebb93ed971309f3382079840191f68743a",
        "name": "Quantum",
        "symbol": "QUANTUM",
        "deployer": "0xd25da42a9ad2437b4e7b1a93ccdb798c55924652",
        "block": 125518761,
        "ts": "2026-11-29T05:00:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x08dee82d5ead885680aa79c9c893cb59c276f573",
        "name": "Safety Deposit Box Smart LP V2 SPCX/STONKBROKER 1% Full Range",
        "symbol": "sdSPCXSTONK-FR2",
        "deployer": "0x25294c2e0da97be0a39127146f180c47fec81a50",
        "block": 125518483,
        "ts": "2026-11-29T04:59:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3b43659e4c5a8993f99295d35af0a0259c3710cf",
        "name": "Fred The Raccoon",
        "symbol": "FRED",
        "deployer": "0x166d6dcda1a84b2be99468fce339d4b3d51df90d",
        "block": 125518411,
        "ts": "2026-11-29T04:59:44.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x95b7bc6e6ab4da492aea5336105763f17f560087",
        "name": "Red Cross Coin",
        "symbol": "REDCROSS",
        "deployer": "0x000ece0e598f89c0c567f652e2ab48d6edac7bf6",
        "block": 125518219,
        "ts": "2026-11-29T04:59:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe6dc684e97fca29acd7b66c05ecaaa22995dbb64",
        "name": "WAR",
        "symbol": "WAR",
        "deployer": "0x2d5412c3a9f0a4a7308f0910bcdbeff1440f2eb5",
        "block": 125517921,
        "ts": "2026-11-29T04:58:33.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4f11d7603d1b0d0f021db552d8a6d88d7fa38ecf",
        "name": "Arrow USD",
        "symbol": "aUSD",
        "deployer": "0x3eb210eaa4026f62d027fafaba1fa5592febb06a",
        "block": 125517788,
        "ts": "2026-11-29T04:58:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2186fa317b331398424e6878fd4717025646ec04",
        "name": "Crypto Wave ID",
        "symbol": "CWI",
        "deployer": "0x4337002c5702ce424cb62a56ca038e31e1d4a93d",
        "block": 125517733,
        "ts": "2026-11-29T04:58:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x42fd9a544d645bd4c483a75d907c55b478d5da62",
        "name": "Pickle",
        "symbol": "PICKLE",
        "deployer": "0x795b2574e082d487f509adacc06b2412e7ee4233",
        "block": 125517619,
        "ts": "2026-11-29T04:57:49.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x865033fe396179aef1c14e7388eaca3b7b44b305",
        "name": "Liquid Shares",
        "symbol": "aLS",
        "deployer": "0xf99faa74af8cb06479bfcb62495f0404089edc83",
        "block": 125517527,
        "ts": "2026-11-29T04:57:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd51152c028f0fc385f4e45ac64f38158f7a22a0c",
        "name": "Sullycoin",
        "symbol": "SULLY",
        "deployer": "0x86abdabe747d76884c5289819fa3f5384babae7d",
        "block": 125517106,
        "ts": "2026-11-29T04:56:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xef50bb6f40071d442bd9c54dc9649b421104c27a",
        "name": "2 shares and a dream",
        "symbol": "2",
        "deployer": "0xb0caf29c9c55c4b96155a90133d80612016d1230",
        "block": 125517066,
        "ts": "2026-11-29T04:56:35.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xd6bcc633b4f435eb90dc73209fa5bda951e56db2",
        "name": "Liquid Shares",
        "symbol": "aLS",
        "deployer": "0xf99faa74af8cb06479bfcb62495f0404089edc83",
        "block": 125516851,
        "ts": "2026-11-29T04:56:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x441aa470ad26389066cb7026342eea01523a22c6",
        "name": "Liquid Shares",
        "symbol": "aLS",
        "deployer": "0xf99faa74af8cb06479bfcb62495f0404089edc83",
        "block": 125516693,
        "ts": "2026-11-29T04:55:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0b823b062fa4a76be3b52be929d6fcf8f0ccbdfd",
        "name": "Liquid Shares",
        "symbol": "aLS",
        "deployer": "0xf99faa74af8cb06479bfcb62495f0404089edc83",
        "block": 125516418,
        "ts": "2026-11-29T04:55:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb2b86aed8a69825d66559d6d4c113732a447c01b",
        "name": "Reside",
        "symbol": "RESIDE",
        "deployer": "0xdd587838cf9a30f53e728fea6fde706c6038cfcf",
        "block": 125516405,
        "ts": "2026-11-29T04:54:59.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xef7878039ee9c87be350c6894fc1918d4e781c4b",
        "name": "Liquid Shares",
        "symbol": "aLS",
        "deployer": "0xf99faa74af8cb06479bfcb62495f0404089edc83",
        "block": 125516142,
        "ts": "2026-11-29T04:54:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x30de7ae4c9578d110a97367ede9f7765cdce06ea",
        "name": "Pangea",
        "symbol": "PANGEA",
        "deployer": "0x4e2bd87ec828601cedaee948d61f64c0a2673b84",
        "block": 125515994,
        "ts": "2026-11-29T04:54:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xafb0b119e0bb949a1e82e1e5e8817706d61bfe3d",
        "name": "Reside",
        "symbol": "RESIDE",
        "deployer": "0xa672b07bc79d1e964bd6197e84316436f29df42d",
        "block": 125515900,
        "ts": "2026-11-29T04:53:45.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xf04c58853d54f2445989108c29087f1a61c034cb",
        "name": "USDG Yield Vault",
        "symbol": "rUSDG",
        "deployer": "0xc513fb4b979f1cefc43682ca7ab4a19cee1cacc2",
        "block": 125515794,
        "ts": "2026-11-29T04:53:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x236e38ac25cc96adb3d5bec29646eee34e18b5f3",
        "name": "Foldyssey",
        "symbol": "FOLDYSSEY",
        "deployer": "0x5e75816ec72f3d84ad14d2abbe866cbc99b94b7a",
        "block": 125515736,
        "ts": "2026-11-29T04:53:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9975de5be8a2cf3ce914f48e6665bdebae7016da",
        "name": "Surplus Credit",
        "symbol": "CREDIT",
        "deployer": "0x6a48752046c95cc861bb172d6c6d384697d86402",
        "block": 125515609,
        "ts": "2026-11-29T04:53:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8f1b3bd6c8fe8d06d06a8c34fbb04eb67349711b",
        "name": "Test Coin",
        "symbol": "TCN",
        "deployer": "0x837388d02299acdb35ee218f17f747138e1d40a0",
        "block": 125515344,
        "ts": "2026-11-29T04:52:27.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xfc42b0d6b1395f2eec7a4c5ba8c9b709ec760815",
        "name": "Ghostkey",
        "symbol": "GHOST",
        "deployer": "0x0ee5ca67e877103f191731f3787b3eadf076efeb",
        "block": 125515221,
        "ts": "2026-11-29T04:52:09.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x1792f5986fc03369c54b3ec546ffdeff44e7d13e",
        "name": "BULLIES",
        "symbol": "BULLY",
        "deployer": "0x9db549672a526386d6008fc846390e81f03a015c",
        "block": 125515110,
        "ts": "2026-11-29T04:51:53.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
