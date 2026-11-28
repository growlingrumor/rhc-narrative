/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-11-28T23:57:22.000Z",
    "opened_at": "2026-11-28T22:57:22.000Z",
    "window_hours": 1,
    "head_block": 125376280,
    "start_block": 125348088,
    "blocks_scanned": 28192,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 187,
    "unnamed_contracts": 1,
    "via_factory": 168,
    "no_receipt": 0,
    "candidates": 188,
    "mint_events": 9363,
    "deployers": 153,
    "roots": 254,
    "cleared_multiple": 174,
    "failed_gates": 171,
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
      "fortnite",
      "si-karenbench"
    ],
    "top": {
      "root": "fortnite",
      "launches": 15,
      "deployers": 15,
      "baseline_share": 0.0004,
      "multiple": 200.5,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "fortnite",
        "launches": 15,
        "deployers": 15,
        "baseline_share": 0.0004,
        "multiple": 200.5,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "si",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0019,
        "multiple": 22.5,
        "state": "MERGED",
        "reason": "si + karenbench co-occur 88%, merged to si-karenbench"
      },
      {
        "root": "karenbench",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 93.6,
        "state": "MERGED",
        "reason": "si + karenbench co-occur 88%, merged to si-karenbench"
      },
      {
        "root": "nietzchean",
        "launches": 8,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 107,
        "state": "THIN",
        "reason": "nietzchean: 5 deployers < 6 required"
      },
      {
        "root": "usdg",
        "launches": 8,
        "deployers": 7,
        "baseline_share": 0.0203,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "usdg: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0509,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "uniswap: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "elon",
        "launches": 7,
        "deployers": 4,
        "baseline_share": 0.0065,
        "multiple": 5.8,
        "state": "BELOW",
        "reason": "elon: 5.8x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0424,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "uni: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0058,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "dog: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0069,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "staked: 3.1x over baseline < 6.0x required"
      },
      {
        "root": "degenerates",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 40.1,
        "state": "THIN",
        "reason": "degenerates: 3 launches < 5 required"
      },
      {
        "root": "memo",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 40.1,
        "state": "THIN",
        "reason": "memo: 3 launches < 5 required"
      },
      {
        "root": "pixel",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0022,
        "multiple": 7.3,
        "state": "THIN",
        "reason": "pixel: 3 launches < 5 required"
      },
      {
        "root": "chop",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0041,
        "multiple": 3.9,
        "state": "BELOW",
        "reason": "chop: 3.9x over baseline < 6.0x required"
      },
      {
        "root": "ramses",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0068,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "ramses: 2.4x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0167,
        "multiple": 1,
        "state": "BELOW",
        "reason": "positions: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0201,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "nft: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "alidade",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.7,
        "state": "THIN",
        "reason": "alidade: 2 launches < 5 required"
      },
      {
        "root": "deg",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.7,
        "state": "THIN",
        "reason": "deg: 2 launches < 5 required"
      },
      {
        "root": "diarrhea",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.7,
        "state": "THIN",
        "reason": "diarrhea: 2 launches < 5 required"
      },
      {
        "root": "diarrheacoin",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.7,
        "state": "THIN",
        "reason": "diarrheacoin: 2 launches < 5 required"
      },
      {
        "root": "fantasy",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.7,
        "state": "THIN",
        "reason": "fantasy: 2 launches < 5 required"
      },
      {
        "root": "fix",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.7,
        "state": "THIN",
        "reason": "fix: 2 launches < 5 required"
      },
      {
        "root": "huss",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.7,
        "state": "THIN",
        "reason": "huss: 2 launches < 5 required"
      },
      {
        "root": "lista",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 26.7,
        "state": "THIN",
        "reason": "lista: 2 launches < 5 required"
      },
      {
        "root": "local",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.7,
        "state": "THIN",
        "reason": "local: 2 launches < 5 required"
      },
      {
        "root": "memento",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 26.7,
        "state": "THIN",
        "reason": "memento: 2 launches < 5 required"
      },
      {
        "root": "men",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.7,
        "state": "THIN",
        "reason": "men: 2 launches < 5 required"
      },
      {
        "root": "merry",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.7,
        "state": "THIN",
        "reason": "merry: 2 launches < 5 required"
      },
      {
        "root": "metadex",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 26.7,
        "state": "THIN",
        "reason": "metadex: 2 launches < 5 required"
      },
      {
        "root": "pois",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.7,
        "state": "THIN",
        "reason": "pois: 2 launches < 5 required"
      },
      {
        "root": "pongpong",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 26.7,
        "state": "THIN",
        "reason": "pongpong: 2 launches < 5 required"
      },
      {
        "root": "exchange",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0005,
        "multiple": 21.4,
        "state": "THIN",
        "reason": "exchange: 2 launches < 5 required"
      },
      {
        "root": "lp",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0009,
        "multiple": 11.9,
        "state": "THIN",
        "reason": "lp: 2 launches < 5 required"
      },
      {
        "root": "street",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0009,
        "multiple": 11.9,
        "state": "THIN",
        "reason": "street: 2 launches < 5 required"
      },
      {
        "root": "stray",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0011,
        "multiple": 9.7,
        "state": "THIN",
        "reason": "stray: 2 launches < 5 required"
      },
      {
        "root": "brownfi",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0025,
        "multiple": 4.3,
        "state": "BELOW",
        "reason": "brownfi: 4.3x over baseline < 6.0x required"
      },
      {
        "root": "index",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0026,
        "multiple": 4.1,
        "state": "BELOW",
        "reason": "index: 4.1x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0027,
        "multiple": 4,
        "state": "BELOW",
        "reason": "bf: 4.0x over baseline < 6.0x required"
      },
      {
        "root": "giga",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0041,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "giga: 2.6x over baseline < 6.0x required"
      }
    ],
    "recent": [
      {
        "address": "0xce65121143c528d2ec7114fafec0bd77a16e0087",
        "name": "Tamotsu Pad",
        "symbol": "Tamotsu Pa",
        "deployer": "0x34800796b9af08ff48370c1023601d0597f3b431",
        "block": 125376209,
        "ts": "2026-11-28T23:57:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8b4a4def68f6a611ab0736e68c9bb4312e0eda21",
        "name": "Linear Punks",
        "symbol": "LP",
        "deployer": "0x7bb0e46ddcd0b17a10c3d2792ea12e9eb3443fc7",
        "block": 125375670,
        "ts": "2026-11-28T23:55:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbddd195117892946e20163c387f360cd57945905",
        "name": "alidade",
        "symbol": "alidade",
        "deployer": "0x09da0cc0726643b68a6c301c037a2ea1ad1f2740",
        "block": 125375510,
        "ts": "2026-11-28T23:55:37.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x45e2a9fc3e292f305da603cbb1543b058f87c39c",
        "name": "The Forgotten",
        "symbol": "The Forgotten",
        "deployer": "0x7621407c82792a888d97c54d49e33195274160f2",
        "block": 125375268,
        "ts": "2026-11-28T23:55:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc1a0ef1e0c3cb8e26af47093aba01160cbdd46ae",
        "name": "Yahoo Finane",
        "symbol": "YF",
        "deployer": "0xf6729b6f61f3cdebf92de54443b2e46649ad8c7f",
        "block": 125375079,
        "ts": "2026-11-28T23:54:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbc2f6fed647e917fd60c8990f2c6b91f0c426f12",
        "name": "Ramses Volatile - CASHCAT/USDG",
        "symbol": "Volatile - CASHCAT/USDG",
        "deployer": "0xbe0ca442d6b7d81e0faa7dbfd09331019f893f89",
        "block": 125374938,
        "ts": "2026-11-28T23:54:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x12219ee7300b12609bb4488074943d18e8a5d344",
        "name": "titter",
        "symbol": "titter",
        "deployer": "0x22f4fb92b4c73cf93a80a277bf0a7cc2341461ea",
        "block": 125374193,
        "ts": "2026-11-28T23:52:41.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xb03518022f7845e901f35ea39c64b0904cd36da8",
        "name": "Lista USDG Vault",
        "symbol": "ListaUSDG",
        "deployer": "0x91fc4ba20685339781888eca3e9e1c12d40f0e13",
        "block": 125373914,
        "ts": "2026-11-28T23:52:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5bf5c3b5f5c29dbc647d2557cc22b00ed29f301c",
        "name": "Lista USDG Stocks Vault",
        "symbol": "ListaUSDGStocks",
        "deployer": "0x91fc4ba20685339781888eca3e9e1c12d40f0e13",
        "block": 125373914,
        "ts": "2026-11-28T23:52:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe794aaed34ad2387018c6cba6142aacfe8f6c97b",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xe7a5cd6d6d4238927262c05c74a556a1a5fe8971",
        "block": 125373708,
        "ts": "2026-11-28T23:51:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc1a02fcf90a554bd15f82657759658f876593eb2",
        "name": "Payday",
        "symbol": "PAYDAY",
        "deployer": "0xf6729b6f61f3cdebf92de54443b2e46649ad8c7f",
        "block": 125373680,
        "ts": "2026-11-28T23:51:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc78291d341d96d6540a9a7f729eb39ffed2ab9cc",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x5ecf359d34155c04b453864b830ac44e18586cad",
        "block": 125373611,
        "ts": "2026-11-28T23:51:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdc8b5b786df3d0795482d6f17148b2ecc97da54c",
        "name": "TickerSpring Up PONS/USDG Vault",
        "symbol": "tsUP-PONS",
        "deployer": "0x7d5218b5e8094f6f19b395a8ea2dee93c31ccfc5",
        "block": 125373605,
        "ts": "2026-11-28T23:51:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1afa459d25f783fdd0df4cbf083c3a21adc8478d",
        "name": "seintivia",
        "symbol": "seintivia",
        "deployer": "0xbd49ef62f5226f3ed66791650f28e8363a62a462",
        "block": 125373424,
        "ts": "2026-11-28T23:51:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x76a816efa69e3183972ff7a231f5c8d7b065d9de",
        "name": "InfinityName",
        "symbol": "INAME",
        "deployer": "0x3be7815f8865e3a279bfb303d1f53f6c60cd82f9",
        "block": 125372895,
        "ts": "2026-11-28T23:49:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x200dfd35439bdc978022f7b7388efaf9843dab04",
        "name": "Slate Falcon",
        "symbol": "SLATEF",
        "deployer": "0xfbe21a42f4950c59b2287cf977cf859abf876b8a",
        "block": 125372543,
        "ts": "2026-11-28T23:49:13.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xf03ff638d2346bbea1768a2dbfe9733cf4c61a89",
        "name": "Cumrocket",
        "symbol": "CUMROCKET",
        "deployer": "0xe7a5cd6d6d4238927262c05c74a556a1a5fe8971",
        "block": 125372515,
        "ts": "2026-11-28T23:49:10.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x248585c2b0b5a1df898f83ba4101df23aa403f8f",
        "name": "Fiona the Hippo",
        "symbol": "FIONA",
        "deployer": "0x5ecf359d34155c04b453864b830ac44e18586cad",
        "block": 125372417,
        "ts": "2026-11-28T23:48:57.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xe9ccd198e342eef27f1df5df0c53569f6c4f0087",
        "name": "The NightTrader",
        "symbol": "NightTrade",
        "deployer": "0x000ece0e598f89c0c567f652e2ab48d6edac7bf6",
        "block": 125372331,
        "ts": "2026-11-28T23:48:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4cb65a2cba566af3e574883d8656f7dfa4b671d3",
        "name": "Fortnite 2",
        "symbol": "Fortnite2",
        "deployer": "0x7a434294a1e1efac11e177c0db51f2c58192d643",
        "block": 125372275,
        "ts": "2026-11-28T23:48:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9ef5f83fe082daaf0cc83d3ff27d1db8788fd4e2",
        "name": "Artcoin",
        "symbol": "ARTCOIN",
        "deployer": "0x4337004ec9c1417f1c7a26ebd4b4fbed6acf9e5d",
        "block": 125372210,
        "ts": "2026-11-28T23:48:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x02d1e078204abecd04a4ded0966054a055251545",
        "name": "Fantasy Index 6900",
        "symbol": "FIX6900",
        "deployer": "0xbeea5aaa649b6ab13b62493fc8a2e7210ed8b50a",
        "block": 125372208,
        "ts": "2026-11-28T23:48:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xccb4dce777c3c2e0e96a7ac48f353db6b2bb7777",
        "name": "alidade",
        "symbol": "alidade",
        "deployer": "0x372f3bd1e7fc0acdb7313b5923774cad656dff72",
        "block": 125372054,
        "ts": "2026-11-28T23:48:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0af8acc25a83269404532cd0f7c604a2fb9f13df",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xfcfc5428fa8a750013d5bb8fbed0aa8722ace174",
        "block": 125372034,
        "ts": "2026-11-28T23:48:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x89e4568609d8bbb0e521c9bbbd897c608ca148d0",
        "name": "Fortnite 2",
        "symbol": "Fortnite2",
        "deployer": "0xaa5bce1b104e92b97597ff81f798ae600d5cba92",
        "block": 125372025,
        "ts": "2026-11-28T23:48:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x27d2b4782f89e773c2835e3f68fd0025cc33a5fb",
        "name": "Fantasy Index 6900",
        "symbol": "FIX6900",
        "deployer": "0xc0ecdea0be6f8e2118a24ee515df870d8f09ead7",
        "block": 125372014,
        "ts": "2026-11-28T23:48:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x61bd43c1bda81573e3bcbada96aaa81690000a50",
        "name": "Edge Fund",
        "symbol": "EDGE",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 125371783,
        "ts": "2026-11-28T23:47:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x21cbdf8e88fad2120e3f84c285d4be1cbeb70011",
        "name": "VERAX",
        "symbol": "VERA",
        "deployer": "0xad4c4b5a19f29a8a1355d3923fc233acfaee6667",
        "block": 125371762,
        "ts": "2026-11-28T23:47:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8ab03ce8fa35a7f63d46be4e384f563ec1f97ef5",
        "name": "o1.exchange",
        "symbol": "O",
        "deployer": "0x4337001fff419768e088ce247456c1b892888084",
        "block": 125371668,
        "ts": "2026-11-28T23:47:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x65571696b26cbf0420a729ee65f8e9b20c190277",
        "name": "Clockd",
        "symbol": "CLOCKD",
        "deployer": "0x2a8b16f170fbf7ba7007bf03dea0f2257a02ee1d",
        "block": 125370912,
        "ts": "2026-11-28T23:45:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc1a0dcb0e4e16bbf2b7f29bc923449aa7b9b2ddc",
        "name": "Epochal",
        "symbol": "EPOCHAL",
        "deployer": "0xbb93c06da7abc52b0a269c3f01eff0e23b7c98cb",
        "block": 125369893,
        "ts": "2026-11-28T23:43:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x14d24a643bd3aad408a1d007cb13dd3c5c7e6a74",
        "name": "Street Art",
        "symbol": "SET",
        "deployer": "0x7621407c82792a888d97c54d49e33195274160f2",
        "block": 125369540,
        "ts": "2026-11-28T23:42:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x02c0b72779234e7a8666190917d3327f1554ded6",
        "name": "Juice",
        "symbol": "JUICE",
        "deployer": "0x4cb75146e98562c9d79b31649c6c739e4dcb7cd5",
        "block": 125369528,
        "ts": "2026-11-28T23:42:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x377445738fc5d4b100cf946ffdb2f786e352384c",
        "name": "Fortnite 2",
        "symbol": "Fortnite2",
        "deployer": "0xfafb74e4aec629f6f680314aecbf0f14431db067",
        "block": 125369523,
        "ts": "2026-11-28T23:42:23.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xab1563be819c2f870bfffe4bcb9572f20fa98219",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x456c6f79b21dbe5d1df58ce60eb7b6ffe5ffc185",
        "block": 125369318,
        "ts": "2026-11-28T23:41:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbb50bc97f6faaa252456d6eba65c2ad83c0ce390",
        "name": "Merry Men",
        "symbol": "MERRY",
        "deployer": "0x957f0a2c634b686825c6163bdb6c0a56d657d8c0",
        "block": 125369146,
        "ts": "2026-11-28T23:41:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6875e8722415fa5d5761b0cf79e3c5fe010e1dc2",
        "name": "HookFi-local",
        "symbol": "HOOK",
        "deployer": "0x25af60902100a4ae879af692736da160ea352310",
        "block": 125368945,
        "ts": "2026-11-28T23:41:10.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x04dda6009722802c2052a926703de65329e3b93a",
        "name": "degenerates",
        "symbol": "DEGENERATES",
        "deployer": "0x136804b7b4af881a2be38d8a9a945616f9a47a07",
        "block": 125368599,
        "ts": "2026-11-28T23:40:27.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x0fc833cb32cfa20489a1b2cf2bde97e63f170087",
        "name": "The Nietzchean Ermine",
        "symbol": "ERMINE",
        "deployer": "0x975472687dafa559792952705f02e1d2e22756c2",
        "block": 125368502,
        "ts": "2026-11-28T23:40:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0838442404fa064c94d8b26f59cc78d31c47ffa7",
        "name": "sentinel",
        "symbol": "SENTIN",
        "deployer": "0xd99476cff829d13e8e07a92ba1906d394f1bfbfa",
        "block": 125368427,
        "ts": "2026-11-28T23:40:07.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
