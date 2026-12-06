/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-06T21:23:50.000Z",
    "opened_at": "2026-12-06T20:23:50.000Z",
    "window_hours": 1,
    "head_block": 131743859,
    "start_block": 131711333,
    "blocks_scanned": 32526,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 222,
    "unnamed_contracts": 1,
    "via_factory": 212,
    "no_receipt": 0,
    "candidates": 223,
    "mint_events": 7943,
    "deployers": 138,
    "roots": 326,
    "cleared_multiple": 231,
    "failed_gates": 229,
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
      "laura-sats"
    ],
    "top": null,
    "rows": [
      {
        "root": "sats",
        "launches": 13,
        "deployers": 12,
        "baseline_share": 0.0004,
        "multiple": 146.4,
        "state": "MERGED",
        "reason": "laura + sats co-occur 100%, merged to laura-sats"
      },
      {
        "root": "laura",
        "launches": 13,
        "deployers": 12,
        "baseline_share": 0.0011,
        "multiple": 53.2,
        "state": "MERGED",
        "reason": "laura + sats co-occur 100%, merged to laura-sats"
      },
      {
        "root": "uniswap",
        "launches": 14,
        "deployers": 12,
        "baseline_share": 0.0509,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "uniswap: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 12,
        "deployers": 10,
        "baseline_share": 0.0424,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "uni: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0203,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "usdg: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "nvda",
        "launches": 7,
        "deployers": 1,
        "baseline_share": 0.0024,
        "multiple": 13.1,
        "state": "THIN",
        "reason": "nvda: 1 deployers < 6 required"
      },
      {
        "root": "quantum",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0014,
        "multiple": 16.1,
        "state": "THIN",
        "reason": "quantum: 5 deployers < 6 required"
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
        "root": "robinhood",
        "launches": 5,
        "deployers": 3,
        "baseline_share": 0.0513,
        "multiple": 0.4,
        "state": "BELOW",
        "reason": "robinhood: 0.4x over baseline < 6.0x required"
      },
      {
        "root": "brownfi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 7.2,
        "state": "THIN",
        "reason": "brownfi: 4 launches < 5 required"
      },
      {
        "root": "bf",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0027,
        "multiple": 6.7,
        "state": "THIN",
        "reason": "bf: 4 launches < 5 required"
      },
      {
        "root": "deposit",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0049,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "deposit: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 3.2,
        "state": "BELOW",
        "reason": "aero: 3.2x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0069,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "staked: 2.6x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0072,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "cow: 2.5x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0201,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "nft: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "doom",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 33.8,
        "state": "THIN",
        "reason": "doom: 3 launches < 5 required"
      },
      {
        "root": "doomcoin",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 33.8,
        "state": "THIN",
        "reason": "doomcoin: 3 launches < 5 required"
      },
      {
        "root": "marvel",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 33.8,
        "state": "THIN",
        "reason": "marvel: 3 launches < 5 required"
      },
      {
        "root": "safety",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0031,
        "multiple": 4.4,
        "state": "BELOW",
        "reason": "safety: 4.4x over baseline < 6.0x required"
      },
      {
        "root": "box",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0034,
        "multiple": 4,
        "state": "BELOW",
        "reason": "box: 4.0x over baseline < 6.0x required"
      },
      {
        "root": "rh",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0036,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "rh: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "weth: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "aetheryn",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "aetheryn: 2 launches < 5 required"
      },
      {
        "root": "avengers",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "avengers: 2 launches < 5 required"
      },
      {
        "root": "btw",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "btw: 2 launches < 5 required"
      },
      {
        "root": "ci",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "ci: 2 launches < 5 required"
      },
      {
        "root": "cryptographic",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "cryptographic: 2 launches < 5 required"
      },
      {
        "root": "ibm",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "ibm: 2 launches < 5 required"
      },
      {
        "root": "qc",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "qc: 2 launches < 5 required"
      },
      {
        "root": "saylor",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "saylor: 2 launches < 5 required"
      },
      {
        "root": "stork",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "stork: 2 launches < 5 required"
      },
      {
        "root": "testicular",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "testicular: 2 launches < 5 required"
      },
      {
        "root": "tether",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "tether: 2 launches < 5 required"
      },
      {
        "root": "wiki",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.5,
        "state": "THIN",
        "reason": "wiki: 2 launches < 5 required"
      },
      {
        "root": "cats",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0005,
        "multiple": 18,
        "state": "THIN",
        "reason": "cats: 2 launches < 5 required"
      },
      {
        "root": "save",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0008,
        "multiple": 11.3,
        "state": "THIN",
        "reason": "save: 2 launches < 5 required"
      },
      {
        "root": "lp",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0009,
        "multiple": 10,
        "state": "THIN",
        "reason": "lp: 2 launches < 5 required"
      },
      {
        "root": "brokers",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0011,
        "multiple": 8.2,
        "state": "THIN",
        "reason": "brokers: 2 launches < 5 required"
      },
      {
        "root": "stray",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0011,
        "multiple": 8.2,
        "state": "THIN",
        "reason": "stray: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xf82d037032ac839939a78bf771c0d8f2cb5e8f4d",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xee1540952a7ceed9c25f1cace6dd55413cfa9575",
        "block": 131743824,
        "ts": "2026-12-06T21:23:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb3d33af2ce8ce0792942b487e2213ac665dd83e2",
        "name": "JazzCats",
        "symbol": "JCAT",
        "deployer": "0xb5f18a5d2feeb11acc9eae8d02f0d9c2617123cc",
        "block": 131743674,
        "ts": "2026-12-06T21:23:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc31cd857e284b1e0745ae64d8e8d586e8d47a86a",
        "name": "Raphael Slipstream Position",
        "symbol": "RAPH-CL-POS",
        "deployer": "0x10060d8cc199b8be08ca5f561e5b67629d41f198",
        "block": 131743505,
        "ts": "2026-12-06T21:23:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x746a51bb136ea00e82700d8f84555032161c8dd9",
        "name": "Six Seven",
        "symbol": "67",
        "deployer": "0xee1540952a7ceed9c25f1cace6dd55413cfa9575",
        "block": 131743487,
        "ts": "2026-12-06T21:23:08.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x79bbf4508b1391af3a0f4b30bb5fc4aa9ab0e07c",
        "name": "HeyAnon",
        "symbol": "Anon",
        "deployer": "0x27118a27de81068018a39e17e0869d38cb8a9903",
        "block": 131743453,
        "ts": "2026-12-06T21:23:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x56e0694cf23ca7ad6c2462a83d36f5a9803a547a",
        "name": "Fart",
        "symbol": "FART",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 131743359,
        "ts": "2026-12-06T21:22:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x66d0bd32f68c15bc9b0cf1ce7704ffd0541c1e18",
        "name": "Qubit Cats",
        "symbol": "SCHRODINGERS",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 131743224,
        "ts": "2026-12-06T21:22:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x75e8df1ab44e75558bb599c86cf7a0635f07bcf9",
        "name": "Lil Cats rh",
        "symbol": "LILCATS",
        "deployer": "0x4662de2eac9f34812369fd9c9dc301934ac21aa2",
        "block": 131742878,
        "ts": "2026-12-06T21:21:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x716081e2f2bdb6dd9f5fdaabed997f618274ba6c",
        "name": "Womp Sailors",
        "symbol": "wsailors",
        "deployer": "0xdabf93a753997b13870afc57209439d3e647e32f",
        "block": 131742639,
        "ts": "2026-12-06T21:21:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb862edec95b171b5e80338fa3d98aa361702328a",
        "name": "Ni hao",
        "symbol": "MAOW",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 131742639,
        "ts": "2026-12-06T21:21:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf8e0ab443098c0738489b5baffbd32a1341f2289",
        "name": "Borro USDG",
        "symbol": "bUSDG",
        "deployer": "0x3a17bfff7c6fb05f8c49d3d7181849e531026896",
        "block": 131741900,
        "ts": "2026-12-06T21:20:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x39bf74f0c0f7f28db8e727fc461eaa3407151630",
        "name": "Long",
        "symbol": "LONG",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 131741891,
        "ts": "2026-12-06T21:20:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc0d196a61233bce911fc82b964018c0eb1b40817",
        "name": "Laura Sats",
        "symbol": "LAURASATS",
        "deployer": "0xf60af5d3124c220439b8ac9edf957604267eba06",
        "block": 131741855,
        "ts": "2026-12-06T21:20:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5d321de36f0bf98d92b291280514f3878582b7b6",
        "name": "veNFT",
        "symbol": "veNFT",
        "deployer": "0x85fb9f9bc8a44663a234adb4cfe4e1459c096651",
        "block": 131741832,
        "ts": "2026-12-06T21:19:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd04d8f42f5a0d04b77f7806171400839f9701f9a",
        "name": "Chrome Squirrel",
        "symbol": "CHRM",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 131741812,
        "ts": "2026-12-06T21:19:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe14a37a0999d790c0700012c5be67909d2667777",
        "name": "slopcoin",
        "symbol": "SLOP",
        "deployer": "0xbc9dc598e53b507dfeb9f443c38b8d6d5cd94f2e",
        "block": 131741450,
        "ts": "2026-12-06T21:19:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6bbd4160ae9bc0ef1fc2858dd7fbdb2f6b1fbc0d",
        "name": "Laura Sats",
        "symbol": "LAURA",
        "deployer": "0x5a7e000e9e7cb621785ce7f08861d004f0a8290c",
        "block": 131741281,
        "ts": "2026-12-06T21:18:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb11d98f5237e01fea000846cb8e0631d4c127777",
        "name": "八雲",
        "symbol": "YAKUMO",
        "deployer": "0x8a7a328fbdf0690e8b2bdea73b442b9ef87fcc43",
        "block": 131741223,
        "ts": "2026-12-06T21:18:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x018e576fa3b5f83d2fc98374fa508fc057b63e12",
        "name": "hulahula",
        "symbol": "hulahula",
        "deployer": "0x4ca99c6b01ef1da8b56da62f6fcf5db0818d12db",
        "block": 131741189,
        "ts": "2026-12-06T21:18:42.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x60f5b8278caf56a88a2809e19232abb726baf01e",
        "name": "Elon Lost Money",
        "symbol": "ELM",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 131741147,
        "ts": "2026-12-06T21:18:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf6bf6a13da24221ecf120254189d6ef5c2e57777",
        "name": "Stork",
        "symbol": "STORK",
        "deployer": "0x528ee384dbdb324f96e0516e428ccb26295e774c",
        "block": 131740971,
        "ts": "2026-12-06T21:18:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfdbe4976576132ece66b9db8319562df41e8d54b",
        "name": "Laura Sats",
        "symbol": "LAURA",
        "deployer": "0xbef6c62588649a018599d557e29ec46943cbb95a",
        "block": 131740883,
        "ts": "2026-12-06T21:18:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x12eee2c692baa6e93e947bd20c40504fcd801e18",
        "name": "Stork",
        "symbol": "STORK",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 131740828,
        "ts": "2026-12-06T21:18:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x46c02e230c1e9597162e45e00964fa866d57dbb0",
        "name": "Xmas",
        "symbol": "XMAS",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 131740716,
        "ts": "2026-12-06T21:17:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa066a06369dc0b6f5d89f4cde3c6be2a82a90087",
        "name": "チンチラ",
        "symbol": "Chinchilla",
        "deployer": "0x34800796b9af08ff48370c1023601d0597f3b431",
        "block": 131740553,
        "ts": "2026-12-06T21:17:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x32ca7126331078b00922919998eec74cd632965f",
        "name": "Greenbtc",
        "symbol": "GREENBTC",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 131740329,
        "ts": "2026-12-06T21:17:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x557cfab105bc4ac5cd22c66ab47722dfa4298feb",
        "name": "Gallus",
        "symbol": "GALL",
        "deployer": "0x461c3ae02dedf1d6fc32507cae0a97e777bef775",
        "block": 131740132,
        "ts": "2026-12-06T21:16:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2c812ab418d4f166288d33b28bcc8d24f37d11ac",
        "name": "Quantum Cracking",
        "symbol": "QC",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 131739675,
        "ts": "2026-12-06T21:15:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb06a7a96d7fbfdcc64aee0f0b185204b66e41b3b",
        "name": "Liquid Staked SLVR",
        "symbol": "liSLVR",
        "deployer": "0x64a3a58779ec866fc8909a246df5c33357d89e70",
        "block": 131739485,
        "ts": "2026-12-06T21:15:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe68ed731e671a58458978c2af85614aa41302430",
        "name": "Green RH",
        "symbol": "Green",
        "deployer": "0xd9729f8cb531208413e77dea07ed47628d3c8c3f",
        "block": 131739259,
        "ts": "2026-12-06T21:15:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0b36823db5af9c5e8bdd5d2f7982502594659482",
        "name": "Museic",
        "symbol": "MUSEIC",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 131739217,
        "ts": "2026-12-06T21:14:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x27f434a3499ee8c8cc92445f55baa7c59f4103f3",
        "name": "I Buy Meme",
        "symbol": "IBM",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 131738654,
        "ts": "2026-12-06T21:13:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7c525158c54b211d24d7ba7d6dd8e777d226a9d7",
        "name": "The White Whale",
        "symbol": "WHITEWHALE",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 131738233,
        "ts": "2026-12-06T21:12:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xba5cbac68bebc5ff6b5d5bef2783b9137e03db06",
        "name": "ElePepe",
        "symbol": "EPE",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 131737792,
        "ts": "2026-12-06T21:12:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x21bbc3ade901cef0f4b654a08fd81e0b5afe1e18",
        "name": "Cloudjak",
        "symbol": "CLOUDJAK",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 131737701,
        "ts": "2026-12-06T21:11:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7a5d5ca2254d71e6fcc95f88fb8ba0dbca1a153e",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xa1fd2f07bee7fb3c70c3b4a3bf21e09247430f7a",
        "block": 131737632,
        "ts": "2026-12-06T21:11:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x45e3fdac4fc4af3b94f29e7d4ca6881532eaece1",
        "name": "Pois",
        "symbol": "Pois",
        "deployer": "0xa1fd2f07bee7fb3c70c3b4a3bf21e09247430f7a",
        "block": 131737530,
        "ts": "2026-12-06T21:11:34.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4d3f37a965b21ab4122e92dd41d2693e742c883b",
        "name": "Ripe DAO Governance Token",
        "symbol": "RIPE",
        "deployer": "0x743d7b30661d65b41960bf6b5d1bb93cf7972a73",
        "block": 131737380,
        "ts": "2026-12-06T21:11:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x599ac767099bb6f01712867bfa1fc1aa27defd37",
        "name": "Cow Up33 Robinhood USDG-INTC",
        "symbol": "cowUp33RobinhoodUSDG-INTC",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 131737004,
        "ts": "2026-12-06T21:10:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0e7fb97a89b20a682521c5d29868e50a7b693979",
        "name": "Reward Cow Up33 Robinhood USDG-INTC",
        "symbol": "rcowUp33RobinhoodUSDG-INTC",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 131737004,
        "ts": "2026-12-06T21:10:35.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
