/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-23T01:50:53.000Z",
    "opened_at": "2026-12-23T00:50:53.000Z",
    "window_hours": 1,
    "head_block": 144548105,
    "start_block": 144516271,
    "blocks_scanned": 31834,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 295,
    "unnamed_contracts": 9,
    "via_factory": 271,
    "no_receipt": 0,
    "candidates": 304,
    "mint_events": 15400,
    "deployers": 178,
    "roots": 403,
    "cleared_multiple": 290,
    "failed_gates": 283,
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
      "ant-anonymous-zant",
      "robotics-weto-wetour",
      "sophisticat"
    ],
    "top": {
      "root": "sophisticat",
      "launches": 6,
      "deployers": 6,
      "baseline_share": 0.0004,
      "multiple": 50.8,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "sophisticat",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 50.8,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "ant",
        "launches": 11,
        "deployers": 11,
        "baseline_share": 0.0012,
        "multiple": 31.1,
        "state": "MERGED",
        "reason": "ant + anonymous co-occur 90%, merged to ant-anonymous-zant"
      },
      {
        "root": "anonymous",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0004,
        "multiple": 84.7,
        "state": "MERGED",
        "reason": "ant + anonymous co-occur 90%, merged to ant-anonymous-zant"
      },
      {
        "root": "zant",
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0004,
        "multiple": 76.3,
        "state": "MERGED",
        "reason": "ant + anonymous co-occur 90%, merged to ant-anonymous-zant"
      },
      {
        "root": "robotics",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 67.8,
        "state": "MERGED",
        "reason": "robotics + weto co-occur 100%, merged to robotics-weto-wetour"
      },
      {
        "root": "weto",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 67.8,
        "state": "MERGED",
        "reason": "robotics + weto co-occur 100%, merged to robotics-weto-wetour"
      },
      {
        "root": "wetour",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 67.8,
        "state": "MERGED",
        "reason": "robotics + weto co-occur 100%, merged to robotics-weto-wetour"
      },
      {
        "root": "uniswap",
        "launches": 26,
        "deployers": 14,
        "baseline_share": 0.0509,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "uniswap: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 14,
        "deployers": 2,
        "baseline_share": 0.0072,
        "multiple": 6.6,
        "state": "THIN",
        "reason": "cow: 2 deployers < 6 required"
      },
      {
        "root": "robinhood",
        "launches": 14,
        "deployers": 8,
        "baseline_share": 0.0513,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "robinhood: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 11,
        "deployers": 10,
        "baseline_share": 0.0424,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "uni: 0.9x over baseline < 6.0x required"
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
        "root": "game",
        "launches": 8,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 54.2,
        "state": "THIN",
        "reason": "game: 1 deployers < 6 required"
      },
      {
        "root": "bond",
        "launches": 8,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 33.9,
        "state": "THIN",
        "reason": "bond: 1 deployers < 6 required"
      },
      {
        "root": "nvda",
        "launches": 8,
        "deployers": 2,
        "baseline_share": 0.0024,
        "multiple": 11.3,
        "state": "THIN",
        "reason": "nvda: 2 deployers < 6 required"
      },
      {
        "root": "reward",
        "launches": 7,
        "deployers": 2,
        "baseline_share": 0.0037,
        "multiple": 6.4,
        "state": "THIN",
        "reason": "reward: 2 deployers < 6 required"
      },
      {
        "root": "quantum",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0014,
        "multiple": 14.5,
        "state": "THIN",
        "reason": "quantum: 5 deployers < 6 required"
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
        "root": "justice",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0022,
        "multiple": 7.7,
        "state": "THIN",
        "reason": "justice: 5 deployers < 6 required"
      },
      {
        "root": "aero",
        "launches": 5,
        "deployers": 2,
        "baseline_share": 0.0056,
        "multiple": 3,
        "state": "BELOW",
        "reason": "aero: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "agent",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0068,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "agent: 2.5x over baseline < 6.0x required"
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
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "nft: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "pepe",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0021,
        "multiple": 6.5,
        "state": "THIN",
        "reason": "pepe: 4 launches < 5 required"
      },
      {
        "root": "vault",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0024,
        "multiple": 5.6,
        "state": "BELOW",
        "reason": "vault: 5.6x over baseline < 6.0x required"
      },
      {
        "root": "brownfi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 5.4,
        "state": "BELOW",
        "reason": "brownfi: 5.4x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0027,
        "multiple": 5,
        "state": "BELOW",
        "reason": "bf: 5.0x over baseline < 6.0x required"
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
        "root": "believin",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.4,
        "state": "THIN",
        "reason": "believin: 3 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 25.4,
        "state": "THIN",
        "reason": "ghood: 3 launches < 5 required"
      },
      {
        "root": "stop",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.4,
        "state": "THIN",
        "reason": "stop: 3 launches < 5 required"
      },
      {
        "root": "yellow",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.4,
        "state": "THIN",
        "reason": "yellow: 3 launches < 5 required"
      },
      {
        "root": "yelpe",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 25.4,
        "state": "THIN",
        "reason": "yelpe: 3 launches < 5 required"
      },
      {
        "root": "don",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0005,
        "multiple": 20.3,
        "state": "THIN",
        "reason": "don: 3 launches < 5 required"
      },
      {
        "root": "pad",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0013,
        "multiple": 7.8,
        "state": "THIN",
        "reason": "pad: 3 launches < 5 required"
      },
      {
        "root": "robin",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0017,
        "multiple": 6,
        "state": "THIN",
        "reason": "robin: 3 launches < 5 required"
      },
      {
        "root": "dump",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.9,
        "state": "THIN",
        "reason": "dump: 2 launches < 5 required"
      },
      {
        "root": "egg",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.9,
        "state": "THIN",
        "reason": "egg: 2 launches < 5 required"
      },
      {
        "root": "fenix",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.9,
        "state": "THIN",
        "reason": "fenix: 2 launches < 5 required"
      },
      {
        "root": "lil",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.9,
        "state": "THIN",
        "reason": "lil: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x94f6135aa08772c63822e638dfec4b7c13f9443e",
        "name": "Aetheryn Egg V3",
        "symbol": "AEGG3",
        "deployer": "0x0fb86b24fadc4f08e2ee4ffa5af5aa5190e35e5e",
        "block": 144547922,
        "ts": "2026-12-23T01:50:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x70dffbfb9c62f34761228f68593766080fcf0be8",
        "name": "Tropel",
        "symbol": "TROPEL",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 144547579,
        "ts": "2026-12-23T01:49:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x24f1f35a1f777b49932f56cdaee2ae07473b3c5a",
        "name": "3",
        "symbol": "T3",
        "deployer": "0xf994e8b2b53987fddb925249c72c2e78c7b867e2",
        "block": 144547467,
        "ts": "2026-12-23T01:49:42.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xcea35de14613081fd79758ced4ec06fd428b1e18",
        "name": "Don’t Stop Believin’",
        "symbol": "BELIEVIN",
        "deployer": "0x458e9cfc2d830dc054c2023bdcdb10c9bd3b5d8c",
        "block": 144547343,
        "ts": "2026-12-23T01:49:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb4cff487c81a5dd3123114d536c5e078431d1e18",
        "name": "Don’t Stop Believin’",
        "symbol": "DSB",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 144547218,
        "ts": "2026-12-23T01:49:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x76ab4a061b0d86b678cf03879f2c1a8228a61e18",
        "name": "DON’T STOP BELIEVIN",
        "symbol": "STOP",
        "deployer": "0xcae860b8724e0693123a2156ee8ef4f98859c402",
        "block": 144547180,
        "ts": "2026-12-23T01:49:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9b63601085670f1030928dfdeb7205814a9499be",
        "name": "Strive Pad",
        "symbol": "STRIVE",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 144546916,
        "ts": "2026-12-23T01:48:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x239dc7ee065dd22b3ac318de47f8aa7f40137777",
        "name": "SkyRelay",
        "symbol": "SKYRELAY",
        "deployer": "0x0f99a51fc9f7f2687e11b71be5e1a59a84d338f4",
        "block": 144546858,
        "ts": "2026-12-23T01:48:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x16a0d7a02134c062a8f2f7d889c472773babe900",
        "name": "Memoh",
        "symbol": "MEMOH",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 144546402,
        "ts": "2026-12-23T01:47:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd8e308ca0e6169dc522e59adb855ef14e41eb455",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xa5345700ddf20795fc41cc8404e5c3609472b1fa",
        "block": 144546383,
        "ts": "2026-12-23T01:47:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x804ae2211a81b000efe82cdab8d4f2a2339b684d",
        "name": "Anonymous Ant",
        "symbol": "zANT",
        "deployer": "0x3c4fc26d29fef7bf61a288a4323d0aa2493ab86f",
        "block": 144546189,
        "ts": "2026-12-23T01:47:21.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8cec2c44c58ccf292b7e65154b6d956c06ba24c7",
        "name": "nova popstar",
        "symbol": "NOVA",
        "deployer": "0xa5345700ddf20795fc41cc8404e5c3609472b1fa",
        "block": 144546057,
        "ts": "2026-12-23T01:47:06.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc00e2d3a4c25017b583c65254556cb317bf1a4b0",
        "name": "Reptilian Renegade",
        "symbol": "RENEGADE",
        "deployer": "0x0b14e4fcc10bd0da224b823b6d783f10f7a75634",
        "block": 144545989,
        "ts": "2026-12-23T01:46:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcccdfa8c0724db0badcda60480cc469b08fcc663",
        "name": "Yalqent",
        "symbol": "YALQEN",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 144545967,
        "ts": "2026-12-23T01:46:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa5cd3ead4bca2e841085052b823247a056fd1337",
        "name": "FENIX",
        "symbol": "FENIX",
        "deployer": "0x3d23d12b969a1e2d57713d02883441a826ec1704",
        "block": 144545577,
        "ts": "2026-12-23T01:46:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x884edff28cfbde4c35789d0292eeb78241417777",
        "name": "Zcash Classic",
        "symbol": "ZECC",
        "deployer": "0x980b9bb5b3163638e0a35f8f26ff40547b16e2a9",
        "block": 144545529,
        "ts": "2026-12-23T01:46:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1ae11663425911e194d055a030bebbd566967008",
        "name": "Peinut",
        "symbol": "PEINUT",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 144545415,
        "ts": "2026-12-23T01:45:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe3a10d0a678962ac5d6b65bf0cdb42e9fdaebf55",
        "name": "The Ramen Coin",
        "symbol": "RAMEN",
        "deployer": "0x87a82a0b4ef7cc8ad7a0479255abae397dd54518",
        "block": 144545092,
        "ts": "2026-12-23T01:45:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x033ab55bcd321a0594460d42f35c1067bd49db6a",
        "name": "Mass.money",
        "symbol": "MASS",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 144545068,
        "ts": "2026-12-23T01:45:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5d321de36f0bf98d92b291280514f3878582b7b6",
        "name": "veNFT",
        "symbol": "veNFT",
        "deployer": "0x7fe776c344de7349a9bd05fae6b226e582175fc0",
        "block": 144544956,
        "ts": "2026-12-23T01:44:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x806cea69a17df992402c6897220e11aac9c87ba3",
        "name": "SHOELAUNDRY",
        "symbol": "saseul:native",
        "deployer": "0xb4543c7a4ce156af9db1e88b584f47d6397b7d0f",
        "block": 144544867,
        "ts": "2026-12-23T01:44:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x088c4951a4eb311972694c7928efdf3c25157650",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xb55201831712d9e995cf170ba6bdcb273532f02d",
        "block": 144544780,
        "ts": "2026-12-23T01:44:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x79983feaf65d1f130a4a091e7e71cd13386f04f9",
        "name": "Plumps",
        "symbol": "PLUMPS",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 144544619,
        "ts": "2026-12-23T01:44:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7eac8f7cb7bfe2f82401e3c7b1a95d289f58dede",
        "name": "Warren Currency",
        "symbol": "WARREN",
        "deployer": "0xb55201831712d9e995cf170ba6bdcb273532f02d",
        "block": 144544471,
        "ts": "2026-12-23T01:43:57.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4912354a4b7d1bbfa7fe4742f7e5d1608c6e7b85",
        "name": "Ponte",
        "symbol": "PONTE",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 144544175,
        "ts": "2026-12-23T01:43:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x32003cc8357938bcf615c1222a349c58f2b30698",
        "name": "Wrapped 0G",
        "symbol": "W0G",
        "deployer": "0x2da73c40f7af95289ff2bc9524a18eeb182a3a2a",
        "block": 144543767,
        "ts": "2026-12-23T01:42:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x22550ddbdf048b4d99b0c8861576ee6620d76191",
        "name": "Qavvi",
        "symbol": "QAVVI",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 144543620,
        "ts": "2026-12-23T01:42:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xec127e99da1a2ed3d6c0433227154a99b7b29221",
        "name": "Zcash",
        "symbol": "ZEC",
        "deployer": "0xef2246725b29dec833c424af550bc5e336f260a1",
        "block": 144543582,
        "ts": "2026-12-23T01:42:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x15282a5799c1e212bd3b3ccf5a0a8f8de6180ba3",
        "name": "LEOSEASON",
        "symbol": "LEO",
        "deployer": "0xb4543c7a4ce156af9db1e88b584f47d6397b7d0f",
        "block": 144543525,
        "ts": "2026-12-23T01:42:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc6df121619d1a1df45cbbf3066e1072f6ec87777",
        "name": "RIP Clint Eastwood",
        "symbol": "CLINT",
        "deployer": "0xe26a8a93a803f6dcc9355da3beac69d733ddfd5d",
        "block": 144543301,
        "ts": "2026-12-23T01:41:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa4e51cd3d259752a2da8203b2d6c61b0496e69cc",
        "name": "Yellow Pepe",
        "symbol": "YELPE",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 144543185,
        "ts": "2026-12-23T01:41:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xca29e5770ecb1a54edc02f3eebdcc285f68f1e18",
        "name": "Anonymous Cat",
        "symbol": "ZCAT",
        "deployer": "0x458e9cfc2d830dc054c2023bdcdb10c9bd3b5d8c",
        "block": 144543130,
        "ts": "2026-12-23T01:41:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4a0e65a3eccec6dbe60ae065f2e7bb85fae35eea",
        "name": "Space Exploration Technologies Corp. Class A Common Stock • Robinhood Token",
        "symbol": "SPCX",
        "deployer": "0x8f1b450a2959fc34ac17053fb65127a127757f03",
        "block": 144542974,
        "ts": "2026-12-23T01:41:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd0601ce157db5bdc3162bbac2a2c8af5320d9eec",
        "name": "NVIDIA • Robinhood Token",
        "symbol": "NVDA",
        "deployer": "0x5fba9f0fcb897d1a9ac3510c1b7943a1663c9fd1",
        "block": 144542971,
        "ts": "2026-12-23T01:41:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf020e570c695f395615f1eedf41eb0c39b345edd",
        "name": "Liquiditty",
        "symbol": "LIQUIDITTY",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 144542843,
        "ts": "2026-12-23T01:40:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3f8078f1182bcb11d79379673789e4a6f2e17777",
        "name": "Justice For Poppy",
        "symbol": "POPPY",
        "deployer": "0x4f6d40378da3874cb49b6834b4c20ada43842691",
        "block": 144542701,
        "ts": "2026-12-23T01:40:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb920f5bc6934e9428911660c81360ab8f7047777",
        "name": "Zipped Markets",
        "symbol": "ZIPPED",
        "deployer": "0xad88592f89673c3c4a60bf07bd612c9da57b7eaf",
        "block": 144542659,
        "ts": "2026-12-23T01:40:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x215a2a18d2a7a6a728c6bb368af92db7cba85d5b",
        "name": "Anonymous Ant",
        "symbol": "zANT",
        "deployer": "0xaa9c9afc7795854274d42523913a19e6105cf7ca",
        "block": 144542651,
        "ts": "2026-12-23T01:40:28.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xd461233482fd631863400a45ee4bb0df774f1e18",
        "name": "Justice For Poppy",
        "symbol": "POPPY",
        "deployer": "0x8d7aeb59c63c35f1fcf06c9978effd30e3ba4925",
        "block": 144542548,
        "ts": "2026-12-23T01:40:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x270de408b29ad8fba337e64e8ab956b8c0de3a1a",
        "name": "Nut Inu",
        "symbol": "NINU",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 144542389,
        "ts": "2026-12-23T01:40:00.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
