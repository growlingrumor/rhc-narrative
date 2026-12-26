/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-26T23:40:41.000Z",
    "opened_at": "2026-12-26T22:40:41.000Z",
    "window_hours": 1,
    "head_block": 147349049,
    "start_block": 147323241,
    "blocks_scanned": 25808,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 262,
    "unnamed_contracts": 0,
    "via_factory": 247,
    "no_receipt": 0,
    "candidates": 262,
    "mint_events": 9014,
    "deployers": 140,
    "roots": 377,
    "cleared_multiple": 273,
    "failed_gates": 273,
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
        "launches": 15,
        "deployers": 11,
        "baseline_share": 0.0509,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "uniswap: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 13,
        "deployers": 9,
        "baseline_share": 0.0424,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "uni: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "counterparty",
        "launches": 11,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 7.6,
        "state": "THIN",
        "reason": "counterparty: 1 deployers < 6 required"
      },
      {
        "root": "predictor",
        "launches": 11,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 7.6,
        "state": "THIN",
        "reason": "predictor: 1 deployers < 6 required"
      },
      {
        "root": "prd",
        "launches": 10,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 8,
        "state": "THIN",
        "reason": "prd: 1 deployers < 6 required"
      },
      {
        "root": "ctr",
        "launches": 10,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 7.8,
        "state": "THIN",
        "reason": "ctr: 1 deployers < 6 required"
      },
      {
        "root": "game",
        "launches": 9,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 68.7,
        "state": "THIN",
        "reason": "game: 1 deployers < 6 required"
      },
      {
        "root": "bond",
        "launches": 9,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 42.9,
        "state": "THIN",
        "reason": "bond: 1 deployers < 6 required"
      },
      {
        "root": "usdg",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0203,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "usdg: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "rh",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0036,
        "multiple": 6.4,
        "state": "THIN",
        "reason": "rh: 5 deployers < 6 required"
      },
      {
        "root": "cb",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 38.2,
        "state": "THIN",
        "reason": "cb: 4 launches < 5 required"
      },
      {
        "root": "cryptokoin",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 38.2,
        "state": "THIN",
        "reason": "cryptokoin: 4 launches < 5 required"
      },
      {
        "root": "ddamien",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 38.2,
        "state": "THIN",
        "reason": "ddamien: 4 launches < 5 required"
      },
      {
        "root": "df",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 38.2,
        "state": "THIN",
        "reason": "df: 4 launches < 5 required"
      },
      {
        "root": "nemotron",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 38.2,
        "state": "THIN",
        "reason": "nemotron: 4 launches < 5 required"
      },
      {
        "root": "credit",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0046,
        "multiple": 3.3,
        "state": "BELOW",
        "reason": "credit: 3.3x over baseline < 6.0x required"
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
        "root": "robinhood",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0513,
        "multiple": 0.3,
        "state": "BELOW",
        "reason": "robinhood: 0.3x over baseline < 6.0x required"
      },
      {
        "root": "ghood",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 28.6,
        "state": "THIN",
        "reason": "ghood: 3 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0025,
        "multiple": 4.6,
        "state": "BELOW",
        "reason": "brownfi: 4.6x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0027,
        "multiple": 4.2,
        "state": "BELOW",
        "reason": "bf: 4.2x over baseline < 6.0x required"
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
        "root": "dog",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0058,
        "multiple": 2,
        "state": "BELOW",
        "reason": "dog: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.013,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "cat: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0167,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "positions: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "af",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.1,
        "state": "THIN",
        "reason": "af: 2 launches < 5 required"
      },
      {
        "root": "air",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.1,
        "state": "THIN",
        "reason": "air: 2 launches < 5 required"
      },
      {
        "root": "bfb",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.1,
        "state": "THIN",
        "reason": "bfb: 2 launches < 5 required"
      },
      {
        "root": "braintoken",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.1,
        "state": "THIN",
        "reason": "braintoken: 2 launches < 5 required"
      },
      {
        "root": "bullzilla",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.1,
        "state": "THIN",
        "reason": "bullzilla: 2 launches < 5 required"
      },
      {
        "root": "bzla",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.1,
        "state": "THIN",
        "reason": "bzla: 2 launches < 5 required"
      },
      {
        "root": "curly",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.1,
        "state": "THIN",
        "reason": "curly: 2 launches < 5 required"
      },
      {
        "root": "deep",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.1,
        "state": "THIN",
        "reason": "deep: 2 launches < 5 required"
      },
      {
        "root": "eb",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.1,
        "state": "THIN",
        "reason": "eb: 2 launches < 5 required"
      },
      {
        "root": "fried",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.1,
        "state": "THIN",
        "reason": "fried: 2 launches < 5 required"
      },
      {
        "root": "memes",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.1,
        "state": "THIN",
        "reason": "memes: 2 launches < 5 required"
      },
      {
        "root": "nemo",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.1,
        "state": "THIN",
        "reason": "nemo: 2 launches < 5 required"
      },
      {
        "root": "qpad",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.1,
        "state": "THIN",
        "reason": "qpad: 2 launches < 5 required"
      },
      {
        "root": "quantumpad",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.1,
        "state": "THIN",
        "reason": "quantumpad: 2 launches < 5 required"
      },
      {
        "root": "rugnarok",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.1,
        "state": "THIN",
        "reason": "rugnarok: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xe7a140f1cf6f7522aa41dd920acd45e3c6e2d41c",
        "name": "Blocky Animals",
        "symbol": "BAS",
        "deployer": "0x4ddfd826f9f6676de0390a2249beeefd2a3ef0a4",
        "block": 147348921,
        "ts": "2026-12-26T23:40:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x76e4a32ea234ac0b6742591245112b5f43029d95",
        "name": "Asshole Intelligence",
        "symbol": "AI",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 147348872,
        "ts": "2026-12-26T23:40:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x12848b28c75028cf1ad9202e0a566a609a5828ea",
        "name": "Cryptokoinomonas",
        "symbol": "Cryptokoin",
        "deployer": "0xb30f4682f80a8a61cd86ae6f26fe304ce127450b",
        "block": 147348040,
        "ts": "2026-12-26T23:38:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe9c71ae046ffe0e7fd93e0d384b64e654a9b3cf9",
        "name": "Cryptokoinomonas",
        "symbol": "CRYPTOKOIN",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 147347828,
        "ts": "2026-12-26T23:37:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x971fb960c44cf02f751ded052d9a6aab006f2e18",
        "name": "Cryptokoinomonas",
        "symbol": "Cryptokoin",
        "deployer": "0x83abc0309d5c54da39d9a5cf7cf3fac954cdbf1a",
        "block": 147347623,
        "ts": "2026-12-26T23:37:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xad9b5c0ea95cf998c1a31aaa8ac7a24de94bee69",
        "name": "LayerBank Robinhood USDG",
        "symbol": "lRobUSDG",
        "deployer": "0x4219cda0b930e73f8e4f507365d9072dcbf4b685",
        "block": 147347442,
        "ts": "2026-12-26T23:36:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb9e903f5a66a840f655da68c2b72cc9dda6305a0",
        "name": "LayerBank Robinhood Variable Debt WETH",
        "symbol": "variableDebtRobWETH",
        "deployer": "0x4219cda0b930e73f8e4f507365d9072dcbf4b685",
        "block": 147347442,
        "ts": "2026-12-26T23:36:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x972f3500e5c33dec71ccdbc6d51fec2fffee7c45",
        "name": "TelupixelsRH",
        "symbol": "TELU",
        "deployer": "0x35d2b29d03eec2cbb61f15526f7edc09579e1c81",
        "block": 147347383,
        "ts": "2026-12-26T23:36:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcdaf18f4f89b633aad231e9b40d81e2e4d19d3e4",
        "name": "mihao on rh",
        "symbol": "MIHAO",
        "deployer": "0x3622fc18e57d4adea145a4d411fa94c0135435f0",
        "block": 147347283,
        "ts": "2026-12-26T23:36:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf265a7b742c6bdea998fa16a820e0afa7768fe6d",
        "name": "Buy Don't Small",
        "symbol": "BDSM",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 147347267,
        "ts": "2026-12-26T23:36:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x74185ad22e29384fb0236d00b07293a533d01e18",
        "name": "Cryptokoinomonas",
        "symbol": "CRYPTOKOIN",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 147346591,
        "ts": "2026-12-26T23:34:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x484dc6514e44f540795adc08ae9b1fbad27e657d",
        "name": "Kairence",
        "symbol": "KAI",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 147346393,
        "ts": "2026-12-26T23:34:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfef7c636802f788d61d63eaba8208497f7e1e6c5",
        "name": "Liquid Shares",
        "symbol": "aLS",
        "deployer": "0xf99faa74af8cb06479bfcb62495f0404089edc83",
        "block": 147346324,
        "ts": "2026-12-26T23:34:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x55b70223f04e675986df7fbf9da466e0c19ab936",
        "name": "Stockmon Grub Egg",
        "symbol": "GRUBEGG",
        "deployer": "0xd3a84e38a867db3e37ffb6869c081b7182402fc7",
        "block": 147346227,
        "ts": "2026-12-26T23:33:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd0f40326941196fe82bae0941f6ab193d7b57777",
        "name": "Mythos",
        "symbol": "CAPYBARA",
        "deployer": "0x0ff5e45700d49d4d11c108f7768976762ede414e",
        "block": 147346055,
        "ts": "2026-12-26T23:33:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3967410876d2c2a0fd95ecda39a069e0f6687777",
        "name": "Niggacoin",
        "symbol": "NIGGA",
        "deployer": "0x3e7e14494e13eb70b84436175f439043bb4e4bc8",
        "block": 147346001,
        "ts": "2026-12-26T23:33:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x68ec0c8265641afcce78c0fcead5d3ca69857777",
        "name": "Iron Will Elon",
        "symbol": "IRONLON",
        "deployer": "0xe7ed0985e42c1e6bf874bdf1b6808e65a7f34075",
        "block": 147345888,
        "ts": "2026-12-26T23:33:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3b1fd14bec0a68d17950ef216a1f9d5658d0a5bb",
        "name": "TUNES",
        "symbol": "TUNES",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 147345797,
        "ts": "2026-12-26T23:32:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4df842c7513ca8067b52fc71306a6df32cc07d91",
        "name": "Chop GLDSTN",
        "symbol": "chGLDSTN",
        "deployer": "0xc9bf8d5ac09827737a7dd4bcf30377fde071d902",
        "block": 147345752,
        "ts": "2026-12-26T23:32:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x24e2420ae55a5ae5b96c0199360a780622a54234",
        "name": "Index Basket INCOME",
        "symbol": "IB-INCOME",
        "deployer": "0x3b7ff27a56c1b03d3c76421d640c62021f3b2ced",
        "block": 147345698,
        "ts": "2026-12-26T23:32:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8f1815bfa1f2f3f72ca32962a2fef3d681e227cb",
        "name": "IGUN Society",
        "symbol": "IGUANA",
        "deployer": "0x4ddfd826f9f6676de0390a2249beeefd2a3ef0a4",
        "block": 147345694,
        "ts": "2026-12-26T23:32:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x091f0c7e675a787a4018eb47c30bed3fa2013b65",
        "name": "MintStakeShare 2",
        "symbol": "MSS2",
        "deployer": "0x7ddca859d0a6f4d9b4a4a9209e97ac0c73e454ec",
        "block": 147345431,
        "ts": "2026-12-26T23:31:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc3f2f948928b87bfcfe070c1d6380a9bf90ff4b4",
        "name": "BOOB",
        "symbol": "BOOB",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 147345212,
        "ts": "2026-12-26T23:31:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xecdbfc1a3fed7b904415a4486512464ee31cd1a6",
        "name": "AION H100 Compute Credit",
        "symbol": "AION",
        "deployer": "0x94f9b686e6532362b78ed8fcd068e5db5ad2f5f8",
        "block": 147345194,
        "ts": "2026-12-26T23:31:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8134fe7d4e65ad7846a65a942a9cc3002c011dff",
        "name": "KYRO H200 Compute Credit",
        "symbol": "KYRO",
        "deployer": "0x28a6bbd0050c6c3723737027f3ed22f8212ca9e3",
        "block": 147344924,
        "ts": "2026-12-26T23:30:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf3d796e56d0f9b9f4d6c451a541d88a7b00bff51",
        "name": "Motion Inu",
        "symbol": "MINU",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 147344812,
        "ts": "2026-12-26T23:30:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xba15ceb4359c7b324f9b4a3c47fd90317777efb4",
        "name": "MAG-7",
        "symbol": "MAG7",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 147344659,
        "ts": "2026-12-26T23:30:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x521858396c526d2909e9f4dd63d08f16c880aba2",
        "name": "PULSING",
        "symbol": "PULSING",
        "deployer": "0x8bb54d14717980d7719a6e5099b21059d8240782",
        "block": 147344598,
        "ts": "2026-12-26T23:29:57.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x537dd833ca9449c1960e1997be88643e584272ea",
        "name": "ArrowGecko",
        "symbol": "AGECKO",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 147344148,
        "ts": "2026-12-26T23:28:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x06e10a833c2447ba5ec840fb80c64eb099976d1e",
        "name": "MEMO",
        "symbol": "MEMO",
        "deployer": "0x37d214e2958b9ed16a54c44a28c950173acaeaf7",
        "block": 147344146,
        "ts": "2026-12-26T23:28:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7f2db17af68409063a68088a630c38152d2299f4",
        "name": "3dDamien",
        "symbol": "3DDAMIEN",
        "deployer": "0x9801737d060d09c55dfd1e6e5749552a08546c09",
        "block": 147343818,
        "ts": "2026-12-26T23:28:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x20fe77e751e632f70c4ef3e21f34fc974df77777",
        "name": "Curly",
        "symbol": "Curly",
        "deployer": "0x0f99a51fc9f7f2687e11b71be5e1a59a84d338f4",
        "block": 147343522,
        "ts": "2026-12-26T23:27:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9a859a4cc6bd2e5f2ba218fb89fadf1203242e97",
        "name": "Nemocinu",
        "symbol": "NEMOCINU",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 147343451,
        "ts": "2026-12-26T23:27:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6f9f2e47cb9ed6a1e6d2a0074aa3971159847777",
        "name": "Curly",
        "symbol": "CURLY",
        "deployer": "0xc66ec3aee8a3c7caf1f301946fec524384d94693",
        "block": 147343392,
        "ts": "2026-12-26T23:27:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9c8f838d83cba512aaad20f103f7090e23087777",
        "name": "Lorenzo",
        "symbol": "LORENZO",
        "deployer": "0xe50644880ed317499fe725df4d7b593954afa6ce",
        "block": 147343199,
        "ts": "2026-12-26T23:26:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1d6f81970bdffcc41853f005e26e16a7ac359e44",
        "name": "Nemo Inu",
        "symbol": "NI",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 147343086,
        "ts": "2026-12-26T23:26:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x878f43ebf81cfc7b67280d4775a8567cf13910b5",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x950924bfc7b33213920bb77bd1bfeb31bc6c51e7",
        "block": 147342986,
        "ts": "2026-12-26T23:26:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc29561bdf252efd6bc5dd4c7d3e1429c9e0490b2",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x7962488e28f7889584769c7ceeb18cc4818514c7",
        "block": 147342924,
        "ts": "2026-12-26T23:25:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0b40a7c46004bcf5db29d53923d904b70c61e4c4",
        "name": "Justice For Poppy",
        "symbol": "Poppy",
        "deployer": "0x950924bfc7b33213920bb77bd1bfeb31bc6c51e7",
        "block": 147342899,
        "ts": "2026-12-26T23:25:53.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x1c7dddc2fa9bec0549fcdeabcfebd37452d2cdcb",
        "name": "Overcall Channel",
        "symbol": "OCCH",
        "deployer": "0xa8670895d76ac9fb838481dbfbab249617eae9e1",
        "block": 147342669,
        "ts": "2026-12-26T23:25:16.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
