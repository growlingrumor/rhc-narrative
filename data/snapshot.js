/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-25T19:44:58.000Z",
    "opened_at": "2026-12-25T18:44:58.000Z",
    "window_hours": 1,
    "head_block": 146586132,
    "start_block": 146558068,
    "blocks_scanned": 28064,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 238,
    "unnamed_contracts": 0,
    "via_factory": 208,
    "no_receipt": 0,
    "candidates": 238,
    "mint_events": 8942,
    "deployers": 160,
    "roots": 338,
    "cleared_multiple": 252,
    "failed_gates": 251,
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
      "tapp"
    ],
    "top": {
      "root": "tapp",
      "launches": 7,
      "deployers": 7,
      "baseline_share": 0.0004,
      "multiple": 73.5,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "tapp",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0004,
        "multiple": 73.5,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "uniswap",
        "launches": 16,
        "deployers": 15,
        "baseline_share": 0.0509,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "uniswap: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 12,
        "deployers": 12,
        "baseline_share": 0.0424,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "uni: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "sendjelly",
        "launches": 9,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 94.5,
        "state": "THIN",
        "reason": "sendjelly: 3 deployers < 6 required"
      },
      {
        "root": "sjelly",
        "launches": 9,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 94.5,
        "state": "THIN",
        "reason": "sjelly: 3 deployers < 6 required"
      },
      {
        "root": "amm",
        "launches": 7,
        "deployers": 3,
        "baseline_share": 0.0062,
        "multiple": 4.7,
        "state": "BELOW",
        "reason": "amm: 4.7x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 7,
        "deployers": 3,
        "baseline_share": 0.0083,
        "multiple": 3.5,
        "state": "BELOW",
        "reason": "volatile: 3.5x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 7,
        "deployers": 7,
        "baseline_share": 0.0203,
        "multiple": 1.4,
        "state": "BELOW",
        "reason": "usdg: 1.4x over baseline < 6.0x required"
      },
      {
        "root": "giga",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0041,
        "multiple": 6.1,
        "state": "THIN",
        "reason": "giga: 2 deployers < 6 required"
      },
      {
        "root": "aero",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0056,
        "multiple": 4.5,
        "state": "BELOW",
        "reason": "aero: 4.5x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0072,
        "multiple": 3.5,
        "state": "BELOW",
        "reason": "cow: 3.5x over baseline < 6.0x required"
      },
      {
        "root": "rh",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0036,
        "multiple": 5.8,
        "state": "BELOW",
        "reason": "rh: 5.8x over baseline < 6.0x required"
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
        "root": "game",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 33.6,
        "state": "THIN",
        "reason": "game: 4 launches < 5 required"
      },
      {
        "root": "bond",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 21,
        "state": "THIN",
        "reason": "bond: 4 launches < 5 required"
      },
      {
        "root": "bot",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0025,
        "multiple": 6.7,
        "state": "THIN",
        "reason": "bot: 4 launches < 5 required"
      },
      {
        "root": "credit",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0046,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "credit: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 1,
        "state": "BELOW",
        "reason": "positions: 1.0x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0513,
        "multiple": 0.3,
        "state": "BELOW",
        "reason": "robinhood: 0.3x over baseline < 6.0x required"
      },
      {
        "root": "santa",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 31.5,
        "state": "THIN",
        "reason": "santa: 3 launches < 5 required"
      },
      {
        "root": "sh",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 31.5,
        "state": "THIN",
        "reason": "sh: 3 launches < 5 required"
      },
      {
        "root": "sixm",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 31.5,
        "state": "THIN",
        "reason": "sixm: 3 launches < 5 required"
      },
      {
        "root": "starknet",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 31.5,
        "state": "THIN",
        "reason": "starknet: 3 launches < 5 required"
      },
      {
        "root": "starkt",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 31.5,
        "state": "THIN",
        "reason": "starkt: 3 launches < 5 required"
      },
      {
        "root": "zqash",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 31.5,
        "state": "THIN",
        "reason": "zqash: 3 launches < 5 required"
      },
      {
        "root": "human",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0006,
        "multiple": 21,
        "state": "THIN",
        "reason": "human: 3 launches < 5 required"
      },
      {
        "root": "terminal",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.001,
        "multiple": 12.6,
        "state": "THIN",
        "reason": "terminal: 3 launches < 5 required"
      },
      {
        "root": "compute",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0023,
        "multiple": 5.5,
        "state": "BELOW",
        "reason": "compute: 5.5x over baseline < 6.0x required"
      },
      {
        "root": "super",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0032,
        "multiple": 3.9,
        "state": "BELOW",
        "reason": "super: 3.9x over baseline < 6.0x required"
      },
      {
        "root": "reward",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0037,
        "multiple": 3.4,
        "state": "BELOW",
        "reason": "reward: 3.4x over baseline < 6.0x required"
      },
      {
        "root": "bopp",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21,
        "state": "THIN",
        "reason": "bopp: 2 launches < 5 required"
      },
      {
        "root": "burn",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21,
        "state": "THIN",
        "reason": "burn: 2 launches < 5 required"
      },
      {
        "root": "cca",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 21,
        "state": "THIN",
        "reason": "cca: 2 launches < 5 required"
      },
      {
        "root": "christmas",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21,
        "state": "THIN",
        "reason": "christmas: 2 launches < 5 required"
      },
      {
        "root": "claysons",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21,
        "state": "THIN",
        "reason": "claysons: 2 launches < 5 required"
      },
      {
        "root": "critters",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21,
        "state": "THIN",
        "reason": "critters: 2 launches < 5 required"
      },
      {
        "root": "dcty",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21,
        "state": "THIN",
        "reason": "dcty: 2 launches < 5 required"
      },
      {
        "root": "egg",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21,
        "state": "THIN",
        "reason": "egg: 2 launches < 5 required"
      },
      {
        "root": "grokrun",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21,
        "state": "THIN",
        "reason": "grokrun: 2 launches < 5 required"
      },
      {
        "root": "grug",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 21,
        "state": "THIN",
        "reason": "grug: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xfc0c6f945260405cbf4771035c566475efd57125",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x517cded2e6f7124ee302163148c7c04cca1960ff",
        "block": 146586102,
        "ts": "2026-12-25T19:44:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3ae01882f6f153301535161b17eb5fdbf6397777",
        "name": "Semantica",
        "symbol": "SEMANTICA",
        "deployer": "0x7af917d45a4900bb0e56eb162f519a19a3b81918",
        "block": 146586096,
        "ts": "2026-12-25T19:44:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x302540db586b9d637534de3465639dee647e0744",
        "name": "Banana Cat",
        "symbol": "NANA",
        "deployer": "0x517cded2e6f7124ee302163148c7c04cca1960ff",
        "block": 146585870,
        "ts": "2026-12-25T19:44:20.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x4d3e364b861b626dd90b77ae5bdfd220b3ebeb65",
        "name": "Giga Volatile AMM - ROOT/USDG",
        "symbol": "GIGA-vAMM-ROOT/USDG",
        "deployer": "0xfdda1c96426f39e55cbbc9d6d6b66442e4e8eefe",
        "block": 146585793,
        "ts": "2026-12-25T19:44:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x267318f33d30fdbabb34da99e2f0e9f890022f65",
        "name": "Giga Volatile AMM - CHAOS/USDG",
        "symbol": "GIGA-vAMM-CHAOS/USDG",
        "deployer": "0xfdda1c96426f39e55cbbc9d6d6b66442e4e8eefe",
        "block": 146585790,
        "ts": "2026-12-25T19:44:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa40687ce76b1a488f3adde921c7f59273acc7a98",
        "name": "Giga Volatile AMM - fBOMB on Robinhood💥/RVH",
        "symbol": "GIGA-vAMM-fBOMB on Robinhood💥/RVH",
        "deployer": "0xfdda1c96426f39e55cbbc9d6d6b66442e4e8eefe",
        "block": 146585767,
        "ts": "2026-12-25T19:44:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x54da163942726883b6ef8ee509e60c18bbcbbe29",
        "name": "Giga Volatile AMM - GIGA/USDG",
        "symbol": "GIGA-vAMM-GIGA/USDG",
        "deployer": "0xfdda1c96426f39e55cbbc9d6d6b66442e4e8eefe",
        "block": 146585757,
        "ts": "2026-12-25T19:44:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa2d69bb3f8b8301d60da74fa91980737cdd0941c",
        "name": "Giga Volatile AMM - USDG/fBOMB on Robinhood💥",
        "symbol": "GIGA-vAMM-USDG/fBOMB on Robinhood💥",
        "deployer": "0xfdda1c96426f39e55cbbc9d6d6b66442e4e8eefe",
        "block": 146585752,
        "ts": "2026-12-25T19:44:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdbefaf927beac1486696ec06766a1e9ad97d87c3",
        "name": "Santa Pepe",
        "symbol": "SANTAPEPE",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 146585693,
        "ts": "2026-12-25T19:43:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0f49412d48f60f0b4304905aea381acda2240b69",
        "name": "payoffarc",
        "symbol": "PAYOFFARC",
        "deployer": "0xf04816e02bb3af9a59e396c7abd93fa3a8d34db0",
        "block": 146585574,
        "ts": "2026-12-25T19:43:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9c2186f4e2abe86f095157e2dc6a04a14912a6d5",
        "name": "Accrued DCPrime",
        "symbol": "discord`gg/DCPrime",
        "deployer": "0x216a70c11ce5d8ea73eb1acf17cd4a159d9695cf",
        "block": 146585525,
        "ts": "2026-12-25T19:43:31.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc82ec54be82289e1b448a7b16c893536dd3168d8",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x035d09a43a0ed23089d04bba245cf8baebd1e20a",
        "block": 146585460,
        "ts": "2026-12-25T19:43:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3f63ebd2a2d4bf922ba28e17cb7b2e3f95c53360",
        "name": "SendJelly",
        "symbol": "SJELLY",
        "deployer": "0x035d09a43a0ed23089d04bba245cf8baebd1e20a",
        "block": 146585348,
        "ts": "2026-12-25T19:43:07.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xf6cf8ef0557c518138fdab2055f61503ec5d0a2f",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xa13d5487c7437feeb8bec30517b9ef383a585905",
        "block": 146585233,
        "ts": "2026-12-25T19:42:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe62a5f67516dbdba2aa28b1512c8ff44e42cb5c3",
        "name": "Alandale Positions NFT-V2",
        "symbol": "LUTE-POS",
        "deployer": "0x98f810222ed70e1623a7d91ff816e5127f691e49",
        "block": 146585136,
        "ts": "2026-12-25T19:42:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x71798eded5808c192c8ae7bcd7a6a7ea73b74535",
        "name": "GTA VI",
        "symbol": "GTA6",
        "deployer": "0xa13d5487c7437feeb8bec30517b9ef383a585905",
        "block": 146584971,
        "ts": "2026-12-25T19:42:19.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x5bf5c3b5f5c29dbc647d2557cc22b00ed29f301c",
        "name": "Lista USDG Stocks Vault",
        "symbol": "ListaUSDGStocks",
        "deployer": "0x547523229fdf798571aec8e9618d5c8560cfc8e5",
        "block": 146584794,
        "ts": "2026-12-25T19:41:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1401c419388c9286e0105df96809a5083808ae39",
        "name": "Sorien",
        "symbol": "SORI",
        "deployer": "0x4d2254df3c459a62c8e375e4c096514b665b7add",
        "block": 146584755,
        "ts": "2026-12-25T19:41:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x47f8d24d42f1905561de75765373b3fcb1416d26",
        "name": "Cow Aero SPY-WETH",
        "symbol": "cowAeroSPY-WETH",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 146584483,
        "ts": "2026-12-25T19:41:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3e0f152c1323299fe91a24dcb915808950c74fee",
        "name": "Reward Cow Aero SPY-WETH",
        "symbol": "rcowAeroSPY-WETH",
        "deployer": "0x03d9964f4d93a24b58c0fc3a8df3474b59ba8557",
        "block": 146584483,
        "ts": "2026-12-25T19:41:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x73e111b5fca7006de99b8e45a691d3ea401d3010",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xaef165af978b2f1eb427c02dc13dbfd04cefbda1",
        "block": 146584360,
        "ts": "2026-12-25T19:41:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x18831b32815eb728b353fde2883eb14ba8dc761e",
        "name": "Twin Town Villas",
        "symbol": "TTVILLA",
        "deployer": "0x8348142049d036042056854db492dc20d3cf6583",
        "block": 146584335,
        "ts": "2026-12-25T19:40:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcea6af9e1ca57a7f738532a2cdd9bdaeca4faf97",
        "name": "JellyInu",
        "symbol": "JELLYINU",
        "deployer": "0xfefc2da54969108e17bbe68860cb322ccbc08ca9",
        "block": 146584210,
        "ts": "2026-12-25T19:40:41.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xd881830feafb6ffc3a1d5ca26ed73ad02cdb9a42",
        "name": "Crack",
        "symbol": "CRACK",
        "deployer": "0x4bf7c86556c20012abe712b6d2790ac84da4ebab",
        "block": 146584179,
        "ts": "2026-12-25T19:40:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6324c062d8b0ea943f6fc9921fdaf186e4c0518b",
        "name": "Ao Oni",
        "symbol": "青鬼",
        "deployer": "0xaef165af978b2f1eb427c02dc13dbfd04cefbda1",
        "block": 146584065,
        "ts": "2026-12-25T19:40:22.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xd04d8f42f5a0d04b77f7806171400839f9701f9a",
        "name": "Chrome Squirrel",
        "symbol": "CHRM",
        "deployer": "0x5287566c04a7c2f12bfd850a9b909a494321f86e",
        "block": 146583704,
        "ts": "2026-12-25T19:39:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4d09cefeaaf2088d4a96cc39305d1cc131797777",
        "name": "Starknet Terminal",
        "symbol": "STARKT",
        "deployer": "0xa28dcca7303a1c7f6ff689fc10deecdfd450dcbd",
        "block": 146583684,
        "ts": "2026-12-25T19:39:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x88c4c42ed68584ff02f5a00d5d3d985108a3961c",
        "name": "Edel",
        "symbol": "EDEL",
        "deployer": "0x2858e8628327ab695bb751a328cfb3d5dfd762f4",
        "block": 146583607,
        "ts": "2026-12-25T19:39:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6b4c307f5391e3b83b3e93724391067515cb7777",
        "name": "JellyInu",
        "symbol": "JELLYINU",
        "deployer": "0x7724b3b8945b40ed09fc6518fe4d660ef6fada21",
        "block": 146583444,
        "ts": "2026-12-25T19:39:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe813478ff5f089d0ace2f400278816b738ae10c5",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xd3c8f60380f2a43ff21704c5c64d2e6611e5eecc",
        "block": 146583398,
        "ts": "2026-12-25T19:38:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x24e0d7cef8216ee1961c4380071a6ab9ac337777",
        "name": "Fred The Cat",
        "symbol": "FRED",
        "deployer": "0xf23c3a3d96d504c4c889ce37bd2b0e35edd38c52",
        "block": 146583294,
        "ts": "2026-12-25T19:38:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x56e0e92fa27418470e4d2951c8334de70f287777",
        "name": "Starknet Terminal",
        "symbol": "STARKT",
        "deployer": "0x793d6f3818d6c5fe9a5187c1a334730cce005531",
        "block": 146583188,
        "ts": "2026-12-25T19:38:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x0ca3a1d6c6a3717f3d1e59ff2cdd82251426ca5b",
        "name": "MOONCAT",
        "symbol": "MOONCAT",
        "deployer": "0xd3c8f60380f2a43ff21704c5c64d2e6611e5eecc",
        "block": 146583166,
        "ts": "2026-12-25T19:38:20.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xc1e1df41d7147128ca8d71a36b70a7a08d8b931f",
        "name": "tapp",
        "symbol": "TAPP",
        "deployer": "0x3e86405287cc3945b162675114951a45ad0ce3ce",
        "block": 146583125,
        "ts": "2026-12-25T19:38:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xebb9016c6fa964204b30bd0776333e53b9477777",
        "name": "Jellyroll",
        "symbol": "JELLYROLL",
        "deployer": "0x5be0d1cb177400455c766055cc634261d5e109df",
        "block": 146582741,
        "ts": "2026-12-25T19:37:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfa7a4ee538f8a553cc87436daa52a9342d800423",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x609bb573e676c22750135807289e8fa73c6c02e7",
        "block": 146582645,
        "ts": "2026-12-25T19:36:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x73e73c9a74394edc5950b0dbda256c61494483a9",
        "name": "Justice for punch",
        "symbol": "パンチ",
        "deployer": "0x609bb573e676c22750135807289e8fa73c6c02e7",
        "block": 146582399,
        "ts": "2026-12-25T19:36:22.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x5cdefb8e47250da33a4d3b23b758a40d490daee0",
        "name": "Jingi Trade",
        "symbol": "JINGI",
        "deployer": "0x7851b45bcdab91d34bcc55ea14026d038230b39a",
        "block": 146582293,
        "ts": "2026-12-25T19:36:09.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc9d1c7fa5216637f5614bbaf45fe0c0d099b7aac",
        "name": "Ripponista",
        "symbol": "RIPP",
        "deployer": "0x87ae99ee6d21562dd76038d33fce0505e71dc9da",
        "block": 146582168,
        "ts": "2026-12-25T19:35:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe92bd1c05e4e308792003c8205127a6fa662b4d4",
        "name": "Wrapped Staked O",
        "symbol": "wstO",
        "deployer": "0x8ced601fc79747a0169e917162289138a84d8072",
        "block": 146581387,
        "ts": "2026-12-25T19:34:07.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
