/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-25T14:07:18.000Z",
    "opened_at": "2026-12-25T13:07:18.000Z",
    "window_hours": 1,
    "head_block": 146420005,
    "start_block": 146390044,
    "blocks_scanned": 29961,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 271,
    "unnamed_contracts": 0,
    "via_factory": 251,
    "no_receipt": 0,
    "candidates": 271,
    "mint_events": 7395,
    "deployers": 164,
    "roots": 406,
    "cleared_multiple": 307,
    "failed_gates": 305,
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
      "help-somebody"
    ],
    "top": null,
    "rows": [
      {
        "root": "help",
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0004,
        "multiple": 83,
        "state": "MERGED",
        "reason": "help + somebody co-occur 78%, merged to help-somebody"
      },
      {
        "root": "somebody",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 64.6,
        "state": "MERGED",
        "reason": "help + somebody co-occur 78%, merged to help-somebody"
      },
      {
        "root": "uniswap",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0509,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "uniswap: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "rh",
        "launches": 8,
        "deployers": 5,
        "baseline_share": 0.0036,
        "multiple": 8.2,
        "state": "THIN",
        "reason": "rh: 5 deployers < 6 required"
      },
      {
        "root": "usdg",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0203,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "usdg: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0424,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "uni: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 6,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 4,
        "state": "BELOW",
        "reason": "aero: 4.0x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 6,
        "deployers": 4,
        "baseline_share": 0.0513,
        "multiple": 0.4,
        "state": "BELOW",
        "reason": "robinhood: 0.4x over baseline < 6.0x required"
      },
      {
        "root": "jellyt",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 46.1,
        "state": "THIN",
        "reason": "jellyt: 5 deployers < 6 required"
      },
      {
        "root": "jellyterminal",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 46.1,
        "state": "THIN",
        "reason": "jellyterminal: 5 deployers < 6 required"
      },
      {
        "root": "credit",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0046,
        "multiple": 4,
        "state": "BELOW",
        "reason": "credit: 4.0x over baseline < 6.0x required"
      },
      {
        "root": "hive",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 36.9,
        "state": "THIN",
        "reason": "hive: 4 launches < 5 required"
      },
      {
        "root": "santa",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 36.9,
        "state": "THIN",
        "reason": "santa: 4 launches < 5 required"
      },
      {
        "root": "compute",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0023,
        "multiple": 6.4,
        "state": "THIN",
        "reason": "compute: 4 launches < 5 required"
      },
      {
        "root": "cow",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0072,
        "multiple": 2.1,
        "state": "BELOW",
        "reason": "cow: 2.1x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0083,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "volatile: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "banana",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "banana: 3 launches < 5 required"
      },
      {
        "root": "ghood",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "ghood: 3 launches < 5 required"
      },
      {
        "root": "hivemind",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "hivemind: 3 launches < 5 required"
      },
      {
        "root": "zmine",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27.7,
        "state": "THIN",
        "reason": "zmine: 3 launches < 5 required"
      },
      {
        "root": "coinbase",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0009,
        "multiple": 12.3,
        "state": "THIN",
        "reason": "coinbase: 3 launches < 5 required"
      },
      {
        "root": "vault",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0024,
        "multiple": 4.6,
        "state": "BELOW",
        "reason": "vault: 4.6x over baseline < 6.0x required"
      },
      {
        "root": "brownfi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0025,
        "multiple": 4.4,
        "state": "BELOW",
        "reason": "brownfi: 4.4x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0027,
        "multiple": 4.1,
        "state": "BELOW",
        "reason": "bf: 4.1x over baseline < 6.0x required"
      },
      {
        "root": "fund",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0029,
        "multiple": 3.8,
        "state": "BELOW",
        "reason": "fund: 3.8x over baseline < 6.0x required"
      },
      {
        "root": "bitcoin",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.003,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "bitcoin: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "amm",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0062,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "amm: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.013,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "cat: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0167,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "positions: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0201,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "nft: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "ca",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 18.5,
        "state": "THIN",
        "reason": "ca: 2 launches < 5 required"
      },
      {
        "root": "colony",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.5,
        "state": "THIN",
        "reason": "colony: 2 launches < 5 required"
      },
      {
        "root": "dcty",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.5,
        "state": "THIN",
        "reason": "dcty: 2 launches < 5 required"
      },
      {
        "root": "dogemas",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.5,
        "state": "THIN",
        "reason": "dogemas: 2 launches < 5 required"
      },
      {
        "root": "donuts",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 18.5,
        "state": "THIN",
        "reason": "donuts: 2 launches < 5 required"
      },
      {
        "root": "eggs",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.5,
        "state": "THIN",
        "reason": "eggs: 2 launches < 5 required"
      },
      {
        "root": "eimpad",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.5,
        "state": "THIN",
        "reason": "eimpad: 2 launches < 5 required"
      },
      {
        "root": "eva",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.5,
        "state": "THIN",
        "reason": "eva: 2 launches < 5 required"
      },
      {
        "root": "fbfa",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 18.5,
        "state": "THIN",
        "reason": "fbfa: 2 launches < 5 required"
      },
      {
        "root": "fluffybuds",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.5,
        "state": "THIN",
        "reason": "fluffybuds: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x87086329b677c94df4da5dfe9a8da90c73c535bf",
        "name": "Volatile AMM - UP/USDG",
        "symbol": "vAMM-UP/USDG",
        "deployer": "0x3a03f93f585303ea44c0ffea9dcc3423e2304b30",
        "block": 146419927,
        "ts": "2026-12-25T14:07:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x25f9d3ee10a1e044b1aefb48c47d1544386ca114",
        "name": "FluffyBuds",
        "symbol": "FLUFFY",
        "deployer": "0xc6d79f6cbb201c0475046701e9f915a9a280557f",
        "block": 146419428,
        "ts": "2026-12-25T14:06:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x83e2902f2c121871a455d05ecdcc76a2cb505df1",
        "name": "RobinHood",
        "symbol": "RBH",
        "deployer": "0x2bb149ae088879e70aee33e665af6a5e818a0016",
        "block": 146419312,
        "ts": "2026-12-25T14:05:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9cc0bc85e540332fd7f6363c6cd338000cb07777",
        "name": "Kamino KAMINO",
        "symbol": "KAMINO",
        "deployer": "0xf23c3a3d96d504c4c889ce37bd2b0e35edd38c52",
        "block": 146418965,
        "ts": "2026-12-25T14:05:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6e07aa848821caf40fc22cbd065ed0e22a87ff30",
        "name": "HoodVerse",
        "symbol": "HVER",
        "deployer": "0xd44f23de18f62a32e56743778d48d69bbae7ae98",
        "block": 146418671,
        "ts": "2026-12-25T14:04:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xee68307b29912844cf52e3e6b00a8ed0debfb00f",
        "name": "zmine",
        "symbol": "ZMINE",
        "deployer": "0x51981fd01e5cf269879dce8069d533670aa78e9f",
        "block": 146418423,
        "ts": "2026-12-25T14:03:50.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x2b257c279eb3e1706916be824e4dd81ded307777",
        "name": "JellyPay",
        "symbol": "JELLYPAY",
        "deployer": "0x5be0d1cb177400455c766055cc634261d5e109df",
        "block": 146418350,
        "ts": "2026-12-25T14:03:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9697fb8646549c603e4368ec6eeb2b427a83e457",
        "name": "Grimveil RH",
        "symbol": ".",
        "deployer": "0x18f990f78e364399c4e43d8f32254c43b21b8dd0",
        "block": 146418330,
        "ts": "2026-12-25T14:03:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6f9fcb798bf8c21b0b092b3792dd49ffe3fc3054",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x739f285dd110b84834f4182be75a20b73bd44875",
        "block": 146418256,
        "ts": "2026-12-25T14:03:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x51bfca84b72af5ddad810fcc8edf7359976ce8ff",
        "name": "Ponstra",
        "symbol": "PONSTRA",
        "deployer": "0x2fbb103894aef39bb446af90d98391739d1507cd",
        "block": 146418247,
        "ts": "2026-12-25T14:03:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8f6c5a0f2a2ad7ddb5e6b514da8df6c164062e6c",
        "name": "FluffyBuds Sprout",
        "symbol": "SPROUT",
        "deployer": "0xd913803c362fc61152f94ca4fc60d30c281a6827",
        "block": 146418211,
        "ts": "2026-12-25T14:03:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdf2e1e55b49863ba98c193a90bb11c6abad81e18",
        "name": "slop coin",
        "symbol": "SLOP",
        "deployer": "0xe1e4c524dafeb5d5f4a7ca6746f261d8687bcc7e",
        "block": 146418119,
        "ts": "2026-12-25T14:03:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1083e646fc9965fc478513b96616847a271305da",
        "name": "Initia",
        "symbol": "INIT",
        "deployer": "0x739f285dd110b84834f4182be75a20b73bd44875",
        "block": 146418096,
        "ts": "2026-12-25T14:03:09.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x2828843c642d5d280427d0e951b34797f3207777",
        "name": "Zmine",
        "symbol": "ZMINE",
        "deployer": "0xa2cff289bf88fc2e4e0af0a9e95c4460876dae0e",
        "block": 146417968,
        "ts": "2026-12-25T14:02:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1d6fd1328f8f50271d8c6698e9817bcb978639b4",
        "name": "Pitbull AI",
        "symbol": "PAI",
        "deployer": "0xd5bdd009253a9263e6608a26909efba84fd2644c",
        "block": 146417453,
        "ts": "2026-12-25T14:01:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x532f5b38751534125f0cbb10237bd1aa2bc91e18",
        "name": "Manyucoin",
        "symbol": "MANYU",
        "deployer": "0xcae860b8724e0693123a2156ee8ef4f98859c402",
        "block": 146417224,
        "ts": "2026-12-25T14:01:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9f259c294ca75184753f2bae33d5be26eb6e40c3",
        "name": "Shift Arcus Vault",
        "symbol": "arcusUSD",
        "deployer": "0x2f27b874a61e9d1b6df15c6b6d66aab0101c863f",
        "block": 146417194,
        "ts": "2026-12-25T14:01:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x57c05e2cedfbd5ec29a5633838847f080a62cac7",
        "name": "Sworn",
        "symbol": "SWORN",
        "deployer": "0xc2616309cfa09281b5b7dd44e440690a6c18aa50",
        "block": 146417122,
        "ts": "2026-12-25T14:01:05.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x81ade0d01680d879e93e833879c9ada8603f4f99",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x32eb4201e354523df8b359a08caac4535b167c97",
        "block": 146417117,
        "ts": "2026-12-25T14:01:04.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x74ea0a8d3de28dfbb4744a2b023c096ba532a514",
        "name": "OURO Vault",
        "symbol": "vOURO",
        "deployer": "0x4d6971ae5f8cb82943b2bd016d5a1ce005eeab83",
        "block": 146416960,
        "ts": "2026-12-25T14:00:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x02bec3ebb93ed971309f3382079840191f68743a",
        "name": "Quantum",
        "symbol": "QUANTUM",
        "deployer": "0x00b66f82d0129d10cace0ddd7e397b1304dc22da",
        "block": 146416912,
        "ts": "2026-12-25T14:00:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaf6e3353711e02569299cd8c7d1f957d7bf0bcf7",
        "name": "Peanut the Squirrel",
        "symbol": "Pnut",
        "deployer": "0x32eb4201e354523df8b359a08caac4535b167c97",
        "block": 146416838,
        "ts": "2026-12-25T14:00:30.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xe757ffe9e09e56e3da4ab03e765af95567f405d0",
        "name": "LansHood",
        "symbol": "LANSHOOD",
        "deployer": "0x01ab437154c1af656a20fc0c815f11641357bef4",
        "block": 146416563,
        "ts": "2026-12-25T14:00:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x31271d33ca7deeadad05bbd31365d795ddc0d4c1",
        "name": "Primal Punks",
        "symbol": "PRML",
        "deployer": "0x4129205eff7c108dc2b701b73c5ceb69974c8f6d",
        "block": 146416563,
        "ts": "2026-12-25T14:00:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x811da1e9a27428ae57c20c909bc0f76ab255c2d8",
        "name": "Regents",
        "symbol": "REGENTS",
        "deployer": "0x949927dea6d83bfe71d3ee627d4f4a1512add2ef",
        "block": 146416298,
        "ts": "2026-12-25T13:59:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1f79bbbfd102912e307fd4fa0c14349fb5ea94b0",
        "name": "Palpiqor",
        "symbol": "PALPI",
        "deployer": "0x0fbfb76c64aae39196f5e1b79f59c9c2982be308",
        "block": 146415901,
        "ts": "2026-12-25T13:58:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0f0d49c3f5d61a586af611a7a9ed8ede9ceb7777",
        "name": "HELP SOMEBODY",
        "symbol": "HELP",
        "deployer": "0xbe9b1640fd98b8f40c65d39a73a00579c4a863ae",
        "block": 146415881,
        "ts": "2026-12-25T13:58:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xce4d87ca18099db5fab1723103286c56a02d23b6",
        "name": "JellyTerminal",
        "symbol": "JELLYT",
        "deployer": "0xc29cec1283fa06bcfbef6284bdd8bc89759aae2c",
        "block": 146415755,
        "ts": "2026-12-25T13:58:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe47765c3e26f67de9773abb2b5d99ba67d320616",
        "name": "Rekt Hood Invaders",
        "symbol": "REKTINVADER",
        "deployer": "0x3e7589fc06dbe70e46e4b4172c161feb273eba8b",
        "block": 146415578,
        "ts": "2026-12-25T13:57:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x03f793e4db771d1f943caebd1236759fcfdb9d3c",
        "name": "Vebit Super VIP Benefits RH",
        "symbol": ".",
        "deployer": "0x18f990f78e364399c4e43d8f32254c43b21b8dd0",
        "block": 146415361,
        "ts": "2026-12-25T13:57:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb47a306bd89e8b6fa2b14f553e534adcd7cc337f",
        "name": "CollectorCrypt",
        "symbol": "COLLECTOR",
        "deployer": "0x554b30efcc7bf683b6e97170c1201ebfc69de4c8",
        "block": 146414760,
        "ts": "2026-12-25T13:55:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5b69f1e127cb8cbe0b3880e8c1411185ae719e37",
        "name": "Heeshilio",
        "symbol": "HEESH",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 146414439,
        "ts": "2026-12-25T13:55:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8626dc8ddd7cecf2ee10e6753b70f8a0ab547777",
        "name": "Riffborn",
        "symbol": "RIFFBORN",
        "deployer": "0x7af917d45a4900bb0e56eb162f519a19a3b81918",
        "block": 146414350,
        "ts": "2026-12-25T13:55:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x06e10a833c2447ba5ec840fb80c64eb099976d1e",
        "name": "MEMO",
        "symbol": "MEMO",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 146414008,
        "ts": "2026-12-25T13:54:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x77ed45aba441bd651dba3356637a778362128425",
        "name": "Diversified Donuts",
        "symbol": "DD",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 146413931,
        "ts": "2026-12-25T13:54:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcf077a72a6a776e46efe16b5427c8187b0817777",
        "name": "zmine",
        "symbol": "ZMINE",
        "deployer": "0xd5439b776bcb5746001d44eac9cba8b988f2ad6b",
        "block": 146413814,
        "ts": "2026-12-25T13:54:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x15a56f9f43aabfe74a0f5eddfdc0e3cacbbf37a8",
        "name": "Smell-dev 07",
        "symbol": "SMELL",
        "deployer": "0x93c94e8a64e71bd64b8d3a1fbf0b41b900c5dd0d",
        "block": 146413779,
        "ts": "2026-12-25T13:53:56.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xbc68c3648156cf2a06e5d4c07f1afe60b0ec20b0",
        "name": "Surplus",
        "symbol": "SURPLUS",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 146413625,
        "ts": "2026-12-25T13:53:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x546f0500bd317db99bcba43398949e50d1b17c44",
        "name": "BTC",
        "symbol": "BTC",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 146413161,
        "ts": "2026-12-25T13:52:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x61bd43c1bda81573e3bcbada96aaa81690000a50",
        "name": "Edge Fund",
        "symbol": "EDGE",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 146413161,
        "ts": "2026-12-25T13:52:34.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
