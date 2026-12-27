/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-27T02:52:41.000Z",
    "opened_at": "2026-12-27T01:52:41.000Z",
    "window_hours": 1,
    "head_block": 147428991,
    "start_block": 147403551,
    "blocks_scanned": 25440,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 205,
    "unnamed_contracts": 0,
    "via_factory": 194,
    "no_receipt": 0,
    "candidates": 205,
    "mint_events": 5402,
    "deployers": 133,
    "roots": 318,
    "cleared_multiple": 242,
    "failed_gates": 240,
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
      "qpump",
      "quantum"
    ],
    "top": {
      "root": "qpump",
      "launches": 8,
      "deployers": 8,
      "baseline_share": 0.0004,
      "multiple": 97.6,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "qpump",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 97.6,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "quantum",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0014,
        "multiple": 20.9,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "uniswap",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0509,
        "multiple": 1,
        "state": "BELOW",
        "reason": "uniswap: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0424,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "uni: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0203,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "usdg: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "qrt",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 48.8,
        "state": "THIN",
        "reason": "qrt: 4 launches < 5 required"
      },
      {
        "root": "resistant",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 48.8,
        "state": "THIN",
        "reason": "resistant: 4 launches < 5 required"
      },
      {
        "root": "rh",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0036,
        "multiple": 5.4,
        "state": "BELOW",
        "reason": "rh: 5.4x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0083,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "volatile: 2.4x over baseline < 6.0x required"
      },
      {
        "root": "doorman",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 36.6,
        "state": "THIN",
        "reason": "doorman: 3 launches < 5 required"
      },
      {
        "root": "smoke",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 36.6,
        "state": "THIN",
        "reason": "smoke: 3 launches < 5 required"
      },
      {
        "root": "shares",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0014,
        "multiple": 10.5,
        "state": "THIN",
        "reason": "shares: 3 launches < 5 required"
      },
      {
        "root": "vault",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0024,
        "multiple": 6.1,
        "state": "THIN",
        "reason": "vault: 3 launches < 5 required"
      },
      {
        "root": "dog",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0058,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "dog: 2.5x over baseline < 6.0x required"
      },
      {
        "root": "ramses",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0068,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "ramses: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0069,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "staked: 2.1x over baseline < 6.0x required"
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
        "root": "positions",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0167,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "positions: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0201,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "nft: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0513,
        "multiple": 0.3,
        "state": "BELOW",
        "reason": "robinhood: 0.3x over baseline < 6.0x required"
      },
      {
        "root": "dexed",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24.4,
        "state": "THIN",
        "reason": "dexed: 2 launches < 5 required"
      },
      {
        "root": "egg",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24.4,
        "state": "THIN",
        "reason": "egg: 2 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 24.4,
        "state": "THIN",
        "reason": "ghood: 2 launches < 5 required"
      },
      {
        "root": "gls",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 24.4,
        "state": "THIN",
        "reason": "gls: 2 launches < 5 required"
      },
      {
        "root": "golive",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 24.4,
        "state": "THIN",
        "reason": "golive: 2 launches < 5 required"
      },
      {
        "root": "grub",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24.4,
        "state": "THIN",
        "reason": "grub: 2 launches < 5 required"
      },
      {
        "root": "ponsi",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24.4,
        "state": "THIN",
        "reason": "ponsi: 2 launches < 5 required"
      },
      {
        "root": "push",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24.4,
        "state": "THIN",
        "reason": "push: 2 launches < 5 required"
      },
      {
        "root": "rugnarok",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 24.4,
        "state": "THIN",
        "reason": "rugnarok: 2 launches < 5 required"
      },
      {
        "root": "sodead",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24.4,
        "state": "THIN",
        "reason": "sodead: 2 launches < 5 required"
      },
      {
        "root": "squirrel",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24.4,
        "state": "THIN",
        "reason": "squirrel: 2 launches < 5 required"
      },
      {
        "root": "stockmon",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24.4,
        "state": "THIN",
        "reason": "stockmon: 2 launches < 5 required"
      },
      {
        "root": "year",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24.4,
        "state": "THIN",
        "reason": "year: 2 launches < 5 required"
      },
      {
        "root": "frontier",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0006,
        "multiple": 16.3,
        "state": "THIN",
        "reason": "frontier: 2 launches < 5 required"
      },
      {
        "root": "onchain",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 12.2,
        "state": "THIN",
        "reason": "onchain: 2 launches < 5 required"
      },
      {
        "root": "street",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0009,
        "multiple": 10.8,
        "state": "THIN",
        "reason": "street: 2 launches < 5 required"
      },
      {
        "root": "pepe",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0021,
        "multiple": 4.6,
        "state": "BELOW",
        "reason": "pepe: 4.6x over baseline < 6.0x required"
      },
      {
        "root": "bot",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0025,
        "multiple": 3.9,
        "state": "BELOW",
        "reason": "bot: 3.9x over baseline < 6.0x required"
      },
      {
        "root": "index",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0026,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "index: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "slvr",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0041,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "slvr: 2.4x over baseline < 6.0x required"
      }
    ],
    "recent": [
      {
        "address": "0x5a1304a34ba2e0885529cc31766bcf35fa0d7777",
        "name": "Sensei Cedgle Ogre",
        "symbol": "SNSCDGLG",
        "deployer": "0xb2aad75e999cc156b417d6370db2a72cf377af6c",
        "block": 147428890,
        "ts": "2026-12-27T02:52:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xedb7f238beb8c37ec6a636b9810df3055748bba3",
        "name": "CRYPTOMOTORS",
        "symbol": "CM",
        "deployer": "0xb4543c7a4ce156af9db1e88b584f47d6397b7d0f",
        "block": 147428830,
        "ts": "2026-12-27T02:52:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9b96d19d519694a991b9ffb34e5a200bd8fb8fbb",
        "name": "WSM",
        "symbol": "WSM",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 147428604,
        "ts": "2026-12-27T02:51:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5598d624fadda0a0fb2cace9aea7212cc5a71e18",
        "name": "Phytolepis",
        "symbol": "PHYTOLEPIS",
        "deployer": "0xe1e4c524dafeb5d5f4a7ca6746f261d8687bcc7e",
        "block": 147428426,
        "ts": "2026-12-27T02:51:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xae5f5aed6a8e5f14557dbeff5548c67b42407777",
        "name": "USEF",
        "symbol": "USEF",
        "deployer": "0x08cdbdf213de0383bd9a4b06389b7d56610a78de",
        "block": 147427999,
        "ts": "2026-12-27T02:50:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x48bf967f47acec2f6c1fecff6b42834510b140b9",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xf624663ba606b6e25917cd92865071d03a843f30",
        "block": 147427975,
        "ts": "2026-12-27T02:50:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0ad28322be715c7a0e8c6d9c2fe67c047abc2663",
        "name": "Project Mandy",
        "symbol": "MANDY",
        "deployer": "0xf624663ba606b6e25917cd92865071d03a843f30",
        "block": 147427695,
        "ts": "2026-12-27T02:49:29.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x04ea0bfba7831d2000cc9e59a2ddb97a5dbf8738",
        "name": "不丹国家的吉祥物",
        "symbol": "Takin",
        "deployer": "0x0ebc9f064c1a266aef29205e3a3101b02f55bd72",
        "block": 147427245,
        "ts": "2026-12-27T02:48:23.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x9a74fff326e7e829f4869a6549862fc475125a81",
        "name": "QPump",
        "symbol": "QPUMP",
        "deployer": "0x95b692898244796592ebe86c38d7893d3a9660e7",
        "block": 147427160,
        "ts": "2026-12-27T02:48:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x24fc2518e8599cdeec1f04770b5ec4b475fbfcc9",
        "name": "PredictX Fork 07",
        "symbol": "PX",
        "deployer": "0x4e545b795fa21f9f2a97bcedca24e3222067b99b",
        "block": 147426925,
        "ts": "2026-12-27T02:47:33.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xba913d361c7a9276244f9809272d26f0565e7777",
        "name": "BlackDesk",
        "symbol": "BLACKDESK",
        "deployer": "0xad88592f89673c3c4a60bf07bd612c9da57b7eaf",
        "block": 147426875,
        "ts": "2026-12-27T02:47:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2c50221c85a98b1136be9246a9afbf9bc725063e",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x5d3df4a53f217e4df5dc4efbb88e3d1d5cc17cb5",
        "block": 147426583,
        "ts": "2026-12-27T02:46:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd0a119feedc6fbd4c8a73fa05cc9ee7fe96b40a1",
        "name": "Pepe++",
        "symbol": "PEPE",
        "deployer": "0x5d3df4a53f217e4df5dc4efbb88e3d1d5cc17cb5",
        "block": 147426487,
        "ts": "2026-12-27T02:46:24.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x5eab5dc040ed5752fa34b8e405311c681a0c7777",
        "name": "Pumpfun Exploit",
        "symbol": "EXPLOIT",
        "deployer": "0xa8315de60b9b42c00abe95041e8534e36d79eac4",
        "block": 147426433,
        "ts": "2026-12-27T02:46:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc8e3cf2d53a42c2a2acffa627e44b82cb8c0e7e8",
        "name": "Thragg The Quarterback",
        "symbol": "THRAGGQB",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 147426374,
        "ts": "2026-12-27T02:46:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x94f6135aa08772c63822e638dfec4b7c13f9443e",
        "name": "Aetheryn Egg V3",
        "symbol": "AEGG3",
        "deployer": "0x0fb86b24fadc4f08e2ee4ffa5af5aa5190e35e5e",
        "block": 147426356,
        "ts": "2026-12-27T02:46:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe792555c82f3992d33311c6f81ac27d6f0b44384",
        "name": "KALOS",
        "symbol": "KALOS",
        "deployer": "0xbe289df3f4e414de86a248d06e7a4bab26b20e46",
        "block": 147425960,
        "ts": "2026-12-27T02:45:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x88ad8ddf1e3898412146a534538d418c6f8a9062",
        "name": "STANDARD",
        "symbol": "STANDARD",
        "deployer": "0xa50f486e7fabfc3d95b1b2fca264f6d08e3c7754",
        "block": 147425685,
        "ts": "2026-12-27T02:44:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf8ddf59090cd2780ed70ff97fe911c70276d4a44",
        "name": "Frontier Outlaws",
        "symbol": "OUTLAW",
        "deployer": "0xda4f44f69a42eca5839903bd3fa6faa15ff1e026",
        "block": 147425636,
        "ts": "2026-12-27T02:44:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x391d98fa262a27ebe99979f3801ae812cd841e18",
        "name": "ZNVDA",
        "symbol": "ZNVDA",
        "deployer": "0xf99061423e79e918285450f108b4225349f164a2",
        "block": 147425576,
        "ts": "2026-12-27T02:44:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8adb3c1ba515cd8609e049d4bd63b0cc2a655a53",
        "name": "2Shares",
        "symbol": "2SHARES",
        "deployer": "0xded031c64ca460fe357ef54a32e20ff763891142",
        "block": 147424724,
        "ts": "2026-12-27T02:42:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xca5f19d217018165f6b9efe7181f14aa47de7777",
        "name": "New Year S",
        "symbol": "New Year",
        "deployer": "0x0467cca19bfa7950bd55d3fb8897f7bfaf8f70ec",
        "block": 147424415,
        "ts": "2026-12-27T02:41:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc8da473ac83ed71d1715264976c3ef422b73ed1d",
        "name": "Ramses Volatile - r33/fBOMB on Robinhood💥",
        "symbol": "Volatile - r33/fBOMB on Robinhood💥",
        "deployer": "0x84d0f74d21a89f86b67e9a38d8559d0b4e10f12d",
        "block": 147424123,
        "ts": "2026-12-27T02:40:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbc2f6fed647e917fd60c8990f2c6b91f0c426f12",
        "name": "Ramses Volatile - CASHCAT/USDG",
        "symbol": "Volatile - CASHCAT/USDG",
        "deployer": "0x84d0f74d21a89f86b67e9a38d8559d0b4e10f12d",
        "block": 147424123,
        "ts": "2026-12-27T02:40:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x26ac4c71fbe7b2531bf3a390753b0f60d04d7777",
        "name": "Rogalik The Seal",
        "symbol": "ROGALIK",
        "deployer": "0x6bdc2c784bdb8ae63851d00b6a03febadb5c778b",
        "block": 147423790,
        "ts": "2026-12-27T02:40:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6a0ce69c455a4c7d76db3c2eb7da808ab22b1e18",
        "name": "Codecoin",
        "symbol": "CODECOIN",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 147423581,
        "ts": "2026-12-27T02:39:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x37088c788c4592b416aca3aab8bfead0218d7777",
        "name": "NODF🔥",
        "symbol": "NODF",
        "deployer": "0xb2aad75e999cc156b417d6370db2a72cf377af6c",
        "block": 147423356,
        "ts": "2026-12-27T02:39:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x673ae3b91cce85ebbf99c48cccf1a06e500cd831",
        "name": "SOLX LAUNCHER",
        "symbol": "SOLX",
        "deployer": "0xa1fbef1c192a96d0bba99c19fc9532fa9a7a90eb",
        "block": 147423320,
        "ts": "2026-12-27T02:38:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4ebc1be93c27d3072351ee8c99c9028a573c1e18",
        "name": "Nemotron",
        "symbol": "TRON",
        "deployer": "0x93badfcd41c1238be7be0f189ec2fe0f85043997",
        "block": 147423112,
        "ts": "2026-12-27T02:38:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcec185eb182c47d1ba1efc84e6959e18cd620be4",
        "name": "Coinbase Wrapped BTC",
        "symbol": "cbBTC",
        "deployer": "0x2088ebe245942860ab5ab895c9613a9c1dcdbd3e",
        "block": 147423103,
        "ts": "2026-12-27T02:38:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x242e77e33d651ffc9ca923f573e837cbc95d2ee4",
        "name": "QPump",
        "symbol": "QPUMP",
        "deployer": "0xfdc6e3216cc1bef64ddcd81a199f81addfc7cf63",
        "block": 147423084,
        "ts": "2026-12-27T02:38:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x65dc90cd3a0bcde967c8ae6019d6790b616e78f7",
        "name": "Longbow Frontier USDG",
        "symbol": "lbfrontUSDG",
        "deployer": "0x015c409c7aafbc07bedfec29444dc0f2889b3ff7",
        "block": 147422922,
        "ts": "2026-12-27T02:37:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd73d57f7fea7b4db9423bc0d86b6a37d87b86b4c",
        "name": "Rugnarok Onchain - Limited Edition Gifts",
        "symbol": "RLG",
        "deployer": "0x8348142049d036042056854db492dc20d3cf6583",
        "block": 147422447,
        "ts": "2026-12-27T02:36:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xba15ceb4359c7b324f9b4a3c47fd90317777efb4",
        "name": "MAG-7",
        "symbol": "MAG7",
        "deployer": "0x37d214e2958b9ed16a54c44a28c950173acaeaf7",
        "block": 147422320,
        "ts": "2026-12-27T02:36:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x99a92f44c8c502fe804e9c3be752b89678691e18",
        "name": "2 shares and a dream",
        "symbol": "SPCX",
        "deployer": "0xf7093908040391c187f7644c4e42f7fe6f76cc88",
        "block": 147422218,
        "ts": "2026-12-27T02:36:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc0b91c28da88a3a2da091111d251e4fc712b8a75",
        "name": "Naughty Kids",
        "symbol": "NaughtyKids",
        "deployer": "0xcf523864704a502d36e8e24cd73a2aee6cda00e1",
        "block": 147422190,
        "ts": "2026-12-27T02:36:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa0ae2a482b828332b7cf095e77272cc669a44ac0",
        "name": "ankou",
        "symbol": "2",
        "deployer": "0x4052657c83bc26981f17767fe0aa3ccb4819cd9d",
        "block": 147422079,
        "ts": "2026-12-27T02:35:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb59cf37c32244a9d0ddb83e5ed23d14d49395013",
        "name": "Dust Bunnies",
        "symbol": "DUST",
        "deployer": "0x1cd9d560440aab96f7b0a007ced7c2191cac5baf",
        "block": 147421816,
        "ts": "2026-12-27T02:35:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x646575e39fe21506a586f564f7d158bef137ed62",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xddcb65871de93ffb42ebacd6f738340776ca5c31",
        "block": 147421641,
        "ts": "2026-12-27T02:34:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x66720be3218032519be507b81aa7643472a876b4",
        "name": "MALL      STREET",
        "symbol": "MALL",
        "deployer": "0x763ff0127888c0e41aa2bca77e3f538e981fc153",
        "block": 147421478,
        "ts": "2026-12-27T02:34:27.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
