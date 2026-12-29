/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-29T22:26:13.000Z",
    "opened_at": "2026-12-29T21:26:13.000Z",
    "window_hours": 1,
    "head_block": 149373824,
    "start_block": 149345207,
    "blocks_scanned": 28617,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 228,
    "unnamed_contracts": 1,
    "via_factory": 201,
    "no_receipt": 0,
    "candidates": 229,
    "mint_events": 20031,
    "deployers": 159,
    "roots": 327,
    "cleared_multiple": 224,
    "failed_gates": 220,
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
      "corp-cowboy-space",
      "mimbo"
    ],
    "top": {
      "root": "mimbo",
      "launches": 15,
      "deployers": 15,
      "baseline_share": 0.0004,
      "multiple": 164.5,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "mimbo",
        "launches": 15,
        "deployers": 15,
        "baseline_share": 0.0004,
        "multiple": 164.5,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "cowboy",
        "launches": 16,
        "deployers": 14,
        "baseline_share": 0.0004,
        "multiple": 175.4,
        "state": "MERGED",
        "reason": "corp + cowboy co-occur 100%, merged to corp-cowboy-space"
      },
      {
        "root": "corp",
        "launches": 16,
        "deployers": 14,
        "baseline_share": 0.0007,
        "multiple": 100.3,
        "state": "MERGED",
        "reason": "corp + cowboy co-occur 100%, merged to corp-cowboy-space"
      },
      {
        "root": "space",
        "launches": 16,
        "deployers": 14,
        "baseline_share": 0.0022,
        "multiple": 31.9,
        "state": "MERGED",
        "reason": "corp + cowboy co-occur 100%, merged to corp-cowboy-space"
      },
      {
        "root": "uniswap",
        "launches": 13,
        "deployers": 12,
        "baseline_share": 0.0509,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "uniswap: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0424,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "uni: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.013,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "cat: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "live",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 43.9,
        "state": "THIN",
        "reason": "live: 4 launches < 5 required"
      },
      {
        "root": "chad",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0008,
        "multiple": 21.9,
        "state": "THIN",
        "reason": "chad: 4 launches < 5 required"
      },
      {
        "root": "chop",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0041,
        "multiple": 4.3,
        "state": "BELOW",
        "reason": "chop: 4.3x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0203,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "usdg: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0513,
        "multiple": 0.3,
        "state": "BELOW",
        "reason": "robinhood: 0.3x over baseline < 6.0x required"
      },
      {
        "root": "code",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 32.9,
        "state": "THIN",
        "reason": "code: 3 launches < 5 required"
      },
      {
        "root": "wall",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 32.9,
        "state": "THIN",
        "reason": "wall: 3 launches < 5 required"
      },
      {
        "root": "slvr",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0041,
        "multiple": 3.2,
        "state": "BELOW",
        "reason": "slvr: 3.2x over baseline < 6.0x required"
      },
      {
        "root": "amm",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0062,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "amm: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0083,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "volatile: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0167,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "positions: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0201,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "nft: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "aetheryn",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.9,
        "state": "THIN",
        "reason": "aetheryn: 2 launches < 5 required"
      },
      {
        "root": "anti",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.9,
        "state": "THIN",
        "reason": "anti: 2 launches < 5 required"
      },
      {
        "root": "did",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.9,
        "state": "THIN",
        "reason": "did: 2 launches < 5 required"
      },
      {
        "root": "egg",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.9,
        "state": "THIN",
        "reason": "egg: 2 launches < 5 required"
      },
      {
        "root": "fixed",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.9,
        "state": "THIN",
        "reason": "fixed: 2 launches < 5 required"
      },
      {
        "root": "grub",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.9,
        "state": "THIN",
        "reason": "grub: 2 launches < 5 required"
      },
      {
        "root": "hvmanimal",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.9,
        "state": "THIN",
        "reason": "hvmanimal: 2 launches < 5 required"
      },
      {
        "root": "luckycoin",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.9,
        "state": "THIN",
        "reason": "luckycoin: 2 launches < 5 required"
      },
      {
        "root": "panther",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.9,
        "state": "THIN",
        "reason": "panther: 2 launches < 5 required"
      },
      {
        "root": "rugnarok",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.9,
        "state": "THIN",
        "reason": "rugnarok: 2 launches < 5 required"
      },
      {
        "root": "squirrel",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.9,
        "state": "THIN",
        "reason": "squirrel: 2 launches < 5 required"
      },
      {
        "root": "stockmon",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.9,
        "state": "THIN",
        "reason": "stockmon: 2 launches < 5 required"
      },
      {
        "root": "taped",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.9,
        "state": "THIN",
        "reason": "taped: 2 launches < 5 required"
      },
      {
        "root": "testosterone",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.9,
        "state": "THIN",
        "reason": "testosterone: 2 launches < 5 required"
      },
      {
        "root": "voice",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.9,
        "state": "THIN",
        "reason": "voice: 2 launches < 5 required"
      },
      {
        "root": "red",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0005,
        "multiple": 17.5,
        "state": "THIN",
        "reason": "red: 2 launches < 5 required"
      },
      {
        "root": "bond",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0008,
        "multiple": 11,
        "state": "THIN",
        "reason": "bond: 2 launches < 5 required"
      },
      {
        "root": "claude",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0008,
        "multiple": 11,
        "state": "THIN",
        "reason": "claude: 2 launches < 5 required"
      },
      {
        "root": "onchain",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 11,
        "state": "THIN",
        "reason": "onchain: 2 launches < 5 required"
      },
      {
        "root": "income",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0009,
        "multiple": 9.7,
        "state": "THIN",
        "reason": "income: 2 launches < 5 required"
      },
      {
        "root": "street",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0009,
        "multiple": 9.7,
        "state": "THIN",
        "reason": "street: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x9c6aabe11a40c4d28f9653fce8a6ba41a513ae78",
        "name": "Psexon Go",
        "symbol": "PSEXON",
        "deployer": "0x0704c94db68c28e57e27bcbaa54fb298dd0b06cf",
        "block": 149373628,
        "ts": "2026-12-29T22:25:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2ae1935e6bcde6abc3c3ae2f518a4c0eff717777",
        "name": "Miso",
        "symbol": "MISO",
        "deployer": "0xa8315de60b9b42c00abe95041e8534e36d79eac4",
        "block": 149372890,
        "ts": "2026-12-29T22:24:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x466f3e1922e0caded45f45f649203e2de1c5d638",
        "name": "chad",
        "symbol": "CHAD",
        "deployer": "0xbe2ddb99aa71739d0d8ef88ff96717b5edfe0610",
        "block": 149372878,
        "ts": "2026-12-29T22:24:13.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x0d7c7da912bf13ab1e029014f94cfa6a592a7777",
        "name": "HVMANIMAL",
        "symbol": "HVMANIMAL",
        "deployer": "0xd5439b776bcb5746001d44eac9cba8b988f2ad6b",
        "block": 149372778,
        "ts": "2026-12-29T22:24:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x53394be7e03f24d158db83b8d7a902f60acb7777",
        "name": "HVMANIMAL",
        "symbol": "HVMANIMAL",
        "deployer": "0x0467cca19bfa7950bd55d3fb8897f7bfaf8f70ec",
        "block": 149372573,
        "ts": "2026-12-29T22:23:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd6aa61da2053fbadfa8661f373fb9514a8b12a68",
        "name": "SYLLEN v0.1",
        "symbol": "SYLLEN",
        "deployer": "0x6db9b86fcd4eb9a83f398b4c45fcd8d2323ee7e9",
        "block": 149372173,
        "ts": "2026-12-29T22:22:46.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x6350585d3dc1682495120ad0ef5a8aab4e24e8aa",
        "name": "Pixel Dead Air",
        "symbol": "PDAIR",
        "deployer": "0x7295c024ae03a75a901f7c8fcc1e398ef47c7965",
        "block": 149372158,
        "ts": "2026-12-29T22:22:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2406271410da4b3e56a70b154e5b25a3271b1742",
        "name": "Plooshies Apartments",
        "symbol": "APT",
        "deployer": "0xd741339f72df32cf6212ba88e4080d8c68fe7fb2",
        "block": 149371934,
        "ts": "2026-12-29T22:22:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbf6b38185dc775ddc01480dbff2ae6168dad7777",
        "name": "Anthropig",
        "symbol": "ANTHROPIG",
        "deployer": "0x6bdc2c784bdb8ae63851d00b6a03febadb5c778b",
        "block": 149371455,
        "ts": "2026-12-29T22:21:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc8c1ee554b1704791489dc03eaf438029999c18a",
        "name": "ZTRADOX",
        "symbol": "ETH",
        "deployer": "0x87c89732c3a3d28937bf47fb835ae188b25341a1",
        "block": 149371038,
        "ts": "2026-12-29T22:20:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x15eb6f9ace575a1e89e0af156124521ddb040abb",
        "name": "VEGAS Kings - Chillionaires",
        "symbol": "VEGAS Kings",
        "deployer": "0x52f02844b2a02b45a12d16b93585fa75fe985329",
        "block": 149370729,
        "ts": "2026-12-29T22:19:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x16f7fcebd49473449fc1439eeb7b0dc3ea0f7777",
        "name": "Live Taped on wall till 2027",
        "symbol": "TAPED",
        "deployer": "0x0f99a51fc9f7f2687e11b71be5e1a59a84d338f4",
        "block": 149370533,
        "ts": "2026-12-29T22:19:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x091f0c7e675a787a4018eb47c30bed3fa2013b65",
        "name": "MintStakeShare 2",
        "symbol": "MSS2",
        "deployer": "0x53f38cf366c0f6d4382def212aa3829aba9ab0bb",
        "block": 149370493,
        "ts": "2026-12-29T22:19:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1ef6796c0d1b2fe38911c65ffebb8db0b3c37777",
        "name": "Live Taped On Wall Till 2027",
        "symbol": "TAPED",
        "deployer": "0xb2aad75e999cc156b417d6370db2a72cf377af6c",
        "block": 149370330,
        "ts": "2026-12-29T22:18:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xca5ceb371411a42073aacd56c9c1a6fdca017a11",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x3bd41f00c7a57ed11b36b313b1b3ef9909195563",
        "block": 149370174,
        "ts": "2026-12-29T22:18:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x935f5adb9d0990c2d23f2ec6133971e1d3531e18",
        "name": "WOFL",
        "symbol": "WOFL",
        "deployer": "0x813106f5eaff70ecd343cbe2e851f7f03c6f647f",
        "block": 149370089,
        "ts": "2026-12-29T22:18:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x48ebaac7dcaea6a092dab56bc14dd2e0f73183af",
        "name": "Ao Oni",
        "symbol": "青鬼",
        "deployer": "0x3bd41f00c7a57ed11b36b313b1b3ef9909195563",
        "block": 149369885,
        "ts": "2026-12-29T22:17:56.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xd73d57f7fea7b4db9423bc0d86b6a37d87b86b4c",
        "name": "Rugnarok Onchain - Limited Edition Gifts",
        "symbol": "RLG",
        "deployer": "0x4970cb1bc7d40e85f85b7c5d4238b0715eef0636",
        "block": 149369489,
        "ts": "2026-12-29T22:17:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd5f3879160bc7c32ebb4dc785f8a4f505888de68",
        "name": "Invesco QQQ • Robinhood Token",
        "symbol": "QQQ",
        "deployer": "0x66cb0257e17a70f3dd47bd640e120d435ff4f1dc",
        "block": 149369266,
        "ts": "2026-12-29T22:16:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc0d6457c16cc70d6790dd43521c899c87ce02f35",
        "name": "Meta Platforms • Robinhood Token",
        "symbol": "META",
        "deployer": "0x050fdd80c8841e51ac84b8515fe9a5ce0d84b2cf",
        "block": 149368407,
        "ts": "2026-12-29T22:14:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8916af6a47b209c5db0aea7c2392d3a94ed8bfd6",
        "name": "Waifus",
        "symbol": "WAIFUS",
        "deployer": "0x70e896e7d2fd56ab7c2561cb10ead3ec6eac32f9",
        "block": 149368401,
        "ts": "2026-12-29T22:14:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe7e4171dbdbe56c7bad22b636d3ddffd7f2a9598",
        "name": "mimbo",
        "symbol": "mimbo",
        "deployer": "0x10483ccdd871a874c6bf1310a59ebf45de8ed551",
        "block": 149368180,
        "ts": "2026-12-29T22:14:25.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xe8db74133570972d9a3364445f16f8d82b025835",
        "name": "Cash Cat",
        "symbol": "CASHCAT",
        "deployer": "0xd1e96d467bdc30d5b3ecdad710fde45589fb25ec",
        "block": 149368019,
        "ts": "2026-12-29T22:14:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x456753ee8fc916a53f1e03bb24303ceef9ca66e1",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xa84dc6dc6f81b0165ce99b9aeb305f99406dda33",
        "block": 149367851,
        "ts": "2026-12-29T22:13:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa9a501fa044734f5603080e071eb90bb571a0065",
        "name": "City Protocol",
        "symbol": "CIT",
        "deployer": "0xa84dc6dc6f81b0165ce99b9aeb305f99406dda33",
        "block": 149367727,
        "ts": "2026-12-29T22:13:29.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x9b8d4cc5aa676dbdfd774731e8282bb356751e18",
        "name": "The Fingerprint",
        "symbol": "FIGPT",
        "deployer": "0x9542290aa33920970b0c73a92784bce6b66f90a6",
        "block": 149367701,
        "ts": "2026-12-29T22:13:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf0d7e578f704db0d28f8f50b183831e6f60e7777",
        "name": "Freedom And Liberty",
        "symbol": "FL",
        "deployer": "0x08cdbdf213de0383bd9a4b06389b7d56610a78de",
        "block": 149367689,
        "ts": "2026-12-29T22:13:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6b402d7450d0dd2bb3d7d0d45296affd3d377777",
        "name": "Clancy",
        "symbol": "CLANCY",
        "deployer": "0xa8315de60b9b42c00abe95041e8534e36d79eac4",
        "block": 149367164,
        "ts": "2026-12-29T22:12:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5a53249c159479ec1d852ca0293ef0f731a23941",
        "name": "Money Counters",
        "symbol": "MNYX",
        "deployer": "0x11c080a2338db2f34af19b5937adc31b2427ff4e",
        "block": 149366803,
        "ts": "2026-12-29T22:11:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7abaf86f8aded8eaf17a6c3db39ed075a9977777",
        "name": "Qmail",
        "symbol": "Qmail",
        "deployer": "0xad88592f89673c3c4a60bf07bd612c9da57b7eaf",
        "block": 149366793,
        "ts": "2026-12-29T22:11:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc31cd857e284b1e0745ae64d8e8d586e8d47a86a",
        "name": "Raphael Slipstream Position",
        "symbol": "RAPH-CL-POS",
        "deployer": "0xb0bada5d45d939a03c6d211d24a61a4418d7cd13",
        "block": 149365801,
        "ts": "2026-12-29T22:09:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x956c9d765287d4f05bba5bc593123e2af63e3a3f",
        "name": "Encrypted finance",
        "symbol": "ENCRYPTED",
        "deployer": "0x57cdd4f50c6c81ddd072b72b4f106553040c951f",
        "block": 149365406,
        "ts": "2026-12-29T22:08:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3db744585f892dc77750b2f4376b4fc1dd66d510",
        "name": "Pyramid",
        "symbol": "PYR",
        "deployer": "0x9d915ceb820b5243d4a609f149799b540ecd5c67",
        "block": 149365342,
        "ts": "2026-12-29T22:08:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1ff95a0bce5d5875eef11279218451ea75f07777",
        "name": "Persona",
        "symbol": "PERSONA",
        "deployer": "0x0467cca19bfa7950bd55d3fb8897f7bfaf8f70ec",
        "block": 149365313,
        "ts": "2026-12-29T22:08:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x75f674e4c00a6ff94a570c504b204efc4f635d5a",
        "name": "mimbo",
        "symbol": "mimbo",
        "deployer": "0x852cf2108c09d208ba0d3773f7c59a0d777356f5",
        "block": 149365281,
        "ts": "2026-12-29T22:08:29.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xa79f5775b0b49e51202c48ddf03f380faa96f641",
        "name": "Giga Positions",
        "symbol": "GIGA-POS",
        "deployer": "0x3513368f7b518227d5f79a22fd33d1065b6660f8",
        "block": 149365274,
        "ts": "2026-12-29T22:08:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfebf1a3c4c86cbf822fbcc568193a99a4b117777",
        "name": "Heartbeat",
        "symbol": "BEAT",
        "deployer": "0x6bdc2c784bdb8ae63851d00b6a03febadb5c778b",
        "block": 149364968,
        "ts": "2026-12-29T22:07:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4f4da63cbc8844b22554221e8a0981f564f71e18",
        "name": "Car Cat",
        "symbol": "CARCAT",
        "deployer": "0x6ab98966641f6c9a5d4c3c5d0c558218d0469cd6",
        "block": 149364862,
        "ts": "2026-12-29T22:07:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc96591de59a62246fff2ab15f95370d488e863fa",
        "name": "Fatty Dog",
        "symbol": "DOG",
        "deployer": "0x67337a62e42f0e021323d4feeec22ddf431aa8ae",
        "block": 149364693,
        "ts": "2026-12-29T22:07:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x19de89a64d6e30542cd762dc9e11228a62de7777",
        "name": "Evolving Market Maker",
        "symbol": "EMM",
        "deployer": "0xb2aad75e999cc156b417d6370db2a72cf377af6c",
        "block": 149364626,
        "ts": "2026-12-29T22:07:06.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
