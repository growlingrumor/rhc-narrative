/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-08T23:44:43.000Z",
    "opened_at": "2026-12-08T22:44:43.000Z",
    "window_hours": 1,
    "head_block": 133458007,
    "start_block": 133423826,
    "blocks_scanned": 34181,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 286,
    "unnamed_contracts": 20,
    "via_factory": 279,
    "no_receipt": 0,
    "candidates": 306,
    "mint_events": 20363,
    "deployers": 173,
    "roots": 377,
    "cleared_multiple": 252,
    "failed_gates": 246,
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
      "american",
      "ever-gme-greatest",
      "party-america"
    ],
    "top": {
      "root": "american",
      "launches": 6,
      "deployers": 6,
      "baseline_share": 0.0013,
      "multiple": 16.1,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "american",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0013,
        "multiple": 16.1,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "ever",
        "launches": 18,
        "deployers": 16,
        "baseline_share": 0.0004,
        "multiple": 157.3,
        "state": "MERGED",
        "reason": "ever + gme co-occur 79%, merged to ever-gme-greatest"
      },
      {
        "root": "party",
        "launches": 17,
        "deployers": 13,
        "baseline_share": 0.0004,
        "multiple": 148.6,
        "state": "MERGED",
        "reason": "party + america co-occur 71%, merged to party-america"
      },
      {
        "root": "gme",
        "launches": 16,
        "deployers": 16,
        "baseline_share": 0.0018,
        "multiple": 31.1,
        "state": "MERGED",
        "reason": "ever + gme co-occur 79%, merged to ever-gme-greatest"
      },
      {
        "root": "greatest",
        "launches": 13,
        "deployers": 13,
        "baseline_share": 0.0004,
        "multiple": 113.6,
        "state": "MERGED",
        "reason": "ever + gme co-occur 79%, merged to ever-gme-greatest"
      },
      {
        "root": "america",
        "launches": 12,
        "deployers": 10,
        "baseline_share": 0.0013,
        "multiple": 32.3,
        "state": "MERGED",
        "reason": "party + america co-occur 71%, merged to party-america"
      },
      {
        "root": "uniswap",
        "launches": 17,
        "deployers": 17,
        "baseline_share": 0.0509,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "uniswap: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 15,
        "deployers": 15,
        "baseline_share": 0.0424,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "uni: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 9,
        "deployers": 5,
        "baseline_share": 0.0513,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "robinhood: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "buy",
        "launches": 7,
        "deployers": 5,
        "baseline_share": 0.0012,
        "multiple": 20.4,
        "state": "THIN",
        "reason": "buy: 5 deployers < 6 required"
      },
      {
        "root": "usdg",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0203,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "usdg: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.013,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "cat: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "gayest",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 43.7,
        "state": "THIN",
        "reason": "gayest: 4 deployers < 6 required"
      },
      {
        "root": "ghood",
        "launches": 5,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 43.7,
        "state": "THIN",
        "reason": "ghood: 3 deployers < 6 required"
      },
      {
        "root": "retire",
        "launches": 5,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 43.7,
        "state": "THIN",
        "reason": "retire: 3 deployers < 6 required"
      },
      {
        "root": "sodl",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 43.7,
        "state": "THIN",
        "reason": "sodl: 5 deployers < 6 required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "nft: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "act",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 35,
        "state": "THIN",
        "reason": "act: 4 launches < 5 required"
      },
      {
        "root": "hands",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 35,
        "state": "THIN",
        "reason": "hands: 4 launches < 5 required"
      },
      {
        "root": "hearing",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 35,
        "state": "THIN",
        "reason": "hearing: 4 launches < 5 required"
      },
      {
        "root": "neuralese",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 35,
        "state": "THIN",
        "reason": "neuralese: 4 launches < 5 required"
      },
      {
        "root": "rumors",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 35,
        "state": "THIN",
        "reason": "rumors: 4 launches < 5 required"
      },
      {
        "root": "takeover",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 35,
        "state": "THIN",
        "reason": "takeover: 4 launches < 5 required"
      },
      {
        "root": "testicular",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 35,
        "state": "THIN",
        "reason": "testicular: 4 launches < 5 required"
      },
      {
        "root": "paper",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0008,
        "multiple": 17.5,
        "state": "THIN",
        "reason": "paper: 4 launches < 5 required"
      },
      {
        "root": "nvidia",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0019,
        "multiple": 7.4,
        "state": "THIN",
        "reason": "nvidia: 4 launches < 5 required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "aero: 2.5x over baseline < 6.0x required"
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
        "multiple": 26.2,
        "state": "THIN",
        "reason": "adam: 3 launches < 5 required"
      },
      {
        "root": "amep",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26.2,
        "state": "THIN",
        "reason": "amep: 3 launches < 5 required"
      },
      {
        "root": "gaystop",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26.2,
        "state": "THIN",
        "reason": "gaystop: 3 launches < 5 required"
      },
      {
        "root": "nakamoto",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26.2,
        "state": "THIN",
        "reason": "nakamoto: 3 launches < 5 required"
      },
      {
        "root": "ncat",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26.2,
        "state": "THIN",
        "reason": "ncat: 3 launches < 5 required"
      },
      {
        "root": "puppy",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26.2,
        "state": "THIN",
        "reason": "puppy: 3 launches < 5 required"
      },
      {
        "root": "puppycoin",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26.2,
        "state": "THIN",
        "reason": "puppycoin: 3 launches < 5 required"
      },
      {
        "root": "qk",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26.2,
        "state": "THIN",
        "reason": "qk: 3 launches < 5 required"
      },
      {
        "root": "quiet",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26.2,
        "state": "THIN",
        "reason": "quiet: 3 launches < 5 required"
      },
      {
        "root": "satoshi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 26.2,
        "state": "THIN",
        "reason": "satoshi: 3 launches < 5 required"
      },
      {
        "root": "kitty",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0006,
        "multiple": 17.5,
        "state": "THIN",
        "reason": "kitty: 3 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xd6ceb058447771da3b6607a73cc4f459da3d9674",
        "name": "Satoshi Nakamoto",
        "symbol": "ADAM",
        "deployer": "0x87f6b191f4ff0721bde90616f29e388028226f66",
        "block": 133457972,
        "ts": "2026-12-08T23:44:40.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8d20f05ddf7b1de078b74e13eba6f231dba08fa0",
        "name": "gloty",
        "symbol": "3000",
        "deployer": "0x68944c3d013f81fbdab0baa84505e5a25e59f8d3",
        "block": 133457872,
        "ts": "2026-12-08T23:44:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc499b156e556dd07cd2169b7da9d598edb0dc5ab",
        "name": "ful",
        "symbol": "$fulldvvd",
        "deployer": "0x68944c3d013f81fbdab0baa84505e5a25e59f8d3",
        "block": 133457737,
        "ts": "2026-12-08T23:44:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa8ac18c5aab5a0b8cd76f143c37c869f20507c0e",
        "name": "Mongang",
        "symbol": "MNG",
        "deployer": "0x68944c3d013f81fbdab0baa84505e5a25e59f8d3",
        "block": 133457611,
        "ts": "2026-12-08T23:44:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7642734eb519d67f4e2cd825b6d3b0272a137777",
        "name": "Mads Mikkelsen",
        "symbol": "MADS",
        "deployer": "0xbe969c5bc42f1e30814fbde46538451791e40187",
        "block": 133457557,
        "ts": "2026-12-08T23:43:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x59bcea7628f59c76a94ee6c02e74052a5a363a20",
        "name": "HOODPASS",
        "symbol": "HP",
        "deployer": "0x68944c3d013f81fbdab0baa84505e5a25e59f8d3",
        "block": 133457355,
        "ts": "2026-12-08T23:43:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x330134cddc3a132957c5c387a30bdee4207da49c",
        "name": "Buy and retire",
        "symbol": "401k",
        "deployer": "0x74f25e04ea55440f150af6ae16ba2bf653f49e3e",
        "block": 133457200,
        "ts": "2026-12-08T23:43:18.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xa3384481669a98bbba31ed80c0ad1780bfbb7777",
        "name": "Nvidia Cat",
        "symbol": "NCAT",
        "deployer": "0x22be0787ea7621328214b466d07bf3d2f5cda2b2",
        "block": 133456927,
        "ts": "2026-12-08T23:42:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x68a116b01a872ba21328d6bb09137b3343360a16",
        "name": "CLAY RUSH Awards",
        "symbol": "CLAYAWARD",
        "deployer": "0x62c749fcff5ab757ea3010a919d1ae0b30759650",
        "block": 133456907,
        "ts": "2026-12-08T23:42:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfa48d1a6181f1665e68daa2e956d7c91d65894f2",
        "name": "Nvidia Cat",
        "symbol": "NCAT",
        "deployer": "0xdf2237114d595e0bf4d35cbcdebcdf43c55c4669",
        "block": 133456881,
        "ts": "2026-12-08T23:42:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3a08eff5dd8261dcf0e6532d4aa2a2afb5d11e18",
        "name": "Nvidia Cat",
        "symbol": "NCAT",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 133456851,
        "ts": "2026-12-08T23:42:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8b225d47203a4a2487128150e4d147d120757777",
        "name": "The FOMO Onboarder",
        "symbol": "SEYONG",
        "deployer": "0x5ac9b0e10acdc0437a7f5fb72d75c73fa8fea805",
        "block": 133456786,
        "ts": "2026-12-08T23:42:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1198c1d021b36796aad6b5f86e7ac375553e0087",
        "name": "Party Of America",
        "symbol": "AMERICA",
        "deployer": "0xd4875af0ae4491868c1ad20c752232a6b54a3568",
        "block": 133456783,
        "ts": "2026-12-08T23:42:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa3f906a1a2649d69df18164693438ab148dc7777",
        "name": "Santa Inu",
        "symbol": "SANTAINU",
        "deployer": "0xb66a0d760090a9389b77a9b2726f797ab718e21b",
        "block": 133456573,
        "ts": "2026-12-08T23:42:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xef839ad8f1d490d25dcea06bc2098d3ea39cb15d",
        "name": "Staked MNTD",
        "symbol": "sMNTD",
        "deployer": "0xeca13a86173cddb53205031ec30125f0d1b8c0a4",
        "block": 133456461,
        "ts": "2026-12-08T23:41:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2508a6567e4e38ad0d377a3c9d2d07204ebc7777",
        "name": "Elyroute",
        "symbol": "ELYROUTE",
        "deployer": "0xa72d384419e08b0eeb43d96c73ba62b627de39a7",
        "block": 133456380,
        "ts": "2026-12-08T23:41:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1b7121b881d82e64b5a483c3d942d0b8914a331b",
        "name": "Elyroute",
        "symbol": "ELYROUTE",
        "deployer": "0x183f7f80c248e9ed2f60ce631e7d8143de930ae9",
        "block": 133456303,
        "ts": "2026-12-08T23:41:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5a8eb8f5277dabeae02a55108c2710e93fc79498",
        "name": "Buy and retire",
        "symbol": "401k",
        "deployer": "0x74f25e04ea55440f150af6ae16ba2bf653f49e3e",
        "block": 133456098,
        "ts": "2026-12-08T23:41:22.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x2601dac7a12618d55fc23251bc9db4391da76b5d",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xa5e6dac86cf80b19c2aeb6e9c6b0acafcc30629c",
        "block": 133455904,
        "ts": "2026-12-08T23:41:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x99c074aaad0564bdda8b9ee0f49d6399b2057777",
        "name": "Viralmas",
        "symbol": "VIRALMAS",
        "deployer": "0xbe969c5bc42f1e30814fbde46538451791e40187",
        "block": 133455110,
        "ts": "2026-12-08T23:39:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb90a19ff0af67f7779aff50a882a9cff42446400",
        "name": "Sandisk Corporation • Robinhood Token",
        "symbol": "SNDK",
        "deployer": "0x676d0de611b0ac8b95c4f4875eccbd0c0b54c230",
        "block": 133454667,
        "ts": "2026-12-08T23:38:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x69859b8f9280b8cf932a5dd20a4869d1751d52eb",
        "name": "Buy and retire",
        "symbol": "401k",
        "deployer": "0x74f25e04ea55440f150af6ae16ba2bf653f49e3e",
        "block": 133454597,
        "ts": "2026-12-08T23:38:47.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x9fe9a227a1a74492fe1097ffeb3b1636acf33df1",
        "name": "หมูชาซู",
        "symbol": "Suzy",
        "deployer": "0xa5e6dac86cf80b19c2aeb6e9c6b0acafcc30629c",
        "block": 133454487,
        "ts": "2026-12-08T23:38:36.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xb9c93f7febd0fef34e4dad7f231022e2c9e07777",
        "name": "Bitcoin Fund Trust",
        "symbol": "BFT",
        "deployer": "0x22be0787ea7621328214b466d07bf3d2f5cda2b2",
        "block": 133454439,
        "ts": "2026-12-08T23:38:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x10b0ae904d0dd875f7eb678521a6f48e1840b03a",
        "name": "QUACK",
        "symbol": "QUAC",
        "deployer": "0x5fbfc085a0fe6b61d62d8504bf0f909a09e53eb3",
        "block": 133454307,
        "ts": "2026-12-08T23:38:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x36ec28e437d69c3b8b0abe2468ef55c115f27777",
        "name": "Satoshi Nakamoto",
        "symbol": "ADAM",
        "deployer": "0x09e73465f650964f357e15692c6a9dc328baa38a",
        "block": 133454305,
        "ts": "2026-12-08T23:38:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x00000000eb7080cd447674962292248f3b6663b6",
        "name": "GateChainToken",
        "symbol": "GT",
        "deployer": "0x0e183f1d7286cc260761d15fc07514a39b5a36c2",
        "block": 133453923,
        "ts": "2026-12-08T23:37:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x10b5ae868d17ae16e1f249edcc99c17b99cedd3a",
        "name": "Party of America",
        "symbol": "AMERICA",
        "deployer": "0x87f6b191f4ff0721bde90616f29e388028226f66",
        "block": 133453590,
        "ts": "2026-12-08T23:37:04.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x537e45b161146101f39bf296d773fefda9317777",
        "name": "Satoshi Nakamoto",
        "symbol": "ADAM",
        "deployer": "0x5ac9b0e10acdc0437a7f5fb72d75c73fa8fea805",
        "block": 133453590,
        "ts": "2026-12-08T23:37:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0ef0c67fe858f3947ffb0a3dda4b0ff4d0da7777",
        "name": "Hearing Rumors",
        "symbol": "HR",
        "deployer": "0xb66a0d760090a9389b77a9b2726f797ab718e21b",
        "block": 133453579,
        "ts": "2026-12-08T23:37:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdb9b27748e11b4cae62c0433e06913e5c3941e18",
        "name": "Hearing Rumors",
        "symbol": "HR",
        "deployer": "0x3f39b03c695a928781b29d3c605fa041c32be75e",
        "block": 133453299,
        "ts": "2026-12-08T23:36:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5be5b092ad0d1f0c81f394f0e00086196115779c",
        "name": "Goldstein Robinhood Chain Index",
        "symbol": "gHOOD",
        "deployer": "0x56ac4f73acf7376c753d6c18ced8c860e38c0274",
        "block": 133452925,
        "ts": "2026-12-08T23:35:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x202b42eaf1eb5b24b3dbe01a53d9411a2c5d1e18",
        "name": "Cloudflare",
        "symbol": "CLOUDFLARE",
        "deployer": "0x8c2ea65ee3922a66d8efbe0afc3a7e5a75c15cc7",
        "block": 133452732,
        "ts": "2026-12-08T23:35:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x91f26e128e70a50d99178971c9c8f74b99067777",
        "name": "Hood Bull",
        "symbol": "HOO",
        "deployer": "0xa72d384419e08b0eeb43d96c73ba62b627de39a7",
        "block": 133452622,
        "ts": "2026-12-08T23:35:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd0601ce157db5bdc3162bbac2a2c8af5320d9eec",
        "name": "NVIDIA • Robinhood Token",
        "symbol": "NVDA",
        "deployer": "0x5fba9f0fcb897d1a9ac3510c1b7943a1663c9fd1",
        "block": 133452620,
        "ts": "2026-12-08T23:35:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x299a9217fa8c108ea28bfe8d18b749d8cc87dfb1",
        "name": "TAKS12",
        "symbol": "T",
        "deployer": "0x68944c3d013f81fbdab0baa84505e5a25e59f8d3",
        "block": 133452613,
        "ts": "2026-12-08T23:35:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa6bb107537fd29da85f192bd79fd90d81689b521",
        "name": "Asian Lives Matter",
        "symbol": "ALM",
        "deployer": "0x2da7268986cf5ec385fdb67a38684d48946b7a9b",
        "block": 133452603,
        "ts": "2026-12-08T23:35:21.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x144400e9c0b7b033153394258d2b6e9c637ce971",
        "name": "Index Basket 401k",
        "symbol": "IB-401k",
        "deployer": "0x82408c5b75c3a540a7983d9d26382ebe085dd03c",
        "block": 133452585,
        "ts": "2026-12-08T23:35:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9d6b4f074a8b11e4f92f658e3dc45ea319228f9a",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x4eac94e83b06ba5d62c5605bc0bbf65b9cc1b123",
        "block": 133452518,
        "ts": "2026-12-08T23:35:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe84dd3ec4764dd9d60894a738c19d5b78d568350",
        "name": "Hood Bull",
        "symbol": "HOO",
        "deployer": "0x8e2e58a31530f375ea159f117b170ace921d4170",
        "block": 133452456,
        "ts": "2026-12-08T23:35:06.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
