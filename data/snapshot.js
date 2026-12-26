/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-26T10:13:37.000Z",
    "opened_at": "2026-12-26T09:13:37.000Z",
    "window_hours": 1,
    "head_block": 146977199,
    "start_block": 146948971,
    "blocks_scanned": 28228,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 254,
    "unnamed_contracts": 1,
    "via_factory": 208,
    "no_receipt": 0,
    "candidates": 255,
    "mint_events": 6275,
    "deployers": 175,
    "roots": 338,
    "cleared_multiple": 235,
    "failed_gates": 232,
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
      "flytrader",
      "freenet-freenetorg"
    ],
    "top": {
      "root": "flytrader",
      "launches": 15,
      "deployers": 14,
      "baseline_share": 0.0004,
      "multiple": 147.6,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "flytrader",
        "launches": 15,
        "deployers": 14,
        "baseline_share": 0.0004,
        "multiple": 147.6,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "freenet",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 68.9,
        "state": "MERGED",
        "reason": "freenet + freenetorg co-occur 86%, merged to freenet-freenetorg"
      },
      {
        "root": "freenetorg",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 59.1,
        "state": "MERGED",
        "reason": "freenet + freenetorg co-occur 86%, merged to freenet-freenetorg"
      },
      {
        "root": "uniswap",
        "launches": 16,
        "deployers": 14,
        "baseline_share": 0.0509,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "uniswap: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 15,
        "deployers": 13,
        "baseline_share": 0.0424,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "uni: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "ai",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0081,
        "multiple": 3.9,
        "state": "BELOW",
        "reason": "ai: 3.9x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0203,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "usdg: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "fund",
        "launches": 7,
        "deployers": 3,
        "baseline_share": 0.0029,
        "multiple": 9.5,
        "state": "THIN",
        "reason": "fund: 3 deployers < 6 required"
      },
      {
        "root": "nft",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0201,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "nft: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "compute",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0023,
        "multiple": 8.6,
        "state": "THIN",
        "reason": "compute: 5 deployers < 6 required"
      },
      {
        "root": "credit",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0046,
        "multiple": 4.3,
        "state": "BELOW",
        "reason": "credit: 4.3x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0167,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "positions: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "accel",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 39.4,
        "state": "THIN",
        "reason": "accel: 4 launches < 5 required"
      },
      {
        "root": "rh",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0036,
        "multiple": 4.4,
        "state": "BELOW",
        "reason": "rh: 4.4x over baseline < 6.0x required"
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
        "root": "elon",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0065,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "elon: 2.4x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.013,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "cat: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "coingen",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.5,
        "state": "THIN",
        "reason": "coingen: 3 launches < 5 required"
      },
      {
        "root": "general",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.5,
        "state": "THIN",
        "reason": "general: 3 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 29.5,
        "state": "THIN",
        "reason": "ghood: 3 launches < 5 required"
      },
      {
        "root": "launchpad",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 23.6,
        "state": "THIN",
        "reason": "launchpad: 3 launches < 5 required"
      },
      {
        "root": "first",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0008,
        "multiple": 14.8,
        "state": "THIN",
        "reason": "first: 3 launches < 5 required"
      },
      {
        "root": "intelligence",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0036,
        "multiple": 3.3,
        "state": "BELOW",
        "reason": "intelligence: 3.3x over baseline < 6.0x required"
      },
      {
        "root": "chop",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0041,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "chop: 2.9x over baseline < 6.0x required"
      },
      {
        "root": "prd",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "prd: 2.5x over baseline < 6.0x required"
      },
      {
        "root": "ctr",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "ctr: 2.4x over baseline < 6.0x required"
      },
      {
        "root": "counterparty",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "counterparty: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "predictor",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "predictor: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0058,
        "multiple": 2,
        "state": "BELOW",
        "reason": "dog: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0069,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "staked: 1.7x over baseline < 6.0x required"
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
        "root": "accelai",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.7,
        "state": "THIN",
        "reason": "accelai: 2 launches < 5 required"
      },
      {
        "root": "banana",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.7,
        "state": "THIN",
        "reason": "banana: 2 launches < 5 required"
      },
      {
        "root": "cf",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.7,
        "state": "THIN",
        "reason": "cf: 2 launches < 5 required"
      },
      {
        "root": "claysons",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.7,
        "state": "THIN",
        "reason": "claysons: 2 launches < 5 required"
      },
      {
        "root": "colony",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.7,
        "state": "THIN",
        "reason": "colony: 2 launches < 5 required"
      },
      {
        "root": "cuba",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.7,
        "state": "THIN",
        "reason": "cuba: 2 launches < 5 required"
      },
      {
        "root": "donuts",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.7,
        "state": "THIN",
        "reason": "donuts: 2 launches < 5 required"
      },
      {
        "root": "drop",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.7,
        "state": "THIN",
        "reason": "drop: 2 launches < 5 required"
      },
      {
        "root": "eggs",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.7,
        "state": "THIN",
        "reason": "eggs: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x36f586f4831fbdbba02fcd05f4dabe121ff2a871",
        "name": "SECTORA FAN TOKEN",
        "symbol": "SECT",
        "deployer": "0x9c342c0b1f8e4db5918aabe3f07e339dbc777c0f",
        "block": 146977178,
        "ts": "2026-12-26T10:13:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x81d5db7f783b7cdf7daeeb35a1718be05c1c03af",
        "name": "牛企鹅",
        "symbol": "牛企鹅",
        "deployer": "0xe6d8817f7b4f92a5420c61fb5586912ff0e75247",
        "block": 146976612,
        "ts": "2026-12-26T10:12:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x01f911ad4429a7902625e31ff1cbd42095384ed5",
        "name": "NFT DROP35",
        "symbol": "rh4663",
        "deployer": "0x32a6dacb25b5061c03289d7efa32e3aae4d9f580",
        "block": 146976594,
        "ts": "2026-12-26T10:12:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfadd22611757b570ec687be6e76f6a2e4555686b",
        "name": "tapp",
        "symbol": "TAPP",
        "deployer": "0xb728ede918b2892a65019ce47e4c912006ce3630",
        "block": 146976242,
        "ts": "2026-12-26T10:11:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0f34f7f7b558f43a821af4181f0f8e5bc4b74892",
        "name": "Arcadia Staked Metadex03 CL Positions",
        "symbol": "aSMDEXCLP",
        "deployer": "0xb0f46db8b96e265c1d93396444eee952086c6f3d",
        "block": 146975663,
        "ts": "2026-12-26T10:10:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1b1450897527edc84d39da6f9f58efef3f50a737",
        "name": "FREENET",
        "symbol": "FREENET",
        "deployer": "0xa75fe46d819e5d0f9762b26959fdea120fc5f554",
        "block": 146975607,
        "ts": "2026-12-26T10:10:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe62a5f67516dbdba2aa28b1512c8ff44e42cb5c3",
        "name": "Alandale Positions NFT-V2",
        "symbol": "LUTE-POS",
        "deployer": "0x36367910928fdaf1015604119f082856a61dc762",
        "block": 146975500,
        "ts": "2026-12-26T10:10:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd04d8f42f5a0d04b77f7806171400839f9701f9a",
        "name": "Chrome Squirrel",
        "symbol": "CHRM",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 146975262,
        "ts": "2026-12-26T10:09:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x898b216a22ed72a1595becef9ed41fc5caa18324",
        "name": "Human.si",
        "symbol": "HUMANSI",
        "deployer": "0x78b25e7fdc28b0581268ec619d4f5e75c2d5fe02",
        "block": 146975172,
        "ts": "2026-12-26T10:09:32.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xbddb06866e97b567e9036b79c8feb9db742f7777",
        "name": "ARRAKEEN",
        "symbol": "ARRAKEEN",
        "deployer": "0xa8315de60b9b42c00abe95041e8534e36d79eac4",
        "block": 146974874,
        "ts": "2026-12-26T10:09:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf937fd0066ab940296c7e9b082d1d169acae13b9",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x0d25916d3168d8c829139fb6144f9b58c1c2e48c",
        "block": 146974795,
        "ts": "2026-12-26T10:08:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x47de748ffedccbf2be846b0b489d1125b66d7777",
        "name": "FlyTrader",
        "symbol": "FlyTrader",
        "deployer": "0xfd1c2e108da0289a727d9370813bb9f38d63035d",
        "block": 146974514,
        "ts": "2026-12-26T10:08:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x61850062b4863ed982a4d18984fc51e22910d0dd",
        "name": "Justice For Haruka Yanase",
        "symbol": "Haruka",
        "deployer": "0x0d25916d3168d8c829139fb6144f9b58c1c2e48c",
        "block": 146974472,
        "ts": "2026-12-26T10:08:16.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8a398bc7d6b7f1ef2fcb545816d44c9109bfdf11",
        "name": "FreenetOrg",
        "symbol": "Freenet",
        "deployer": "0xf316118f43c189b2df8e2a7125deae339f0d9cc1",
        "block": 146974449,
        "ts": "2026-12-26T10:08:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x369c4748e98c153e9b7adebc3e71e9e2a5f60dc0",
        "name": "Circle Internet Group (Ondo Tokenized)",
        "symbol": "CRCLon",
        "deployer": "0x2858e8628327ab695bb751a328cfb3d5dfd762f4",
        "block": 146974374,
        "ts": "2026-12-26T10:08:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x24b84023c8e4da635be228c380c09bfe5271bf9d",
        "name": "Meridian Liquidity Provider",
        "symbol": "MLP",
        "deployer": "0x00810def583ec026fefcb0757200eba8a6758f99",
        "block": 146974043,
        "ts": "2026-12-26T10:07:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0bf85d7dfa0de5d4ba8776bf848f187b53276bfc",
        "name": "Nami CL Positions",
        "symbol": "NAMI-CL-POS",
        "deployer": "0x4ad948127fcc4605886696d880455f218c4b0425",
        "block": 146973856,
        "ts": "2026-12-26T10:07:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe1ff7b3b8b54b7737bb36ef55d7558c939637777",
        "name": "SNOWFLAKES",
        "symbol": "SNOWFLAKES",
        "deployer": "0x0467cca19bfa7950bd55d3fb8897f7bfaf8f70ec",
        "block": 146973846,
        "ts": "2026-12-26T10:07:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa4a6e1f14a9c78b8c962ea690f25b4147c96d977",
        "name": "Sylva Chain",
        "symbol": "SYLVA",
        "deployer": "0x8300c21b817bd80d71cf26695ecaf1f6aaead307",
        "block": 146973633,
        "ts": "2026-12-26T10:06:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x63c12667638f2ae6fc6ae09b43d98ec84a8586ea",
        "name": "Wrapped Staked NET",
        "symbol": "wsNET",
        "deployer": "0x65bd4e587bd77b48cb3da592c7e278c1b20a3cc5",
        "block": 146973599,
        "ts": "2026-12-26T10:06:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4e958e19999ebabe17022c0b3fb8db4d1d702edd",
        "name": "Cashcat",
        "symbol": "CASHCAT",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 146973539,
        "ts": "2026-12-26T10:06:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6f59866d7dcc53985a8b43f445c76bd6fb73f96e",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xf29e9c69d5042a8617b73c3dcd4e302111cef312",
        "block": 146973373,
        "ts": "2026-12-26T10:06:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb7f6a00d65170934a494d7ff6f16cad3a27ada95",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x3eb2591f5e2491029a1db8c8960123b59f46aec5",
        "block": 146973353,
        "ts": "2026-12-26T10:06:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x50d30fdfcce4cd4ee662d722eab51d7b9ef2a7c9",
        "name": "Triangle",
        "symbol": "Triangle",
        "deployer": "0xf29e9c69d5042a8617b73c3dcd4e302111cef312",
        "block": 146973260,
        "ts": "2026-12-26T10:05:56.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x99157ce578e257123caca27576e873d6dcf44523",
        "name": "Couponcho",
        "symbol": "CPNCHO",
        "deployer": "0x795b4b4f4a92a31abcac39b559f8924f2d8ca630",
        "block": 146973194,
        "ts": "2026-12-26T10:05:49.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x6b6eff812328f60708a3e95faa0b3503bc942f65",
        "name": "Banana Cat",
        "symbol": "NANA",
        "deployer": "0x3eb2591f5e2491029a1db8c8960123b59f46aec5",
        "block": 146973053,
        "ts": "2026-12-26T10:05:32.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x83bef5c335cec56e69febd710b7d17e2bf7e6de4",
        "name": "Elon",
        "symbol": "Elon",
        "deployer": "0x54c8061f347d29a98deb5c92a513d4a63501a5cd",
        "block": 146973012,
        "ts": "2026-12-26T10:05:28.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8d898fed639a51a2c212ff0e0a7acce45ef67777",
        "name": "Proxy",
        "symbol": "PROXY",
        "deployer": "0x6bdc2c784bdb8ae63851d00b6a03febadb5c778b",
        "block": 146972769,
        "ts": "2026-12-26T10:04:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4bdd27fa81d23d683c347fae4a5f64bea9f0c94e",
        "name": "Primordia",
        "symbol": "rh4663",
        "deployer": "0x32a6dacb25b5061c03289d7efa32e3aae4d9f580",
        "block": 146972713,
        "ts": "2026-12-26T10:04:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbd2b4737d2c9ba16039afd0cd66d92df850f7777",
        "name": "Stickman Video Director",
        "symbol": "Stickman",
        "deployer": "0x0f99a51fc9f7f2687e11b71be5e1a59a84d338f4",
        "block": 146972626,
        "ts": "2026-12-26T10:04:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x52e2f23135a97bbbd66f8610cc7b7fd342ee0122",
        "name": "American Dividend Fund",
        "symbol": "ADF",
        "deployer": "0x54c8061f347d29a98deb5c92a513d4a63501a5cd",
        "block": 146972390,
        "ts": "2026-12-26T10:04:13.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x38bd48d3ce970af9f775459a8ecced7caf1f4e07",
        "name": "Seanxe Ai",
        "symbol": "SEANXE",
        "deployer": "0xbc7cbc81e5d064d1413d75943110806974b0d640",
        "block": 146972368,
        "ts": "2026-12-26T10:04:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe11ade39e40440af0f66cbd07db910efd2a4573e",
        "name": "Ape.bond Bonds",
        "symbol": "APE-BONDS",
        "deployer": "0x0f8ad2165d978ea53ce83619885da3b313f9840a",
        "block": 146972105,
        "ts": "2026-12-26T10:03:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x37dd7eec4e82212620643c55c61acfbdf83dd916",
        "name": "Predictor-8d686e79",
        "symbol": "PRD-8d686e79",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 146971883,
        "ts": "2026-12-26T10:03:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x988eb08262beb3568a574741402f5887456d3cb7",
        "name": "Counterparty-8d686e79",
        "symbol": "CTR-8d686e79",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 146971883,
        "ts": "2026-12-26T10:03:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1d9878f77716194558a1aeb215f38756ae567cb9",
        "name": "Hopium",
        "symbol": "HOPIUM",
        "deployer": "0x99d2191bf858677b0c790096103658eee2b6ac1b",
        "block": 146971775,
        "ts": "2026-12-26T10:02:53.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x86b9d348a1e237c41b77eac84b49930942e0f5f9",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xb0bada5d45d939a03c6d211d24a61a4418d7cd13",
        "block": 146971736,
        "ts": "2026-12-26T10:02:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2ad9f18f01972acf47a355454a1b52ad42f35560",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xb0bada5d45d939a03c6d211d24a61a4418d7cd13",
        "block": 146971736,
        "ts": "2026-12-26T10:02:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xab547aa22e3f610899f40f7a4ad1ceeb76a850a1",
        "name": "Gridizens",
        "symbol": "GRIDI",
        "deployer": "0x0777f42d161ba120b55db55bb66ce7c5c0e3c595",
        "block": 146971734,
        "ts": "2026-12-26T10:02:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe33322da1380e61e5ae5dfb21e7f62924c73004c",
        "name": "Orbio Credit",
        "symbol": "CREDIT",
        "deployer": "0xfe4e11aca92f73b421daab1e473308c104d4c45a",
        "block": 146971722,
        "ts": "2026-12-26T10:02:46.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
