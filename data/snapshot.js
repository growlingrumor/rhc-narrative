/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-27T16:35:05.000Z",
    "opened_at": "2026-12-27T15:35:05.000Z",
    "window_hours": 1,
    "head_block": 147778852,
    "start_block": 147752045,
    "blocks_scanned": 26807,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 272,
    "unnamed_contracts": 1,
    "via_factory": 258,
    "no_receipt": 0,
    "candidates": 273,
    "mint_events": 7742,
    "deployers": 171,
    "roots": 393,
    "cleared_multiple": 290,
    "failed_gates": 287,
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
      "baby-hedwig",
      "clark"
    ],
    "top": {
      "root": "clark",
      "launches": 14,
      "deployers": 13,
      "baseline_share": 0.0004,
      "multiple": 128.7,
      "state": "WAVE",
      "reason": ""
    },
    "rows": [
      {
        "root": "clark",
        "launches": 14,
        "deployers": 13,
        "baseline_share": 0.0004,
        "multiple": 128.7,
        "state": "WAVE",
        "reason": ""
      },
      {
        "root": "baby",
        "launches": 9,
        "deployers": 8,
        "baseline_share": 0.0023,
        "multiple": 14.4,
        "state": "MERGED",
        "reason": "baby + hedwig co-occur 78%, merged to baby-hedwig"
      },
      {
        "root": "hedwig",
        "launches": 7,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 64.3,
        "state": "MERGED",
        "reason": "baby + hedwig co-occur 78%, merged to baby-hedwig"
      },
      {
        "root": "uniswap",
        "launches": 13,
        "deployers": 13,
        "baseline_share": 0.0509,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "uniswap: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0424,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "uni: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 9,
        "deployers": 8,
        "baseline_share": 0.0203,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "usdg: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "door",
        "launches": 6,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 55.1,
        "state": "THIN",
        "reason": "door: 3 deployers < 6 required"
      },
      {
        "root": "ghood",
        "launches": 6,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 55.1,
        "state": "THIN",
        "reason": "ghood: 4 deployers < 6 required"
      },
      {
        "root": "isekai",
        "launches": 6,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 55.1,
        "state": "THIN",
        "reason": "isekai: 3 deployers < 6 required"
      },
      {
        "root": "worlds",
        "launches": 6,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 55.1,
        "state": "THIN",
        "reason": "worlds: 3 deployers < 6 required"
      },
      {
        "root": "robinhood",
        "launches": 6,
        "deployers": 5,
        "baseline_share": 0.0513,
        "multiple": 0.4,
        "state": "BELOW",
        "reason": "robinhood: 0.4x over baseline < 6.0x required"
      },
      {
        "root": "compute",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0023,
        "multiple": 8,
        "state": "THIN",
        "reason": "compute: 5 deployers < 6 required"
      },
      {
        "root": "fund",
        "launches": 5,
        "deployers": 1,
        "baseline_share": 0.0029,
        "multiple": 6.3,
        "state": "THIN",
        "reason": "fund: 1 deployers < 6 required"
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
        "root": "live",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 36.8,
        "state": "THIN",
        "reason": "live: 4 launches < 5 required"
      },
      {
        "root": "chop",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0041,
        "multiple": 3.6,
        "state": "BELOW",
        "reason": "chop: 3.6x over baseline < 6.0x required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 2,
        "baseline_share": 0.0056,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "aero: 2.6x over baseline < 6.0x required"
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
        "root": "boge",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27.6,
        "state": "THIN",
        "reason": "boge: 3 launches < 5 required"
      },
      {
        "root": "fixture",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 27.6,
        "state": "THIN",
        "reason": "fixture: 3 launches < 5 required"
      },
      {
        "root": "fullrange",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27.6,
        "state": "THIN",
        "reason": "fullrange: 3 launches < 5 required"
      },
      {
        "root": "mf",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 27.6,
        "state": "THIN",
        "reason": "mf: 3 launches < 5 required"
      },
      {
        "root": "monarch",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 27.6,
        "state": "THIN",
        "reason": "monarch: 3 launches < 5 required"
      },
      {
        "root": "tax",
        "launches": 3,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 27.6,
        "state": "THIN",
        "reason": "tax: 3 launches < 5 required"
      },
      {
        "root": "mars",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0018,
        "multiple": 6.1,
        "state": "THIN",
        "reason": "mars: 3 launches < 5 required"
      },
      {
        "root": "dog",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0058,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "dog: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0069,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "staked: 1.6x over baseline < 6.0x required"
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
        "root": "alethia",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.4,
        "state": "THIN",
        "reason": "alethia: 2 launches < 5 required"
      },
      {
        "root": "apes",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.4,
        "state": "THIN",
        "reason": "apes: 2 launches < 5 required"
      },
      {
        "root": "ata",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.4,
        "state": "THIN",
        "reason": "ata: 2 launches < 5 required"
      },
      {
        "root": "bbc",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.4,
        "state": "THIN",
        "reason": "bbc: 2 launches < 5 required"
      },
      {
        "root": "bogecoin",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.4,
        "state": "THIN",
        "reason": "bogecoin: 2 launches < 5 required"
      },
      {
        "root": "ce",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 18.4,
        "state": "THIN",
        "reason": "ce: 2 launches < 5 required"
      },
      {
        "root": "colony",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.4,
        "state": "THIN",
        "reason": "colony: 2 launches < 5 required"
      },
      {
        "root": "cuba",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 18.4,
        "state": "THIN",
        "reason": "cuba: 2 launches < 5 required"
      },
      {
        "root": "donuts",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.4,
        "state": "THIN",
        "reason": "donuts: 2 launches < 5 required"
      },
      {
        "root": "eggs",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.4,
        "state": "THIN",
        "reason": "eggs: 2 launches < 5 required"
      },
      {
        "root": "engine",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.4,
        "state": "THIN",
        "reason": "engine: 2 launches < 5 required"
      },
      {
        "root": "gcorp",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 18.4,
        "state": "THIN",
        "reason": "gcorp: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0x8b8b6df4aada1bca1ccaf5fe1a46835b52381e18",
        "name": "Cloud Prostitute",
        "symbol": "CLOUD",
        "deployer": "0x387ae0b63dcd92f0220149d31958c72c270993fc",
        "block": 147778763,
        "ts": "2026-12-27T16:34:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5bf5c3b5f5c29dbc647d2557cc22b00ed29f301c",
        "name": "Lista USDG Stocks Vault",
        "symbol": "ListaUSDGStocks",
        "deployer": "0x74769e205fcce2577cc2f4ca67762e6595d6306c",
        "block": 147778676,
        "ts": "2026-12-27T16:34:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9b00be09389c5ff5358d089341dbfd4665289d5f",
        "name": "NMB Reference Media Test V9",
        "symbol": "NMBTEST",
        "deployer": "0x9b388f51a55b9036da571be1c42126f93a8d48b9",
        "block": 147778662,
        "ts": "2026-12-27T16:34:39.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xd82e0e0abd4811a0f08b3713d25f41c435e27777",
        "name": "Send",
        "symbol": "SEND",
        "deployer": "0x9790d5a8485e81994edc82f21b8f7ecfefb727dd",
        "block": 147778529,
        "ts": "2026-12-27T16:34:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x94f6135aa08772c63822e638dfec4b7c13f9443e",
        "name": "Aetheryn Egg V3",
        "symbol": "AEGG3",
        "deployer": "0xe631b3e56d833cfc3da99d2da0c34bd206ba41ab",
        "block": 147778452,
        "ts": "2026-12-27T16:34:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf0158099c11ac982b9081af3bb3573f60b4dd614",
        "name": "Baby Hedwig",
        "symbol": "HEDWIG",
        "deployer": "0x4337d08db2e8fbca7211dd9df3d6b4118b59e60d",
        "block": 147778414,
        "ts": "2026-12-27T16:34:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x85c01088910bde9ca33aef5567ef73d4619f7777",
        "name": "Hyraxcoin",
        "symbol": "HYRAX",
        "deployer": "0x186298ba60228c466d5b9750c2b7e769dcd186c4",
        "block": 147778267,
        "ts": "2026-12-27T16:33:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb27710d2b3acef32748951fd6de6022576adeefa",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x3344d9423768ec4beb397a91d060d44fb2e96b1f",
        "block": 147778261,
        "ts": "2026-12-27T16:33:42.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6e07aa848821caf40fc22cbd065ed0e22a87ff30",
        "name": "HoodVerse",
        "symbol": "HVER",
        "deployer": "0x9c6d938373daef536695ef3bdbe991a17082f7e2",
        "block": 147778086,
        "ts": "2026-12-27T16:33:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7a4b199ef63793219f290e0fdf1f557029be7777",
        "name": "dap",
        "symbol": "dap",
        "deployer": "0xad88592f89673c3c4a60bf07bd612c9da57b7eaf",
        "block": 147778078,
        "ts": "2026-12-27T16:33:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfde6d71a28b33dfaff0710fe53d00c551c07c4c7",
        "name": "Project Mandy",
        "symbol": "MANDY",
        "deployer": "0x3344d9423768ec4beb397a91d060d44fb2e96b1f",
        "block": 147777971,
        "ts": "2026-12-27T16:33:06.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x6f7c9389a6ae39109d5ac3ba121787a0fedfd14b",
        "name": "TwoStrangers",
        "symbol": "TWO",
        "deployer": "0x433775ac3b94e5eafc3477611a1699e929af9407",
        "block": 147777290,
        "ts": "2026-12-27T16:31:31.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x09c1c39585c52bbea37297667535ff683eefb2fc",
        "name": "Live Power Cut",
        "symbol": "LPOW",
        "deployer": "0x26c62492931d12deb34ecb2151ee768562cb549f",
        "block": 147777225,
        "ts": "2026-12-27T16:31:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x961df701b4b8d28a1e2127bed17a86a8c83c1e18",
        "name": "The Monarch",
        "symbol": "THEMONARCH",
        "deployer": "0x8221728d0d6d666c4f6d52805ff701268bce295a",
        "block": 147776738,
        "ts": "2026-12-27T16:30:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5e3dd3e5e9601cdc706ee2afa3ff35048e771e18",
        "name": "Lil Baby Grok",
        "symbol": "LBG",
        "deployer": "0x4e53e5d5620c154e2a03ccb1c9756020a54b1f4a",
        "block": 147776685,
        "ts": "2026-12-27T16:30:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9712ab06b6235ec23ea047a552c17e7cea171e18",
        "name": "Lil Baby Grok",
        "symbol": "LILBABY",
        "deployer": "0x0cdf956dcea889f95ecc3ee97fa1fcdb9eed0f0e",
        "block": 147776525,
        "ts": "2026-12-27T16:29:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2eb9d86a1324a2e6b4149fde6e84819c00277777",
        "name": "Shibacoin",
        "symbol": "SHIBA",
        "deployer": "0xa9d7d68b0ad77276ecad79e95e9e4fdaf75f3ae6",
        "block": 147776357,
        "ts": "2026-12-27T16:29:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x38ac310ff0e4146a4d67aef89622c699ba361e18",
        "name": "Perp",
        "symbol": "PERP",
        "deployer": "0x08b83fff93a18424fee038303e512b4277fc3aab",
        "block": 147776335,
        "ts": "2026-12-27T16:29:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7ac5689055870cf5f718ed567a6e099305b07585",
        "name": "Baby Hedwig",
        "symbol": "HEDWIG",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 147776139,
        "ts": "2026-12-27T16:29:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5cdefb8e47250da33a4d3b23b758a40d490daee0",
        "name": "Jingi Trade",
        "symbol": "JINGI",
        "deployer": "0x7851b45bcdab91d34bcc55ea14026d038230b39a",
        "block": 147776130,
        "ts": "2026-12-27T16:28:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9be30c7561ccef3d1836398c2aa1379a94327fef",
        "name": "minecat",
        "symbol": "minecat",
        "deployer": "0x867c5674b3a9834b3407e6eb95681f690eacde8a",
        "block": 147775847,
        "ts": "2026-12-27T16:28:21.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7393766cf63ab8f440a10822ec5ea5c8264e79cf",
        "name": "clark",
        "symbol": "clark",
        "deployer": "0x1345dfaf74ba8029942abd9a2219592f6fba7c6b",
        "block": 147775782,
        "ts": "2026-12-27T16:28:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbaa215cb8a208eb6ebad75e34c9c6eb87a01d0bb",
        "name": "Foo",
        "symbol": "FOO",
        "deployer": "0x595b1caf1d4b6ebd0bd9f300437b310055ee01a5",
        "block": 147775776,
        "ts": "2026-12-27T16:28:12.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x7868fa198fbb56ede731b2a6c7aacbc2e317ca31",
        "name": "Arrowbot",
        "symbol": "ARROW",
        "deployer": "0x9645735639d94182c55bdb7dde996bac5dbd5dcd",
        "block": 147775385,
        "ts": "2026-12-27T16:27:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2371138f86741d410e0bd00204249cb728391e18",
        "name": "EndlessKnot",
        "symbol": "ENDLESSKNOT",
        "deployer": "0x08b83fff93a18424fee038303e512b4277fc3aab",
        "block": 147775225,
        "ts": "2026-12-27T16:26:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1010154b0cc5ac576871727f3760f567cb010101",
        "name": "Neuron",
        "symbol": "NEURON",
        "deployer": "0x2e3dc563ffcf58c97a670c844337e6fdf568d267",
        "block": 147774760,
        "ts": "2026-12-27T16:25:53.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xeae894452d01168df8411e04cdaa17ba95107777",
        "name": "Bogecoin",
        "symbol": "BOGE",
        "deployer": "0x5d92946a8071948c041b893e2f4cbd87a9f24c05",
        "block": 147774718,
        "ts": "2026-12-27T16:25:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x903cab859a8c586370107b3307792e17d7a8aba0",
        "name": "FullRange-USDG-MARS-10000-0",
        "symbol": "FullRange-USDG-MARS-10000-0",
        "deployer": "0x5b309baae47ec693aa1f168004236826a558b42f",
        "block": 147774575,
        "ts": "2026-12-27T16:25:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x43e195cd2cf4fd26be2f31d4ca0955804b1d7777",
        "name": "Bogecoin",
        "symbol": "BOGE",
        "deployer": "0xd5439b776bcb5746001d44eac9cba8b988f2ad6b",
        "block": 147774383,
        "ts": "2026-12-27T16:24:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5dc8ef98a9223349b46b80ec12d325e0e258f4fe",
        "name": "Robinhood Spirits",
        "symbol": "RHS",
        "deployer": "0x4f6187a57df5f29036f7ad26534a78a701c4aec9",
        "block": 147774218,
        "ts": "2026-12-27T16:24:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5323c5b6ea59cd119ea42fb0d7a744ca0fcf7777",
        "name": "The Monarch",
        "symbol": "MONARCH",
        "deployer": "0xb043b10cc3a04187e146332bf9bdfa9f1c1ccae7",
        "block": 147774092,
        "ts": "2026-12-27T16:24:16.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x341becebd774bc4975091650c210fe0abfd61e18",
        "name": "The Monarch",
        "symbol": "MONARCH",
        "deployer": "0xa31a6d469979fd609ab85b79c8c78a002973daf4",
        "block": 147773884,
        "ts": "2026-12-27T16:23:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x772d36c29a8a24cf2e325718d483cdf69d1e152a",
        "name": "Vaury",
        "symbol": "VAURY",
        "deployer": "0x7239db560e0fba84d2cfe8f02949d5957ba791a5",
        "block": 147773525,
        "ts": "2026-12-27T16:23:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x91d5d2c999c35ce061fd4967e6764cdd9cf1b3e1",
        "name": "Ixs Token",
        "symbol": "IXS",
        "deployer": "0x96111cc4867c5e1c22da4b79bb8852b9e2a07eb1",
        "block": 147773518,
        "ts": "2026-12-27T16:23:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x18adaaaed7a841a75a7f48ea9c0d1a1def9b7c9f",
        "name": "Pocket Groket",
        "symbol": "POCKETGROK",
        "deployer": "0xfdd56e28b18baafa53828ef70fc19969d2ac41c8",
        "block": 147773486,
        "ts": "2026-12-27T16:22:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2cd3f2c9aac26e2fef227d03e541315509947777",
        "name": "NEW YEAR INU",
        "symbol": "NEWYEARINU",
        "deployer": "0x9790d5a8485e81994edc82f21b8f7ecfefb727dd",
        "block": 147772815,
        "ts": "2026-12-27T16:21:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd8acea53c24fb8bc50578c00e32facdc94c5b66f",
        "name": "Uniswap",
        "symbol": "UNISWAP",
        "deployer": "0x433789a7055c6a28d1246665a5a6e70e265129e8",
        "block": 147772765,
        "ts": "2026-12-27T16:21:11.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x55aed1a1406ad8821b3cd0b3a189757acf007447",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x67337a62e42f0e021323d4feeec22ddf431aa8ae",
        "block": 147772725,
        "ts": "2026-12-27T16:21:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x18312d73ba4cb35a3a7003a6da1d1d2d31867777",
        "name": "OpenCompute",
        "symbol": "OC",
        "deployer": "0x186298ba60228c466d5b9750c2b7e769dcd186c4",
        "block": 147772540,
        "ts": "2026-12-27T16:20:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8134fe7d4e65ad7846a65a942a9cc3002c011dff",
        "name": "KYRO H200 Compute Credit",
        "symbol": "KYRO",
        "deployer": "0xd5307cfffa84988f97802d651affb2efaae790a5",
        "block": 147772535,
        "ts": "2026-12-27T16:20:40.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
