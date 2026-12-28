/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-28T00:29:57.000Z",
    "opened_at": "2026-12-27T23:29:57.000Z",
    "window_hours": 1,
    "head_block": 147989105,
    "start_block": 147960397,
    "blocks_scanned": 28708,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 244,
    "unnamed_contracts": 1,
    "via_factory": 215,
    "no_receipt": 0,
    "candidates": 245,
    "mint_events": 8770,
    "deployers": 141,
    "roots": 386,
    "cleared_multiple": 287,
    "failed_gates": 284,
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
      "evil-language-model"
    ],
    "top": null,
    "rows": [
      {
        "root": "evil",
        "launches": 22,
        "deployers": 22,
        "baseline_share": 0.0004,
        "multiple": 225.4,
        "state": "MERGED",
        "reason": "evil + language co-occur 100%, merged to evil-language-model"
      },
      {
        "root": "language",
        "launches": 22,
        "deployers": 22,
        "baseline_share": 0.0004,
        "multiple": 225.4,
        "state": "MERGED",
        "reason": "evil + language co-occur 100%, merged to evil-language-model"
      },
      {
        "root": "model",
        "launches": 22,
        "deployers": 22,
        "baseline_share": 0.0004,
        "multiple": 225.4,
        "state": "MERGED",
        "reason": "evil + language co-occur 100%, merged to evil-language-model"
      },
      {
        "root": "usdg",
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0203,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "usdg: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "nvda",
        "launches": 8,
        "deployers": 2,
        "baseline_share": 0.0024,
        "multiple": 13.7,
        "state": "THIN",
        "reason": "nvda: 2 deployers < 6 required"
      },
      {
        "root": "game",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 41,
        "state": "THIN",
        "reason": "game: 1 deployers < 6 required"
      },
      {
        "root": "bond",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 25.6,
        "state": "THIN",
        "reason": "bond: 1 deployers < 6 required"
      },
      {
        "root": "uniswap",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0509,
        "multiple": 0.4,
        "state": "BELOW",
        "reason": "uniswap: 0.4x over baseline < 6.0x required"
      },
      {
        "root": "brownfi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 6.6,
        "state": "THIN",
        "reason": "brownfi: 4 launches < 5 required"
      },
      {
        "root": "bf",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0027,
        "multiple": 6.1,
        "state": "THIN",
        "reason": "bf: 4 launches < 5 required"
      },
      {
        "root": "borrowable",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 6.1,
        "state": "THIN",
        "reason": "borrowable: 4 launches < 5 required"
      },
      {
        "root": "lend",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 6.1,
        "state": "THIN",
        "reason": "lend: 4 launches < 5 required"
      },
      {
        "root": "fund",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0029,
        "multiple": 5.7,
        "state": "BELOW",
        "reason": "fund: 5.7x over baseline < 6.0x required"
      },
      {
        "root": "flock",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0032,
        "multiple": 5.1,
        "state": "BELOW",
        "reason": "flock: 5.1x over baseline < 6.0x required"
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
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "nft: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "ghood",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 30.7,
        "state": "THIN",
        "reason": "ghood: 3 launches < 5 required"
      },
      {
        "root": "baby",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0023,
        "multiple": 5.3,
        "state": "BELOW",
        "reason": "baby: 5.3x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0058,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "dog: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "weth: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0424,
        "multiple": 0.3,
        "state": "BELOW",
        "reason": "uni: 0.3x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0513,
        "multiple": 0.2,
        "state": "BELOW",
        "reason": "robinhood: 0.2x over baseline < 6.0x required"
      },
      {
        "root": "apes",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.5,
        "state": "THIN",
        "reason": "apes: 2 launches < 5 required"
      },
      {
        "root": "boobl",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.5,
        "state": "THIN",
        "reason": "boobl: 2 launches < 5 required"
      },
      {
        "root": "booble",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.5,
        "state": "THIN",
        "reason": "booble: 2 launches < 5 required"
      },
      {
        "root": "colony",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.5,
        "state": "THIN",
        "reason": "colony: 2 launches < 5 required"
      },
      {
        "root": "donuts",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.5,
        "state": "THIN",
        "reason": "donuts: 2 launches < 5 required"
      },
      {
        "root": "door",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.5,
        "state": "THIN",
        "reason": "door: 2 launches < 5 required"
      },
      {
        "root": "ef",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.5,
        "state": "THIN",
        "reason": "ef: 2 launches < 5 required"
      },
      {
        "root": "eggs",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.5,
        "state": "THIN",
        "reason": "eggs: 2 launches < 5 required"
      },
      {
        "root": "fullrange",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.5,
        "state": "THIN",
        "reason": "fullrange: 2 launches < 5 required"
      },
      {
        "root": "futuro",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.5,
        "state": "THIN",
        "reason": "futuro: 2 launches < 5 required"
      },
      {
        "root": "hedwig",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.5,
        "state": "THIN",
        "reason": "hedwig: 2 launches < 5 required"
      },
      {
        "root": "isekai",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.5,
        "state": "THIN",
        "reason": "isekai: 2 launches < 5 required"
      },
      {
        "root": "lista",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.5,
        "state": "THIN",
        "reason": "lista: 2 launches < 5 required"
      },
      {
        "root": "miner",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.5,
        "state": "THIN",
        "reason": "miner: 2 launches < 5 required"
      },
      {
        "root": "mining",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.5,
        "state": "THIN",
        "reason": "mining: 2 launches < 5 required"
      },
      {
        "root": "other",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.5,
        "state": "THIN",
        "reason": "other: 2 launches < 5 required"
      },
      {
        "root": "pythia",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.5,
        "state": "THIN",
        "reason": "pythia: 2 launches < 5 required"
      },
      {
        "root": "tokyo",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.5,
        "state": "THIN",
        "reason": "tokyo: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x9b16b751b59a97720afc50d6fd57987a828c63ce",
        "name": "Evil Language Model",
        "symbol": "ELM",
        "deployer": "0x593368dee89c967aba340f8050069b3512bf6c8e",
        "block": 147988754,
        "ts": "2026-12-28T00:29:14.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xb288a2791342b9722d469c1468469d72d7e7e6c1",
        "name": "Test Token C",
        "symbol": "MTESTC",
        "deployer": "0xa66dd33b8a7a72ad45fd6a6dcdde010738f15d06",
        "block": 147988520,
        "ts": "2026-12-28T00:28:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3aa5cd174a1e7da904d5580ac48824db88732f30",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xdbbf4f2775a092a6b3343c666eb9c807eb6a2171",
        "block": 147988092,
        "ts": "2026-12-28T00:27:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x90ae745fcec2b71c1f100f9ccf8b41128da43e62",
        "name": "Pepe++",
        "symbol": "PEPE",
        "deployer": "0xdbbf4f2775a092a6b3343c666eb9c807eb6a2171",
        "block": 147987974,
        "ts": "2026-12-28T00:27:33.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x1e1c0069b8ffc1c8a9a8d673348b857483607777",
        "name": "BROCREW",
        "symbol": "BROCREW",
        "deployer": "0xa2cff289bf88fc2e4e0af0a9e95c4460876dae0e",
        "block": 147987898,
        "ts": "2026-12-28T00:27:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0744edc32086c85bbfd6549ccf4da3e891c9764d",
        "name": "GrowBlocks Driver License",
        "symbol": "GBDL",
        "deployer": "0xe987496ef36d0acda9834eb8b0f95878155021c3",
        "block": 147987863,
        "ts": "2026-12-28T00:27:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2771a2a2820d0ad79f49869c3265fd14f39847c3",
        "name": "Texmon",
        "symbol": "TEXMON",
        "deployer": "0x9bd3078ee78d2088dad5d58a517e2f93a8414573",
        "block": 147987787,
        "ts": "2026-12-28T00:27:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x367f2e1a0c8d9710ec7359962e65a314cc09cda2",
        "name": "Evil Language Model",
        "symbol": "ELM",
        "deployer": "0x46e29e6b286edeb6defaccb3b61df1b2f443a992",
        "block": 147987643,
        "ts": "2026-12-28T00:26:48.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x941ec2e5e41c143f02d82a9cac76116151bb1e18",
        "name": "zucking",
        "symbol": "ZUCKING",
        "deployer": "0xf3e2cfc54fefefdcf979cefa91a60aecf93181e7",
        "block": 147987476,
        "ts": "2026-12-28T00:26:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xed53e67bd06e7dc3df4d53d183daf326d7897777",
        "name": "Agent Diary",
        "symbol": "AD",
        "deployer": "0x7af917d45a4900bb0e56eb162f519a19a3b81918",
        "block": 147987425,
        "ts": "2026-12-28T00:26:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf96f8a003e40d4537c25dc7f668e35ac24bf07f8",
        "name": "AXE",
        "symbol": "AXE",
        "deployer": "0xe12a9141984e8c3461805bf28dfca4eb385d00ff",
        "block": 147987015,
        "ts": "2026-12-28T00:25:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0cf333f0c8aeb8de92cc305f29d126ac95862d69",
        "name": "DARN",
        "symbol": "DARN",
        "deployer": "0x37d214e2958b9ed16a54c44a28c950173acaeaf7",
        "block": 147986902,
        "ts": "2026-12-28T00:25:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4154532b96cff60d282d55836f76bf11d8808bf5",
        "name": "booble",
        "symbol": "BOOBL",
        "deployer": "0xf6f03ab1ae545d0c2a05df31502252868918df3e",
        "block": 147986727,
        "ts": "2026-12-28T00:24:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x44d923ae37b619d188c74dc5e8df2692ab7f414c",
        "name": "FullRange-BOOBL-USDG-10000-0",
        "symbol": "FullRange-BOOBL-USDG-10000-0",
        "deployer": "0xf6f03ab1ae545d0c2a05df31502252868918df3e",
        "block": 147986727,
        "ts": "2026-12-28T00:24:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1dd5e6d85dff35e14b53b7c21e93ff1475bec41c",
        "name": "Signal booble",
        "symbol": "sBOOBL",
        "deployer": "0xf6f03ab1ae545d0c2a05df31502252868918df3e",
        "block": 147986727,
        "ts": "2026-12-28T00:24:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa0e431c53cca57f1d60a970f5f4b6c1b46f6c56a",
        "name": "Topaz Auto Manage WETH/USDG",
        "symbol": "tAM-WETH-USDG",
        "deployer": "0xd87482a58464dd86bf1be78c6de3ca8d6c23f2ad",
        "block": 147986562,
        "ts": "2026-12-28T00:24:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1c92485a9e25f382741084b463332b20d88287bc",
        "name": "Flock Lend Borrowable",
        "symbol": "bFLOCK",
        "deployer": "0xe808f3cf00ee276804d0685d20ae67d5cd320eca",
        "block": 147985959,
        "ts": "2026-12-28T00:23:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8705292533c47133ba496cb2053d0aa8cc5e82af",
        "name": "Ravenhood Isolated WETH Lending Vault (WETH/UP)",
        "symbol": "rvhiWETH",
        "deployer": "0xe808f3cf00ee276804d0685d20ae67d5cd320eca",
        "block": 147985959,
        "ts": "2026-12-28T00:23:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa21ceb4cf145a87760bc96619e03bc3e83f29d92",
        "name": "Flock Lend Borrowable",
        "symbol": "bFLOCK",
        "deployer": "0xe808f3cf00ee276804d0685d20ae67d5cd320eca",
        "block": 147985959,
        "ts": "2026-12-28T00:23:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2226d9c5da57ffc480a2ef0346afc3198fad50fe",
        "name": "Flock Lend Borrowable",
        "symbol": "bFLOCK",
        "deployer": "0xe808f3cf00ee276804d0685d20ae67d5cd320eca",
        "block": 147985959,
        "ts": "2026-12-28T00:23:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8281c5b4658a5ef2cb14d6d12c5ac4b0381604a2",
        "name": "Flock Lend Borrowable",
        "symbol": "bFLOCK",
        "deployer": "0xe808f3cf00ee276804d0685d20ae67d5cd320eca",
        "block": 147985959,
        "ts": "2026-12-28T00:23:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x92b6decad0486740599ded3bd5756b0808b40293",
        "name": "Evil Language Model",
        "symbol": "ELM",
        "deployer": "0x714f495250d419ca19d204c1072da8e3548e8ae8",
        "block": 147985898,
        "ts": "2026-12-28T00:23:06.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xba15ceb4359c7b324f9b4a3c47fd90317777efb4",
        "name": "MAG-7",
        "symbol": "MAG7",
        "deployer": "0x37d214e2958b9ed16a54c44a28c950173acaeaf7",
        "block": 147985881,
        "ts": "2026-12-28T00:23:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7e187fe67ae04c1b1738f01b424656390e45e1c9",
        "name": "TETRAVAULT",
        "symbol": "TETRA",
        "deployer": "0xf2a21049679cbb7743c1cdbe2c8d0bb637c860ec",
        "block": 147985790,
        "ts": "2026-12-28T00:22:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x48ae70648dd9fb2e30c700434a550ee167a58606",
        "name": "Grok Bot Can Build",
        "symbol": "BOTBUILD",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 147985663,
        "ts": "2026-12-28T00:22:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x801ea3b6f3dc8d309232c4c8ae1aaee4f5569733",
        "name": "Evil Language Model",
        "symbol": "ELM",
        "deployer": "0xbe5ae6f642683a6bc33be004e2eaa8f565172c66",
        "block": 147985612,
        "ts": "2026-12-28T00:22:31.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4e1ae741961ec1bd7fae62e7a2ea34baa32c84e5",
        "name": "Sintra",
        "symbol": "SINTRA",
        "deployer": "0x8d6d473ca5029f5ac8b08af3e4e158cc8c2173f4",
        "block": 147985423,
        "ts": "2026-12-28T00:22:08.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x57e7974ee950428400cace7449a3e303b713549e",
        "name": "Evil Language Model",
        "symbol": "ELM",
        "deployer": "0x490c631d3be68a7f32260943c57e8abd2b11727e",
        "block": 147985024,
        "ts": "2026-12-28T00:21:21.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x5b69f1e127cb8cbe0b3880e8c1411185ae719e37",
        "name": "Heeshilio",
        "symbol": "HEESH",
        "deployer": "0x37d214e2958b9ed16a54c44a28c950173acaeaf7",
        "block": 147984943,
        "ts": "2026-12-28T00:21:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5c689324312fc8ef13b491e32774b4424aaf4e79",
        "name": "test",
        "symbol": "TEST",
        "deployer": "0x37d214e2958b9ed16a54c44a28c950173acaeaf7",
        "block": 147984906,
        "ts": "2026-12-28T00:21:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x77ed45aba441bd651dba3356637a778362128425",
        "name": "Diversified Donuts",
        "symbol": "DD",
        "deployer": "0x37d214e2958b9ed16a54c44a28c950173acaeaf7",
        "block": 147984888,
        "ts": "2026-12-28T00:21:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa2828ea725a0b82b26cfa16151bf4d657e4b7777",
        "name": "TimelineXray",
        "symbol": "XRAY",
        "deployer": "0x7724b3b8945b40ed09fc6518fe4d660ef6fada21",
        "block": 147984863,
        "ts": "2026-12-28T00:21:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf8e0ab443098c0738489b5baffbd32a1341f2289",
        "name": "Borro USDG",
        "symbol": "bUSDG",
        "deployer": "0x3a17bfff7c6fb05f8c49d3d7181849e531026896",
        "block": 147984379,
        "ts": "2026-12-28T00:20:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9709c62144ab1d441d9897989fe91edeca3afba8",
        "name": "SLOPER",
        "symbol": "SLOPER",
        "deployer": "0xb072d9989449988adb6ca9d46d3461fed92be353",
        "block": 147984353,
        "ts": "2026-12-28T00:20:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7118b88dec3198aff990f4a35a3c79b970d542a7",
        "name": "Evil Language Model",
        "symbol": "ELM",
        "deployer": "0x7a8289bb33cc1567bcd4c6d23224b97ab1c3ca51",
        "block": 147984138,
        "ts": "2026-12-28T00:19:35.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x9b96d19d519694a991b9ffb34e5a200bd8fb8fbb",
        "name": "WSM",
        "symbol": "WSM",
        "deployer": "0x37d214e2958b9ed16a54c44a28c950173acaeaf7",
        "block": 147984112,
        "ts": "2026-12-28T00:19:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x35e21e50f547396efc8b6fd040af1c32b4d1e74a",
        "name": "Kitty",
        "symbol": "KITTY",
        "deployer": "0x37d214e2958b9ed16a54c44a28c950173acaeaf7",
        "block": 147984036,
        "ts": "2026-12-28T00:19:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7dbf0fd07737acc04227f52423b0aacbe4dde03a",
        "name": "Baby Hedwig",
        "symbol": "Hedwig",
        "deployer": "0x6b54922bb7e1a1f0e3026d1f982e803b39ec0e48",
        "block": 147983640,
        "ts": "2026-12-28T00:18:32.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x06e10a833c2447ba5ec840fb80c64eb099976d1e",
        "name": "MEMO",
        "symbol": "MEMO",
        "deployer": "0x37d214e2958b9ed16a54c44a28c950173acaeaf7",
        "block": 147983451,
        "ts": "2026-12-28T00:18:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb4590c624a65f9fd1372413e93f115017e479891",
        "name": "LAPTOP",
        "symbol": "LAPTOP",
        "deployer": "0x2b524c6ecc61ed3650b0cc2c275eb6bcdb15af4d",
        "block": 147983196,
        "ts": "2026-12-28T00:17:37.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
