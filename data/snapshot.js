/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-31T03:14:03.000Z",
    "opened_at": "2026-12-31T02:14:03.000Z",
    "window_hours": 1,
    "head_block": 150230069,
    "start_block": 150200892,
    "blocks_scanned": 29177,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 257,
    "unnamed_contracts": 0,
    "via_factory": 246,
    "no_receipt": 0,
    "candidates": 257,
    "mint_events": 9535,
    "deployers": 154,
    "roots": 397,
    "cleared_multiple": 279,
    "failed_gates": 279,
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
        "root": "usdg",
        "launches": 12,
        "deployers": 6,
        "baseline_share": 0.0203,
        "multiple": 2.3,
        "state": "BELOW",
        "reason": "usdg: 2.3x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 10,
        "deployers": 9,
        "baseline_share": 0.0513,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "robinhood: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 10,
        "deployers": 9,
        "baseline_share": 0.0509,
        "multiple": 0.8,
        "state": "BELOW",
        "reason": "uniswap: 0.8x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 8,
        "deployers": 7,
        "baseline_share": 0.0424,
        "multiple": 0.7,
        "state": "BELOW",
        "reason": "uni: 0.7x over baseline < 6.0x required"
      },
      {
        "root": "fund",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0029,
        "multiple": 6.7,
        "state": "THIN",
        "reason": "fund: 1 deployers < 6 required"
      },
      {
        "root": "ai",
        "launches": 5,
        "deployers": 4,
        "baseline_share": 0.0081,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "ai: 2.4x over baseline < 6.0x required"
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
        "root": "news",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 38.9,
        "state": "THIN",
        "reason": "news: 4 launches < 5 required"
      },
      {
        "root": "obtc",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 38.9,
        "state": "THIN",
        "reason": "obtc: 4 launches < 5 required"
      },
      {
        "root": "yuto",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 38.9,
        "state": "THIN",
        "reason": "yuto: 4 launches < 5 required"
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
        "root": "ainn",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.2,
        "state": "THIN",
        "reason": "ainn: 3 launches < 5 required"
      },
      {
        "root": "bagmax",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.2,
        "state": "THIN",
        "reason": "bagmax: 3 launches < 5 required"
      },
      {
        "root": "calypso",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.2,
        "state": "THIN",
        "reason": "calypso: 3 launches < 5 required"
      },
      {
        "root": "happy",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 29.2,
        "state": "THIN",
        "reason": "happy: 3 launches < 5 required"
      },
      {
        "root": "landcoin",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.2,
        "state": "THIN",
        "reason": "landcoin: 3 launches < 5 required"
      },
      {
        "root": "mememines",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.2,
        "state": "THIN",
        "reason": "mememines: 3 launches < 5 required"
      },
      {
        "root": "mine",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.2,
        "state": "THIN",
        "reason": "mine: 3 launches < 5 required"
      },
      {
        "root": "orion",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.2,
        "state": "THIN",
        "reason": "orion: 3 launches < 5 required"
      },
      {
        "root": "pension",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.2,
        "state": "THIN",
        "reason": "pension: 3 launches < 5 required"
      },
      {
        "root": "pete",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.2,
        "state": "THIN",
        "reason": "pete: 3 launches < 5 required"
      },
      {
        "root": "yutocoin",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 29.2,
        "state": "THIN",
        "reason": "yutocoin: 3 launches < 5 required"
      },
      {
        "root": "your",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0008,
        "multiple": 14.6,
        "state": "THIN",
        "reason": "your: 3 launches < 5 required"
      },
      {
        "root": "layerbank",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0053,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "layerbank: 2.2x over baseline < 6.0x required"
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
        "root": "aaa",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "aaa: 2 launches < 5 required"
      },
      {
        "root": "aaaa",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "aaaa: 2 launches < 5 required"
      },
      {
        "root": "acc",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "acc: 2 launches < 5 required"
      },
      {
        "root": "bea",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "bea: 2 launches < 5 required"
      },
      {
        "root": "colony",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "colony: 2 launches < 5 required"
      },
      {
        "root": "copper",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "copper: 2 launches < 5 required"
      },
      {
        "root": "donuts",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "donuts: 2 launches < 5 required"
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
        "root": "grub",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "grub: 2 launches < 5 required"
      },
      {
        "root": "heart",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "heart: 2 launches < 5 required"
      },
      {
        "root": "hnn",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "hnn: 2 launches < 5 required"
      },
      {
        "root": "jennie",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "jennie: 2 launches < 5 required"
      },
      {
        "root": "jensen",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 19.5,
        "state": "THIN",
        "reason": "jensen: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xf5234bdfb6dc30963b56b0323769fa42bf2cda12",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xe278817013851436644b4b50297afa6a94644b72",
        "block": 150229733,
        "ts": "2026-12-31T03:13:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xadbf2f4a926577b416783f6680787a2c3bb82f4e",
        "name": "Cosmizzu",
        "symbol": "Cosmizzu",
        "deployer": "0xa1690157057ab31941c092b67020ad8d70b78262",
        "block": 150229650,
        "ts": "2026-12-31T03:13:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb2c1f80b9fe3721ac2cbf3349e4a3ad4c2f25364",
        "name": "Xeris",
        "symbol": "XRS",
        "deployer": "0xe278817013851436644b4b50297afa6a94644b72",
        "block": 150229636,
        "ts": "2026-12-31T03:13:09.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x48e39e56acdba37b09020c0b734a613c9a2f100a",
        "name": "Blackberry • Robinhood Token",
        "symbol": "BB",
        "deployer": "0x676d0de611b0ac8b95c4f4875eccbd0c0b54c230",
        "block": 150229631,
        "ts": "2026-12-31T03:13:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5cdefb8e47250da33a4d3b23b758a40d490daee0",
        "name": "Jingi Trade",
        "symbol": "JINGI",
        "deployer": "0x7851b45bcdab91d34bcc55ea14026d038230b39a",
        "block": 150229084,
        "ts": "2026-12-31T03:12:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe9bebc1bd1265846a6aaa0ae50f50b9b84937777",
        "name": "AGENCWARS",
        "symbol": "AGENCWARS",
        "deployer": "0x5be0d1cb177400455c766055cc634261d5e109df",
        "block": 150229070,
        "ts": "2026-12-31T03:11:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2f09916fe32c83a28ed71a34a7403dbe22d3753a",
        "name": "AI KOL",
        "symbol": "KOL",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 150228959,
        "ts": "2026-12-31T03:11:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x880b513468d90ff76c91ca8791e8cb49001f1e18",
        "name": "commotitties",
        "symbol": "COMMOTITTIES",
        "deployer": "0x80057488b0621fb9f6e6b580ac762912a02d6467",
        "block": 150228461,
        "ts": "2026-12-31T03:10:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5c371d5a0071c8c7c55b8417cacb59021f6b7777",
        "name": "AI KOL",
        "symbol": "KOL",
        "deployer": "0xa2cff289bf88fc2e4e0af0a9e95c4460876dae0e",
        "block": 150228448,
        "ts": "2026-12-31T03:10:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0f34f7f7b558f43a821af4181f0f8e5bc4b74892",
        "name": "Arcadia Staked Metadex03 CL Positions",
        "symbol": "aSMDEXCLP",
        "deployer": "0xb0f46db8b96e265c1d93396444eee952086c6f3d",
        "block": 150228420,
        "ts": "2026-12-31T03:10:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x18aab9e531e4ad3dc121b32b39b75053a4840f4c",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xbe5307a97b52d87e89775202acc95250586bfd88",
        "block": 150228332,
        "ts": "2026-12-31T03:10:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xad221259d4a1f2d7376dc1012c561bc86640f009",
        "name": "Meridian USD",
        "symbol": "merUSD",
        "deployer": "0x8ee902951df66bdd440c51b156321a60ad2644d4",
        "block": 150228246,
        "ts": "2026-12-31T03:10:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x25a90d790ded1576dd7a378e5436f4205604bb78",
        "name": "Predictor-2d8bea90",
        "symbol": "PRD-2d8bea90",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 150228191,
        "ts": "2026-12-31T03:10:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x66c56dced005f09dc64bec9e93e10aa5852285d4",
        "name": "Counterparty-2d8bea90",
        "symbol": "CTR-2d8bea90",
        "deployer": "0xc2b5a393d40a43b727664dfb7cbd5cdc8ed58c48",
        "block": 150228191,
        "ts": "2026-12-31T03:10:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc69bb82f87947741ac9f060abe8d7caa7efb0bc5",
        "name": "GTA VI",
        "symbol": "GTA6",
        "deployer": "0xbe5307a97b52d87e89775202acc95250586bfd88",
        "block": 150228013,
        "ts": "2026-12-31T03:09:45.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x416c1ba718506cc99deccb23356885ea4607f7a3",
        "name": "Mountain Goat Bell",
        "symbol": "BELL",
        "deployer": "0xabe851ca8843574a6730cd37648dc0abf18c63b2",
        "block": 150227886,
        "ts": "2026-12-31T03:09:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdc6bc444e77892d28f96319fd31f7543d4301e18",
        "name": "NICOSFRIED",
        "symbol": "NICOSFRIED",
        "deployer": "0xa08ee2f72cb737326e592a46db36b8fd617ee4a3",
        "block": 150227844,
        "ts": "2026-12-31T03:09:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe19f8c43e7930d36ad0db0156c1811542e5a7442",
        "name": "I Am The Good Girl Here",
        "symbol": "GOODGIRL",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 150227773,
        "ts": "2026-12-31T03:09:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x322004daf2899e6d6f4da7ed45e897efbc8a917f",
        "name": "Unlockd Pay Legacy 09",
        "symbol": "UNLKDP",
        "deployer": "0x08386a89d29e76c7d85793db41a64e82d4dc3db4",
        "block": 150227189,
        "ts": "2026-12-31T03:07:57.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4c7faaa6bd6a5713d683b6774fdab06827370a8c",
        "name": "YUTOCOIN",
        "symbol": "YUTO",
        "deployer": "0x99c0c1c8d3276097c10c03ec65f726882e621b2e",
        "block": 150227116,
        "ts": "2026-12-31T03:07:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x628ca92433b47f94cb8759391385ec0f8f051e18",
        "name": "Dreamscape",
        "symbol": "DREAMSCAPE",
        "deployer": "0x458e9cfc2d830dc054c2023bdcdb10c9bd3b5d8c",
        "block": 150226889,
        "ts": "2026-12-31T03:07:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x81598e1b9ab3911d7548529db162424dd10e1e18",
        "name": "Folio",
        "symbol": "FOLIO",
        "deployer": "0x488b361966f4041183fb68adcdaf1f3b5e158e27",
        "block": 150226327,
        "ts": "2026-12-31T03:06:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb58a97ab457b8d3671bb30aabcaed5b2a47976ea",
        "name": "HODL",
        "symbol": "HODL",
        "deployer": "0x4e2bd87ec828601cedaee948d61f64c0a2673b84",
        "block": 150226321,
        "ts": "2026-12-31T03:06:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xef63059f5d783865c4678463449296a9b4cb7777",
        "name": "Stilt",
        "symbol": "STILT",
        "deployer": "0x7af917d45a4900bb0e56eb162f519a19a3b81918",
        "block": 150225873,
        "ts": "2026-12-31T03:05:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9165868338aa05f4d7d41393e488c18ae5ca1e18",
        "name": "Continuously Up",
        "symbol": "CU",
        "deployer": "0x721369cdd50184a8307c6e4181c7dc33acc5ac59",
        "block": 150225111,
        "ts": "2026-12-31T03:03:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc1c78979e315c294f782e1852153bed1b7171e18",
        "name": "twitter porn is goated",
        "symbol": "XPORN",
        "deployer": "0xe204f44f8aef2bf07f3d64d570c4fa43e697b58f",
        "block": 150224957,
        "ts": "2026-12-31T03:03:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x88ad8ddf1e3898412146a534538d418c6f8a9062",
        "name": "STANDARD",
        "symbol": "STANDARD",
        "deployer": "0xa50f486e7fabfc3d95b1b2fca264f6d08e3c7754",
        "block": 150224934,
        "ts": "2026-12-31T03:03:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x411efb0e7f985935daec3d4c3ebaea0d0ad7d89f",
        "name": "iShares Silver Trust • Robinhood Token",
        "symbol": "SLV",
        "deployer": "0x48cca0b93a82b001e63f27fd55a74ec5bf5aadb0",
        "block": 150224733,
        "ts": "2026-12-31T03:02:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe4c1593be9574ef7738533a33e99d3d724d07777",
        "name": "YUTOCOIN",
        "symbol": "YUTO",
        "deployer": "0x7724b3b8945b40ed09fc6518fe4d660ef6fada21",
        "block": 150224495,
        "ts": "2026-12-31T03:02:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x63c12667638f2ae6fc6ae09b43d98ec84a8586ea",
        "name": "Wrapped Staked NET",
        "symbol": "wsNET",
        "deployer": "0x8ce1de121ee39e6539b0e8f52373fec4ebb1ecb9",
        "block": 150224388,
        "ts": "2026-12-31T03:02:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5fc5360d0400a0fd4f2af552add042d716f1d168",
        "name": "Global Dollar",
        "symbol": "USDG",
        "deployer": "0xd0dcacd0135d463b553bf7ac8c68f32fa178c279",
        "block": 150224264,
        "ts": "2026-12-31T03:01:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xad9b5c0ea95cf998c1a31aaa8ac7a24de94bee69",
        "name": "LayerBank Robinhood USDG",
        "symbol": "lRobUSDG",
        "deployer": "0x234888e6dafdd64a3890bd2cd8e5558ce81a8e37",
        "block": 150224099,
        "ts": "2026-12-31T03:01:33.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x02bec3ebb93ed971309f3382079840191f68743a",
        "name": "Quantum",
        "symbol": "QUANTUM",
        "deployer": "0x245db2b5a3291cb881297efbbac9fc5e07e51c6a",
        "block": 150223437,
        "ts": "2026-12-31T03:00:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x637561c3cd00b7e5d2a86de50ea17c17a2f90087",
        "name": "Finite Element Method",
        "symbol": "FEM",
        "deployer": "0x34800796b9af08ff48370c1023601d0597f3b431",
        "block": 150223436,
        "ts": "2026-12-31T03:00:19.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5685f0b21126d87f60810780ce23c43ea45cb61e",
        "name": "LayerBank Robinhood Variable Debt USDG",
        "symbol": "variableDebtRobUSDG",
        "deployer": "0x4219cda0b930e73f8e4f507365d9072dcbf4b685",
        "block": 150223432,
        "ts": "2026-12-31T03:00:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc1fad916153d1b91d6ba9a2253450a6eb2f48245",
        "name": "Coffee Agents",
        "symbol": "COFFEE",
        "deployer": "0x7bb7cd709dd9cec14080196ec937a1f8162b2e79",
        "block": 150223258,
        "ts": "2026-12-31T03:00:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x510c52350c6288eff5d258654205f31e9b3f1e18",
        "name": "Jensen wifhat",
        "symbol": "JENSEN",
        "deployer": "0x64ccbf045ed3f5ee9bb2487c48c547d9d0591f67",
        "block": 150223223,
        "ts": "2026-12-31T02:59:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb44b1d203b5bdc8d998393eaf2e51146baec1e18",
        "name": "Immortality",
        "symbol": "IMMORTALITY",
        "deployer": "0xabc0d375d1f538c4d95a038f991a41fa1c53644c",
        "block": 150223175,
        "ts": "2026-12-31T02:59:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xed1969c2e05616f6251d1a9422962b3991087777",
        "name": "Frog Wif Durag",
        "symbol": "DURAG",
        "deployer": "0xf23c3a3d96d504c4c889ce37bd2b0e35edd38c52",
        "block": 150222915,
        "ts": "2026-12-31T02:59:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xae5252610feebbe9017667489907179a38651e18",
        "name": "copper inu",
        "symbol": "CI",
        "deployer": "0x84be761546b4bf82e5bebd616a5dd1288f965d56",
        "block": 150222877,
        "ts": "2026-12-31T02:59:11.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
