/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-18T22:23:18.000Z",
    "opened_at": "2026-12-18T21:23:18.000Z",
    "window_hours": 1,
    "head_block": 141465292,
    "start_block": 141430592,
    "blocks_scanned": 34700,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 331,
    "unnamed_contracts": 10,
    "via_factory": 321,
    "no_receipt": 0,
    "candidates": 341,
    "mint_events": 15598,
    "deployers": 207,
    "roots": 448,
    "cleared_multiple": 305,
    "failed_gates": 296,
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
      "altman",
      "intelligence-golden-artificial",
      "retriever-super",
      "silicon-zenith-znsi"
    ],
    "top": {
      "root": "altman",
      "launches": 9,
      "deployers": 9,
      "baseline_share": 0.0004,
      "multiple": 68,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "altman",
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0004,
        "multiple": 68,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "intelligence",
        "launches": 20,
        "deployers": 17,
        "baseline_share": 0.0036,
        "multiple": 16.8,
        "state": "MERGED",
        "reason": "intelligence + golden co-occur 75%, merged to intelligence-golden-artificial"
      },
      {
        "root": "golden",
        "launches": 19,
        "deployers": 17,
        "baseline_share": 0.0004,
        "multiple": 143.5,
        "state": "MERGED",
        "reason": "intelligence + golden co-occur 75%, merged to intelligence-golden-artificial"
      },
      {
        "root": "artificial",
        "launches": 16,
        "deployers": 14,
        "baseline_share": 0.001,
        "multiple": 48.3,
        "state": "MERGED",
        "reason": "intelligence + golden co-occur 75%, merged to intelligence-golden-artificial"
      },
      {
        "root": "retriever",
        "launches": 7,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 52.9,
        "state": "MERGED",
        "reason": "retriever + super co-occur 75%, merged to retriever-super"
      },
      {
        "root": "silicon",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 52.9,
        "state": "MERGED",
        "reason": "silicon + zenith co-occur 100%, merged to silicon-zenith-znsi"
      },
      {
        "root": "zenith",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 52.9,
        "state": "MERGED",
        "reason": "silicon + zenith co-occur 100%, merged to silicon-zenith-znsi"
      },
      {
        "root": "znsi",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 52.9,
        "state": "MERGED",
        "reason": "silicon + zenith co-occur 100%, merged to silicon-zenith-znsi"
      },
      {
        "root": "super",
        "launches": 7,
        "deployers": 6,
        "baseline_share": 0.0032,
        "multiple": 6.6,
        "state": "MERGED",
        "reason": "retriever + super co-occur 75%, merged to retriever-super"
      },
      {
        "root": "robinhood",
        "launches": 20,
        "deployers": 12,
        "baseline_share": 0.0513,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "robinhood: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 14,
        "deployers": 13,
        "baseline_share": 0.0509,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "uniswap: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 12,
        "deployers": 11,
        "baseline_share": 0.0424,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "uni: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "game",
        "launches": 11,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 66.5,
        "state": "THIN",
        "reason": "game: 1 deployers < 6 required"
      },
      {
        "root": "bond",
        "launches": 11,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 41.5,
        "state": "THIN",
        "reason": "bond: 1 deployers < 6 required"
      },
      {
        "root": "usdg",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0203,
        "multiple": 1,
        "state": "BELOW",
        "reason": "usdg: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 6,
        "deployers": 4,
        "baseline_share": 0.0056,
        "multiple": 3.2,
        "state": "BELOW",
        "reason": "aero: 3.2x over baseline < 6.0x required"
      },
      {
        "root": "dennis",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 37.8,
        "state": "THIN",
        "reason": "dennis: 4 deployers < 6 required"
      },
      {
        "root": "dragon",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 37.8,
        "state": "THIN",
        "reason": "dragon: 5 deployers < 6 required"
      },
      {
        "root": "dev",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0005,
        "multiple": 30.2,
        "state": "THIN",
        "reason": "dev: 5 deployers < 6 required"
      },
      {
        "root": "roblox",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0011,
        "multiple": 13.7,
        "state": "THIN",
        "reason": "roblox: 5 deployers < 6 required"
      },
      {
        "root": "ai",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0081,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "ai: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 5,
        "deployers": 3,
        "baseline_share": 0.0083,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "volatile: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "squirrel",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 30.2,
        "state": "THIN",
        "reason": "squirrel: 4 launches < 5 required"
      },
      {
        "root": "reserve",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0005,
        "multiple": 24.2,
        "state": "THIN",
        "reason": "reserve: 4 launches < 5 required"
      },
      {
        "root": "doge",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0012,
        "multiple": 10.1,
        "state": "THIN",
        "reason": "doge: 4 launches < 5 required"
      },
      {
        "root": "bot",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0025,
        "multiple": 4.8,
        "state": "BELOW",
        "reason": "bot: 4.8x over baseline < 6.0x required"
      },
      {
        "root": "long",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0059,
        "multiple": 2,
        "state": "BELOW",
        "reason": "long: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0069,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "staked: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0072,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "cow: 1.7x over baseline < 6.0x required"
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
        "root": "denniis",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 22.7,
        "state": "THIN",
        "reason": "denniis: 3 launches < 5 required"
      },
      {
        "root": "godel",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 22.7,
        "state": "THIN",
        "reason": "godel: 3 launches < 5 required"
      },
      {
        "root": "lie",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 22.7,
        "state": "THIN",
        "reason": "lie: 3 launches < 5 required"
      },
      {
        "root": "peanut",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.7,
        "state": "THIN",
        "reason": "peanut: 3 launches < 5 required"
      },
      {
        "root": "pelican",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 22.7,
        "state": "THIN",
        "reason": "pelican: 3 launches < 5 required"
      },
      {
        "root": "pnut",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.7,
        "state": "THIN",
        "reason": "pnut: 3 launches < 5 required"
      },
      {
        "root": "scam",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 22.7,
        "state": "THIN",
        "reason": "scam: 3 launches < 5 required"
      },
      {
        "root": "slop",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 22.7,
        "state": "THIN",
        "reason": "slop: 3 launches < 5 required"
      },
      {
        "root": "trd",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 22.7,
        "state": "THIN",
        "reason": "trd: 3 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xdf5c54be8ae6a825ddcd19809100eb7cff55fb7f",
        "name": "Bot The Trencher",
        "symbol": "BOT",
        "deployer": "0xd9bde9739388f303718489f5de1c854dce7f4aa7",
        "block": 141464585,
        "ts": "2026-12-18T22:22:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe1daba7da8c4eb6ecef097cef6ecc779988c7777",
        "name": "Anime Jesus",
        "symbol": "JESUS",
        "deployer": "0xfe2cb6b8c284d632390268d8007873ac5865db0b",
        "block": 141464423,
        "ts": "2026-12-18T22:21:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x55ff9f76492a312d1396ae23c3d09c5723377777",
        "name": "Rattle Mascot",
        "symbol": "SNEK",
        "deployer": "0xbbe076844ad4d976806a346e82bdb380b53d5f24",
        "block": 141464393,
        "ts": "2026-12-18T22:21:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x342428a776505dfccd6c2f5e497fe1d751f32144",
        "name": "Bot The Trencher",
        "symbol": "BOT",
        "deployer": "0xfd4102531f9a20101a9f7e42c76c253362c710c8",
        "block": 141464180,
        "ts": "2026-12-18T22:21:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3ae58ad1a1cb646517959e3420babecf81100815",
        "name": "Bot The Trencher",
        "symbol": "BOT",
        "deployer": "0xdf2237114d595e0bf4d35cbcdebcdf43c55c4669",
        "block": 141464096,
        "ts": "2026-12-18T22:21:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x05001b3adf7d6d5a6f476735d3953b8af50d9413",
        "name": "RobinWood",
        "symbol": "PLANK",
        "deployer": "0x6babba5f2406f6e44d9f582d99feb2e5223a83ee",
        "block": 141464026,
        "ts": "2026-12-18T22:21:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbe989c3679678418044916d86237666ed8d36eb9",
        "name": "xCoin",
        "symbol": "xCoin",
        "deployer": "0xd1fd0401d3a0a56bc8796c8ed334d297b7bb1c42",
        "block": 141464022,
        "ts": "2026-12-18T22:21:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0eceb0d38a7be2a26f3d726fb5b2bd267603dea7",
        "name": "TradeBot",
        "symbol": "TRADEBOT",
        "deployer": "0xae57055c8f388a4966073e8663d5421d898a71f6",
        "block": 141464010,
        "ts": "2026-12-18T22:21:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf6dbcdd8c57cc7f4510c42c067ee1f29c8b83b63",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x645ec4901e139b104525c963ac1940d1f43f6346",
        "block": 141463959,
        "ts": "2026-12-18T22:20:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5d23b61f012ca6e3517ceda967fd764015752b98",
        "name": "Bot Coin",
        "symbol": "BOT",
        "deployer": "0xfd4102531f9a20101a9f7e42c76c253362c710c8",
        "block": 141463945,
        "ts": "2026-12-18T22:20:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x01eb1942acec82fc5908437812d11b024efc1e18",
        "name": "Updog",
        "symbol": "UPDOG",
        "deployer": "0x458e9cfc2d830dc054c2023bdcdb10c9bd3b5d8c",
        "block": 141463850,
        "ts": "2026-12-18T22:20:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2789def57324e9205aa06a47ed3be110174cc769",
        "name": "Wrapped Coinbase • Robinhood Token",
        "symbol": "wCOIN",
        "deployer": "0x772890c605342bcd69fc712ac242674156195028",
        "block": 141463735,
        "ts": "2026-12-18T22:20:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf8e0ab443098c0738489b5baffbd32a1341f2289",
        "name": "Borro USDG",
        "symbol": "bUSDG",
        "deployer": "0x3a17bfff7c6fb05f8c49d3d7181849e531026896",
        "block": 141463465,
        "ts": "2026-12-18T22:20:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa06c9a48bbd6d2e666cb44c915b47ae3bec41e18",
        "name": "Rattle Mascot",
        "symbol": "SNEK",
        "deployer": "0x458e9cfc2d830dc054c2023bdcdb10c9bd3b5d8c",
        "block": 141463138,
        "ts": "2026-12-18T22:19:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x27eacb875a11ec558b2c4b929259c2451765a388",
        "name": "punksondrugs",
        "symbol": "drugs",
        "deployer": "0x447087c5fef2691ad201459a92bc9d859bc605d2",
        "block": 141462817,
        "ts": "2026-12-18T22:18:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8697bb63743678640710b1270e98772a29642b3c",
        "name": "Volatile AMM - WETH/UP",
        "symbol": "vAMM-WETH/UP",
        "deployer": "0x3a06a6a45cbc2bae7390262848af20d02ccdb62d",
        "block": 141462703,
        "ts": "2026-12-18T22:18:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4903d9fc6e2eda180cebe4d69dcb6de442217777",
        "name": "Gödel",
        "symbol": "Gödel",
        "deployer": "0x4f845ba97596a596772ca8aebc94d459d3ef7eff",
        "block": 141462636,
        "ts": "2026-12-18T22:18:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x12a35667e08ef14189ff6dde0ad18ada281cec16",
        "name": "Warren Currency",
        "symbol": "WARREN",
        "deployer": "0x645ec4901e139b104525c963ac1940d1f43f6346",
        "block": 141462558,
        "ts": "2026-12-18T22:18:30.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x62dbf6a666a27e69507ccd41855db5b4358cb180",
        "name": "Topaz Auto Manage WETH/PONS",
        "symbol": "tAM-WETH-PONS",
        "deployer": "0x1efa651a43a2e459f84a2bf660e83d42af608f90",
        "block": 141462545,
        "ts": "2026-12-18T22:18:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x021dd7d5e81d450af8a7f646eadef31338621e18",
        "name": "distributewealth.fun",
        "symbol": "DISTRIBUTEWEALT",
        "deployer": "0xc3cace611140a47d1ed57a4a4b5fe759cc1c378d",
        "block": 141462258,
        "ts": "2026-12-18T22:17:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcec185eb182c47d1ba1efc84e6959e18cd620be4",
        "name": "Coinbase Wrapped BTC",
        "symbol": "cbBTC",
        "deployer": "0x5bdc236bfb825b9e2bcb5470bac37dcc46f7d952",
        "block": 141462032,
        "ts": "2026-12-18T22:17:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xac8327c665b482c4d2480ecf34de7b13bb9c1e18",
        "name": "Dragon Reserve",
        "symbol": "DRAGONRESERVE",
        "deployer": "0x5f10d149220bf6d43fa73f770a0a9daeef6a3862",
        "block": 141461555,
        "ts": "2026-12-18T22:16:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5b20c9d06d759ad395e2d614ab3fbc86f317e13d",
        "name": "Chop RAETO",
        "symbol": "chRAETO",
        "deployer": "0x6eba1749e3c58f14316b1767079c0e2269077af5",
        "block": 141461494,
        "ts": "2026-12-18T22:16:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdee8decce44382fabca85d56bd0545228de31e18",
        "name": "Gödel",
        "symbol": "GODEL",
        "deployer": "0x90bd9fb7d3078cb9cabf642798830696bfe51de5",
        "block": 141461415,
        "ts": "2026-12-18T22:16:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc8da473ac83ed71d1715264976c3ef422b73ed1d",
        "name": "Ramses Volatile - r33/fBOMB on Robinhood💥",
        "symbol": "Volatile - r33/fBOMB on Robinhood💥",
        "deployer": "0xbe0ca442d6b7d81e0faa7dbfd09331019f893f89",
        "block": 141461340,
        "ts": "2026-12-18T22:16:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x933e51d1063240f93e2a990a1ca79db853735b9c",
        "name": "Ramses Volatile - RAM/fBOMB on Robinhood💥",
        "symbol": "Volatile - RAM/fBOMB on Robinhood💥",
        "deployer": "0xbe0ca442d6b7d81e0faa7dbfd09331019f893f89",
        "block": 141461340,
        "ts": "2026-12-18T22:16:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd9d674b04a72affe00e06385535eaac10b988fca",
        "name": "Project Mars",
        "symbol": "DRILL",
        "deployer": "0xdb93342558502d4f522e774eac55d71bff8e6130",
        "block": 141461303,
        "ts": "2026-12-18T22:16:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbd1d602a52efd6155b4ebee5f049f92621361e18",
        "name": "Tesla Bullish",
        "symbol": "TESLA",
        "deployer": "0xc3cace611140a47d1ed57a4a4b5fe759cc1c378d",
        "block": 141461300,
        "ts": "2026-12-18T22:16:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8916294ee35da14bea97d5e065606464688d1e18",
        "name": "Gödel",
        "symbol": "GDEL",
        "deployer": "0xf7093908040391c187f7644c4e42f7fe6f76cc88",
        "block": 141461242,
        "ts": "2026-12-18T22:16:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x94c8290f0d8f5b6fc37c35b09a29a4fa2735d8e4",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xfe4af3f772fdad5d5f7c0efdd663a9718cefb2ed",
        "block": 141461173,
        "ts": "2026-12-18T22:15:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6097c97446606f4d916286f73d381d032cde7757",
        "name": "gHOOD Short",
        "symbol": "gsHOOD",
        "deployer": "0x16c3177e51815b298f88df9291505340bef9b38e",
        "block": 141461172,
        "ts": "2026-12-18T22:15:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x19e2b52fc1607786d0645e4ef21a2bd45ad71943",
        "name": "WEN_VLAD?",
        "symbol": "WEN",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 141461133,
        "ts": "2026-12-18T22:15:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfade08a8b0d70ff730ab204cef0521d37ca01e18",
        "name": "distributewealth.fun",
        "symbol": "DISTRIBUTE",
        "deployer": "0xd20278dc748cfe4a381e8969751873f1ab80cce4",
        "block": 141461020,
        "ts": "2026-12-18T22:15:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8bcbc10de0c9d9dd9779155fd17ae00ed1953b00",
        "name": "Sterling",
        "symbol": "STERLING",
        "deployer": "0x83771d510e7a906f64c5877abe04fcd75150fbed",
        "block": 141460963,
        "ts": "2026-12-18T22:15:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc0b91c28da88a3a2da091111d251e4fc712b8a75",
        "name": "Naughty Kids",
        "symbol": "NaughtyKids",
        "deployer": "0xf1d2f2ba7202b6e9d747d135849eb9c0c70503dd",
        "block": 141460906,
        "ts": "2026-12-18T22:15:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4ae29c7eb23bd9517807f4eff41b6578bdf31e18",
        "name": "Ask Long AI",
        "symbol": "ASK",
        "deployer": "0xb28cb36b670ea176f3b7ab3d4aa319cdec4009a4",
        "block": 141460832,
        "ts": "2026-12-18T22:15:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2473fc2531050187446519cb53da77c21f730d5f",
        "name": "Wrapped NVIDIA • Robinhood Token",
        "symbol": "wNVDA",
        "deployer": "0x772890c605342bcd69fc712ac242674156195028",
        "block": 141460507,
        "ts": "2026-12-18T22:14:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x034107a56f21890b6aa5022213068edf026c9577",
        "name": "Sterling",
        "symbol": "STERLING",
        "deployer": "0x73af85f6ebcaa591335fcdd0560b6a7c0bb8fa7e",
        "block": 141460482,
        "ts": "2026-12-18T22:14:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x30de7ae4c9578d110a97367ede9f7765cdce06ea",
        "name": "Pangea",
        "symbol": "PANGEA",
        "deployer": "0xe93685f3bba03016f02bd1828badd6195988d950",
        "block": 141460379,
        "ts": "2026-12-18T22:14:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8018ee3ad3c0321be0e69536733cd28e29564dd4",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xa764931b24fe991e8d27c9a96b8d1ec289ade4ef",
        "block": 141460022,
        "ts": "2026-12-18T22:13:58.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
