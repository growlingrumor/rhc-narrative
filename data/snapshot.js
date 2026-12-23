/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-23T15:30:36.000Z",
    "opened_at": "2026-12-23T14:30:36.000Z",
    "window_hours": 1,
    "head_block": 144971185,
    "start_block": 144936060,
    "blocks_scanned": 35125,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 382,
    "unnamed_contracts": 8,
    "via_factory": 371,
    "no_receipt": 0,
    "candidates": 390,
    "mint_events": 16729,
    "deployers": 252,
    "roots": 567,
    "cleared_multiple": 387,
    "failed_gates": 386,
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
      "ponte"
    ],
    "top": {
      "root": "ponte",
      "launches": 11,
      "deployers": 10,
      "baseline_share": 0.0004,
      "multiple": 72,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "ponte",
        "launches": 11,
        "deployers": 10,
        "baseline_share": 0.0004,
        "multiple": 72,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "robinhood",
        "launches": 25,
        "deployers": 11,
        "baseline_share": 0.0513,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "robinhood: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 15,
        "deployers": 9,
        "baseline_share": 0.0203,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "usdg: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0509,
        "multiple": 0.5,
        "state": "BELOW",
        "reason": "uniswap: 0.5x over baseline < 6.0x required"
      },
      {
        "root": "nvda",
        "launches": 8,
        "deployers": 2,
        "baseline_share": 0.0024,
        "multiple": 8.7,
        "state": "THIN",
        "reason": "nvda: 2 deployers < 6 required"
      },
      {
        "root": "uni",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0424,
        "multiple": 0.5,
        "state": "BELOW",
        "reason": "uni: 0.5x over baseline < 6.0x required"
      },
      {
        "root": "quantum",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0014,
        "multiple": 11.2,
        "state": "THIN",
        "reason": "quantum: 5 deployers < 6 required"
      },
      {
        "root": "aero",
        "launches": 6,
        "deployers": 4,
        "baseline_share": 0.0056,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "aero: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "hood",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0108,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "hood: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0201,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "nft: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "sleigh",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 32.7,
        "state": "THIN",
        "reason": "sleigh: 5 deployers < 6 required"
      },
      {
        "root": "trumpcoin",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 32.7,
        "state": "THIN",
        "reason": "trumpcoin: 5 deployers < 6 required"
      },
      {
        "root": "fund",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0029,
        "multiple": 4.5,
        "state": "BELOW",
        "reason": "fund: 4.5x over baseline < 6.0x required"
      },
      {
        "root": "credit",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0046,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "credit: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "inc",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0057,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "inc: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0167,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "positions: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "spdr",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0018,
        "multiple": 5.8,
        "state": "BELOW",
        "reason": "spdr: 5.8x over baseline < 6.0x required"
      },
      {
        "root": "technologies",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0019,
        "multiple": 5.5,
        "state": "BELOW",
        "reason": "technologies: 5.5x over baseline < 6.0x required"
      },
      {
        "root": "compute",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0023,
        "multiple": 4.6,
        "state": "BELOW",
        "reason": "compute: 4.6x over baseline < 6.0x required"
      },
      {
        "root": "vault",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0024,
        "multiple": 4.4,
        "state": "BELOW",
        "reason": "vault: 4.4x over baseline < 6.0x required"
      },
      {
        "root": "brownfi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 4.2,
        "state": "BELOW",
        "reason": "brownfi: 4.2x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0027,
        "multiple": 3.9,
        "state": "BELOW",
        "reason": "bf: 3.9x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0058,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "dog: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "agent",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0068,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "agent: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0072,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "cow: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.013,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "cat: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "getponte",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "getponte: 3 launches < 5 required"
      },
      {
        "root": "hodl",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "hodl: 3 launches < 5 required"
      },
      {
        "root": "santa",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 19.6,
        "state": "THIN",
        "reason": "santa: 3 launches < 5 required"
      },
      {
        "root": "hash",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0008,
        "multiple": 9.8,
        "state": "THIN",
        "reason": "hash: 3 launches < 5 required"
      },
      {
        "root": "street",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0009,
        "multiple": 8.7,
        "state": "THIN",
        "reason": "street: 3 launches < 5 required"
      },
      {
        "root": "nvidia",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0019,
        "multiple": 4.1,
        "state": "BELOW",
        "reason": "nvidia: 4.1x over baseline < 6.0x required"
      },
      {
        "root": "stock",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0021,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "stock: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "justice",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0022,
        "multiple": 3.6,
        "state": "BELOW",
        "reason": "justice: 3.6x over baseline < 6.0x required"
      },
      {
        "root": "index",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0026,
        "multiple": 3,
        "state": "BELOW",
        "reason": "index: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "trump",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0032,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "trump: 2.5x over baseline < 6.0x required"
      },
      {
        "root": "chop",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0041,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "chop: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0069,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "staked: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "ai",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0081,
        "multiple": 1,
        "state": "BELOW",
        "reason": "ai: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "apes",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 13.1,
        "state": "THIN",
        "reason": "apes: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xa2d27f463248f6db04d88ad18437fb6f38507777",
        "name": "BASE QUANTUM DOG",
        "symbol": "QUBIT",
        "deployer": "0x4f6d40378da3874cb49b6834b4c20ada43842691",
        "block": 144970840,
        "ts": "2026-12-23T15:30:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x79da01ffad593fbea7b65cb12fe4bfe8ce6706c5",
        "name": "HODL UNTIL DEATH",
        "symbol": "HODL",
        "deployer": "0x2a3ea23b605a181d7a24dc05a5b960427650c83d",
        "block": 144970826,
        "ts": "2026-12-23T15:30:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa1cd13a083d946cd423245a76a8e7992b2d5cced",
        "name": "APE REMIX",
        "symbol": "APEMIX",
        "deployer": "0x4052657c83bc26981f17767fe0aa3ccb4819cd9d",
        "block": 144970825,
        "ts": "2026-12-23T15:30:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5c67f4f6eb7eb2346346a76a91e31faaeca8fc2c",
        "name": "Momo Packs",
        "symbol": "PACK",
        "deployer": "0x0da67a741d8e91aa0f331826b1519bb4aa980a9b",
        "block": 144970613,
        "ts": "2026-12-23T15:29:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc193d58211af825ffc41c4fe9fef568aa1bfa2fa",
        "name": "BABY TRUMP",
        "symbol": "BTRUMP",
        "deployer": "0x9c342c0b1f8e4db5918aabe3f07e339dbc777c0f",
        "block": 144970306,
        "ts": "2026-12-23T15:29:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd3aec01adc07d5ed62990ba64bf11bc9e88d7777",
        "name": "HODL",
        "symbol": "HODL",
        "deployer": "0xea5c98a6164850f6ace669bd753de6928881b65e",
        "block": 144969817,
        "ts": "2026-12-23T15:28:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x90b98f674664146ecccff473790f203608707777",
        "name": "Nylon Simulations",
        "symbol": "NYLON",
        "deployer": "0x21853863aeec000ebfa52e46b366fdf2ac02ca6b",
        "block": 144969781,
        "ts": "2026-12-23T15:28:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc986600ac767d1a25739ce78146730bb1daf39cc",
        "name": "HODL",
        "symbol": "HODL",
        "deployer": "0x2ab45c19400aac3e63753662142e8000bdc3cb34",
        "block": 144969734,
        "ts": "2026-12-23T15:28:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf740b7b89c19e3ef6a1963d673c5f2b4b47d7919",
        "name": "Sherwood Wrapped Zcash",
        "symbol": "wZEC",
        "deployer": "0x3972bb95df1d18a214dd502d1d777d97a0744815",
        "block": 144969417,
        "ts": "2026-12-23T15:27:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd9cb7ad9a34b2f349ad301e9abaea39fc80770bb",
        "name": "Mooncat",
        "symbol": "moon",
        "deployer": "0x597a52f65261b98610d3963db6c2ca7f681d46d0",
        "block": 144969417,
        "ts": "2026-12-23T15:27:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9450c313cb8d774b87c4eed23d1d14356427fcd7",
        "name": "Junkie Rock",
        "symbol": "JROK",
        "deployer": "0x3028d7290add64940b9389665dc9db66f0552fd3",
        "block": 144968819,
        "ts": "2026-12-23T15:26:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x60bed51787b665ae4e24e8b60ee629bbb5dcdaed",
        "name": "Agentzezo",
        "symbol": "ZEZO",
        "deployer": "0xb9b77272cf645d34fd10e616a779068a4264b92d",
        "block": 144968637,
        "ts": "2026-12-23T15:26:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcbc6809043de82593cb4898efe69ba367d580305",
        "name": "KNOWX",
        "symbol": "KNOWX",
        "deployer": "0x62d7e6e5f75e58f5c1875e0898c9684a4f3db32b",
        "block": 144968243,
        "ts": "2026-12-23T15:25:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe9aff6b047417c8aaa3ffbb46ceac1608ac07777",
        "name": "Spider cat",
        "symbol": "Spidercat",
        "deployer": "0xd5439b776bcb5746001d44eac9cba8b988f2ad6b",
        "block": 144968138,
        "ts": "2026-12-23T15:25:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0717c58dc5929bb6d704d68d3339e91d36e7d879",
        "name": "FullRange-TTWO-DCTY-10000-0",
        "symbol": "FullRange-TTWO-DCTY-10000-0",
        "deployer": "0x5b309baae47ec693aa1f168004236826a558b42f",
        "block": 144968058,
        "ts": "2026-12-23T15:25:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0f7af0a975015d9fb66b665011a15685c2117777",
        "name": "Vault X402",
        "symbol": "VLX",
        "deployer": "0x980b9bb5b3163638e0a35f8f26ff40547b16e2a9",
        "block": 144967721,
        "ts": "2026-12-23T15:24:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x35124931a484ffe43b0fa8d7f68d722518035ec2",
        "name": "Rashito",
        "symbol": "rh4663",
        "deployer": "0x41da92929651bb375ebbfb393899b05bd520ed17",
        "block": 144967530,
        "ts": "2026-12-23T15:24:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5d3a1ff2b6bab83b63cd9ad0787074081a52ef34",
        "name": "USDe",
        "symbol": "USDe",
        "deployer": "0x73a063c96b5d67863deaa7b163207e769a7c2cee",
        "block": 144967521,
        "ts": "2026-12-23T15:24:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8004a169fb4a3325136eb29fa0ceb6d2e539a432",
        "name": "AgentIdentity",
        "symbol": "AGENT",
        "deployer": "0xf8beee260563f2e661361fcad5de5b9bbeb3f3bc",
        "block": 144967483,
        "ts": "2026-12-23T15:24:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa9d1b217b60061940d1f5ce81033a47f640e75bf",
        "name": "Soroe",
        "symbol": "SOROE",
        "deployer": "0x003c6437ec0c0c8aa22d5accaebbf766c1ca0800",
        "block": 144967090,
        "ts": "2026-12-23T15:23:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8134fe7d4e65ad7846a65a942a9cc3002c011dff",
        "name": "KYRO H200 Compute Credit",
        "symbol": "KYRO",
        "deployer": "0xb57716f0377226e5fc6f337af184e8d8736f6409",
        "block": 144967042,
        "ts": "2026-12-23T15:23:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb056721002fbd8594cea7dadab154284bba2859d",
        "name": "LUMA L40S Compute Credit",
        "symbol": "LUMA",
        "deployer": "0x62febd189f4216a574582d5e838a9fa150ae41ab",
        "block": 144966919,
        "ts": "2026-12-23T15:23:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5080655942bf89a0e8898878fea18cb2ca25b058",
        "name": "AI Strategies",
        "symbol": "AISTRATEGI",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 144966826,
        "ts": "2026-12-23T15:23:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa01d317eb36e7741788d6b9813c55238e403fb84",
        "name": "Wrapped TeraWulf • Robinhood Token",
        "symbol": "wWULF",
        "deployer": "0x772890c605342bcd69fc712ac242674156195028",
        "block": 144966579,
        "ts": "2026-12-23T15:22:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbce056284dac56ac029b4c543186ad722b919a2e",
        "name": "Between Breaths",
        "symbol": "GRINCH",
        "deployer": "0xb68dc3758799083a0c096cda125e8dae1af97ea1",
        "block": 144966405,
        "ts": "2026-12-23T15:22:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x12d45d912f31094fcd22341c7c60d678d5a57777",
        "name": "Hood Index",
        "symbol": "HINDEX",
        "deployer": "0xe26a8a93a803f6dcc9355da3beac69d733ddfd5d",
        "block": 144966386,
        "ts": "2026-12-23T15:22:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe4c17f98bd05ddb7919e7b208e910be9476aa804",
        "name": "Blobini",
        "symbol": "BLOBINI",
        "deployer": "0xe941da8c9cae80e1678795fc62e7ebe51311cb3b",
        "block": 144966381,
        "ts": "2026-12-23T15:22:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x92c3b98c68c31b7f5b0ce8cb798d8ad16d16d7d7",
        "name": "Hood Index",
        "symbol": "HINDEX",
        "deployer": "0xc01ae5da7381afdff364f5b0688bfed189fb6e28",
        "block": 144966270,
        "ts": "2026-12-23T15:22:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd1498e041f1a11d3c0987a66dcbd240cf6ec7777",
        "name": "GetPonte",
        "symbol": "PONTE",
        "deployer": "0x22add89f65ce00482e804e18091be6eec1c1c5f9",
        "block": 144966059,
        "ts": "2026-12-23T15:21:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe414c73d9584dde01f1ce03f158c5eff9a3bf578",
        "name": "Sleigh Santa",
        "symbol": "SLEIGH",
        "deployer": "0xe84796f8195d6029642986e1bc6caac49746bc01",
        "block": 144965827,
        "ts": "2026-12-23T15:21:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xacd0940bf0fbab3fe3be70275990f24c1b6a1e18",
        "name": "Let it snow",
        "symbol": "SNOW",
        "deployer": "0xcb713821d5e5f8ca48789fd7dca0ee11f3e0ef4b",
        "block": 144965736,
        "ts": "2026-12-23T15:21:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8f8da9376aa88db700d64fabd11c5a547f4a98bf",
        "name": "Swichara",
        "symbol": "SWICHARA",
        "deployer": "0x310a879a1eabb589bf42c6c3e1f2fbe5148e0693",
        "block": 144965694,
        "ts": "2026-12-23T15:21:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4e6a4452880808e496406e18ce361cd9fe867777",
        "name": "GetPonte",
        "symbol": "Ponte",
        "deployer": "0xbbbb897aa86e2932c17dc5f50e079db505114619",
        "block": 144965672,
        "ts": "2026-12-23T15:21:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2e1eb41c12ca1a2a795ad4a0be10435d13491d51",
        "name": "Collatra",
        "symbol": "COLLATRA",
        "deployer": "0x024bdfcfa4188eb6a49ec74076c116aaa9a8a49a",
        "block": 144965538,
        "ts": "2026-12-23T15:20:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2d1822ae01704d78318f68a8432312fdaf858049",
        "name": "Wrench",
        "symbol": "WRENCH",
        "deployer": "0x1f5a34eaf32d1784bb19b22b4706de5a3c0f9cba",
        "block": 144965374,
        "ts": "2026-12-23T15:20:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3fc390a2b0ba439cea37900be3a080df33f110e5",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x5b43f130c89ba4f0897c0199ed4be2fa16f02260",
        "block": 144965335,
        "ts": "2026-12-23T15:20:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf8e0ab443098c0738489b5baffbd32a1341f2289",
        "name": "Borro USDG",
        "symbol": "bUSDG",
        "deployer": "0x3a17bfff7c6fb05f8c49d3d7181849e531026896",
        "block": 144965074,
        "ts": "2026-12-23T15:20:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3899e33db05ac16b60682719489c75084dccb1a9",
        "name": "Hood Ducks",
        "symbol": "Hood Ducks",
        "deployer": "0xf3f0cacaedf74a82364d5c8c75f12a3e70e2bc6e",
        "block": 144965020,
        "ts": "2026-12-23T15:20:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x917737e7bfb92bfa33d0acad81f6434c0e567adb",
        "name": "Rabbit Mutants",
        "symbol": "Rabbit Mutants",
        "deployer": "0xf3f0cacaedf74a82364d5c8c75f12a3e70e2bc6e",
        "block": 144965020,
        "ts": "2026-12-23T15:20:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8f1a9adb576ff1f5531779bff48d2208cc4f7777",
        "name": "AstraRobot",
        "symbol": "AstraRobot",
        "deployer": "0x0f99a51fc9f7f2687e11b71be5e1a59a84d338f4",
        "block": 144965018,
        "ts": "2026-12-23T15:19:59.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
