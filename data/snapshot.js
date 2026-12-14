/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-14T06:42:53.000Z",
    "opened_at": "2026-12-14T05:42:53.000Z",
    "window_hours": 1,
    "head_block": 137656154,
    "start_block": 137624068,
    "blocks_scanned": 32086,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 256,
    "unnamed_contracts": 3,
    "via_factory": 229,
    "no_receipt": 0,
    "candidates": 259,
    "mint_events": 10002,
    "deployers": 168,
    "roots": 368,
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
        "launches": 26,
        "deployers": 22,
        "baseline_share": 0.0509,
        "multiple": 2,
        "state": "BELOW",
        "reason": "uniswap: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 24,
        "deployers": 20,
        "baseline_share": 0.0424,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "uni: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 10,
        "deployers": 9,
        "baseline_share": 0.0203,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "usdg: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0513,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "robinhood: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "borrowable",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0027,
        "multiple": 8.7,
        "state": "THIN",
        "reason": "borrowable: 2 deployers < 6 required"
      },
      {
        "root": "lend",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0027,
        "multiple": 8.7,
        "state": "THIN",
        "reason": "lend: 2 deployers < 6 required"
      },
      {
        "root": "flock",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0032,
        "multiple": 7.3,
        "state": "THIN",
        "reason": "flock: 2 deployers < 6 required"
      },
      {
        "root": "giga",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0041,
        "multiple": 5.7,
        "state": "BELOW",
        "reason": "giga: 5.7x over baseline < 6.0x required"
      },
      {
        "root": "ghood",
        "launches": 5,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 48.8,
        "state": "THIN",
        "reason": "ghood: 3 deployers < 6 required"
      },
      {
        "root": "cat",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.013,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "cat: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0167,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "positions: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 1,
        "state": "BELOW",
        "reason": "nft: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "brok",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 39.1,
        "state": "THIN",
        "reason": "brok: 4 launches < 5 required"
      },
      {
        "root": "eloncoin",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 39.1,
        "state": "THIN",
        "reason": "eloncoin: 4 launches < 5 required"
      },
      {
        "root": "twostrangers",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 39.1,
        "state": "THIN",
        "reason": "twostrangers: 4 launches < 5 required"
      },
      {
        "root": "two",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0006,
        "multiple": 26,
        "state": "THIN",
        "reason": "two: 4 launches < 5 required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 2.8,
        "state": "BELOW",
        "reason": "aero: 2.8x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0058,
        "multiple": 2.7,
        "state": "BELOW",
        "reason": "dog: 2.7x over baseline < 6.0x required"
      },
      {
        "root": "doge",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0012,
        "multiple": 9.8,
        "state": "THIN",
        "reason": "doge: 3 launches < 5 required"
      },
      {
        "root": "quantum",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0014,
        "multiple": 8.4,
        "state": "THIN",
        "reason": "quantum: 3 launches < 5 required"
      },
      {
        "root": "fund",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0029,
        "multiple": 4,
        "state": "BELOW",
        "reason": "fund: 4.0x over baseline < 6.0x required"
      },
      {
        "root": "amm",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0062,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "amm: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "elon",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0065,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "elon: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "agent",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0068,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "agent: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0069,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "staked: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "weth: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0083,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "volatile: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "avengers",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "avengers: 2 launches < 5 required"
      },
      {
        "root": "codes",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "codes: 2 launches < 5 required"
      },
      {
        "root": "dacitycoin",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "dacitycoin: 2 launches < 5 required"
      },
      {
        "root": "dcty",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "dcty: 2 launches < 5 required"
      },
      {
        "root": "donuts",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "donuts: 2 launches < 5 required"
      },
      {
        "root": "doomsday",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "doomsday: 2 launches < 5 required"
      },
      {
        "root": "egg",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "egg: 2 launches < 5 required"
      },
      {
        "root": "eggs",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "eggs: 2 launches < 5 required"
      },
      {
        "root": "engine",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "engine: 2 launches < 5 required"
      },
      {
        "root": "inscribe",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "inscribe: 2 launches < 5 required"
      },
      {
        "root": "lista",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "lista: 2 launches < 5 required"
      },
      {
        "root": "look",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "look: 2 launches < 5 required"
      },
      {
        "root": "qq",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "qq: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x4b4cd02fd6b19a343b3caa7235309e5de08ae3c4",
        "name": "qq3",
        "symbol": "qq3",
        "deployer": "0x547e76e171586265c1eacd99961d1aa94fb11d5d",
        "block": 137656019,
        "ts": "2026-12-14T06:42:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe39df96c19108ef19886e3312fad309fb3768d7e",
        "name": "gHOOD Short Engine",
        "symbol": "gsHOOD-E",
        "deployer": "0x8f48fff41a76c02210e3a695d31f2b1a9b8139a4",
        "block": 137655721,
        "ts": "2026-12-14T06:42:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8d90729082e2a7790f0c05fa64133cc9bda8c643",
        "name": "ՍᲽᎠ𖼊⠀",
        "symbol": "ՍᲽᎠ𖼊⠀",
        "deployer": "0x1916ebbb0b1df8e66d29ed94ef23a4ee2152b98c",
        "block": 137655562,
        "ts": "2026-12-14T06:41:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x497eafeba8915662e46be53a5921e1b312c6a1ca",
        "name": "Giga Dex",
        "symbol": "GIGDEX",
        "deployer": "0x1406ba48a61f8b5784b33f63ffaa7f615434b877",
        "block": 137655532,
        "ts": "2026-12-14T06:41:44.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x5cdefb8e47250da33a4d3b23b758a40d490daee0",
        "name": "Jingi Trade",
        "symbol": "JINGI",
        "deployer": "0x7851b45bcdab91d34bcc55ea14026d038230b39a",
        "block": 137655349,
        "ts": "2026-12-14T06:41:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1cf720cbb88e8e7f5f84ea7a4c1d2ee68123e808",
        "name": "nooo",
        "symbol": "nooo",
        "deployer": "0x547e76e171586265c1eacd99961d1aa94fb11d5d",
        "block": 137655263,
        "ts": "2026-12-14T06:41:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4f0b9233a707cf3c479f0c72eccf639734d05340",
        "name": "Giga Swap",
        "symbol": "GIGSWAP",
        "deployer": "0x7789adde8ad6bbb7f99bfadd8a86128a76f77cc1",
        "block": 137655142,
        "ts": "2026-12-14T06:41:03.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x3661e821d68eb4ee72b188959176c6c7a73110ac",
        "name": "qq",
        "symbol": "qq",
        "deployer": "0x547e76e171586265c1eacd99961d1aa94fb11d5d",
        "block": 137655007,
        "ts": "2026-12-14T06:40:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd1beee2d3a4f3c8a93f1af885b4f364f336b84b3",
        "name": "22",
        "symbol": "22",
        "deployer": "0x547e76e171586265c1eacd99961d1aa94fb11d5d",
        "block": 137654536,
        "ts": "2026-12-14T06:39:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4dc8f07734d7aac3510c3bd51686b29cd7171562",
        "name": "Darius",
        "symbol": "DARIUS",
        "deployer": "0x74fbd62749c2fd75b5faa9833e762a3a9678f6f1",
        "block": 137654426,
        "ts": "2026-12-14T06:39:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3227bcb6dcaff1ff1d1cc5920ee356552d420087",
        "name": "TikTok | Official Team",
        "symbol": "TikTok US",
        "deployer": "0x3819f4757d8293e08bcc8d9cf2bf8320758c85d8",
        "block": 137654073,
        "ts": "2026-12-14T06:39:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xac1d4ebaaf060d1309b74d6bef58aff07ad4a376",
        "name": "corp",
        "symbol": "437",
        "deployer": "0x7bac56c7a43ab0a0db172598ad16b2614f9f5dbc",
        "block": 137654002,
        "ts": "2026-12-14T06:38:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5a47b38f4b56c6a511548414bd441068100199c7",
        "name": "Tokyo Futuro Companions",
        "symbol": "TFGIRL",
        "deployer": "0xf3d470f31e46d8e27d44680b8ddfec3ac49aa81b",
        "block": 137653971,
        "ts": "2026-12-14T06:38:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x22d2306f0cff507c7642aeb5c5f6d7db2982415e",
        "name": "Sats303",
        "symbol": "SATS",
        "deployer": "0x678647a8e88a8be9a363cf93a63048e687339707",
        "block": 137653901,
        "ts": "2026-12-14T06:38:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf32e9a193493fc36b6f831858d1344375146a0f1",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x4a87ac2978755c553ae7fe60f246ce3bb2baea48",
        "block": 137653825,
        "ts": "2026-12-14T06:38:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe9f9d5b984007f0cd7b100bb76edaa30ad2af693",
        "name": "Giga Cash",
        "symbol": "GIGCASH",
        "deployer": "0xa943e578bb6ddd58895b862c99258289a1874172",
        "block": 137653765,
        "ts": "2026-12-14T06:38:29.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xb01501cd8dc51e76251a7b4dce49545ee3585acf",
        "name": "Life Insurance Agent",
        "symbol": "AGENT",
        "deployer": "0x0f2927f3717741ee738cb8106b5ea8cee1e0d3d1",
        "block": 137653654,
        "ts": "2026-12-14T06:38:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x002e713b58bcc71c198b50189df080a33b5039dd",
        "name": "AgenC",
        "symbol": "AgenC",
        "deployer": "0x4a87ac2978755c553ae7fe60f246ce3bb2baea48",
        "block": 137653644,
        "ts": "2026-12-14T06:38:15.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x9207ece62e91a1fd6c3466c4107d1531170d8e1f",
        "name": "Giga Club",
        "symbol": "GIGCLUB",
        "deployer": "0x8db1453e29708790ebe4c4db095efdd1f7fd157e",
        "block": 137653383,
        "ts": "2026-12-14T06:37:46.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xef64eecc97f646d2906bde61abb0d9c36ee9b40f",
        "name": "twerking gon",
        "symbol": "GON",
        "deployer": "0x1ceaac2a50fdb08f98544613bb3025e36b33f8f2",
        "block": 137653299,
        "ts": "2026-12-14T06:37:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6097c97446606f4d916286f73d381d032cde7757",
        "name": "gHOOD Short",
        "symbol": "gsHOOD",
        "deployer": "0x4f5afc62098c36e6d8d018f26f8f6785bba4dbd3",
        "block": 137652952,
        "ts": "2026-12-14T06:36:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb03518022f7845e901f35ea39c64b0904cd36da8",
        "name": "Lista USDG Vault",
        "symbol": "ListaUSDG",
        "deployer": "0x2272b78fa08b0cc3c8731ff6c095d9e4deb3ce78",
        "block": 137652593,
        "ts": "2026-12-14T06:36:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5bf5c3b5f5c29dbc647d2557cc22b00ed29f301c",
        "name": "Lista USDG Stocks Vault",
        "symbol": "ListaUSDGStocks",
        "deployer": "0x2272b78fa08b0cc3c8731ff6c095d9e4deb3ce78",
        "block": 137651720,
        "ts": "2026-12-14T06:34:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xacfcc40b0a197d853d4795501d03a9563f261e18",
        "name": "BIG RIP",
        "symbol": "RIP",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 137651717,
        "ts": "2026-12-14T06:34:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfd0b5454cb30d948df5f62464de0f73c9a8bdb41",
        "name": "Doge Moon",
        "symbol": "DOGMOON",
        "deployer": "0xf3c0ac1b1b751a97de38d4e91e81db8ef8ad765d",
        "block": 137651639,
        "ts": "2026-12-14T06:34:29.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc3da8b464902e67549971e1616695deb9e861e18",
        "name": "Exponential Inu",
        "symbol": "EI",
        "deployer": "0xcae860b8724e0693123a2156ee8ef4f98859c402",
        "block": 137651484,
        "ts": "2026-12-14T06:34:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb8b7692978d777570145672b4fb54df869a21e18",
        "name": "ONLY UP",
        "symbol": "UP",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 137651123,
        "ts": "2026-12-14T06:33:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9850938d114c3703341cee4e53ce8dc07280c6d8",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x11c40f9555e7fc3c17b2182e4e2c1cd6102746b1",
        "block": 137651038,
        "ts": "2026-12-14T06:33:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x329446078762ad4481afb6dc6ed8517d1eb382c0",
        "name": "buy etchy coins on robinhood, 10x ceilings",
        "symbol": "trust",
        "deployer": "0x1ceaac2a50fdb08f98544613bb3025e36b33f8f2",
        "block": 137650813,
        "ts": "2026-12-14T06:32:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc195dd5e5583647fbfd196940f01d06a8a2e7c27",
        "name": "BitZuki",
        "symbol": "bb",
        "deployer": "0x3de785116aa11b362ac146626ab9ffbc6ab5e0a0",
        "block": 137649971,
        "ts": "2026-12-14T06:31:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb18925b25d8dac34338bdb0b61319636c77ec4a8",
        "name": "Brok",
        "symbol": "BROK",
        "deployer": "0x5e024e690341eb421c208d1b9d52f275bf7089ff",
        "block": 137649961,
        "ts": "2026-12-14T06:31:15.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x5be6c0779f5ae94cd4ad2a6626c0927d237424be",
        "name": "UseResono",
        "symbol": "RESONO",
        "deployer": "0x380ecf8d81fd762d24e3b37a45a8afea90138be3",
        "block": 137649900,
        "ts": "2026-12-14T06:31:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8cd7bff93519743dcd0735f0700f7fa75aeb4dd7",
        "name": "Magic Tesla Cat",
        "symbol": "MTC",
        "deployer": "0x11c40f9555e7fc3c17b2182e4e2c1cd6102746b1",
        "block": 137649799,
        "ts": "2026-12-14T06:30:57.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xe3942b312bf1b563e0850b2ef0392988e4430087",
        "name": "zucchini",
        "symbol": "zucchini",
        "deployer": "0x378447d1bc980ff876557e4debebc99a050b73d9",
        "block": 137649631,
        "ts": "2026-12-14T06:30:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3f637198b3219ed42d0c0ff4273d2fc1d58a314c",
        "name": "Reind33r",
        "symbol": "Rh",
        "deployer": "0x51ec7e0a0ca3a3eaeb787521c7dba2a95d050ac2",
        "block": 137649394,
        "ts": "2026-12-14T06:30:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x061ee80b757235729cb1d21bd19cc82db027dc89",
        "name": "Bad Guy",
        "symbol": "GUY",
        "deployer": "0x698dd6c03b50c3d4af12932a0388338bcdd3aaed",
        "block": 137649335,
        "ts": "2026-12-14T06:30:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7beaba2f4e0c6e2e44967c8688ef128060e8c963",
        "name": "Gavin Coin",
        "symbol": "GCOIN",
        "deployer": "0x30568eb67eca9add6dead5951f87f1aaacd52f49",
        "block": 137649125,
        "ts": "2026-12-14T06:29:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6b5b9ff932f9b5eb19e8deefd632d1d222707750",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xb7a23cd88a1b1cb09940679dd8087017624b5c84",
        "block": 137649082,
        "ts": "2026-12-14T06:29:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x97a2129c54348932c3fea62665629acedae4da88",
        "name": "Avengers Doomsday",
        "symbol": "DOOMSDAY",
        "deployer": "0xb7a23cd88a1b1cb09940679dd8087017624b5c84",
        "block": 137648918,
        "ts": "2026-12-14T06:29:18.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xd23ba3327b8336b91a0a0bd98fa3e0c1726df8a9",
        "name": "Brok",
        "symbol": "BROK",
        "deployer": "0x7348ad234a6fa3cb8decb8807be7564cb76ab81c",
        "block": 137648892,
        "ts": "2026-12-14T06:29:15.000Z",
        "ts_exact": true,
        "direct": true
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
