/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-08T12:31:20.000Z",
    "opened_at": "2026-12-08T11:31:20.000Z",
    "window_hours": 1,
    "head_block": 133068612,
    "start_block": 133035492,
    "blocks_scanned": 33120,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 265,
    "unnamed_contracts": 7,
    "via_factory": 252,
    "no_receipt": 0,
    "candidates": 272,
    "mint_events": 13370,
    "deployers": 181,
    "roots": 362,
    "cleared_multiple": 254,
    "failed_gates": 254,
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
    "themes": [],
    "top": null,
    "rows": [
      {
        "root": "uniswap",
        "launches": 19,
        "deployers": 19,
        "baseline_share": 0.0509,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "uniswap: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 17,
        "deployers": 17,
        "baseline_share": 0.0424,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "uni: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 13,
        "deployers": 8,
        "baseline_share": 0.0513,
        "multiple": 1,
        "state": "BELOW",
        "reason": "robinhood: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 7,
        "deployers": 4,
        "baseline_share": 0.0056,
        "multiple": 4.7,
        "state": "BELOW",
        "reason": "aero: 4.7x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0203,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "usdg: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "borrowable",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0027,
        "multiple": 8.4,
        "state": "THIN",
        "reason": "borrowable: 2 deployers < 6 required"
      },
      {
        "root": "lend",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0027,
        "multiple": 8.4,
        "state": "THIN",
        "reason": "lend: 2 deployers < 6 required"
      },
      {
        "root": "flock",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0032,
        "multiple": 7.1,
        "state": "THIN",
        "reason": "flock: 2 deployers < 6 required"
      },
      {
        "root": "positions",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0167,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "positions: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "satoshi",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 47.2,
        "state": "THIN",
        "reason": "satoshi: 5 deployers < 6 required"
      },
      {
        "root": "satoshicoin",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 47.2,
        "state": "THIN",
        "reason": "satoshicoin: 5 deployers < 6 required"
      },
      {
        "root": "brian",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 37.7,
        "state": "THIN",
        "reason": "brian: 4 launches < 5 required"
      },
      {
        "root": "dyne",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 37.7,
        "state": "THIN",
        "reason": "dyne: 4 launches < 5 required"
      },
      {
        "root": "uranus",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 37.7,
        "state": "THIN",
        "reason": "uranus: 4 launches < 5 required"
      },
      {
        "root": "apple",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.001,
        "multiple": 15.1,
        "state": "THIN",
        "reason": "apple: 4 launches < 5 required"
      },
      {
        "root": "vault",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0024,
        "multiple": 6.3,
        "state": "THIN",
        "reason": "vault: 4 launches < 5 required"
      },
      {
        "root": "oil",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.003,
        "multiple": 5,
        "state": "BELOW",
        "reason": "oil: 5.0x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0072,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "cow: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0073,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "weth: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.013,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "cat: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0201,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "nft: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "countersum",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 28.3,
        "state": "THIN",
        "reason": "countersum: 3 launches < 5 required"
      },
      {
        "root": "penguin",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0006,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "penguin: 3 launches < 5 required"
      },
      {
        "root": "quantum",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0014,
        "multiple": 8.1,
        "state": "THIN",
        "reason": "quantum: 3 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0025,
        "multiple": 4.5,
        "state": "BELOW",
        "reason": "brownfi: 4.5x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0027,
        "multiple": 4.2,
        "state": "BELOW",
        "reason": "bf: 4.2x over baseline < 6.0x required"
      },
      {
        "root": "united",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0033,
        "multiple": 3.4,
        "state": "BELOW",
        "reason": "united: 3.4x over baseline < 6.0x required"
      },
      {
        "root": "pos",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0044,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "pos: 2.6x over baseline < 6.0x required"
      },
      {
        "root": "aera",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "aera: 2 launches < 5 required"
      },
      {
        "root": "aerarium",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "aerarium: 2 launches < 5 required"
      },
      {
        "root": "aetheryn",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "aetheryn: 2 launches < 5 required"
      },
      {
        "root": "anthro",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "anthro: 2 launches < 5 required"
      },
      {
        "root": "ants",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "ants: 2 launches < 5 required"
      },
      {
        "root": "apes",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "apes: 2 launches < 5 required"
      },
      {
        "root": "applefork",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "applefork: 2 launches < 5 required"
      },
      {
        "root": "callout",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "callout: 2 launches < 5 required"
      },
      {
        "root": "ccc",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "ccc: 2 launches < 5 required"
      },
      {
        "root": "confirmed",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "confirmed: 2 launches < 5 required"
      },
      {
        "root": "cuin",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "cuin: 2 launches < 5 required"
      },
      {
        "root": "cuinbase",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.9,
        "state": "THIN",
        "reason": "cuinbase: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x6d709691e57fd7ec4de8461ded0d7c21581e7777",
        "name": "Apple Glue Wall",
        "symbol": "AGW",
        "deployer": "0xa7ba884561771e707f7f29bd5388b77f1e470daf",
        "block": 133068527,
        "ts": "2026-12-08T12:31:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xce4729ac4c06dbb10f7429e71faf52052ae17777",
        "name": "ASIAN LIVES GACHA",
        "symbol": "ALG",
        "deployer": "0x1b4ebe73585b94578dc055c6ac7e89333fdadcf7",
        "block": 133068265,
        "ts": "2026-12-08T12:30:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3e35e712b883ad3438f52b7279a1fcbf66d57777",
        "name": "Pluto",
        "symbol": "PLUTO",
        "deployer": "0xfe2cb6b8c284d632390268d8007873ac5865db0b",
        "block": 133068173,
        "ts": "2026-12-08T12:30:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x89fce22f3452d7256e4942002e972cac916e2705",
        "name": "Satoshicoin",
        "symbol": "SATOSHI",
        "deployer": "0x9a990a5a2089ee4a016e869cbedbdb7399cd5dda",
        "block": 133068132,
        "ts": "2026-12-08T12:30:30.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xd69cc9f41edbc8f6cfd58c365acb3b8fd0ac1e18",
        "name": "Uranus",
        "symbol": "URANUS",
        "deployer": "0xd20278dc748cfe4a381e8969751873f1ab80cce4",
        "block": 133068090,
        "ts": "2026-12-08T12:30:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd0ce6b8e49be30c1290212a689df4e092baa7777",
        "name": "Act Q The Quantum Prophecy",
        "symbol": "ACTQ",
        "deployer": "0x498b1bee7a146a4d10514f2d8eb1201b447ad384",
        "block": 133067947,
        "ts": "2026-12-08T12:30:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5dd23ed1ff87078b474f78582d50b14d4108a291",
        "name": "Weird Cats",
        "symbol": "WC",
        "deployer": "0x3d3e7a5f0ce1cb7b14cdd46a461b453da113fce1",
        "block": 133067731,
        "ts": "2026-12-08T12:29:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xeaea9253a0b75b936a965dbd35b2a3f01831de74",
        "name": "Pancakeswap Infinity Positions NFT",
        "symbol": "PCS-INFINITY-POSM",
        "deployer": "0x6d14b50122985338215de20e40a02a26f82f50aa",
        "block": 133067511,
        "ts": "2026-12-08T12:29:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x80f6a264f41e2d9a962598fc802828e5cf2ceaac",
        "name": "hijack",
        "symbol": "HIJACK",
        "deployer": "0xd9ba196c3c0793c93e2e342be91c9a329a89b10e",
        "block": 133067402,
        "ts": "2026-12-08T12:29:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5adb130108acbc12432ba4ec6f622215b9ab3b7c",
        "name": "Goat Cultist (Robinhood)",
        "symbol": "GCRH",
        "deployer": "0x6c1fe3b2ad71c1a454aae18504f1e7ed6016cd49",
        "block": 133067288,
        "ts": "2026-12-08T12:29:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa30fa36db767ad9ed3f7a60fc79526fb4d56d344",
        "name": "United States Oil Fund • Robinhood Token",
        "symbol": "USO",
        "deployer": "0x2b94105fff37630f98e1f24811dad588fc5c3a87",
        "block": 133067107,
        "ts": "2026-12-08T12:28:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6e8b642b9df325efed3dd63db36ac73512eb7777",
        "name": "drained",
        "symbol": "drained",
        "deployer": "0x38da301b742489fc9ebb81cb46889fd451352068",
        "block": 133066877,
        "ts": "2026-12-08T12:28:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x95fcb6eba4352b039a6b0c30a37795b335f97777",
        "name": "Merlon",
        "symbol": "MERLON",
        "deployer": "0xc2be02b43e9e12650624be8dd7913f6008443d05",
        "block": 133066641,
        "ts": "2026-12-08T12:27:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x51303b9885ac91dfd0d8740f56b17e881fb37777",
        "name": "Drained",
        "symbol": "DRAINED",
        "deployer": "0x7485fbfd99993dab4c9964f53791e40d14253c97",
        "block": 133066529,
        "ts": "2026-12-08T12:27:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd04d8f42f5a0d04b77f7806171400839f9701f9a",
        "name": "Chrome Squirrel",
        "symbol": "CHRM",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 133066515,
        "ts": "2026-12-08T12:27:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x464acd96b6b0bf026fdd9a0f23a8983eec917777",
        "name": "The Great Drain",
        "symbol": "DRAIN",
        "deployer": "0xa7ba884561771e707f7f29bd5388b77f1e470daf",
        "block": 133066456,
        "ts": "2026-12-08T12:27:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x891ea207bfd5b496b4ce42d8ebcc2a35d46f3150",
        "name": "Agent Quaestor",
        "symbol": "QSTR",
        "deployer": "0xf82a91d8e8b3f8bd02db4de7a560126f291c60a4",
        "block": 133066440,
        "ts": "2026-12-08T12:27:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6f8193f61f65b244efc47641d5a9ad6fed718029",
        "name": "countersum",
        "symbol": "CSUM",
        "deployer": "0x77312380e0234eaa04411303e264c9802df8592f",
        "block": 133066257,
        "ts": "2026-12-08T12:27:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x46b4f52cef9dffc40ec435d4f71f25d0e0eef608",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xccc74cfc79b3fff880ac9ba90d095cd2e857f910",
        "block": 133066200,
        "ts": "2026-12-08T12:27:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xabb380d1e682066e5f96075c05669c56b1fa7777",
        "name": "7GACHA",
        "symbol": "7GACHA",
        "deployer": "0x1b4ebe73585b94578dc055c6ac7e89333fdadcf7",
        "block": 133065914,
        "ts": "2026-12-08T12:26:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3db744585f892dc77750b2f4376b4fc1dd66d510",
        "name": "Pyramid",
        "symbol": "PYR",
        "deployer": "0x71e78c7197eee4ab2a5c940477383b89bfb7c5bd",
        "block": 133065872,
        "ts": "2026-12-08T12:26:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbeeac5ba7e418868d69f13eeb9fc50874508cd30",
        "name": "MerlonFi",
        "symbol": "MRLNFI",
        "deployer": "0x97b11065e50b95b912302e87ac1e7c091090cc31",
        "block": 133065751,
        "ts": "2026-12-08T12:26:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9a06febdc3592b9c2d0757311042c1c267b623f3",
        "name": "Infinity",
        "symbol": "INFINITY",
        "deployer": "0x0b674d1255f507751ab68412a6afe428f9943877",
        "block": 133065727,
        "ts": "2026-12-08T12:26:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3519ffcbd788b3de25cda3d6c2861bf2a26b0087",
        "name": "Briun Armstrung",
        "symbol": "BRIUN",
        "deployer": "0x378447d1bc980ff876557e4debebc99a050b73d9",
        "block": 133065656,
        "ts": "2026-12-08T12:26:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x970f91fb8735b524bd9fb630b9509c1f49de7777",
        "name": "Khepri",
        "symbol": "KHEPRI",
        "deployer": "0xfe2cb6b8c284d632390268d8007873ac5865db0b",
        "block": 133065632,
        "ts": "2026-12-08T12:26:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xab55b3a0cffd1d1bd0e63018401047a9a3fe1e18",
        "name": "BasedBaldBrianIAmGayBlueInu",
        "symbol": "BASE",
        "deployer": "0xf7093908040391c187f7644c4e42f7fe6f76cc88",
        "block": 133065557,
        "ts": "2026-12-08T12:25:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7f11531cf178793175db06ca9576dd2b91187777",
        "name": "Fairfund",
        "symbol": "FAIR",
        "deployer": "0x498b1bee7a146a4d10514f2d8eb1201b447ad384",
        "block": 133065461,
        "ts": "2026-12-08T12:25:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0717c58dc5929bb6d704d68d3339e91d36e7d879",
        "name": "FullRange-TTWO-DCTY-10000-0",
        "symbol": "FullRange-TTWO-DCTY-10000-0",
        "deployer": "0xc516ae3b37b820ec4660433e3bb11c4228f60203",
        "block": 133065416,
        "ts": "2026-12-08T12:25:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb20d267346dee610042fd2ed2451e95703eb7777",
        "name": "Kryo",
        "symbol": "KRYO",
        "deployer": "0x7485fbfd99993dab4c9964f53791e40d14253c97",
        "block": 133065365,
        "ts": "2026-12-08T12:25:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0128b427ef4846ea7f41a6be8c246417867c789f",
        "name": "Cow Aero Robinhood USDG-ANT",
        "symbol": "cowAeroRobinhoodUSDG-ANT",
        "deployer": "0x81c98c6b9aa97c8958a0572bd8b1335413824d1c",
        "block": 133065332,
        "ts": "2026-12-08T12:25:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x655cd7873faf768fc21606fb4446b26d2d3eeb57",
        "name": "Reward Cow Aero Robinhood USDG-ANT",
        "symbol": "rcowAeroRobinhoodUSDG-ANT",
        "deployer": "0x81c98c6b9aa97c8958a0572bd8b1335413824d1c",
        "block": 133065332,
        "ts": "2026-12-08T12:25:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5a8c6b453baa4792452b80c68994e6283c6c87aa",
        "name": "Moo Beefy Aero Robinhood USDG-ANT",
        "symbol": "mooBeefyAeroRobinhoodUSDG-ANT",
        "deployer": "0x81c98c6b9aa97c8958a0572bd8b1335413824d1c",
        "block": 133065332,
        "ts": "2026-12-08T12:25:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x434672e343f2a7256060185bea94607678b71e44",
        "name": "Kryo",
        "symbol": "KRYO",
        "deployer": "0x1ede8f31bdf1c2c7c6f9688ffaa7143059a229fd",
        "block": 133065280,
        "ts": "2026-12-08T12:25:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8dbdf3c92f4eac158e3d8b1306fc8a3e40631e18",
        "name": "Zoinbase",
        "symbol": "ZOINBASE",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 133065013,
        "ts": "2026-12-08T12:24:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x01a04dbb0f967b07efe5854796eac9f65f5e7777",
        "name": "ZOINBASE",
        "symbol": "ZOIN",
        "deployer": "0xa7ba884561771e707f7f29bd5388b77f1e470daf",
        "block": 133064980,
        "ts": "2026-12-08T12:24:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaa5ed38c90da85f4ed437fdb6790d4ea72d7a016",
        "name": "Chop HEY",
        "symbol": "chHEY",
        "deployer": "0x1802c29eec2ab00ad927ec5823cfa6465b36976e",
        "block": 133064935,
        "ts": "2026-12-08T12:24:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6412efd435e6c0225113c4df101556748c460922",
        "name": "Testicular",
        "symbol": "TEST",
        "deployer": "0xccc74cfc79b3fff880ac9ba90d095cd2e857f910",
        "block": 133064822,
        "ts": "2026-12-08T12:24:34.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xcdbce79e9a7c6815e7e2926f410a92ab666fdfb5",
        "name": "Spinners",
        "symbol": "SPINNERS",
        "deployer": "0xbc9a8fc8645f5d07aa3df9fb0bf110fa34519231",
        "block": 133064810,
        "ts": "2026-12-08T12:24:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd0601ce157db5bdc3162bbac2a2c8af5320d9eec",
        "name": "NVIDIA • Robinhood Token",
        "symbol": "NVDA",
        "deployer": "0x2b94105fff37630f98e1f24811dad588fc5c3a87",
        "block": 133064625,
        "ts": "2026-12-08T12:24:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x03c08bc525adcd26f3a5c06b26a96606170cec38",
        "name": "The Ape Den RH",
        "symbol": "The Ape Den RH",
        "deployer": "0xb9905732b40d953b5ae2813df6044156b9be7aef",
        "block": 133064566,
        "ts": "2026-12-08T12:24:07.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
