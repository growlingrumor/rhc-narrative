/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-10T11:13:19.000Z",
    "opened_at": "2026-12-10T10:13:19.000Z",
    "window_hours": 1,
    "head_block": 134663544,
    "start_block": 134631424,
    "blocks_scanned": 32120,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 294,
    "unnamed_contracts": 9,
    "via_factory": 283,
    "no_receipt": 0,
    "candidates": 303,
    "mint_events": 12517,
    "deployers": 182,
    "roots": 370,
    "cleared_multiple": 249,
    "failed_gates": 245,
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
      "chat-moots",
      "two-twostrangers"
    ],
    "top": null,
    "rows": [
      {
        "root": "twostrangers",
        "launches": 10,
        "deployers": 9,
        "baseline_share": 0.0004,
        "multiple": 85,
        "state": "MERGED",
        "reason": "two + twostrangers co-occur 100%, merged to two-twostrangers"
      },
      {
        "root": "two",
        "launches": 10,
        "deployers": 9,
        "baseline_share": 0.0006,
        "multiple": 56.7,
        "state": "MERGED",
        "reason": "two + twostrangers co-occur 100%, merged to two-twostrangers"
      },
      {
        "root": "moots",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 68,
        "state": "MERGED",
        "reason": "chat + moots co-occur 100%, merged to chat-moots"
      },
      {
        "root": "chat",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0005,
        "multiple": 54.4,
        "state": "MERGED",
        "reason": "chat + moots co-occur 100%, merged to chat-moots"
      },
      {
        "root": "uniswap",
        "launches": 24,
        "deployers": 22,
        "baseline_share": 0.0509,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "uniswap: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 22,
        "deployers": 20,
        "baseline_share": 0.0424,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "uni: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 18,
        "deployers": 11,
        "baseline_share": 0.0203,
        "multiple": 3,
        "state": "BELOW",
        "reason": "usdg: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "qqqqq",
        "launches": 9,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 76.5,
        "state": "THIN",
        "reason": "qqqqq: 1 deployers < 6 required"
      },
      {
        "root": "nft",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0201,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "nft: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "chop",
        "launches": 7,
        "deployers": 5,
        "baseline_share": 0.0041,
        "multiple": 5.8,
        "state": "BELOW",
        "reason": "chop: 5.8x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 7,
        "deployers": 5,
        "baseline_share": 0.0513,
        "multiple": 0.5,
        "state": "BELOW",
        "reason": "robinhood: 0.5x over baseline < 6.0x required"
      },
      {
        "root": "ayaka",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 51,
        "state": "THIN",
        "reason": "ayaka: 5 deployers < 6 required"
      },
      {
        "root": "oil",
        "launches": 6,
        "deployers": 4,
        "baseline_share": 0.003,
        "multiple": 6.8,
        "state": "THIN",
        "reason": "oil: 4 deployers < 6 required"
      },
      {
        "root": "quantum",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0014,
        "multiple": 12.1,
        "state": "THIN",
        "reason": "quantum: 4 deployers < 6 required"
      },
      {
        "root": "positions",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0167,
        "multiple": 1,
        "state": "BELOW",
        "reason": "positions: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "brain",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 34,
        "state": "THIN",
        "reason": "brain: 4 launches < 5 required"
      },
      {
        "root": "weth",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0073,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "weth: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.013,
        "multiple": 1,
        "state": "BELOW",
        "reason": "cat: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "alvion",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "alvion: 3 launches < 5 required"
      },
      {
        "root": "brainoil",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "brainoil: 3 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "ghood: 3 launches < 5 required"
      },
      {
        "root": "nostro",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "nostro: 3 launches < 5 required"
      },
      {
        "root": "nostropq",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "nostropq: 3 launches < 5 required"
      },
      {
        "root": "qi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "qi: 3 launches < 5 required"
      },
      {
        "root": "qiwallet",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "qiwallet: 3 launches < 5 required"
      },
      {
        "root": "tappr",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.5,
        "state": "THIN",
        "reason": "tappr: 3 launches < 5 required"
      },
      {
        "root": "wallet",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0008,
        "multiple": 12.8,
        "state": "THIN",
        "reason": "wallet: 3 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0025,
        "multiple": 4.1,
        "state": "BELOW",
        "reason": "brownfi: 4.1x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0027,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "bf: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "pos",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0044,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "pos: 2.3x over baseline < 6.0x required"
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
        "root": "hood",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0108,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "hood: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "aethr",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17,
        "state": "THIN",
        "reason": "aethr: 2 launches < 5 required"
      },
      {
        "root": "bake",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17,
        "state": "THIN",
        "reason": "bake: 2 launches < 5 required"
      },
      {
        "root": "bank",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17,
        "state": "THIN",
        "reason": "bank: 2 launches < 5 required"
      },
      {
        "root": "bells",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17,
        "state": "THIN",
        "reason": "bells: 2 launches < 5 required"
      },
      {
        "root": "bnkr",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17,
        "state": "THIN",
        "reason": "bnkr: 2 launches < 5 required"
      },
      {
        "root": "chbnkr",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17,
        "state": "THIN",
        "reason": "chbnkr: 2 launches < 5 required"
      },
      {
        "root": "currency",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17,
        "state": "THIN",
        "reason": "currency: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x8ced27793057eea9193e0f72315f419b3b0ba7e5",
        "name": "The Trenches",
        "symbol": "TRENCHES",
        "deployer": "0xd45206aa42261c046dac876607d0c1e542efb8b0",
        "block": 134663188,
        "ts": "2026-12-10T11:12:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaf6a5a2e6da7db3dda77e03a01cdf82f8d94e5a2",
        "name": "VITALIK",
        "symbol": "VITALIK",
        "deployer": "0x26a90c8e2526939dfe35ab419d189f6ae6c507e8",
        "block": 134663142,
        "ts": "2026-12-10T11:12:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xff50a29a7435190bceaae8a1a4ead05a7e665e84",
        "name": "Oversee Pay",
        "symbol": "Opay",
        "deployer": "0xc195dc7fa32d9dabc8f9552c66ec9250689276ac",
        "block": 134662817,
        "ts": "2026-12-10T11:12:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa46e38525a909450141574b015a55a5bbb0c4be6",
        "name": "Official Amitt",
        "symbol": "AMITT",
        "deployer": "0xc72becf9109a6776c10625e6825615e7560b4d4b",
        "block": 134662785,
        "ts": "2026-12-10T11:11:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc020e3598e7b17ac003b9caa7cb559fc10a07777",
        "name": "LMT COIN",
        "symbol": "LMT",
        "deployer": "0xfe2cb6b8c284d632390268d8007873ac5865db0b",
        "block": 134662708,
        "ts": "2026-12-10T11:11:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4247ea2d1ac22f9eb1866ed67d67e71dc926764c",
        "name": "TAKSI",
        "symbol": "T",
        "deployer": "0x9e218709680ff247e5ef5e7cd4cfa5c4277ad7c2",
        "block": 134662629,
        "ts": "2026-12-10T11:11:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2cace5fa12d0875ed0e2d1a20082113de86c7777",
        "name": "Quantum Resistant Ledger QRL",
        "symbol": "QRL",
        "deployer": "0x498b1bee7a146a4d10514f2d8eb1201b447ad384",
        "block": 134662433,
        "ts": "2026-12-10T11:11:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa6b3c446a789ae9263e0c99f47a73204788d23c0",
        "name": "Oversee Pay",
        "symbol": "Opay",
        "deployer": "0x0d13651fc041da7a8c9747f6ae08cd2b4bf45ece",
        "block": 134662274,
        "ts": "2026-12-10T11:11:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0ba9f79f8d633980963d512f610bab464a2c7777",
        "name": "BAKEBEAR",
        "symbol": "BAER",
        "deployer": "0x7485fbfd99993dab4c9964f53791e40d14253c97",
        "block": 134662203,
        "ts": "2026-12-10T11:10:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x203b3671aa0bd2493f778353e41030fde072267b",
        "name": "Outlaw",
        "symbol": "OUTLAW",
        "deployer": "0xc195dc7fa32d9dabc8f9552c66ec9250689276ac",
        "block": 134662064,
        "ts": "2026-12-10T11:10:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa3a75b2db461322bd23d6530dee2768a3810de66",
        "name": "First Class Frenchies",
        "symbol": "4663",
        "deployer": "0x5d353b977b414bd1e6932a2aae38dc8e604b2746",
        "block": 134661916,
        "ts": "2026-12-10T11:10:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf96c4b084b9732438e3a81a2b989c378058ba3a1",
        "name": "Ayaka",
        "symbol": "Ayaka",
        "deployer": "0x09168452b8d0ee75061e83db090d106eb59fc8fb",
        "block": 134661799,
        "ts": "2026-12-10T11:10:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc111f80a6737c5d324c72be3407801e6b2676e4c",
        "name": "Outlaw",
        "symbol": "OUTLAW",
        "deployer": "0xe7a92752ef80338b0a2c11ee7af6a73e869a7c0d",
        "block": 134661738,
        "ts": "2026-12-10T11:10:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf00ef9a7655f328a81dba3b0cc237f9f25137777",
        "name": "Ayaka",
        "symbol": "AYAKA",
        "deployer": "0xa7ba884561771e707f7f29bd5388b77f1e470daf",
        "block": 134661561,
        "ts": "2026-12-10T11:09:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7b11804549c1701df5f258babef0234c577f7777",
        "name": "BAKEINU",
        "symbol": "BAKEINU",
        "deployer": "0x1b4ebe73585b94578dc055c6ac7e89333fdadcf7",
        "block": 134661375,
        "ts": "2026-12-10T11:09:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x135bccc27f489e9abaf8a7f8930b7c586e398a61",
        "name": "Ayaka",
        "symbol": "Ayaka",
        "deployer": "0xc195dc7fa32d9dabc8f9552c66ec9250689276ac",
        "block": 134661324,
        "ts": "2026-12-10T11:09:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4057af3518b67484cbc12e6c12e0a9f7deac45a3",
        "name": "Ayaka",
        "symbol": "Ayaka",
        "deployer": "0xef00cb4fe0db81118463a745297803942be254a3",
        "block": 134661257,
        "ts": "2026-12-10T11:09:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbbb6c29bcc3a1028a2b54310df73f4f7a3bcb373",
        "name": "Anthropic, PBC Class A Common Stock • Robinhood Token",
        "symbol": "ANT",
        "deployer": "0x5fba9f0fcb897d1a9ac3510c1b7943a1663c9fd1",
        "block": 134661115,
        "ts": "2026-12-10T11:09:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc21df1bb620ebe7f5ae0144df50de28ce0d47ae7",
        "name": "GMCards",
        "symbol": "GM",
        "deployer": "0x511e4a2f5ff5df9714d002a8e24b354201413ac8",
        "block": 134660873,
        "ts": "2026-12-10T11:08:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x76249e1618fff7f554eb1a0fcbbb4f17a3ed7777",
        "name": "Abundant Inu",
        "symbol": "AI",
        "deployer": "0xf4e27360dd7455bd25073c8c4f216ec0146f6f4d",
        "block": 134660745,
        "ts": "2026-12-10T11:08:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa822d8d34ce18541591d03dbadd346a17467c1eb",
        "name": "OptionsUP",
        "symbol": "OPTS",
        "deployer": "0xc195dc7fa32d9dabc8f9552c66ec9250689276ac",
        "block": 134660607,
        "ts": "2026-12-10T11:08:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb62cb9c8b5bf2658282d95d2cabfe46337af0270",
        "name": "moots chat",
        "symbol": "moots",
        "deployer": "0x16b0c118049708da872628078850f25aa6300935",
        "block": 134660593,
        "ts": "2026-12-10T11:08:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x78a8e85d8dec833aa634459a2a90f266d9580a64",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xac1671832a84c1af162b3d965352aab50dc84eae",
        "block": 134660572,
        "ts": "2026-12-10T11:08:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x21e6a7cf2ea74fbe133e700cb319c9f06b0d7777",
        "name": "Bake Bear",
        "symbol": "BBEAR",
        "deployer": "0xfe2cb6b8c284d632390268d8007873ac5865db0b",
        "block": 134660248,
        "ts": "2026-12-10T11:07:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5d3a1ff2b6bab83b63cd9ad0787074081a52ef34",
        "name": "USDe",
        "symbol": "USDe",
        "deployer": "0x73a063c96b5d67863deaa7b163207e769a7c2cee",
        "block": 134660026,
        "ts": "2026-12-10T11:07:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3f344c36e35e89a2c785e84854952ee20f9d1d44",
        "name": "Chop PAPA",
        "symbol": "chPAPA",
        "deployer": "0x9dda4b7034666185739bd2a48e54f628e698f5a6",
        "block": 134659973,
        "ts": "2026-12-10T11:07:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x057d1efa28785ce6aeb3a7d743f813683f8756fe",
        "name": "Hood Soulmates",
        "symbol": "HS",
        "deployer": "0x917004d23335fbde5878ac37a522d5a0aa410c39",
        "block": 134659904,
        "ts": "2026-12-10T11:06:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x240fe9014e6c7b7a2bcb5015e878904a96d47aac",
        "name": "begeist",
        "symbol": "BEGST",
        "deployer": "0x56b3ca2e8061711cfbc0da6af1c6d7c89526ca8f",
        "block": 134659642,
        "ts": "2026-12-10T11:06:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x49fcb0d629fafcffb8c93fa06e3cf47d0176d718",
        "name": "Index Basket FA",
        "symbol": "IB-FA",
        "deployer": "0x1d2697b4903cf5c3567eed8fa5f3fc5f42aaec36",
        "block": 134659333,
        "ts": "2026-12-10T11:05:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x531e5ad809364120e983e5087899df648ad0f4c8",
        "name": "Fluid inu",
        "symbol": "FI",
        "deployer": "0xac1671832a84c1af162b3d965352aab50dc84eae",
        "block": 134659315,
        "ts": "2026-12-10T11:05:45.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x77a1d77bc6d125ba0dee775ee0c3f05686ad7777",
        "name": "Point Of System",
        "symbol": "POS",
        "deployer": "0x498b1bee7a146a4d10514f2d8eb1201b447ad384",
        "block": 134658406,
        "ts": "2026-12-10T11:04:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x193078f042d7c8898c3ddf481b9e26fae3e9b02e",
        "name": "Flock Lend Borrowable",
        "symbol": "bFLOCK",
        "deployer": "0x097ba31b7acffd75b909fc7bef2e55424d2dacdc",
        "block": 134658137,
        "ts": "2026-12-10T11:03:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0cdf251ee3c7d2354ad50759304da72f99284174",
        "name": "moots chat",
        "symbol": "moots",
        "deployer": "0xc195dc7fa32d9dabc8f9552c66ec9250689276ac",
        "block": 134658081,
        "ts": "2026-12-10T11:03:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6c191e6130b791e574b32784b5e9667691215340",
        "name": "moots chat",
        "symbol": "moots",
        "deployer": "0x7cb4b2ad186c576a659f74e687f16c55cc880a91",
        "block": 134658018,
        "ts": "2026-12-10T11:03:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x91d5d2c999c35ce061fd4967e6764cdd9cf1b3e1",
        "name": "Ixs Token",
        "symbol": "IXS",
        "deployer": "0x96111cc4867c5e1c22da4b79bb8852b9e2a07eb1",
        "block": 134657888,
        "ts": "2026-12-10T11:03:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfaa955d24675abf69d136842f6dc6cef3199340c",
        "name": "HOODKIN GENESIS II",
        "symbol": "HG",
        "deployer": "0x6d4c07b64e71329a2c2ec0f7bb70f734f280f54c",
        "block": 134657787,
        "ts": "2026-12-10T11:02:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4e7950eed88f94335b526f5e160b9ff29ef19b94",
        "name": "LECH",
        "symbol": "L",
        "deployer": "0x9e218709680ff247e5ef5e7cd4cfa5c4277ad7c2",
        "block": 134657768,
        "ts": "2026-12-10T11:02:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xeaa545b6bf55fa355bba20f23d0d3576283f35aa",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x481ec0fe00afc5778c4c4e23019c4f5611873449",
        "block": 134657387,
        "ts": "2026-12-10T11:02:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb10e0a5e7fb29723bdfaaeb58d765a2714e74679",
        "name": "TwoStrangers",
        "symbol": "TWO",
        "deployer": "0x481ec0fe00afc5778c4c4e23019c4f5611873449",
        "block": 134657300,
        "ts": "2026-12-10T11:02:04.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x548129a58bc230549df7f9e33f27e77f6779ff0f",
        "name": "Sablier Lockup NFT",
        "symbol": "SAB-LOCKUP",
        "deployer": "0xa0df679ad94da06525c42c4774210fdcd44e8210",
        "block": 134657242,
        "ts": "2026-12-10T11:01:58.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
