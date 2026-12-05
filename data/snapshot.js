/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-05T01:07:53.000Z",
    "opened_at": "2026-12-05T00:07:53.000Z",
    "window_hours": 1,
    "head_block": 130270055,
    "start_block": 130234127,
    "blocks_scanned": 35928,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 232,
    "unnamed_contracts": 18,
    "via_factory": 240,
    "no_receipt": 0,
    "candidates": 250,
    "mint_events": 19286,
    "deployers": 153,
    "roots": 345,
    "cleared_multiple": 207,
    "failed_gates": 205,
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
      "nis",
      "quantum"
    ],
    "top": {
      "root": "nis",
      "launches": 10,
      "deployers": 10,
      "baseline_share": 0.0004,
      "multiple": 107.8,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "nis",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0004,
        "multiple": 107.8,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "quantum",
        "launches": 9,
        "deployers": 6,
        "baseline_share": 0.0014,
        "multiple": 27.7,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "robinhood",
        "launches": 30,
        "deployers": 13,
        "baseline_share": 0.0513,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "robinhood: 2.5x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 11,
        "deployers": 11,
        "baseline_share": 0.0203,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "usdg: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 11,
        "deployers": 10,
        "baseline_share": 0.0509,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "uniswap: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "nvda",
        "launches": 9,
        "deployers": 3,
        "baseline_share": 0.0024,
        "multiple": 16.2,
        "state": "THIN",
        "reason": "nvda: 3 deployers < 6 required"
      },
      {
        "root": "flock",
        "launches": 7,
        "deployers": 2,
        "baseline_share": 0.0032,
        "multiple": 9.4,
        "state": "THIN",
        "reason": "flock: 2 deployers < 6 required"
      },
      {
        "root": "aero",
        "launches": 7,
        "deployers": 4,
        "baseline_share": 0.0056,
        "multiple": 5.4,
        "state": "BELOW",
        "reason": "aero: 5.4x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0424,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "uni: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "borrowable",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 9.6,
        "state": "THIN",
        "reason": "borrowable: 1 deployers < 6 required"
      },
      {
        "root": "lend",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 9.6,
        "state": "THIN",
        "reason": "lend: 1 deployers < 6 required"
      },
      {
        "root": "cow",
        "launches": 6,
        "deployers": 3,
        "baseline_share": 0.0072,
        "multiple": 3.6,
        "state": "BELOW",
        "reason": "cow: 3.6x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0069,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "staked: 3.1x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0073,
        "multiple": 3,
        "state": "BELOW",
        "reason": "weth: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0167,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "positions: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "nft: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "did",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 43.1,
        "state": "THIN",
        "reason": "did: 4 launches < 5 required"
      },
      {
        "root": "jesus",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 43.1,
        "state": "THIN",
        "reason": "jesus: 4 launches < 5 required"
      },
      {
        "root": "layerbank",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0053,
        "multiple": 3.3,
        "state": "BELOW",
        "reason": "layerbank: 3.3x over baseline < 6.0x required"
      },
      {
        "root": "comp",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 32.3,
        "state": "THIN",
        "reason": "comp: 3 launches < 5 required"
      },
      {
        "root": "compound",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 32.3,
        "state": "THIN",
        "reason": "compound: 3 launches < 5 required"
      },
      {
        "root": "goldstein",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 32.3,
        "state": "THIN",
        "reason": "goldstein: 3 launches < 5 required"
      },
      {
        "root": "qi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 32.3,
        "state": "THIN",
        "reason": "qi: 3 launches < 5 required"
      },
      {
        "root": "cats",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 25.9,
        "state": "THIN",
        "reason": "cats: 3 launches < 5 required"
      },
      {
        "root": "spacex",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0014,
        "multiple": 9.2,
        "state": "THIN",
        "reason": "spacex: 3 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0025,
        "multiple": 5.2,
        "state": "BELOW",
        "reason": "brownfi: 5.2x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0027,
        "multiple": 4.8,
        "state": "BELOW",
        "reason": "bf: 4.8x over baseline < 6.0x required"
      },
      {
        "root": "trust",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0036,
        "multiple": 3.6,
        "state": "BELOW",
        "reason": "trust: 3.6x over baseline < 6.0x required"
      },
      {
        "root": "reward",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0037,
        "multiple": 3.5,
        "state": "BELOW",
        "reason": "reward: 3.5x over baseline < 6.0x required"
      },
      {
        "root": "deposit",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0049,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "deposit: 2.6x over baseline < 6.0x required"
      },
      {
        "root": "inc",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0057,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "inc: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.013,
        "multiple": 1,
        "state": "BELOW",
        "reason": "cat: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "broccoli",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "broccoli: 2 launches < 5 required"
      },
      {
        "root": "bugz",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "bugz: 2 launches < 5 required"
      },
      {
        "root": "eaa",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "eaa: 2 launches < 5 required"
      },
      {
        "root": "fox",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "fox: 2 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "ghood: 2 launches < 5 required"
      },
      {
        "root": "lil",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "lil: 2 launches < 5 required"
      },
      {
        "root": "lista",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "lista: 2 launches < 5 required"
      },
      {
        "root": "prophecy",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21.6,
        "state": "THIN",
        "reason": "prophecy: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x112495a94b0ab18da95263b77513a7d40d65380a",
        "name": "Goldstein Group Seats",
        "symbol": "GSEAT",
        "deployer": "0x58dca9714c10569138ac863c7f2a33a0dcefe7fe",
        "block": 130270031,
        "ts": "2026-12-05T01:07:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x48f08a5cef81ba1bf1172ce8614a69835706d8b3",
        "name": "Cow Aero USDG-WETH",
        "symbol": "cowAeroUSDG-WETH",
        "deployer": "0x5eeff671ef82a029c7cdc04264c845a89dc18f0b",
        "block": 130269983,
        "ts": "2026-12-05T01:07:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3b1a5484c74975f9fea6fdb450f0de6585b3926d",
        "name": "Reward Cow Aero USDG-WETH",
        "symbol": "rcowAeroUSDG-WETH",
        "deployer": "0x5eeff671ef82a029c7cdc04264c845a89dc18f0b",
        "block": 130269983,
        "ts": "2026-12-05T01:07:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x965f69d0a64d436defeb4e0d2f49521d89c11894",
        "name": "Moo Beefy Aero USDG-WETH",
        "symbol": "mooBeefyAeroUSDG-WETH",
        "deployer": "0x5eeff671ef82a029c7cdc04264c845a89dc18f0b",
        "block": 130269983,
        "ts": "2026-12-05T01:07:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8004a169fb4a3325136eb29fa0ceb6d2e539a432",
        "name": "AgentIdentity",
        "symbol": "AGENT",
        "deployer": "0x73aa0215ec0b49e77ad55bc4ea86b2043c46e177",
        "block": 130269580,
        "ts": "2026-12-05T01:07:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb0ffcaaea162a3f5358a3b4ebc7a64b4176b5e7d",
        "name": "Broccoli",
        "symbol": "BROCCOLI",
        "deployer": "0xe06e424d8ef49804dfe5108d8f5c3a6cdef2d67f",
        "block": 130269449,
        "ts": "2026-12-05T01:06:53.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x510532c6a58c20fd29f27ae792dd51c8962d4025",
        "name": "Elon Musk",
        "symbol": "ELON",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 130268897,
        "ts": "2026-12-05T01:05:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2bff83e61ef879e44a5639927e5609cd618de4ef",
        "name": "Forbidden Path",
        "symbol": "FORBI",
        "deployer": "0x9d06dbaaf5bf8dfadb211095e86cbff2deb55b2b",
        "block": 130268663,
        "ts": "2026-12-05T01:05:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x46a15b0b27311cedf172ab29e4f4766fbe7f4364",
        "name": "Pancake V3 Positions NFT-V1",
        "symbol": "PCS-V3-POS",
        "deployer": "0xf8ba8492a541f1b800d8a214be5ee293d1228724",
        "block": 130268643,
        "ts": "2026-12-05T01:05:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8b61528bbd48663322fb38342e12b359181849d0",
        "name": "SpaceXCoin",
        "symbol": "SPACEX",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 130267929,
        "ts": "2026-12-05T01:04:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9450c313cb8d774b87c4eed23d1d14356427fcd7",
        "name": "Junkie Rock",
        "symbol": "JROK",
        "deployer": "0xb37fe18b1b6c21845fbf13c367a3daa2135ff0a8",
        "block": 130267877,
        "ts": "2026-12-05T01:04:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcf803bd7037ebfb9aebc1c0d060396fbc16cb117",
        "name": "p=nis airdrop",
        "symbol": "P=NIS",
        "deployer": "0xa4a3327b686c44888d34361ae67603d6a896cfda",
        "block": 130267718,
        "ts": "2026-12-05T01:03:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x648d97385d1c02fac771d541c6052bdf6abe4fc9",
        "name": "POLTrading Production Weekly Receipt",
        "symbol": "pPOLW",
        "deployer": "0x7b3fa80a0e77f4f69446fdc0a5709685f1f6837f",
        "block": 130267628,
        "ts": "2026-12-05T01:03:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbab43af01c32a952ff14b395d026cf1874932bc5",
        "name": "Courier World",
        "symbol": "STAMP",
        "deployer": "0x6e63a4caeccb4f341ee9c9175c9cc554bdb6d10b",
        "block": 130267543,
        "ts": "2026-12-05T01:03:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2c7e43a45aa30f6a7c931aba3c1ca3a2c1053222",
        "name": "ccc",
        "symbol": "CCC",
        "deployer": "0x5eeff671ef82a029c7cdc04264c845a89dc18f0b",
        "block": 130267457,
        "ts": "2026-12-05T01:03:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5eae2915b6a7896cb74d75295b34d261609699bb",
        "name": "DE BUGZ",
        "symbol": "DEb",
        "deployer": "0x454dc25c9dcc5090ffccd8678736ecd9e2555b35",
        "block": 130267195,
        "ts": "2026-12-05T01:03:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x92e0cac76cdd325dae906d0118a7c45b350becbe",
        "name": "Quantum Inteliggence",
        "symbol": "QI",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 130266740,
        "ts": "2026-12-05T01:02:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd52ffc54751213d5469dbe96eece85168b5b0087",
        "name": "p=nis",
        "symbol": "PNIS",
        "deployer": "0x378447d1bc980ff876557e4debebc99a050b73d9",
        "block": 130266739,
        "ts": "2026-12-05T01:02:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x32003cc8357938bcf615c1222a349c58f2b30698",
        "name": "Wrapped 0G",
        "symbol": "W0G",
        "deployer": "0x2da73c40f7af95289ff2bc9524a18eeb182a3a2a",
        "block": 130266697,
        "ts": "2026-12-05T01:02:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x81eb1cfdb32d286a55f53de4fd3f90cb7feb3c99",
        "name": "The 26k PROPHECY",
        "symbol": "PROPHECY",
        "deployer": "0x875f2b7afe8672baec55cebd0362e1063c9b6057",
        "block": 130266476,
        "ts": "2026-12-05T01:01:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdb744e019d2b8a7f594c3f4fb0db3715d7528e18",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xfc6c2269ebb9f538f9cf21fe5860d28d9ae8ef9c",
        "block": 130266193,
        "ts": "2026-12-05T01:01:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9cec923d136f7f1797237bacf8184c95d459557b",
        "name": "BUCK_NVDA",
        "symbol": "BUCK_NVDA",
        "deployer": "0x7efc80897ccb1da7ca53a0dd0f25abbfaff3484a",
        "block": 130266067,
        "ts": "2026-12-05T01:01:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xad4dbf0f5728f19a1ab5d2c8c8a44b8b6ad25ebb",
        "name": "HAAS_NVDA",
        "symbol": "HAAS_NVDA",
        "deployer": "0x7efc80897ccb1da7ca53a0dd0f25abbfaff3484a",
        "block": 130266067,
        "ts": "2026-12-05T01:01:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x271dd8bd7cf4a7e1a0585016819ef1c8578ceba4",
        "name": "SROUJI_NVDA",
        "symbol": "SROUJI_NVDA",
        "deployer": "0x7efc80897ccb1da7ca53a0dd0f25abbfaff3484a",
        "block": 130266067,
        "ts": "2026-12-05T01:01:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x55c260414a4a46a582684fcfad04dc9386e75bb3",
        "name": "KRESS_NVDA",
        "symbol": "KRESS_NVDA",
        "deployer": "0x7efc80897ccb1da7ca53a0dd0f25abbfaff3484a",
        "block": 130266067,
        "ts": "2026-12-05T01:01:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2d61ebae935a91649d6b7e6cdda91ecf310d9c50",
        "name": "JENSEN_NVDA",
        "symbol": "JENSEN_NVDA",
        "deployer": "0x7efc80897ccb1da7ca53a0dd0f25abbfaff3484a",
        "block": 130266067,
        "ts": "2026-12-05T01:01:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x53bb22366dcece122891483835d0df2a3f817a17",
        "name": "NONE_NVDA",
        "symbol": "NONE_NVDA",
        "deployer": "0x7efc80897ccb1da7ca53a0dd0f25abbfaff3484a",
        "block": 130266067,
        "ts": "2026-12-05T01:01:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfc5d7d54f8e9f3dce7380dacdad52d1dfbc254c3",
        "name": "OTHER_NVDA",
        "symbol": "OTHER_NVDA",
        "deployer": "0x7efc80897ccb1da7ca53a0dd0f25abbfaff3484a",
        "block": 130266067,
        "ts": "2026-12-05T01:01:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9f259c294ca75184753f2bae33d5be26eb6e40c3",
        "name": "Shift Arcus Vault",
        "symbol": "arcusUSD",
        "deployer": "0x2f27b874a61e9d1b6df15c6b6d66aab0101c863f",
        "block": 130266043,
        "ts": "2026-12-05T01:01:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdfdb4ced252fe69849f108205aa354a03cd22b76",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x1535d36c3b6bfe96b162147a1d936e994bce84bc",
        "block": 130265764,
        "ts": "2026-12-05T01:00:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x78398dfd8cf98af8f00ccf692dff3b66d54ec5fc",
        "name": "Compound",
        "symbol": "COMP",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 130265707,
        "ts": "2026-12-05T01:00:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2d2967fbf880d5ddad557d23c00332048ebcd6b1",
        "name": "p=nis",
        "symbol": "P=NIS",
        "deployer": "0x1535d36c3b6bfe96b162147a1d936e994bce84bc",
        "block": 130265637,
        "ts": "2026-12-05T01:00:31.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x724ad33f4af4a442a4f06afde3b1a07f0e8dd141",
        "name": "Wrapped Strategy Inc. • Robinhood Token",
        "symbol": "wMSTR",
        "deployer": "0x1e9891b933c123eb860a4ae8ba75f7c5b506eed5",
        "block": 130265569,
        "ts": "2026-12-05T01:00:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x02bec3ebb93ed971309f3382079840191f68743a",
        "name": "Quantum",
        "symbol": "QUANTUM",
        "deployer": "0xd25da42a9ad2437b4e7b1a93ccdb798c55924652",
        "block": 130265517,
        "ts": "2026-12-05T01:00:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x49922c3fca8b89f0e760798d45a68c397a368783",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x08be049b135fb7a0c00e1a61cb8cd6880b99b8f1",
        "block": 130265094,
        "ts": "2026-12-05T00:59:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb636b7fc21d41985207a04274e466c7314f8e75b",
        "name": "En-VID-eyah",
        "symbol": "ENVIDEYAH",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 130265007,
        "ts": "2026-12-05T00:59:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x79f22ecda4068729597df522468435e9c85b0666",
        "name": "Broccoli",
        "symbol": "BROCCOLI",
        "deployer": "0xfc6c2269ebb9f538f9cf21fe5860d28d9ae8ef9c",
        "block": 130264768,
        "ts": "2026-12-05T00:59:03.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xfe6275b4b6cc7acb6455250b9cb60cde74f1aa81",
        "name": "Hyperliquid 2x Long",
        "symbol": "HYPE2L",
        "deployer": "0x983325dc895755d9375cf98c06d7574ce4671114",
        "block": 130264267,
        "ts": "2026-12-05T00:58:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xadceb45d7c05ea69b84716ddc9aff8173aac3345",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x0215b8c7e4cfa40a54db4210775fac23c1258e3e",
        "block": 130264170,
        "ts": "2026-12-05T00:58:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4553aa04b7da660745d5d4f3ee9979ac7eb6df85",
        "name": "p=nis",
        "symbol": "P=NIS",
        "deployer": "0xfede02d1ac154d601e0290d321d99f29992c1c4f",
        "block": 130263959,
        "ts": "2026-12-05T00:57:42.000Z",
        "ts_exact": true,
        "direct": true
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
