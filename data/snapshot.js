/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-17T22:44:07.000Z",
    "opened_at": "2026-12-17T21:44:07.000Z",
    "window_hours": 1,
    "head_block": 140665968,
    "start_block": 140631322,
    "blocks_scanned": 34646,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 289,
    "unnamed_contracts": 5,
    "via_factory": 265,
    "no_receipt": 0,
    "candidates": 294,
    "mint_events": 9849,
    "deployers": 192,
    "roots": 364,
    "cleared_multiple": 230,
    "failed_gates": 226,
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
      "air-katakana",
      "effective-optimism"
    ],
    "top": null,
    "rows": [
      {
        "root": "air",
        "launches": 23,
        "deployers": 14,
        "baseline_share": 0.0004,
        "multiple": 199,
        "state": "MERGED",
        "reason": "air + katakana co-occur 96%, merged to air-katakana"
      },
      {
        "root": "katakana",
        "launches": 22,
        "deployers": 14,
        "baseline_share": 0.0004,
        "multiple": 190.3,
        "state": "MERGED",
        "reason": "air + katakana co-occur 96%, merged to air-katakana"
      },
      {
        "root": "effective",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 69.2,
        "state": "MERGED",
        "reason": "effective + optimism co-occur 100%, merged to effective-optimism"
      },
      {
        "root": "optimism",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 69.2,
        "state": "MERGED",
        "reason": "effective + optimism co-occur 100%, merged to effective-optimism"
      },
      {
        "root": "robinhood",
        "launches": 17,
        "deployers": 13,
        "baseline_share": 0.0513,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "robinhood: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 16,
        "deployers": 14,
        "baseline_share": 0.0509,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "uniswap: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 13,
        "deployers": 7,
        "baseline_share": 0.0203,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "usdg: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 12,
        "deployers": 11,
        "baseline_share": 0.0424,
        "multiple": 1,
        "state": "BELOW",
        "reason": "uni: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "nvda",
        "launches": 11,
        "deployers": 5,
        "baseline_share": 0.0024,
        "multiple": 15.9,
        "state": "THIN",
        "reason": "nvda: 5 deployers < 6 required"
      },
      {
        "root": "volutea",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 43.3,
        "state": "THIN",
        "reason": "volutea: 5 deployers < 6 required"
      },
      {
        "root": "game",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 34.6,
        "state": "THIN",
        "reason": "game: 1 deployers < 6 required"
      },
      {
        "root": "bond",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "bond: 1 deployers < 6 required"
      },
      {
        "root": "stg",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 34.6,
        "state": "THIN",
        "reason": "stg: 4 launches < 5 required"
      },
      {
        "root": "stgt",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 34.6,
        "state": "THIN",
        "reason": "stgt: 4 launches < 5 required"
      },
      {
        "root": "exchange",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0005,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "exchange: 4 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 5.5,
        "state": "BELOW",
        "reason": "brownfi: 5.5x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0027,
        "multiple": 5.1,
        "state": "BELOW",
        "reason": "bf: 5.1x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0072,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "cow: 1.9x over baseline < 6.0x required"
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
        "root": "nft",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0201,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "nft: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "callfi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26,
        "state": "THIN",
        "reason": "callfi: 3 launches < 5 required"
      },
      {
        "root": "loop",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26,
        "state": "THIN",
        "reason": "loop: 3 launches < 5 required"
      },
      {
        "root": "modded",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26,
        "state": "THIN",
        "reason": "modded: 3 launches < 5 required"
      },
      {
        "root": "op",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26,
        "state": "THIN",
        "reason": "op: 3 launches < 5 required"
      },
      {
        "root": "spacexai",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26,
        "state": "THIN",
        "reason": "spacexai: 3 launches < 5 required"
      },
      {
        "root": "sx",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26,
        "state": "THIN",
        "reason": "sx: 3 launches < 5 required"
      },
      {
        "root": "veloute",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26,
        "state": "THIN",
        "reason": "veloute: 3 launches < 5 required"
      },
      {
        "root": "earth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 20.8,
        "state": "THIN",
        "reason": "earth: 3 launches < 5 required"
      },
      {
        "root": "short",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.001,
        "multiple": 10.4,
        "state": "THIN",
        "reason": "short: 3 launches < 5 required"
      },
      {
        "root": "tesla",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0013,
        "multiple": 8,
        "state": "THIN",
        "reason": "tesla: 3 launches < 5 required"
      },
      {
        "root": "bitcoin",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.003,
        "multiple": 3.5,
        "state": "BELOW",
        "reason": "bitcoin: 3.5x over baseline < 6.0x required"
      },
      {
        "root": "alandale",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0032,
        "multiple": 3.2,
        "state": "BELOW",
        "reason": "alandale: 3.2x over baseline < 6.0x required"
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
        "root": "prd",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "prd: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "ctr",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "ctr: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "counterparty",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "counterparty: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "predictor",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "predictor: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "ramses",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0068,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "ramses: 1.5x over baseline < 6.0x required"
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
        "root": "volatile",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0083,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "volatile: 1.3x over baseline < 6.0x required"
      }
    ],
    "recent": [
      {
        "address": "0x5f4fd9ae8539794c00b46d4535c117775ffd1e18",
        "name": "SONY",
        "symbol": "SONY",
        "deployer": "0xd8ccdeeb8ce29e485454ec0f8707a698fab99601",
        "block": 140665922,
        "ts": "2026-12-17T22:44:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc2179742c32432f703004e8021cb7236e3127777",
        "name": "Postquantuminternetmagicmoney",
        "symbol": "PQMIM",
        "deployer": "0xa7ba884561771e707f7f29bd5388b77f1e470daf",
        "block": 140665816,
        "ts": "2026-12-17T22:43:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x591a45f3e874cf9631518c334cef1f755bc01d83",
        "name": "Effective Optimism",
        "symbol": "E/OP",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 140665474,
        "ts": "2026-12-17T22:43:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0a4be7073bc336e451082502d768e8d644ca780c",
        "name": "Goldstein Global AI Leaders",
        "symbol": "gAIX",
        "deployer": "0x4f5afc62098c36e6d8d018f26f8f6785bba4dbd3",
        "block": 140665316,
        "ts": "2026-12-17T22:43:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xed2a33eaefe12073f2f5b55ef51d274a8a071e18",
        "name": "Spaceballs: The New One",
        "symbol": "SPACEBALLS",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 140665255,
        "ts": "2026-12-17T22:42:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7771de91e3b8b7022a1b668fd3a3fb9e15677777",
        "name": "CALLFI",
        "symbol": "CALLFI",
        "deployer": "0x1b4ebe73585b94578dc055c6ac7e89333fdadcf7",
        "block": 140665183,
        "ts": "2026-12-17T22:42:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd69c5f8e7c3f99a39a56525a867d990243e6841e",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x10125c75506ce64ac7685d7e0d0d2e0501334952",
        "block": 140665009,
        "ts": "2026-12-17T22:42:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7e5bbbc13c1f0f0ef5b2c260c62f3e797b15574c",
        "name": "Effective Optimism",
        "symbol": "E/OP",
        "deployer": "0x0e3037046658cbad579548118cdc432cb2d54b09",
        "block": 140664748,
        "ts": "2026-12-17T22:42:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x26ead0e34a1b63496d38d804e8f4ddf40e500087",
        "name": "CALLFI",
        "symbol": "CALLFI",
        "deployer": "0x975472687dafa559792952705f02e1d2e22756c2",
        "block": 140664702,
        "ts": "2026-12-17T22:41:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x75b585f971b6ae57e603a8005db85a7dbe2a5a4f",
        "name": "Callfi",
        "symbol": "CALLFI",
        "deployer": "0xd8304a9f9d847463a8875d9683d801d0bed3f75a",
        "block": 140664057,
        "ts": "2026-12-17T22:40:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd9b95dcecf21528d5e98d4167ebd30eb5fd1666f",
        "name": "Cow Alandale Robinhood WETH-SPY",
        "symbol": "cowAlandaleRobinhoodWETH-SPY",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 140664037,
        "ts": "2026-12-17T22:40:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2fc28a2c2c8878ed084505b5ff840b17e6acf87f",
        "name": "Reward Cow Alandale Robinhood WETH-SPY",
        "symbol": "rcowAlandaleRobinhoodWETH-SPY",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 140664037,
        "ts": "2026-12-17T22:40:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xeb5046918fecf6f7a94c0f468d6b5501d47e8a3c",
        "name": "Air Katakana",
        "symbol": "KATAKANA",
        "deployer": "0xa0bc36c120587702866dc0fd70f2d3edd74c19b6",
        "block": 140663606,
        "ts": "2026-12-17T22:40:08.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xac1d4ebaaf060d1309b74d6bef58aff07ad4a376",
        "name": "corp",
        "symbol": "437",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 140663595,
        "ts": "2026-12-17T22:40:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe51c15e1209b678213e099d0f4b8c0c35c67d06e",
        "name": "nova popstar",
        "symbol": "NOVA",
        "deployer": "0x10125c75506ce64ac7685d7e0d0d2e0501334952",
        "block": 140663566,
        "ts": "2026-12-17T22:40:04.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8018ee3ad3c0321be0e69536733cd28e29564dd4",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x6a64ecb6d13f40ab92bf4430a4c6dc123a041fa2",
        "block": 140663432,
        "ts": "2026-12-17T22:39:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6d9f13f6158b48ab217981b95da6f68d937070d6",
        "name": "Bent Umbrella",
        "symbol": "BROLLY",
        "deployer": "0x1f5a34eaf32d1784bb19b22b4706de5a3c0f9cba",
        "block": 140663280,
        "ts": "2026-12-17T22:39:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb9f100f392f3dc829c0f347ccd40900656de7777",
        "name": "Effective Optimism",
        "symbol": "E/OP",
        "deployer": "0x4e5846921f62defba32ec0ac928e7fd1fcc23ad6",
        "block": 140662699,
        "ts": "2026-12-17T22:38:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7c77176b880c6908bdd9610127cc47c9ca3fa9d2",
        "name": "Effective Optimism",
        "symbol": "E/OPT",
        "deployer": "0x19a10c65f426e25ab85056f834ae6b8b9df4ecd4",
        "block": 140662498,
        "ts": "2026-12-17T22:38:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8004a169fb4a3325136eb29fa0ceb6d2e539a432",
        "name": "AgentIdentity",
        "symbol": "AGENT",
        "deployer": "0xbfc3d169a790a7887cb5e26d4636642095690ca4",
        "block": 140662389,
        "ts": "2026-12-17T22:38:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8b12b8af8fc09797983f2389f8f61f5dbc2c10fa",
        "name": "DOGE",
        "symbol": "DOGE",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 140662324,
        "ts": "2026-12-17T22:37:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf411bc3e819bc7159bd50edf0d18c8db11ba9058",
        "name": "Air Katakana",
        "symbol": "KATAKANA",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 140661981,
        "ts": "2026-12-17T22:37:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb47a306bd89e8b6fa2b14f553e534adcd7cc337f",
        "name": "CollectorCrypt",
        "symbol": "COLLECTOR",
        "deployer": "0x554b30efcc7bf683b6e97170c1201ebfc69de4c8",
        "block": 140661323,
        "ts": "2026-12-17T22:36:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xca10c7722e837fc081fc7d9f34b5a6fec4977777",
        "name": "Effective Optimism",
        "symbol": "EOP",
        "deployer": "0xfe2cb6b8c284d632390268d8007873ac5865db0b",
        "block": 140661031,
        "ts": "2026-12-17T22:35:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1017e0c80fcd54b82b7e6cf2fe45a00a3acf9a5a",
        "name": "Delta Pool Share",
        "symbol": "DELTA-LP",
        "deployer": "0x7e2c47660a647214dc1be7137e362d84135cdee1",
        "block": 140660878,
        "ts": "2026-12-17T22:35:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x820d08d1677d85fced8e21415f9c92088a5707ee",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xc7d75a9a64ae155b73d5238bb067223e4af49eb0",
        "block": 140660483,
        "ts": "2026-12-17T22:34:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x365cf295d2540c41758c6fdde8f223ae96f87777",
        "name": "Effective Optimism",
        "symbol": "EO",
        "deployer": "0x498b1bee7a146a4d10514f2d8eb1201b447ad384",
        "block": 140660411,
        "ts": "2026-12-17T22:34:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6c9988c9a7ef57655083a761a8e4df3b3ebe7777",
        "name": "Effective Optimism",
        "symbol": "E/OPT",
        "deployer": "0x893a8ed8f29bd6f07be8a455272cb967f99272e2",
        "block": 140660378,
        "ts": "2026-12-17T22:34:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf94fb94421d515d1f8ff91db560657d1ad5a60ff",
        "name": "Cookerdotvip",
        "symbol": "CKDV",
        "deployer": "0xddcaf3be76612427f0537c5a2eb12500d107dfb0",
        "block": 140660359,
        "ts": "2026-12-17T22:34:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9416503f866a20b285a991f775323c531f80b3ea",
        "name": "poichonk",
        "symbol": "POICHONK",
        "deployer": "0xc7d75a9a64ae155b73d5238bb067223e4af49eb0",
        "block": 140660343,
        "ts": "2026-12-17T22:34:34.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x51e2a45820d8ea38eecf5428b9395fd0202240e9",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x8f7f59d50d0327fe039fe51cc83ed582072a97bd",
        "block": 140659795,
        "ts": "2026-12-17T22:33:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x335b0884aebbed11a5eded7e1e2d4432a4157777",
        "name": "Effective Optimism",
        "symbol": "EOPT",
        "deployer": "0x7485fbfd99993dab4c9964f53791e40d14253c97",
        "block": 140659710,
        "ts": "2026-12-17T22:33:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9e93fff7ae4bffafb751f1520462ecd4b5740087",
        "name": "Chipcoin",
        "symbol": "CHIP",
        "deployer": "0xb326902c4327d61e6c89e4944c3ef3d8a3194c0b",
        "block": 140659695,
        "ts": "2026-12-17T22:33:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x37106e4365fc4552ef2966c0e44a61a954b87777",
        "name": "MOJIBARE",
        "symbol": "モジバレ",
        "deployer": "0xa7ba884561771e707f7f29bd5388b77f1e470daf",
        "block": 140659460,
        "ts": "2026-12-17T22:33:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7e23b269437b02d46fe63d6449b45016b00ef575",
        "name": "Tsugia",
        "symbol": "TSUGI",
        "deployer": "0xc00b8034f525c5bec5dc1f3d652e9d2646b391a6",
        "block": 140659429,
        "ts": "2026-12-17T22:33:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd139af5aada1f060fe44dd48c92651666f5a8cce",
        "name": "Air Katakana",
        "symbol": "KATAKANA",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 140658933,
        "ts": "2026-12-17T22:32:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0d951560e1af59cb1f22b243f0c3965ec03a3da3",
        "name": "Air Katakana",
        "symbol": "KATAKANA",
        "deployer": "0xc9bb2af18e665ac5e0495bca36bf385af56489bf",
        "block": 140658656,
        "ts": "2026-12-17T22:31:42.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xb920efb862cee5eb5fde1f113d5e5b517e5e03f8",
        "name": "Pons",
        "symbol": "PONS",
        "deployer": "0x379cba0dddfaa967b308227645595fa44a6786a9",
        "block": 140658502,
        "ts": "2026-12-17T22:31:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3e075e190511b79f986b572597b78a48ab9c05e3",
        "name": "testtesttesttesttesttest",
        "symbol": "testtesttesttesttest",
        "deployer": "0x46811c1fbca9b247505e3ee67d25ab8ee9ca26b8",
        "block": 140658483,
        "ts": "2026-12-17T22:31:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x22058e889db73b9f1aa047ffe3cbd74394d1cccc",
        "name": "Golden Retriever",
        "symbol": "Retriever",
        "deployer": "0xd9acd656a5f1b519c9e76a2a6092265a74186e58",
        "block": 140658445,
        "ts": "2026-12-17T22:31:21.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
