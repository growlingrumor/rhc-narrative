/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-16T19:42:48.000Z",
    "opened_at": "2026-12-16T18:42:48.000Z",
    "window_hours": 1,
    "head_block": 139748595,
    "start_block": 139713439,
    "blocks_scanned": 35156,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 402,
    "unnamed_contracts": 9,
    "via_factory": 395,
    "no_receipt": 0,
    "candidates": 411,
    "mint_events": 11685,
    "deployers": 221,
    "roots": 524,
    "cleared_multiple": 359,
    "failed_gates": 356,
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
      "brok",
      "souljacoin-soulja"
    ],
    "top": {
      "root": "brok",
      "launches": 8,
      "deployers": 8,
      "baseline_share": 0.0004,
      "multiple": 49.8,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "brok",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 49.8,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "souljacoin",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 43.5,
        "state": "MERGED",
        "reason": "souljacoin + soulja co-occur 86%, merged to souljacoin-soulja"
      },
      {
        "root": "soulja",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 37.3,
        "state": "MERGED",
        "reason": "souljacoin + soulja co-occur 86%, merged to souljacoin-soulja"
      },
      {
        "root": "uniswap",
        "launches": 38,
        "deployers": 27,
        "baseline_share": 0.0509,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "uniswap: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 28,
        "deployers": 14,
        "baseline_share": 0.0513,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "robinhood: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 26,
        "deployers": 24,
        "baseline_share": 0.0424,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "uni: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 14,
        "deployers": 2,
        "baseline_share": 0.0072,
        "multiple": 4.8,
        "state": "BELOW",
        "reason": "cow: 4.8x over baseline < 6.0x required"
      },
      {
        "root": "game",
        "launches": 11,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 54.7,
        "state": "THIN",
        "reason": "game: 3 deployers < 6 required"
      },
      {
        "root": "ai",
        "launches": 11,
        "deployers": 9,
        "baseline_share": 0.0081,
        "multiple": 3.4,
        "state": "BELOW",
        "reason": "ai: 3.4x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0203,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "usdg: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "bond",
        "launches": 8,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 24.9,
        "state": "THIN",
        "reason": "bond: 1 deployers < 6 required"
      },
      {
        "root": "noah",
        "launches": 7,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 43.5,
        "state": "THIN",
        "reason": "noah: 5 deployers < 6 required"
      },
      {
        "root": "reward",
        "launches": 7,
        "deployers": 2,
        "baseline_share": 0.0037,
        "multiple": 4.7,
        "state": "BELOW",
        "reason": "reward: 4.7x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 7,
        "deployers": 4,
        "baseline_share": 0.0056,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "aero: 3.1x over baseline < 6.0x required"
      },
      {
        "root": "trynoah",
        "launches": 6,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 37.3,
        "state": "THIN",
        "reason": "trynoah: 4 deployers < 6 required"
      },
      {
        "root": "chop",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0041,
        "multiple": 3,
        "state": "BELOW",
        "reason": "chop: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0167,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "positions: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "nft: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "zoo",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 24.9,
        "state": "THIN",
        "reason": "zoo: 4 launches < 5 required"
      },
      {
        "root": "chan",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 19.9,
        "state": "THIN",
        "reason": "chan: 4 launches < 5 required"
      },
      {
        "root": "short",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.001,
        "multiple": 10,
        "state": "THIN",
        "reason": "short: 4 launches < 5 required"
      },
      {
        "root": "bull",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0014,
        "multiple": 7.1,
        "state": "THIN",
        "reason": "bull: 4 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 4,
        "state": "BELOW",
        "reason": "brownfi: 4.0x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0027,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "bf: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0058,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "dog: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "elon",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0065,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "elon: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "axera",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "axera: 3 launches < 5 required"
      },
      {
        "root": "crank",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "crank: 3 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "ghood: 3 launches < 5 required"
      },
      {
        "root": "greatest",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "greatest: 3 launches < 5 required"
      },
      {
        "root": "moneycoin",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "moneycoin: 3 launches < 5 required"
      },
      {
        "root": "python",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "python: 3 launches < 5 required"
      },
      {
        "root": "quota",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "quota: 3 launches < 5 required"
      },
      {
        "root": "ragnar",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "ragnar: 3 launches < 5 required"
      },
      {
        "root": "repo",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "repo: 3 launches < 5 required"
      },
      {
        "root": "repobit",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "repobit: 3 launches < 5 required"
      },
      {
        "root": "skynet",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "skynet: 3 launches < 5 required"
      },
      {
        "root": "twostrangers",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "twostrangers: 3 launches < 5 required"
      },
      {
        "root": "vi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "vi: 3 launches < 5 required"
      },
      {
        "root": "two",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0006,
        "multiple": 12.4,
        "state": "THIN",
        "reason": "two: 3 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xd38b22f89134ac7d6ffcaa10ac39d6fde7530087",
        "name": "Anti Inu",
        "symbol": "AI",
        "deployer": "0xb326902c4327d61e6c89e4944c3ef3d8a3194c0b",
        "block": 139748403,
        "ts": "2026-12-16T19:42:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x72e3bd8e11bf2b74147e8d2823f3a655e01d7521",
        "name": "BentoAI",
        "symbol": "BENTO",
        "deployer": "0x81a9a7f0ab33351e4f962c6ee9d0d1eb3888d83f",
        "block": 139747959,
        "ts": "2026-12-16T19:41:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8eaa013326334e04b19354277b8a0870be2abc9f",
        "name": "OFFICIAL TRUMP",
        "symbol": "TRUMP",
        "deployer": "0xd4426d1443ddaf10de239a65746b5e53a815c0a2",
        "block": 139747691,
        "ts": "2026-12-16T19:41:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3a0006cc896712242d8af01637de88307a85af21",
        "name": "Artificial Goodboi Intelligence",
        "symbol": "AGI",
        "deployer": "0x46f6c978fe5e88830fb35511417d7cac02dccaf2",
        "block": 139747600,
        "ts": "2026-12-16T19:41:07.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xf9cc31a37f9ccadc64604996d879cdf1aefd7777",
        "name": "BitBeanieBabies",
        "symbol": "BEANIE",
        "deployer": "0xa7ba884561771e707f7f29bd5388b77f1e470daf",
        "block": 139747375,
        "ts": "2026-12-16T19:40:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0128b427ef4846ea7f41a6be8c246417867c789f",
        "name": "Cow Aero Robinhood USDG-ANT",
        "symbol": "cowAeroRobinhoodUSDG-ANT",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 139747218,
        "ts": "2026-12-16T19:40:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x655cd7873faf768fc21606fb4446b26d2d3eeb57",
        "name": "Reward Cow Aero Robinhood USDG-ANT",
        "symbol": "rcowAeroRobinhoodUSDG-ANT",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 139747218,
        "ts": "2026-12-16T19:40:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd0601ce157db5bdc3162bbac2a2c8af5320d9eec",
        "name": "NVIDIA • Robinhood Token",
        "symbol": "NVDA",
        "deployer": "0x676d0de611b0ac8b95c4f4875eccbd0c0b54c230",
        "block": 139747176,
        "ts": "2026-12-16T19:40:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x40ede933f01fc18a9b032a2712c675b8c70f43aa",
        "name": "Crypto Pixel Punk",
        "symbol": "CPP",
        "deployer": "0x9b670a6299c32908a68187fbb2414db5b55e8e8c",
        "block": 139746387,
        "ts": "2026-12-16T19:39:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe460da1a77cae75eed8b355d05b6fcbfa4b2a360",
        "name": "Stonk Locker Position",
        "symbol": "SLP",
        "deployer": "0x27d14ae0972079e7c49003b3b04cb7e37474fd3c",
        "block": 139746367,
        "ts": "2026-12-16T19:39:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xac1d4ebaaf060d1309b74d6bef58aff07ad4a376",
        "name": "corp",
        "symbol": "437",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 139746318,
        "ts": "2026-12-16T19:38:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x86e39333439a79129f48ac1ab338a049a44f7777",
        "name": "Souljatoshi Nakaboyski",
        "symbol": "SOULJATOSH",
        "deployer": "0x1c87ee25fe450fe5cee754cd184fe427c1110709",
        "block": 139746016,
        "ts": "2026-12-16T19:38:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8271acf6d9517094b71a76cd838cd63356a9174f",
        "name": "Agen Inu",
        "symbol": "AI",
        "deployer": "0x9a0d8ff101589569c9c9308bb5aaff2e5ac57bbe",
        "block": 139745999,
        "ts": "2026-12-16T19:38:24.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x3b29e528d84bacb4020add8995f172870e7531eb",
        "name": "Souljacoin",
        "symbol": "SOULJA",
        "deployer": "0x8ba478b92c3d59cf603320c316cb8378683c974f",
        "block": 139745903,
        "ts": "2026-12-16T19:38:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5447596278f81252dc213372076246c4eab3eb70",
        "name": "Pentil coin",
        "symbol": "PENTIL",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 139745879,
        "ts": "2026-12-16T19:38:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9ceed531991d5c04c69a2497056c4b3e984bca4d",
        "name": "DoorDash • Robinhood Token",
        "symbol": "DASH",
        "deployer": "0x66cb0257e17a70f3dd47bd640e120d435ff4f1dc",
        "block": 139745835,
        "ts": "2026-12-16T19:38:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x13a731c7f7db35418772fb2fe2bf9d1630b77777",
        "name": "Hypergamblification",
        "symbol": "HYPERGAMBLE",
        "deployer": "0x1b4ebe73585b94578dc055c6ac7e89333fdadcf7",
        "block": 139745465,
        "ts": "2026-12-16T19:37:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x803b4ff6234224b14b89d97b859863d0c528b5a7",
        "name": "DIVIDEND_TRACKER",
        "symbol": "DIVIDEND_TRACKER",
        "deployer": "0x329ca263df30c3e506c39081403ec95d5942ece8",
        "block": 139745323,
        "ts": "2026-12-16T19:37:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd16150b80ca849bd94f274d1e9f6a89d05d7a8f9",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xea77807e67eb9cb67fb6511b2e6329edac02eae9",
        "block": 139745200,
        "ts": "2026-12-16T19:37:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x92c2bc72ea598d87b69c1d5c95edb131933bcaac",
        "name": "Titanclad",
        "symbol": "TCLAD",
        "deployer": "0x99753ecb7c80d0a609b21db41d15c625c466db75",
        "block": 139745026,
        "ts": "2026-12-16T19:36:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaa39ba193e756b26e84615c0786fc50265cb9209",
        "name": "Moire Agents",
        "symbol": "MOIRR",
        "deployer": "0x904cd553882d4e3aeefb596bc40ddcc3dbacef9f",
        "block": 139745003,
        "ts": "2026-12-16T19:36:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe1bd9f8b5b80debeee30626cc5a5296a22542007",
        "name": "tokenizednow",
        "symbol": "TKNOW",
        "deployer": "0xb43ed4513db1045c10a9be6a2f4e62299d46ce4a",
        "block": 139744779,
        "ts": "2026-12-16T19:36:19.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x0b8bc5f3c174f2cdca8f9a45eae3682bf2dba4d4",
        "name": "Pupsi",
        "symbol": "PUPSI",
        "deployer": "0xa7930634b0cff008f6e64576129878a3497d00bb",
        "block": 139744531,
        "ts": "2026-12-16T19:35:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x70da80a0f02d6464588ff09bd7fa24f25848048d",
        "name": "CHAIR",
        "symbol": "CHAIR",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 139744506,
        "ts": "2026-12-16T19:35:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x40388ba8d5dbcd0a8cca0ed93232b4b9a1c97777",
        "name": "Echo",
        "symbol": "ECHO",
        "deployer": "0xfe2cb6b8c284d632390268d8007873ac5865db0b",
        "block": 139744472,
        "ts": "2026-12-16T19:35:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5b513afd45809c56fbaa93889c6851a4f32143cb",
        "name": "Echo",
        "symbol": "Echo",
        "deployer": "0x067aa25f9652a6843eb13cf52ab1aef2014b55d9",
        "block": 139744390,
        "ts": "2026-12-16T19:35:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x261e9c081f51e299245babecf62ef0e5a86b6e82",
        "name": "LIGHT BULL",
        "symbol": "BLIQ",
        "deployer": "0xaff427e398e4991b9f2dbc223eadc5328e2900ef",
        "block": 139744365,
        "ts": "2026-12-16T19:35:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2a39ba970ee0287966e36aaa86a55171eaf7774c",
        "name": "Egg",
        "symbol": "EGG",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 139744196,
        "ts": "2026-12-16T19:35:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfb7a94814b8a67518d2bb134e6532f00db9791a3",
        "name": "nova popstar",
        "symbol": "NOVA",
        "deployer": "0xea77807e67eb9cb67fb6511b2e6329edac02eae9",
        "block": 139743780,
        "ts": "2026-12-16T19:34:36.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x49191303052b608c9f91fa6793262599236f1e18",
        "name": "Paidpple",
        "symbol": "PAIDPPLE",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 139743579,
        "ts": "2026-12-16T19:34:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc426e28e57f2ce0a0971bbae688d30f20cae0087",
        "name": "Crank That",
        "symbol": "Crank",
        "deployer": "0x975472687dafa559792952705f02e1d2e22756c2",
        "block": 139743458,
        "ts": "2026-12-16T19:34:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x712828b3f8736b61d9f091fb2d3b478578dd2307",
        "name": "GameNPC",
        "symbol": "NPC",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 139743450,
        "ts": "2026-12-16T19:34:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5295d44061e78443d1888ecae467d4bfc10c7777",
        "name": "Pocket Brok",
        "symbol": "POCKETBROK",
        "deployer": "0x498b1bee7a146a4d10514f2d8eb1201b447ad384",
        "block": 139743375,
        "ts": "2026-12-16T19:33:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8a2e40e100760ea5c90dbc2845a6a302fd33b0a9",
        "name": "gAIX Short Engine",
        "symbol": "gsAIX-E",
        "deployer": "0x8f48fff41a76c02210e3a695d31f2b1a9b8139a4",
        "block": 139743293,
        "ts": "2026-12-16T19:33:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3cc100b0fe9165c78cd86bbd7a4e2aaecaa87777",
        "name": "Spread",
        "symbol": "SPREAD",
        "deployer": "0x7485fbfd99993dab4c9964f53791e40d14253c97",
        "block": 139743266,
        "ts": "2026-12-16T19:33:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe77ed7f1271714e240887d0678ed8b23d919d046",
        "name": "wallstreet",
        "symbol": "WST",
        "deployer": "0xe0379feea77dcccf31bd6d5f3304188f85012bbb",
        "block": 139743220,
        "ts": "2026-12-16T19:33:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf61117b422567374862bc528ba5592cd54732d77",
        "name": "JARED",
        "symbol": "JARED",
        "deployer": "0x0df4d6d14f6431572c5641b974680fbd3ad0ab35",
        "block": 139742951,
        "ts": "2026-12-16T19:33:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1d0816e6a67d5ae5e19c60ff26de3a78f3d211c3",
        "name": "GTA VI Trading Card",
        "symbol": "GTACARDS",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 139742883,
        "ts": "2026-12-16T19:33:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa93ac01a86a373903450b23e15ebaf72093e7777",
        "name": "Moneycoin",
        "symbol": "MONEYCOIN",
        "deployer": "0xa7ba884561771e707f7f29bd5388b77f1e470daf",
        "block": 139742644,
        "ts": "2026-12-16T19:32:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa4b21ed9efd1019531cac4df7f8746d059be7777",
        "name": "BANKCOIN",
        "symbol": "BANKCOIN",
        "deployer": "0x1b4ebe73585b94578dc055c6ac7e89333fdadcf7",
        "block": 139742608,
        "ts": "2026-12-16T19:32:33.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
