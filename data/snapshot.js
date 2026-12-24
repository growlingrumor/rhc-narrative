/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-24T14:46:42.000Z",
    "opened_at": "2026-12-24T13:46:42.000Z",
    "window_hours": 1,
    "head_block": 145708576,
    "start_block": 145675690,
    "blocks_scanned": 32886,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 386,
    "unnamed_contracts": 0,
    "via_factory": 360,
    "no_receipt": 0,
    "candidates": 386,
    "mint_events": 18527,
    "deployers": 225,
    "roots": 522,
    "cleared_multiple": 351,
    "failed_gates": 351,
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
        "root": "robinhood",
        "launches": 24,
        "deployers": 15,
        "baseline_share": 0.0513,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "robinhood: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 17,
        "deployers": 16,
        "baseline_share": 0.0509,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "uniswap: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 16,
        "deployers": 10,
        "baseline_share": 0.0203,
        "multiple": 2,
        "state": "BELOW",
        "reason": "usdg: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 13,
        "deployers": 13,
        "baseline_share": 0.0424,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "uni: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 12,
        "deployers": 5,
        "baseline_share": 0.0056,
        "multiple": 5.6,
        "state": "BELOW",
        "reason": "aero: 5.6x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 12,
        "deployers": 4,
        "baseline_share": 0.0072,
        "multiple": 4.3,
        "state": "BELOW",
        "reason": "cow: 4.3x over baseline < 6.0x required"
      },
      {
        "root": "counterparty",
        "launches": 10,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 4.7,
        "state": "BELOW",
        "reason": "counterparty: 4.7x over baseline < 6.0x required"
      },
      {
        "root": "predictor",
        "launches": 10,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 4.7,
        "state": "BELOW",
        "reason": "predictor: 4.7x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 10,
        "deployers": 7,
        "baseline_share": 0.0201,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "nft: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "honke",
        "launches": 9,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 58.3,
        "state": "THIN",
        "reason": "honke: 3 deployers < 6 required"
      },
      {
        "root": "prd",
        "launches": 9,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 4.9,
        "state": "BELOW",
        "reason": "prd: 4.9x over baseline < 6.0x required"
      },
      {
        "root": "ctr",
        "launches": 9,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 4.8,
        "state": "BELOW",
        "reason": "ctr: 4.8x over baseline < 6.0x required"
      },
      {
        "root": "ca",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 38.9,
        "state": "THIN",
        "reason": "ca: 1 deployers < 6 required"
      },
      {
        "root": "drop",
        "launches": 6,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 38.9,
        "state": "THIN",
        "reason": "drop: 3 deployers < 6 required"
      },
      {
        "root": "rh",
        "launches": 6,
        "deployers": 4,
        "baseline_share": 0.0036,
        "multiple": 4.3,
        "state": "BELOW",
        "reason": "rh: 4.3x over baseline < 6.0x required"
      },
      {
        "root": "reward",
        "launches": 6,
        "deployers": 4,
        "baseline_share": 0.0037,
        "multiple": 4.2,
        "state": "BELOW",
        "reason": "reward: 4.2x over baseline < 6.0x required"
      },
      {
        "root": "fund",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0029,
        "multiple": 4.5,
        "state": "BELOW",
        "reason": "fund: 4.5x over baseline < 6.0x required"
      },
      {
        "root": "credit",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0046,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "credit: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "christmas",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 25.9,
        "state": "THIN",
        "reason": "christmas: 4 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 25.9,
        "state": "THIN",
        "reason": "ghood: 4 launches < 5 required"
      },
      {
        "root": "compute",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0023,
        "multiple": 4.5,
        "state": "BELOW",
        "reason": "compute: 4.5x over baseline < 6.0x required"
      },
      {
        "root": "brownfi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 4.1,
        "state": "BELOW",
        "reason": "brownfi: 4.1x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0027,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "bf: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "trust",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0036,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "trust: 2.9x over baseline < 6.0x required"
      },
      {
        "root": "hood",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0108,
        "multiple": 1,
        "state": "BELOW",
        "reason": "hood: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "benis",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.4,
        "state": "THIN",
        "reason": "benis: 3 launches < 5 required"
      },
      {
        "root": "bit",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.4,
        "state": "THIN",
        "reason": "bit: 3 launches < 5 required"
      },
      {
        "root": "christ",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.4,
        "state": "THIN",
        "reason": "christ: 3 launches < 5 required"
      },
      {
        "root": "gmi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.4,
        "state": "THIN",
        "reason": "gmi: 3 launches < 5 required"
      },
      {
        "root": "pegion",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.4,
        "state": "THIN",
        "reason": "pegion: 3 launches < 5 required"
      },
      {
        "root": "scaley",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.4,
        "state": "THIN",
        "reason": "scaley: 3 launches < 5 required"
      },
      {
        "root": "tree",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.4,
        "state": "THIN",
        "reason": "tree: 3 launches < 5 required"
      },
      {
        "root": "zeal",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.4,
        "state": "THIN",
        "reason": "zeal: 3 launches < 5 required"
      },
      {
        "root": "cosmic",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 15.5,
        "state": "THIN",
        "reason": "cosmic: 3 launches < 5 required"
      },
      {
        "root": "meridian",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.001,
        "multiple": 7.8,
        "state": "THIN",
        "reason": "meridian: 3 launches < 5 required"
      },
      {
        "root": "short",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.001,
        "multiple": 7.8,
        "state": "THIN",
        "reason": "short: 3 launches < 5 required"
      },
      {
        "root": "spdr",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0018,
        "multiple": 4.3,
        "state": "BELOW",
        "reason": "spdr: 4.3x over baseline < 6.0x required"
      },
      {
        "root": "justice",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0022,
        "multiple": 3.5,
        "state": "BELOW",
        "reason": "justice: 3.5x over baseline < 6.0x required"
      },
      {
        "root": "pixel",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0022,
        "multiple": 3.5,
        "state": "BELOW",
        "reason": "pixel: 3.5x over baseline < 6.0x required"
      },
      {
        "root": "layerbank",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0053,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "layerbank: 1.5x over baseline < 6.0x required"
      }
    ],
    "recent": [
      {
        "address": "0x55b70223f04e675986df7fbf9da466e0c19ab936",
        "name": "Stockmon Grub Egg",
        "symbol": "GRUBEGG",
        "deployer": "0xd3a84e38a867db3e37ffb6869c081b7182402fc7",
        "block": 145708573,
        "ts": "2026-12-24T14:46:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc03d95eb930594d26c7b67bdeb08bd6e2fa37777",
        "name": "Merry Trenchmas",
        "symbol": "TRENCHMAS",
        "deployer": "0xfe2cb6b8c284d632390268d8007873ac5865db0b",
        "block": 145708486,
        "ts": "2026-12-24T14:46:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2226d9c5da57ffc480a2ef0346afc3198fad50fe",
        "name": "Flock Lend Borrowable",
        "symbol": "bFLOCK",
        "deployer": "0x669aa1c9d2f59c9715aa279618ae10d7c21911dd",
        "block": 145708074,
        "ts": "2026-12-24T14:45:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8281c5b4658a5ef2cb14d6d12c5ac4b0381604a2",
        "name": "Flock Lend Borrowable",
        "symbol": "bFLOCK",
        "deployer": "0x669aa1c9d2f59c9715aa279618ae10d7c21911dd",
        "block": 145708074,
        "ts": "2026-12-24T14:45:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2702d9300cb3c6f541a928c540f7076c9defdc08",
        "name": "Veyrin",
        "symbol": "VEYRIN",
        "deployer": "0xae659ef13f607910e0e4553c3019f6e96d3e8d70",
        "block": 145708025,
        "ts": "2026-12-24T14:45:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8f0157155af4fd4c40b89796fafef0c1cafe9677",
        "name": "JustWIF",
        "symbol": "WIF",
        "deployer": "0xc564abbaac529c3961c36fc536841962d1e9f9ef",
        "block": 145707630,
        "ts": "2026-12-24T14:45:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb2a5ccfd2df672e97ff1107e465bfbc392ba2d8e",
        "name": "Aetheryn V3",
        "symbol": "AETH3",
        "deployer": "0xd3a84e38a867db3e37ffb6869c081b7182402fc7",
        "block": 145707591,
        "ts": "2026-12-24T14:45:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbcfa7438208f67d8be9e8af08fc31d3fcdba8bd3",
        "name": "Pixel Hoodies",
        "symbol": "Pixel Hoodies",
        "deployer": "0xabe535b1d2b9832c5edec61dcb30429590a6e8e2",
        "block": 145707573,
        "ts": "2026-12-24T14:45:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x658fde4b9dd0c06b13006b87c4a2b58da8398944",
        "name": "Candorcall",
        "symbol": "CANDORCALL",
        "deployer": "0x773caa9afca83bad7d3f76d837b0daa4cffc604a",
        "block": 145707205,
        "ts": "2026-12-24T14:44:22.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x15ca1bfc7fd9ef535def2887c69521789ead16b8",
        "name": "Oncra",
        "symbol": "ONCRA",
        "deployer": "0xc0c1c18f59fdfc7c2838386016214f6fa1179399",
        "block": 145707183,
        "ts": "2026-12-24T14:44:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6ddf52df4c25dc619c069ca59a2d4a89db2648ec",
        "name": "MARSLA",
        "symbol": "MARSLA",
        "deployer": "0x210c3ce17e858ac425ee9c5bf1651a7a59537036",
        "block": 145706655,
        "ts": "2026-12-24T14:43:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6a605d1e3d88e10515840ed8ae0879b281d61e18",
        "name": "McBot",
        "symbol": "MCBOT",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 145706482,
        "ts": "2026-12-24T14:43:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x43b07d15ce533bec5476d70c22a78a1b2b662155",
        "name": "Moderna • Robinhood Token",
        "symbol": "MRNA",
        "deployer": "0x48cca0b93a82b001e63f27fd55a74ec5bf5aadb0",
        "block": 145706434,
        "ts": "2026-12-24T14:43:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x91a1f0b4cdde38bb2d3a3042cb61b75597c6001c",
        "name": "Cloudflare 2x Short",
        "symbol": "NET2S",
        "deployer": "0x336173ab6aa51551acbc0534a27b804563f4f08d",
        "block": 145705868,
        "ts": "2026-12-24T14:42:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x110beb8bf02ac48556f23c1b2070069021906723",
        "name": "Cosmic Christmas Tree",
        "symbol": "TREE",
        "deployer": "0x5e97224b6a17c6b21b31b4e707292579b5d33b5c",
        "block": 145705734,
        "ts": "2026-12-24T14:41:50.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x0ad9dfe12383186ee039de9300003da3858c3b53",
        "name": "SI Domination",
        "symbol": "SI",
        "deployer": "0xf6b056136eba6d48e4a9aedb808dddca53bede2e",
        "block": 145705636,
        "ts": "2026-12-24T14:41:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1609d544903e177f9ecec016499890cec9d61b24",
        "name": "Hermit Crabs",
        "symbol": "CRABS",
        "deployer": "0x73d30ba3dc4ffd17c28cc2d75d12e50df98f29cf",
        "block": 145705506,
        "ts": "2026-12-24T14:41:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x81573081845e90d80ec927798d298ee105317777",
        "name": "Useful Coin",
        "symbol": "USEFUL",
        "deployer": "0x498b1bee7a146a4d10514f2d8eb1201b447ad384",
        "block": 145705474,
        "ts": "2026-12-24T14:41:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe39df96c19108ef19886e3312fad309fb3768d7e",
        "name": "gHOOD Short Engine",
        "symbol": "gsHOOD-E",
        "deployer": "0x8f48fff41a76c02210e3a695d31f2b1a9b8139a4",
        "block": 145705334,
        "ts": "2026-12-24T14:41:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1aa89c4ab9884cb65b759a3cc3a1690744d687a6",
        "name": "Liquid Wrapped veTOPAZ",
        "symbol": "xTOPAZ",
        "deployer": "0xbe9306ddf2c0ddd69227adb2c7e7ef4d0b5697d5",
        "block": 145705321,
        "ts": "2026-12-24T14:41:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8319a5612db00a98927b60bdbf912319d69a7777",
        "name": "🐸 Moon Frog",
        "symbol": "MFRG",
        "deployer": "0x7485fbfd99993dab4c9964f53791e40d14253c97",
        "block": 145705251,
        "ts": "2026-12-24T14:41:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x08898dc3f5459890bb7dd06a0d18ae54805440f7",
        "name": "Chip Rotation Test",
        "symbol": "FV5",
        "deployer": "0xfaecaf26f6f0db066bc470f7d07d0b9d27c8b689",
        "block": 145705220,
        "ts": "2026-12-24T14:40:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x522bf4b5c9280bb6bb719f2ce7f514dd63c8c0c5",
        "name": "Topaz CL Position",
        "symbol": "TOPAZ-CL-POS",
        "deployer": "0xe61916343d98ca9ca76c7133aecf20500e426a49",
        "block": 145704687,
        "ts": "2026-12-24T14:40:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9daad710108999f880ab590c08a92c7678cb17c7",
        "name": "Angels - Premium Edition",
        "symbol": "AngelsPremium",
        "deployer": "0xd1a20d649cf3192221f9d57d306ac317d89b5700",
        "block": 145704634,
        "ts": "2026-12-24T14:40:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2cbd1272980269f633f0e99edc741c3f8c0b9f92",
        "name": "CCFF00 MOISSANITES",
        "symbol": "CCFF00MOSS",
        "deployer": "0xd1a20d649cf3192221f9d57d306ac317d89b5700",
        "block": 145704633,
        "ts": "2026-12-24T14:40:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb10a0e45388049c89f4f379c2c41920161935b50",
        "name": "Giftlatch",
        "symbol": "GIFTLATCH",
        "deployer": "0xcfda74ae77a0a9e4f672b2504238a573d8b24fab",
        "block": 145704443,
        "ts": "2026-12-24T14:39:40.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x5624b9bb574645e1dcd7d75508ac7a5c22c44532",
        "name": "Cosmic Christmas Tree",
        "symbol": "TREE",
        "deployer": "0x6dea994907c902bdf51843be93ab66ce2515c0a5",
        "block": 145704274,
        "ts": "2026-12-24T14:39:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xff080c8ce2e5feadaca0da81314ae59d232d4afd",
        "name": "Micron Technology • Robinhood Token",
        "symbol": "MU",
        "deployer": "0x66cb0257e17a70f3dd47bd640e120d435ff4f1dc",
        "block": 145704175,
        "ts": "2026-12-24T14:39:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3bf684708a1bc87394e461352beb337e953b7777",
        "name": "bit",
        "symbol": "BIT",
        "deployer": "0x25da4ae7f2abc5294466ae537c53c2eeab2073a6",
        "block": 145703867,
        "ts": "2026-12-24T14:38:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x94ac19971116805d9154f8edc3345a82dd687777",
        "name": "Justice For Dudinka",
        "symbol": "DUDINKA",
        "deployer": "0xa7ba884561771e707f7f29bd5388b77f1e470daf",
        "block": 145703798,
        "ts": "2026-12-24T14:38:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x716e64da089fffcd905c8047459dc166d6d47777",
        "name": "Cosmic Christmas Tree",
        "symbol": "TREE",
        "deployer": "0x1b4ebe73585b94578dc055c6ac7e89333fdadcf7",
        "block": 145703721,
        "ts": "2026-12-24T14:38:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x770582c12e4c6fcf05804d388c65599fe7b5185f",
        "name": "Rudolph the Reindeer",
        "symbol": "RUDOLPH",
        "deployer": "0xe4fa47f4859ad68396f588f574ae40b7481ba8b2",
        "block": 145703601,
        "ts": "2026-12-24T14:38:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8134fe7d4e65ad7846a65a942a9cc3002c011dff",
        "name": "KYRO H200 Compute Credit",
        "symbol": "KYRO",
        "deployer": "0x3a750bc89c2325253f132f26dbfa891788416af4",
        "block": 145703582,
        "ts": "2026-12-24T14:38:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x90dc0a479961c50bd7421ff1c9fbb4e96b222f94",
        "name": "Predictor-67255cf1",
        "symbol": "PRD-67255cf1",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 145703489,
        "ts": "2026-12-24T14:38:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x14c7f10bb1580feea74c0bb0a20e413323e3eafd",
        "name": "Counterparty-67255cf1",
        "symbol": "CTR-67255cf1",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 145703489,
        "ts": "2026-12-24T14:38:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdd89909848faa18982df57cc4bea1b0e95d86a6d",
        "name": "Sumptus",
        "symbol": "SUMP",
        "deployer": "0x29979f2508ae24830e53bb879360531977ed4b7f",
        "block": 145703454,
        "ts": "2026-12-24T14:37:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1e82314a82489d93ed11746384f0512085a2ad58",
        "name": "SANTACLAWS",
        "symbol": "SANTACLAWS",
        "deployer": "0x98b887f64335bce31cc24f76b2a5c9439974b0c5",
        "block": 145703438,
        "ts": "2026-12-24T14:37:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2868434694333789f82f66803a137e166c1aeb6c",
        "name": "UNIDEX",
        "symbol": "UNIDEX",
        "deployer": "0x4bfa0840fb21fff060c44e42fa74d285d0b5bb10",
        "block": 145703215,
        "ts": "2026-12-24T14:37:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe4a9698779d0cddb32a9b8893db4d0568aa29768",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x8bd148f14556262d3871d42355124693b208cea0",
        "block": 145703199,
        "ts": "2026-12-24T14:37:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf58fe75664f107cb25361109c5ff5f699505c719",
        "name": "Wrapped USA Rare Earth • Robinhood Token",
        "symbol": "wUSAR",
        "deployer": "0x772890c605342bcd69fc712ac242674156195028",
        "block": 145703189,
        "ts": "2026-12-24T14:37:32.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
