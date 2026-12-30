/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-30T02:52:04.000Z",
    "opened_at": "2026-12-30T01:52:04.000Z",
    "window_hours": 1,
    "head_block": 149501096,
    "start_block": 149472927,
    "blocks_scanned": 28169,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 222,
    "unnamed_contracts": 0,
    "via_factory": 211,
    "no_receipt": 0,
    "candidates": 222,
    "mint_events": 6174,
    "deployers": 141,
    "roots": 340,
    "cleared_multiple": 235,
    "failed_gates": 235,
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
        "root": "robinhood",
        "launches": 10,
        "deployers": 5,
        "baseline_share": 0.0513,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "robinhood: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0203,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "usdg: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "game",
        "launches": 7,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 63.1,
        "state": "THIN",
        "reason": "game: 1 deployers < 6 required"
      },
      {
        "root": "bond",
        "launches": 7,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 39.4,
        "state": "THIN",
        "reason": "bond: 1 deployers < 6 required"
      },
      {
        "root": "elon",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0065,
        "multiple": 4.2,
        "state": "BELOW",
        "reason": "elon: 4.2x over baseline < 6.0x required"
      },
      {
        "root": "live",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 56.3,
        "state": "THIN",
        "reason": "live: 4 deployers < 6 required"
      },
      {
        "root": "until",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 56.3,
        "state": "THIN",
        "reason": "until: 4 deployers < 6 required"
      },
      {
        "root": "kaskad",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.001,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "kaskad: 1 deployers < 6 required"
      },
      {
        "root": "liquid",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0044,
        "multiple": 5.1,
        "state": "BELOW",
        "reason": "liquid: 5.1x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "nft: 1.1x over baseline < 6.0x required"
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
        "root": "am",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 45,
        "state": "THIN",
        "reason": "am: 4 launches < 5 required"
      },
      {
        "root": "correcting",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 45,
        "state": "THIN",
        "reason": "correcting: 4 launches < 5 required"
      },
      {
        "root": "selora",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 45,
        "state": "THIN",
        "reason": "selora: 4 launches < 5 required"
      },
      {
        "root": "als",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0014,
        "multiple": 12.9,
        "state": "THIN",
        "reason": "als: 4 launches < 5 required"
      },
      {
        "root": "shares",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0014,
        "multiple": 12.9,
        "state": "THIN",
        "reason": "shares: 4 launches < 5 required"
      },
      {
        "root": "no",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.002,
        "multiple": 9,
        "state": "THIN",
        "reason": "no: 4 launches < 5 required"
      },
      {
        "root": "alandale",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0032,
        "multiple": 5.6,
        "state": "BELOW",
        "reason": "alandale: 5.6x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0058,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "dog: 3.1x over baseline < 6.0x required"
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
        "root": "marlix",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 33.8,
        "state": "THIN",
        "reason": "marlix: 3 launches < 5 required"
      },
      {
        "root": "slr",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 33.8,
        "state": "THIN",
        "reason": "slr: 3 launches < 5 required"
      },
      {
        "root": "income",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0009,
        "multiple": 15,
        "state": "THIN",
        "reason": "income: 3 launches < 5 required"
      },
      {
        "root": "quantum",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0014,
        "multiple": 9.7,
        "state": "THIN",
        "reason": "quantum: 3 launches < 5 required"
      },
      {
        "root": "musk",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0015,
        "multiple": 9,
        "state": "THIN",
        "reason": "musk: 3 launches < 5 required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "weth: 1.9x over baseline < 6.0x required"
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
        "root": "babystars",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "babystars: 2 launches < 5 required"
      },
      {
        "root": "double",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "double: 2 launches < 5 required"
      },
      {
        "root": "epic",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "epic: 2 launches < 5 required"
      },
      {
        "root": "general",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "general: 2 launches < 5 required"
      },
      {
        "root": "glorp",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "glorp: 2 launches < 5 required"
      },
      {
        "root": "grub",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "grub: 2 launches < 5 required"
      },
      {
        "root": "hack",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "hack: 2 launches < 5 required"
      },
      {
        "root": "join",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "join: 2 launches < 5 required"
      },
      {
        "root": "joinus",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "joinus: 2 launches < 5 required"
      },
      {
        "root": "laugh",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "laugh: 2 launches < 5 required"
      },
      {
        "root": "luffy",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "luffy: 2 launches < 5 required"
      },
      {
        "root": "pie",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "pie: 2 launches < 5 required"
      },
      {
        "root": "rugnarok",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "rugnarok: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xbbb6c29bcc3a1028a2b54310df73f4f7a3bcb373",
        "name": "Anthropic, PBC Class A Common Stock • Robinhood Token",
        "symbol": "ANT",
        "deployer": "0x48cca0b93a82b001e63f27fd55a74ec5bf5aadb0",
        "block": 149501048,
        "ts": "2026-12-30T02:51:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x521838b697aa7f518f90bc7dd3f3523dc0b7b515",
        "name": "Selora",
        "symbol": "SLRCAT",
        "deployer": "0xe03539cfff44e9d24ca9271b86433ea2a41406dc",
        "block": 149500924,
        "ts": "2026-12-30T02:51:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x282b3c5205e0aca68ea7adebcf556f0739c77777",
        "name": "Bottomcoin",
        "symbol": "BOTTOMCOIN",
        "deployer": "0x08cdbdf213de0383bd9a4b06389b7d56610a78de",
        "block": 149500902,
        "ts": "2026-12-30T02:51:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4e9d297eb9fe8da6ae3d206a45c3885b17367777",
        "name": "The Woodpecker",
        "symbol": "PIE",
        "deployer": "0x8ab4034ef2ffb33397b8b1de1a6c379f1b400012",
        "block": 149500591,
        "ts": "2026-12-30T02:50:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd81c76dd6d6ddad71a18f4c378ac637ea2a17777",
        "name": "The Woodpecker",
        "symbol": "Pie",
        "deployer": "0x0f99a51fc9f7f2687e11b71be5e1a59a84d338f4",
        "block": 149500493,
        "ts": "2026-12-30T02:50:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x383814a5e79870f3ac8c5202b84fda8e89f368f2",
        "name": "QUANTPERP",
        "symbol": "QUANT",
        "deployer": "0xb35bfa4f94287000b525c1d98aae267aca1687aa",
        "block": 149500443,
        "ts": "2026-12-30T02:50:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa73c70474aa7cad0ba53f942ee5adc1e0acb7777",
        "name": "Chud",
        "symbol": "CHUD",
        "deployer": "0xa8315de60b9b42c00abe95041e8534e36d79eac4",
        "block": 149500315,
        "ts": "2026-12-30T02:50:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xac1cfa528c3d6127d37a0558a6a82d763b8c2602",
        "name": "Google Hack",
        "symbol": "HACK",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 149500241,
        "ts": "2026-12-30T02:50:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x15a2531d8481eb4a5314543686f6c6580a037777",
        "name": "Intrana INT",
        "symbol": "INT",
        "deployer": "0x0467cca19bfa7950bd55d3fb8897f7bfaf8f70ec",
        "block": 149500195,
        "ts": "2026-12-30T02:50:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x321496a5fac7c0cc5fa6a0bf2162d0fc44fa7777",
        "name": "Bend Lang",
        "symbol": "BEND",
        "deployer": "0x6bdc2c784bdb8ae63851d00b6a03febadb5c778b",
        "block": 149500188,
        "ts": "2026-12-30T02:50:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbc712b9726e6346e9c700df14b2a6a558efd222a",
        "name": "Cow Alandale Robinhood USDG-NET",
        "symbol": "cowAlandaleRobinhoodUSDG-NET",
        "deployer": "0x82cb0133cced343b459aeb534423b3acbbf664c8",
        "block": 149500057,
        "ts": "2026-12-30T02:49:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa9d7dad97aabee16252d71c699892be8a9cb8853",
        "name": "Reward Cow Alandale Robinhood USDG-NET",
        "symbol": "rcowAlandaleRobinhoodUSDG-NET",
        "deployer": "0x82cb0133cced343b459aeb534423b3acbbf664c8",
        "block": 149500057,
        "ts": "2026-12-30T02:49:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x857b3971e8038a8f8e2c0da797145447efbf6b86",
        "name": "Moo Beefy Alandale Robinhood USDG-NET",
        "symbol": "mooBeefyAlandaleRobinhoodUSDG-NET",
        "deployer": "0x82cb0133cced343b459aeb534423b3acbbf664c8",
        "block": 149500057,
        "ts": "2026-12-30T02:49:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1b0e319c6a659f002271b69db8a7df2f911c153e",
        "name": "GameStop • Robinhood Token",
        "symbol": "GME",
        "deployer": "0x5fba9f0fcb897d1a9ac3510c1b7943a1663c9fd1",
        "block": 149499762,
        "ts": "2026-12-30T02:49:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x88ad8ddf1e3898412146a534538d418c6f8a9062",
        "name": "STANDARD",
        "symbol": "STANDARD",
        "deployer": "0x602160f62d420e9154fc5167243440891d6efb4b",
        "block": 149499754,
        "ts": "2026-12-30T02:49:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3e7c6dc1a344247e58af6c7d1676206bcd977902",
        "name": "Cozy Quest",
        "symbol": "COZY",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 149499260,
        "ts": "2026-12-30T02:48:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x24e2420ae55a5ae5b96c0199360a780622a54234",
        "name": "Index Basket INCOME",
        "symbol": "IB-INCOME",
        "deployer": "0x3b7ff27a56c1b03d3c76421d640c62021f3b2ced",
        "block": 149498693,
        "ts": "2026-12-30T02:46:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x31161d34d79be11ff8795f2366488928720e7536",
        "name": "Luffy bear",
        "symbol": "BEAR",
        "deployer": "0xb05f4a364156d4318d0c6406621e0987be54c54c",
        "block": 149498443,
        "ts": "2026-12-30T02:46:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfbf99a50d895cff2a4fbec93daab78e2bf5db190",
        "name": "Genesis  Grid",
        "symbol": "Grid",
        "deployer": "0x54488db3cd2ac4bdc86f349b95fb11a3b1161ccc",
        "block": 149498258,
        "ts": "2026-12-30T02:46:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfb7f03ef6d26fbf29fe497670e5843fa470b7777",
        "name": "General Musk",
        "symbol": "MUSK",
        "deployer": "0xb2aad75e999cc156b417d6370db2a72cf377af6c",
        "block": 149498002,
        "ts": "2026-12-30T02:45:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0dd91c5ba6c5fb933d4a18119b02575493127777",
        "name": "NEBULA",
        "symbol": "NEBULA",
        "deployer": "0x08cdbdf213de0383bd9a4b06389b7d56610a78de",
        "block": 149497991,
        "ts": "2026-12-30T02:45:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6f3d3f340391f3a37021bd91e730047b8576766a",
        "name": "Pontifex Maximus",
        "symbol": "MAX",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 149497985,
        "ts": "2026-12-30T02:45:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x55ba6e86e0a1e62f9d0b732b1ce8dfc1839e7777",
        "name": "Justice For Victor Taelin",
        "symbol": "TAELIN",
        "deployer": "0xa8315de60b9b42c00abe95041e8534e36d79eac4",
        "block": 149497969,
        "ts": "2026-12-30T02:45:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x35075a41cefaa91e1719f0d58d249f5ff53b8b1d",
        "name": "Luffy bear",
        "symbol": "BEAR",
        "deployer": "0x6900ece749ee1eff8a81bb1eb1b4b73e185a5b41",
        "block": 149497629,
        "ts": "2026-12-30T02:44:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4a0e65a3eccec6dbe60ae065f2e7bb85fae35eea",
        "name": "Space Exploration Technologies Corp. Class A Common Stock • Robinhood Token",
        "symbol": "SPCX",
        "deployer": "0x66cb0257e17a70f3dd47bd640e120d435ff4f1dc",
        "block": 149497358,
        "ts": "2026-12-30T02:44:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xad121e7e23c604fc4f3a7356e277390abcc7a415",
        "name": "Sane Lads",
        "symbol": "sane",
        "deployer": "0x54488db3cd2ac4bdc86f349b95fb11a3b1161ccc",
        "block": 149497155,
        "ts": "2026-12-30T02:43:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x01f1528a46a103df4f5f356a902d91e2c5f37777",
        "name": "Locked Until 10M",
        "symbol": "LOCKED",
        "deployer": "0x0467cca19bfa7950bd55d3fb8897f7bfaf8f70ec",
        "block": 149497055,
        "ts": "2026-12-30T02:43:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xccee82fe024c36fa15e1005ede3e9e4787e23d09",
        "name": "Hims & Hers Health • Robinhood Token",
        "symbol": "HIMS",
        "deployer": "0x676d0de611b0ac8b95c4f4875eccbd0c0b54c230",
        "block": 149496731,
        "ts": "2026-12-30T02:42:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa397166b4ee4191ebd655886d8deb9e3f290d962",
        "name": "FLOPPY LABS",
        "symbol": "floppy",
        "deployer": "0x54488db3cd2ac4bdc86f349b95fb11a3b1161ccc",
        "block": 149496713,
        "ts": "2026-12-30T02:42:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5d29c8ab9b5e5f7db2bee245d1f9f148c0aa1e18",
        "name": "General Musk",
        "symbol": "MUSK",
        "deployer": "0x8ff6d3cb6631e1205b13c3d4dec7fb5c6fe0a7a7",
        "block": 149496619,
        "ts": "2026-12-30T02:42:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcb345b0ac0baf04376114cca90f4f561645a0172",
        "name": "Pons",
        "symbol": "PONS",
        "deployer": "0xcb7a72c0a57fdde0ee19e0df6c0eb1381fd8f28b",
        "block": 149496578,
        "ts": "2026-12-30T02:42:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7b3d5d1d897c21af6d44fcca5ffd1b528db01e18",
        "name": "Baby Stars",
        "symbol": "BABYSTARS",
        "deployer": "0x813106f5eaff70ecd343cbe2e851f7f03c6f647f",
        "block": 149496555,
        "ts": "2026-12-30T02:42:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe2d000c18e4f17d649a5156f4cd4900de85abb9d",
        "name": "Baby Stars",
        "symbol": "BABYSTARS",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 149496527,
        "ts": "2026-12-30T02:42:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6403354e7aef587ce3c953a736aa5ea96caa7777",
        "name": "Marlix",
        "symbol": "MARLIX",
        "deployer": "0x6bdc2c784bdb8ae63851d00b6a03febadb5c778b",
        "block": 149496255,
        "ts": "2026-12-30T02:41:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc2025e7c89e645a3511f841aa0759d2f24974e46",
        "name": "PixelPuffins",
        "symbol": "PUFF",
        "deployer": "0x698dd6c03b50c3d4af12932a0388338bcdd3aaed",
        "block": 149495856,
        "ts": "2026-12-30T02:40:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcf131e42bc977b820a68f53ec8ac3fdff2494090",
        "name": "FINONAUTS",
        "symbol": "FINO",
        "deployer": "0x03071907327bbf04f6fec59f329bbeee34806718",
        "block": 149495852,
        "ts": "2026-12-30T02:40:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa4bb0c01505b05264382553722457b5c35da8de8",
        "name": "TOP HOOD",
        "symbol": "TOP",
        "deployer": "0xd0eb7c2c21d02a0644b0fb666e937beeb7aa300f",
        "block": 149495843,
        "ts": "2026-12-30T02:40:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0f40e2840749921f69fe413e109035f943f77777",
        "name": "Stockz",
        "symbol": "STOCKZ",
        "deployer": "0x6bf702b03cacecc6136d20261ee3e573e7579cf2",
        "block": 149495732,
        "ts": "2026-12-30T02:40:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3eabc70a4652d78696d11d618c05c97826fd7777",
        "name": "Stockz",
        "symbol": "STOCKZ",
        "deployer": "0xad88592f89673c3c4a60bf07bd612c9da57b7eaf",
        "block": 149495683,
        "ts": "2026-12-30T02:40:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3cecc870c54ff3243b5d84977f44d93de9b21e18",
        "name": "AIRDROP",
        "symbol": "AIRDROP",
        "deployer": "0xab83458a0bfa9f19d68d68c54c943b0b1287c182",
        "block": 149495666,
        "ts": "2026-12-30T02:40:29.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
