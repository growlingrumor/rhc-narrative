/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-24T00:58:59.000Z",
    "opened_at": "2026-12-23T23:58:59.000Z",
    "window_hours": 1,
    "head_block": 145279562,
    "start_block": 145247374,
    "blocks_scanned": 32188,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 332,
    "unnamed_contracts": 2,
    "via_factory": 322,
    "no_receipt": 0,
    "candidates": 334,
    "mint_events": 7884,
    "deployers": 178,
    "roots": 413,
    "cleared_multiple": 272,
    "failed_gates": 268,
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
      "bro",
      "gpro",
      "roaring-sensei"
    ],
    "top": {
      "root": "gpro",
      "launches": 10,
      "deployers": 10,
      "baseline_share": 0.0004,
      "multiple": 75.3,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "gpro",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0004,
        "multiple": 75.3,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "bro",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 45.2,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "roaring",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 52.7,
        "state": "MERGED",
        "reason": "roaring + sensei co-occur 100%, merged to roaring-sensei"
      },
      {
        "root": "sensei",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 52.7,
        "state": "MERGED",
        "reason": "roaring + sensei co-occur 100%, merged to roaring-sensei"
      },
      {
        "root": "usdg",
        "launches": 20,
        "deployers": 10,
        "baseline_share": 0.0203,
        "multiple": 3,
        "state": "BELOW",
        "reason": "usdg: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "popt",
        "launches": 18,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 135.5,
        "state": "THIN",
        "reason": "popt: 1 deployers < 6 required"
      },
      {
        "root": "lp",
        "launches": 18,
        "deployers": 1,
        "baseline_share": 0.0009,
        "multiple": 60.2,
        "state": "THIN",
        "reason": "lp: 1 deployers < 6 required"
      },
      {
        "root": "bibo",
        "launches": 15,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 113,
        "state": "THIN",
        "reason": "bibo: 2 deployers < 6 required"
      },
      {
        "root": "uniswap",
        "launches": 12,
        "deployers": 11,
        "baseline_share": 0.0509,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "uniswap: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "prd",
        "launches": 11,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 6.9,
        "state": "THIN",
        "reason": "prd: 1 deployers < 6 required"
      },
      {
        "root": "ctr",
        "launches": 11,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 6.8,
        "state": "THIN",
        "reason": "ctr: 1 deployers < 6 required"
      },
      {
        "root": "counterparty",
        "launches": 11,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 6,
        "state": "THIN",
        "reason": "counterparty: 1 deployers < 6 required"
      },
      {
        "root": "predictor",
        "launches": 11,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 6,
        "state": "THIN",
        "reason": "predictor: 1 deployers < 6 required"
      },
      {
        "root": "robinhood",
        "launches": 11,
        "deployers": 9,
        "baseline_share": 0.0513,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "robinhood: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "nvda",
        "launches": 9,
        "deployers": 2,
        "baseline_share": 0.0024,
        "multiple": 11.3,
        "state": "THIN",
        "reason": "nvda: 2 deployers < 6 required"
      },
      {
        "root": "uni",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0424,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "uni: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 6,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 3.2,
        "state": "BELOW",
        "reason": "aero: 3.2x over baseline < 6.0x required"
      },
      {
        "root": "agent",
        "launches": 6,
        "deployers": 3,
        "baseline_share": 0.0068,
        "multiple": 2.7,
        "state": "BELOW",
        "reason": "agent: 2.7x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0072,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "cow: 2.5x over baseline < 6.0x required"
      },
      {
        "root": "ai",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0081,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "ai: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 6,
        "deployers": 4,
        "baseline_share": 0.013,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "cat: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "hood",
        "launches": 5,
        "deployers": 2,
        "baseline_share": 0.0108,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "hood: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "clanker",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 30.1,
        "state": "THIN",
        "reason": "clanker: 4 launches < 5 required"
      },
      {
        "root": "fe",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 30.1,
        "state": "THIN",
        "reason": "fe: 4 launches < 5 required"
      },
      {
        "root": "borrowable",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 4.5,
        "state": "BELOW",
        "reason": "borrowable: 4.5x over baseline < 6.0x required"
      },
      {
        "root": "lend",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 4.5,
        "state": "BELOW",
        "reason": "lend: 4.5x over baseline < 6.0x required"
      },
      {
        "root": "flock",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0032,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "flock: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "positions: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0201,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "nft: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "anchor",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 22.6,
        "state": "THIN",
        "reason": "anchor: 3 launches < 5 required"
      },
      {
        "root": "glow",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 22.6,
        "state": "THIN",
        "reason": "glow: 3 launches < 5 required"
      },
      {
        "root": "paw",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 22.6,
        "state": "THIN",
        "reason": "paw: 3 launches < 5 required"
      },
      {
        "root": "rs",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 22.6,
        "state": "THIN",
        "reason": "rs: 3 launches < 5 required"
      },
      {
        "root": "bb",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0007,
        "multiple": 12.9,
        "state": "THIN",
        "reason": "bb: 3 launches < 5 required"
      },
      {
        "root": "bf",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0027,
        "multiple": 3.3,
        "state": "BELOW",
        "reason": "bf: 3.3x over baseline < 6.0x required"
      },
      {
        "root": "reward",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0037,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "reward: 2.4x over baseline < 6.0x required"
      },
      {
        "root": "credit",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0046,
        "multiple": 2,
        "state": "BELOW",
        "reason": "credit: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0058,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "dog: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0069,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "staked: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "weth: 1.2x over baseline < 6.0x required"
      }
    ],
    "recent": [
      {
        "address": "0x6448ca85af82d3f3678caed35a709dfcad476f98",
        "name": "GPRO",
        "symbol": "GPRO",
        "deployer": "0x434ddc9a9131eb2848b2be17e1e4340015a0229a",
        "block": 145279536,
        "ts": "2026-12-24T00:58:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3e6330966646d25df34fe47c2d680ab24c8f7777",
        "name": "The Diagram",
        "symbol": "DIAGRAM",
        "deployer": "0x498b1bee7a146a4d10514f2d8eb1201b447ad384",
        "block": 145279380,
        "ts": "2026-12-24T00:58:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x80d8bafefee706160a11ee3dd9a70515836f1e18",
        "name": "ballscoin",
        "symbol": "BALLCOIN",
        "deployer": "0xdfde03ad027b90998139bb375da0a441a6b01345",
        "block": 145279263,
        "ts": "2026-12-24T00:58:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x08a836cf6f9c7ae9861b4bc20845301b03687777",
        "name": "bro",
        "symbol": "BRO",
        "deployer": "0x5ff34213515fef4538eff8dfee31c294a423b8df",
        "block": 145279234,
        "ts": "2026-12-24T00:58:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd0573af7a08a89b7c846586f61958c012a905768",
        "name": "Ballscoin",
        "symbol": "BALLSCOIN",
        "deployer": "0xaf1c2338c52954d41762b49d8c5cee2b262bd906",
        "block": 145279166,
        "ts": "2026-12-24T00:58:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x354599e66c798eb9595989f9b99eb1f1a32194b2",
        "name": "Noctoll",
        "symbol": "NOCTOLL",
        "deployer": "0xcd2e3cb5a575ac3fa29d4b91f5d0ad24befae743",
        "block": 145279139,
        "ts": "2026-12-24T00:58:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x369006f69fe9e1e3577eebaf88995f2e0be87777",
        "name": "Singularity Pad",
        "symbol": "SINGULARITY",
        "deployer": "0x7485fbfd99993dab4c9964f53791e40d14253c97",
        "block": 145279052,
        "ts": "2026-12-24T00:58:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5d3a1ff2b6bab83b63cd9ad0787074081a52ef34",
        "name": "USDe",
        "symbol": "USDe",
        "deployer": "0xe93685f3bba03016f02bd1828badd6195988d950",
        "block": 145278981,
        "ts": "2026-12-24T00:57:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x26cff24b55e504d1561821225085dd2cf6bfd824",
        "name": "Xmas",
        "symbol": "XMAS",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 145278968,
        "ts": "2026-12-24T00:57:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x45a45c988adb02a04f8d1cbf8baca64fa9bc42a6",
        "name": "Wrapped Staked liSLVR",
        "symbol": "wstliSLVR",
        "deployer": "0x44d32a666137d79806fa8bc6a1e297f3764315fa",
        "block": 145278912,
        "ts": "2026-12-24T00:57:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaa39f283c7faa7e38faf2d279007778cc79c6612",
        "name": "Lightning Cats",
        "symbol": "LCATS",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 145278557,
        "ts": "2026-12-24T00:57:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf5fa3597a782e50e7dda821e8b3759188b8830cd",
        "name": "GLAZMEDADDY",
        "symbol": "GLAZDY",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 145278237,
        "ts": "2026-12-24T00:56:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x40eaf250039ceef11a0ff1f31208342c729afb24",
        "name": "Festivus",
        "symbol": "FESTIVUS",
        "deployer": "0x9b45b0f08671ab148a8e26f8d9aa87057c3ff101",
        "block": 145278179,
        "ts": "2026-12-24T00:56:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb05cfa26d83bf140f8e7e74839384ab4b1792490",
        "name": "Catemas",
        "symbol": "CATEMAS",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 145277956,
        "ts": "2026-12-24T00:55:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5f9078f743b7091d6d19642b8d451f8838ced599",
        "name": "Roaring Sensei",
        "symbol": "RS",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 145277870,
        "ts": "2026-12-24T00:55:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa4a4c837c5b2f4792706dd43d110b55115af7777",
        "name": "Flicky",
        "symbol": "FLICKY",
        "deployer": "0xd5439b776bcb5746001d44eac9cba8b988f2ad6b",
        "block": 145277746,
        "ts": "2026-12-24T00:55:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x09515d3dde769236a7b22417ffdf4cc9e4931e18",
        "name": "Mstr Coin",
        "symbol": "MSTR",
        "deployer": "0x916af690b7f52a85aa59a6aed6bf323a311b16b5",
        "block": 145277701,
        "ts": "2026-12-24T00:55:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x39d69f587076c674e21937612671eac512745237",
        "name": "test",
        "symbol": "TEST",
        "deployer": "0xd2474cf3e246c8a6cadc55bb347c5a6fe73dd59a",
        "block": 145277654,
        "ts": "2026-12-24T00:55:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3406248586d4f13a2bf5e1229034bb451ef97777",
        "name": "Lightning Cats",
        "symbol": "LCATS",
        "deployer": "0xa7ba884561771e707f7f29bd5388b77f1e470daf",
        "block": 145277254,
        "ts": "2026-12-24T00:54:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x04d83e110427df67c484b9201d16c31aec0433db",
        "name": "Parasol Labs Membership",
        "symbol": "PARASOL",
        "deployer": "0xea311792b69266a53cc45251903853b76d7baba3",
        "block": 145277216,
        "ts": "2026-12-24T00:54:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x75c54d822507121f86e7b54a6e9c333eb2ff99a7",
        "name": "Artificial Inu",
        "symbol": "AI",
        "deployer": "0xefac066cee0ff63ed9eb67043c93c5274bd5db82",
        "block": 145276851,
        "ts": "2026-12-24T00:53:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x68cd5386ebb8f80ace9f9ee20ac0892b0fcb8261",
        "name": "Mark Zucket",
        "symbol": "ZUCKET",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 145276787,
        "ts": "2026-12-24T00:53:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9d99d1f2c303852a4f7eb3b49b54cb0ac1584bee",
        "name": "ETHERBORN",
        "symbol": "ETHERBORN",
        "deployer": "0x37142936f57c792629183cb2253d199ec3c4ecb4",
        "block": 145276707,
        "ts": "2026-12-24T00:53:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x14f105377ab1c3516a9b7256045f66ee7ca3d28b",
        "name": "Clarity Anchor",
        "symbol": "CAA",
        "deployer": "0xdc1dab771c7151ebb60d2993657fb611e99e11d0",
        "block": 145276398,
        "ts": "2026-12-24T00:52:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xabbf1d3e65b1db3bdf6410d90dd39de967187777",
        "name": "‮ TDSU",
        "symbol": "‮ TDSU",
        "deployer": "0xb3cb95094271a3dd6e1f5788e16c0f480af81dd3",
        "block": 145276395,
        "ts": "2026-12-24T00:52:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x495af72c36105053e0caa248ba08e7e1cdd77777",
        "name": "Clarity Anchor",
        "symbol": "CAA",
        "deployer": "0x1b4ebe73585b94578dc055c6ac7e89333fdadcf7",
        "block": 145276359,
        "ts": "2026-12-24T00:52:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6cc083debcc527898f4e8db9e341ea023301e09f",
        "name": "Jelly Moon",
        "symbol": "JELLYMOON",
        "deployer": "0x54315043f6398bac038b0b9572007994b2cfa918",
        "block": 145276255,
        "ts": "2026-12-24T00:52:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x635f2dd1bf37e75ac6e2a50e8192958ea7221b98",
        "name": "Hoodcraft",
        "symbol": "HOODCRAFT",
        "deployer": "0x815ca63d020a7b7564069d5ac7b9de3b06dd8c6c",
        "block": 145276142,
        "ts": "2026-12-24T00:52:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x208627b1655b4aed330e99f1ce2cf896ca897777",
        "name": "VRAM",
        "symbol": "VRAM",
        "deployer": "0x0f99a51fc9f7f2687e11b71be5e1a59a84d338f4",
        "block": 145275660,
        "ts": "2026-12-24T00:51:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1017e0c80fcd54b82b7e6cf2fe45a00a3acf9a5a",
        "name": "Delta Pool Share",
        "symbol": "DELTA-LP",
        "deployer": "0x7e2c47660a647214dc1be7137e362d84135cdee1",
        "block": 145275635,
        "ts": "2026-12-24T00:51:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcc49e9fee429e6e57b1573845e20603ed01d8c2e",
        "name": "bro",
        "symbol": "BRO",
        "deployer": "0x1c9f19f1f9629c7a1a21fe10ecdfd4c86a51b4bb",
        "block": 145275541,
        "ts": "2026-12-24T00:51:19.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xbfa1c7342632acad794fefc9f573b491ba46f3e8",
        "name": "Memory",
        "symbol": "MEMORY",
        "deployer": "0x1f6de13acc202fecd009c0f85f2728498794fd9e",
        "block": 145275398,
        "ts": "2026-12-24T00:51:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa52bd50d3f64ad1ba79b4a96c00b8bbc47187777",
        "name": "The Prompter",
        "symbol": "XQC",
        "deployer": "0xfe2cb6b8c284d632390268d8007873ac5865db0b",
        "block": 145275354,
        "ts": "2026-12-24T00:50:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x24acbbda44a6b55b01e19d40b0ce3723cfa11e18",
        "name": "The Prompter",
        "symbol": "PROMPTER",
        "deployer": "0x07066f4394c4bdfa15bb01712b8c7fc387aaea4e",
        "block": 145274958,
        "ts": "2026-12-24T00:50:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x36035eac4e14aacc1f79511d878d47547423b052",
        "name": "V",
        "symbol": "V",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 145274914,
        "ts": "2026-12-24T00:50:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0cd331d37183d1856d07872f16a0393cc3c77777",
        "name": "Pixel Base Coin",
        "symbol": "PBC",
        "deployer": "0x498b1bee7a146a4d10514f2d8eb1201b447ad384",
        "block": 145274893,
        "ts": "2026-12-24T00:50:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x27d374868978ab8aa27b80bae64d252b9408d07b",
        "name": "Agent Skeletons",
        "symbol": "ASKL",
        "deployer": "0x486ff6efda35d56ca8aea34fbc466dd270757606",
        "block": 145274765,
        "ts": "2026-12-24T00:49:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5430cd1c845fb8e925f0efe9ef3a5818b9b31e18",
        "name": "The XQC Effect",
        "symbol": "XQC",
        "deployer": "0xf7093908040391c187f7644c4e42f7fe6f76cc88",
        "block": 145274673,
        "ts": "2026-12-24T00:49:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf6646b8f703d11f3d412e6a8a5ec2917e6ac2856",
        "name": "Artificial Neko",
        "symbol": "NEKO",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 145274560,
        "ts": "2026-12-24T00:49:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xefba64224869e88871c53d3ddbaaf5a905a0e88e",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x16d4859660fee924a79fc97f8508ea13ef3f22be",
        "block": 145274457,
        "ts": "2026-12-24T00:49:18.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
