/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-11T04:25:05.000Z",
    "opened_at": "2026-12-11T03:25:05.000Z",
    "window_hours": 1,
    "head_block": 135252306,
    "start_block": 135219882,
    "blocks_scanned": 32424,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 292,
    "unnamed_contracts": 7,
    "via_factory": 269,
    "no_receipt": 0,
    "candidates": 299,
    "mint_events": 11700,
    "deployers": 180,
    "roots": 376,
    "cleared_multiple": 244,
    "failed_gates": 240,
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
      "mooncat",
      "open-os-source"
    ],
    "top": {
      "root": "mooncat",
      "launches": 6,
      "deployers": 6,
      "baseline_share": 0.0004,
      "multiple": 51.4,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "mooncat",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 51.4,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "os",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0004,
        "multiple": 85.6,
        "state": "MERGED",
        "reason": "open + os co-occur 100%, merged to open-os-source"
      },
      {
        "root": "source",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0004,
        "multiple": 85.6,
        "state": "MERGED",
        "reason": "open + os co-occur 100%, merged to open-os-source"
      },
      {
        "root": "open",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0005,
        "multiple": 68.5,
        "state": "MERGED",
        "reason": "open + os co-occur 100%, merged to open-os-source"
      },
      {
        "root": "uniswap",
        "launches": 29,
        "deployers": 13,
        "baseline_share": 0.0509,
        "multiple": 2,
        "state": "BELOW",
        "reason": "uniswap: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 19,
        "deployers": 11,
        "baseline_share": 0.0513,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "robinhood: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 18,
        "deployers": 3,
        "baseline_share": 0.0072,
        "multiple": 8.6,
        "state": "THIN",
        "reason": "cow: 3 deployers < 6 required"
      },
      {
        "root": "uni",
        "launches": 17,
        "deployers": 9,
        "baseline_share": 0.0424,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "uni: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 13,
        "deployers": 10,
        "baseline_share": 0.0203,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "usdg: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 10,
        "deployers": 4,
        "baseline_share": 0.0056,
        "multiple": 6.1,
        "state": "THIN",
        "reason": "aero: 4 deployers < 6 required"
      },
      {
        "root": "reward",
        "launches": 9,
        "deployers": 3,
        "baseline_share": 0.0037,
        "multiple": 8.3,
        "state": "THIN",
        "reason": "reward: 3 deployers < 6 required"
      },
      {
        "root": "minechy",
        "launches": 7,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 59.9,
        "state": "THIN",
        "reason": "minechy: 3 deployers < 6 required"
      },
      {
        "root": "openface",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 42.8,
        "state": "THIN",
        "reason": "openface: 4 deployers < 6 required"
      },
      {
        "root": "giga",
        "launches": 5,
        "deployers": 2,
        "baseline_share": 0.0041,
        "multiple": 4.2,
        "state": "BELOW",
        "reason": "giga: 4.2x over baseline < 6.0x required"
      },
      {
        "root": "amm",
        "launches": 5,
        "deployers": 2,
        "baseline_share": 0.0062,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "amm: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 5,
        "deployers": 2,
        "baseline_share": 0.0083,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "volatile: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "nft: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "game",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 27.4,
        "state": "THIN",
        "reason": "game: 4 launches < 5 required"
      },
      {
        "root": "fund",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0029,
        "multiple": 4.7,
        "state": "BELOW",
        "reason": "fund: 4.7x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.013,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "cat: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "positions: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "fullrange",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 25.7,
        "state": "THIN",
        "reason": "fullrange: 3 launches < 5 required"
      },
      {
        "root": "nu",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0011,
        "multiple": 9.3,
        "state": "THIN",
        "reason": "nu: 3 launches < 5 required"
      },
      {
        "root": "vault",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0024,
        "multiple": 4.3,
        "state": "BELOW",
        "reason": "vault: 4.3x over baseline < 6.0x required"
      },
      {
        "root": "rh",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0036,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "rh: 2.9x over baseline < 6.0x required"
      },
      {
        "root": "layerbank",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0053,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "layerbank: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0058,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "dog: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0069,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "staked: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "weth: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "aetheryn",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.1,
        "state": "THIN",
        "reason": "aetheryn: 2 launches < 5 required"
      },
      {
        "root": "bob",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.1,
        "state": "THIN",
        "reason": "bob: 2 launches < 5 required"
      },
      {
        "root": "chasing",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.1,
        "state": "THIN",
        "reason": "chasing: 2 launches < 5 required"
      },
      {
        "root": "dcty",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.1,
        "state": "THIN",
        "reason": "dcty: 2 launches < 5 required"
      },
      {
        "root": "donuts",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.1,
        "state": "THIN",
        "reason": "donuts: 2 launches < 5 required"
      },
      {
        "root": "drop",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.1,
        "state": "THIN",
        "reason": "drop: 2 launches < 5 required"
      },
      {
        "root": "eggs",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.1,
        "state": "THIN",
        "reason": "eggs: 2 launches < 5 required"
      },
      {
        "root": "filecoin",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.1,
        "state": "THIN",
        "reason": "filecoin: 2 launches < 5 required"
      },
      {
        "root": "kovasocial",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.1,
        "state": "THIN",
        "reason": "kovasocial: 2 launches < 5 required"
      },
      {
        "root": "omnivein",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.1,
        "state": "THIN",
        "reason": "omnivein: 2 launches < 5 required"
      },
      {
        "root": "owls",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.1,
        "state": "THIN",
        "reason": "owls: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x4403d54651da0c413a4c887a924a5810a9b920a5",
        "name": "memecoin",
        "symbol": "memecoin",
        "deployer": "0xabbac406c0160904cc4d3a58497b161c733e4d24",
        "block": 135252263,
        "ts": "2026-12-11T04:25:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x87308537f1f663bb18da7d77dd46a88fe62acd21",
        "name": "Kitsu coin",
        "symbol": "KITSU",
        "deployer": "0x26b7fef4677ff50411eb1237869ba1e039c65370",
        "block": 135252136,
        "ts": "2026-12-11T04:24:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xac1d4ebaaf060d1309b74d6bef58aff07ad4a376",
        "name": "corp",
        "symbol": "437",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 135252125,
        "ts": "2026-12-11T04:24:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfdb3f5388c76cebc96fa806351c86993d5370b79",
        "name": "ELF",
        "symbol": "ELF",
        "deployer": "0x0c69d4a720a666644adaec43c51c5dcabfe859fb",
        "block": 135251865,
        "ts": "2026-12-11T04:24:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf06f77b8f2aeade4e5daf9c944d32be0489e49a5",
        "name": "Truss Fund RH Vol 1",
        "symbol": "TRUSSRHV1",
        "deployer": "0xf9ee0a8ddac3e7caa79d9df8e7455c41dc38c2f1",
        "block": 135251862,
        "ts": "2026-12-11T04:24:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaec448b8d9d55e8af69e16843f5e80084008c8be",
        "name": "Open Source",
        "symbol": "OS",
        "deployer": "0x755383e579f494d6f76ba59196ea2b79b01f2db0",
        "block": 135251642,
        "ts": "2026-12-11T04:23:48.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xca0676db10638d0378dad29b282b43b599c57777",
        "name": "Status",
        "symbol": "STATUS",
        "deployer": "0xbbe076844ad4d976806a346e82bdb380b53d5f24",
        "block": 135251637,
        "ts": "2026-12-11T04:23:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x546f0500bd317db99bcba43398949e50d1b17c44",
        "name": "BTC",
        "symbol": "BTC",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 135251578,
        "ts": "2026-12-11T04:23:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8289756d47bfad8dff14a56072b6deea3a3eac75",
        "name": "Satoshi Freeze",
        "symbol": "FREEZE",
        "deployer": "0xe510a86031c1f2c3dbca539461541b8287d593b4",
        "block": 135251288,
        "ts": "2026-12-11T04:23:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe0da210a5b2ebb6ff5711992cb3a99a28a6a9624",
        "name": "test",
        "symbol": "TEST",
        "deployer": "0xedcc5e1d725b43d4a173b23ab8f8b8b1290692c9",
        "block": 135251009,
        "ts": "2026-12-11T04:22:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe7fd4748d595f0395a5b51433662cf954904bebf",
        "name": "bob",
        "symbol": "bob",
        "deployer": "0x9d81c24d28759190f028a114e3f6e100f15257ec",
        "block": 135250836,
        "ts": "2026-12-11T04:22:14.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4f03edbeeba2a9c7b35381b112eb3af72eba1e18",
        "name": "Model 7",
        "symbol": "SEVEN",
        "deployer": "0xec87a7e48c23d1ce6b5c169cec41329429d7fa71",
        "block": 135250812,
        "ts": "2026-12-11T04:22:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb959a205f6c777cfda1f1b912bc63671b43ed516",
        "name": "Open Source",
        "symbol": "OS",
        "deployer": "0xa2d10b57caf7879fde9e83bd20b4b96fbd32bed9",
        "block": 135250600,
        "ts": "2026-12-11T04:21:47.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x1ec0483139763da83c8108459cecd8aaad3c7777",
        "name": "Swarm Superintelligence",
        "symbol": "SS",
        "deployer": "0x4f845ba97596a596772ca8aebc94d459d3ef7eff",
        "block": 135250592,
        "ts": "2026-12-11T04:21:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x94f6135aa08772c63822e638dfec4b7c13f9443e",
        "name": "Aetheryn Egg V3",
        "symbol": "AEGG3",
        "deployer": "0x044c857138973e599d062113f6ac2fddd83b0075",
        "block": 135250448,
        "ts": "2026-12-11T04:21:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x20f0046aa22a30c3248f7170e9452323df6c8ab8",
        "name": "Mutant Apes RH",
        "symbol": "mutantrh",
        "deployer": "0xdce6fb43fd27d6ae88041477e0dd23d244adefac",
        "block": 135250419,
        "ts": "2026-12-11T04:21:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x22235ae6302eb6499851825538f0730150c5df06",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xb3bed59a3c7c6f08a71898711fad695a88995678",
        "block": 135250240,
        "ts": "2026-12-11T04:21:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x63c12667638f2ae6fc6ae09b43d98ec84a8586ea",
        "name": "Wrapped Staked NET",
        "symbol": "wsNET",
        "deployer": "0xf52ed80e388a08fb060ba6f98a240ce2ca868124",
        "block": 135250097,
        "ts": "2026-12-11T04:20:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa30fa36db767ad9ed3f7a60fc79526fb4d56d344",
        "name": "United States Oil Fund • Robinhood Token",
        "symbol": "USO",
        "deployer": "0x676d0de611b0ac8b95c4f4875eccbd0c0b54c230",
        "block": 135249992,
        "ts": "2026-12-11T04:20:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf8e0ab443098c0738489b5baffbd32a1341f2289",
        "name": "Borro USDG",
        "symbol": "bUSDG",
        "deployer": "0x3a17bfff7c6fb05f8c49d3d7181849e531026896",
        "block": 135249695,
        "ts": "2026-12-11T04:20:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc927e80e864a7b062c4ac801cc8cb1291f40ac69",
        "name": "ROBOT RANCH",
        "symbol": "ROBOT",
        "deployer": "0xa11c740321f286f865b8d23a3a3b2fce4af601eb",
        "block": 135249633,
        "ts": "2026-12-11T04:19:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb80d566c329543c028ee44c15bbed3e7bada5f3b",
        "name": "Open Source",
        "symbol": "OS",
        "deployer": "0x14a0104d6d662269f42623245b66962b29e3ac74",
        "block": 135249615,
        "ts": "2026-12-11T04:19:55.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8502544f9f96231359f38f72a1509d06f727a15a",
        "name": "KOTB The OG collection",
        "symbol": "KTOB",
        "deployer": "0xa11c740321f286f865b8d23a3a3b2fce4af601eb",
        "block": 135249604,
        "ts": "2026-12-11T04:19:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6018cbc75ddf47f6c0b0956fffa7046722b27d8f",
        "name": "drop2",
        "symbol": "drop2",
        "deployer": "0xa11c740321f286f865b8d23a3a3b2fce4af601eb",
        "block": 135249567,
        "ts": "2026-12-11T04:19:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4b1ebf1e70a3e93d38f968cbc35a1851b7dba725",
        "name": "Errand Bot EB",
        "symbol": "ebeb",
        "deployer": "0xeab07d6648079b2691c0b34d225e09bfb7507294",
        "block": 135249559,
        "ts": "2026-12-11T04:19:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x51a21bbd3554028774ac87b76c4efcc41bb8050f",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xb3bed59a3c7c6f08a71898711fad695a88995678",
        "block": 135249536,
        "ts": "2026-12-11T04:19:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9975de5be8a2cf3ce914f48e6665bdebae7016da",
        "name": "Surplus Credit",
        "symbol": "CREDIT",
        "deployer": "0x720e54c2de34de691951c5281d8d34437ba306c4",
        "block": 135249462,
        "ts": "2026-12-11T04:19:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfd26ce92f8ba861955236f6b9b89542520da8824",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xb3bed59a3c7c6f08a71898711fad695a88995678",
        "block": 135249372,
        "ts": "2026-12-11T04:19:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9270d07a745df477614bed9152423af0d79e1e18",
        "name": "collective inu",
        "symbol": "CI",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 135249074,
        "ts": "2026-12-11T04:18:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd15e9feddd10e558a27bad891c7793adcde99281",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x09d3a6728c3766809e10f87aaf81e5ce17576474",
        "block": 135248919,
        "ts": "2026-12-11T04:18:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa5db7e4f553725b661a36b4dec703ef5fbd57777",
        "name": "Minechy",
        "symbol": "Minechy",
        "deployer": "0x1fed441658e776602c5c820ac95b8af98e96833c",
        "block": 135248828,
        "ts": "2026-12-11T04:18:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x48baa381a8eebb5227eba0f843cc79e24f7fb4eb",
        "name": "Open Source",
        "symbol": "OS",
        "deployer": "0x39522a3bf72c91af3164c86e64a29259bed12610",
        "block": 135248752,
        "ts": "2026-12-11T04:18:19.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x32e070e0f3e0f3f8b9d7216b9b73ad035fa00087",
        "name": "QPP",
        "symbol": "QPP",
        "deployer": "0x3819f4757d8293e08bcc8d9cf2bf8320758c85d8",
        "block": 135248473,
        "ts": "2026-12-11T04:17:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa074e8d1ec24f438b328f714a7bb110a7a0bf318",
        "name": "Open Source",
        "symbol": "OS",
        "deployer": "0x8da7aef4e0d1c3c878b40dd69fa8b83cc6f39f81",
        "block": 135247880,
        "ts": "2026-12-11T04:16:44.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x21e8830de8140f4294380d767e13111ffc9a7432",
        "name": "Hearing Rumors",
        "symbol": "RUMORS",
        "deployer": "0x09d3a6728c3766809e10f87aaf81e5ce17576474",
        "block": 135247606,
        "ts": "2026-12-11T04:16:14.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xca70c2a990eb595eda8621f7c1e2e9c6938aed31",
        "name": "Aurio",
        "symbol": "AURIO",
        "deployer": "0x17a7b696ba455110bfd9171cdbc33c9e546b0f50",
        "block": 135247536,
        "ts": "2026-12-11T04:16:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x976328e7939a6dc61e8e06cd17a39ae33bb61619",
        "name": "A Meme Coin",
        "symbol": "MEME",
        "deployer": "0x78ef20288c706d1b46dbcb8c4af3368609e787cf",
        "block": 135247525,
        "ts": "2026-12-11T04:16:05.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xf6474263755623d7bebd1a09f219c1f4f3ae774d",
        "name": "qweqweqwe",
        "symbol": "qwe",
        "deployer": "0xe8477838f659137b59f9c2da5a48456341459e28",
        "block": 135247488,
        "ts": "2026-12-11T04:16:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x35697917e7d31268893d37ea278f2c6d8b6b5f28",
        "name": "The CryptHood",
        "symbol": "gg",
        "deployer": "0xf5b418626fbfd06343dfa630c1acec7f118a505e",
        "block": 135247376,
        "ts": "2026-12-11T04:15:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe93237c50d904957cf27e7b1133b510c669c2e74",
        "name": "Microsoft • Robinhood Token",
        "symbol": "MSFT",
        "deployer": "0x5fba9f0fcb897d1a9ac3510c1b7943a1663c9fd1",
        "block": 135247293,
        "ts": "2026-12-11T04:15:39.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
