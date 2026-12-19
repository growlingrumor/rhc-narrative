/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-19T17:18:24.000Z",
    "opened_at": "2026-12-19T16:18:24.000Z",
    "window_hours": 1,
    "head_block": 142054022,
    "start_block": 142023627,
    "blocks_scanned": 30395,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 299,
    "unnamed_contracts": 4,
    "via_factory": 271,
    "no_receipt": 0,
    "candidates": 303,
    "mint_events": 7908,
    "deployers": 226,
    "roots": 420,
    "cleared_multiple": 299,
    "failed_gates": 293,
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
      "ape-spacex",
      "avengers",
      "djungelskog",
      "effective-optimism"
    ],
    "top": {
      "root": "avengers",
      "launches": 6,
      "deployers": 6,
      "baseline_share": 0.0004,
      "multiple": 50.2,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "avengers",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 50.2,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "djungelskog",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 50.2,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "effective",
        "launches": 20,
        "deployers": 20,
        "baseline_share": 0.0004,
        "multiple": 167.2,
        "state": "MERGED",
        "reason": "effective + optimism co-occur 100%, merged to effective-optimism"
      },
      {
        "root": "optimism",
        "launches": 20,
        "deployers": 20,
        "baseline_share": 0.0004,
        "multiple": 167.2,
        "state": "MERGED",
        "reason": "effective + optimism co-occur 100%, merged to effective-optimism"
      },
      {
        "root": "spacex",
        "launches": 10,
        "deployers": 9,
        "baseline_share": 0.0014,
        "multiple": 23.9,
        "state": "MERGED",
        "reason": "ape + spacex co-occur 82%, merged to ape-spacex"
      },
      {
        "root": "ape",
        "launches": 10,
        "deployers": 9,
        "baseline_share": 0.0022,
        "multiple": 15.2,
        "state": "MERGED",
        "reason": "ape + spacex co-occur 82%, merged to ape-spacex"
      },
      {
        "root": "ai",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0081,
        "multiple": 4.1,
        "state": "BELOW",
        "reason": "ai: 4.1x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0509,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "uniswap: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0203,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "usdg: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0424,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "uni: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0201,
        "multiple": 1,
        "state": "BELOW",
        "reason": "nft: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "piston",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 41.8,
        "state": "THIN",
        "reason": "piston: 5 deployers < 6 required"
      },
      {
        "root": "cat",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.013,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "cat: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "base",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 33.4,
        "state": "THIN",
        "reason": "base: 4 launches < 5 required"
      },
      {
        "root": "squattercoin",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 33.4,
        "state": "THIN",
        "reason": "squattercoin: 4 launches < 5 required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "aero: 2.4x over baseline < 6.0x required"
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
        "root": "fantasy",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.1,
        "state": "THIN",
        "reason": "fantasy: 3 launches < 5 required"
      },
      {
        "root": "fix",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.1,
        "state": "THIN",
        "reason": "fix: 3 launches < 5 required"
      },
      {
        "root": "nopeep",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.1,
        "state": "THIN",
        "reason": "nopeep: 3 launches < 5 required"
      },
      {
        "root": "onboarder",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.1,
        "state": "THIN",
        "reason": "onboarder: 3 launches < 5 required"
      },
      {
        "root": "solum",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.1,
        "state": "THIN",
        "reason": "solum: 3 launches < 5 required"
      },
      {
        "root": "vycka",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.1,
        "state": "THIN",
        "reason": "vycka: 3 launches < 5 required"
      },
      {
        "root": "young",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.1,
        "state": "THIN",
        "reason": "young: 3 launches < 5 required"
      },
      {
        "root": "open",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 20.1,
        "state": "THIN",
        "reason": "open: 3 launches < 5 required"
      },
      {
        "root": "nvidia",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0019,
        "multiple": 5.3,
        "state": "BELOW",
        "reason": "nvidia: 5.3x over baseline < 6.0x required"
      },
      {
        "root": "index",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0026,
        "multiple": 3.9,
        "state": "BELOW",
        "reason": "index: 3.9x over baseline < 6.0x required"
      },
      {
        "root": "agent",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0068,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "agent: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "chrome",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.7,
        "state": "THIN",
        "reason": "chrome: 2 launches < 5 required"
      },
      {
        "root": "cofferdam",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.7,
        "state": "THIN",
        "reason": "cofferdam: 2 launches < 5 required"
      },
      {
        "root": "colony",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.7,
        "state": "THIN",
        "reason": "colony: 2 launches < 5 required"
      },
      {
        "root": "djungelsko",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.7,
        "state": "THIN",
        "reason": "djungelsko: 2 launches < 5 required"
      },
      {
        "root": "djungelskogs",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.7,
        "state": "THIN",
        "reason": "djungelskogs: 2 launches < 5 required"
      },
      {
        "root": "elongoat",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.7,
        "state": "THIN",
        "reason": "elongoat: 2 launches < 5 required"
      },
      {
        "root": "folter",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.7,
        "state": "THIN",
        "reason": "folter: 2 launches < 5 required"
      },
      {
        "root": "hia",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.7,
        "state": "THIN",
        "reason": "hia: 2 launches < 5 required"
      },
      {
        "root": "hybrid",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.7,
        "state": "THIN",
        "reason": "hybrid: 2 launches < 5 required"
      },
      {
        "root": "jay",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.7,
        "state": "THIN",
        "reason": "jay: 2 launches < 5 required"
      },
      {
        "root": "kara",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.7,
        "state": "THIN",
        "reason": "kara: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xb016d5672fab3a3967597171fdd5c15174c02843",
        "name": "NOPEEP",
        "symbol": "NOPEEP",
        "deployer": "0x14eb7f71131db8995057f19230c6f4a94d347dda",
        "block": 142053968,
        "ts": "2026-12-19T17:18:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe6c765dde69b4aa39cc670538b46e99a3a29af52",
        "name": "Watermelon",
        "symbol": "water",
        "deployer": "0xf3f0cacaedf74a82364d5c8c75f12a3e70e2bc6e",
        "block": 142053789,
        "ts": "2026-12-19T17:17:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd1688bdc884503af4cdb2954a71dc3fe8c966455",
        "name": "Quantom Owlets",
        "symbol": "qowlets",
        "deployer": "0x2a3ea23b605a181d7a24dc05a5b960427650c83d",
        "block": 142053788,
        "ts": "2026-12-19T17:17:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6097e6e5c0f284d4fb6f7ed0c4e9400ac1b62494",
        "name": "Soja Monkey",
        "symbol": "soja",
        "deployer": "0x2a3ea23b605a181d7a24dc05a5b960427650c83d",
        "block": 142053788,
        "ts": "2026-12-19T17:17:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcde1d84fdc4211eaa4b96959ded957dd6b084af7",
        "name": "Sane Alexander",
        "symbol": "alex",
        "deployer": "0xf3e7b40eda7f8a914ca98ff118a5e3466dd190ce",
        "block": 142053783,
        "ts": "2026-12-19T17:17:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd81b73aa8b5df76993041da5ce973597cef57402",
        "name": "Top Blasting Pays",
        "symbol": "TBP",
        "deployer": "0xf10c2c172743ff6bad05e3c97df7d7ff4bb1b69c",
        "block": 142053634,
        "ts": "2026-12-19T17:17:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb8ed257f5eeef6f0f47edf84829c46d25196e835",
        "name": "Watchword",
        "symbol": "WTWD",
        "deployer": "0xec02ea5832e7258ca934ee7b00a5057ba8dbcfb6",
        "block": 142053573,
        "ts": "2026-12-19T17:17:35.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x300c73392475576d919378b038df2bb4a6927777",
        "name": "Zorp",
        "symbol": "ZORP",
        "deployer": "0x21853863aeec000ebfa52e46b366fdf2ac02ca6b",
        "block": 142053531,
        "ts": "2026-12-19T17:17:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7595188ae74f00601d9a956057442620db6e8a65",
        "name": "MR CAT",
        "symbol": "mrcat",
        "deployer": "0xf3f0cacaedf74a82364d5c8c75f12a3e70e2bc6e",
        "block": 142053497,
        "ts": "2026-12-19T17:17:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6727f09e800a6b411f60e5db8cd70dd016473094",
        "name": "Local Dog",
        "symbol": "local",
        "deployer": "0xc62c32c347a54f7a8d7d4fdc57eb339d2566716f",
        "block": 142053497,
        "ts": "2026-12-19T17:17:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3a85f881dd55dfd98ef29d82959c3ce9ec5c1408",
        "name": "X Corporation",
        "symbol": "XCORP",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 142053463,
        "ts": "2026-12-19T17:17:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2fce89155837a79007281cb107cbe3b8807cee99",
        "name": "The SpaceX Ape",
        "symbol": "Djungelskog",
        "deployer": "0x98abb4c0697936531a896bc0ad57b62682c787e7",
        "block": 142053382,
        "ts": "2026-12-19T17:17:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7cdc89fbfc25e48ebb991421db71fd21a4bd27fe",
        "name": "Effective Optimism",
        "symbol": "OPTIMISM",
        "deployer": "0xf3f038bed965996b7782d647f511326caccc7f3a",
        "block": 142053122,
        "ts": "2026-12-19T17:16:43.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x0b52e4fb3855823b6c1028b917cdf5441e2a9aee",
        "name": "bookedcrook.com",
        "symbol": "CROOKCOIN",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 142053091,
        "ts": "2026-12-19T17:16:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x95300b9712c4287566ef96b24bfad36bb9087c2d",
        "name": "Cookiecoin",
        "symbol": "COOKIE",
        "deployer": "0x4f5c3643d15f92867553204e992064832562852a",
        "block": 142053031,
        "ts": "2026-12-19T17:16:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb656c5a6e26325e8dcbd8a7842dadcc5744a7777",
        "name": "Museolana",
        "symbol": "MUSE",
        "deployer": "0x980b9bb5b3163638e0a35f8f26ff40547b16e2a9",
        "block": 142052898,
        "ts": "2026-12-19T17:16:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe108d105c539fcbd568ad81667a1487db403e73d",
        "name": "PISTON",
        "symbol": "PISTON",
        "deployer": "0xe07d14621eb17cfd75da4c1821db0b79c5b9c697",
        "block": 142052826,
        "ts": "2026-12-19T17:16:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1ecbcb568c19e1da30c92e3450fda01b284814f6",
        "name": "The New York Times",
        "symbol": "NYT Coin",
        "deployer": "0x60bff7085fd3b0e44baec75ef3f6bbf91b73901e",
        "block": 142052706,
        "ts": "2026-12-19T17:15:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x19e2b52fc1607786d0645e4ef21a2bd45ad71943",
        "name": "WEN_VLAD?",
        "symbol": "WEN",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 142052705,
        "ts": "2026-12-19T17:15:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8004a169fb4a3325136eb29fa0ceb6d2e539a432",
        "name": "AgentIdentity",
        "symbol": "AGENT",
        "deployer": "0x7937777ebee338b6ce4433a92cf850ce244b4764",
        "block": 142052581,
        "ts": "2026-12-19T17:15:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2c95399f93c1ffa07a9b0f3788f6a585b5183467",
        "name": "Stockmon Grub",
        "symbol": "GRUB",
        "deployer": "0xaa9385d198596fdc0c239a94d7d913c5288ae3aa",
        "block": 142052214,
        "ts": "2026-12-19T17:14:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb3d3c1166e389e20e482bc73d0ade3c7932c0f50",
        "name": "Mobs V3 Test",
        "symbol": "MOBST3",
        "deployer": "0xf57a3b535b68df4381790482ba0d1aeb29fe6b6c",
        "block": 142052203,
        "ts": "2026-12-19T17:14:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5c8f318b47378be948090b19c881ea4418c0722b",
        "name": "Fantasy Index",
        "symbol": "FIX6900",
        "deployer": "0x93aed16f7fb3bbd71149aee24fe9b1c0fd5bdd48",
        "block": 142052152,
        "ts": "2026-12-19T17:14:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdb60ec743a7641e6582520fb54b134cc2aee47c1",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x66def88c5a590e13527a8125225ca71c9628cf14",
        "block": 142052094,
        "ts": "2026-12-19T17:14:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcf5751e3fd6889f7cb7b2fa2adf479a61cc97287",
        "name": "The SpaceX Bear",
        "symbol": "GiGi",
        "deployer": "0x66def88c5a590e13527a8125225ca71c9628cf14",
        "block": 142051978,
        "ts": "2026-12-19T17:14:21.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x0f66797c6b27e54245d502a535bbd7dae7d44fff",
        "name": "Roaring Kitty",
        "symbol": "Donut",
        "deployer": "0xbe6ef9631ba991df34c3d3186a8cd043d2348e08",
        "block": 142051904,
        "ts": "2026-12-19T17:14:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x66c833cdc60b5751a7a37410f361f5212a280ec4",
        "name": "PISTON",
        "symbol": "PISTON",
        "deployer": "0xf3c882f4a1bc565e2b27842653c29fa23262f9d5",
        "block": 142051893,
        "ts": "2026-12-19T17:14:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xae8f7575480ca12ee4f3ccc534892df318886184",
        "name": "Effective Optimism",
        "symbol": "OPTIMISM",
        "deployer": "0x47d72568e7b42b365254db236692c0438193b1f4",
        "block": 142051607,
        "ts": "2026-12-19T17:13:37.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xd82250b2067f1f891e1ca8822df009fabbc49769",
        "name": "Recursive Onchain Liquidity Loop",
        "symbol": "ROLL",
        "deployer": "0xa5cc5f57f2d787d5d76b239af7b75a5728c53356",
        "block": 142051600,
        "ts": "2026-12-19T17:13:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x39ba87ef3a129ef38b84d779eb1ee47c1310678b",
        "name": "BrownFi V3",
        "symbol": "BF-V3",
        "deployer": "0xcc4bc7882d5ec4a3716e589ab3d816b61ae47a1a",
        "block": 142051484,
        "ts": "2026-12-19T17:13:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3ad29a3825f36e86c9e2aee41dd64b41330ac57f",
        "name": "PixelBots",
        "symbol": "PXBOT",
        "deployer": "0x98ff92da58969d6cebd54ca908a90f5b85ff6f39",
        "block": 142051340,
        "ts": "2026-12-19T17:13:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9376d74ef8b491874dbb9b99282906de24fda51b",
        "name": "ClaudeX",
        "symbol": "CLAUDEX",
        "deployer": "0x8169e18b9f4707d295e6291b2d3d4a8016c4cf82",
        "block": 142051192,
        "ts": "2026-12-19T17:12:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1e26a1c3204db5a941b76dc0f8f1e2e8a3d57777",
        "name": "DiscordPad",
        "symbol": "DPAD",
        "deployer": "0xe26a8a93a803f6dcc9355da3beac69d733ddfd5d",
        "block": 142051191,
        "ts": "2026-12-19T17:12:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x27a9060e67f872c571a7d9ec620205ff0abf01d5",
        "name": "JIN",
        "symbol": "0X11CA591F2FBFA5",
        "deployer": "0x11ca591f2fbfa5de9f30f917230c450c82215952",
        "block": 142050908,
        "ts": "2026-12-19T17:12:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x45707858edac1aa45d2b7666cb753acb8ed3df16",
        "name": "Shadow Orixa",
        "symbol": "ORX",
        "deployer": "0x56820440d88ca02951544983b3cbf84fa85754e5",
        "block": 142050768,
        "ts": "2026-12-19T17:12:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf2ed223353e0e6f7ce625e89610de1f7b5f0b891",
        "name": "Be Like Neel",
        "symbol": "NEEL",
        "deployer": "0x85e1168ba5089d47605185129866a273b93303ea",
        "block": 142050717,
        "ts": "2026-12-19T17:11:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x173ee6cf20e5ec0ae9ea7d80369917dab7bc80da",
        "name": "PISTON",
        "symbol": "PISTON",
        "deployer": "0xe1d16c28744f268ff110c7b93cdb66048a8ca0f8",
        "block": 142050599,
        "ts": "2026-12-19T17:11:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe74a47b00eddd2f1fbf44cdc91a89b04658a8791",
        "name": "Sakura",
        "symbol": "SAKURA",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 142050471,
        "ts": "2026-12-19T17:11:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x35525dfa79d049175191b22605f97c48abb7b1e2",
        "name": "Vyron",
        "symbol": "VYRON",
        "deployer": "0x96b11dbbd4a69ac3bb070b2630bd86903d6e73b8",
        "block": 142050425,
        "ts": "2026-12-19T17:11:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3d3909a6e3bfa4d60631bec859de0c84d72c4842",
        "name": "Recursive Onchain Liquidity Loop",
        "symbol": "ROLL",
        "deployer": "0x31508b037044aae33dbe577c595ed1d1fdd1ebe9",
        "block": 142050194,
        "ts": "2026-12-19T17:10:56.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
