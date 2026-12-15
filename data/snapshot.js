/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-15T22:12:53.000Z",
    "opened_at": "2026-12-15T21:12:53.000Z",
    "window_hours": 1,
    "head_block": 139011074,
    "start_block": 138977089,
    "blocks_scanned": 33985,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 312,
    "unnamed_contracts": 1,
    "via_factory": 291,
    "no_receipt": 0,
    "candidates": 313,
    "mint_events": 9631,
    "deployers": 226,
    "roots": 424,
    "cleared_multiple": 291,
    "failed_gates": 287,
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
      "automated-income",
      "deadmanrolln-dmr"
    ],
    "top": null,
    "rows": [
      {
        "root": "deadmanrolln",
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0004,
        "multiple": 72.1,
        "state": "MERGED",
        "reason": "deadmanrolln + dmr co-occur 100%, merged to deadmanrolln-dmr"
      },
      {
        "root": "dmr",
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0004,
        "multiple": 72.1,
        "state": "MERGED",
        "reason": "deadmanrolln + dmr co-occur 100%, merged to deadmanrolln-dmr"
      },
      {
        "root": "automated",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 48.1,
        "state": "MERGED",
        "reason": "automated + income co-occur 100%, merged to automated-income"
      },
      {
        "root": "income",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0009,
        "multiple": 21.4,
        "state": "MERGED",
        "reason": "automated + income co-occur 100%, merged to automated-income"
      },
      {
        "root": "uniswap",
        "launches": 25,
        "deployers": 23,
        "baseline_share": 0.0509,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "uniswap: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 22,
        "deployers": 20,
        "baseline_share": 0.0424,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "uni: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 14,
        "deployers": 10,
        "baseline_share": 0.0513,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "robinhood: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "qqq",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0008,
        "multiple": 24,
        "state": "THIN",
        "reason": "qqq: 5 deployers < 6 required"
      },
      {
        "root": "dog",
        "launches": 6,
        "deployers": 4,
        "baseline_share": 0.0058,
        "multiple": 3.3,
        "state": "BELOW",
        "reason": "dog: 3.3x over baseline < 6.0x required"
      },
      {
        "root": "ai",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0081,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "ai: 2.4x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0203,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "usdg: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "help",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 40.1,
        "state": "THIN",
        "reason": "help: 5 deployers < 6 required"
      },
      {
        "root": "neuralink",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 40.1,
        "state": "THIN",
        "reason": "neuralink: 5 deployers < 6 required"
      },
      {
        "root": "me",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0007,
        "multiple": 22.9,
        "state": "THIN",
        "reason": "me: 5 deployers < 6 required"
      },
      {
        "root": "amm",
        "launches": 5,
        "deployers": 2,
        "baseline_share": 0.0062,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "amm: 2.6x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 5,
        "deployers": 2,
        "baseline_share": 0.0083,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "volatile: 1.9x over baseline < 6.0x required"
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
        "root": "positions",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0167,
        "multiple": 1,
        "state": "BELOW",
        "reason": "positions: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "albert",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 32.1,
        "state": "THIN",
        "reason": "albert: 4 launches < 5 required"
      },
      {
        "root": "odall",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 32.1,
        "state": "THIN",
        "reason": "odall: 4 launches < 5 required"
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
        "root": "weth",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "weth: 1.8x over baseline < 6.0x required"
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
        "root": "anthropig",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "anthropig: 3 launches < 5 required"
      },
      {
        "root": "drop",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "drop: 3 launches < 5 required"
      },
      {
        "root": "growblocks",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "growblocks: 3 launches < 5 required"
      },
      {
        "root": "kaufen",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "kaufen: 3 launches < 5 required"
      },
      {
        "root": "nicht",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "nicht: 3 launches < 5 required"
      },
      {
        "root": "sharp",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24,
        "state": "THIN",
        "reason": "sharp: 3 launches < 5 required"
      },
      {
        "root": "fomo",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0007,
        "multiple": 13.7,
        "state": "THIN",
        "reason": "fomo: 3 launches < 5 required"
      },
      {
        "root": "markets",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0013,
        "multiple": 7.4,
        "state": "THIN",
        "reason": "markets: 3 launches < 5 required"
      },
      {
        "root": "pepe",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0021,
        "multiple": 4.6,
        "state": "BELOW",
        "reason": "pepe: 4.6x over baseline < 6.0x required"
      },
      {
        "root": "nvda",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0024,
        "multiple": 4,
        "state": "BELOW",
        "reason": "nvda: 4.0x over baseline < 6.0x required"
      },
      {
        "root": "brownfi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0025,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "brownfi: 3.8x over baseline < 6.0x required"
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
        "root": "giga",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0041,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "giga: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0069,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "staked: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "apes",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16,
        "state": "THIN",
        "reason": "apes: 2 launches < 5 required"
      },
      {
        "root": "ca",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16,
        "state": "THIN",
        "reason": "ca: 2 launches < 5 required"
      },
      {
        "root": "cards",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 16,
        "state": "THIN",
        "reason": "cards: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xd11b5f1c20585527bde33d2f53e632c42588e367",
        "name": "Justice For Poppy",
        "symbol": "Poppy",
        "deployer": "0xa86bfa9e716f7948dde0117462323a5d5cb853c1",
        "block": 139010927,
        "ts": "2026-12-15T22:12:37.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xb71b72fbab799cecd18170f38e9076de44cd3768",
        "name": "Doge Pepe",
        "symbol": "DOPE",
        "deployer": "0x1d1077e62dab7d97a9541887f4ef9d01e80f35e0",
        "block": 139010845,
        "ts": "2026-12-15T22:12:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc2be3f29f17de38f84417bd161659e5b03061e18",
        "name": "Code Mode",
        "symbol": "CODEMODE",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 139010773,
        "ts": "2026-12-15T22:12:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9c4d952db6f3c14bbaa03aed1f3a47529018b43c",
        "name": "The Runner",
        "symbol": "HORSE",
        "deployer": "0x401d224f8fc8f17c452ca478a9bd4ecf5d3ff2c5",
        "block": 139010687,
        "ts": "2026-12-15T22:12:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x90249faa4509af40848ee501e7482be43ffb7777",
        "name": "Killer Raccoon",
        "symbol": "EVILFRED",
        "deployer": "0xbbe076844ad4d976806a346e82bdb380b53d5f24",
        "block": 139010297,
        "ts": "2026-12-15T22:11:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb74780205c2efc6388344d4492571fe7d4eae708",
        "name": "The Runner",
        "symbol": "Horse",
        "deployer": "0x6dcd227f8819bdd7fbe2a1b7ce02342eb2c95216",
        "block": 139010217,
        "ts": "2026-12-15T22:11:23.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4a9be4479acb9d3c54c5f64bb45036d2000f30c7",
        "name": "TREE HOUSE",
        "symbol": "TREE",
        "deployer": "0xcac21e5d809b3696797483e2ecf7c7d7b3d945bb",
        "block": 139009691,
        "ts": "2026-12-15T22:10:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd4372d98b81f27d75e61b4517b9277ef7bb6b8ab",
        "name": "Lucky Sparrow",
        "symbol": "LUCENG",
        "deployer": "0xdbdfb7f6a18c1bdcbd9abc50a5caf061c9e75b03",
        "block": 139009633,
        "ts": "2026-12-15T22:10:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6d1fa6d4454873e86f626da0513519efa5e6f072",
        "name": "Cow Aero Robinhood TSLA-USDG",
        "symbol": "cowAeroRobinhoodTSLA-USDG",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 139009561,
        "ts": "2026-12-15T22:10:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2f80930f460e71e1ba89a6283c02fc73282584a5",
        "name": "Reward Cow Aero Robinhood TSLA-USDG",
        "symbol": "rcowAeroRobinhoodTSLA-USDG",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 139009561,
        "ts": "2026-12-15T22:10:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf4d64db514a80e2414aa233e4a326e842e2b1e18",
        "name": "albert",
        "symbol": "AIBERT",
        "deployer": "0xc3cace611140a47d1ed57a4a4b5fe759cc1c378d",
        "block": 139009158,
        "ts": "2026-12-15T22:09:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4231743b8b3772b8c772a05b77a13a89bf726c98",
        "name": "Chop VRAX",
        "symbol": "chVRAX",
        "deployer": "0x72e3f3031c7cd7e2b18188f7cd046d08aaa8fdab",
        "block": 139008879,
        "ts": "2026-12-15T22:09:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaf98055a359f5d5195702a40ccee331d0c00fd29",
        "name": "PANDAS",
        "symbol": "PANDAS",
        "deployer": "0xcac21e5d809b3696797483e2ecf7c7d7b3d945bb",
        "block": 139008863,
        "ts": "2026-12-15T22:09:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xafcdf5638b5fcbb7fce016a1c633701f52b5c4c9",
        "name": "Brok",
        "symbol": "BROK",
        "deployer": "0x0d96062e300f2cedd903b63dc2b6098d7eb3966c",
        "block": 139008842,
        "ts": "2026-12-15T22:09:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6fa9716d61e82449e99ca27dcecb73fa83b188d7",
        "name": "CHRISTMAS CHILLGUY",
        "symbol": "XMASCHILL",
        "deployer": "0xffbfda02f54be10a720a2b1a429218d39474115d",
        "block": 139008759,
        "ts": "2026-12-15T22:08:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x87086329b677c94df4da5dfe9a8da90c73c535bf",
        "name": "Volatile AMM - UP/USDG",
        "symbol": "vAMM-UP/USDG",
        "deployer": "0x3a06a6a45cbc2bae7390262848af20d02ccdb62d",
        "block": 139008725,
        "ts": "2026-12-15T22:08:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf18800107c7c312cf7756f4d67f0529374b97f75",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x0d0955498e5d49b086666812e21554706ece64d8",
        "block": 139008563,
        "ts": "2026-12-15T22:08:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd4a7dcf0e7d6f86460c7c5e48e9aa0ac40927777",
        "name": "QQQ9999",
        "symbol": "QQQ",
        "deployer": "0x1d2a8205ba3767c7a695e8f4666616f2aad7cba4",
        "block": 139008497,
        "ts": "2026-12-15T22:08:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xee715700dbd75a9623d4acbf684c8b46830e6c50",
        "name": "Synthetic Droids: Generation 1",
        "symbol": "UNIT",
        "deployer": "0x4a0b8555dde7ad6e9f11deb97667280079e8c4ca",
        "block": 139008453,
        "ts": "2026-12-15T22:08:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc5033fc4972d1c39cd1ab0631253c9ca8ce701bb",
        "name": "DeadManRolln",
        "symbol": "DMR",
        "deployer": "0x489aeb95797330122dd90e3c7168a230ed76a2a4",
        "block": 139008403,
        "ts": "2026-12-15T22:08:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1558f345fa415002b5c569e2b90d362000ba3092",
        "name": "Fast Vault",
        "symbol": "CRIRAB",
        "deployer": "0x9c4ac862daaa61396b0465972495442a969396ce",
        "block": 139008300,
        "ts": "2026-12-15T22:08:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x70418d6cd7ef372b8ca0e2db633eebd63b751e18",
        "name": "net cat",
        "symbol": "NCAT",
        "deployer": "0x5f0a5e4064bebeefbe403ff7224ffa2100cf593d",
        "block": 139008257,
        "ts": "2026-12-15T22:08:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc2338f83ef97aa187f251307aedfbd0d7eba8c21",
        "name": "JON",
        "symbol": "0X11CA591F2FBFA5",
        "deployer": "0x462b95620527c21cb12b6e1cb8ba5c1d905aa975",
        "block": 139008134,
        "ts": "2026-12-15T22:07:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5c4019b8dcf494de8306f04290fd3779cc68c63e",
        "name": "Gulag",
        "symbol": "GULAG",
        "deployer": "0x1baf1e96ab8fed4a1e0e3cadcf6ccfe6e91722df",
        "block": 139007762,
        "ts": "2026-12-15T22:07:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6dc746b259cc2fbb18ad865eb65ebfb1687c54e6",
        "name": "KENSHI CLUB",
        "symbol": "KSC",
        "deployer": "0x39d2c88570a5a778d3b54996951911e75c9a90c8",
        "block": 139007685,
        "ts": "2026-12-15T22:07:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc048a9e7c7fe6a344fd4b192074f5cbb0bf1ba02",
        "name": "ALBERT",
        "symbol": "ALBERT",
        "deployer": "0x401d224f8fc8f17c452ca478a9bd4ecf5d3ff2c5",
        "block": 139007383,
        "ts": "2026-12-15T22:06:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x34a0803949d9870f564aa25d1cc9bed0384d1e18",
        "name": "GEEPEETY",
        "symbol": "GEEPEETY",
        "deployer": "0x854ea25ec9f62967a5ec7c8409c1bfaf980b62e4",
        "block": 139007195,
        "ts": "2026-12-15T22:06:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x32156fd9d1081b5109773ff05dffa1e9c15c77f0",
        "name": "Project Mandy",
        "symbol": "MANDY",
        "deployer": "0x0d0955498e5d49b086666812e21554706ece64d8",
        "block": 139007170,
        "ts": "2026-12-15T22:06:05.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xbfcb903a2f7233c0a08dfb4f57cab54bfe806aa4",
        "name": "Wrapped Tesla • Robinhood Token",
        "symbol": "wTSLA",
        "deployer": "0xcd6d31bd8fb8e4100b9cb916cd9a92d884f58355",
        "block": 139007161,
        "ts": "2026-12-15T22:06:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdf49f9b857e0f32cf0056cbe3c1c6177fe7f4288",
        "name": "FullRange-WETH-CAPS-10000-0",
        "symbol": "FullRange-WETH-CAPS-10000-0",
        "deployer": "0xce2c81506a996e29810078f1be26ae73685ad7f0",
        "block": 139007108,
        "ts": "2026-12-15T22:05:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x500855ca9f281a1383482399addd1651269bb866",
        "name": "Called It",
        "symbol": "CALLED",
        "deployer": "0x0527425cdd726136bf0773c4178238833ea56b44",
        "block": 139007051,
        "ts": "2026-12-15T22:05:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6e0b2afb8acdfd0272e1d409cae21b6ee2b0fb93",
        "name": "Gulag",
        "symbol": "GULAG",
        "deployer": "0xa912bbf84a94a0ea5ba3c5d2687dec09b2a82fd0",
        "block": 139006984,
        "ts": "2026-12-15T22:05:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6f9145e3788d67d566bcb2e678afb479d8d71e18",
        "name": "forkcoin",
        "symbol": "FORK",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 139006896,
        "ts": "2026-12-15T22:05:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5678c2488e184cce630ea5e621995892406e0c5f",
        "name": "Bold Walrus",
        "symbol": "BLUVAU",
        "deployer": "0xbf0b19b7da11239f306209582f1250ab17145cb5",
        "block": 139006655,
        "ts": "2026-12-15T22:05:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2f54751f74871dd0909c9b998a123b1aa572e34f",
        "name": "drop220",
        "symbol": "drop220",
        "deployer": "0x8e46767c022391c19ad7a393f9a5770fb322a207",
        "block": 139006510,
        "ts": "2026-12-15T22:04:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x578e2550861b85bf0376966857f4ec9dbaee62c9",
        "name": "DeadManRolln",
        "symbol": "DMR",
        "deployer": "0x797f5b11c9576ccbed0651b47687c638bf5bce4b",
        "block": 139006090,
        "ts": "2026-12-15T22:04:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf65f5e4f02cda614f021ba8e62292dd1a1420087",
        "name": "eepy dog",
        "symbol": "eepy",
        "deployer": "0x378447d1bc980ff876557e4debebc99a050b73d9",
        "block": 139006003,
        "ts": "2026-12-15T22:04:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8ee4b45fd668dffa8ceb03342241cd86daa56922",
        "name": "Grid Compute",
        "symbol": "GRID",
        "deployer": "0xe86e5db38b4fa8bcf0cbda00cd1b4af825810956",
        "block": 139005992,
        "ts": "2026-12-15T22:04:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x60c52f74bc6d04408e0abebcbb453d9dde83b252",
        "name": "Sharp Orbit",
        "symbol": "BRAMAG",
        "deployer": "0xa6603361f4e4f710591044c4923db61b64a05e4a",
        "block": 139005879,
        "ts": "2026-12-15T22:03:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfe09fb328be1c286b4f597ed34764b7472ae72c5",
        "name": "OPENAI 1x Long",
        "symbol": "OPENAIx1L",
        "deployer": "0x90f700bd2518564392a2b7e01c15e66fbd48dd69",
        "block": 139005731,
        "ts": "2026-12-15T22:03:35.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
