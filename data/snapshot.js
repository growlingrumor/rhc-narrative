/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2027-01-01T04:04:35.000Z",
    "opened_at": "2027-01-01T03:04:35.000Z",
    "window_hours": 1,
    "head_block": 150926846,
    "start_block": 150903612,
    "blocks_scanned": 23234,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 183,
    "unnamed_contracts": 0,
    "via_factory": 178,
    "no_receipt": 0,
    "candidates": 183,
    "mint_events": 4644,
    "deployers": 117,
    "roots": 293,
    "cleared_multiple": 214,
    "failed_gates": 214,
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
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0203,
        "multiple": 1.6,
        "state": "BELOW",
        "reason": "usdg: 1.6x over baseline < 6.0x required"
      },
      {
        "root": "uniswap",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0509,
        "multiple": 0.6,
        "state": "BELOW",
        "reason": "uniswap: 0.6x over baseline < 6.0x required"
      },
      {
        "root": "grok",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0011,
        "multiple": 24.8,
        "state": "THIN",
        "reason": "grok: 5 deployers < 6 required"
      },
      {
        "root": "clav",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 54.6,
        "state": "THIN",
        "reason": "clav: 4 launches < 5 required"
      },
      {
        "root": "mogwarts",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 54.6,
        "state": "THIN",
        "reason": "mogwarts: 4 launches < 5 required"
      },
      {
        "root": "riddle",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 54.6,
        "state": "THIN",
        "reason": "riddle: 4 launches < 5 required"
      },
      {
        "root": "orbio",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0029,
        "multiple": 7.5,
        "state": "THIN",
        "reason": "orbio: 4 launches < 5 required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 3.9,
        "state": "BELOW",
        "reason": "aero: 3.9x over baseline < 6.0x required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "positions: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "nft",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0201,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "nft: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0424,
        "multiple": 0.5,
        "state": "BELOW",
        "reason": "uni: 0.5x over baseline < 6.0x required"
      },
      {
        "root": "diablo",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 41,
        "state": "THIN",
        "reason": "diablo: 3 launches < 5 required"
      },
      {
        "root": "dogefather",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 41,
        "state": "THIN",
        "reason": "dogefather: 3 launches < 5 required"
      },
      {
        "root": "edgevana",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 41,
        "state": "THIN",
        "reason": "edgevana: 3 launches < 5 required"
      },
      {
        "root": "prime",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 41,
        "state": "THIN",
        "reason": "prime: 3 launches < 5 required"
      },
      {
        "root": "sanctuary",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 41,
        "state": "THIN",
        "reason": "sanctuary: 3 launches < 5 required"
      },
      {
        "root": "layerbank",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0053,
        "multiple": 3.1,
        "state": "BELOW",
        "reason": "layerbank: 3.1x over baseline < 6.0x required"
      },
      {
        "root": "amm",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0062,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "amm: 2.6x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "weth: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "volatile",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0083,
        "multiple": 2,
        "state": "BELOW",
        "reason": "volatile: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "cat",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.013,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "cat: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0513,
        "multiple": 0.3,
        "state": "BELOW",
        "reason": "robinhood: 0.3x over baseline < 6.0x required"
      },
      {
        "root": "bundlesdev",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27.3,
        "state": "THIN",
        "reason": "bundlesdev: 2 launches < 5 required"
      },
      {
        "root": "capitalllc",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27.3,
        "state": "THIN",
        "reason": "capitalllc: 2 launches < 5 required"
      },
      {
        "root": "fnn",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27.3,
        "state": "THIN",
        "reason": "fnn: 2 launches < 5 required"
      },
      {
        "root": "frame",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 27.3,
        "state": "THIN",
        "reason": "frame: 2 launches < 5 required"
      },
      {
        "root": "gaix",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27.3,
        "state": "THIN",
        "reason": "gaix: 2 launches < 5 required"
      },
      {
        "root": "news",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27.3,
        "state": "THIN",
        "reason": "news: 2 launches < 5 required"
      },
      {
        "root": "number",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27.3,
        "state": "THIN",
        "reason": "number: 2 launches < 5 required"
      },
      {
        "root": "obtc",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27.3,
        "state": "THIN",
        "reason": "obtc: 2 launches < 5 required"
      },
      {
        "root": "oeth",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27.3,
        "state": "THIN",
        "reason": "oeth: 2 launches < 5 required"
      },
      {
        "root": "optimus",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27.3,
        "state": "THIN",
        "reason": "optimus: 2 launches < 5 required"
      },
      {
        "root": "primed",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27.3,
        "state": "THIN",
        "reason": "primed: 2 launches < 5 required"
      },
      {
        "root": "record",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27.3,
        "state": "THIN",
        "reason": "record: 2 launches < 5 required"
      },
      {
        "root": "spaces",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27.3,
        "state": "THIN",
        "reason": "spaces: 2 launches < 5 required"
      },
      {
        "root": "year",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 27.3,
        "state": "THIN",
        "reason": "year: 2 launches < 5 required"
      },
      {
        "root": "monkey",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0006,
        "multiple": 18.2,
        "state": "THIN",
        "reason": "monkey: 2 launches < 5 required"
      },
      {
        "root": "degen",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0007,
        "multiple": 15.6,
        "state": "THIN",
        "reason": "degen: 2 launches < 5 required"
      },
      {
        "root": "fomo",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0007,
        "multiple": 15.6,
        "state": "THIN",
        "reason": "fomo: 2 launches < 5 required"
      },
      {
        "root": "short",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.001,
        "multiple": 10.9,
        "state": "THIN",
        "reason": "short: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xb315826eb722b9fcb854ccf9e66a95ea54e35942",
        "name": "Agent 4",
        "symbol": "AGENT4",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 150926835,
        "ts": "2027-01-01T04:04:34.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x40077ba0400f3d294fab74e726e7d49dc07e6812",
        "name": "BLOCK RISE",
        "symbol": "RISE",
        "deployer": "0x5014c7c59ae000ccf53813796bb96c3960c6c1a6",
        "block": 150926450,
        "ts": "2027-01-01T04:03:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdd7540db0d6c73f7cfe0d414539baac0230b903e",
        "name": "Orbio.so",
        "symbol": "ORBIO",
        "deployer": "0xb8be68f64ea618abb54220175a39ad4e8a27da65",
        "block": 150926447,
        "ts": "2027-01-01T04:03:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa2794df38024adfaad6dc225386f0de5c1a6eecf",
        "name": "STOP RUGGING MY COIN BRO",
        "symbol": "SRMC",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 150926384,
        "ts": "2027-01-01T04:03:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb9e732ba2a03708dd5d0c951a8299907edcc7777",
        "name": "Shaun The Sheep",
        "symbol": "SHAUN",
        "deployer": "0x5d92946a8071948c041b893e2f4cbd87a9f24c05",
        "block": 150926098,
        "ts": "2027-01-01T04:02:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaf3b92a5a92fefeba6bd4ca7853e6081b88275a3",
        "name": "Asian leaves RH",
        "symbol": "9",
        "deployer": "0x5b3ecf5ed69ea3851ea3ded1ce0561c4915166a8",
        "block": 150926005,
        "ts": "2027-01-01T04:02:32.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x962f39c262ee458669ae476f094a07e84594ada8",
        "name": "Rug Rodeo",
        "symbol": "RUG",
        "deployer": "0x150bc1402af56d354ac428052815b150f00019a1",
        "block": 150925973,
        "ts": "2027-01-01T04:02:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa67d603083332e2541214bf076e8ee5bf370f4a4",
        "name": "Degen CapitalLLC",
        "symbol": "DEGEN",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 150925782,
        "ts": "2027-01-01T04:01:54.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x63e7e7e7610908657863dc769714eca946007777",
        "name": "2027monkey",
        "symbol": "2027MONKEY",
        "deployer": "0x8f2fd59cbb9f35df586d2828802745611c6deec9",
        "block": 150925668,
        "ts": "2027-01-01T04:01:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x89eb4f1e16070d31becd016eee316ad50d727777",
        "name": "2027monkey",
        "symbol": "2027MONKEY",
        "deployer": "0xad88592f89673c3c4a60bf07bd612c9da57b7eaf",
        "block": 150925611,
        "ts": "2027-01-01T04:01:29.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5cdefb8e47250da33a4d3b23b758a40d490daee0",
        "name": "Jingi Trade",
        "symbol": "JINGI",
        "deployer": "0x7851b45bcdab91d34bcc55ea14026d038230b39a",
        "block": 150925506,
        "ts": "2027-01-01T04:01:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xeff99d0e3e19f880b4e7abc4412816ca874977da",
        "name": "Clav Riddle",
        "symbol": "Mogwarts",
        "deployer": "0x02c6611bd2921c9ac675aadb11b52692077ef7b0",
        "block": 150925491,
        "ts": "2027-01-01T04:01:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x02bec3ebb93ed971309f3382079840191f68743a",
        "name": "Quantum",
        "symbol": "QUANTUM",
        "deployer": "0xd2d8e102b459d10b14f89d652c0559c441afc19e",
        "block": 150925281,
        "ts": "2027-01-01T04:00:43.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xa8f377c4d40f461487ea73c5147689dd7e61acdd",
        "name": "Lanworld Story",
        "symbol": "LANSTORY",
        "deployer": "0x8f67cf189f8476a2ff8174311a588695387cb953",
        "block": 150925118,
        "ts": "2027-01-01T04:00:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xad221259d4a1f2d7376dc1012c561bc86640f009",
        "name": "Meridian USD",
        "symbol": "merUSD",
        "deployer": "0xa67d7eb4dc68fa6ce8e34ef8cadaf075b9893fbb",
        "block": 150925075,
        "ts": "2027-01-01T04:00:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4533d55b88bb957cfd682cf4265e20e8a64f4479",
        "name": "BrownFi V3",
        "symbol": "BF-V3",
        "deployer": "0xa8ff022b8826e44f9e0a0d2b9f261a743c67d743",
        "block": 150924893,
        "ts": "2027-01-01T03:59:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7dad9a585f935aac39e2e74818ad347ef78de685",
        "name": "Hood Siege Heroes",
        "symbol": "HSHERO",
        "deployer": "0xa59e5eaf5516021eea3c244dd7e37abf46b556cd",
        "block": 150924297,
        "ts": "2027-01-01T03:58:06.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x646a9ebb1c56632e203de6deb75d2b3028890a9b",
        "name": "Roteo",
        "symbol": "ROTEO",
        "deployer": "0x77238679e87ff1e34542a67b4b8f9ab48fb292d9",
        "block": 150924285,
        "ts": "2027-01-01T03:58:03.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5af2eba6478c00f2ab6a820380230c5df4e77777",
        "name": "Kraken Wrapped Bitcoin",
        "symbol": "KBTC",
        "deployer": "0xb043b10cc3a04187e146332bf9bdfa9f1c1ccae7",
        "block": 150924262,
        "ts": "2027-01-01T03:57:59.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcb75881a50bed443edc625ba145a095c6793b41e",
        "name": "The Iron Brotherhood",
        "symbol": "IRON",
        "deployer": "0x62be3fa71082c7726cfc5406227c41b9583c0447",
        "block": 150923946,
        "ts": "2027-01-01T03:57:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1a6dd6ac1946ae54fc6eaab61d656f503490975c",
        "name": "Sanctuary",
        "symbol": "SANCTUARY",
        "deployer": "0xc46747e5375580689238a56682d49a6ecb3d2ea1",
        "block": 150923749,
        "ts": "2027-01-01T03:56:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe3094a6967ebe3504c24b89942a3884242870087",
        "name": "Number Year 2027",
        "symbol": "NY27",
        "deployer": "0xd4875af0ae4491868c1ad20c752232a6b54a3568",
        "block": 150923482,
        "ts": "2027-01-01T03:55:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb149198f396c4c6fd7b70ea88fec59fa2cc1fe53",
        "name": "Phunks",
        "symbol": "PHUNK",
        "deployer": "0x3e9fbf1a4aab8a1b77e529be1836e0f264034ac8",
        "block": 150923173,
        "ts": "2027-01-01T03:54:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x056f4ee270d83d3320fc0b586e010d3ed86a64d7",
        "name": "Spare Club",
        "symbol": "SPARE",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 150923110,
        "ts": "2027-01-01T03:54:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x18115aeec6920eb7cb41bfd2b7c05b869a04c4d3",
        "name": "Quelekinik DWARF Mars GYAT",
        "symbol": "QLKNKDW",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 150923079,
        "ts": "2027-01-01T03:54:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x38e0ca5286bcb046ca5d69f014d858dd3137a5b2",
        "name": "drako",
        "symbol": "DRAKO",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 150922531,
        "ts": "2027-01-01T03:53:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe62a5f67516dbdba2aa28b1512c8ff44e42cb5c3",
        "name": "Alandale Positions NFT-V2",
        "symbol": "LUTE-POS",
        "deployer": "0x36367910928fdaf1015604119f082856a61dc762",
        "block": 150922529,
        "ts": "2027-01-01T03:53:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3056090229c613a4239048861d3da70432371afd",
        "name": "Vaska",
        "symbol": "BOY",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 150922328,
        "ts": "2027-01-01T03:52:44.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaf1f76a62c54c9380b13fd1a5b52a3adfff62249",
        "name": "Optimus Not Canned",
        "symbol": "NOTCANNED",
        "deployer": "0x0d1387b16a8ffba304a7a4d63af3107c7a65ae6c",
        "block": 150922056,
        "ts": "2027-01-01T03:51:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf0834da4648231e236ae8f762b95f589440904e3",
        "name": "Degen CapitalLLC",
        "symbol": "DEGEN",
        "deployer": "0xc5ccee2078835f6d1a41147b1f6f589ca90f750a",
        "block": 150922020,
        "ts": "2027-01-01T03:51:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7dccacec4496a0c6359b283a0a99c65d2057a1ae",
        "name": "JENSEN_USDG",
        "symbol": "JENSEN_USDG",
        "deployer": "0x0a795d67adf71dc9cf558fc0608815ec4d69f2f6",
        "block": 150921981,
        "ts": "2027-01-01T03:51:45.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb2a5ccfd2df672e97ff1107e465bfbc392ba2d8e",
        "name": "Aetheryn V3",
        "symbol": "AETH3",
        "deployer": "0xbabe278afa6c7b9f3b6a540783b7f143c9ad9938",
        "block": 150921304,
        "ts": "2027-01-01T03:50:10.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7541f867b1a927be0a777b909798e84972bf7777",
        "name": "Sanctuary",
        "symbol": "SANCTUARY",
        "deployer": "0x9790d5a8485e81994edc82f21b8f7ecfefb727dd",
        "block": 150921112,
        "ts": "2027-01-01T03:49:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1e55d01db2e765c4926a1277103239e89ba91e18",
        "name": "Grok 5 Diablo",
        "symbol": "GROKDIABLO",
        "deployer": "0xabc0d375d1f538c4d95a038f991a41fa1c53644c",
        "block": 150920785,
        "ts": "2027-01-01T03:48:47.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x83a50da552572e0b698c1dd2568952290c4f1e18",
        "name": "Sanctuary",
        "symbol": "SANCTUARY",
        "deployer": "0x84be761546b4bf82e5bebd616a5dd1288f965d56",
        "block": 150920748,
        "ts": "2027-01-01T03:48:41.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x261fad3b70735e109c731f575f770d5a3a657777",
        "name": "Self Aware Coin",
        "symbol": "SAC",
        "deployer": "0x186298ba60228c466d5b9750c2b7e769dcd186c4",
        "block": 150920711,
        "ts": "2027-01-01T03:48:35.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x930238c20960ae5bfcb3624eb39b426e67d11e18",
        "name": "Spinner",
        "symbol": "SPINNER",
        "deployer": "0xbdefe5591eb93c3e8ae31a3af36173f86fcbb7a9",
        "block": 150920601,
        "ts": "2027-01-01T03:48:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4b23459c1d8037942d29476275c987ad46af1e18",
        "name": "OTTERPRENEUR",
        "symbol": "OTTER",
        "deployer": "0x813106f5eaff70ecd343cbe2e851f7f03c6f647f",
        "block": 150920496,
        "ts": "2027-01-01T03:48:01.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbb9a1cc115876f5df85e8b7c3a2812c4b09f7777",
        "name": "Clav Riddle",
        "symbol": "MOGWARTS",
        "deployer": "0xa9d7d68b0ad77276ecad79e95e9e4fdaf75f3ae6",
        "block": 150920433,
        "ts": "2027-01-01T03:47:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x472cda89ec38c37aac4086a10071f37d23f47777",
        "name": "QuantumLarpPairsBlock0BundlesDev",
        "symbol": "2026",
        "deployer": "0xb40f612ce3650534a50942eb71fbf090f2e1d0e9",
        "block": 150920156,
        "ts": "2027-01-01T03:47:03.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
