/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-22T21:52:39.000Z",
    "opened_at": "2026-12-22T20:52:39.000Z",
    "window_hours": 1,
    "head_block": 144416159,
    "start_block": 144381885,
    "blocks_scanned": 34274,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 431,
    "unnamed_contracts": 3,
    "via_factory": 395,
    "no_receipt": 0,
    "candidates": 434,
    "mint_events": 14185,
    "deployers": 216,
    "roots": 564,
    "cleared_multiple": 60,
    "failed_gates": 53,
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
      "anonymous",
      "ant",
      "anthropic",
      "biscuit",
      "privacy-horse",
      "zant"
    ],
    "top": {
      "root": "anonymous",
      "launches": 12,
      "deployers": 12,
      "baseline_share": 0.0004,
      "multiple": 69.6,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "ant",
        "launches": 15,
        "deployers": 13,
        "baseline_share": 0.0012,
        "multiple": 29,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "anonymous",
        "launches": 12,
        "deployers": 12,
        "baseline_share": 0.0004,
        "multiple": 69.6,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "zant",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 40.6,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "anthropic",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0024,
        "multiple": 6.8,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "biscuit",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 34.8,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "privacy",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 40.6,
        "state": "MERGED",
        "reason": "privacy + horse co-occur 86%, merged to privacy-horse"
      },
      {
        "root": "horse",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 34.8,
        "state": "MERGED",
        "reason": "privacy + horse co-occur 86%, merged to privacy-horse"
      },
      {
        "root": "robinhood",
        "launches": 19,
        "deployers": 12,
        "baseline_share": 0.0513,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "robinhood: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 15,
        "deployers": 9,
        "baseline_share": 0.0203,
        "multiple": 1.7,
        "state": "BELOW",
        "reason": "usdg: 1.7x over baseline < 6.0x required"
      },
      {
        "root": "nvda",
        "launches": 10,
        "deployers": 4,
        "baseline_share": 0.0024,
        "multiple": 9.7,
        "state": "THIN",
        "reason": "nvda: 4 deployers < 6 required"
      },
      {
        "root": "grokodile",
        "launches": 9,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 52.2,
        "state": "THIN",
        "reason": "grokodile: 3 deployers < 6 required"
      },
      {
        "root": "thegrokodile",
        "launches": 9,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 52.2,
        "state": "THIN",
        "reason": "thegrokodile: 3 deployers < 6 required"
      },
      {
        "root": "cat",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.013,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "cat: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0509,
        "multiple": 0.4,
        "state": "BELOW",
        "reason": "uniswap: 0.4x over baseline < 6.0x required"
      },
      {
        "root": "witch",
        "launches": 7,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 40.6,
        "state": "THIN",
        "reason": "witch: 3 deployers < 6 required"
      },
      {
        "root": "wowcat",
        "launches": 7,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 40.6,
        "state": "THIN",
        "reason": "wowcat: 3 deployers < 6 required"
      },
      {
        "root": "aero",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0056,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "aero: 2.5x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0167,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "positions: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "ghood",
        "launches": 5,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29,
        "state": "THIN",
        "reason": "ghood: 3 deployers < 6 required"
      },
      {
        "root": "notecoin",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 29,
        "state": "THIN",
        "reason": "notecoin: 5 deployers < 6 required"
      },
      {
        "root": "papers",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 29,
        "state": "THIN",
        "reason": "papers: 4 deployers < 6 required"
      },
      {
        "root": "ponycoin",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 29,
        "state": "THIN",
        "reason": "ponycoin: 5 deployers < 6 required"
      },
      {
        "root": "quantum",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0014,
        "multiple": 8.3,
        "state": "THIN",
        "reason": "quantum: 5 deployers < 6 required"
      },
      {
        "root": "brownfi",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 4.6,
        "state": "BELOW",
        "reason": "brownfi: 4.6x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0027,
        "multiple": 4.3,
        "state": "BELOW",
        "reason": "bf: 4.3x over baseline < 6.0x required"
      },
      {
        "root": "fund",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0029,
        "multiple": 4,
        "state": "BELOW",
        "reason": "fund: 4.0x over baseline < 6.0x required"
      },
      {
        "root": "ai",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0081,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "ai: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "nft: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0424,
        "multiple": 0.3,
        "state": "BELOW",
        "reason": "uni: 0.3x over baseline < 6.0x required"
      },
      {
        "root": "note",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 23.2,
        "state": "THIN",
        "reason": "note: 4 launches < 5 required"
      },
      {
        "root": "layerbank",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0053,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "layerbank: 1.8x over baseline < 6.0x required"
      },
      {
        "root": "long",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0059,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "long: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0072,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "cow: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0069,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "staked: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "anthropies",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.4,
        "state": "THIN",
        "reason": "anthropies: 3 launches < 5 required"
      },
      {
        "root": "scat",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.4,
        "state": "THIN",
        "reason": "scat: 3 launches < 5 required"
      },
      {
        "root": "sophisticat",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.4,
        "state": "THIN",
        "reason": "sophisticat: 3 launches < 5 required"
      },
      {
        "root": "zanthropic",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 17.4,
        "state": "THIN",
        "reason": "zanthropic: 3 launches < 5 required"
      },
      {
        "root": "zcash",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 17.4,
        "state": "THIN",
        "reason": "zcash: 3 launches < 5 required"
      },
      {
        "root": "short",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.001,
        "multiple": 7,
        "state": "THIN",
        "reason": "short: 3 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xb5e10a3ae1755ff9aed06e53f7ba80e2589c9f6a",
        "name": "Super Xero",
        "symbol": "XERO",
        "deployer": "0xdf04e1202732b93a637024405e1fce020826c794",
        "block": 144416117,
        "ts": "2026-12-22T21:52:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3dd8c0c271b193d92c3f719dd112296443ca471f",
        "name": "Muse Paid",
        "symbol": "MUSEPAID",
        "deployer": "0x4337958790048ce47cad3ebec6f19af1210ebee6",
        "block": 144416048,
        "ts": "2026-12-22T21:52:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x273c663dd6e828834a7027245cb08e29612c1e18",
        "name": "Notecoin",
        "symbol": "NOTECOIN",
        "deployer": "0xf7093908040391c187f7644c4e42f7fe6f76cc88",
        "block": 144416023,
        "ts": "2026-12-22T21:52:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x87a0a19886b5e31d10ad3697332be13dc7047777",
        "name": "PillMas",
        "symbol": "PILLMAS",
        "deployer": "0xea5c98a6164850f6ace669bd753de6928881b65e",
        "block": 144415994,
        "ts": "2026-12-22T21:52:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1cdb807a155909dc9ce7c14cda1c32ee1cb1a58c",
        "name": "Leonidas City Stories",
        "symbol": "LND",
        "deployer": "0x8f5081534d1687545cb46d188454c91310c98b1f",
        "block": 144415791,
        "ts": "2026-12-22T21:51:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xefc91283c83c95eae35e8310586815ae7c7084d9",
        "name": "Gooncoin",
        "symbol": "GOON",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 144415480,
        "ts": "2026-12-22T21:51:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x26aa3ee2d5a3fcc645f84b32b2239c2122f81e18",
        "name": "red ant",
        "symbol": "RED",
        "deployer": "0x322b2b4de0379821b51af792f61161ba92bba981",
        "block": 144415022,
        "ts": "2026-12-22T21:50:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x778e4702e285d94ef0f32fbf5ed0ac455aec1b30",
        "name": "BUCK_USDG",
        "symbol": "BUCK_USDG",
        "deployer": "0x0a795d67adf71dc9cf558fc0608815ec4d69f2f6",
        "block": 144414959,
        "ts": "2026-12-22T21:50:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3d78de6fbc28489a4ca61e411e1baa82124ee7c0",
        "name": "HAAS_USDG",
        "symbol": "HAAS_USDG",
        "deployer": "0x0a795d67adf71dc9cf558fc0608815ec4d69f2f6",
        "block": 144414959,
        "ts": "2026-12-22T21:50:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5f582da15ae8cbea94327d45ce5a8f8f0e24c5a9",
        "name": "SROUJI_USDG",
        "symbol": "SROUJI_USDG",
        "deployer": "0x0a795d67adf71dc9cf558fc0608815ec4d69f2f6",
        "block": 144414959,
        "ts": "2026-12-22T21:50:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1f056f8882cd64fd7b9d53b112fd1dac36e4d9e6",
        "name": "KRESS_USDG",
        "symbol": "KRESS_USDG",
        "deployer": "0x0a795d67adf71dc9cf558fc0608815ec4d69f2f6",
        "block": 144414959,
        "ts": "2026-12-22T21:50:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7dccacec4496a0c6359b283a0a99c65d2057a1ae",
        "name": "JENSEN_USDG",
        "symbol": "JENSEN_USDG",
        "deployer": "0x0a795d67adf71dc9cf558fc0608815ec4d69f2f6",
        "block": 144414959,
        "ts": "2026-12-22T21:50:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa9ea01733ed9a2339ed8954ded99f3b18f6250e7",
        "name": "NONE_USDG",
        "symbol": "NONE_USDG",
        "deployer": "0x0a795d67adf71dc9cf558fc0608815ec4d69f2f6",
        "block": 144414959,
        "ts": "2026-12-22T21:50:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x015b88f4a443d37b41bc65aeeee5c1c8bad84746",
        "name": "OTHER_USDG",
        "symbol": "OTHER_USDG",
        "deployer": "0x0a795d67adf71dc9cf558fc0608815ec4d69f2f6",
        "block": 144414959,
        "ts": "2026-12-22T21:50:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x88a73d3ba936ce370efe53ed687ad09324b17777",
        "name": "Bcash",
        "symbol": "BCASH",
        "deployer": "0x21853863aeec000ebfa52e46b366fdf2ac02ca6b",
        "block": 144414950,
        "ts": "2026-12-22T21:50:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x88c4c42ed68584ff02f5a00d5d3d985108a3961c",
        "name": "Edel",
        "symbol": "EDEL",
        "deployer": "0x999f938d97639e825dc963d375c69c78e5e03f38",
        "block": 144414942,
        "ts": "2026-12-22T21:50:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x339d10214caca9b81d1fb3c466886e2834d57777",
        "name": "Public Cat",
        "symbol": "PCAT",
        "deployer": "0x980b9bb5b3163638e0a35f8f26ff40547b16e2a9",
        "block": 144414934,
        "ts": "2026-12-22T21:50:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6ed834dfdaf29aca66947674ccfa1efeaf6d5bd5",
        "name": "Pawscoin",
        "symbol": "PAWS",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 144414756,
        "ts": "2026-12-22T21:50:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6a67f519a241d818c7ca88c018e1bbcefe3de65a",
        "name": "Pixel Momos",
        "symbol": "PIXELMOMO",
        "deployer": "0x8f112a20b753b1bb05c5534c8e759b718228416b",
        "block": 144414535,
        "ts": "2026-12-22T21:49:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x08e9b368b4496257daf17fddaeac06fa28ae1e18",
        "name": "Quantumglow",
        "symbol": "QGLOW",
        "deployer": "0xcae860b8724e0693123a2156ee8ef4f98859c402",
        "block": 144414389,
        "ts": "2026-12-22T21:49:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfe127a11fc69cd54250076e09ea75b31e475ec85",
        "name": "Anthropic Pepe",
        "symbol": "ANTPE",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 144414311,
        "ts": "2026-12-22T21:49:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x43ae56954d8b5067b77fb8694adfbf0a074152d4",
        "name": "Wrapped POET Technologies • Robinhood Token",
        "symbol": "wPOET",
        "deployer": "0x1e9891b933c123eb860a4ae8ba75f7c5b506eed5",
        "block": 144413771,
        "ts": "2026-12-22T21:48:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x93be00d15f2842ff10b8ca0155521d47c7eb1e18",
        "name": "Anthropic zec",
        "symbol": "ANTZEC",
        "deployer": "0x322b2b4de0379821b51af792f61161ba92bba981",
        "block": 144413725,
        "ts": "2026-12-22T21:48:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x91595cba89ee37dca645b3693e6e5afbfc09897b",
        "name": "Oke Inu",
        "symbol": "OI",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 144413576,
        "ts": "2026-12-22T21:47:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa462035e4872e6b85f8f4947d609ae67ee2ba95e",
        "name": "novelnovel",
        "symbol": "novelnovel",
        "deployer": "0x7a7ac3ca8b28040095d31d5a0f598e0b7d5ae3e3",
        "block": 144413264,
        "ts": "2026-12-22T21:47:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x19e5d7374815d4498a0a2c3de8e3067d5ced1e18",
        "name": "Privacy Horse",
        "symbol": "PVHORSE",
        "deployer": "0x9b237131572f8da2e89980199a22203ec7a4b119",
        "block": 144413259,
        "ts": "2026-12-22T21:47:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc2c18e7cbcd9d66e39ed424f7d1a2929bc842275",
        "name": "Quantum Computer",
        "symbol": "QC",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 144413154,
        "ts": "2026-12-22T21:47:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x04e75952440863e0c1b7196656d60c0f9fbb5081",
        "name": "Bounded Adaptive Liquidity Loop",
        "symbol": "BALL",
        "deployer": "0xdce3c950a3cc12351ee90d0080ffb07ce03f6d05",
        "block": 144413004,
        "ts": "2026-12-22T21:46:57.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4d3f37a965b21ab4122e92dd41d2693e742c883b",
        "name": "Ripe DAO Governance Token",
        "symbol": "RIPE",
        "deployer": "0xf4c2d216e524ba89c02fdbe96dd2db0a9568bbec",
        "block": 144412625,
        "ts": "2026-12-22T21:46:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc068e0a87d7f3c2cdd6b32b548ac9d4d3d3911ae",
        "name": "MeetingCat",
        "symbol": "MEETINGCAT",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 144412576,
        "ts": "2026-12-22T21:46:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2ca6071c49d841cfff54e0bed86803e017c31e18",
        "name": "Privacy Horse",
        "symbol": "HORSEPRIVACY",
        "deployer": "0xa14c7eede57e359a1d81a0406e5523e73d8c34cc",
        "block": 144412328,
        "ts": "2026-12-22T21:45:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x33fadbe78bc8aae2319eecbab5290afeb1e50ddb",
        "name": "The Anthropies",
        "symbol": "ANTHROPIES",
        "deployer": "0x40438726efa352cf5e4c865a7c1919fa2618f32a",
        "block": 144412305,
        "ts": "2026-12-22T21:45:42.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x3276165656878419547204689d298e7856451008",
        "name": "chanchan",
        "symbol": "chanchan",
        "deployer": "0x2f157d666e78aee79188cf821da7d46047b38368",
        "block": 144412254,
        "ts": "2026-12-22T21:45:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdf0ef4776f1e03f5f07768deadb09de3ab3a7777",
        "name": "Santa Hat Strategy",
        "symbol": "SSTR",
        "deployer": "0xe26a8a93a803f6dcc9355da3beac69d733ddfd5d",
        "block": 144412168,
        "ts": "2026-12-22T21:45:27.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7c612ceb1302a9fff42e3ebcca89545e85f1dbbe",
        "name": "Clawshire",
        "symbol": "SHIRE",
        "deployer": "0x43378b7d82f5ee88d85f5c0972baf6091a0a4efb",
        "block": 144412097,
        "ts": "2026-12-22T21:45:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa53da984cb535ce827fee7bdf1ccd77f650369f4",
        "name": "The Anthropies",
        "symbol": "ANTHROPIES",
        "deployer": "0x40438726efa352cf5e4c865a7c1919fa2618f32a",
        "block": 144411774,
        "ts": "2026-12-22T21:44:44.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x6e09bcaefd38750d2efebb6ab7122d47da8e1e18",
        "name": "Privacy Horse",
        "symbol": "PCALYPSO",
        "deployer": "0x07066f4394c4bdfa15bb01712b8c7fc387aaea4e",
        "block": 144411749,
        "ts": "2026-12-22T21:44:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf5aed485a099f0a5c601a0c526146d13e7ab5068",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x3c44223ae466893320661df8aac7f98ca6593283",
        "block": 144411673,
        "ts": "2026-12-22T21:44:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb4590c624a65f9fd1372413e93f115017e479891",
        "name": "LAPTOP",
        "symbol": "LAPTOP",
        "deployer": "0x27118a27de81068018a39e17e0869d38cb8a9903",
        "block": 144411659,
        "ts": "2026-12-22T21:44:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1017e0c80fcd54b82b7e6cf2fe45a00a3acf9a5a",
        "name": "Delta Pool Share",
        "symbol": "DELTA-LP",
        "deployer": "0x7e2c47660a647214dc1be7137e362d84135cdee1",
        "block": 144411614,
        "ts": "2026-12-22T21:44:26.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
