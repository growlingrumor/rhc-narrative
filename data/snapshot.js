/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-29T16:41:06.000Z",
    "opened_at": "2026-12-29T15:41:06.000Z",
    "window_hours": 1,
    "head_block": 149196129,
    "start_block": 149162935,
    "blocks_scanned": 33194,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 361,
    "unnamed_contracts": 0,
    "via_factory": 317,
    "no_receipt": 0,
    "candidates": 361,
    "mint_events": 10567,
    "deployers": 199,
    "roots": 471,
    "cleared_multiple": 319,
    "failed_gates": 311,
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
      "audacity-auda-city",
      "automooose-mooose",
      "gln",
      "live-until"
    ],
    "top": {
      "root": "gln",
      "launches": 7,
      "deployers": 7,
      "baseline_share": 0.0004,
      "multiple": 48.5,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "gln",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 48.5,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "audacity",
        "launches": 9,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 62.3,
        "state": "MERGED",
        "reason": "audacity + auda co-occur 100%, merged to audacity-auda-city"
      },
      {
        "root": "automooose",
        "launches": 7,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 48.5,
        "state": "MERGED",
        "reason": "automooose + mooose co-occur 100%, merged to automooose-mooose"
      },
      {
        "root": "mooose",
        "launches": 7,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 48.5,
        "state": "MERGED",
        "reason": "automooose + mooose co-occur 100%, merged to automooose-mooose"
      },
      {
        "root": "auda",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 41.6,
        "state": "MERGED",
        "reason": "audacity + auda co-occur 100%, merged to audacity-auda-city"
      },
      {
        "root": "live",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 41.6,
        "state": "MERGED",
        "reason": "live + until co-occur 100%, merged to live-until"
      },
      {
        "root": "until",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 41.6,
        "state": "MERGED",
        "reason": "live + until co-occur 100%, merged to live-until"
      },
      {
        "root": "city",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0008,
        "multiple": 20.8,
        "state": "MERGED",
        "reason": "audacity + auda co-occur 100%, merged to audacity-auda-city"
      },
      {
        "root": "uniswap",
        "launches": 26,
        "deployers": 14,
        "baseline_share": 0.0509,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "uniswap: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 24,
        "deployers": 12,
        "baseline_share": 0.0424,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "uni: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 16,
        "deployers": 8,
        "baseline_share": 0.0513,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "robinhood: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "game",
        "launches": 10,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 55.4,
        "state": "THIN",
        "reason": "game: 1 deployers < 6 required"
      },
      {
        "root": "bond",
        "launches": 10,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 34.6,
        "state": "THIN",
        "reason": "bond: 1 deployers < 6 required"
      },
      {
        "root": "usdg",
        "launches": 7,
        "deployers": 6,
        "baseline_share": 0.0203,
        "multiple": 1,
        "state": "BELOW",
        "reason": "usdg: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "moonbase",
        "launches": 6,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 41.6,
        "state": "THIN",
        "reason": "moonbase: 4 deployers < 6 required"
      },
      {
        "root": "rh",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0036,
        "multiple": 4.6,
        "state": "BELOW",
        "reason": "rh: 4.6x over baseline < 6.0x required"
      },
      {
        "root": "dropnfts",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 34.6,
        "state": "THIN",
        "reason": "dropnfts: 4 deployers < 6 required"
      },
      {
        "root": "jfb",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "jfb: 4 launches < 5 required"
      },
      {
        "root": "lunar",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "lunar: 4 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 4.4,
        "state": "BELOW",
        "reason": "brownfi: 4.4x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0027,
        "multiple": 4.1,
        "state": "BELOW",
        "reason": "bf: 4.1x over baseline < 6.0x required"
      },
      {
        "root": "trust",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0036,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "trust: 3.1x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0058,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "dog: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0069,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "staked: 1.6x over baseline < 6.0x required"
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
        "root": "chud",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.8,
        "state": "THIN",
        "reason": "chud: 3 launches < 5 required"
      },
      {
        "root": "estrogenic",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.8,
        "state": "THIN",
        "reason": "estrogenic: 3 launches < 5 required"
      },
      {
        "root": "growblocks",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.8,
        "state": "THIN",
        "reason": "growblocks: 3 launches < 5 required"
      },
      {
        "root": "lunarlink",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.8,
        "state": "THIN",
        "reason": "lunarlink: 3 launches < 5 required"
      },
      {
        "root": "snow",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.8,
        "state": "THIN",
        "reason": "snow: 3 launches < 5 required"
      },
      {
        "root": "zesty",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 20.8,
        "state": "THIN",
        "reason": "zesty: 3 launches < 5 required"
      },
      {
        "root": "earth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 16.6,
        "state": "THIN",
        "reason": "earth: 3 launches < 5 required"
      },
      {
        "root": "artificial",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.001,
        "multiple": 8.3,
        "state": "THIN",
        "reason": "artificial: 3 launches < 5 required"
      },
      {
        "root": "rare",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0014,
        "multiple": 5.9,
        "state": "BELOW",
        "reason": "rare: 5.9x over baseline < 6.0x required"
      },
      {
        "root": "spdr",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0018,
        "multiple": 4.6,
        "state": "BELOW",
        "reason": "spdr: 4.6x over baseline < 6.0x required"
      },
      {
        "root": "chop",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0041,
        "multiple": 2,
        "state": "BELOW",
        "reason": "chop: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "amm",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0062,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "amm: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0083,
        "multiple": 1,
        "state": "BELOW",
        "reason": "volatile: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "ac",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 13.9,
        "state": "THIN",
        "reason": "ac: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x0f68fbb81d5dfd40a191489e22e9c401b89a7777",
        "name": "Adapt Protocol",
        "symbol": "ADPT",
        "deployer": "0x3c5d6baf5144700031121bdc7ce5387efc3be54f",
        "block": 149196098,
        "ts": "2026-12-29T16:41:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1017e0c80fcd54b82b7e6cf2fe45a00a3acf9a5a",
        "name": "Delta Pool Share",
        "symbol": "DELTA-LP",
        "deployer": "0x7e2c47660a647214dc1be7137e362d84135cdee1",
        "block": 149196017,
        "ts": "2026-12-29T16:40:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1e21ebe4ddf4ffef5d0d00131b348b323e2f7777",
        "name": "Pope Leo XIV Dog",
        "symbol": "MAX",
        "deployer": "0x170e4d41d676e21196026ce6c5b84b9fdb0da2e6",
        "block": 149196010,
        "ts": "2026-12-29T16:40:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x55b70223f04e675986df7fbf9da466e0c19ab936",
        "name": "Stockmon Grub Egg",
        "symbol": "GRUBEGG",
        "deployer": "0xb403d18c9b44645102e3ea44f5ccb7a3b62d77fa",
        "block": 149195947,
        "ts": "2026-12-29T16:40:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xeaf70377ecb91d5cabfba562cdf9e762589576ad",
        "name": "Signs",
        "symbol": "SIGNS",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 149195943,
        "ts": "2026-12-29T16:40:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf0979e76fd267bef4079fb7c988e05d24d8bb418",
        "name": "gln",
        "symbol": "gln",
        "deployer": "0x295d3c0d091ebaee76de21cc7bf94d73fb5f91f2",
        "block": 149195940,
        "ts": "2026-12-29T16:40:44.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xd0b599801eb116e978c7fe4ef2baa70f82fe1e18",
        "name": "Pinu",
        "symbol": "PINU",
        "deployer": "0x8221728d0d6d666c4f6d52805ff701268bce295a",
        "block": 149195927,
        "ts": "2026-12-29T16:40:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdca91b75df2b43bf1af78fd4b1c1a13d4b9693ec",
        "name": "Live Until 2027",
        "symbol": "2027",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 149195595,
        "ts": "2026-12-29T16:40:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9daad710108999f880ab590c08a92c7678cb17c7",
        "name": "Angels - Premium Edition",
        "symbol": "AngelsPremium",
        "deployer": "0x01ab437154c1af656a20fc0c815f11641357bef4",
        "block": 149195566,
        "ts": "2026-12-29T16:40:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x831acd2860e471c067433ec7d5a9a59f0d061e18",
        "name": "Andy",
        "symbol": "ANDY",
        "deployer": "0x721369cdd50184a8307c6e4181c7dc33acc5ac59",
        "block": 149195516,
        "ts": "2026-12-29T16:39:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7c431821f90d887196b1995f4ec5e38896367777",
        "name": "Charlie Dompler",
        "symbol": "CHARLIE",
        "deployer": "0x05f6188bdfbe9850c74ab1676f5882d622d34289",
        "block": 149195444,
        "ts": "2026-12-29T16:39:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe8975cae9f8310db1d892831dabe09f8f12f7777",
        "name": "Artificial Consciousness",
        "symbol": "AC",
        "deployer": "0x9830733b5ca929c138447a189c00b11f62e65234",
        "block": 149195383,
        "ts": "2026-12-29T16:39:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x971b2bde100c1653e3288ae398f1dae86522a69d",
        "name": "Contact",
        "symbol": "CONTACT",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 149195299,
        "ts": "2026-12-29T16:39:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x870d5fdf551dce9d7905ebeee20e8e3517d51e18",
        "name": "Charlie Dompler",
        "symbol": "CHARLIE",
        "deployer": "0x8221728d0d6d666c4f6d52805ff701268bce295a",
        "block": 149195107,
        "ts": "2026-12-29T16:39:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x715dead3a80f8461d29aa6f9f7b39554c1294075",
        "name": "Chop OAK",
        "symbol": "chOAK",
        "deployer": "0x3b6285a426ed0e9d7a62c74ec903035dda0c87f5",
        "block": 149195068,
        "ts": "2026-12-29T16:39:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x79d00290aaa83723f2513511ff9b69fc4e417777",
        "name": "Peely",
        "symbol": "PEELY",
        "deployer": "0xf4cfcabc3636603cb5052f7f90969f10a8d21c59",
        "block": 149195057,
        "ts": "2026-12-29T16:39:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd90e2ffbc6992e570ddfcd883f7e5fdd28d2c766",
        "name": "gln",
        "symbol": "gln",
        "deployer": "0xc897c569ac019e3f48abd03ff9c90188f25c883d",
        "block": 149195033,
        "ts": "2026-12-29T16:39:01.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x484df0508855e81db30e50ec3f2c2d3264e61e18",
        "name": "Artificial Consciousness",
        "symbol": "AC",
        "deployer": "0xe204f44f8aef2bf07f3d64d570c4fa43e697b58f",
        "block": 149194817,
        "ts": "2026-12-29T16:38:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3934b03e2713e0903200cd7401f4148c0f567777",
        "name": "CAMI CAMI",
        "symbol": "CAMI",
        "deployer": "0x3c5d6baf5144700031121bdc7ce5387efc3be54f",
        "block": 149194755,
        "ts": "2026-12-29T16:38:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe75a8d54cc4c6860a0ca9f0c72daf92408baf54c",
        "name": "Arrival",
        "symbol": "ARRIVAL",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 149194574,
        "ts": "2026-12-29T16:38:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xccebad5a6c1c9603fe7ef018561e9bd738ccbe54",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x8b1f019ba51aa937a4f08abc2fa4b4650cb82338",
        "block": 149194214,
        "ts": "2026-12-29T16:37:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2f45347ec1ee59845c29364891130ac98990b80b",
        "name": "EverForm",
        "symbol": "EVERFORM",
        "deployer": "0x825e3b78a7543a4083b2996a3dd55482cb9e13e6",
        "block": 149194162,
        "ts": "2026-12-29T16:37:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x690bac4763be644acfe14a8ce982ef9fd4397f75",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x8b1f019ba51aa937a4f08abc2fa4b4650cb82338",
        "block": 149194147,
        "ts": "2026-12-29T16:37:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3c930fdda6a185840bb3e9598d740edc76b89519",
        "name": "Falanouc",
        "symbol": "FALANOUC",
        "deployer": "0x2d16072aec2cd4a8b4e34139002099f73f599b76",
        "block": 149193992,
        "ts": "2026-12-29T16:37:04.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xa5d033e070600f355109a26f1be6b6f37fd39536",
        "name": "gln",
        "symbol": "gln",
        "deployer": "0xae18e2f0ccdf64c9d809197996daf9893bf08f4d",
        "block": 149193899,
        "ts": "2026-12-29T16:36:54.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x63c12667638f2ae6fc6ae09b43d98ec84a8586ea",
        "name": "Wrapped Staked NET",
        "symbol": "wsNET",
        "deployer": "0xf111002193501afdbb3495d2fcae4d79f20e33df",
        "block": 149193872,
        "ts": "2026-12-29T16:36:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe93f4f9611310de13b1890f7361f3702282e76de",
        "name": "Pumiceford",
        "symbol": "PUMICEFORD",
        "deployer": "0x26033d8003639f7deed9d119dab2a10e4bbd8d34",
        "block": 149193821,
        "ts": "2026-12-29T16:36:45.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x7c8f2246c0880e784f99c71fc8d1612a7f140631",
        "name": "Solana 2099",
        "symbol": "2099",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 149193782,
        "ts": "2026-12-29T16:36:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf51fb54de60f6e16252e852a5ed0e60b8307606a",
        "name": "NVDA 3x Long",
        "symbol": "NVDAx3L",
        "deployer": "0x90f700bd2518564392a2b7e01c15e66fbd48dd69",
        "block": 149193538,
        "ts": "2026-12-29T16:36:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x897d993789ba74ae698de0f191f264fdfbf77777",
        "name": "AUREU Agent",
        "symbol": "AUREU",
        "deployer": "0x170e4d41d676e21196026ce6c5b84b9fdb0da2e6",
        "block": 149193503,
        "ts": "2026-12-29T16:36:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb22db917845bab62a55f40d3f4d123aae6a77dcf",
        "name": "Martian",
        "symbol": "MARTIAN",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 149193488,
        "ts": "2026-12-29T16:36:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0bf537e2068e9ca96d5a279be0942ec96a5d3d4a",
        "name": "AUREU Agent",
        "symbol": "AUREU",
        "deployer": "0x7486288125a5318d26c32ab57b12e14bf2dca843",
        "block": 149193410,
        "ts": "2026-12-29T16:36:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9cd350b9fa4caaa2cb75a9587db881edacf3def1",
        "name": "Mint Test",
        "symbol": "MTEST",
        "deployer": "0x71ec026c9ffb1464ecc64e443a04ecdbfc02fce9",
        "block": 149193215,
        "ts": "2026-12-29T16:35:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x602e3659862210474cefc1e392cec018949f03ca",
        "name": "Live Until 2028",
        "symbol": "2028",
        "deployer": "0xd27632640794b2cad20055429a71bcfc00b19e3e",
        "block": 149193093,
        "ts": "2026-12-29T16:35:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6c3d22170b3a45981ec4f21a507bd639b98a782d",
        "name": "Rebel Ants: The Sherwood Colony",
        "symbol": "SHRWD",
        "deployer": "0x239361f9a46f01ca716582d16a352a019fe41047",
        "block": 149193026,
        "ts": "2026-12-29T16:35:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbca1287c78d699061e23ddf66844af820a857777",
        "name": "Just Wuf",
        "symbol": "WUF",
        "deployer": "0x05f6188bdfbe9850c74ab1676f5882d622d34289",
        "block": 149192854,
        "ts": "2026-12-29T16:35:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x78f1e2f45de06215fda56837aaf0dd518e06a001",
        "name": "Snow Test",
        "symbol": "TEST",
        "deployer": "0x9813d678b7ae0515d77083485ee7b4616f834ea8",
        "block": 149192827,
        "ts": "2026-12-29T16:35:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb19a612fbefecd868b4d4e6753cb29bc938d7777",
        "name": "Decentralized Inu",
        "symbol": "DINU",
        "deployer": "0x9830733b5ca929c138447a189c00b11f62e65234",
        "block": 149192671,
        "ts": "2026-12-29T16:34:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x309a733d4516936af042e35dac6f43833eaf9e2f",
        "name": "Clock Check Three",
        "symbol": "CLOCK",
        "deployer": "0x914f955ba3ac185c583fc2449799ee0e04507016",
        "block": 149192475,
        "ts": "2026-12-29T16:34:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x06bd73da508b347c2792623e5b3fdcac7fab43f0",
        "name": "Live Until 2027",
        "symbol": "27",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 149192435,
        "ts": "2026-12-29T16:34:15.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
