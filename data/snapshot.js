/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-20T23:59:52.000Z",
    "opened_at": "2026-12-20T22:59:52.000Z",
    "window_hours": 1,
    "head_block": 142945362,
    "start_block": 142914530,
    "blocks_scanned": 30832,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 293,
    "unnamed_contracts": 17,
    "via_factory": 282,
    "no_receipt": 0,
    "candidates": 310,
    "mint_events": 12209,
    "deployers": 172,
    "roots": 367,
    "cleared_multiple": 250,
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
      "daughter",
      "eim",
      "language-model-qr"
    ],
    "top": {
      "root": "daughter",
      "launches": 20,
      "deployers": 17,
      "baseline_share": 0.0004,
      "multiple": 170.6,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "daughter",
        "launches": 20,
        "deployers": 17,
        "baseline_share": 0.0004,
        "multiple": 170.6,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "eim",
        "launches": 17,
        "deployers": 16,
        "baseline_share": 0.0004,
        "multiple": 145.1,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "language",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 51.2,
        "state": "MERGED",
        "reason": "language + model co-occur 100%, merged to language-model-qr"
      },
      {
        "root": "model",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 51.2,
        "state": "MERGED",
        "reason": "language + model co-occur 100%, merged to language-model-qr"
      },
      {
        "root": "qr",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 51.2,
        "state": "MERGED",
        "reason": "language + model co-occur 100%, merged to language-model-qr"
      },
      {
        "root": "usdg",
        "launches": 16,
        "deployers": 10,
        "baseline_share": 0.0203,
        "multiple": 2.7,
        "state": "BELOW",
        "reason": "usdg: 2.7x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0509,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "uniswap: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "long",
        "launches": 7,
        "deployers": 6,
        "baseline_share": 0.0059,
        "multiple": 4,
        "state": "BELOW",
        "reason": "long: 4.0x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0424,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "uni: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "buy",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0012,
        "multiple": 17.1,
        "state": "THIN",
        "reason": "buy: 5 deployers < 6 required"
      },
      {
        "root": "counterparty",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "counterparty: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "predictor",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "predictor: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0072,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "cow: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 6,
        "deployers": 3,
        "baseline_share": 0.0513,
        "multiple": 0.4,
        "state": "BELOW",
        "reason": "robinhood: 0.4x over baseline < 6.0x required"
      },
      {
        "root": "singularity",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 42.7,
        "state": "THIN",
        "reason": "singularity: 5 deployers < 6 required"
      },
      {
        "root": "index",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0026,
        "multiple": 6.6,
        "state": "THIN",
        "reason": "index: 5 deployers < 6 required"
      },
      {
        "root": "prd",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 3.6,
        "state": "BELOW",
        "reason": "prd: 3.6x over baseline < 6.0x required"
      },
      {
        "root": "ctr",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 3.5,
        "state": "BELOW",
        "reason": "ctr: 3.5x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0056,
        "multiple": 3,
        "state": "BELOW",
        "reason": "aero: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "nft: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "santa",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 34.1,
        "state": "THIN",
        "reason": "santa: 4 launches < 5 required"
      },
      {
        "root": "staked",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0069,
        "multiple": 2,
        "state": "BELOW",
        "reason": "staked: 2.0x over baseline < 6.0x required"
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
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "positions: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "adam",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.6,
        "state": "THIN",
        "reason": "adam: 3 launches < 5 required"
      },
      {
        "root": "artcoin",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.6,
        "state": "THIN",
        "reason": "artcoin: 3 launches < 5 required"
      },
      {
        "root": "bah",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.6,
        "state": "THIN",
        "reason": "bah: 3 launches < 5 required"
      },
      {
        "root": "cardone",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.6,
        "state": "THIN",
        "reason": "cardone: 3 launches < 5 required"
      },
      {
        "root": "gary",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.6,
        "state": "THIN",
        "reason": "gary: 3 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 25.6,
        "state": "THIN",
        "reason": "ghood: 3 launches < 5 required"
      },
      {
        "root": "hold",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.6,
        "state": "THIN",
        "reason": "hold: 3 launches < 5 required"
      },
      {
        "root": "inumortal",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.6,
        "state": "THIN",
        "reason": "inumortal: 3 launches < 5 required"
      },
      {
        "root": "term",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.6,
        "state": "THIN",
        "reason": "term: 3 launches < 5 required"
      },
      {
        "root": "si",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0019,
        "multiple": 5.4,
        "state": "BELOW",
        "reason": "si: 5.4x over baseline < 6.0x required"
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
        "root": "alandale",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0032,
        "multiple": 3.2,
        "state": "BELOW",
        "reason": "alandale: 3.2x over baseline < 6.0x required"
      },
      {
        "root": "reward",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0037,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "reward: 2.8x over baseline < 6.0x required"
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
        "root": "amm",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0062,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "amm: 1.7x over baseline < 6.0x required"
      }
    ],
    "recent": [
      {
        "address": "0x29f2cad01632be73e89113fed6200f2c1ad31e18",
        "name": "SKYNET",
        "symbol": "SKYNET",
        "deployer": "0x79b069112df103f28be2012a52ecef0f4a5106f2",
        "block": 142945359,
        "ts": "2026-12-20T23:59:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcdac8e041af3e197bbea958c8a6664e635c87777",
        "name": "Justice For The Child",
        "symbol": "JUSTICE",
        "deployer": "0xb66a0d760090a9389b77a9b2726f797ab718e21b",
        "block": 142945013,
        "ts": "2026-12-20T23:59:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcbd2fd7151eb3cb27faef2d45acfe22fed6e58c5",
        "name": "Glass Knights",
        "symbol": "GKS",
        "deployer": "0x834def75ac8f36659239b850ac4bf404e9bb0c30",
        "block": 142944715,
        "ts": "2026-12-20T23:58:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x416d0c4b431cfa33b4a4974e3dfc9f5089137148",
        "name": "ARROWFARM",
        "symbol": "ARROWFARM",
        "deployer": "0x6d11e1a6bdcc974ebe1ca73cc2c1ea3fde624370",
        "block": 142944658,
        "ts": "2026-12-20T23:58:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x16e04ebc78959b28e61cff37c91ce511faf4d817",
        "name": "EIM1",
        "symbol": "DAUGHTER",
        "deployer": "0x6843fda9555a213c7cf28ac3c3ace66857a8a36f",
        "block": 142944606,
        "ts": "2026-12-20T23:58:15.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8abad235ed079d8ab726fd07047832a1cec735d8",
        "name": "QR Language Model",
        "symbol": "QLM",
        "deployer": "0xf160158c11a1999fec8faaa1a224ae83c78841df",
        "block": 142944514,
        "ts": "2026-12-20T23:58:04.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x14fd38cd092c597841b9627ae82be2f54b677777",
        "name": "Monchy",
        "symbol": "MONCHY",
        "deployer": "0xa72d384419e08b0eeb43d96c73ba62b627de39a7",
        "block": 142944506,
        "ts": "2026-12-20T23:58:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc7d23f8f5f7702e70a1356473313955f7469a15b",
        "name": "Blox Brokers",
        "symbol": "BLOX",
        "deployer": "0x7d256df87ce7d803b464af34a82f5fe54437ecd8",
        "block": 142944406,
        "ts": "2026-12-20T23:57:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8d38fb05380411c72d6615fdd10d71382bc517c1",
        "name": "EIM1",
        "symbol": "DAUGHTER",
        "deployer": "0x44d857eea1cde230381b144392ac9c8774b8db65",
        "block": 142944391,
        "ts": "2026-12-20T23:57:50.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8833533c01c113d79a5b505f9e405c08f3860469",
        "name": "daughter",
        "symbol": "daughter",
        "deployer": "0xd97fce3ff70aa98560100542e3a76c9402f9181b",
        "block": 142944389,
        "ts": "2026-12-20T23:57:50.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8341b47d3cc2079cfd65a5d89d5431a7ec031e18",
        "name": "son",
        "symbol": "SON",
        "deployer": "0xdf2237114d595e0bf4d35cbcdebcdf43c55c4669",
        "block": 142944284,
        "ts": "2026-12-20T23:57:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb7b51747c7ed146db0ddff4fd8f205b593bda02a",
        "name": "DreamilioMaker",
        "symbol": "DREAMILIO",
        "deployer": "0xc0095634e636c2eb99e034bdf0981225ad66fc3b",
        "block": 142943956,
        "ts": "2026-12-20T23:56:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf5fa3597a782e50e7dda821e8b3759188b8830cd",
        "name": "GLAZMEDADDY",
        "symbol": "GLAZDY",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 142943953,
        "ts": "2026-12-20T23:56:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb7f2a6c577328909ff955a5023c481c8c57d2422",
        "name": "EIM1",
        "symbol": "DAUGHTER",
        "deployer": "0x840fb4824babf71987ed3dfb7c4a3264f7f89b74",
        "block": 142943617,
        "ts": "2026-12-20T23:56:17.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x15eb6f9ace575a1e89e0af156124521ddb040abb",
        "name": "VEGAS Kings - Chillionaires",
        "symbol": "VEGAS Kings",
        "deployer": "0x52f02844b2a02b45a12d16b93585fa75fe985329",
        "block": 142943473,
        "ts": "2026-12-20T23:56:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xde770c84fe66e063336b31737cfe9790f18c4087",
        "name": "Spark Savings USDG",
        "symbol": "spUSDG",
        "deployer": "0xb00de1f099833cd544eac75212b1928db1aa771a",
        "block": 142943335,
        "ts": "2026-12-20T23:55:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd04d8f42f5a0d04b77f7806171400839f9701f9a",
        "name": "Chrome Squirrel",
        "symbol": "CHRM",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 142943239,
        "ts": "2026-12-20T23:55:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8caf410bd6b43af886d7dd8edba98e4e67e8b804",
        "name": "SixM",
        "symbol": "SIXM",
        "deployer": "0x1686e6db4c5fffe7ce6f11d8b6a632a323ad05ca",
        "block": 142943234,
        "ts": "2026-12-20T23:55:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6503debe872eedc5401ef2dfa487b5b3bc8aa33e",
        "name": "daughter",
        "symbol": "daughter",
        "deployer": "0xbad3967aab333022c9edc24b37c6ede0b65aca1b",
        "block": 142943026,
        "ts": "2026-12-20T23:55:08.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x644aeca2ce7aa7d3a91838ddad0b9189eab298e3",
        "name": "Hushkey",
        "symbol": "HUSH",
        "deployer": "0x05a24bb3bf245d63b94281a34d51af8dae1ebfc4",
        "block": 142942776,
        "ts": "2026-12-20T23:54:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbb304cf657413611f8bf5b8a3e9cb7df1a961e18",
        "name": "AIpocalypse",
        "symbol": "AIPOCALYPSE",
        "deployer": "0x75310724d63bc9e0eb63e6edb46b4e1ee4929839",
        "block": 142942174,
        "ts": "2026-12-20T23:53:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd711c18b7472fd52a3d2194a2a3413f9ea067777",
        "name": "VANICE TOKEN",
        "symbol": "VVV",
        "deployer": "0xbe969c5bc42f1e30814fbde46538451791e40187",
        "block": 142942144,
        "ts": "2026-12-20T23:53:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe074323e9ea8d364da2cd771a2b0253a7c611e18",
        "name": "Hashroot",
        "symbol": "HASHROOT",
        "deployer": "0xc56819b1efc949171ce490284d81954550fefd2a",
        "block": 142941976,
        "ts": "2026-12-20T23:53:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x396b6c66751df020c969cf2cc6da22038a58aea4",
        "name": "QR Language Model",
        "symbol": "QLM",
        "deployer": "0xb7f3c16f45fff2541834d07f7d3b31b73f47becf",
        "block": 142941678,
        "ts": "2026-12-20T23:52:29.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xf40aff59a366db23deb2528a480014d306bbc107",
        "name": "Sylva",
        "symbol": "SYLVA",
        "deployer": "0x8c83202a8060de6c4738fb511b83016c889bc720",
        "block": 142941590,
        "ts": "2026-12-20T23:52:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xade2c3e84214caf54dc1f0cf66fbe0e56dbf1e18",
        "name": "LEGACY",
        "symbol": "LEGACY",
        "deployer": "0xdf2237114d595e0bf4d35cbcdebcdf43c55c4669",
        "block": 142941503,
        "ts": "2026-12-20T23:52:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5bf5c3b5f5c29dbc647d2557cc22b00ed29f301c",
        "name": "Lista USDG Stocks Vault",
        "symbol": "ListaUSDGStocks",
        "deployer": "0x91fc4ba20685339781888eca3e9e1c12d40f0e13",
        "block": 142941496,
        "ts": "2026-12-20T23:52:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6410f5eb84cd4f8e9986d092774e8b9f75e35924",
        "name": "Pepe",
        "symbol": "PEPE",
        "deployer": "0xb5eb80398779329523e2dac22470a9ac532b0168",
        "block": 142941477,
        "ts": "2026-12-20T23:52:03.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4c7762f31fe8301c8702abc820ffacaed3001e18",
        "name": "DAUGHTER AI",
        "symbol": "DAUGHTERAI",
        "deployer": "0x5da441739614ea06af94b48afb9a7af906d4132d",
        "block": 142941470,
        "ts": "2026-12-20T23:52:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdfcf88bd13835143b9c4392f6e09c602bbff078f",
        "name": "daughter",
        "symbol": "daughter",
        "deployer": "0x08102339bf4fe64199c10bacf91e1b41e8a13c62",
        "block": 142941220,
        "ts": "2026-12-20T23:51:31.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc6d537ca2c5c10ce313c2ad71e12c0658a3bdab2",
        "name": "QR Language Model",
        "symbol": "QLM",
        "deployer": "0x00393e6fa84a5957f12931b7b5c6eaca924838b3",
        "block": 142940892,
        "ts": "2026-12-20T23:50:54.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x5b20c9d06d759ad395e2d614ab3fbc86f317e13d",
        "name": "Chop RAETO",
        "symbol": "chRAETO",
        "deployer": "0xd61a612254ffb7c382b718a76624b2ef7aacd828",
        "block": 142940370,
        "ts": "2026-12-20T23:49:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x53ca4b5a6d348ca52920b8f6c1aee06c8f261e18",
        "name": "Embervane",
        "symbol": "EMBERVANE",
        "deployer": "0xdf2237114d595e0bf4d35cbcdebcdf43c55c4669",
        "block": 142940262,
        "ts": "2026-12-20T23:49:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc739eb48526059abcc7da67bceb467af47e9848d",
        "name": "Aerodrome",
        "symbol": "AERO",
        "deployer": "0xb5eb80398779329523e2dac22470a9ac532b0168",
        "block": 142940261,
        "ts": "2026-12-20T23:49:45.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x2087e1c72e912b143c5f537fccb5f88ffaf47ddf",
        "name": "Santa Claude",
        "symbol": "SCLAUDE",
        "deployer": "0x4040053cc2f3bcb8eee4cc2df078319a4d38f3ad",
        "block": 142940134,
        "ts": "2026-12-20T23:49:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8c37564ce607001bb56b8d635f0312dc14271e18",
        "name": "CATGPT",
        "symbol": "CATGPT",
        "deployer": "0x79b069112df103f28be2012a52ecef0f4a5106f2",
        "block": 142939996,
        "ts": "2026-12-20T23:49:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xde4e40bbfce21f92c75d5f437cd5534083d67049",
        "name": "QR Language Model",
        "symbol": "QLM",
        "deployer": "0x6fd58b83b618905965be819dda286c27a99e4058",
        "block": 142939878,
        "ts": "2026-12-20T23:49:03.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x436b25faad4796ff98d57a513d1287fab44bd7f6",
        "name": "LayerQ",
        "symbol": "LAYQ",
        "deployer": "0x5be8172e1d97c3860c5fe3e932dacc55206d6bd0",
        "block": 142939634,
        "ts": "2026-12-20T23:48:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x778e4702e285d94ef0f32fbf5ed0ac455aec1b30",
        "name": "BUCK_USDG",
        "symbol": "BUCK_USDG",
        "deployer": "0x0a795d67adf71dc9cf558fc0608815ec4d69f2f6",
        "block": 142939380,
        "ts": "2026-12-20T23:48:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3d78de6fbc28489a4ca61e411e1baa82124ee7c0",
        "name": "HAAS_USDG",
        "symbol": "HAAS_USDG",
        "deployer": "0x0a795d67adf71dc9cf558fc0608815ec4d69f2f6",
        "block": 142939380,
        "ts": "2026-12-20T23:48:07.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
