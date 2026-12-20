/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-20T07:24:33.000Z",
    "opened_at": "2026-12-20T06:24:33.000Z",
    "window_hours": 1,
    "head_block": 142458522,
    "start_block": 142431264,
    "blocks_scanned": 27258,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 176,
    "unnamed_contracts": 4,
    "via_factory": 167,
    "no_receipt": 0,
    "candidates": 180,
    "mint_events": 6003,
    "deployers": 122,
    "roots": 268,
    "cleared_multiple": 185,
    "failed_gates": 185,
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
        "launches": 18,
        "deployers": 13,
        "baseline_share": 0.0509,
        "multiple": 2,
        "state": "BELOW",
        "reason": "uniswap: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 12,
        "deployers": 9,
        "baseline_share": 0.0424,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "uni: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0203,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "usdg: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0513,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "robinhood: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "ghood",
        "launches": 5,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 71,
        "state": "THIN",
        "reason": "ghood: 3 deployers < 6 required"
      },
      {
        "root": "instar",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 71,
        "state": "THIN",
        "reason": "instar: 4 deployers < 6 required"
      },
      {
        "root": "positions",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0167,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "positions: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "doom",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 56.8,
        "state": "THIN",
        "reason": "doom: 4 launches < 5 required"
      },
      {
        "root": "poop",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 56.8,
        "state": "THIN",
        "reason": "poop: 4 launches < 5 required"
      },
      {
        "root": "poopcoin",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 56.8,
        "state": "THIN",
        "reason": "poopcoin: 4 launches < 5 required"
      },
      {
        "root": "victor",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 56.8,
        "state": "THIN",
        "reason": "victor: 4 launches < 5 required"
      },
      {
        "root": "von",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 56.8,
        "state": "THIN",
        "reason": "von: 4 launches < 5 required"
      },
      {
        "root": "cow",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0072,
        "multiple": 3.2,
        "state": "BELOW",
        "reason": "cow: 3.2x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.013,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "cat: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "growblocks",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 42.6,
        "state": "THIN",
        "reason": "growblocks: 3 launches < 5 required"
      },
      {
        "root": "vault",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0024,
        "multiple": 7.1,
        "state": "THIN",
        "reason": "vault: 3 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0025,
        "multiple": 6.8,
        "state": "THIN",
        "reason": "brownfi: 3 launches < 5 required"
      },
      {
        "root": "bf",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0027,
        "multiple": 6.3,
        "state": "THIN",
        "reason": "bf: 3 launches < 5 required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "weth: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0201,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "nft: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "acc",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 28.4,
        "state": "THIN",
        "reason": "acc: 2 launches < 5 required"
      },
      {
        "root": "blumi",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 28.4,
        "state": "THIN",
        "reason": "blumi: 2 launches < 5 required"
      },
      {
        "root": "blumiworld",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 28.4,
        "state": "THIN",
        "reason": "blumiworld: 2 launches < 5 required"
      },
      {
        "root": "cards",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 28.4,
        "state": "THIN",
        "reason": "cards: 2 launches < 5 required"
      },
      {
        "root": "chart",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 28.4,
        "state": "THIN",
        "reason": "chart: 2 launches < 5 required"
      },
      {
        "root": "dcty",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 28.4,
        "state": "THIN",
        "reason": "dcty: 2 launches < 5 required"
      },
      {
        "root": "engine",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 28.4,
        "state": "THIN",
        "reason": "engine: 2 launches < 5 required"
      },
      {
        "root": "gcat",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 28.4,
        "state": "THIN",
        "reason": "gcat: 2 launches < 5 required"
      },
      {
        "root": "pixels",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 28.4,
        "state": "THIN",
        "reason": "pixels: 2 launches < 5 required"
      },
      {
        "root": "rally",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 28.4,
        "state": "THIN",
        "reason": "rally: 2 launches < 5 required"
      },
      {
        "root": "rogue",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 28.4,
        "state": "THIN",
        "reason": "rogue: 2 launches < 5 required"
      },
      {
        "root": "rs",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 28.4,
        "state": "THIN",
        "reason": "rs: 2 launches < 5 required"
      },
      {
        "root": "syndicate",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 28.4,
        "state": "THIN",
        "reason": "syndicate: 2 launches < 5 required"
      },
      {
        "root": "short",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.001,
        "multiple": 11.4,
        "state": "THIN",
        "reason": "short: 2 launches < 5 required"
      },
      {
        "root": "quantum",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0014,
        "multiple": 8.1,
        "state": "THIN",
        "reason": "quantum: 2 launches < 5 required"
      },
      {
        "root": "reward",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0037,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "reward: 3.1x over baseline < 6.0x required"
      },
      {
        "root": "slvr",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0041,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "slvr: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "pos",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0044,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "pos: 2.6x over baseline < 6.0x required"
      },
      {
        "root": "pangea",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0046,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "pangea: 2.5x over baseline < 6.0x required"
      },
      {
        "root": "prd",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "prd: 2.4x over baseline < 6.0x required"
      }
    ],
    "recent": [
      {
        "address": "0x552838311349b7f4a6905bb0f669dde1fd35d222",
        "name": "Tevuka",
        "symbol": "TEVUKA",
        "deployer": "0x69d735ccae50334d3f5c4b13e2522da0e7a29d1e",
        "block": 142458503,
        "ts": "2026-12-20T07:24:30.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x04edd3a92d7bd281ecedd75c3e0290f40f1dc34e",
        "name": "Turbo on Robinhood",
        "symbol": "TURBO",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 142458430,
        "ts": "2026-12-20T07:24:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x13df223c80057511d6ef81a2e03bc1507fe93db6",
        "name": "QuantumRadar",
        "symbol": "QR",
        "deployer": "0xa6e64f750d52c477757b5dbf5709ee71ef9c521b",
        "block": 142458002,
        "ts": "2026-12-20T07:23:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4d3f37a965b21ab4122e92dd41d2693e742c883b",
        "name": "Ripe DAO Governance Token",
        "symbol": "RIPE",
        "deployer": "0xf4c2d216e524ba89c02fdbe96dd2db0a9568bbec",
        "block": 142457873,
        "ts": "2026-12-20T07:23:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf43b5c8646de16bfc5315a716c2056f399cec757",
        "name": "CatGPT",
        "symbol": "CGPT",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 142457847,
        "ts": "2026-12-20T07:23:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5ff3638b272d7ba005559fa0b234b57a4af16ff6",
        "name": "Kaizoku Zero",
        "symbol": "KZ",
        "deployer": "0x59abd5935079490f06496070464501d6483de250",
        "block": 142457170,
        "ts": "2026-12-20T07:21:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc9ae95bd1a5d8e25759066e8a2daf4e46ceeea85",
        "name": "MarsCoin",
        "symbol": "MARS",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 142456830,
        "ts": "2026-12-20T07:20:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf8e0ab443098c0738489b5baffbd32a1341f2289",
        "name": "Borro USDG",
        "symbol": "bUSDG",
        "deployer": "0x3a17bfff7c6fb05f8c49d3d7181849e531026896",
        "block": 142456532,
        "ts": "2026-12-20T07:20:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x73060475c2d3acb10cba2c3195a2fa7f12047777",
        "name": "Doginpain",
        "symbol": "DIP",
        "deployer": "0xea5c98a6164850f6ace669bd753de6928881b65e",
        "block": 142456530,
        "ts": "2026-12-20T07:20:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf308f145766c1e2135d3db43c9f9a8a6005bf5a8",
        "name": "Victor von Doom",
        "symbol": "VDOOM",
        "deployer": "0xa36a18a277665064e044c833e814253a9efa1299",
        "block": 142456135,
        "ts": "2026-12-20T07:19:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfffe43344bebd802e5b66fe7446a9d684329f18b",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x2ba25d60aa6be7d22249ddac3ab35c8fe9b5ea2c",
        "block": 142456102,
        "ts": "2026-12-20T07:19:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa2152b0328a64a41144649ecd6a6f51176d7fb7d",
        "name": "COVID19 variant PJ21",
        "symbol": "PERIJOVE",
        "deployer": "0x64a06505c1cb83d5ea00d8becab8f1ace2b25600",
        "block": 142455792,
        "ts": "2026-12-20T07:18:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3e761e78f304032250f6738d2a24eae0944bf274",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xf73c0ff40ceadaf71d59ede0137e62221181de9a",
        "block": 142455416,
        "ts": "2026-12-20T07:17:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0bf85d7dfa0de5d4ba8776bf848f187b53276bfc",
        "name": "Nami CL Positions",
        "symbol": "NAMI-CL-POS",
        "deployer": "0xec63e1999fff2ac4fb5c4c333aa76d24576d1e23",
        "block": 142455404,
        "ts": "2026-12-20T07:17:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6896b0f9b610e96468665e9263c52804cc819860",
        "name": "Banana Cat",
        "symbol": "NANA",
        "deployer": "0x2ba25d60aa6be7d22249ddac3ab35c8fe9b5ea2c",
        "block": 142455011,
        "ts": "2026-12-20T07:16:48.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x19e2b52fc1607786d0645e4ef21a2bd45ad71943",
        "name": "WEN_VLAD?",
        "symbol": "WEN",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 142454597,
        "ts": "2026-12-20T07:15:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x38a0d4d2d843ef42e8d213e3c3f840f7c46aa458",
        "name": "Pixels Hood Santa",
        "symbol": "PHS",
        "deployer": "0x8c0b16268bdd5f0dd62ca96eb396c4abe1202ea5",
        "block": 142454505,
        "ts": "2026-12-20T07:15:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd5b7d956c1686cd95416abfa84930d62060de80a",
        "name": "Instar",
        "symbol": "INSTAR",
        "deployer": "0x6f35f1791d351d6c63601373626cd52d82714717",
        "block": 142453434,
        "ts": "2026-12-20T07:13:01.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x1ca20e2e89fefa3c5fe630162fde1a2429b1a37d",
        "name": "Little Agents",
        "symbol": "LA",
        "deployer": "0x4bf7c86556c20012abe712b6d2790ac84da4ebab",
        "block": 142453248,
        "ts": "2026-12-20T07:12:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x06d42a8f4b0c9314409dbe728b8517856b320594",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xc38d1622dfd54ada580bbd6e421ef293ca10e0dd",
        "block": 142453157,
        "ts": "2026-12-20T07:12:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd4cbd9c0d67997c10ce0f48f19790e373fb9088a",
        "name": "Yodao",
        "symbol": "Yodao",
        "deployer": "0xc38d1622dfd54ada580bbd6e421ef293ca10e0dd",
        "block": 142453090,
        "ts": "2026-12-20T07:12:10.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x51a21bbd3554028774ac87b76c4efcc41bb8050f",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xf73c0ff40ceadaf71d59ede0137e62221181de9a",
        "block": 142453068,
        "ts": "2026-12-20T07:12:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb28576b714cb9e6ddb0f259d27405ac1294b5ab3",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xf73c0ff40ceadaf71d59ede0137e62221181de9a",
        "block": 142452869,
        "ts": "2026-12-20T07:11:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7505beddc1680ee9ca6f131f4d58d51322927777",
        "name": "Larpmas",
        "symbol": "LARPMAS",
        "deployer": "0x21853863aeec000ebfa52e46b366fdf2ac02ca6b",
        "block": 142452705,
        "ts": "2026-12-20T07:11:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x546f0500bd317db99bcba43398949e50d1b17c44",
        "name": "BTC",
        "symbol": "BTC",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 142452662,
        "ts": "2026-12-20T07:11:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdfc8f51992fd22db3c1730e2147287ef3a3482b7",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xf73c0ff40ceadaf71d59ede0137e62221181de9a",
        "block": 142452379,
        "ts": "2026-12-20T07:10:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd4f2b368d726a6c446c659cf6d78d848411546fc",
        "name": "Green Cat",
        "symbol": "GCAT",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 142452269,
        "ts": "2026-12-20T07:10:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8bf5fa59a05a4e313350463fec76a1f74fe063fd",
        "name": "HashBlokz",
        "symbol": "HASH",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 142452185,
        "ts": "2026-12-20T07:10:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaa1d12687f48603b9b989392dbd1d43f9ad0cd70",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x825f375987388d39a07304e3cb91b1db5188b10a",
        "block": 142451900,
        "ts": "2026-12-20T07:09:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5bc45c2ff9a1fa22fae4edb6770dd0f0d078a35d",
        "name": "Brok",
        "symbol": "BEOK",
        "deployer": "0x825f375987388d39a07304e3cb91b1db5188b10a",
        "block": 142451777,
        "ts": "2026-12-20T07:09:01.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x2708aebca02c3b13188543ed669fdd4b3d075f70",
        "name": "MovitOn Token",
        "symbol": "MVON",
        "deployer": "0x2858e8628327ab695bb751a328cfb3d5dfd762f4",
        "block": 142451405,
        "ts": "2026-12-20T07:08:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2406271410da4b3e56a70b154e5b25a3271b1742",
        "name": "Plooshies Apartments",
        "symbol": "APT",
        "deployer": "0x5c6d4559fd1326ad89e9231b22d0a24f21645c64",
        "block": 142451346,
        "ts": "2026-12-20T07:07:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x57bbd2eb8e32a86b8d4e7305e7aeb718408709b0",
        "name": "GROWBLOCKS RALLY Cards SEASON 3",
        "symbol": "GBRALLY3",
        "deployer": "0x62c749fcff5ab757ea3010a919d1ae0b30759650",
        "block": 142451066,
        "ts": "2026-12-20T07:07:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd56f96af60a7251216f594cdcaaf882dd49c01aa",
        "name": "Instar",
        "symbol": "INSTAR",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 142450917,
        "ts": "2026-12-20T07:06:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8825edff851f6fc8f0d91d3942c946910d38771b",
        "name": "BrownFi V3",
        "symbol": "BF-V3",
        "deployer": "0x059df16bdcf8a6bd20bb4814518ff6a2df3c7b11",
        "block": 142450000,
        "ts": "2026-12-20T07:04:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe8e3d7475ed74faf04420550b550f7426d89be9a",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x9eaff8f0cdd63d3cd9f39b3aa0616c696e963936",
        "block": 142449876,
        "ts": "2026-12-20T07:04:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4e55e436e812c3251fb9a6f2b096b292651d5107",
        "name": "Poopcoin",
        "symbol": "POOP",
        "deployer": "0x51a46ef2369bcb8633a8b7c23e78941a6a4ead01",
        "block": 142449754,
        "ts": "2026-12-20T07:04:12.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4533d55b88bb957cfd682cf4265e20e8a64f4479",
        "name": "BrownFi V3",
        "symbol": "BF-V3",
        "deployer": "0x8ff634ed12ca57b4712c0b1ebe304de83ac46c35",
        "block": 142449502,
        "ts": "2026-12-20T07:03:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x85a802a2e54c4141742a2cb85db7f382d1f8e2db",
        "name": "Poopcoin",
        "symbol": "POOP",
        "deployer": "0xf2b7c41e88da5796ddf5929c5b6cc68a03aca764",
        "block": 142449021,
        "ts": "2026-12-20T07:02:34.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x5f24fd0176c028bae0b424f1b91bc4384e3effcf",
        "name": "GTA VI",
        "symbol": "GTA6",
        "deployer": "0x9eaff8f0cdd63d3cd9f39b3aa0616c696e963936",
        "block": 142448771,
        "ts": "2026-12-20T07:02:00.000Z",
        "ts_exact": true,
        "direct": true
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
