/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-18T07:17:36.000Z",
    "opened_at": "2026-12-18T06:17:36.000Z",
    "window_hours": 1,
    "head_block": 140950082,
    "start_block": 140919399,
    "blocks_scanned": 30683,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 232,
    "unnamed_contracts": 8,
    "via_factory": 228,
    "no_receipt": 0,
    "candidates": 240,
    "mint_events": 7267,
    "deployers": 147,
    "roots": 307,
    "cleared_multiple": 200,
    "failed_gates": 200,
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
        "launches": 22,
        "deployers": 15,
        "baseline_share": 0.0509,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "uniswap: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 16,
        "deployers": 12,
        "baseline_share": 0.0424,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "uni: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 13,
        "deployers": 8,
        "baseline_share": 0.0513,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "robinhood: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 12,
        "deployers": 2,
        "baseline_share": 0.0072,
        "multiple": 7.2,
        "state": "THIN",
        "reason": "cow: 2 deployers < 6 required"
      },
      {
        "root": "game",
        "launches": 8,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 69,
        "state": "THIN",
        "reason": "game: 1 deployers < 6 required"
      },
      {
        "root": "bond",
        "launches": 8,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 43.1,
        "state": "THIN",
        "reason": "bond: 1 deployers < 6 required"
      },
      {
        "root": "usdg",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0203,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "usdg: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 7,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 5.4,
        "state": "BELOW",
        "reason": "aero: 5.4x over baseline < 6.0x required"
      },
      {
        "root": "borrowable",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 9.6,
        "state": "THIN",
        "reason": "borrowable: 1 deployers < 6 required"
      },
      {
        "root": "lend",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 9.6,
        "state": "THIN",
        "reason": "lend: 1 deployers < 6 required"
      },
      {
        "root": "flock",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0032,
        "multiple": 8.1,
        "state": "THIN",
        "reason": "flock: 1 deployers < 6 required"
      },
      {
        "root": "reward",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0037,
        "multiple": 7,
        "state": "THIN",
        "reason": "reward: 2 deployers < 6 required"
      },
      {
        "root": "positions",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0167,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "positions: 1.3x over baseline < 6.0x required"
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
        "root": "financial",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 32.3,
        "state": "THIN",
        "reason": "financial: 3 launches < 5 required"
      },
      {
        "root": "liberty",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 32.3,
        "state": "THIN",
        "reason": "liberty: 3 launches < 5 required"
      },
      {
        "root": "tst",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 32.3,
        "state": "THIN",
        "reason": "tst: 3 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0025,
        "multiple": 5.2,
        "state": "BELOW",
        "reason": "brownfi: 5.2x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0027,
        "multiple": 4.8,
        "state": "BELOW",
        "reason": "bf: 4.8x over baseline < 6.0x required"
      },
      {
        "root": "alandale",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0032,
        "multiple": 4,
        "state": "BELOW",
        "reason": "alandale: 4.0x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0058,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "dog: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0069,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "staked: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "weth: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "world",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0088,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "world: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "aetheryn",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "aetheryn: 2 launches < 5 required"
      },
      {
        "root": "ah",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "ah: 2 launches < 5 required"
      },
      {
        "root": "colony",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "colony: 2 launches < 5 required"
      },
      {
        "root": "dai",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "dai: 2 launches < 5 required"
      },
      {
        "root": "egg",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "egg: 2 launches < 5 required"
      },
      {
        "root": "futuro",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "futuro: 2 launches < 5 required"
      },
      {
        "root": "grub",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "grub: 2 launches < 5 required"
      },
      {
        "root": "kick",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "kick: 2 launches < 5 required"
      },
      {
        "root": "ollieiacf",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "ollieiacf: 2 launches < 5 required"
      },
      {
        "root": "runebow",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "runebow: 2 launches < 5 required"
      },
      {
        "root": "stockmon",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "stockmon: 2 launches < 5 required"
      },
      {
        "root": "tokyo",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "tokyo: 2 launches < 5 required"
      },
      {
        "root": "woof",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "woof: 2 launches < 5 required"
      },
      {
        "root": "cats",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0005,
        "multiple": 17.2,
        "state": "THIN",
        "reason": "cats: 2 launches < 5 required"
      },
      {
        "root": "stray",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0011,
        "multiple": 7.8,
        "state": "THIN",
        "reason": "stray: 2 launches < 5 required"
      },
      {
        "root": "vault",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0024,
        "multiple": 3.6,
        "state": "BELOW",
        "reason": "vault: 3.6x over baseline < 6.0x required"
      }
    ],
    "recent": [
      {
        "address": "0xbd0094100a08dbbdfccc0debb387973594b47777",
        "name": "2027",
        "symbol": "2027",
        "deployer": "0x498b1bee7a146a4d10514f2d8eb1201b447ad384",
        "block": 140949793,
        "ts": "2026-12-18T07:17:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc1d5adc963a57d24adaf63aae1bfbecab95f6edd",
        "name": "Vote-Escrowed Fables",
        "symbol": "veFABLES",
        "deployer": "0x72f03e23b4d03f20d63a21fe602f7c3c71b0d7c2",
        "block": 140949311,
        "ts": "2026-12-18T07:16:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xae48c5b26c04c39c380f4668c831b752ecb1a1c3",
        "name": "Uservault",
        "symbol": "USERVAULT",
        "deployer": "0xe1271fb6ecbf8ca09bd52e131775ecd77279b92e",
        "block": 140949309,
        "ts": "2026-12-18T07:16:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3735d8868acd60ca0c01ad7eb8bfc7393ce0c2aa",
        "name": "OffMiner",
        "symbol": "OFFM",
        "deployer": "0x3595898412fc3b1ab6405bd7bf5dab5203f2ff63",
        "block": 140949236,
        "ts": "2026-12-18T07:15:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x19e2b52fc1607786d0645e4ef21a2bd45ad71943",
        "name": "WEN_VLAD?",
        "symbol": "WEN",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 140949215,
        "ts": "2026-12-18T07:15:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x63c12667638f2ae6fc6ae09b43d98ec84a8586ea",
        "name": "Wrapped Staked NET",
        "symbol": "wsNET",
        "deployer": "0x9fe3074f0034342385cfa6c0672522aea9cc754f",
        "block": 140948502,
        "ts": "2026-12-18T07:14:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xefe815308b7eb02742814508058364c0dc417777",
        "name": "XRP CASH",
        "symbol": "Xrp Cash",
        "deployer": "0x7485fbfd99993dab4c9964f53791e40d14253c97",
        "block": 140948459,
        "ts": "2026-12-18T07:14:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8bf5fa59a05a4e313350463fec76a1f74fe063fd",
        "name": "HashBlokz",
        "symbol": "HASH",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 140948417,
        "ts": "2026-12-18T07:14:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x507a3a88ab1451acdde5af9322cd4b57960a0087",
        "name": "Tai The Okapi",
        "symbol": "Tai",
        "deployer": "0x975472687dafa559792952705f02e1d2e22756c2",
        "block": 140948236,
        "ts": "2026-12-18T07:13:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa2024391902398d7f25f60b82f12e36fecbfcaa8",
        "name": "GAWSWRLD RH",
        "symbol": "8453",
        "deployer": "0xabf8d16a8814010af7f36ab51102192ad36d3a3c",
        "block": 140948007,
        "ts": "2026-12-18T07:13:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4abc19c0f3a288dd898b6cc71add9e4118a652f7",
        "name": "Effective Optimism",
        "symbol": "e/opt",
        "deployer": "0x77d3bbbfa3788fb5b2f3c136286b544243bbdbee",
        "block": 140947838,
        "ts": "2026-12-18T07:13:05.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xee715700dbd75a9623d4acbf684c8b46830e6c50",
        "name": "Synthetic Droids: Generation 1",
        "symbol": "UNIT",
        "deployer": "0x21dbdb635d9976315ff14290cf76cbab5db6cf00",
        "block": 140947828,
        "ts": "2026-12-18T07:13:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x46f910d878b82745547617cd9b86b453c9927777",
        "name": "Jensen Huang'S Dog",
        "symbol": "NIKO",
        "deployer": "0xa7ba884561771e707f7f29bd5388b77f1e470daf",
        "block": 140947507,
        "ts": "2026-12-18T07:12:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0ae16f493dc9d9bf3802c584e4dc9d68f2669722",
        "name": "Branchpoint",
        "symbol": "BRANCH",
        "deployer": "0x076235b20b6e866dde20d236936b73777d33ccdf",
        "block": 140947040,
        "ts": "2026-12-18T07:11:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe62a5f67516dbdba2aa28b1512c8ff44e42cb5c3",
        "name": "Alandale Positions NFT-V2",
        "symbol": "LUTE-POS",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 140946952,
        "ts": "2026-12-18T07:11:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbc712b9726e6346e9c700df14b2a6a558efd222a",
        "name": "Cow Alandale Robinhood USDG-NET",
        "symbol": "cowAlandaleRobinhoodUSDG-NET",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 140946952,
        "ts": "2026-12-18T07:11:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa9d7dad97aabee16252d71c699892be8a9cb8853",
        "name": "Reward Cow Alandale Robinhood USDG-NET",
        "symbol": "rcowAlandaleRobinhoodUSDG-NET",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 140946952,
        "ts": "2026-12-18T07:11:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb181fd84a81152c37a021450e0f18e9c74c27f1c",
        "name": "Wrapped Snap • Robinhood Token",
        "symbol": "wSNAP",
        "deployer": "0xcd6d31bd8fb8e4100b9cb916cd9a92d884f58355",
        "block": 140946906,
        "ts": "2026-12-18T07:11:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe689a782f9a9d5e2d8c3270aac2ca1cb0e4377aa",
        "name": "Runebow",
        "symbol": "RUNEBOW",
        "deployer": "0x14ebb220d75bb4919df3536a07820cdbe1671b22",
        "block": 140946098,
        "ts": "2026-12-18T07:09:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd3f9bda8c02af90347f40fd040c3e2492bfd1fc3",
        "name": "Runebow",
        "symbol": "RNBW",
        "deployer": "0x09714e6b1fb7a47e29281fd2f2b55b6ed72ad663",
        "block": 140945959,
        "ts": "2026-12-18T07:09:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb6815ccfbbe501345b0bcd50dccb51b8be5b9763",
        "name": "TSSS",
        "symbol": "TSSS",
        "deployer": "0xadc8847fbf6984d4b900254a87ecacd768590620",
        "block": 140945546,
        "ts": "2026-12-18T07:08:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xef6f4cbd469c35952e83728b68404f8eb60129e8",
        "name": "Sakura",
        "symbol": "SAKURA",
        "deployer": "0xcc2847f813f95ee850ef2820bf52c5eb920d8bad",
        "block": 140945487,
        "ts": "2026-12-18T07:08:30.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xb2a5ccfd2df672e97ff1107e465bfbc392ba2d8e",
        "name": "Aetheryn V3",
        "symbol": "AETH3",
        "deployer": "0x0fb86b24fadc4f08e2ee4ffa5af5aa5190e35e5e",
        "block": 140944867,
        "ts": "2026-12-18T07:07:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8fb5f286580e29b67f19d97e079b0253a13e213d",
        "name": "aurumnet",
        "symbol": "AURUMNET",
        "deployer": "0xa782d9a7e2bc08e04de871abdff998dd08aa0e66",
        "block": 140944732,
        "ts": "2026-12-18T07:07:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9230edb766488dc9fa6b1b844d4a4698ebbb77b4",
        "name": "Kelkai",
        "symbol": "TSL",
        "deployer": "0x23a4d74e62af68736a4576d7916257cfee1c18e1",
        "block": 140944714,
        "ts": "2026-12-18T07:06:58.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x0bf85d7dfa0de5d4ba8776bf848f187b53276bfc",
        "name": "Nami CL Positions",
        "symbol": "NAMI-CL-POS",
        "deployer": "0x9fcbe8ad5caa346cd4e4f5b0497d177d330ff90b",
        "block": 140944324,
        "ts": "2026-12-18T07:06:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x890f3ecdcf55a9a47ded8a1184b1a59a6f2fee73",
        "name": "Cats EVM",
        "symbol": "CATS",
        "deployer": "0x2d20e1158286970afa927e2dc336896ac6de4c0b",
        "block": 140944316,
        "ts": "2026-12-18T07:06:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2eb64a27651a4bc6f6d5658a3b392fd4dac099c4",
        "name": "Tokyo Futuro Fighters",
        "symbol": "TFFIGHT",
        "deployer": "0xf9ae0d53cf625cc11e50437aaa1582a0af7ab775",
        "block": 140944290,
        "ts": "2026-12-18T07:06:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x94f6135aa08772c63822e638dfec4b7c13f9443e",
        "name": "Aetheryn Egg V3",
        "symbol": "AEGG3",
        "deployer": "0x61d7359196ee40cb9ef15a4a40f4c2afcc11e26e",
        "block": 140944027,
        "ts": "2026-12-18T07:05:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5be5b092ad0d1f0c81f394f0e00086196115779c",
        "name": "Goldstein Robinhood Chain Index",
        "symbol": "gHOOD",
        "deployer": "0x4f5afc62098c36e6d8d018f26f8f6785bba4dbd3",
        "block": 140943990,
        "ts": "2026-12-18T07:05:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7334e95c2b484d19c34c6f2998288aba4faa0087",
        "name": "VANA",
        "symbol": "VANA",
        "deployer": "0x975472687dafa559792952705f02e1d2e22756c2",
        "block": 140943920,
        "ts": "2026-12-18T07:05:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xde770c84fe66e063336b31737cfe9790f18c4087",
        "name": "Spark Savings USDG",
        "symbol": "spUSDG",
        "deployer": "0x069caf266e3b1e39ed10ccf9dbaf1a5c856086a2",
        "block": 140943523,
        "ts": "2026-12-18T07:04:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x727091ddd57558e612216c1cde6ed26f01c91431",
        "name": "TBST",
        "symbol": "TBST",
        "deployer": "0x9816eb13939bbadda1b2b0c2190a5472badd5d04",
        "block": 140943319,
        "ts": "2026-12-18T07:04:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x825970ba5408e7e86f443eaeeb1e89a5e14f083c",
        "name": "QUACKIEZZZ",
        "symbol": "QUACK",
        "deployer": "0xb38a349d6379be68a65f13945cbaab83cb081e08",
        "block": 140942150,
        "ts": "2026-12-18T07:02:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x98531fa164b1fedad02b9afaa980b8ee91317dc3",
        "name": "Renn Finance",
        "symbol": "RENN",
        "deployer": "0xca4e10acfcabe8f33ce23ac5432ae595f5c82a92",
        "block": 140942131,
        "ts": "2026-12-18T07:02:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaeb2232f7c5819211c165a4ae2d9560741e78602",
        "name": "Lard Lad Donuts",
        "symbol": "LLD",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 140942006,
        "ts": "2026-12-18T07:02:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa5ecdf6f3c2e1bb7912bfee1bc26b8905f0015b4",
        "name": "TST",
        "symbol": "TST",
        "deployer": "0xd04f1195532650362336d3fc5c0eba3a2a7e259c",
        "block": 140941982,
        "ts": "2026-12-18T07:02:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7902c1c4a968aeb7a300e978c4ade54b500458fa",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x1a37115db9a3e1b8bcac38601ce84329dea381f7",
        "block": 140941560,
        "ts": "2026-12-18T07:01:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x30de7ae4c9578d110a97367ede9f7765cdce06ea",
        "name": "Pangea",
        "symbol": "PANGEA",
        "deployer": "0xd0dcacd0135d463b553bf7ac8c68f32fa178c279",
        "block": 140941506,
        "ts": "2026-12-18T07:01:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9f259c294ca75184753f2bae33d5be26eb6e40c3",
        "name": "Shift Arcus Vault",
        "symbol": "arcusUSD",
        "deployer": "0x2f27b874a61e9d1b6df15c6b6d66aab0101c863f",
        "block": 140941418,
        "ts": "2026-12-18T07:01:11.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
