/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-11-29T14:09:12.000Z",
    "opened_at": "2026-11-29T13:09:12.000Z",
    "window_hours": 1,
    "head_block": 125798400,
    "start_block": 125765190,
    "blocks_scanned": 33210,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 267,
    "unnamed_contracts": 0,
    "via_factory": 223,
    "no_receipt": 0,
    "candidates": 267,
    "mint_events": 19290,
    "deployers": 195,
    "roots": 373,
    "cleared_multiple": 262,
    "failed_gates": 257,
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
      "goat-open",
      "joe",
      "si-singularityinu"
    ],
    "top": {
      "root": "joe",
      "launches": 9,
      "deployers": 9,
      "baseline_share": 0.0004,
      "multiple": 84.3,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "joe",
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0004,
        "multiple": 84.3,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "singularityinu",
        "launches": 15,
        "deployers": 14,
        "baseline_share": 0.0004,
        "multiple": 140.4,
        "state": "MERGED",
        "reason": "si + singularityinu co-occur 100%, merged to si-singularityinu"
      },
      {
        "root": "si",
        "launches": 15,
        "deployers": 14,
        "baseline_share": 0.0019,
        "multiple": 29.6,
        "state": "MERGED",
        "reason": "si + singularityinu co-occur 100%, merged to si-singularityinu"
      },
      {
        "root": "goat",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0005,
        "multiple": 44.9,
        "state": "MERGED",
        "reason": "goat + open co-occur 100%, merged to goat-open"
      },
      {
        "root": "open",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0005,
        "multiple": 44.9,
        "state": "MERGED",
        "reason": "goat + open co-occur 100%, merged to goat-open"
      },
      {
        "root": "usdg",
        "launches": 15,
        "deployers": 9,
        "baseline_share": 0.0203,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "usdg: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 14,
        "deployers": 11,
        "baseline_share": 0.0509,
        "multiple": 1,
        "state": "BELOW",
        "reason": "uniswap: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 10,
        "deployers": 8,
        "baseline_share": 0.0424,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "uni: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 10,
        "deployers": 6,
        "baseline_share": 0.0513,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "robinhood: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "opengoat",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 46.8,
        "state": "THIN",
        "reason": "opengoat: 5 deployers < 6 required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "nft: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "brownfi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 6,
        "state": "THIN",
        "reason": "brownfi: 4 launches < 5 required"
      },
      {
        "root": "bf",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0027,
        "multiple": 5.5,
        "state": "BELOW",
        "reason": "bf: 5.5x over baseline < 6.0x required"
      },
      {
        "root": "layerbank",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0053,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "layerbank: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "position",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0054,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "position: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0072,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "cow: 2.1x over baseline < 6.0x required"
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
        "root": "ascii",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 28.1,
        "state": "THIN",
        "reason": "ascii: 3 launches < 5 required"
      },
      {
        "root": "shadowfax",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 28.1,
        "state": "THIN",
        "reason": "shadowfax: 3 launches < 5 required"
      },
      {
        "root": "tether",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 28.1,
        "state": "THIN",
        "reason": "tether: 3 launches < 5 required"
      },
      {
        "root": "index",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0026,
        "multiple": 4.3,
        "state": "BELOW",
        "reason": "index: 4.3x over baseline < 6.0x required"
      },
      {
        "root": "chop",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0041,
        "multiple": 2.7,
        "state": "BELOW",
        "reason": "chop: 2.7x over baseline < 6.0x required"
      },
      {
        "root": "credit",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0046,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "credit: 2.4x over baseline < 6.0x required"
      },
      {
        "root": "amm",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0062,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "amm: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0069,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "staked: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "weth: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "ai",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0081,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "ai: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0083,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "volatile: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "alvey",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "alvey: 2 launches < 5 required"
      },
      {
        "root": "dcty",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "dcty: 2 launches < 5 required"
      },
      {
        "root": "elysium",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "elysium: 2 launches < 5 required"
      },
      {
        "root": "fullrange",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "fullrange: 2 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "ghood: 2 launches < 5 required"
      },
      {
        "root": "motley",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "motley: 2 launches < 5 required"
      },
      {
        "root": "mtly",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "mtly: 2 launches < 5 required"
      },
      {
        "root": "nefrane",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "nefrane: 2 launches < 5 required"
      },
      {
        "root": "obz",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "obz: 2 launches < 5 required"
      },
      {
        "root": "obzidian",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "obzidian: 2 launches < 5 required"
      },
      {
        "root": "ponsi",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "ponsi: 2 launches < 5 required"
      },
      {
        "root": "veilgecko",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "veilgecko: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x99c50fcdc123ee0180a18220cd88545998891e18",
        "name": "BrainBot",
        "symbol": "BRAINBOT",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 125798104,
        "ts": "2026-11-29T14:08:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x63c12667638f2ae6fc6ae09b43d98ec84a8586ea",
        "name": "Wrapped Staked NET",
        "symbol": "wsNET",
        "deployer": "0x64c9125177a5860d55a91d2c8fdc8c658fa2e2a0",
        "block": 125797908,
        "ts": "2026-11-29T14:08:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb97ebf0222d255e9441ecc0a2a83d4cfb5ccd750",
        "name": "PonsCat",
        "symbol": "PONSCAT",
        "deployer": "0x4337003fcd2f56de3977ccb806383e9161628d0e",
        "block": 125797878,
        "ts": "2026-11-29T14:08:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe33322da1380e61e5ae5dfb21e7f62924c73004c",
        "name": "Orbio Credit",
        "symbol": "CREDIT",
        "deployer": "0xfe4e11aca92f73b421daab1e473308c104d4c45a",
        "block": 125797531,
        "ts": "2026-11-29T14:07:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6a1b5523a31598908a32832e3c75ac8f4e4b5544",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x02978a299d74520efc4da399df8140ffe32ef355",
        "block": 125797421,
        "ts": "2026-11-29T14:07:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8825edff851f6fc8f0d91d3942c946910d38771b",
        "name": "BrownFi V3",
        "symbol": "BF-V3",
        "deployer": "0x659933048ed5f8da1556c4a6aea936312c328b62",
        "block": 125797389,
        "ts": "2026-11-29T14:07:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6f467bf2927f50527a10aa3eca96dfc7be4ff739",
        "name": "Elon Index 6900",
        "symbol": "ELON6900",
        "deployer": "0x4337003fcd2f56de3977ccb806383e9161628d0e",
        "block": 125797317,
        "ts": "2026-11-29T14:07:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3e761e78f304032250f6738d2a24eae0944bf274",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x02978a299d74520efc4da399df8140ffe32ef355",
        "block": 125797240,
        "ts": "2026-11-29T14:07:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x74680c9556ee6da911403906e7acc6ece6dbc1db",
        "name": "Resolver Access Token",
        "symbol": "RES",
        "deployer": "0x89c8eec57bd474816d407fe38354b8410b567da3",
        "block": 125796937,
        "ts": "2026-11-29T14:06:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb0efe66b790a0c5acea4647e95cc0e7768080f88",
        "name": "Yonkle",
        "symbol": "YONKLE",
        "deployer": "0x25c820c472f0bf7c57dad48ce164c726ffba0014",
        "block": 125796919,
        "ts": "2026-11-29T14:06:32.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x3c5edd44a4a475eae1a782e46f54097cf3b2a0b2",
        "name": "KLADE",
        "symbol": "KLADE",
        "deployer": "0x5b5a334baf2ebf79f2cb9346147e9a61858896be",
        "block": 125796638,
        "ts": "2026-11-29T14:06:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb47a306bd89e8b6fa2b14f553e534adcd7cc337f",
        "name": "CollectorCrypt",
        "symbol": "COLLECTOR",
        "deployer": "0x7621407c82792a888d97c54d49e33195274160f2",
        "block": 125796403,
        "ts": "2026-11-29T14:05:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe1ebf580dbcd2b7230eb5b7e6c0c2cd6f8b4aa61",
        "name": "Project Mandy",
        "symbol": "MANDY",
        "deployer": "0x4337003fcd2f56de3977ccb806383e9161628d0e",
        "block": 125796270,
        "ts": "2026-11-29T14:05:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xba15ceb4359c7b324f9b4a3c47fd90317777efb4",
        "name": "MAG-7",
        "symbol": "MAG7",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 125796262,
        "ts": "2026-11-29T14:05:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x94ac47ae0165e2e91723cf47c00d8fcfeb12ed3d",
        "name": "Predictor-e17a6a46",
        "symbol": "PRD-e17a6a46",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 125796123,
        "ts": "2026-11-29T14:05:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x29b36015fdafb18b873539ef1c972b593905e4bb",
        "name": "Counterparty-e17a6a46",
        "symbol": "CTR-e17a6a46",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 125796123,
        "ts": "2026-11-29T14:05:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa905851c6e2f8d8b21b1783896b830cfa7a95ac4",
        "name": "Chudjak",
        "symbol": "CHUD",
        "deployer": "0x4337003fcd2f56de3977ccb806383e9161628d0e",
        "block": 125795331,
        "ts": "2026-11-29T14:03:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf00926051da018ac5ce0efec542dc2a0846a88ef",
        "name": "Saint Hoodling",
        "symbol": "SNTHOOD",
        "deployer": "0x4e341f601e87c4f3048e4c095f326ce5f11c4fee",
        "block": 125795068,
        "ts": "2026-11-29T14:03:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x93d42908448088d9e68a8c5784b97ed9d30fe797",
        "name": "Specula Demo",
        "symbol": "SPECULA",
        "deployer": "0xecbb92098e93fd83570ed0041464c9b3deb50759",
        "block": 125794757,
        "ts": "2026-11-29T14:02:37.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x96c5963dc49f42bf50c0d69f12dea31fa5ec0087",
        "name": "CannoliCoin",
        "symbol": "CannoliCoi",
        "deployer": "0xd9b27095395ab95509657887eaaf1131f0ba6355",
        "block": 125794590,
        "ts": "2026-11-29T14:02:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x296d3518a994dda8d1901041495021cd2d110d73",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x217f976fecf371ef90718b16907d71a91894ebac",
        "block": 125794503,
        "ts": "2026-11-29T14:02:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd83d7ae19d891b2cf5bde8d6b9102162053f49a9",
        "name": "FullRange-PONS-PONSI-10000-0",
        "symbol": "FullRange-PONS-PONSI-10000-0",
        "deployer": "0xfbce537fa9841034ad1fd5708a4c8b7fe1436b60",
        "block": 125794435,
        "ts": "2026-11-29T14:02:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf820ae74facc707b8119ca1a1f3de02cf86103e9",
        "name": "Crystal Revenants",
        "symbol": "CRVS",
        "deployer": "0x003af7e78994fa833dce4c8030ad4c2f3c3ed93a",
        "block": 125794420,
        "ts": "2026-11-29T14:02:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x19c31482d238dacc050df666787fa68b4e71ba9f",
        "name": "Joe",
        "symbol": "Joe",
        "deployer": "0x5e763b84ce3030540bbf2124887b28df26937a99",
        "block": 125794342,
        "ts": "2026-11-29T14:01:54.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xb1cc86781e25caf06d97d54bb4c46ea84e4978a0",
        "name": "ASCIIRuntime",
        "symbol": "ASCII",
        "deployer": "0xedf5bbd48b372f23343c0caf3f3973e808178789",
        "block": 125793819,
        "ts": "2026-11-29T14:00:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8661a77c93bdfcae628c2f9a89b21b5e21b426b9",
        "name": "CBZ CHEST",
        "symbol": "CHEST",
        "deployer": "0x91db24d713baf12083db0919da910d03cd7bdea4",
        "block": 125793818,
        "ts": "2026-11-29T14:00:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7315725279800cba87814ce188669feb9ca96517",
        "name": "SOLD",
        "symbol": "SOLD",
        "deployer": "0xfca19ed761c5d304ea8efe22cae8e8f2b6fde1a9",
        "block": 125793753,
        "ts": "2026-11-29T14:00:49.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x02bec3ebb93ed971309f3382079840191f68743a",
        "name": "Quantum",
        "symbol": "QUANTUM",
        "deployer": "0xd25da42a9ad2437b4e7b1a93ccdb798c55924652",
        "block": 125793686,
        "ts": "2026-11-29T14:00:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0f9b147d54f1b5ca3b6641ec7965cee19b5bfeb3",
        "name": "Pixel Birds",
        "symbol": "A",
        "deployer": "0x4e341f601e87c4f3048e4c095f326ce5f11c4fee",
        "block": 125793673,
        "ts": "2026-11-29T14:00:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x053042475b7822f77ca0b8b6aeaef16a3208923e",
        "name": "Woof",
        "symbol": "Woof",
        "deployer": "0x9c097d16b2460a0ee837e9c5c11756ec51f6b4db",
        "block": 125793480,
        "ts": "2026-11-29T14:00:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x91aec0b99c6fd56f71839b59b7b81f4ee0ec7827",
        "name": "ASCII",
        "symbol": "ASCII",
        "deployer": "0x6b49b52e7ebd215ac373588a1a10f91b53cc9b0a",
        "block": 125793363,
        "ts": "2026-11-29T14:00:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0f14ec9f0956c2af61e34d58a44d630aadc21a33",
        "name": "opencomputer",
        "symbol": "OCMP",
        "deployer": "0x70a539080954b306ec8855e539a8ec9c638aaa75",
        "block": 125793321,
        "ts": "2026-11-29T14:00:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x90a4493fceda327e4e94b4e9ba6f00910558575e",
        "name": "Joe",
        "symbol": "Joe",
        "deployer": "0xe1a56f6e454f872c86a4db43549412aca276a7cd",
        "block": 125793312,
        "ts": "2026-11-29T14:00:01.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x5dc9436c289f7f7caebe5a34d7efb98bd92bde46",
        "name": "ni hao cat",
        "symbol": "mihao",
        "deployer": "0x217f976fecf371ef90718b16907d71a91894ebac",
        "block": 125793142,
        "ts": "2026-11-29T13:59:43.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4cf115d895ad289a027d5c8c7f90f2af00c53dd2",
        "name": "Joe",
        "symbol": "Joe",
        "deployer": "0x7b0cf69f579ff538a7852d864768f7968aa58aba",
        "block": 125793088,
        "ts": "2026-11-29T13:59:37.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xbf87fbc655d14a7f81dd72768e4f639795fc9408",
        "name": "CatGPT",
        "symbol": "CATGPT",
        "deployer": "0x4337005db25dbad41da5692ba1188751ee5d98b6",
        "block": 125793060,
        "ts": "2026-11-29T13:59:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x08745c5dde1003b3ed9edce70b83d79585141a3b",
        "name": "OTTO",
        "symbol": "OTTR",
        "deployer": "0xbf3f108f14984d175b7be4351cab1eefc734a68a",
        "block": 125792950,
        "ts": "2026-11-29T13:59:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6b94450bb64598a3e94a32b6065bab760b40f86e",
        "name": "ASCII Runtime",
        "symbol": "ASCII",
        "deployer": "0x77db063845a9172e23f9cdcab6aa75928d6359b2",
        "block": 125792670,
        "ts": "2026-11-29T13:58:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd66db2daba905f243e26441b6a5648bfe8afd76b",
        "name": "bill",
        "symbol": "BILL",
        "deployer": "0x4337001fff419768e088ce247456c1b892888084",
        "block": 125792465,
        "ts": "2026-11-29T13:58:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x88b4690cfa92d308c1a393211168e5e2d42773f6",
        "name": "Shadowfax",
        "symbol": "SHADOWFAX",
        "deployer": "0xc7ce7980943b3683e11b2ff56a768c2c64bf0a59",
        "block": 125792387,
        "ts": "2026-11-29T13:58:20.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
