/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-04T18:25:45.000Z",
    "opened_at": "2026-12-04T17:25:45.000Z",
    "window_hours": 1,
    "head_block": 130032894,
    "start_block": 129997567,
    "blocks_scanned": 35327,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 306,
    "unnamed_contracts": 11,
    "via_factory": 310,
    "no_receipt": 0,
    "candidates": 317,
    "mint_events": 14619,
    "deployers": 208,
    "roots": 440,
    "cleared_multiple": 296,
    "failed_gates": 295,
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
      "quantum"
    ],
    "top": {
      "root": "quantum",
      "launches": 10,
      "deployers": 7,
      "baseline_share": 0.0014,
      "multiple": 23.3,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "quantum",
        "launches": 10,
        "deployers": 7,
        "baseline_share": 0.0014,
        "multiple": 23.3,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "robinhood",
        "launches": 24,
        "deployers": 7,
        "baseline_share": 0.0513,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "robinhood: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 15,
        "deployers": 14,
        "baseline_share": 0.0203,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "usdg: 2.4x over baseline < 6.0x required"
      },
      {
        "root": "counterparty",
        "launches": 11,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 6.5,
        "state": "THIN",
        "reason": "counterparty: 1 deployers < 6 required"
      },
      {
        "root": "predictor",
        "launches": 11,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 6.5,
        "state": "THIN",
        "reason": "predictor: 1 deployers < 6 required"
      },
      {
        "root": "uniswap",
        "launches": 11,
        "deployers": 9,
        "baseline_share": 0.0509,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "uniswap: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "prd",
        "launches": 10,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 6.8,
        "state": "THIN",
        "reason": "prd: 1 deployers < 6 required"
      },
      {
        "root": "ctr",
        "launches": 10,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 6.7,
        "state": "THIN",
        "reason": "ctr: 1 deployers < 6 required"
      },
      {
        "root": "vault",
        "launches": 8,
        "deployers": 3,
        "baseline_share": 0.0024,
        "multiple": 10.9,
        "state": "THIN",
        "reason": "vault: 3 deployers < 6 required"
      },
      {
        "root": "uni",
        "launches": 7,
        "deployers": 6,
        "baseline_share": 0.0424,
        "multiple": 0.5,
        "state": "BELOW",
        "reason": "uni: 0.5x over baseline < 6.0x required"
      },
      {
        "root": "popt",
        "launches": 6,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 49,
        "state": "THIN",
        "reason": "popt: 3 deployers < 6 required"
      },
      {
        "root": "vt",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 49,
        "state": "THIN",
        "reason": "vt: 1 deployers < 6 required"
      },
      {
        "root": "lp",
        "launches": 6,
        "deployers": 3,
        "baseline_share": 0.0009,
        "multiple": 21.8,
        "state": "THIN",
        "reason": "lp: 3 deployers < 6 required"
      },
      {
        "root": "borrowable",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0027,
        "multiple": 7.3,
        "state": "THIN",
        "reason": "borrowable: 2 deployers < 6 required"
      },
      {
        "root": "lend",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0027,
        "multiple": 7.3,
        "state": "THIN",
        "reason": "lend: 2 deployers < 6 required"
      },
      {
        "root": "flock",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0032,
        "multiple": 6.1,
        "state": "THIN",
        "reason": "flock: 2 deployers < 6 required"
      },
      {
        "root": "inc",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0057,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "inc: 2.9x over baseline < 6.0x required"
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
        "root": "did",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 32.7,
        "state": "THIN",
        "reason": "did: 4 launches < 5 required"
      },
      {
        "root": "fc",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 32.7,
        "state": "THIN",
        "reason": "fc: 4 launches < 5 required"
      },
      {
        "root": "fd",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 32.7,
        "state": "THIN",
        "reason": "fd: 4 launches < 5 required"
      },
      {
        "root": "jesus",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 32.7,
        "state": "THIN",
        "reason": "jesus: 4 launches < 5 required"
      },
      {
        "root": "game",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0005,
        "multiple": 26.1,
        "state": "THIN",
        "reason": "game: 4 launches < 5 required"
      },
      {
        "root": "bb",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0007,
        "multiple": 18.7,
        "state": "THIN",
        "reason": "bb: 4 launches < 5 required"
      },
      {
        "root": "chop",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0041,
        "multiple": 3.2,
        "state": "BELOW",
        "reason": "chop: 3.2x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0069,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "staked: 1.9x over baseline < 6.0x required"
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
        "root": "falcon",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24.5,
        "state": "THIN",
        "reason": "falcon: 3 launches < 5 required"
      },
      {
        "root": "bond",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 12.3,
        "state": "THIN",
        "reason": "bond: 3 launches < 5 required"
      },
      {
        "root": "society",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0008,
        "multiple": 12.3,
        "state": "THIN",
        "reason": "society: 3 launches < 5 required"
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
        "deployers": 2,
        "baseline_share": 0.0036,
        "multiple": 2.7,
        "state": "BELOW",
        "reason": "intelligence: 2.7x over baseline < 6.0x required"
      },
      {
        "root": "agent",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0068,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "agent: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "arcus",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "arcus: 1.3x over baseline < 6.0x required"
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
        "root": "hood",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0108,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "hood: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "aapl",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.3,
        "state": "THIN",
        "reason": "aapl: 2 launches < 5 required"
      },
      {
        "root": "bbb",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 16.3,
        "state": "THIN",
        "reason": "bbb: 2 launches < 5 required"
      },
      {
        "root": "call",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.3,
        "state": "THIN",
        "reason": "call: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xf0c6f6ea33e96a652a490918554b4062334eca97",
        "name": "Bugz NFT",
        "symbol": "BN",
        "deployer": "0x0e049a9d8f5b8717f4243e8d425b02da7b5e7e61",
        "block": 130032815,
        "ts": "2026-12-04T18:25:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x38f728351fd9565087a4ff0ad5049739e0ce235c",
        "name": "Monero",
        "symbol": "XMR",
        "deployer": "0x46149ac27e6aa417f3db65a7db08fba3c2204986",
        "block": 130032801,
        "ts": "2026-12-04T18:25:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfd0563da354e65dd6a38aa3ff6cf491706ed3751",
        "name": "Coin Sniffer",
        "symbol": "SNIFFER",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 130032767,
        "ts": "2026-12-04T18:25:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x49f98a382ccbc05f13b3e3ab323d04aba975642d",
        "name": "Solana",
        "symbol": "SOL",
        "deployer": "0x10752f68cca83ea75d0d3ddc27eee7a70525fa9b",
        "block": 130032557,
        "ts": "2026-12-04T18:25:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x500443cc471bcea20e7ecf085ad41b3cd14f61f0",
        "name": "Jew Call",
        "symbol": "JEWCALL",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 130032394,
        "ts": "2026-12-04T18:24:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6097c97446606f4d916286f73d381d032cde7757",
        "name": "gHOOD Short",
        "symbol": "gsHOOD",
        "deployer": "0x4f5afc62098c36e6d8d018f26f8f6785bba4dbd3",
        "block": 130032359,
        "ts": "2026-12-04T18:24:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x41b981884bcb500ef0232f66092ddbfce9852897",
        "name": "dmt-nat",
        "symbol": "dmt-nat",
        "deployer": "0x96111cc4867c5e1c22da4b79bb8852b9e2a07eb1",
        "block": 130032211,
        "ts": "2026-12-04T18:24:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x85d1276593b926bac3ca5878b1b48c679bb40621",
        "name": "ChainHub",
        "symbol": "CSWAP",
        "deployer": "0xe24c076c5cc7e1d6861497e07a67f2465155d3c9",
        "block": 130031981,
        "ts": "2026-12-04T18:24:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x15c2ef31002b5faac55bc1c86440273806b6ce95",
        "name": "The Nvidia Bullcat",
        "symbol": "BULLCAT",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 130031678,
        "ts": "2026-12-04T18:23:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x24d3a414438a4309cf3045bb6dd28a92adff1e18",
        "name": "Chigga Its Over",
        "symbol": "CIO",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 130031633,
        "ts": "2026-12-04T18:23:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1c92485a9e25f382741084b463332b20d88287bc",
        "name": "Flock Lend Borrowable",
        "symbol": "bFLOCK",
        "deployer": "0xe808f3cf00ee276804d0685d20ae67d5cd320eca",
        "block": 130031381,
        "ts": "2026-12-04T18:23:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8705292533c47133ba496cb2053d0aa8cc5e82af",
        "name": "Ravenhood Isolated WETH Lending Vault (WETH/UP)",
        "symbol": "rvhiWETH",
        "deployer": "0xe808f3cf00ee276804d0685d20ae67d5cd320eca",
        "block": 130031381,
        "ts": "2026-12-04T18:23:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa21ceb4cf145a87760bc96619e03bc3e83f29d92",
        "name": "Flock Lend Borrowable",
        "symbol": "bFLOCK",
        "deployer": "0xe808f3cf00ee276804d0685d20ae67d5cd320eca",
        "block": 130031381,
        "ts": "2026-12-04T18:23:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2226d9c5da57ffc480a2ef0346afc3198fad50fe",
        "name": "Flock Lend Borrowable",
        "symbol": "bFLOCK",
        "deployer": "0xe808f3cf00ee276804d0685d20ae67d5cd320eca",
        "block": 130031381,
        "ts": "2026-12-04T18:23:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8281c5b4658a5ef2cb14d6d12c5ac4b0381604a2",
        "name": "Flock Lend Borrowable",
        "symbol": "bFLOCK",
        "deployer": "0xe808f3cf00ee276804d0685d20ae67d5cd320eca",
        "block": 130031381,
        "ts": "2026-12-04T18:23:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6df2fb88381e512e530643fdd64eda415a3525d4",
        "name": "Flock Lend Borrowable",
        "symbol": "bFLOCK",
        "deployer": "0xe808f3cf00ee276804d0685d20ae67d5cd320eca",
        "block": 130031381,
        "ts": "2026-12-04T18:23:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4880d5c9905caeb41b2a9f2558a75240ebed0087",
        "name": "cooked",
        "symbol": "cooked",
        "deployer": "0xd4875af0ae4491868c1ad20c752232a6b54a3568",
        "block": 130031115,
        "ts": "2026-12-04T18:22:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc1363b0c825cf4c17940f13380d90a55da446c34",
        "name": "Infinite Callout Glitch",
        "symbol": "ICG",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 130031064,
        "ts": "2026-12-04T18:22:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x74f6730babb9d2e43f091f0ee3c1d5a071bd7dff",
        "name": "Deblock Steakhouse USDG Premium",
        "symbol": "db-pr-stk-usdg",
        "deployer": "0x42b2d5bc14e1520b09151c8531f340079aa8e818",
        "block": 130030832,
        "ts": "2026-12-04T18:22:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3899e33db05ac16b60682719489c75084dccb1a9",
        "name": "Hood Ducks",
        "symbol": "Hood Ducks",
        "deployer": "0x18dd3c14e34c1bc379f7538068c59160d9f68e25",
        "block": 130030685,
        "ts": "2026-12-04T18:22:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x593092c8208ee3bd3153ddb780c8f3c585728dae",
        "name": "RED Friday",
        "symbol": "RED FRIDAY",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 130030684,
        "ts": "2026-12-04T18:22:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1ef9ec4a129959cc9c662bc0427e0d88f907477c",
        "name": "Wild Rodeo",
        "symbol": "WILD",
        "deployer": "0x68ab68f297c4984ee6c550b0143f4c74eb048200",
        "block": 130030509,
        "ts": "2026-12-04T18:21:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6a1350753c5a90e3daacfc66901fa2cf0fc9760e",
        "name": "ExitLiq",
        "symbol": "EXITLIQ",
        "deployer": "0xab6d40c6fc7e5819c792050c2dd3ad2fa00e3ece",
        "block": 130030295,
        "ts": "2026-12-04T18:21:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb875b43f9df93e3ef73ae9fc224fbfb7680b600d",
        "name": "tech fun",
        "symbol": "TECH",
        "deployer": "0xfac3832f36db53b4ed25800074d14a48457dd68f",
        "block": 130029909,
        "ts": "2026-12-04T18:20:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf0ac8f401f5a70efdf069a50969638b9b31883dd",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x4020f5b72d579c773261c7a33d350e56c60fe614",
        "block": 130029734,
        "ts": "2026-12-04T18:20:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xad9b5c0ea95cf998c1a31aaa8ac7a24de94bee69",
        "name": "LayerBank Robinhood USDG",
        "symbol": "lRobUSDG",
        "deployer": "0x4219cda0b930e73f8e4f507365d9072dcbf4b685",
        "block": 130029679,
        "ts": "2026-12-04T18:20:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa891c2fbe1e592f4d6e91db8ca62ae9bc153612f",
        "name": "bluechip",
        "symbol": "BLUECHIP",
        "deployer": "0x93cc23c3c88ff6db82b14c2b4771d7c0e23c9906",
        "block": 130029557,
        "ts": "2026-12-04T18:20:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf8e0ab443098c0738489b5baffbd32a1341f2289",
        "name": "Borro USDG",
        "symbol": "bUSDG",
        "deployer": "0x3a17bfff7c6fb05f8c49d3d7181849e531026896",
        "block": 130029523,
        "ts": "2026-12-04T18:20:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3b7a8deb3f7c4848e6d54965f9b7bd4e67b868db",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x4020f5b72d579c773261c7a33d350e56c60fe614",
        "block": 130029427,
        "ts": "2026-12-04T18:19:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7ac87d8fdb45200fdd51e4aca225244485c984c5",
        "name": "Strategic Super Reserve",
        "symbol": "SSR",
        "deployer": "0xbe9306ddf2c0ddd69227adb2c7e7ef4d0b5697d5",
        "block": 130029225,
        "ts": "2026-12-04T18:19:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0a0d53b6684c7b32b4cbef5fe8483bfcc8406742",
        "name": "Delta Wrapped Ether",
        "symbol": "dETH",
        "deployer": "0x890cf03023961c7402755783da5f0df35afdbf87",
        "block": 130029094,
        "ts": "2026-12-04T18:19:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdbaab3f491a156d20a5a88a58a0a88f755e4cc66",
        "name": "So Did Jesus",
        "symbol": "Jesus",
        "deployer": "0x617c19e01def267b896b3a58bce31c7907ceab38",
        "block": 130029062,
        "ts": "2026-12-04T18:19:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4733006d21ee3d48a80b95db0dfb3bdbb8d052e3",
        "name": "Infinite Callout Glitch",
        "symbol": "ICG",
        "deployer": "0xa6f2f3a4b5612707ccd47c085f1c23574b2aa180",
        "block": 130028364,
        "ts": "2026-12-04T18:18:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6b853019228f92efd822cc3c795c2cb0dc49cfea",
        "name": "AI Nexus",
        "symbol": "AINX",
        "deployer": "0x5d33121f489b5d689a9650af5bf03e184aa07102",
        "block": 130028204,
        "ts": "2026-12-04T18:17:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x397614fc7c2c2d66d33d6d7e934087d9a3828ae9",
        "name": "SAD PLAY RABIT",
        "symbol": "SPR",
        "deployer": "0x2fc3535ce584ec34584328920a132c06574cdae9",
        "block": 130028160,
        "ts": "2026-12-04T18:17:47.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x9333f5f3d2cd4ab2987c27d503cf49bad9684b83",
        "name": "Wrapped Trade Desk • Robinhood Token",
        "symbol": "wTTD",
        "deployer": "0x9efc87801ffb0b27766d6c568e3c0d76bd59d605",
        "block": 130027983,
        "ts": "2026-12-04T18:17:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2b6b83cf6d4b7dd09fe4c04a880d61004b23a83c",
        "name": "ROOM 707 KiSS KEY by Jessica Yatrofsky",
        "symbol": "RM707KiSSKEY",
        "deployer": "0x35c5a7724d7cac1604aa1b1c2414eab12a34051f",
        "block": 130027661,
        "ts": "2026-12-04T18:16:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x724ad33f4af4a442a4f06afde3b1a07f0e8dd141",
        "name": "Wrapped Strategy Inc. • Robinhood Token",
        "symbol": "wMSTR",
        "deployer": "0x9efc87801ffb0b27766d6c568e3c0d76bd59d605",
        "block": 130027586,
        "ts": "2026-12-04T18:16:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb14f91e91d0f3a38bee4044db9da8f35a8683d4d",
        "name": "Kaleido Shares",
        "symbol": "SHARE",
        "deployer": "0x83978fa0dbed564dbcc987b173229c79a49f78c3",
        "block": 130027069,
        "ts": "2026-12-04T18:15:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6464a7b2484fb629e65f4f431e8e51c0ba749a72",
        "name": "usedyne",
        "symbol": "DYNE",
        "deployer": "0xc9ebb615b308e423e2ab9c9a03df05c7e8d1e81b",
        "block": 130026912,
        "ts": "2026-12-04T18:15:40.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
