/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-30T22:55:38.000Z",
    "opened_at": "2026-12-30T21:55:38.000Z",
    "window_hours": 1,
    "head_block": 150101122,
    "start_block": 150071971,
    "blocks_scanned": 29151,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 310,
    "unnamed_contracts": 1,
    "via_factory": 290,
    "no_receipt": 0,
    "candidates": 311,
    "mint_events": 9805,
    "deployers": 160,
    "roots": 466,
    "cleared_multiple": 330,
    "failed_gates": 330,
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
        "launches": 11,
        "deployers": 10,
        "baseline_share": 0.0509,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "uniswap: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 10,
        "deployers": 8,
        "baseline_share": 0.0513,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "robinhood: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 9,
        "deployers": 8,
        "baseline_share": 0.0424,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "uni: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0203,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "usdg: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "pope",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 40.3,
        "state": "THIN",
        "reason": "pope: 4 deployers < 6 required"
      },
      {
        "root": "baby",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0023,
        "multiple": 7,
        "state": "THIN",
        "reason": "baby: 4 deployers < 6 required"
      },
      {
        "root": "fund",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0029,
        "multiple": 5.6,
        "state": "BELOW",
        "reason": "fund: 5.6x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.013,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "cat: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "act",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 32.3,
        "state": "THIN",
        "reason": "act: 4 launches < 5 required"
      },
      {
        "root": "blessed",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 32.3,
        "state": "THIN",
        "reason": "blessed: 4 launches < 5 required"
      },
      {
        "root": "maker",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 32.3,
        "state": "THIN",
        "reason": "maker: 4 launches < 5 required"
      },
      {
        "root": "max",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 32.3,
        "state": "THIN",
        "reason": "max: 4 launches < 5 required"
      },
      {
        "root": "monkey",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0006,
        "multiple": 21.5,
        "state": "THIN",
        "reason": "monkey: 4 launches < 5 required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "aero: 2.3x over baseline < 6.0x required"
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
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "nft: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "bark",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24.2,
        "state": "THIN",
        "reason": "bark: 3 launches < 5 required"
      },
      {
        "root": "bento",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24.2,
        "state": "THIN",
        "reason": "bento: 3 launches < 5 required"
      },
      {
        "root": "catwif",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24.2,
        "state": "THIN",
        "reason": "catwif: 3 launches < 5 required"
      },
      {
        "root": "gai",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 24.2,
        "state": "THIN",
        "reason": "gai: 3 launches < 5 required"
      },
      {
        "root": "golden",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24.2,
        "state": "THIN",
        "reason": "golden: 3 launches < 5 required"
      },
      {
        "root": "leo",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24.2,
        "state": "THIN",
        "reason": "leo: 3 launches < 5 required"
      },
      {
        "root": "news",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24.2,
        "state": "THIN",
        "reason": "news: 3 launches < 5 required"
      },
      {
        "root": "obtc",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24.2,
        "state": "THIN",
        "reason": "obtc: 3 launches < 5 required"
      },
      {
        "root": "pumployed",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24.2,
        "state": "THIN",
        "reason": "pumployed: 3 launches < 5 required"
      },
      {
        "root": "squirrel",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24.2,
        "state": "THIN",
        "reason": "squirrel: 3 launches < 5 required"
      },
      {
        "root": "supersonic",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24.2,
        "state": "THIN",
        "reason": "supersonic: 3 launches < 5 required"
      },
      {
        "root": "market",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0011,
        "multiple": 8.8,
        "state": "THIN",
        "reason": "market: 3 launches < 5 required"
      },
      {
        "root": "spdr",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0018,
        "multiple": 5.4,
        "state": "BELOW",
        "reason": "spdr: 5.4x over baseline < 6.0x required"
      },
      {
        "root": "brownfi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0025,
        "multiple": 3.9,
        "state": "BELOW",
        "reason": "brownfi: 3.9x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0027,
        "multiple": 3.6,
        "state": "BELOW",
        "reason": "bf: 3.6x over baseline < 6.0x required"
      },
      {
        "root": "intelligence",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0036,
        "multiple": 2.7,
        "state": "BELOW",
        "reason": "intelligence: 2.7x over baseline < 6.0x required"
      },
      {
        "root": "trust",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0036,
        "multiple": 2.7,
        "state": "BELOW",
        "reason": "trust: 2.7x over baseline < 6.0x required"
      },
      {
        "root": "layerbank",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0053,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "layerbank: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "ramses",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0068,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "ramses: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "weth: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "aetheryn",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.1,
        "state": "THIN",
        "reason": "aetheryn: 2 launches < 5 required"
      },
      {
        "root": "agu",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.1,
        "state": "THIN",
        "reason": "agu: 2 launches < 5 required"
      },
      {
        "root": "bmax",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.1,
        "state": "THIN",
        "reason": "bmax: 2 launches < 5 required"
      },
      {
        "root": "boyfriend",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.1,
        "state": "THIN",
        "reason": "boyfriend: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xa1cd13a083d946cd423245a76a8e7992b2d5cced",
        "name": "APE REMIX",
        "symbol": "APEMIX",
        "deployer": "0x01ab437154c1af656a20fc0c815f11641357bef4",
        "block": 150100346,
        "ts": "2026-12-30T22:54:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1e752f406387f5fd28453986d0abb637ce4a01db",
        "name": "New Year New York City",
        "symbol": "NYNYC",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 150100092,
        "ts": "2026-12-30T22:53:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd82a1c649328c2ba231e33eae78e1dcaffd0fa6a",
        "name": "GrowBlocks SEED",
        "symbol": "GBSEED",
        "deployer": "0x62c749fcff5ab757ea3010a919d1ae0b30759650",
        "block": 150099857,
        "ts": "2026-12-30T22:53:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0caf7c33af51836df46ec511fda16da97e2f7777",
        "name": "Bento The Monkey",
        "symbol": "BENTO",
        "deployer": "0xa8b5255b27da62335b7d86dd01b02dc3a1c8d8d3",
        "block": 150099707,
        "ts": "2026-12-30T22:52:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x807525a82d758cc711aa074c4cdbf5307c60bcc4",
        "name": "Business Cat",
        "symbol": "BIZCAT",
        "deployer": "0x7b2e5da856c5dbdb93341853968ec9e8ff922e77",
        "block": 150099651,
        "ts": "2026-12-30T22:52:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaaeab8aa3e4f646e0b954c0a57f6ea356a0b7777",
        "name": "Bento The Monkey",
        "symbol": "BENTO",
        "deployer": "0x7af917d45a4900bb0e56eb162f519a19a3b81918",
        "block": 150099648,
        "ts": "2026-12-30T22:52:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4f91b1f770e8c9708670d666fdc693b186897777",
        "name": "Bento The Monkey",
        "symbol": "BENTO",
        "deployer": "0xd5439b776bcb5746001d44eac9cba8b988f2ad6b",
        "block": 150099624,
        "ts": "2026-12-30T22:52:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa963ea86708dc4d6a0f5bd8f0c698673caf83380",
        "name": "2027",
        "symbol": "NEWYEAR",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 150099512,
        "ts": "2026-12-30T22:52:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3b0e499ad25c5b81d5c60151a8e8dfef407f0b46",
        "name": "Yoodles Pets",
        "symbol": "YoodPet",
        "deployer": "0x0a3026edd04a4a43c7e786ce8f69b3e6275a3aa5",
        "block": 150099317,
        "ts": "2026-12-30T22:51:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb03518022f7845e901f35ea39c64b0904cd36da8",
        "name": "Lista USDG Vault",
        "symbol": "ListaUSDG",
        "deployer": "0x6acb70713e9dd5200ace71d5747430099a344e5d",
        "block": 150099213,
        "ts": "2026-12-30T22:51:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5d17e3afe523d67f818643909a0cd81a18b450b3",
        "name": "XAAUHOOD",
        "symbol": "XAAU",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 150099089,
        "ts": "2026-12-30T22:51:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2aef66cc6447d7f57c5e474212d64a46ed5a7777",
        "name": "アグ",
        "symbol": "Agu",
        "deployer": "0x0f99a51fc9f7f2687e11b71be5e1a59a84d338f4",
        "block": 150098975,
        "ts": "2026-12-30T22:51:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3ea05b804fa3b5414b2377f54d3177ff4e180087",
        "name": "Holy Inu",
        "symbol": "HI",
        "deployer": "0x34800796b9af08ff48370c1023601d0597f3b431",
        "block": 150098851,
        "ts": "2026-12-30T22:50:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9b876700e022aa41775baaca838dc57e5b45c090",
        "name": "DAO Maker",
        "symbol": "DAO",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 150098742,
        "ts": "2026-12-30T22:50:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x562ea68b8e23252171f3842e329928117e775a41",
        "name": "Classics",
        "symbol": "CLASSICS",
        "deployer": "0x99c28292eb893ccaec0af157a38b1d5150b66a9b",
        "block": 150098667,
        "ts": "2026-12-30T22:50:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4b496301a2d303c3e29a78e075085fde805c6190",
        "name": "🔥",
        "symbol": "🔥",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 150098395,
        "ts": "2026-12-30T22:50:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x12c86f4c61d41fe793d8ea523a5617cda7fe28df",
        "name": "Hoodcraft",
        "symbol": "HOODCRAFT",
        "deployer": "0x4ef6ccc4b5b2c9425e6bbc01d876ea2cb13b20db",
        "block": 150098233,
        "ts": "2026-12-30T22:49:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf9c0e86e9feb479e10487093c62cba8ae53cf471",
        "name": "DROPIDROM",
        "symbol": "DIR",
        "deployer": "0x5fdcb7d7d4f1656082f2f700d5ae5af8868abaef",
        "block": 150098175,
        "ts": "2026-12-30T22:49:35.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x6973b4f54c6435285724d312f790f59758c5d3c4",
        "name": "Loonies",
        "symbol": "LOONIES",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 150098129,
        "ts": "2026-12-30T22:49:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7e531b87c66e7521e63ba31634e9cef643421e18",
        "name": "Agu",
        "symbol": "AGU",
        "deployer": "0xbaa6de26d245a6a299003e25113c432b6612b604",
        "block": 150097951,
        "ts": "2026-12-30T22:49:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x416c1ba718506cc99deccb23356885ea4607f7a3",
        "name": "Mountain Goat Bell",
        "symbol": "BELL",
        "deployer": "0x99f76fc9a4947b772039cf3fce7b7579712eeebe",
        "block": 150097843,
        "ts": "2026-12-30T22:48:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x615ecbd61c2b5c6505bd15d5a79cb8d40afd10c5",
        "name": "Super Intelligent Beauty",
        "symbol": "SIB",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 150097753,
        "ts": "2026-12-30T22:48:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfb54d37e45ef26b229c2fa1b9c3324780e9ca8ae",
        "name": "Takai Street",
        "symbol": "takaistreet",
        "deployer": "0x8051c099e228b9d56d087b0e81e28aad5df478d3",
        "block": 150097718,
        "ts": "2026-12-30T22:48:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb9aee775bf3b8c8086ad9dcac63bb6336485f402",
        "name": "Bearsies",
        "symbol": "BEARSiES",
        "deployer": "0x101be51fb7d46dff2bff97f3c503d97b58a5cd68",
        "block": 150097703,
        "ts": "2026-12-30T22:48:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6d1b3ae3e0ca549e1bc723782fc8b83523787777",
        "name": "Catwif2027",
        "symbol": "CATWIF2027",
        "deployer": "0x7724b3b8945b40ed09fc6518fe4d660ef6fada21",
        "block": 150097596,
        "ts": "2026-12-30T22:48:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf2427eff984470083d509dc79d3e92d995476b8b",
        "name": "mimbo",
        "symbol": "mimbo",
        "deployer": "0xb182eb6549ea383dde577868d08ef545b020cfe0",
        "block": 150097466,
        "ts": "2026-12-30T22:48:03.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x5bac14d073a5d7dcf860ec695992e0d164fb1e18",
        "name": "RIP JOE BIDEN",
        "symbol": "RIPBIDEN",
        "deployer": "0xbaa6de26d245a6a299003e25113c432b6612b604",
        "block": 150097356,
        "ts": "2026-12-30T22:47:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x44fbeda79ac73b45f0d9e1b2323bd5466c991631",
        "name": "SockCoin",
        "symbol": "SOCK",
        "deployer": "0xf0c5aa55fab776a09f4fa795968448e41be758ed",
        "block": 150097315,
        "ts": "2026-12-30T22:47:43.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x416f3a26d64dcb65f4c528e08769a76272c96ea3",
        "name": "Lunarlink",
        "symbol": "LUNARLINK",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 150097263,
        "ts": "2026-12-30T22:47:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x69076087c03a4d7ca0aacb842a7aa5e048128e9c",
        "name": "Break-Even Terminal Remix",
        "symbol": "BET",
        "deployer": "0x72c03083c46d9a0921dd73c552f540f43d93f0b0",
        "block": 150097084,
        "ts": "2026-12-30T22:47:12.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xf51fb54de60f6e16252e852a5ed0e60b8307606a",
        "name": "NVDA 3x Long",
        "symbol": "NVDAx3L",
        "deployer": "0x90f700bd2518564392a2b7e01c15e66fbd48dd69",
        "block": 150096918,
        "ts": "2026-12-30T22:46:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xee4b18e856cc6c45cefb9982d41d018697b87777",
        "name": "Catwif2027",
        "symbol": "CATWIF2027",
        "deployer": "0xf5ba4c96f7f5a6d31926b39fd0ddc2c4524bee69",
        "block": 150096822,
        "ts": "2026-12-30T22:46:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbfcb903a2f7233c0a08dfb4f57cab54bfe806aa4",
        "name": "Wrapped Tesla • Robinhood Token",
        "symbol": "wTSLA",
        "deployer": "0x9efc87801ffb0b27766d6c568e3c0d76bd59d605",
        "block": 150096777,
        "ts": "2026-12-30T22:46:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc571d9958d27cb30a3025e9ff948d33647763669",
        "name": "Pigeon",
        "symbol": "Pigeon",
        "deployer": "0x6cc8776355e000a6480ba7166ab1c142215559f7",
        "block": 150096765,
        "ts": "2026-12-30T22:46:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2f0bd8ae701df7d64effdd5399ae7d260405f95a",
        "name": "Groklon Musk",
        "symbol": "GROKLON",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 150096704,
        "ts": "2026-12-30T22:46:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x87b3ac409a67f28a0fc6f7801c44fb158c707777",
        "name": "catwif2027",
        "symbol": "catwif2027",
        "deployer": "0xad88592f89673c3c4a60bf07bd612c9da57b7eaf",
        "block": 150096551,
        "ts": "2026-12-30T22:45:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf8efcd075fa0de0bc5498df1773491200091caa4",
        "name": "Golden X",
        "symbol": "GLDX",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 150096217,
        "ts": "2026-12-30T22:45:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xafb780dc03b17ce65056544306d5a949bff493dc",
        "name": "mimbo",
        "symbol": "mimbo",
        "deployer": "0x023e3f1f4b462de69c915453b2c41f98cb96620e",
        "block": 150096077,
        "ts": "2026-12-30T22:44:57.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xee4a242dc884581e45a18a0f18060bed9679a4f3",
        "name": "GLORP",
        "symbol": "GLORP",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 150095991,
        "ts": "2026-12-30T22:44:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x33b2f882dfe08891ce3b27d505b3aadde8de1e18",
        "name": "STEALON",
        "symbol": "STEALON",
        "deployer": "0x79ad6a18f4ac2120c8a81258acc6fa079ea42321",
        "block": 150095714,
        "ts": "2026-12-30T22:44:08.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
