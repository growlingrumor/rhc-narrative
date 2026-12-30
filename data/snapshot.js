/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-30T10:02:57.000Z",
    "opened_at": "2026-12-30T09:02:57.000Z",
    "window_hours": 1,
    "head_block": 149704265,
    "start_block": 149676394,
    "blocks_scanned": 27871,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 241,
    "unnamed_contracts": 0,
    "via_factory": 223,
    "no_receipt": 0,
    "candidates": 241,
    "mint_events": 7089,
    "deployers": 146,
    "roots": 367,
    "cleared_multiple": 249,
    "failed_gates": 249,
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
        "deployers": 13,
        "baseline_share": 0.0509,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "uniswap: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 17,
        "deployers": 11,
        "baseline_share": 0.0424,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "uni: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 8,
        "deployers": 7,
        "baseline_share": 0.0513,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "robinhood: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 7,
        "deployers": 6,
        "baseline_share": 0.0203,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "usdg: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "game",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 49.8,
        "state": "THIN",
        "reason": "game: 1 deployers < 6 required"
      },
      {
        "root": "bond",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 31.1,
        "state": "THIN",
        "reason": "bond: 1 deployers < 6 required"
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
        "root": "rh",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0036,
        "multiple": 4.6,
        "state": "BELOW",
        "reason": "rh: 4.6x over baseline < 6.0x required"
      },
      {
        "root": "pangea",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0046,
        "multiple": 3.6,
        "state": "BELOW",
        "reason": "pangea: 3.6x over baseline < 6.0x required"
      },
      {
        "root": "world",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0088,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "world: 1.9x over baseline < 6.0x required"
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
        "root": "record",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 31.1,
        "state": "THIN",
        "reason": "record: 3 launches < 5 required"
      },
      {
        "root": "spaces",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 31.1,
        "state": "THIN",
        "reason": "spaces: 3 launches < 5 required"
      },
      {
        "root": "bot",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0025,
        "multiple": 5,
        "state": "BELOW",
        "reason": "bot: 5.0x over baseline < 6.0x required"
      },
      {
        "root": "brownfi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0025,
        "multiple": 5,
        "state": "BELOW",
        "reason": "brownfi: 5.0x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0027,
        "multiple": 4.6,
        "state": "BELOW",
        "reason": "bf: 4.6x over baseline < 6.0x required"
      },
      {
        "root": "trust",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0036,
        "multiple": 3.5,
        "state": "BELOW",
        "reason": "trust: 3.5x over baseline < 6.0x required"
      },
      {
        "root": "one",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0043,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "one: 2.9x over baseline < 6.0x required"
      },
      {
        "root": "position",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0054,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "position: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "amm",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0062,
        "multiple": 2,
        "state": "BELOW",
        "reason": "amm: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0073,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "weth: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0083,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "volatile: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.013,
        "multiple": 1,
        "state": "BELOW",
        "reason": "cat: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "aa",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "aa: 2 launches < 5 required"
      },
      {
        "root": "butthole",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "butthole: 2 launches < 5 required"
      },
      {
        "root": "cards",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "cards: 2 launches < 5 required"
      },
      {
        "root": "cdcc",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "cdcc: 2 launches < 5 required"
      },
      {
        "root": "chrm",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "chrm: 2 launches < 5 required"
      },
      {
        "root": "egg",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "egg: 2 launches < 5 required"
      },
      {
        "root": "fc",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "fc: 2 launches < 5 required"
      },
      {
        "root": "fullrange",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "fullrange: 2 launches < 5 required"
      },
      {
        "root": "growblocks",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "growblocks: 2 launches < 5 required"
      },
      {
        "root": "lista",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "lista: 2 launches < 5 required"
      },
      {
        "root": "next",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "next: 2 launches < 5 required"
      },
      {
        "root": "pangr",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "pangr: 2 launches < 5 required"
      },
      {
        "root": "playstation",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "playstation: 2 launches < 5 required"
      },
      {
        "root": "rally",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "rally: 2 launches < 5 required"
      },
      {
        "root": "squirrel",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "squirrel: 2 launches < 5 required"
      },
      {
        "root": "unity",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "unity: 2 launches < 5 required"
      },
      {
        "root": "street",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0009,
        "multiple": 9.2,
        "state": "THIN",
        "reason": "street: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x4ed0c28acbfd5fc7678a4fbabcbf9bca270e7777",
        "name": "AOTF",
        "symbol": "AOTF",
        "deployer": "0xb2aad75e999cc156b417d6370db2a72cf377af6c",
        "block": 149704186,
        "ts": "2026-12-30T10:02:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1548b59d37b4250ea08b41e8cd8d91a402dc7777",
        "name": "两岸同心一路向新",
        "symbol": "同心羊",
        "deployer": "0xd5439b776bcb5746001d44eac9cba8b988f2ad6b",
        "block": 149704075,
        "ts": "2026-12-30T10:02:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc33b324094614dcd03d56cc7e3906891c08d7777",
        "name": "NATF",
        "symbol": "NATF",
        "deployer": "0x08cdbdf213de0383bd9a4b06389b7d56610a78de",
        "block": 149703678,
        "ts": "2026-12-30T10:01:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xff080c8ce2e5feadaca0da81314ae59d232d4afd",
        "name": "Micron Technology • Robinhood Token",
        "symbol": "MU",
        "deployer": "0x676d0de611b0ac8b95c4f4875eccbd0c0b54c230",
        "block": 149703568,
        "ts": "2026-12-30T10:01:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xadacfd1451d173af79e6ea4be2380e0c9a92b47a",
        "name": "Hood Droid",
        "symbol": "droid",
        "deployer": "0xbd6239c56a7127cd583b10ed460c4e73bc91b866",
        "block": 149703442,
        "ts": "2026-12-30T10:01:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc77123d9cc2933b73e3839d6f5ecdc8cb9a376b6",
        "name": "Keys were founded",
        "symbol": "KEYFOUNDER",
        "deployer": "0x3f4e1a3f21a90af960acc652e9bf8dd7a21f3964",
        "block": 149703435,
        "ts": "2026-12-30T10:01:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0a674fdd15ed71b75c058ab64eb2fc689a61735b",
        "name": "Baryon Coin",
        "symbol": "BARYON",
        "deployer": "0x64d733256a4ace177ef4f5c573818d1f2c3d35aa",
        "block": 149703400,
        "ts": "2026-12-30T10:01:12.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x8825edff851f6fc8f0d91d3942c946910d38771b",
        "name": "BrownFi V3",
        "symbol": "BF-V3",
        "deployer": "0x3ed152e42d9bd711c517f50fd549bce023723d3f",
        "block": 149703382,
        "ts": "2026-12-30T10:01:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa4bb0c01505b05264382553722457b5c35da8de8",
        "name": "TOP HOOD",
        "symbol": "TOP",
        "deployer": "0xbd6239c56a7127cd583b10ed460c4e73bc91b866",
        "block": 149703296,
        "ts": "2026-12-30T10:00:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc2e4f187cc2709f4a3cd24650227138f997c2aa4",
        "name": "DOOODLE",
        "symbol": "DOOODLE",
        "deployer": "0xbd6239c56a7127cd583b10ed460c4e73bc91b866",
        "block": 149703132,
        "ts": "2026-12-30T10:00:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc96591de59a62246fff2ab15f95370d488e863fa",
        "name": "Fatty Dog",
        "symbol": "DOG",
        "deployer": "0x329ca263df30c3e506c39081403ec95d5942ece8",
        "block": 149703060,
        "ts": "2026-12-30T10:00:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6e0286307431cda0a932cb77e1827c108bb6ec23",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x5daa0cc2f1a104b0a42294828e435eccf7232d3b",
        "block": 149703019,
        "ts": "2026-12-30T10:00:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x02bec3ebb93ed971309f3382079840191f68743a",
        "name": "Quantum",
        "symbol": "QUANTUM",
        "deployer": "0x00b66f82d0129d10cace0ddd7e397b1304dc22da",
        "block": 149702991,
        "ts": "2026-12-30T10:00:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xad121e7e23c604fc4f3a7356e277390abcc7a415",
        "name": "Sane Lads",
        "symbol": "sane",
        "deployer": "0xbd6239c56a7127cd583b10ed460c4e73bc91b866",
        "block": 149702983,
        "ts": "2026-12-30T10:00:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7009ec392acc6c31bd6eae70163f298c7bc67777",
        "name": "USTF",
        "symbol": "USTF",
        "deployer": "0xa8315de60b9b42c00abe95041e8534e36d79eac4",
        "block": 149702914,
        "ts": "2026-12-30T10:00:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7771b944339b10a62f42cb2a45d5b519911c67cc",
        "name": "Cyber Quelea",
        "symbol": "CQUELEA",
        "deployer": "0x5daa0cc2f1a104b0a42294828e435eccf7232d3b",
        "block": 149702897,
        "ts": "2026-12-30T10:00:09.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xaf81ae564806b56355343312c5fa2ee0149ba43b",
        "name": "PlayStation 3",
        "symbol": "PLAY",
        "deployer": "0xa96ba36eb44e67472be766572bf6ed6ed8087897",
        "block": 149702840,
        "ts": "2026-12-30T10:00:03.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xa397166b4ee4191ebd655886d8deb9e3f290d962",
        "name": "FLOPPY LABS",
        "symbol": "floppy",
        "deployer": "0xbd6239c56a7127cd583b10ed460c4e73bc91b866",
        "block": 149702814,
        "ts": "2026-12-30T10:00:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xac7545a3032f75a40fae9ac22199c2e3e9067777",
        "name": "UOF🔥",
        "symbol": "UOF",
        "deployer": "0x0467cca19bfa7950bd55d3fb8897f7bfaf8f70ec",
        "block": 149702656,
        "ts": "2026-12-30T09:59:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa79f5775b0b49e51202c48ddf03f380faa96f641",
        "name": "Giga Positions",
        "symbol": "GIGA-POS",
        "deployer": "0x0a83985e4a6e8dae2b67bed4f2d9268f6806ce00",
        "block": 149702655,
        "ts": "2026-12-30T09:59:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd5d461755e7e909fb2eec157b8b54182d8ca1e18",
        "name": "ughcoin",
        "symbol": "UGH",
        "deployer": "0x8cbc1c40afd1fe05610c9a0df6b901dcbe0d8f28",
        "block": 149702572,
        "ts": "2026-12-30T09:59:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1fe1bb19490939792dec2f361aebdd9ba5897777",
        "name": "USOV🔥",
        "symbol": "USOV",
        "deployer": "0x6bdc2c784bdb8ae63851d00b6a03febadb5c778b",
        "block": 149702476,
        "ts": "2026-12-30T09:59:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x97d436162c4376dd1aeb319c219f1c1ad35e7777",
        "name": "2027 Breast Cancer Funding",
        "symbol": "BREAST2027",
        "deployer": "0xb2aad75e999cc156b417d6370db2a72cf377af6c",
        "block": 149702170,
        "ts": "2026-12-30T09:58:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9070e81925a2f544a862370576fb33fac7a87777",
        "name": "USRP🔥",
        "symbol": "USRP",
        "deployer": "0x08cdbdf213de0383bd9a4b06389b7d56610a78de",
        "block": 149702106,
        "ts": "2026-12-30T09:58:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x384a13f86700e4205308163b4520b7f995f01d9c",
        "name": "Unlockd Pay Next",
        "symbol": "UNLKDP",
        "deployer": "0x08386a89d29e76c7d85793db41a64e82d4dc3db4",
        "block": 149701816,
        "ts": "2026-12-30T09:57:48.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4ee20fa09761698156b265e1db710d218f6b69d2",
        "name": "Mortal Pels",
        "symbol": "mortal",
        "deployer": "0x6ef589e0e70a08587acf3790c479ab8cd9a8dc50",
        "block": 149701486,
        "ts": "2026-12-30T09:57:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2f8d3c8a8498f4464cbb1b9911e9b2ee521a7777",
        "name": "OTF🔥",
        "symbol": "OTF",
        "deployer": "0xa8315de60b9b42c00abe95041e8534e36d79eac4",
        "block": 149701274,
        "ts": "2026-12-30T09:56:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x94f6135aa08772c63822e638dfec4b7c13f9443e",
        "name": "Aetheryn Egg V3",
        "symbol": "AEGG3",
        "deployer": "0xb9331cc01a3054f18c60bdfd19e9ec67fcdaf967",
        "block": 149701272,
        "ts": "2026-12-30T09:56:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xad0913d6a18a25916cb0bd67fd42de56d0047777",
        "name": "NODF🔥",
        "symbol": "NODF",
        "deployer": "0x0467cca19bfa7950bd55d3fb8897f7bfaf8f70ec",
        "block": 149701054,
        "ts": "2026-12-30T09:55:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7e6028892f5698558ca1ccbecda01f4939f09268",
        "name": "Dragon Era 2336",
        "symbol": "DE23",
        "deployer": "0x2929eeeb83afae15291214ee0ba43c58290a37ea",
        "block": 149700724,
        "ts": "2026-12-30T09:55:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2a77231bb9175dfa268f5a8ae208ac50050c7777",
        "name": "USOF",
        "symbol": "USOF",
        "deployer": "0x6bdc2c784bdb8ae63851d00b6a03febadb5c778b",
        "block": 149700657,
        "ts": "2026-12-30T09:55:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcc564e5fea6c021e3168fc3342de9cda570566ea",
        "name": "Pentacat",
        "symbol": "PCAT",
        "deployer": "0x7ddb0773e979cd36ef0dc8b6e594a6ebc876e654",
        "block": 149700612,
        "ts": "2026-12-30T09:54:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x08cf623cbe4c35adc22a77e607b926b100a47777",
        "name": "NOAF",
        "symbol": "NOAF",
        "deployer": "0xb2aad75e999cc156b417d6370db2a72cf377af6c",
        "block": 149700489,
        "ts": "2026-12-30T09:54:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb1536f8c8a708dda6d8377f8ce87b50eb4c7ce33",
        "name": "Robin Credit",
        "symbol": "ROBINCREDIT",
        "deployer": "0x9363e2f59ab691ccc8c3014d32749b8adca9a717",
        "block": 149700383,
        "ts": "2026-12-30T09:54:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4030ddfe5454a4f080a1997fedb70d274eec7777",
        "name": "UODF Ⓥ",
        "symbol": "UODF",
        "deployer": "0x08cdbdf213de0383bd9a4b06389b7d56610a78de",
        "block": 149700379,
        "ts": "2026-12-30T09:54:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7daba586689029798ba615656889ec04e53d36ea",
        "name": "Acampada Sol",
        "symbol": "ACAMPADA",
        "deployer": "0x0e183f1d7286cc260761d15fc07514a39b5a36c2",
        "block": 149700255,
        "ts": "2026-12-30T09:54:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x87b961a02e955daa3ae53fc489f7230df5267777",
        "name": "UDTF",
        "symbol": "UDTF",
        "deployer": "0xa8315de60b9b42c00abe95041e8534e36d79eac4",
        "block": 149700160,
        "ts": "2026-12-30T09:53:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4e26058f5691f684717d08c87ef843ba6172e6ea",
        "name": "Pansexual",
        "symbol": "PANSEXUAL",
        "deployer": "0xd0dcacd0135d463b553bf7ac8c68f32fa178c279",
        "block": 149699860,
        "ts": "2026-12-30T09:53:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x91a1f0b4cdde38bb2d3a3042cb61b75597c6001c",
        "name": "Cloudflare 2x Short",
        "symbol": "NET2S",
        "deployer": "0x336173ab6aa51551acbc0534a27b804563f4f08d",
        "block": 149699716,
        "ts": "2026-12-30T09:52:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa68fdf6580b2ca61f7d9de5d966691d8990280c6",
        "name": "Halden Test",
        "symbol": "HTEST",
        "deployer": "0xd099056eec3579b045b581697a994a2b8b81f8bb",
        "block": 149699698,
        "ts": "2026-12-30T09:52:52.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
