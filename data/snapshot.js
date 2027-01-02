/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2027-01-02T07:56:52.000Z",
    "opened_at": "2027-01-02T06:56:52.000Z",
    "window_hours": 1,
    "head_block": 151661225,
    "start_block": 151636153,
    "blocks_scanned": 25072,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 241,
    "unnamed_contracts": 0,
    "via_factory": 230,
    "no_receipt": 0,
    "candidates": 241,
    "mint_events": 5035,
    "deployers": 132,
    "roots": 334,
    "cleared_multiple": 238,
    "failed_gates": 235,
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
      "boy-chunky-chunkyboy"
    ],
    "top": null,
    "rows": [
      {
        "root": "boy",
        "launches": 11,
        "deployers": 10,
        "baseline_share": 0.0004,
        "multiple": 114.1,
        "state": "MERGED",
        "reason": "boy + chunky co-occur 100%, merged to boy-chunky-chunkyboy"
      },
      {
        "root": "chunky",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 83,
        "state": "MERGED",
        "reason": "boy + chunky co-occur 100%, merged to boy-chunky-chunkyboy"
      },
      {
        "root": "chunkyboy",
        "launches": 8,
        "deployers": 8,
        "baseline_share": 0.0004,
        "multiple": 83,
        "state": "MERGED",
        "reason": "boy + chunky co-occur 100%, merged to boy-chunky-chunkyboy"
      },
      {
        "root": "uniswap",
        "launches": 15,
        "deployers": 11,
        "baseline_share": 0.0509,
        "multiple": 1.2,
        "state": "BELOW",
        "reason": "uniswap: 1.2x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 13,
        "deployers": 9,
        "baseline_share": 0.0424,
        "multiple": 1.3,
        "state": "BELOW",
        "reason": "uni: 1.3x over baseline < 6.0x required"
      },
      {
        "root": "prd",
        "launches": 10,
        "deployers": 1,
        "baseline_share": 0.0048,
        "multiple": 8.6,
        "state": "THIN",
        "reason": "prd: 1 deployers < 6 required"
      },
      {
        "root": "ctr",
        "launches": 10,
        "deployers": 1,
        "baseline_share": 0.0049,
        "multiple": 8.5,
        "state": "THIN",
        "reason": "ctr: 1 deployers < 6 required"
      },
      {
        "root": "counterparty",
        "launches": 10,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 7.5,
        "state": "THIN",
        "reason": "counterparty: 1 deployers < 6 required"
      },
      {
        "root": "predictor",
        "launches": 10,
        "deployers": 1,
        "baseline_share": 0.0055,
        "multiple": 7.5,
        "state": "THIN",
        "reason": "predictor: 1 deployers < 6 required"
      },
      {
        "root": "usdg",
        "launches": 10,
        "deployers": 10,
        "baseline_share": 0.0203,
        "multiple": 2,
        "state": "BELOW",
        "reason": "usdg: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "fund",
        "launches": 5,
        "deployers": 2,
        "baseline_share": 0.0029,
        "multiple": 7.2,
        "state": "THIN",
        "reason": "fund: 2 deployers < 6 required"
      },
      {
        "root": "ai",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0081,
        "multiple": 2.6,
        "state": "BELOW",
        "reason": "ai: 2.6x over baseline < 6.0x required"
      },
      {
        "root": "qi",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 41.5,
        "state": "THIN",
        "reason": "qi: 4 launches < 5 required"
      },
      {
        "root": "qixia",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 41.5,
        "state": "THIN",
        "reason": "qixia: 4 launches < 5 required"
      },
      {
        "root": "xia",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 41.5,
        "state": "THIN",
        "reason": "xia: 4 launches < 5 required"
      },
      {
        "root": "aero",
        "launches": 4,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 3,
        "state": "BELOW",
        "reason": "aero: 3.0x over baseline < 6.0x required"
      },
      {
        "root": "grokboy",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 31.1,
        "state": "THIN",
        "reason": "grokboy: 3 launches < 5 required"
      },
      {
        "root": "outcome",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 31.1,
        "state": "THIN",
        "reason": "outcome: 3 launches < 5 required"
      },
      {
        "root": "teste",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 31.1,
        "state": "THIN",
        "reason": "teste: 3 launches < 5 required"
      },
      {
        "root": "tree",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 31.1,
        "state": "THIN",
        "reason": "tree: 3 launches < 5 required"
      },
      {
        "root": "willow",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 31.1,
        "state": "THIN",
        "reason": "willow: 3 launches < 5 required"
      },
      {
        "root": "grok",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0011,
        "multiple": 11.3,
        "state": "THIN",
        "reason": "grok: 3 launches < 5 required"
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
        "root": "robinhood",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0513,
        "multiple": 0.2,
        "state": "BELOW",
        "reason": "robinhood: 0.2x over baseline < 6.0x required"
      },
      {
        "root": "account",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "account: 2 launches < 5 required"
      },
      {
        "root": "af",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "af: 2 launches < 5 required"
      },
      {
        "root": "aff",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "aff: 2 launches < 5 required"
      },
      {
        "root": "bfaffe",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "bfaffe: 2 launches < 5 required"
      },
      {
        "root": "bird",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "bird: 2 launches < 5 required"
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
        "root": "cf",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "cf: 2 launches < 5 required"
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
        "root": "claysons",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "claysons: 2 launches < 5 required"
      },
      {
        "root": "colony",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "colony: 2 launches < 5 required"
      },
      {
        "root": "comedian",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "comedian: 2 launches < 5 required"
      },
      {
        "root": "crytpo",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "crytpo: 2 launches < 5 required"
      },
      {
        "root": "darwin",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 20.7,
        "state": "THIN",
        "reason": "darwin: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xa79f5775b0b49e51202c48ddf03f380faa96f641",
        "name": "Giga Positions",
        "symbol": "GIGA-POS",
        "deployer": "0x90464a5762b1db124dff899da214282fec59feaf",
        "block": 151660964,
        "ts": "2027-01-02T07:56:08.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x13358c641726bfc397e717b1c216e6b559584150",
        "name": "MKLM",
        "symbol": "MKLM",
        "deployer": "0x17b719ba0ab177ef0ffeb75cc90a7ae8bc33441b",
        "block": 151660949,
        "ts": "2027-01-02T07:56:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb47a306bd89e8b6fa2b14f553e534adcd7cc337f",
        "name": "CollectorCrypt",
        "symbol": "COLLECTOR",
        "deployer": "0x554b30efcc7bf683b6e97170c1201ebfc69de4c8",
        "block": 151660534,
        "ts": "2027-01-02T07:55:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfd4d1ef713a6eddf379e2fc9f18419c3e3ed2dfd",
        "name": "SweetCorn",
        "symbol": "SC",
        "deployer": "0x160c2deba0e58cfbf42d1d56cfa61f263c6de28a",
        "block": 151660439,
        "ts": "2027-01-02T07:54:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x35e21e50f547396efc8b6fd040af1c32b4d1e74a",
        "name": "Kitty",
        "symbol": "KITTY",
        "deployer": "0x7f39220dcbd3b2d4e3b90dd52e7669736148dd43",
        "block": 151660271,
        "ts": "2027-01-02T07:54:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x546f0500bd317db99bcba43398949e50d1b17c44",
        "name": "BTC",
        "symbol": "BTC",
        "deployer": "0x7f39220dcbd3b2d4e3b90dd52e7669736148dd43",
        "block": 151660271,
        "ts": "2027-01-02T07:54:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaeb2232f7c5819211c165a4ae2d9560741e78602",
        "name": "Lard Lad Donuts",
        "symbol": "LLD",
        "deployer": "0x7f39220dcbd3b2d4e3b90dd52e7669736148dd43",
        "block": 151660271,
        "ts": "2027-01-02T07:54:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x7d9ec8330e2f766d66336302091303deb8c02e43",
        "name": "PEARL",
        "symbol": "PRL",
        "deployer": "0x7f39220dcbd3b2d4e3b90dd52e7669736148dd43",
        "block": 151660271,
        "ts": "2027-01-02T07:54:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9cf5e31e75dbeb8bc437a054b62e49d39e6fe171",
        "name": "Mars Fund",
        "symbol": "MARS",
        "deployer": "0x7f39220dcbd3b2d4e3b90dd52e7669736148dd43",
        "block": 151660271,
        "ts": "2027-01-02T07:54:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb8808261aedced4da90f68138eb6417d3f0c2212",
        "name": "DONUT",
        "symbol": "DONUT",
        "deployer": "0x7f39220dcbd3b2d4e3b90dd52e7669736148dd43",
        "block": 151660271,
        "ts": "2027-01-02T07:54:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xe0ad9abea2473e0b766d316d332772ebd70fffa7",
        "name": "AI-Mafia-FUND",
        "symbol": "AIFUND",
        "deployer": "0x7f39220dcbd3b2d4e3b90dd52e7669736148dd43",
        "block": 151660271,
        "ts": "2027-01-02T07:54:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9c71cf5b8d39cce128e5bb0d84fe64d992038747",
        "name": "BurstingBagel",
        "symbol": "BAGEL",
        "deployer": "0x7f39220dcbd3b2d4e3b90dd52e7669736148dd43",
        "block": 151660271,
        "ts": "2027-01-02T07:54:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x77ed45aba441bd651dba3356637a778362128425",
        "name": "Diversified Donuts",
        "symbol": "DD",
        "deployer": "0x7f39220dcbd3b2d4e3b90dd52e7669736148dd43",
        "block": 151660271,
        "ts": "2027-01-02T07:54:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd0aa68e99bf3dc609a3a28c3773087c99e0d0a52",
        "name": "CZ",
        "symbol": "CZGLAZ",
        "deployer": "0x7f39220dcbd3b2d4e3b90dd52e7669736148dd43",
        "block": 151660271,
        "ts": "2027-01-02T07:54:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xce2ba9160ea833512a66a4ea788f7829642bdefc",
        "name": "Chickens By EGGS",
        "symbol": "EGGS",
        "deployer": "0x7f39220dcbd3b2d4e3b90dd52e7669736148dd43",
        "block": 151660271,
        "ts": "2027-01-02T07:54:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf408c28f68a62842635246c7fbf5b10a478736b2",
        "name": "Banana Scale 42",
        "symbol": "BANANA",
        "deployer": "0x7f39220dcbd3b2d4e3b90dd52e7669736148dd43",
        "block": 151660271,
        "ts": "2027-01-02T07:54:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xde79ca23d1073369295c7b110a3b63120fba87eb",
        "name": "OnionSwap",
        "symbol": "ONION",
        "deployer": "0x7f39220dcbd3b2d4e3b90dd52e7669736148dd43",
        "block": 151660271,
        "ts": "2027-01-02T07:54:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xac1d4ebaaf060d1309b74d6bef58aff07ad4a376",
        "name": "corp",
        "symbol": "437",
        "deployer": "0x7f39220dcbd3b2d4e3b90dd52e7669736148dd43",
        "block": 151660271,
        "ts": "2027-01-02T07:54:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6e51b79b41a8c55bde686fd7ff8e4743d8cc28b7",
        "name": "REVEX",
        "symbol": "REVX",
        "deployer": "0x7f39220dcbd3b2d4e3b90dd52e7669736148dd43",
        "block": 151660271,
        "ts": "2027-01-02T07:54:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdb724f04b72e9c3c5d08c44a9c07849edc829dda",
        "name": "Queen Ant Fund",
        "symbol": "QUEEN",
        "deployer": "0x7f39220dcbd3b2d4e3b90dd52e7669736148dd43",
        "block": 151660271,
        "ts": "2027-01-02T07:54:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x482d56d3f96351b068bd7ad83cc55837a2fd6e6c",
        "name": "Golden Hive",
        "symbol": "HIVE",
        "deployer": "0x7f39220dcbd3b2d4e3b90dd52e7669736148dd43",
        "block": 151660271,
        "ts": "2027-01-02T07:54:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xecfd7481b2145b6017f4bc80335e5d8fbabdf65f",
        "name": "Robo Foundry",
        "symbol": "ROBO",
        "deployer": "0x7f39220dcbd3b2d4e3b90dd52e7669736148dd43",
        "block": 151660271,
        "ts": "2027-01-02T07:54:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3d8ae0ad1c2c1b8630bd21b2384b33a44b11e9ed",
        "name": "Manlet",
        "symbol": "MANLET",
        "deployer": "0x7f39220dcbd3b2d4e3b90dd52e7669736148dd43",
        "block": 151660271,
        "ts": "2027-01-02T07:54:30.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3e7b9dd95645bbd0e36e4819c42b4929ac113731",
        "name": "GLZCORP FUND",
        "symbol": "GCORP",
        "deployer": "0xc40a1f8aa7e06aef8986cec43de29f00d80b8dee",
        "block": 151660250,
        "ts": "2027-01-02T07:54:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x4154532b96cff60d282d55836f76bf11d8808bf5",
        "name": "booble",
        "symbol": "BOOBL",
        "deployer": "0xc40a1f8aa7e06aef8986cec43de29f00d80b8dee",
        "block": 151660250,
        "ts": "2027-01-02T07:54:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8bf5fa59a05a4e313350463fec76a1f74fe063fd",
        "name": "HashBlokz",
        "symbol": "HASH",
        "deployer": "0xc40a1f8aa7e06aef8986cec43de29f00d80b8dee",
        "block": 151660250,
        "ts": "2027-01-02T07:54:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf5fa3597a782e50e7dda821e8b3759188b8830cd",
        "name": "GLAZMEDADDY",
        "symbol": "GLAZDY",
        "deployer": "0xc40a1f8aa7e06aef8986cec43de29f00d80b8dee",
        "block": 151660250,
        "ts": "2027-01-02T07:54:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x53f9ed4253f67947fddf445363f3970fe99ad56e",
        "name": "Sprinkles",
        "symbol": "SPRINK",
        "deployer": "0xc40a1f8aa7e06aef8986cec43de29f00d80b8dee",
        "block": 151660250,
        "ts": "2027-01-02T07:54:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x61bd43c1bda81573e3bcbada96aaa81690000a50",
        "name": "Edge Fund",
        "symbol": "EDGE",
        "deployer": "0xc40a1f8aa7e06aef8986cec43de29f00d80b8dee",
        "block": 151660250,
        "ts": "2027-01-02T07:54:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xccb7883f33ed8bd828a5439c2ae8b6ea0df807ea",
        "name": "Cyfrin Audit",
        "symbol": "CYFRIN",
        "deployer": "0xc40a1f8aa7e06aef8986cec43de29f00d80b8dee",
        "block": 151660250,
        "ts": "2027-01-02T07:54:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9b96d19d519694a991b9ffb34e5a200bd8fb8fbb",
        "name": "WSM",
        "symbol": "WSM",
        "deployer": "0xc40a1f8aa7e06aef8986cec43de29f00d80b8dee",
        "block": 151660250,
        "ts": "2027-01-02T07:54:26.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8b12b8af8fc09797983f2389f8f61f5dbc2c10fa",
        "name": "DOGE",
        "symbol": "DOGE",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151660241,
        "ts": "2027-01-02T07:54:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x19e2b52fc1607786d0645e4ef21a2bd45ad71943",
        "name": "WEN_VLAD?",
        "symbol": "WEN",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151660241,
        "ts": "2027-01-02T07:54:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xba15ceb4359c7b324f9b4a3c47fd90317777efb4",
        "name": "MAG-7",
        "symbol": "MAG7",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151660241,
        "ts": "2027-01-02T07:54:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xce3a83ab43c3235e2d500aaa7654a092f013004f",
        "name": "stnkCAT",
        "symbol": "STNCAT",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151660241,
        "ts": "2027-01-02T07:54:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x2ac0f457636ce3cf939a19f34713d446e841f0af",
        "name": "Cuck Capital",
        "symbol": "CUCK",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151660241,
        "ts": "2027-01-02T07:54:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x5bb4128aa616e5d1f19140cb9f0acc1ad5d8f145",
        "name": "Glazzy Dog",
        "symbol": "GDOG",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 151660200,
        "ts": "2027-01-02T07:54:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc29561bdf252efd6bc5dd4c7d3e1429c9e0490b2",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xf73c0ff40ceadaf71d59ede0137e62221181de9a",
        "block": 151660193,
        "ts": "2027-01-02T07:54:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8825edff851f6fc8f0d91d3942c946910d38771b",
        "name": "BrownFi V3",
        "symbol": "BF-V3",
        "deployer": "0x81f476e2c880788cfd04228a2656e474d88591e0",
        "block": 151659900,
        "ts": "2027-01-02T07:53:36.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xcee6297b7cc19dbf6c3c0970e516224e27e46d35",
        "name": "AIRHN",
        "symbol": "AIRHN",
        "deployer": "0xf6a88c468ffb28be67957bf7d67c2e15acb06ca7",
        "block": 151659716,
        "ts": "2027-01-02T07:53:13.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
