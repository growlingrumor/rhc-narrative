/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-27T09:36:28.000Z",
    "opened_at": "2026-12-27T08:36:28.000Z",
    "window_hours": 1,
    "head_block": 147596365,
    "start_block": 147570618,
    "blocks_scanned": 25747,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 186,
    "unnamed_contracts": 0,
    "via_factory": 176,
    "no_receipt": 0,
    "candidates": 186,
    "mint_events": 5973,
    "deployers": 135,
    "roots": 271,
    "cleared_multiple": 189,
    "failed_gates": 186,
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
      "blind-milo-runner"
    ],
    "top": null,
    "rows": [
      {
        "root": "blind",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 94.1,
        "state": "MERGED",
        "reason": "blind + milo co-occur 100%, merged to blind-milo-runner"
      },
      {
        "root": "milo",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 94.1,
        "state": "MERGED",
        "reason": "blind + milo co-occur 100%, merged to blind-milo-runner"
      },
      {
        "root": "runner",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 94.1,
        "state": "MERGED",
        "reason": "blind + milo co-occur 100%, merged to blind-milo-runner"
      },
      {
        "root": "uniswap",
        "launches": 17,
        "deployers": 11,
        "baseline_share": 0.0509,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "uniswap: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 15,
        "deployers": 9,
        "baseline_share": 0.0424,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "uni: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "game",
        "launches": 10,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 107.5,
        "state": "THIN",
        "reason": "game: 1 deployers < 6 required"
      },
      {
        "root": "bond",
        "launches": 10,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 67.2,
        "state": "THIN",
        "reason": "bond: 1 deployers < 6 required"
      },
      {
        "root": "usdg",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0203,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "usdg: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "nft: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "credit",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0046,
        "multiple": 5.8,
        "state": "BELOW",
        "reason": "credit: 5.8x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0513,
        "multiple": 0.5,
        "state": "BELOW",
        "reason": "robinhood: 0.5x over baseline < 6.0x required"
      },
      {
        "root": "ghood",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 53.8,
        "state": "THIN",
        "reason": "ghood: 4 launches < 5 required"
      },
      {
        "root": "hedwig",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 53.8,
        "state": "THIN",
        "reason": "hedwig: 4 launches < 5 required"
      },
      {
        "root": "baby",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0023,
        "multiple": 9.4,
        "state": "THIN",
        "reason": "baby: 4 launches < 5 required"
      },
      {
        "root": "compute",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0023,
        "multiple": 9.4,
        "state": "THIN",
        "reason": "compute: 4 launches < 5 required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "aero: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "amm",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0062,
        "multiple": 3.5,
        "state": "BELOW",
        "reason": "amm: 3.5x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0069,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "staked: 3.1x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0083,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "volatile: 2.6x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "positions: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "engine",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 40.3,
        "state": "THIN",
        "reason": "engine: 3 launches < 5 required"
      },
      {
        "root": "growblocks",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 40.3,
        "state": "THIN",
        "reason": "growblocks: 3 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0025,
        "multiple": 6.5,
        "state": "THIN",
        "reason": "brownfi: 3 launches < 5 required"
      },
      {
        "root": "bf",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0027,
        "multiple": 6,
        "state": "THIN",
        "reason": "bf: 3 launches < 5 required"
      },
      {
        "root": "layerbank",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0053,
        "multiple": 3,
        "state": "BELOW",
        "reason": "layerbank: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "weth: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "accelerate",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.9,
        "state": "THIN",
        "reason": "accelerate: 2 launches < 5 required"
      },
      {
        "root": "bird",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.9,
        "state": "THIN",
        "reason": "bird: 2 launches < 5 required"
      },
      {
        "root": "cards",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 26.9,
        "state": "THIN",
        "reason": "cards: 2 launches < 5 required"
      },
      {
        "root": "drop",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 26.9,
        "state": "THIN",
        "reason": "drop: 2 launches < 5 required"
      },
      {
        "root": "fly",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.9,
        "state": "THIN",
        "reason": "fly: 2 launches < 5 required"
      },
      {
        "root": "metadex",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.9,
        "state": "THIN",
        "reason": "metadex: 2 launches < 5 required"
      },
      {
        "root": "miner",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.9,
        "state": "THIN",
        "reason": "miner: 2 launches < 5 required"
      },
      {
        "root": "opium",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.9,
        "state": "THIN",
        "reason": "opium: 2 launches < 5 required"
      },
      {
        "root": "rally",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 26.9,
        "state": "THIN",
        "reason": "rally: 2 launches < 5 required"
      },
      {
        "root": "rugnarok",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 26.9,
        "state": "THIN",
        "reason": "rugnarok: 2 launches < 5 required"
      },
      {
        "root": "wall",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.9,
        "state": "THIN",
        "reason": "wall: 2 launches < 5 required"
      },
      {
        "root": "onchain",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 13.4,
        "state": "THIN",
        "reason": "onchain: 2 launches < 5 required"
      },
      {
        "root": "street",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0009,
        "multiple": 11.9,
        "state": "THIN",
        "reason": "street: 2 launches < 5 required"
      },
      {
        "root": "short",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.001,
        "multiple": 10.8,
        "state": "THIN",
        "reason": "short: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xb3d6d6e02257b3926d0405c8b03b103de38c02f1",
        "name": "NFT DROP47",
        "symbol": "rh4663",
        "deployer": "0x17799f6865fa222ad276a14b9dfc8611df213078",
        "block": 147595365,
        "ts": "2026-12-27T09:34:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa5c60655a27ed2830f6a32735e618f7d174fdbde",
        "name": "Accrued DCPrime",
        "symbol": "discord`gg/DCPrime",
        "deployer": "0x76cf377743ca2785ccc25af514fb60edb7fc9b60",
        "block": 147595254,
        "ts": "2026-12-27T09:34:07.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8825edff851f6fc8f0d91d3942c946910d38771b",
        "name": "BrownFi V3",
        "symbol": "BF-V3",
        "deployer": "0x67337a62e42f0e021323d4feeec22ddf431aa8ae",
        "block": 147594932,
        "ts": "2026-12-27T09:33:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x91c43b8ad613b530f5694e320dec5670512b822f",
        "name": "OffOrbit",
        "symbol": "OFFORBIT",
        "deployer": "0xc3469dd95f8ca5e0c43522763e2576c3bb46ad16",
        "block": 147594759,
        "ts": "2026-12-27T09:33:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x20d27e8fb84ff2fa0db73ac9818284e7a52e58ac",
        "name": "Baby Hedwig",
        "symbol": "Hedwig",
        "deployer": "0x7a8ecaa577551fd07cfa43b6771163a323522f7a",
        "block": 147594678,
        "ts": "2026-12-27T09:32:54.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x9b96d19d519694a991b9ffb34e5a200bd8fb8fbb",
        "name": "WSM",
        "symbol": "WSM",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 147593837,
        "ts": "2026-12-27T09:30:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x71db01ea235bba714fa0f9f2005df55f98657777",
        "name": "USDT ERC20",
        "symbol": "ERC20",
        "deployer": "0x6bdc2c784bdb8ae63851d00b6a03febadb5c778b",
        "block": 147593327,
        "ts": "2026-12-27T09:29:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe33322da1380e61e5ae5dfb21e7f62924c73004c",
        "name": "Orbio Credit",
        "symbol": "CREDIT",
        "deployer": "0x89e87a18468ba178bb224fa36f762003f70f3f5b",
        "block": 147593272,
        "ts": "2026-12-27T09:29:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7a8a18ea953f7abbe178bcae879963d9cbec8507",
        "name": "The Blind Runner",
        "symbol": "Milo",
        "deployer": "0x5fe2c33c6661f40fe419691705b773ee81b8a979",
        "block": 147593255,
        "ts": "2026-12-27T09:29:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0f0c47161f525862064300ab89bc0e4a1853479f",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xd4e61fd78d56f56f8d3ca62e1ecec8b0d7cf1b2c",
        "block": 147593254,
        "ts": "2026-12-27T09:29:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xde29a28b52c5d04c70d50f2238888c04be6cc9dc",
        "name": "NFT DROP46",
        "symbol": "rh4663",
        "deployer": "0x17799f6865fa222ad276a14b9dfc8611df213078",
        "block": 147593174,
        "ts": "2026-12-27T09:29:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4de165d0e1625974f7b286651e43265341c20aa8",
        "name": "Anthro Ants",
        "symbol": "ANTS",
        "deployer": "0xd4e61fd78d56f56f8d3ca62e1ecec8b0d7cf1b2c",
        "block": 147592967,
        "ts": "2026-12-27T09:29:11.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xd1722b2dd8c9866f58064a56b436d2eda08050ec",
        "name": "The Blind Runner",
        "symbol": "Milo",
        "deployer": "0x35901cc13546420a861701ca494c6879c240770b",
        "block": 147592498,
        "ts": "2026-12-27T09:28:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x45a45c988adb02a04f8d1cbf8baca64fa9bc42a6",
        "name": "Wrapped Staked liSLVR",
        "symbol": "wstliSLVR",
        "deployer": "0xcd19b9aa3cd52b26f1d597e7e6dc4fe8624cf5ca",
        "block": 147591912,
        "ts": "2026-12-27T09:26:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb4d7c1fdaf70d7e8f41753446dfc741a9abd7777",
        "name": "Flywheelturnstile",
        "symbol": "FWTURN",
        "deployer": "0xad88592f89673c3c4a60bf07bd612c9da57b7eaf",
        "block": 147591844,
        "ts": "2026-12-27T09:26:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2708aebca02c3b13188543ed669fdd4b3d075f70",
        "name": "MovitOn Token",
        "symbol": "MVON",
        "deployer": "0x7ddb0773e979cd36ef0dc8b6e594a6ebc876e654",
        "block": 147591735,
        "ts": "2026-12-27T09:26:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfcf2ef58a3f289468a610bcbf4f3655ce5597777",
        "name": "BATCHPAD",
        "symbol": "BATCH",
        "deployer": "0xb2aad75e999cc156b417d6370db2a72cf377af6c",
        "block": 147591569,
        "ts": "2026-12-27T09:26:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0b9103fe4a95c892a7ac0a631d8d61b961f8f79c",
        "name": "Signal Wall Street Mining Co",
        "symbol": "sWSM",
        "deployer": "0xf8ef8f1f08c838f8d1f6be5245cce48798eb2eff",
        "block": 147591448,
        "ts": "2026-12-27T09:25:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x07b8e49925d1929988b3e407884b175da616b8df",
        "name": "The Blind Runner",
        "symbol": "Milo",
        "deployer": "0x72fa388dd2f97eea9017b95b74a63c704afbe9f8",
        "block": 147591200,
        "ts": "2026-12-27T09:25:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7e2fb4b1a66a5eb4b959e7bbc6d6dda0604c6071",
        "name": "ELEMENTALS CLUB",
        "symbol": "ELE",
        "deployer": "0xbd6239c56a7127cd583b10ed460c4e73bc91b866",
        "block": 147590323,
        "ts": "2026-12-27T09:23:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5cdefb8e47250da33a4d3b23b758a40d490daee0",
        "name": "Jingi Trade",
        "symbol": "JINGI",
        "deployer": "0x7851b45bcdab91d34bcc55ea14026d038230b39a",
        "block": 147590234,
        "ts": "2026-12-27T09:23:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x658fcfd6afd442b93bde895aed28ae1bbd337777",
        "name": "Being Hugged",
        "symbol": "GYURARERU",
        "deployer": "0x08cdbdf213de0383bd9a4b06389b7d56610a78de",
        "block": 147589792,
        "ts": "2026-12-27T09:22:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8e1d53fbdc4b922ea57dc1999dd02af31c3abdca",
        "name": "Orbio.so",
        "symbol": "ORBIO",
        "deployer": "0xa87f976dae79428e1cb1acf24a96f7a40627f473",
        "block": 147589416,
        "ts": "2026-12-27T09:21:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x11791fbce31a8500091c621928470768633c3c6e",
        "name": "The Blind Runner",
        "symbol": "Milo",
        "deployer": "0xc0e9c0398fd2a2b3a7d2f1a4f6a9ae7bb8dc0f82",
        "block": 147589215,
        "ts": "2026-12-27T09:21:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x450c3ab56172eb2be1f18e969e21980bfef272e9",
        "name": "Volatile AMM - SWT/s33",
        "symbol": "vAMM-SWT/s33",
        "deployer": "0xe9ae971970599711a1cf82456bc78987709d4afc",
        "block": 147588837,
        "ts": "2026-12-27T09:20:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf8e0ab443098c0738489b5baffbd32a1341f2289",
        "name": "Borro USDG",
        "symbol": "bUSDG",
        "deployer": "0x3a17bfff7c6fb05f8c49d3d7181849e531026896",
        "block": 147588612,
        "ts": "2026-12-27T09:20:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x73bd5f2994cf31be8e26200aa20c721ab9a58b3e",
        "name": "The Blind Runner",
        "symbol": "Milo",
        "deployer": "0xf0a59c8695e1e5206797fd1fe4732c67cc8e2e52",
        "block": 147588497,
        "ts": "2026-12-27T09:19:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x19565b8adc6568da66355d801d15675c6f689ec0",
        "name": "Opium Bird Fly Burn Reward",
        "symbol": "OpiumBird",
        "deployer": "0x1e0782644101ad73747e77dbd903e85654c10efa",
        "block": 147588487,
        "ts": "2026-12-27T09:19:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1dc94451241960e9f5197995aa89ca72fc3e68cc",
        "name": "SwapHood Token",
        "symbol": "SWT",
        "deployer": "0xe9ae971970599711a1cf82456bc78987709d4afc",
        "block": 147588133,
        "ts": "2026-12-27T09:18:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x78954d760cd26dcd2c2cc20e6a362cd11e0777a6",
        "name": "The Blind Runner",
        "symbol": "Milo",
        "deployer": "0x71cbd1d3e95232cc1bb23ddd993fad66d7e321c5",
        "block": 147587826,
        "ts": "2026-12-27T09:18:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcdbce79e9a7c6815e7e2926f410a92ab666fdfb5",
        "name": "Spinners",
        "symbol": "SPINNERS",
        "deployer": "0xea61fa83201dd276af76b7928b81ecd2ea7f1398",
        "block": 147587695,
        "ts": "2026-12-27T09:17:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x25f2cfc89c6ac0936dd39334c0a55d266b7abb86",
        "name": "Cash Cats Reserve",
        "symbol": "kCAT",
        "deployer": "0x7514f640238b575d36c0b7f62a64340a7332ce21",
        "block": 147587310,
        "ts": "2026-12-27T09:17:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4533d55b88bb957cfd682cf4265e20e8a64f4479",
        "name": "BrownFi V3",
        "symbol": "BF-V3",
        "deployer": "0xa8ff022b8826e44f9e0a0d2b9f261a743c67d743",
        "block": 147587130,
        "ts": "2026-12-27T09:16:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x11d0f4abf2b5ff014f1bdfb982561b37c7e47777",
        "name": "ZQash",
        "symbol": "ZQASH",
        "deployer": "0xa8315de60b9b42c00abe95041e8534e36d79eac4",
        "block": 147586796,
        "ts": "2026-12-27T09:15:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x323808a037628f2baf4f42784e011fcf9c49a88b",
        "name": "Wrapped Staked Metadex CL Positions",
        "symbol": "wSMDEXCLP",
        "deployer": "0x163cca8f161cbbb401a96adf4cbf4d74f3fad1ed",
        "block": 147586634,
        "ts": "2026-12-27T09:15:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9b81a88e5b3e319e932d32c0c78fa597fc04f1b9",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xf9ba4f3d51d6408f8071169aba8d8e9852679330",
        "block": 147586386,
        "ts": "2026-12-27T09:15:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x841ebcb84f0078fd6287c8b2c7c5270c7ff71074",
        "name": "nova popstar",
        "symbol": "NOVA",
        "deployer": "0xf9ba4f3d51d6408f8071169aba8d8e9852679330",
        "block": 147586100,
        "ts": "2026-12-27T09:14:30.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xd82a1c649328c2ba231e33eae78e1dcaffd0fa6a",
        "name": "GrowBlocks SEED",
        "symbol": "GBSEED",
        "deployer": "0x62c749fcff5ab757ea3010a919d1ae0b30759650",
        "block": 147585747,
        "ts": "2026-12-27T09:13:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x800a8779ce18a367403ae62095802602894868e4",
        "name": "GB ANIMALS",
        "symbol": "GBANIMALS",
        "deployer": "0x9c8393e73bef5e394407be31172b44edf179f21f",
        "block": 147585746,
        "ts": "2026-12-27T09:13:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0b805bfd100da4fd81a5e046e5c9010bd7a2fa82",
        "name": "GROWBLOCKS RALLY Cards SEASON 2",
        "symbol": "GBRALLY2",
        "deployer": "0x62c749fcff5ab757ea3010a919d1ae0b30759650",
        "block": 147585745,
        "ts": "2026-12-27T09:13:43.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
