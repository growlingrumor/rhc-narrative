/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-21T04:26:02.000Z",
    "opened_at": "2026-12-21T03:26:02.000Z",
    "window_hours": 1,
    "head_block": 143082838,
    "start_block": 143053805,
    "blocks_scanned": 29033,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 196,
    "unnamed_contracts": 15,
    "via_factory": 204,
    "no_receipt": 0,
    "candidates": 211,
    "mint_events": 12722,
    "deployers": 136,
    "roots": 276,
    "cleared_multiple": 177,
    "failed_gates": 177,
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
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "usdg: 2.3x over baseline < 6.0x required"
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
        "root": "drop",
        "launches": 8,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 102,
        "state": "THIN",
        "reason": "drop: 1 deployers < 6 required"
      },
      {
        "root": "robinhood",
        "launches": 8,
        "deployers": 7,
        "baseline_share": 0.0513,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "robinhood: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0424,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "uni: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "liquid",
        "launches": 6,
        "deployers": 3,
        "baseline_share": 0.0044,
        "multiple": 7,
        "state": "THIN",
        "reason": "liquid: 3 deployers < 6 required"
      },
      {
        "root": "als",
        "launches": 5,
        "deployers": 2,
        "baseline_share": 0.0014,
        "multiple": 18.2,
        "state": "THIN",
        "reason": "als: 2 deployers < 6 required"
      },
      {
        "root": "shares",
        "launches": 5,
        "deployers": 2,
        "baseline_share": 0.0014,
        "multiple": 18.2,
        "state": "THIN",
        "reason": "shares: 2 deployers < 6 required"
      },
      {
        "root": "rh",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0036,
        "multiple": 7.1,
        "state": "THIN",
        "reason": "rh: 4 deployers < 6 required"
      },
      {
        "root": "positions",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0167,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "positions: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "nft: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "engine",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 51,
        "state": "THIN",
        "reason": "engine: 4 launches < 5 required"
      },
      {
        "root": "neuron",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 51,
        "state": "THIN",
        "reason": "neuron: 4 launches < 5 required"
      },
      {
        "root": "qa",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 51,
        "state": "THIN",
        "reason": "qa: 4 launches < 5 required"
      },
      {
        "root": "amm",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0062,
        "multiple": 3.3,
        "state": "BELOW",
        "reason": "amm: 3.3x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0069,
        "multiple": 3,
        "state": "BELOW",
        "reason": "staked: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0083,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "volatile: 2.5x over baseline < 6.0x required"
      },
      {
        "root": "gai",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 38.3,
        "state": "THIN",
        "reason": "gai: 3 launches < 5 required"
      },
      {
        "root": "oant",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 38.3,
        "state": "THIN",
        "reason": "oant: 3 launches < 5 required"
      },
      {
        "root": "ant",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0012,
        "multiple": 12.8,
        "state": "THIN",
        "reason": "ant: 3 launches < 5 required"
      },
      {
        "root": "giga",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0041,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "giga: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "position",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0054,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "position: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "long",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0059,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "long: 2.6x over baseline < 6.0x required"
      },
      {
        "root": "aetheryn",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "aetheryn: 2 launches < 5 required"
      },
      {
        "root": "anima",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "anima: 2 launches < 5 required"
      },
      {
        "root": "chalamet",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "chalamet: 2 launches < 5 required"
      },
      {
        "root": "collateral",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "collateral: 2 launches < 5 required"
      },
      {
        "root": "daughter",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "daughter: 2 launches < 5 required"
      },
      {
        "root": "eim",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "eim: 2 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "ghood: 2 launches < 5 required"
      },
      {
        "root": "guardrails",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "guardrails: 2 launches < 5 required"
      },
      {
        "root": "instar",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "instar: 2 launches < 5 required"
      },
      {
        "root": "ospy",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "ospy: 2 launches < 5 required"
      },
      {
        "root": "timothe",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "timothe: 2 launches < 5 required"
      },
      {
        "root": "timothee",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "timothee: 2 launches < 5 required"
      },
      {
        "root": "xc",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "xc: 2 launches < 5 required"
      },
      {
        "root": "xe",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "xe: 2 launches < 5 required"
      },
      {
        "root": "tsla",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0009,
        "multiple": 11.3,
        "state": "THIN",
        "reason": "tsla: 2 launches < 5 required"
      },
      {
        "root": "quantum",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0014,
        "multiple": 7.3,
        "state": "THIN",
        "reason": "quantum: 2 launches < 5 required"
      },
      {
        "root": "spy",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0015,
        "multiple": 6.8,
        "state": "THIN",
        "reason": "spy: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x1010154b0cc5ac576871727f3760f567cb010101",
        "name": "Neuron",
        "symbol": "NEURON",
        "deployer": "0x2e3dc563ffcf58c97a670c844337e6fdf568d267",
        "block": 143082756,
        "ts": "2026-12-21T04:25:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb1e09e039c2c17335c3db943f509211adb331f8c",
        "name": "Liquid Shares",
        "symbol": "aLS",
        "deployer": "0x223b267c031393d1975149b830bbd07ad688fb10",
        "block": 143082675,
        "ts": "2026-12-21T04:25:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x400526347b16f9da767bb3f3c87ed96134092c06",
        "name": "ANT 2026-12-24 148 C",
        "symbol": "oANT-20261224-148C",
        "deployer": "0xcd6d31bd8fb8e4100b9cb916cd9a92d884f58355",
        "block": 143082348,
        "ts": "2026-12-21T04:25:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf7234c1b95d14de1d20f9062101491b51ab3e8b8",
        "name": "ANT 2026-12-24 149 C",
        "symbol": "oANT-20261224-149C",
        "deployer": "0x772890c605342bcd69fc712ac242674156195028",
        "block": 143082264,
        "ts": "2026-12-21T04:24:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5156e83c594160fc1e87a2529194b490f68a4cb8",
        "name": "Tokyo Futuro Upper City Vehicles",
        "symbol": "TFVEH",
        "deployer": "0xf9ae0d53cf625cc11e50437aaa1582a0af7ab775",
        "block": 143082178,
        "ts": "2026-12-21T04:24:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe7beb150bfaf0177e9ee55c2797043c88b3ce6ea",
        "name": "ANT 2026-12-24 150 C",
        "symbol": "oANT-20261224-150C",
        "deployer": "0x1e9891b933c123eb860a4ae8ba75f7c5b506eed5",
        "block": 143082169,
        "ts": "2026-12-21T04:24:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xebe83b984fa04753acee696ccef8bc2c00f574d0",
        "name": "치즈호랑이",
        "symbol": "Cheese",
        "deployer": "0xe670e42d6ef0b23e7fa30d94246c8e350cd269f8",
        "block": 143082062,
        "ts": "2026-12-21T04:24:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0aa0b791f870d8c6f7dd310639c61991bb3e5d41",
        "name": "Froth",
        "symbol": "FROTH",
        "deployer": "0x27118a27de81068018a39e17e0869d38cb8a9903",
        "block": 143081722,
        "ts": "2026-12-21T04:23:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1c2c15160ae87ace87981ad049158b38fb9ac88c",
        "name": "Dreamworkhq",
        "symbol": "DREAMW",
        "deployer": "0x6d0c5f1574575236ad4aeda528798dfdf3c1b77f",
        "block": 143081589,
        "ts": "2026-12-21T04:23:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8de122d89e0e2b59b370fb5a37e58288afe0dd19",
        "name": "EIM1",
        "symbol": "DAUGHTER",
        "deployer": "0x8c9d7fd1e0f8a5a6053315dbc1835314bf5a827b",
        "block": 143081025,
        "ts": "2026-12-21T04:22:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb18f2dd5c99c40cf0d5986f6405a1d7486647777",
        "name": "Guardrails",
        "symbol": "GUARDRAILS",
        "deployer": "0xfe2cb6b8c284d632390268d8007873ac5865db0b",
        "block": 143080944,
        "ts": "2026-12-21T04:22:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf2f08214c43a72bd937e5648ad2f97d5490b72b8",
        "name": "neuron",
        "symbol": "neuron",
        "deployer": "0xfe6a66ced3145066517c33a5b494dee6ce9e2a83",
        "block": 143080626,
        "ts": "2026-12-21T04:21:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x910d769c5258f4ecc4bf25af435be94192161e18",
        "name": "guardrails",
        "symbol": "GUARDRAILS",
        "deployer": "0x458e9cfc2d830dc054c2023bdcdb10c9bd3b5d8c",
        "block": 143080451,
        "ts": "2026-12-21T04:21:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x55aed1a1406ad8821b3cd0b3a189757acf007447",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xca5b3bbb368db39d223a9fa57a577f9a98a03638",
        "block": 143080427,
        "ts": "2026-12-21T04:21:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x31ceca05b37cd43a763fd52a6d36c61de01d7777",
        "name": "Timothée Chalamet",
        "symbol": "TIMOTHE",
        "deployer": "0x498b1bee7a146a4d10514f2d8eb1201b447ad384",
        "block": 143080242,
        "ts": "2026-12-21T04:20:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6c153e0c6f48fbabca8d10938fca791e596f1e18",
        "name": "Timothée Chalamet",
        "symbol": "TIMOTHE",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 143080093,
        "ts": "2026-12-21T04:20:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf8e0ab443098c0738489b5baffbd32a1341f2289",
        "name": "Borro USDG",
        "symbol": "bUSDG",
        "deployer": "0x3a17bfff7c6fb05f8c49d3d7181849e531026896",
        "block": 143079798,
        "ts": "2026-12-21T04:20:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3fea92b6d8006709dc1c6b536ec9fde0d11e29da",
        "name": "neuron",
        "symbol": "neuron",
        "deployer": "0x5b6022c7f1f322e82931479d92955e4d32db5a5f",
        "block": 143079621,
        "ts": "2026-12-21T04:19:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7f3c9353362598eae7769edd87b1d470c2e8f171",
        "name": "ITIA NFTS",
        "symbol": "4663",
        "deployer": "0x916bff652448bcee6b77870ca14ed03abdbd1c15",
        "block": 143079508,
        "ts": "2026-12-21T04:19:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x322f0929c4625ed5bad873c95208d54e1c003b2d",
        "name": "Tesla • Robinhood Token",
        "symbol": "TSLA",
        "deployer": "0x676d0de611b0ac8b95c4f4875eccbd0c0b54c230",
        "block": 143079297,
        "ts": "2026-12-21T04:19:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x43d0eb1c3a4d6b089358d22267cc5b9239086845",
        "name": "Ashlars",
        "symbol": "STONE",
        "deployer": "0xdce6fb43fd27d6ae88041477e0dd23d244adefac",
        "block": 143079214,
        "ts": "2026-12-21T04:18:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x270ebe4a75a527c915d806068471a8f5acc07777",
        "name": "Bork Computer",
        "symbol": "BORK",
        "deployer": "0x7485fbfd99993dab4c9964f53791e40d14253c97",
        "block": 143079152,
        "ts": "2026-12-21T04:18:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x878de07bc0daafe9b743718962473a09f94d6eba",
        "name": "Test",
        "symbol": "TEST2",
        "deployer": "0xc9e926ab4b9d081d9678470c9dd033bd6dcd2fa3",
        "block": 143078606,
        "ts": "2026-12-21T04:17:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x54e96bef1ada5745aa183044a7fdfeb95823d134",
        "name": "ALBITec-Liquidity-Engine",
        "symbol": "ALBILE",
        "deployer": "0xccb2e1acbeb397620415b4e1e224e29b1f3831b5",
        "block": 143078046,
        "ts": "2026-12-21T04:16:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x51d0e5188afe12d502e29d982d20c190e7816107",
        "name": "SushiSwap V3 Positions NFT-V1",
        "symbol": "SUSHI-V3-POS",
        "deployer": "0xccb2e1acbeb397620415b4e1e224e29b1f3831b5",
        "block": 143078046,
        "ts": "2026-12-21T04:16:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x061ee80b757235729cb1d21bd19cc82db027dc89",
        "name": "Bad Guy",
        "symbol": "GUY",
        "deployer": "0x3e696e62040d9f96826e98b7d77d13386e327cc4",
        "block": 143078045,
        "ts": "2026-12-21T04:16:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x19e2b52fc1607786d0645e4ef21a2bd45ad71943",
        "name": "WEN_VLAD?",
        "symbol": "WEN",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 143077844,
        "ts": "2026-12-21T04:15:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x70f695e6da6d6b409c5f46d3cca7363a8ab09506",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x7b15446b0379c499a3a347e5db42fb9d2e49da0f",
        "block": 143077755,
        "ts": "2026-12-21T04:15:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa79f5775b0b49e51202c48ddf03f380faa96f641",
        "name": "Giga Positions",
        "symbol": "GIGA-POS",
        "deployer": "0xb0bada5d45d939a03c6d211d24a61a4418d7cd13",
        "block": 143077642,
        "ts": "2026-12-21T04:15:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf3fbb8a70766b2fa9fa9e31902aae80e456e310e",
        "name": "SPY 2026-12-24 745 C",
        "symbol": "oSPY-20261224-745C",
        "deployer": "0x4a438c7c4052209b71cc403f28b9976300bffbbe",
        "block": 143077563,
        "ts": "2026-12-21T04:15:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x579add7a564b4b66b1bd98a888c2567345e77498",
        "name": "SPY 2026-12-24 700 P",
        "symbol": "oSPY-20261224-700P",
        "deployer": "0x9efc87801ffb0b27766d6c568e3c0d76bd59d605",
        "block": 143077526,
        "ts": "2026-12-21T04:15:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xec262a75e413fafd0df80480274532c79d42da09",
        "name": "Strategy Inc. • Robinhood Token",
        "symbol": "MSTR",
        "deployer": "0x48cca0b93a82b001e63f27fd55a74ec5bf5aadb0",
        "block": 143076913,
        "ts": "2026-12-21T04:14:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7cbd3366f7541f2f6e295c312d17e3fc408d2352",
        "name": "Nodera",
        "symbol": "NODERA",
        "deployer": "0x077c5142b2c242d605a1771c7cfe7001740df240",
        "block": 143076726,
        "ts": "2026-12-21T04:13:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4a34a2b56e8c7e970f7d81292b418b3d10d54990",
        "name": "GTA VI",
        "symbol": "GTA6",
        "deployer": "0x7b15446b0379c499a3a347e5db42fb9d2e49da0f",
        "block": 143076515,
        "ts": "2026-12-21T04:13:15.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x1cc8cb69974d99789454784ee7ff155fefba1e18",
        "name": "Froge",
        "symbol": "FROGE",
        "deployer": "0xe4b191a2d0661b6fa213213e6514dd7dfedeeec1",
        "block": 143076464,
        "ts": "2026-12-21T04:13:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe33322da1380e61e5ae5dfb21e7f62924c73004c",
        "name": "Orbio Credit",
        "symbol": "CREDIT",
        "deployer": "0xfe4e11aca92f73b421daab1e473308c104d4c45a",
        "block": 143076316,
        "ts": "2026-12-21T04:12:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0f34f7f7b558f43a821af4181f0f8e5bc4b74892",
        "name": "Arcadia Staked Metadex03 CL Positions",
        "symbol": "aSMDEXCLP",
        "deployer": "0xb0f46db8b96e265c1d93396444eee952086c6f3d",
        "block": 143075130,
        "ts": "2026-12-21T04:10:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8bf5fa59a05a4e313350463fec76a1f74fe063fd",
        "name": "HashBlokz",
        "symbol": "HASH",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 143074960,
        "ts": "2026-12-21T04:10:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc820dba95f6a24b4839f4f805f67ab32b83f55c7",
        "name": "test",
        "symbol": "mtx",
        "deployer": "0x03a7f11981a8a045e8aeaf2bafb898e61d643265",
        "block": 143074924,
        "ts": "2026-12-21T04:10:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbdc4ebebb56abcf0db7b5e68c5def6ba291085e7",
        "name": "drop8",
        "symbol": "drop8",
        "deployer": "0xf64c6dd932a85c34c2001d4d6d72bd01f6fc0051",
        "block": 143073987,
        "ts": "2026-12-21T04:08:07.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
