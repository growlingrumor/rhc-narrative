/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-28T07:13:24.000Z",
    "opened_at": "2026-12-28T06:13:24.000Z",
    "window_hours": 1,
    "head_block": 148186250,
    "start_block": 148156593,
    "blocks_scanned": 29657,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 242,
    "unnamed_contracts": 0,
    "via_factory": 232,
    "no_receipt": 0,
    "candidates": 242,
    "mint_events": 10725,
    "deployers": 152,
    "roots": 340,
    "cleared_multiple": 227,
    "failed_gates": 225,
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
      "si-souper"
    ],
    "top": null,
    "rows": [
      {
        "root": "souper",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 72.3,
        "state": "MERGED",
        "reason": "si + souper co-occur 75%, merged to si-souper"
      },
      {
        "root": "si",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0019,
        "multiple": 15.2,
        "state": "MERGED",
        "reason": "si + souper co-occur 75%, merged to si-souper"
      },
      {
        "root": "uniswap",
        "launches": 18,
        "deployers": 9,
        "baseline_share": 0.0509,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "uniswap: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 16,
        "deployers": 7,
        "baseline_share": 0.0424,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "uni: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 13,
        "deployers": 10,
        "baseline_share": 0.0513,
        "multiple": 1,
        "state": "BELOW",
        "reason": "robinhood: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "game",
        "launches": 8,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 66.1,
        "state": "THIN",
        "reason": "game: 1 deployers < 6 required"
      },
      {
        "root": "bond",
        "launches": 8,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 41.3,
        "state": "THIN",
        "reason": "bond: 1 deployers < 6 required"
      },
      {
        "root": "nvda",
        "launches": 8,
        "deployers": 2,
        "baseline_share": 0.0024,
        "multiple": 13.8,
        "state": "THIN",
        "reason": "nvda: 2 deployers < 6 required"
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
        "root": "nft",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0201,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "nft: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "live",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 62,
        "state": "THIN",
        "reason": "live: 5 deployers < 6 required"
      },
      {
        "root": "until",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 62,
        "state": "THIN",
        "reason": "until: 5 deployers < 6 required"
      },
      {
        "root": "door",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 51.7,
        "state": "THIN",
        "reason": "door: 5 deployers < 6 required"
      },
      {
        "root": "isekai",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 51.7,
        "state": "THIN",
        "reason": "isekai: 5 deployers < 6 required"
      },
      {
        "root": "worlds",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 51.7,
        "state": "THIN",
        "reason": "worlds: 5 deployers < 6 required"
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
        "root": "flock",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0032,
        "multiple": 5.2,
        "state": "BELOW",
        "reason": "flock: 5.2x over baseline < 6.0x required"
      },
      {
        "root": "rh",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0036,
        "multiple": 4.6,
        "state": "BELOW",
        "reason": "rh: 4.6x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 3,
        "state": "BELOW",
        "reason": "aero: 3.0x over baseline < 6.0x required"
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
        "root": "gai",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 31,
        "state": "THIN",
        "reason": "gai: 3 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 31,
        "state": "THIN",
        "reason": "ghood: 3 launches < 5 required"
      },
      {
        "root": "soup",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 31,
        "state": "THIN",
        "reason": "soup: 3 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0025,
        "multiple": 5,
        "state": "BELOW",
        "reason": "brownfi: 5.0x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0027,
        "multiple": 4.6,
        "state": "BELOW",
        "reason": "bf: 4.6x over baseline < 6.0x required"
      },
      {
        "root": "inc",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0057,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "inc: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "long",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0059,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "long: 2.1x over baseline < 6.0x required"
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
        "root": "cat",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.013,
        "multiple": 1,
        "state": "BELOW",
        "reason": "cat: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "apu",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "apu: 2 launches < 5 required"
      },
      {
        "root": "bnkr",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "bnkr: 2 launches < 5 required"
      },
      {
        "root": "build",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "build: 2 launches < 5 required"
      },
      {
        "root": "buybacks",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "buybacks: 2 launches < 5 required"
      },
      {
        "root": "cate",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "cate: 2 launches < 5 required"
      },
      {
        "root": "catecoin",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "catecoin: 2 launches < 5 required"
      },
      {
        "root": "collateral",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "collateral: 2 launches < 5 required"
      },
      {
        "root": "drop",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "drop: 2 launches < 5 required"
      },
      {
        "root": "engine",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "engine: 2 launches < 5 required"
      },
      {
        "root": "fly",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "fly: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x00000000001594c61dd8a6804da9ab58ed2483ce",
        "name": "NFTs2Me Owners",
        "symbol": "N2MOwners",
        "deployer": "0xa9a44b927a99cde7530ac8a23c4b18da26c1ec08",
        "block": 148186165,
        "ts": "2026-12-28T07:13:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0442a45f8263f1f146486e56d0dd71888aa3a668",
        "name": "Wrapped Astera Labs, Inc. • Robinhood Token",
        "symbol": "wALAB",
        "deployer": "0x4a438c7c4052209b71cc403f28b9976300bffbbe",
        "block": 148186154,
        "ts": "2026-12-28T07:13:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x894e1ec2d74ffe5aef8dc8a9e84686accb964f2a",
        "name": "Palantir Technologies • Robinhood Token",
        "symbol": "PLTR",
        "deployer": "0x676d0de611b0ac8b95c4f4875eccbd0c0b54c230",
        "block": 148186054,
        "ts": "2026-12-28T07:13:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x32003cc8357938bcf615c1222a349c58f2b30698",
        "name": "Wrapped 0G",
        "symbol": "W0G",
        "deployer": "0x1bd2b8e646ab7f44a47ef0325c871aa96a85a049",
        "block": 148186017,
        "ts": "2026-12-28T07:13:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8253cbe81942dadc6ae2a8aeddb40001a6c21e18",
        "name": "New Moon",
        "symbol": "NEWMOON",
        "deployer": "0x901dcf82db70a09d1012873c03306b00725fea23",
        "block": 148186009,
        "ts": "2026-12-28T07:13:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7f980b1829a7558ce58fec2c6792fd5a862b7777",
        "name": "Mark Cuban",
        "symbol": "CUBAN",
        "deployer": "0xb2aad75e999cc156b417d6370db2a72cf377af6c",
        "block": 148185996,
        "ts": "2026-12-28T07:12:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd6adce5eac5f40d29e2101436c38cf1cee8f4856",
        "name": "Bridged HYPE",
        "symbol": "HYPE",
        "deployer": "0xf5f3ef3787a1c068c8cafef35f07fa784977bea1",
        "block": 148185021,
        "ts": "2026-12-28T07:11:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4a0e65a3eccec6dbe60ae065f2e7bb85fae35eea",
        "name": "Space Exploration Technologies Corp. Class A Common Stock • Robinhood Token",
        "symbol": "SPCX",
        "deployer": "0x8f1b450a2959fc34ac17053fb65127a127757f03",
        "block": 148184817,
        "ts": "2026-12-28T07:11:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xac9ef66dc75e5340304d5cc48e185ff5262ae3ac",
        "name": "Fuego",
        "symbol": "FUEGO",
        "deployer": "0x27118a27de81068018a39e17e0869d38cb8a9903",
        "block": 148184371,
        "ts": "2026-12-28T07:10:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4f6e59a27f27762bfcedf7702ba71159b483d85c",
        "name": "BrownFi V3",
        "symbol": "BF-V3",
        "deployer": "0x36af22df5fd3cc170a80fbd7d4f33ecfb74b211d",
        "block": 148184330,
        "ts": "2026-12-28T07:10:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa79f5775b0b49e51202c48ddf03f380faa96f641",
        "name": "Giga Positions",
        "symbol": "GIGA-POS",
        "deployer": "0x3513368f7b518227d5f79a22fd33d1065b6660f8",
        "block": 148184164,
        "ts": "2026-12-28T07:09:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb7d7ad16eb898cbd7b60141b32a3d305bac4444c",
        "name": "Souper Intelligence",
        "symbol": "SOUPER",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 148184023,
        "ts": "2026-12-28T07:09:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe92bd1c05e4e308792003c8205127a6fa662b4d4",
        "name": "Wrapped Staked O",
        "symbol": "wstO",
        "deployer": "0xaf8e0f007a940a4af752d4844528f3751c8f2844",
        "block": 148183844,
        "ts": "2026-12-28T07:09:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4de84a2763213d585da9cd4b443e2e212e2de50a",
        "name": "Pope Leo XIV Dog",
        "symbol": "Max",
        "deployer": "0xa0b1f689a09be9852d13c8ddf297c505622388ff",
        "block": 148183733,
        "ts": "2026-12-28T07:09:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfa2f4edba51b453aa5c1381c8f85397f28ee63b1",
        "name": "Quordon",
        "symbol": "QRDN",
        "deployer": "0xe845bfa519f7d1e39b1922d4ea50e91c28984a31",
        "block": 148182982,
        "ts": "2026-12-28T07:07:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x791c786663f865f7e4518a64090680cf977a3821",
        "name": "Fly Trader",
        "symbol": "FLY",
        "deployer": "0xe469ee44d92bb173b7edc576ebb09da55dbfe32e",
        "block": 148182903,
        "ts": "2026-12-28T07:07:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x416d0c4b431cfa33b4a4974e3dfc9f5089137148",
        "name": "ARROWFARM",
        "symbol": "ARROWFARM",
        "deployer": "0x6b806342146dccef8044d76a873a1b00d6166cdd",
        "block": 148182872,
        "ts": "2026-12-28T07:07:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdfd4273dbdeab3f64e86300aa2925b033e247777",
        "name": "Holdings",
        "symbol": "HOLDINGS",
        "deployer": "0x08cdbdf213de0383bd9a4b06389b7d56610a78de",
        "block": 148182695,
        "ts": "2026-12-28T07:07:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x346862b9805c656a5c23d7895b95bfec33cdbfb0",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xafb0e12e795b11af00a9a2bd313f979df85ae2e5",
        "block": 148181654,
        "ts": "2026-12-28T07:04:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1bd333e94bdbb0586674175ac1a082d45bbb7777",
        "name": "Holdings",
        "symbol": "HOLDINGS",
        "deployer": "0xd5439b776bcb5746001d44eac9cba8b988f2ad6b",
        "block": 148181602,
        "ts": "2026-12-28T07:04:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xacdd3b99691543ce425e6953d7cee4c159cdf82f",
        "name": "PIGLETS",
        "symbol": "rh4663",
        "deployer": "0x354db2f5eed49d3f520b93f808564a921e5647bc",
        "block": 148181550,
        "ts": "2026-12-28T07:04:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa9927cfffeeb65eb0bffb4643f73f095f4005a03",
        "name": "Ambystoma mexicanum",
        "symbol": "AXOLOTLA",
        "deployer": "0x7428526de31eab4a49082fdb49a6659b9c20336d",
        "block": 148181521,
        "ts": "2026-12-28T07:04:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x94bc0e856cc4821aca9e9a9af834209ddcbc1ed4",
        "name": "MOONCAT",
        "symbol": "MOONCAT",
        "deployer": "0xafb0e12e795b11af00a9a2bd313f979df85ae2e5",
        "block": 148181337,
        "ts": "2026-12-28T07:04:22.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xee8d4d585c2dc2105f5879e7b51340b809307a10",
        "name": "Hammock",
        "symbol": "HAMMOCK",
        "deployer": "0x1f5a34eaf32d1784bb19b22b4706de5a3c0f9cba",
        "block": 148181325,
        "ts": "2026-12-28T07:04:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb47a306bd89e8b6fa2b14f553e534adcd7cc337f",
        "name": "CollectorCrypt",
        "symbol": "COLLECTOR",
        "deployer": "0x3f4e1a3f21a90af960acc652e9bf8dd7a21f3964",
        "block": 148181277,
        "ts": "2026-12-28T07:04:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5c9c0e01d50151d9ad5e66e62edbf4d699277777",
        "name": "Quoted",
        "symbol": "QUOTED",
        "deployer": "0xa8315de60b9b42c00abe95041e8534e36d79eac4",
        "block": 148181093,
        "ts": "2026-12-28T07:03:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5f2535241ccd72e97ee1291058529a50182cb96d",
        "name": "appu",
        "symbol": "APPU",
        "deployer": "0x3df55f63a3c9fb5bb8213de1d21e3c356168e142",
        "block": 148180775,
        "ts": "2026-12-28T07:03:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc16ee0e67be5cd3fd8615079d5da074ea579df60",
        "name": "Souper Inu",
        "symbol": "SI",
        "deployer": "0xfcb29dd29b2ec486e9bd744845833c952811118a",
        "block": 148180384,
        "ts": "2026-12-28T07:02:30.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x0a4be7073bc336e451082502d768e8d644ca780c",
        "name": "Goldstein Global AI Leaders",
        "symbol": "gAIX",
        "deployer": "0x56ac4f73acf7376c753d6c18ced8c860e38c0274",
        "block": 148180376,
        "ts": "2026-12-28T07:02:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb96e8ddc38a3037668939e0a3a3cf7f08a171814",
        "name": "gAI 3x collateral v2",
        "symbol": "gAI3xC2",
        "deployer": "0xf7e8a0d5efee42a4bbb13861c23bd04dc15afa18",
        "block": 148179936,
        "ts": "2026-12-28T07:01:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdcc0e65efa2f37b0cb1f470d58270cdec8cdd976",
        "name": "gAI 3x engine v2",
        "symbol": "gAI3xE2",
        "deployer": "0xf7e8a0d5efee42a4bbb13861c23bd04dc15afa18",
        "block": 148179936,
        "ts": "2026-12-28T07:01:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8c1d676da94b2e46a9320fdbd67b41f9f941b2d5",
        "name": "gAI 3x Long",
        "symbol": "gAI3x",
        "deployer": "0xf7e8a0d5efee42a4bbb13861c23bd04dc15afa18",
        "block": 148179936,
        "ts": "2026-12-28T07:01:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9f259c294ca75184753f2bae33d5be26eb6e40c3",
        "name": "Shift Arcus Vault",
        "symbol": "arcusUSD",
        "deployer": "0x2f27b874a61e9d1b6df15c6b6d66aab0101c863f",
        "block": 148179696,
        "ts": "2026-12-28T07:01:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd35c72c83b523d65368ec24fc3dfd3cfc35fe526",
        "name": "Anthropic Inu",
        "symbol": "AI",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 148179646,
        "ts": "2026-12-28T07:01:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa1a0af785c75a26a6116cf4853e53335fdfe2d17",
        "name": "Made In Mines",
        "symbol": "MIM",
        "deployer": "0xfa322cfea4ede2a06e527f54f8273d36831a40de",
        "block": 148179528,
        "ts": "2026-12-28T07:00:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x23f457abb8df7258b3b61ff4e0d35f69699c7777",
        "name": "Elon Accounts",
        "symbol": "EA",
        "deployer": "0x0f99a51fc9f7f2687e11b71be5e1a59a84d338f4",
        "block": 148179520,
        "ts": "2026-12-28T07:00:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7e0d02f6669f71899dec6735f115ab650014db26",
        "name": "Pudu",
        "symbol": "PUDU",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 148179435,
        "ts": "2026-12-28T07:00:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x02bec3ebb93ed971309f3382079840191f68743a",
        "name": "Quantum",
        "symbol": "QUANTUM",
        "deployer": "0x00b66f82d0129d10cace0ddd7e397b1304dc22da",
        "block": 148179203,
        "ts": "2026-12-28T07:00:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc20ec78cea83c3d101adacefba1b42cbf4261e18",
        "name": "Soup  Inu",
        "symbol": "SOUPINU",
        "deployer": "0x8221728d0d6d666c4f6d52805ff701268bce295a",
        "block": 148179192,
        "ts": "2026-12-28T07:00:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xda87c279c296c67ef68f67f9e2b23b214a64233b",
        "name": "Claysons Gift Boxes",
        "symbol": "CBOX",
        "deployer": "0xc3d6a3f1e0a8b875287de4da44fe3af37a95dc58",
        "block": 148179004,
        "ts": "2026-12-28T06:59:57.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
