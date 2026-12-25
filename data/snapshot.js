/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-25T06:25:05.000Z",
    "opened_at": "2026-12-25T05:25:05.000Z",
    "window_hours": 1,
    "head_block": 146196179,
    "start_block": 146167892,
    "blocks_scanned": 28287,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 210,
    "unnamed_contracts": 1,
    "via_factory": 201,
    "no_receipt": 0,
    "candidates": 211,
    "mint_events": 6716,
    "deployers": 135,
    "roots": 311,
    "cleared_multiple": 218,
    "failed_gates": 217,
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
      "rh"
    ],
    "top": {
      "root": "rh",
      "launches": 10,
      "deployers": 6,
      "baseline_share": 0.0036,
      "multiple": 13.2,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "rh",
        "launches": 10,
        "deployers": 6,
        "baseline_share": 0.0036,
        "multiple": 13.2,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "nft",
        "launches": 12,
        "deployers": 8,
        "baseline_share": 0.0201,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "nft: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "drop",
        "launches": 8,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 95.2,
        "state": "THIN",
        "reason": "drop: 4 deployers < 6 required"
      },
      {
        "root": "uniswap",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0509,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "uniswap: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 7,
        "deployers": 6,
        "baseline_share": 0.0513,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "robinhood: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0203,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "usdg: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "jellyt",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 59.5,
        "state": "THIN",
        "reason": "jellyt: 5 deployers < 6 required"
      },
      {
        "root": "jellyterminal",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 59.5,
        "state": "THIN",
        "reason": "jellyterminal: 5 deployers < 6 required"
      },
      {
        "root": "fund",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0029,
        "multiple": 8.2,
        "state": "THIN",
        "reason": "fund: 1 deployers < 6 required"
      },
      {
        "root": "credit",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0046,
        "multiple": 5.2,
        "state": "BELOW",
        "reason": "credit: 5.2x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0424,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "uni: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "compute",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0023,
        "multiple": 8.3,
        "state": "THIN",
        "reason": "compute: 4 launches < 5 required"
      },
      {
        "root": "borrowable",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 7.1,
        "state": "THIN",
        "reason": "borrowable: 4 launches < 5 required"
      },
      {
        "root": "lend",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 7.1,
        "state": "THIN",
        "reason": "lend: 4 launches < 5 required"
      },
      {
        "root": "flock",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0032,
        "multiple": 6,
        "state": "THIN",
        "reason": "flock: 4 launches < 5 required"
      },
      {
        "root": "volatile",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0083,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "volatile: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "positions: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "df",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 35.7,
        "state": "THIN",
        "reason": "df: 3 launches < 5 required"
      },
      {
        "root": "solarcity",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 35.7,
        "state": "THIN",
        "reason": "solarcity: 3 launches < 5 required"
      },
      {
        "root": "counterparty",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "counterparty: 2.6x over baseline < 6.0x required"
      },
      {
        "root": "predictor",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "predictor: 2.6x over baseline < 6.0x required"
      },
      {
        "root": "ramses",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0068,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "ramses: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 2,
        "state": "BELOW",
        "reason": "weth: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.013,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "cat: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "aetheryn",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23.8,
        "state": "THIN",
        "reason": "aetheryn: 2 launches < 5 required"
      },
      {
        "root": "banana",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23.8,
        "state": "THIN",
        "reason": "banana: 2 launches < 5 required"
      },
      {
        "root": "colony",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23.8,
        "state": "THIN",
        "reason": "colony: 2 launches < 5 required"
      },
      {
        "root": "donuts",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23.8,
        "state": "THIN",
        "reason": "donuts: 2 launches < 5 required"
      },
      {
        "root": "eb",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 23.8,
        "state": "THIN",
        "reason": "eb: 2 launches < 5 required"
      },
      {
        "root": "eggs",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 23.8,
        "state": "THIN",
        "reason": "eggs: 2 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 23.8,
        "state": "THIN",
        "reason": "ghood: 2 launches < 5 required"
      },
      {
        "root": "cashcat",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0006,
        "multiple": 15.9,
        "state": "THIN",
        "reason": "cashcat: 2 launches < 5 required"
      },
      {
        "root": "da",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0006,
        "multiple": 15.9,
        "state": "THIN",
        "reason": "da: 2 launches < 5 required"
      },
      {
        "root": "artificial",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.001,
        "multiple": 9.5,
        "state": "THIN",
        "reason": "artificial: 2 launches < 5 required"
      },
      {
        "root": "mars",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0018,
        "multiple": 5.3,
        "state": "BELOW",
        "reason": "mars: 5.3x over baseline < 6.0x required"
      },
      {
        "root": "vault",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0024,
        "multiple": 4,
        "state": "BELOW",
        "reason": "vault: 4.0x over baseline < 6.0x required"
      },
      {
        "root": "brownfi",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0025,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "brownfi: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0027,
        "multiple": 3.5,
        "state": "BELOW",
        "reason": "bf: 3.5x over baseline < 6.0x required"
      },
      {
        "root": "giga",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0041,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "giga: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "slvr",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0041,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "slvr: 2.3x over baseline < 6.0x required"
      }
    ],
    "recent": [
      {
        "address": "0xb2a5ccfd2df672e97ff1107e465bfbc392ba2d8e",
        "name": "Aetheryn V3",
        "symbol": "AETH3",
        "deployer": "0xb42f812a44c22cc6b861478900401ee759ebead6",
        "block": 146195948,
        "ts": "2026-12-25T06:24:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2c95399f93c1ffa07a9b0f3788f6a585b5183467",
        "name": "Stockmon Grub",
        "symbol": "GRUB",
        "deployer": "0x044c857138973e599d062113f6ac2fddd83b0075",
        "block": 146195736,
        "ts": "2026-12-25T06:24:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x803b4ff6234224b14b89d97b859863d0c528b5a7",
        "name": "DIVIDEND_TRACKER",
        "symbol": "DIVIDEND_TRACKER",
        "deployer": "0xbb9e3400f847746bd27796f36e25e4bb37ba5366",
        "block": 146195464,
        "ts": "2026-12-25T06:23:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1c92485a9e25f382741084b463332b20d88287bc",
        "name": "Flock Lend Borrowable",
        "symbol": "bFLOCK",
        "deployer": "0xe808f3cf00ee276804d0685d20ae67d5cd320eca",
        "block": 146195356,
        "ts": "2026-12-25T06:23:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8705292533c47133ba496cb2053d0aa8cc5e82af",
        "name": "Ravenhood Isolated WETH Lending Vault (WETH/UP)",
        "symbol": "rvhiWETH",
        "deployer": "0xe808f3cf00ee276804d0685d20ae67d5cd320eca",
        "block": 146195356,
        "ts": "2026-12-25T06:23:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa21ceb4cf145a87760bc96619e03bc3e83f29d92",
        "name": "Flock Lend Borrowable",
        "symbol": "bFLOCK",
        "deployer": "0xe808f3cf00ee276804d0685d20ae67d5cd320eca",
        "block": 146195356,
        "ts": "2026-12-25T06:23:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2226d9c5da57ffc480a2ef0346afc3198fad50fe",
        "name": "Flock Lend Borrowable",
        "symbol": "bFLOCK",
        "deployer": "0xe808f3cf00ee276804d0685d20ae67d5cd320eca",
        "block": 146195356,
        "ts": "2026-12-25T06:23:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8281c5b4658a5ef2cb14d6d12c5ac4b0381604a2",
        "name": "Flock Lend Borrowable",
        "symbol": "bFLOCK",
        "deployer": "0xe808f3cf00ee276804d0685d20ae67d5cd320eca",
        "block": 146195356,
        "ts": "2026-12-25T06:23:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x00c5e423837a8cf0b3b72e932165f4e30c2d845b",
        "name": "NFT DROP14",
        "symbol": "rh4663",
        "deployer": "0x7fc7f42c4678020a5abc149cab493ee104eddee0",
        "block": 146195067,
        "ts": "2026-12-25T06:22:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa319cdbd012228f081fb6adf3808acf804a71e18",
        "name": "clawdybuddy",
        "symbol": "CLAWDY",
        "deployer": "0x458e9cfc2d830dc054c2023bdcdb10c9bd3b5d8c",
        "block": 146194755,
        "ts": "2026-12-25T06:21:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x81895dccc7ca5b401fc99033b5f07164391d8863",
        "name": "WASPROTHROPIC",
        "symbol": "WASP",
        "deployer": "0x07f14dfde5dcfee40e7dc5055503d5b88a00424c",
        "block": 146194153,
        "ts": "2026-12-25T06:20:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x493694ec8f6b5ea4323d5fba15c317af33ac7777",
        "name": "Smoking Fish Cigarette",
        "symbol": "SFC",
        "deployer": "0xa9d7d68b0ad77276ecad79e95e9e4fdaf75f3ae6",
        "block": 146193877,
        "ts": "2026-12-25T06:20:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf8e0ab443098c0738489b5baffbd32a1341f2289",
        "name": "Borro USDG",
        "symbol": "bUSDG",
        "deployer": "0x3a17bfff7c6fb05f8c49d3d7181849e531026896",
        "block": 146193875,
        "ts": "2026-12-25T06:20:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xedff2042d73ca09a3714ddeb231d7b6e888e3e9f",
        "name": "Personal Archives",
        "symbol": "Personal Archives",
        "deployer": "0x71d3b62d1f461909707ddaaea6b283a5be63662b",
        "block": 146193710,
        "ts": "2026-12-25T06:19:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x562b3d5c3f4d92285e2dac9d1f538da698f87777",
        "name": "The Witch",
        "symbol": "WITCH",
        "deployer": "0x5d92946a8071948c041b893e2f4cbd87a9f24c05",
        "block": 146193341,
        "ts": "2026-12-25T06:18:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfa2c536ef773b37c3fd1965f1e6a00d022caf908",
        "name": "Artificial Inu",
        "symbol": "AI",
        "deployer": "0x4c5c632256618efcc07d5c46c0f022292b7fa157",
        "block": 146193275,
        "ts": "2026-12-25T06:18:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x79fc0598f511578bff4fb0a222303cc6da97db96",
        "name": "PARICHKA",
        "symbol": "PARICHKA",
        "deployer": "0x4872fca56a414fdb3817396368676bc50d884ade",
        "block": 146193234,
        "ts": "2026-12-25T06:18:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7daffb249a2b64e9dff7e4cf0a00a03ebc289685",
        "name": "NFT DROP13",
        "symbol": "rh4663",
        "deployer": "0x7fc7f42c4678020a5abc149cab493ee104eddee0",
        "block": 146193070,
        "ts": "2026-12-25T06:18:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xadd4ea5b03b1143ae65dd0cb2949416aa6cb7777",
        "name": "JellyTerminal",
        "symbol": "JELLYT",
        "deployer": "0xf15a0b66f68f5e13968b23cf4e445b7d2989fff2",
        "block": 146193069,
        "ts": "2026-12-25T06:18:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa85935f3192005b4025866b89e0ebbd2de991e18",
        "name": "Merry Christmas",
        "symbol": "DISCHRISTMAS",
        "deployer": "0x8221728d0d6d666c4f6d52805ff701268bce295a",
        "block": 146193057,
        "ts": "2026-12-25T06:18:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x231f5dbe0760eed11c023d73e3e480e5a2f27d58",
        "name": "Solana 2099",
        "symbol": "2099",
        "deployer": "0xb30f4682f80a8a61cd86ae6f26fe304ce127450b",
        "block": 146192969,
        "ts": "2026-12-25T06:18:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5fe3395a6aa142f791dec569982c5a4f946ffd6c",
        "name": "2027",
        "symbol": "2027",
        "deployer": "0x2e7f4405ab6f7a151f092b9b9561c7d319450948",
        "block": 146192961,
        "ts": "2026-12-25T06:18:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8be76ab4a61934426e449981ac9aa589ebca7777",
        "name": "Undertone",
        "symbol": "UNDERTONE",
        "deployer": "0xb043b10cc3a04187e146332bf9bdfa9f1c1ccae7",
        "block": 146192335,
        "ts": "2026-12-25T06:16:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1ede9db43630acc0c501c4a7eb9855223a66a767",
        "name": "Drink cat",
        "symbol": "DRINKCAT",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 146192116,
        "ts": "2026-12-25T06:16:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x71dc03c1922142f34d041572a0dcb669d70bbc64",
        "name": "Smell-stg",
        "symbol": "SMELL",
        "deployer": "0x93c94e8a64e71bd64b8d3a1fbf0b41b900c5dd0d",
        "block": 146192101,
        "ts": "2026-12-25T06:16:24.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xab0a0d86d00685bead5db5ab69e608783eb47777",
        "name": "Stairwell",
        "symbol": "STAIRWELL",
        "deployer": "0x9790d5a8485e81994edc82f21b8f7ecfefb727dd",
        "block": 146191942,
        "ts": "2026-12-25T06:16:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbb589d218809cb4816e42058aa135a80c6edb69b",
        "name": "Voxel Buns",
        "symbol": "Voxel",
        "deployer": "0xc63664aeb954dcb292c208641b4ca5e1e9cf8bb6",
        "block": 146191891,
        "ts": "2026-12-25T06:15:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3e331ea73aff6f8fa0e1c47fc36ae34c1163ad2d",
        "name": "Porkeland",
        "symbol": "POR",
        "deployer": "0x9bb5eb877c8fbef8cd42ecaf2dfeac0ab0a53449",
        "block": 146191459,
        "ts": "2026-12-25T06:14:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x84a2c3db952518507b2e1cd1c4b74e4d24181e18",
        "name": "Grinch",
        "symbol": "GRINCH",
        "deployer": "0x427cdcc59c44159f9fb28074d1886ed55e00b581",
        "block": 146191442,
        "ts": "2026-12-25T06:14:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x813f845a121f97d017f9387854f1eb39d54f7777",
        "name": "Retardians",
        "symbol": "RETARDIANS",
        "deployer": "0x186298ba60228c466d5b9750c2b7e769dcd186c4",
        "block": 146191198,
        "ts": "2026-12-25T06:14:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x32961ecf765be12e307da962638e7f6d4071ae89",
        "name": "PokeHood",
        "symbol": "PH",
        "deployer": "0xff7c1a6357ebf497232f4a5d3d25b547e641c70f",
        "block": 146191076,
        "ts": "2026-12-25T06:14:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8004a169fb4a3325136eb29fa0ceb6d2e539a432",
        "name": "AgentIdentity",
        "symbol": "AGENT",
        "deployer": "0xb27768313f0a6f6869a8ef7c3dd24f1732d37076",
        "block": 146190971,
        "ts": "2026-12-25T06:13:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe62a5f67516dbdba2aa28b1512c8ff44e42cb5c3",
        "name": "Alandale Positions NFT-V2",
        "symbol": "LUTE-POS",
        "deployer": "0x36367910928fdaf1015604119f082856a61dc762",
        "block": 146190858,
        "ts": "2026-12-25T06:13:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2b432e39dc68b1cdcc9cb2f526c1b7fb769d7777",
        "name": "OpenAmika",
        "symbol": "OPENAMIKA",
        "deployer": "0xa9d7d68b0ad77276ecad79e95e9e4fdaf75f3ae6",
        "block": 146190720,
        "ts": "2026-12-25T06:13:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x623d3b1321eac1c218c98bfec961308acc781e18",
        "name": "Plinko",
        "symbol": "PLINKO",
        "deployer": "0xe1e4c524dafeb5d5f4a7ca6746f261d8687bcc7e",
        "block": 146190672,
        "ts": "2026-12-25T06:13:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7aece8363caf82caae7dec128a12ef54dfe923b4",
        "name": "2027 coin",
        "symbol": "2027",
        "deployer": "0x2e7f4405ab6f7a151f092b9b9561c7d319450948",
        "block": 146190260,
        "ts": "2026-12-25T06:12:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0b6de952bd38293fb3cd4386423a846c1c3d81a8",
        "name": "NFT DROP12",
        "symbol": "rh4663",
        "deployer": "0xde3175646f576f071ac9d6a5026dada2e24a5a00",
        "block": 146190177,
        "ts": "2026-12-25T06:12:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc91ba0b4d95879b20bf85bcaff130206c27f4c6a",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xeaca023168d8a1a71dfd74e2d488c3130d822921",
        "block": 146190157,
        "ts": "2026-12-25T06:12:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6ddf52df4c25dc619c069ca59a2d4a89db2648ec",
        "name": "MARSLA",
        "symbol": "MARSLA",
        "deployer": "0x210c3ce17e858ac425ee9c5bf1651a7a59537036",
        "block": 146189985,
        "ts": "2026-12-25T06:11:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1054d8dd11d6a431334512f3231036d9546ea944",
        "name": "Justice For Haruka Yanase",
        "symbol": "Haruka",
        "deployer": "0xeaca023168d8a1a71dfd74e2d488c3130d822921",
        "block": 146189827,
        "ts": "2026-12-25T06:11:32.000Z",
        "ts_exact": true,
        "direct": true
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
