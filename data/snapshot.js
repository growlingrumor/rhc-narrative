/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-02T17:01:59.000Z",
    "opened_at": "2026-12-02T16:01:59.000Z",
    "window_hours": 1,
    "head_block": 128315828,
    "start_block": 128280325,
    "blocks_scanned": 35503,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 306,
    "unnamed_contracts": 2,
    "via_factory": 295,
    "no_receipt": 0,
    "candidates": 308,
    "mint_events": 14539,
    "deployers": 202,
    "roots": 415,
    "cleared_multiple": 269,
    "failed_gates": 265,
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
      "flaset",
      "peanut-pnut",
      "warren"
    ],
    "top": {
      "root": "warren",
      "launches": 15,
      "deployers": 11,
      "baseline_share": 0.0004,
      "multiple": 122.5,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "warren",
        "launches": 15,
        "deployers": 11,
        "baseline_share": 0.0004,
        "multiple": 122.5,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "flaset",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 65.4,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "peanut",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 57.2,
        "state": "MERGED",
        "reason": "peanut + pnut co-occur 100%, merged to peanut-pnut"
      },
      {
        "root": "pnut",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 57.2,
        "state": "MERGED",
        "reason": "peanut + pnut co-occur 100%, merged to peanut-pnut"
      },
      {
        "root": "robinhood",
        "launches": 23,
        "deployers": 7,
        "baseline_share": 0.0513,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "robinhood: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 18,
        "deployers": 12,
        "baseline_share": 0.0203,
        "multiple": 2.9,
        "state": "BELOW",
        "reason": "usdg: 2.9x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 18,
        "deployers": 11,
        "baseline_share": 0.0509,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "uniswap: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 14,
        "deployers": 8,
        "baseline_share": 0.0424,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "uni: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "currency",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 49,
        "state": "THIN",
        "reason": "currency: 5 deployers < 6 required"
      },
      {
        "root": "cat",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.013,
        "multiple": 1.5,
        "state": "BELOW",
        "reason": "cat: 1.5x over baseline < 6.0x required"
      },
      {
        "root": "brownfi",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 6.5,
        "state": "THIN",
        "reason": "brownfi: 4 deployers < 6 required"
      },
      {
        "root": "bf",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0027,
        "multiple": 6.1,
        "state": "THIN",
        "reason": "bf: 4 deployers < 6 required"
      },
      {
        "root": "bucket",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0036,
        "multiple": 4.5,
        "state": "BELOW",
        "reason": "bucket: 4.5x over baseline < 6.0x required"
      },
      {
        "root": "layerbank",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0053,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "layerbank: 2.5x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "aero: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0072,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "cow: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "hood",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0108,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "hood: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "positions: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0201,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "nft: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "balun",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24.5,
        "state": "THIN",
        "reason": "balun: 3 launches < 5 required"
      },
      {
        "root": "coal",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24.5,
        "state": "THIN",
        "reason": "coal: 3 launches < 5 required"
      },
      {
        "root": "ishoespeed",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24.5,
        "state": "THIN",
        "reason": "ishoespeed: 3 launches < 5 required"
      },
      {
        "root": "longbow",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24.5,
        "state": "THIN",
        "reason": "longbow: 3 launches < 5 required"
      },
      {
        "root": "oiiaioiiiai",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24.5,
        "state": "THIN",
        "reason": "oiiaioiiiai: 3 launches < 5 required"
      },
      {
        "root": "ooiiaa",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24.5,
        "state": "THIN",
        "reason": "ooiiaa: 3 launches < 5 required"
      },
      {
        "root": "shoe",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24.5,
        "state": "THIN",
        "reason": "shoe: 3 launches < 5 required"
      },
      {
        "root": "speed",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24.5,
        "state": "THIN",
        "reason": "speed: 3 launches < 5 required"
      },
      {
        "root": "speedy",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24.5,
        "state": "THIN",
        "reason": "speedy: 3 launches < 5 required"
      },
      {
        "root": "squirrel",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 24.5,
        "state": "THIN",
        "reason": "squirrel: 3 launches < 5 required"
      },
      {
        "root": "uia",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 24.5,
        "state": "THIN",
        "reason": "uia: 3 launches < 5 required"
      },
      {
        "root": "space",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0022,
        "multiple": 4.5,
        "state": "BELOW",
        "reason": "space: 4.5x over baseline < 6.0x required"
      },
      {
        "root": "inc",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0057,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "inc: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "weth: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "area",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 16.3,
        "state": "THIN",
        "reason": "area: 2 launches < 5 required"
      },
      {
        "root": "basic",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.3,
        "state": "THIN",
        "reason": "basic: 2 launches < 5 required"
      },
      {
        "root": "buffett",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.3,
        "state": "THIN",
        "reason": "buffett: 2 launches < 5 required"
      },
      {
        "root": "bullcember",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.3,
        "state": "THIN",
        "reason": "bullcember: 2 launches < 5 required"
      },
      {
        "root": "ccode",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.3,
        "state": "THIN",
        "reason": "ccode: 2 launches < 5 required"
      },
      {
        "root": "ethel",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.3,
        "state": "THIN",
        "reason": "ethel: 2 launches < 5 required"
      },
      {
        "root": "ian",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 16.3,
        "state": "THIN",
        "reason": "ian: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xe911591da661adb58814b223ed13af07e5497777",
        "name": "ACR🔥",
        "symbol": "ACR",
        "deployer": "0xbe969c5bc42f1e30814fbde46538451791e40187",
        "block": 128315521,
        "ts": "2026-12-02T17:01:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbee3783cf441845464a60edac1986a116fdd8ef5",
        "name": "PEANUT",
        "symbol": "PNUT",
        "deployer": "0x5fc0e9724d02a2dcf68a561fc6e72a0cd7c53dac",
        "block": 128315476,
        "ts": "2026-12-02T17:01:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x664c8b4308a9204cddb90fa79a91f55f0214c960",
        "name": "Between Years 2026",
        "symbol": "BTWN26",
        "deployer": "0x9abd4ed84adcca3967d9733d83488dbcd425ae22",
        "block": 128315313,
        "ts": "2026-12-02T17:01:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6bfa9f65f93260974e142d2b74fc4d911417584e",
        "name": "Flaset",
        "symbol": "FLASET",
        "deployer": "0x7a87ff1322c18b131197fd62be52d6fd324bb3aa",
        "block": 128315186,
        "ts": "2026-12-02T17:00:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x65dc90cd3a0bcde967c8ae6019d6790b616e78f7",
        "name": "Longbow Frontier USDG",
        "symbol": "lbfrontUSDG",
        "deployer": "0x4bcabcff4e7d3e5b4678f8997760fdbc9b3f2938",
        "block": 128315186,
        "ts": "2026-12-02T17:00:55.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x848b011f29e2d1b14431f96bbc7081b0386723d4",
        "name": "PNUT",
        "symbol": "PEANUT THE",
        "deployer": "0x181a297c6cf908394dd35ae8033bb0396f67a343",
        "block": 128315133,
        "ts": "2026-12-02T17:00:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfbc8e6a81d419a7e717638b8d9545fe2083fafd5",
        "name": "Warren Bucket Coin",
        "symbol": "BUCKET",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 128314854,
        "ts": "2026-12-02T17:00:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x17a267713d1431cdfe2915a592d46379f3b2a336",
        "name": "RHArchon",
        "symbol": "ARCHON",
        "deployer": "0x260ff1cce4efe9832ce90c3cbad86086ceb035a0",
        "block": 128314831,
        "ts": "2026-12-02T17:00:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x43b07d15ce533bec5476d70c22a78a1b2b662155",
        "name": "Moderna • Robinhood Token",
        "symbol": "MRNA",
        "deployer": "0x2b94105fff37630f98e1f24811dad588fc5c3a87",
        "block": 128314823,
        "ts": "2026-12-02T17:00:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x02bec3ebb93ed971309f3382079840191f68743a",
        "name": "Quantum",
        "symbol": "QUANTUM",
        "deployer": "0xd25da42a9ad2437b4e7b1a93ccdb798c55924652",
        "block": 128314818,
        "ts": "2026-12-02T17:00:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x41560d89c7dbf3acdcae24230b5248b0bc7b9789",
        "name": "Flaset",
        "symbol": "FLASET",
        "deployer": "0xe7a912dc5c9eb94b6153285c7a44d91c83940541",
        "block": 128314674,
        "ts": "2026-12-02T17:00:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2dadf8183a5f24addecb6561b441f65f958a3c40",
        "name": "Flaset",
        "symbol": "FLASET",
        "deployer": "0x0d1b30c26a8c05fb02ca42a41a93f497c505a070",
        "block": 128314637,
        "ts": "2026-12-02T16:59:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5d6d0efd8c92b782b1d3f2987f4733fe5511369f",
        "name": "X Wrapped",
        "symbol": "XWRAPPED",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 128314635,
        "ts": "2026-12-02T16:59:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x94f6135aa08772c63822e638dfec4b7c13f9443e",
        "name": "Aetheryn Egg V3",
        "symbol": "AEGG3",
        "deployer": "0x28f8dc0777a9a8d53a274bc40fcde59a22206b55",
        "block": 128314578,
        "ts": "2026-12-02T16:59:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8dbe9f66318ba0b567683312a487fc0119da371d",
        "name": "Warren Bucket Coin",
        "symbol": "WBC",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 128314451,
        "ts": "2026-12-02T16:59:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x902ac7349145279b9ba65e901ab76177f816bec4",
        "name": "Flaset",
        "symbol": "FLASET",
        "deployer": "0xbcc3829c099f2fe36c9d871dabf4af34db6af622",
        "block": 128314421,
        "ts": "2026-12-02T16:59:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9c2460b84aaafd6ef90df85e4404fa54d3d6f1b0",
        "name": "Peanut the Squirrel",
        "symbol": "PNUT",
        "deployer": "0x7e2bee4fcb97e7f36d043ae095f192d036ebf6eb",
        "block": 128314267,
        "ts": "2026-12-02T16:59:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb87b248fefb4a50ecbc30c3b1fbe56f510721e54",
        "name": "Warren Bucket Coin",
        "symbol": "WBC",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 128314062,
        "ts": "2026-12-02T16:59:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8b90cc0f158e466f78054c2d4cd5ed2b300b7777",
        "name": "ZecPad",
        "symbol": "ZecPad",
        "deployer": "0xbbe076844ad4d976806a346e82bdb380b53d5f24",
        "block": 128313903,
        "ts": "2026-12-02T16:58:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb4590c624a65f9fd1372413e93f115017e479891",
        "name": "LAPTOP",
        "symbol": "LAPTOP",
        "deployer": "0x815312216b53d2c93b08844b06c628e3e585dfcd",
        "block": 128313884,
        "ts": "2026-12-02T16:58:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xde198fc2b5c222ddb10bc449c22ac11e92c19eea",
        "name": "Warren Currency",
        "symbol": "WARREN",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 128313849,
        "ts": "2026-12-02T16:58:38.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x79ae15f85d4e2382ca5286b92242fec04de57777",
        "name": "Ccode",
        "symbol": "CCODE",
        "deployer": "0x22be0787ea7621328214b466d07bf3d2f5cda2b2",
        "block": 128313838,
        "ts": "2026-12-02T16:58:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x56a416d0054b58135ec01cee3176a84af52a003d",
        "name": "Cloudy Social",
        "symbol": "Cloudy",
        "deployer": "0xbeabe8b80b94e8f2c9d37e5184ef3fa742d834b4",
        "block": 128313686,
        "ts": "2026-12-02T16:58:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x29c51f5386989b36781fbde6d40facba8e4bf857",
        "name": "Peanut the Squirrel",
        "symbol": "PNUT",
        "deployer": "0xe2806aed166fbc8bf9b7ad71cc201bfb8a317e85",
        "block": 128313571,
        "ts": "2026-12-02T16:58:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8fda6f871a7e46ef74456e096acf140e3a667777",
        "name": "Bonk",
        "symbol": "Bonk",
        "deployer": "0xe142ff93d6cd90cf68acddb2e41cfc640c0b148b",
        "block": 128313564,
        "ts": "2026-12-02T16:58:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x404de514a4560411a7ac6ef85c73d8dde36f681c",
        "name": "I Shoe Speed",
        "symbol": "ishoespeed",
        "deployer": "0x77388f0cfa5366589d7fa43b2b7fca3226825db1",
        "block": 128313554,
        "ts": "2026-12-02T16:58:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd881830feafb6ffc3a1d5ca26ed73ad02cdb9a42",
        "name": "Crack",
        "symbol": "CRACK",
        "deployer": "0x927b429b8ef1110b7fb3e9842fd135d0f2dc7cc5",
        "block": 128313362,
        "ts": "2026-12-02T16:57:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8865fc6455406b836e3b7170e551b94124c1cbab",
        "name": "ccode",
        "symbol": "CCODE",
        "deployer": "0x7e2f5ac2e5649ac6ea3255e20e9b2a076b8bc0c3",
        "block": 128313356,
        "ts": "2026-12-02T16:57:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x69718f1d28b3f8e884a4072410219ae5c49d8e70",
        "name": "Hood Chimps",
        "symbol": "hoodchimps",
        "deployer": "0x23b32bae4708bc9af3962b81d6d8ca5327e9dffc",
        "block": 128313346,
        "ts": "2026-12-02T16:57:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1ed78e2a1102b72b7ecea45a7ed7c8b34a881e18",
        "name": "The Dior Jacket",
        "symbol": "DIOR",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 128313321,
        "ts": "2026-12-02T16:57:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8d62311c37103e81ae10e28ca15953eb6bd2cbda",
        "name": "Warren Bucket Coin",
        "symbol": "BUCKET",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 128313270,
        "ts": "2026-12-02T16:57:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb6c8b79cf6c082c161a349070ed17701f19326be",
        "name": "PEANUT",
        "symbol": "PNUT",
        "deployer": "0x71fb1e76a4cc3ce495082955bea6f97b579cc20d",
        "block": 128312903,
        "ts": "2026-12-02T16:57:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4d26a4953d29104387003e3db5276f9791cf87d7",
        "name": "Peanut the Squirrel",
        "symbol": "PNUT",
        "deployer": "0x73444fd695456f86ed21caa68fb643357d15ecfe",
        "block": 128312850,
        "ts": "2026-12-02T16:56:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfc0416c1ea8988370057427bd1787e549477146d",
        "name": "Flaset",
        "symbol": "FLASET",
        "deployer": "0x1aa6296359f444b2b3ed199f18871e0afb5b852c",
        "block": 128312672,
        "ts": "2026-12-02T16:56:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfbae42f48a5d00402416118a27f202d1cb757777",
        "name": "HEYCLAUDIA",
        "symbol": "HEYCLAUDIA",
        "deployer": "0xbe969c5bc42f1e30814fbde46538451791e40187",
        "block": 128312449,
        "ts": "2026-12-02T16:56:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8b13636e40252a51b94d237ec56b2198da4f6a60",
        "name": "Warren Bucket Coin",
        "symbol": "BUCKET",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 128312394,
        "ts": "2026-12-02T16:56:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa89f33c84cca7931a882f14ef30e35044c307777",
        "name": "Niggakit",
        "symbol": "NIGGAKIT",
        "deployer": "0x4f845ba97596a596772ca8aebc94d459d3ef7eff",
        "block": 128312376,
        "ts": "2026-12-02T16:56:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb28576b714cb9e6ddb0f259d27405ac1294b5ab3",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x9bee6167102ac060989aa80b3a22d624014731f8",
        "block": 128312234,
        "ts": "2026-12-02T16:55:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5212504d448e6b7b5eb0b324a33a51e0b89269f1",
        "name": "PNUT",
        "symbol": "PEANUT THE",
        "deployer": "0xbf149a8a7d4897156f3e281a460c0421582c4a2c",
        "block": 128312067,
        "ts": "2026-12-02T16:55:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x51a21bbd3554028774ac87b76c4efcc41bb8050f",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x9bee6167102ac060989aa80b3a22d624014731f8",
        "block": 128311997,
        "ts": "2026-12-02T16:55:29.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
