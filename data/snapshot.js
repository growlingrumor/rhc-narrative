/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-11-29T21:41:21.000Z",
    "opened_at": "2026-11-29T20:41:21.000Z",
    "window_hours": 1,
    "head_block": 126042736,
    "start_block": 126010738,
    "blocks_scanned": 31998,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 255,
    "unnamed_contracts": 4,
    "via_factory": 245,
    "no_receipt": 0,
    "candidates": 259,
    "mint_events": 12350,
    "deployers": 148,
    "roots": 392,
    "cleared_multiple": 259,
    "failed_gates": 259,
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
        "launches": 17,
        "deployers": 15,
        "baseline_share": 0.0509,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "uniswap: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 13,
        "deployers": 12,
        "baseline_share": 0.0424,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "uni: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 9,
        "deployers": 8,
        "baseline_share": 0.0203,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "usdg: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "nvda",
        "launches": 7,
        "deployers": 1,
        "baseline_share": 0.0024,
        "multiple": 11.4,
        "state": "THIN",
        "reason": "nvda: 1 deployers < 6 required"
      },
      {
        "root": "robinhood",
        "launches": 7,
        "deployers": 4,
        "baseline_share": 0.0513,
        "multiple": 0.5,
        "state": "BELOW",
        "reason": "robinhood: 0.5x over baseline < 6.0x required"
      },
      {
        "root": "chop",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0041,
        "multiple": 5.7,
        "state": "BELOW",
        "reason": "chop: 5.7x over baseline < 6.0x required"
      },
      {
        "root": "bulgarian",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 49,
        "state": "THIN",
        "reason": "bulgarian: 1 deployers < 6 required"
      },
      {
        "root": "yogurt",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 49,
        "state": "THIN",
        "reason": "yogurt: 1 deployers < 6 required"
      },
      {
        "root": "cat",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.013,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "cat: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "back",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 39.2,
        "state": "THIN",
        "reason": "back: 4 launches < 5 required"
      },
      {
        "root": "vlad",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0011,
        "multiple": 14.3,
        "state": "THIN",
        "reason": "vlad: 4 launches < 5 required"
      },
      {
        "root": "wojak",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0021,
        "multiple": 7.5,
        "state": "THIN",
        "reason": "wojak: 4 launches < 5 required"
      },
      {
        "root": "prd",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 3.3,
        "state": "BELOW",
        "reason": "prd: 3.3x over baseline < 6.0x required"
      },
      {
        "root": "ctr",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 3.2,
        "state": "BELOW",
        "reason": "ctr: 3.2x over baseline < 6.0x required"
      },
      {
        "root": "deposit",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0049,
        "multiple": 3.2,
        "state": "BELOW",
        "reason": "deposit: 3.2x over baseline < 6.0x required"
      },
      {
        "root": "layerbank",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0053,
        "multiple": 3,
        "state": "BELOW",
        "reason": "layerbank: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "counterparty",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "counterparty: 2.9x over baseline < 6.0x required"
      },
      {
        "root": "predictor",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "predictor: 2.9x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0069,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "staked: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "positions: 0.9x over baseline < 6.0x required"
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
        "root": "edge",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "edge: 3 launches < 5 required"
      },
      {
        "root": "pm",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.4,
        "state": "THIN",
        "reason": "pm: 3 launches < 5 required"
      },
      {
        "root": "bf",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0027,
        "multiple": 4.4,
        "state": "BELOW",
        "reason": "bf: 4.4x over baseline < 6.0x required"
      },
      {
        "root": "safety",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0031,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "safety: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "box",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0034,
        "multiple": 3.5,
        "state": "BELOW",
        "reason": "box: 3.5x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "weth: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "hood",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0108,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "hood: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "ade",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "ade: 2 launches < 5 required"
      },
      {
        "root": "aetheryn",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "aetheryn: 2 launches < 5 required"
      },
      {
        "root": "aqr",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "aqr: 2 launches < 5 required"
      },
      {
        "root": "aqrivo",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "aqrivo: 2 launches < 5 required"
      },
      {
        "root": "bkc",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "bkc: 2 launches < 5 required"
      },
      {
        "root": "buckcoin",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "buckcoin: 2 launches < 5 required"
      },
      {
        "root": "castell",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "castell: 2 launches < 5 required"
      },
      {
        "root": "castellan",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "castellan: 2 launches < 5 required"
      },
      {
        "root": "ccda",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "ccda: 2 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "ghood: 2 launches < 5 required"
      },
      {
        "root": "goldstein",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "goldstein: 2 launches < 5 required"
      },
      {
        "root": "grinding",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "grinding: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x65b445518b1ad0d9c597731494f5bd2991b7ec08",
        "name": "ClawBank",
        "symbol": "ClawBank",
        "deployer": "0x2171a1b6c8753920330a3b58d9305b277057dd3f",
        "block": 126042694,
        "ts": "2026-11-29T21:41:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4295688e1ff65ed089ed8ad95f139f19545b856e",
        "name": "Chop GHOOD",
        "symbol": "chGHOOD",
        "deployer": "0xe04f85f9c9f4f14d624e1985f6c883bee80ca8eb",
        "block": 126042664,
        "ts": "2026-11-29T21:41:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2f274496114df5ce997d7f3315eaa92065d12e62",
        "name": "PayHoodApp",
        "symbol": "HPAY",
        "deployer": "0x26995876265fa6ae527557982540b6589c135d40",
        "block": 126042466,
        "ts": "2026-11-29T21:40:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x74ceb8ff2929719c46510b43108f5ac9d908dd3d",
        "name": "Ruvor",
        "symbol": "RUVOR",
        "deployer": "0x23b87e230f8d865367e4dbb139083ff52bc37087",
        "block": 126042280,
        "ts": "2026-11-29T21:40:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xabacfd389bbde0ed5111ef6cc8dc923b7a0c4cce",
        "name": "test 4",
        "symbol": "TEST4",
        "deployer": "0xfe662ce879dc1d6b4f2cf20067ccde6c56a7c9e1",
        "block": 126042193,
        "ts": "2026-11-29T21:40:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb24f9c6ab04bcd6b68e60b74d5ef53cf47303258",
        "name": "Air Test 2",
        "symbol": "AIRTEST2",
        "deployer": "0x97bbd20877b82096369c2499638ab73c69d7b9bd",
        "block": 126041990,
        "ts": "2026-11-29T21:40:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xca75ec4fc6f1acaa28a7602cfac993ed99d00008",
        "name": "HASHKITTEN Items",
        "symbol": "HKITEM",
        "deployer": "0x6474b8191e2b63ba87a3ea8472a833357dfc7e0b",
        "block": 126041258,
        "ts": "2026-11-29T21:38:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf42b4e1a3fd374b1f849bf898edc64ab17df06ea",
        "name": "one coin",
        "symbol": "ONECOIN",
        "deployer": "0x90d451015ee4f4e5759618a5c97d1ecabcff7b0f",
        "block": 126041182,
        "ts": "2026-11-29T21:38:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x30fe1114cb52461a55e3e8c3a6a86bcd99186b8b",
        "name": "BITZ BOOSTER",
        "symbol": "BB",
        "deployer": "0xfb936745f9232331da4f31ff3c1175f9823574ac",
        "block": 126041026,
        "ts": "2026-11-29T21:38:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6f0286be5e22705674f470496dd88cd79a1dfb17",
        "name": "KISMO: ECLIPSE",
        "symbol": "ECLIPSE",
        "deployer": "0xa67d7eb4dc68fa6ce8e34ef8cadaf075b9893fbb",
        "block": 126041015,
        "ts": "2026-11-29T21:38:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x803b4ff6234224b14b89d97b859863d0c528b5a7",
        "name": "DIVIDEND_TRACKER",
        "symbol": "DIVIDEND_TRACKER",
        "deployer": "0x78440bf2c4c5be322be70c91277f30b31ad17c6d",
        "block": 126040871,
        "ts": "2026-11-29T21:37:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4c9f01894e53dbe6a6abf87c67ef3882b91745ae",
        "name": "Onchain Chimps",
        "symbol": "OCHIMPS",
        "deployer": "0x7a7531f4df24d783ebd10bde1718329a8a280664",
        "block": 126040597,
        "ts": "2026-11-29T21:37:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf02aeb68f3b9db391cab78437e197021db2b7777",
        "name": "Fortnite 2",
        "symbol": "FORTNITE2",
        "deployer": "0xa7ba884561771e707f7f29bd5388b77f1e470daf",
        "block": 126039947,
        "ts": "2026-11-29T21:36:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdf7c7b193d2e781f34e5ab3e9fc6774713b70087",
        "name": "55f4972812fcc92a5715385e7564daea",
        "symbol": "55f4972812",
        "deployer": "0x2bcb6d7b5b12f94b91441aa2cdce68e3d96877af",
        "block": 126039359,
        "ts": "2026-11-29T21:35:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb12d146fdb11e8e8b32ad03e2fe184ad71b2d6ea",
        "name": "Greatest Memecoin Ever",
        "symbol": "GME",
        "deployer": "0x24682b803244ea977f63a00bfc88d9c2628eaec3",
        "block": 126038709,
        "ts": "2026-11-29T21:34:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x423ea5974278ca1763a8bb0fd6fde1bced928b76",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x39eaeddde50ebef730efbc1fe933b124c2af2446",
        "block": 126038286,
        "ts": "2026-11-29T21:33:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x35cb628f3b8ea15791a4a03c6ad6a62401cf630c",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x58c4b01e4136444774d0b74f99e32eb97988457e",
        "block": 126038257,
        "ts": "2026-11-29T21:33:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfc0cbaec7b7b420ccc6fcb18af02f68e85ad411e",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xbc46ccf47682dcaedb75f016ada1e65ab1b74765",
        "block": 126038256,
        "ts": "2026-11-29T21:33:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x23a8b013a839dde02f969fed926d62440ccffd93",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x8c1a6f91f92ae78ce03952f8de7eedc78046ce16",
        "block": 126038227,
        "ts": "2026-11-29T21:33:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9bb67ab2f345cbbf5a639f0f640e329064e64b74",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xc5dcf0c20af18cc880573887b34af81dd7d9fb8f",
        "block": 126038160,
        "ts": "2026-11-29T21:33:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6d5ca0e23ba040c22a659b4972ff89fd215db6e7",
        "name": "Fobert",
        "symbol": "FOBERT",
        "deployer": "0xd7099c27f657e328d308b148dcae5f9d2724cb23",
        "block": 126038014,
        "ts": "2026-11-29T21:32:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf4d035b51b9511a64e0c927fa484dded73e3459e",
        "name": "Ample Robinhood USDG",
        "symbol": "aRHUSDG",
        "deployer": "0x53a4d82284fa3bdb8fee4fc771b37760bf024742",
        "block": 126038004,
        "ts": "2026-11-29T21:32:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xde770c84fe66e063336b31737cfe9790f18c4087",
        "name": "Spark Savings USDG",
        "symbol": "spUSDG",
        "deployer": "0x53a4d82284fa3bdb8fee4fc771b37760bf024742",
        "block": 126038004,
        "ts": "2026-11-29T21:32:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x35c1ff4b48e2736b04246d3f18f6441d7519ea19",
        "name": "Based Badger",
        "symbol": "BASBAD",
        "deployer": "0x39eaeddde50ebef730efbc1fe933b124c2af2446",
        "block": 126037932,
        "ts": "2026-11-29T21:32:48.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc95a29dbb322cd22df5319e9b4906701bd432650",
        "name": "Quantum AI",
        "symbol": "QUANAI",
        "deployer": "0xc5dcf0c20af18cc880573887b34af81dd7d9fb8f",
        "block": 126037902,
        "ts": "2026-11-29T21:32:44.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4da56131b3d4b806bdc4bf58a8712dbcea977687",
        "name": "Silly Frog",
        "symbol": "SFROG",
        "deployer": "0xbc46ccf47682dcaedb75f016ada1e65ab1b74765",
        "block": 126037898,
        "ts": "2026-11-29T21:32:44.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x1de8a0c43d6fb46b5aa1975cf2ced00cf4dfb5ad",
        "name": "Lord Golden Corgi",
        "symbol": "GOCORG",
        "deployer": "0x8c1a6f91f92ae78ce03952f8de7eedc78046ce16",
        "block": 126037876,
        "ts": "2026-11-29T21:32:42.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x7bb1b37d51afffa4280902a744107819d00bda01",
        "name": "Faf",
        "symbol": "FAF",
        "deployer": "0x58c4b01e4136444774d0b74f99e32eb97988457e",
        "block": 126037855,
        "ts": "2026-11-29T21:32:40.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x6097c97446606f4d916286f73d381d032cde7757",
        "name": "gHOOD Short",
        "symbol": "gsHOOD",
        "deployer": "0x4f5afc62098c36e6d8d018f26f8f6785bba4dbd3",
        "block": 126037830,
        "ts": "2026-11-29T21:32:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcc3fd9bfb8236c860749864dd34eef4c71c2d75e",
        "name": "rocket season",
        "symbol": "ROCKET",
        "deployer": "0xbe6ef9631ba991df34c3d3186a8cd043d2348e08",
        "block": 126037574,
        "ts": "2026-11-29T21:32:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5be5b092ad0d1f0c81f394f0e00086196115779c",
        "name": "Goldstein Robinhood Chain Index",
        "symbol": "gHOOD",
        "deployer": "0x4f5afc62098c36e6d8d018f26f8f6785bba4dbd3",
        "block": 126037496,
        "ts": "2026-11-29T21:32:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2904e8f4770807ef64b4d7e201bb3b248d59fefe",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x879817ad75f0db16ea5a2234cc8fbff10e7f8ec6",
        "block": 126037468,
        "ts": "2026-11-29T21:32:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x585a5c2c52122d725698492a1cd075854da5d882",
        "name": "test 3",
        "symbol": "TEST3",
        "deployer": "0xfe662ce879dc1d6b4f2cf20067ccde6c56a7c9e1",
        "block": 126037413,
        "ts": "2026-11-29T21:31:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x879a43806957209209450174e4251b0441dd315e",
        "name": "back in the trenches boys",
        "symbol": "TRENCHES",
        "deployer": "0xbe6ef9631ba991df34c3d3186a8cd043d2348e08",
        "block": 126037242,
        "ts": "2026-11-29T21:31:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5224d27b8bea7cc77dc537d25d409a372dee9ff6",
        "name": "Cope Otter",
        "symbol": "COPOTT",
        "deployer": "0x879817ad75f0db16ea5a2234cc8fbff10e7f8ec6",
        "block": 126037067,
        "ts": "2026-11-29T21:31:15.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x1ca20e2e89fefa3c5fe630162fde1a2429b1a37d",
        "name": "Little Agents",
        "symbol": "LA",
        "deployer": "0x01ab437154c1af656a20fc0c815f11641357bef4",
        "block": 126036359,
        "ts": "2026-11-29T21:30:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8c61c29e8ed6c771383c5b48046cee2e5c0e9e00",
        "name": "Bulgarian Yogurt",
        "symbol": "YOGURT",
        "deployer": "0xbe6ef9631ba991df34c3d3186a8cd043d2348e08",
        "block": 126036243,
        "ts": "2026-11-29T21:29:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8fc885b5376245125e6cb7db7d728b5c14ef598b",
        "name": "Doge Vlad",
        "symbol": "DOGEVLAD",
        "deployer": "0xbe6ef9631ba991df34c3d3186a8cd043d2348e08",
        "block": 126035945,
        "ts": "2026-11-29T21:29:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9ad2744acc7f4313fbc04ff7b3acd50faf85ffc6",
        "name": "Pepe Vlad",
        "symbol": "PEPEVLAD",
        "deployer": "0xbe6ef9631ba991df34c3d3186a8cd043d2348e08",
        "block": 126035633,
        "ts": "2026-11-29T21:28:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4d3f37a965b21ab4122e92dd41d2693e742c883b",
        "name": "Ripe DAO Governance Token",
        "symbol": "RIPE",
        "deployer": "0xf4c2d216e524ba89c02fdbe96dd2db0a9568bbec",
        "block": 126035527,
        "ts": "2026-11-29T21:28:29.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
