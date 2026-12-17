/* Written by scripts/collect.mjs. Do not edit by hand. */
;(function (scope) {
  scope.RHC_SNAPSHOT = {
    "schema": 1,
    "chain": "robinhood",
    "chain_id": 4663,
    "closed_at": "2026-12-17T07:08:19.000Z",
    "opened_at": "2026-12-17T06:08:19.000Z",
    "window_hours": 1,
    "head_block": 140130080,
    "start_block": 140098446,
    "blocks_scanned": 31634,
    "source": "https://rpc.mainnet.chain.robinhood.com",
    "complete": true,
    "launches": 224,
    "unnamed_contracts": 1,
    "via_factory": 205,
    "no_receipt": 0,
    "candidates": 225,
    "mint_events": 7042,
    "deployers": 151,
    "roots": 307,
    "cleared_multiple": 211,
    "failed_gates": 208,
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
      "drive-souvenir-toy"
    ],
    "top": null,
    "rows": [
      {
        "root": "drive",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 67,
        "state": "MERGED",
        "reason": "drive + souvenir co-occur 100%, merged to drive-souvenir-toy"
      },
      {
        "root": "souvenir",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 67,
        "state": "MERGED",
        "reason": "drive + souvenir co-occur 100%, merged to drive-souvenir-toy"
      },
      {
        "root": "toy",
        "launches": 6,
        "deployers": 6,
        "baseline_share": 0.0004,
        "multiple": 67,
        "state": "MERGED",
        "reason": "drive + souvenir co-occur 100%, merged to drive-souvenir-toy"
      },
      {
        "root": "uniswap",
        "launches": 25,
        "deployers": 17,
        "baseline_share": 0.0509,
        "multiple": 2.2,
        "state": "BELOW",
        "reason": "uniswap: 2.2x over baseline < 6.0x required"
      },
      {
        "root": "uni",
        "launches": 23,
        "deployers": 15,
        "baseline_share": 0.0424,
        "multiple": 2.4,
        "state": "BELOW",
        "reason": "uni: 2.4x over baseline < 6.0x required"
      },
      {
        "root": "robinhood",
        "launches": 10,
        "deployers": 8,
        "baseline_share": 0.0513,
        "multiple": 0.9,
        "state": "BELOW",
        "reason": "robinhood: 0.9x over baseline < 6.0x required"
      },
      {
        "root": "usdg",
        "launches": 9,
        "deployers": 9,
        "baseline_share": 0.0203,
        "multiple": 2,
        "state": "BELOW",
        "reason": "usdg: 2.0x over baseline < 6.0x required"
      },
      {
        "root": "dog",
        "launches": 7,
        "deployers": 6,
        "baseline_share": 0.0058,
        "multiple": 5.4,
        "state": "BELOW",
        "reason": "dog: 5.4x over baseline < 6.0x required"
      },
      {
        "root": "borrowable",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 9.9,
        "state": "THIN",
        "reason": "borrowable: 1 deployers < 6 required"
      },
      {
        "root": "lend",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0027,
        "multiple": 9.9,
        "state": "THIN",
        "reason": "lend: 1 deployers < 6 required"
      },
      {
        "root": "flock",
        "launches": 6,
        "deployers": 1,
        "baseline_share": 0.0032,
        "multiple": 8.4,
        "state": "THIN",
        "reason": "flock: 1 deployers < 6 required"
      },
      {
        "root": "aero",
        "launches": 6,
        "deployers": 3,
        "baseline_share": 0.0056,
        "multiple": 4.8,
        "state": "BELOW",
        "reason": "aero: 4.8x over baseline < 6.0x required"
      },
      {
        "root": "cow",
        "launches": 6,
        "deployers": 2,
        "baseline_share": 0.0072,
        "multiple": 3.7,
        "state": "BELOW",
        "reason": "cow: 3.7x over baseline < 6.0x required"
      },
      {
        "root": "trumpedo",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0004,
        "multiple": 55.8,
        "state": "THIN",
        "reason": "trumpedo: 5 deployers < 6 required"
      },
      {
        "root": "nft",
        "launches": 5,
        "deployers": 5,
        "baseline_share": 0.0201,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "nft: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "wall",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0004,
        "multiple": 44.6,
        "state": "THIN",
        "reason": "wall: 4 launches < 5 required"
      },
      {
        "root": "game",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0005,
        "multiple": 35.7,
        "state": "THIN",
        "reason": "game: 4 launches < 5 required"
      },
      {
        "root": "bond",
        "launches": 4,
        "deployers": 1,
        "baseline_share": 0.0008,
        "multiple": 22.3,
        "state": "THIN",
        "reason": "bond: 4 launches < 5 required"
      },
      {
        "root": "pixel",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0022,
        "multiple": 8.1,
        "state": "THIN",
        "reason": "pixel: 4 launches < 5 required"
      },
      {
        "root": "positions",
        "launches": 4,
        "deployers": 4,
        "baseline_share": 0.0167,
        "multiple": 1.1,
        "state": "BELOW",
        "reason": "positions: 1.1x over baseline < 6.0x required"
      },
      {
        "root": "buddy",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 33.5,
        "state": "THIN",
        "reason": "buddy: 3 launches < 5 required"
      },
      {
        "root": "rainbow",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 33.5,
        "state": "THIN",
        "reason": "rainbow: 3 launches < 5 required"
      },
      {
        "root": "squirrel",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0004,
        "multiple": 33.5,
        "state": "THIN",
        "reason": "squirrel: 3 launches < 5 required"
      },
      {
        "root": "nu",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0011,
        "multiple": 12.2,
        "state": "THIN",
        "reason": "nu: 3 launches < 5 required"
      },
      {
        "root": "vault",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0024,
        "multiple": 5.6,
        "state": "BELOW",
        "reason": "vault: 5.6x over baseline < 6.0x required"
      },
      {
        "root": "brownfi",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0025,
        "multiple": 5.4,
        "state": "BELOW",
        "reason": "brownfi: 5.4x over baseline < 6.0x required"
      },
      {
        "root": "bf",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0027,
        "multiple": 5,
        "state": "BELOW",
        "reason": "bf: 5.0x over baseline < 6.0x required"
      },
      {
        "root": "reward",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0037,
        "multiple": 3.6,
        "state": "BELOW",
        "reason": "reward: 3.6x over baseline < 6.0x required"
      },
      {
        "root": "chop",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0041,
        "multiple": 3.3,
        "state": "BELOW",
        "reason": "chop: 3.3x over baseline < 6.0x required"
      },
      {
        "root": "layerbank",
        "launches": 3,
        "deployers": 2,
        "baseline_share": 0.0053,
        "multiple": 2.5,
        "state": "BELOW",
        "reason": "layerbank: 2.5x over baseline < 6.0x required"
      },
      {
        "root": "staked",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0069,
        "multiple": 1.9,
        "state": "BELOW",
        "reason": "staked: 1.9x over baseline < 6.0x required"
      },
      {
        "root": "weth",
        "launches": 3,
        "deployers": 3,
        "baseline_share": 0.0073,
        "multiple": 1.8,
        "state": "BELOW",
        "reason": "weth: 1.8x over baseline < 6.0x required"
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
        "root": "drop",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.3,
        "state": "THIN",
        "reason": "drop: 2 launches < 5 required"
      },
      {
        "root": "eggs",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.3,
        "state": "THIN",
        "reason": "eggs: 2 launches < 5 required"
      },
      {
        "root": "evm",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.3,
        "state": "THIN",
        "reason": "evm: 2 launches < 5 required"
      },
      {
        "root": "fullrange",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.3,
        "state": "THIN",
        "reason": "fullrange: 2 launches < 5 required"
      },
      {
        "root": "goldstein",
        "launches": 2,
        "deployers": 1,
        "baseline_share": 0.0004,
        "multiple": 22.3,
        "state": "THIN",
        "reason": "goldstein: 2 launches < 5 required"
      },
      {
        "root": "nemochonk",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.3,
        "state": "THIN",
        "reason": "nemochonk: 2 launches < 5 required"
      },
      {
        "root": "peanut",
        "launches": 2,
        "deployers": 2,
        "baseline_share": 0.0004,
        "multiple": 22.3,
        "state": "THIN",
        "reason": "peanut: 2 launches < 5 required"
      }
    ],
    "recent": [
      {
        "address": "0xc5e67236f72d1cf52ce43bb87741cae4cf7d82b8",
        "name": "1nu",
        "symbol": "1nu",
        "deployer": "0xb11a7d4f6d524870f01bf17964442b082bf53799",
        "block": 140130037,
        "ts": "2026-12-17T07:08:15.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd6a5744a8f51353ce9af7ceafbec1cd85126e248",
        "name": "Cubs",
        "symbol": "CUBS",
        "deployer": "0x8a075ecd7a70c40606ec1c0691d09921b9655082",
        "block": 140129906,
        "ts": "2026-12-17T07:07:58.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xdd9f66180d902a8c9204a27b20d43f6286727777",
        "name": "Sharia Coin",
        "symbol": "SHARIA",
        "deployer": "0xea5c98a6164850f6ace669bd753de6928881b65e",
        "block": 140129794,
        "ts": "2026-12-17T07:07:46.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaeb2232f7c5819211c165a4ae2d9560741e78602",
        "name": "Lard Lad Donuts",
        "symbol": "LLD",
        "deployer": "0xa3af060b6b7140866211c4d7ab608cede8432c70",
        "block": 140129625,
        "ts": "2026-12-17T07:07:25.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xff6deb4cd862a857e6fddbf583883ce80b34c5dc",
        "name": "1137",
        "symbol": "1137",
        "deployer": "0xc6661e9657f60d4f169fc82df814a1604ed4b824",
        "block": 140129539,
        "ts": "2026-12-17T07:07:15.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xdfc8f51992fd22db3c1730e2147287ef3a3482b7",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xf73c0ff40ceadaf71d59ede0137e62221181de9a",
        "block": 140129399,
        "ts": "2026-12-17T07:07:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9d92c536dd57d064417bea00d34b5b3ca57976fe",
        "name": "ChainGreets NFT",
        "symbol": "CGNFT",
        "deployer": "0x0737e8e41a9f4f1c5c24f305733eecc40b00bbd8",
        "block": 140129379,
        "ts": "2026-12-17T07:06:58.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0xee412ae32fda8cbee66c0651ae1ac681ba427777",
        "name": "KEYCHIP",
        "symbol": "KEYCHIP",
        "deployer": "0x21853863aeec000ebfa52e46b366fdf2ac02ca6b",
        "block": 140129315,
        "ts": "2026-12-17T07:06:50.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xea9b7474ac68a03842c5c74d1f18b18ea420bcdd",
        "name": "Cash Cat",
        "symbol": "CASHCAT",
        "deployer": "0x5909e3f90900718d4aeedf15b406feffc7478a19",
        "block": 140129224,
        "ts": "2026-12-17T07:06:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x41ac93e60e24ab0f09256a7c3040dc0cfad509ed",
        "name": "Crab Yuletide",
        "symbol": "CYULE",
        "deployer": "0x966dc2e8b98993bf1a453429f3ef01b0cb94e6e6",
        "block": 140129197,
        "ts": "2026-12-17T07:06:37.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x6a1b5523a31598908a32832e3c75ac8f4e4b5544",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xf73c0ff40ceadaf71d59ede0137e62221181de9a",
        "block": 140129062,
        "ts": "2026-12-17T07:06:22.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x401d48cb7f394338aec2c21dbd4ed16474812a3e",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x1fb332ffb87715b33cadcc6b1178f3d8e783ead7",
        "block": 140129052,
        "ts": "2026-12-17T07:06:20.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x3a05c7dbc30916f9de5ad7924c3030028068b955",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x36af22df5fd3cc170a80fbd7d4f33ecfb74b211d",
        "block": 140128786,
        "ts": "2026-12-17T07:05:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb8c454fb1a55c7f98d2c3d4056daca23ca8519ce",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0x36af22df5fd3cc170a80fbd7d4f33ecfb74b211d",
        "block": 140128786,
        "ts": "2026-12-17T07:05:51.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9e8ce2f1ddc4923e151918feb0b46aba90a64513",
        "name": "The Uncommons",
        "symbol": "The Uncommons",
        "deployer": "0xca7ded7e4f4ba8ab3b10009236ae6d1b95094589",
        "block": 140127992,
        "ts": "2026-12-17T07:04:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x82f3c492f18aa7550811039655591dc2074d09a2",
        "name": "Project Mandy",
        "symbol": "MANDY",
        "deployer": "0x1fb332ffb87715b33cadcc6b1178f3d8e783ead7",
        "block": 140127765,
        "ts": "2026-12-17T07:03:51.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x6f63d869011f95274498023b4abfc00b30c34378",
        "name": "Subnet 80",
        "symbol": "SN80",
        "deployer": "0x5535e8f6764e0f8c3a3bd0e6870115a1fd65c913",
        "block": 140127461,
        "ts": "2026-12-17T07:03:17.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x648e653ef2fbbb667a927300c7c9970c5fc4eabd",
        "name": "Uniswap V2",
        "symbol": "UNI-V2",
        "deployer": "0xc0fe6b251686764fc3f7472b52dfa935b1b94f82",
        "block": 140127217,
        "ts": "2026-12-17T07:02:49.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbbdc99b0a44ed9f050a010c0585daaffabf9df3e",
        "name": "AgenC",
        "symbol": "AgenC",
        "deployer": "0xc0fe6b251686764fc3f7472b52dfa935b1b94f82",
        "block": 140127103,
        "ts": "2026-12-17T07:02:36.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x0ad96d28c4ed08dbf0badef71befd5e14b1e1e18",
        "name": "popdog",
        "symbol": "POP",
        "deployer": "0xa14c7eede57e359a1d81a0406e5523e73d8c34cc",
        "block": 140126891,
        "ts": "2026-12-17T07:02:12.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xd881830feafb6ffc3a1d5ca26ed73ad02cdb9a42",
        "name": "Crack",
        "symbol": "CRACK",
        "deployer": "0x1f868712fa7227609d43bec17817519a9f18aa89",
        "block": 140126852,
        "ts": "2026-12-17T07:02:07.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xce5219cb417cddf4388ced8699a7cb8923ec914b",
        "name": "FullRange-WSM-USDG-20000-0",
        "symbol": "FullRange-WSM-USDG-20000-0",
        "deployer": "0x6866a6a28129839f67da069ceb68ad258830363e",
        "block": 140126601,
        "ts": "2026-12-17T07:01:39.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xbe69964661226065c84fcbb1c130b495a72c99a6",
        "name": "RCORP",
        "symbol": "RCORP",
        "deployer": "0x50fd78c5934f87b3abce3e2d0c1df6405826be5f",
        "block": 140126406,
        "ts": "2026-12-17T07:01:18.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9f259c294ca75184753f2bae33d5be26eb6e40c3",
        "name": "Shift Arcus Vault",
        "symbol": "arcusUSD",
        "deployer": "0x2f27b874a61e9d1b6df15c6b6d66aab0101c863f",
        "block": 140126367,
        "ts": "2026-12-17T07:01:13.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x9025139cf057cb395c80b7da74204a402895a164",
        "name": "Panther Elixir",
        "symbol": "PELIXIR",
        "deployer": "0xc42b821f3a44f020ac4857d57573eba40833356c",
        "block": 140126304,
        "ts": "2026-12-17T07:01:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xaf335b0baad2b276364ff889edca347287940087",
        "name": "A Merry Christmas",
        "symbol": "AMC",
        "deployer": "0xb326902c4327d61e6c89e4944c3ef3d8a3194c0b",
        "block": 140126223,
        "ts": "2026-12-17T07:00:56.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xade6dbb56ea51c6f0cd7dbc61e4969c27baecccc",
        "name": "Gayhood",
        "symbol": "Gayhood",
        "deployer": "0xd9acd656a5f1b519c9e76a2a6092265a74186e58",
        "block": 140126185,
        "ts": "2026-12-17T07:00:52.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x02bec3ebb93ed971309f3382079840191f68743a",
        "name": "Quantum",
        "symbol": "QUANTUM",
        "deployer": "0x00b66f82d0129d10cace0ddd7e397b1304dc22da",
        "block": 140126080,
        "ts": "2026-12-17T07:00:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x634c55442ce67250597647b7b3555989fbc87777",
        "name": "Swarmed Mm",
        "symbol": "SWARMED",
        "deployer": "0x980b9bb5b3163638e0a35f8f26ff40547b16e2a9",
        "block": 140125752,
        "ts": "2026-12-17T07:00:05.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x12adab19ed59756ca4b071e8c0c1e77358a15f29",
        "name": "Pixel Grim",
        "symbol": "PGM",
        "deployer": "0x4052657c83bc26981f17767fe0aa3ccb4819cd9d",
        "block": 140125704,
        "ts": "2026-12-17T07:00:00.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xff7ca778a8dfb3df6b297589d5b16503af141e18",
        "name": "Anthropicllyinu",
        "symbol": "AIN",
        "deployer": "0xa14c7eede57e359a1d81a0406e5523e73d8c34cc",
        "block": 140125424,
        "ts": "2026-12-17T06:59:28.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x1609d544903e177f9ecec016499890cec9d61b24",
        "name": "Hermit Crabs",
        "symbol": "CRABS",
        "deployer": "0x73d30ba3dc4ffd17c28cc2d75d12e50df98f29cf",
        "block": 140124844,
        "ts": "2026-12-17T06:58:24.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x8b4ef7e84a683d17239bbf577a288ab42b047777",
        "name": "Souvenir Toy Drive",
        "symbol": "TOYS",
        "deployer": "0xd98135006522c901283b152783fc02ae3865b26e",
        "block": 140124838,
        "ts": "2026-12-17T06:58:23.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc4a7340658e134324be4f4bce4382c8c9c11197e",
        "name": "1nu",
        "symbol": "1nu",
        "deployer": "0x3b3db4e8f316801db690ee52d3ce7faa2f543b12",
        "block": 140124764,
        "ts": "2026-12-17T06:58:14.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0x117cc2133c37b721f49de2a7a74833232b3b4c0c",
        "name": "SPDR S&P 500 ETF Trust • Robinhood Token",
        "symbol": "SPY",
        "deployer": "0x5fba9f0fcb897d1a9ac3510c1b7943a1663c9fd1",
        "block": 140124670,
        "ts": "2026-12-17T06:58:02.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xb0cf02be71aee16b17f321604c831690455e7777",
        "name": "1nu",
        "symbol": "1NU",
        "deployer": "0xe26a8a93a803f6dcc9355da3beac69d733ddfd5d",
        "block": 140124473,
        "ts": "2026-12-17T06:57:40.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xf5fa3597a782e50e7dda821e8b3759188b8830cd",
        "name": "GLAZMEDADDY",
        "symbol": "GLAZDY",
        "deployer": "0xc50181eedbe3532dad3bf0699b92f2bf4ad4668d",
        "block": 140124132,
        "ts": "2026-12-17T06:56:57.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xfdad8b670088acd130c8fccac66f8b8def0ee016",
        "name": "Drop3333",
        "symbol": "Drop3333",
        "deployer": "0x51a71a71cb868f753fd527b82b5a44b7cab19bec",
        "block": 140124058,
        "ts": "2026-12-17T06:56:48.000Z",
        "ts_exact": true,
        "direct": false
      },
      {
        "address": "0xc7e2b0c8bcc4048b893b5c377a15a4b4656ffc33",
        "name": "Pixel Rainbow",
        "symbol": "Pixel",
        "deployer": "0x343280b832a77b88794be6e8119fb574b6d9a469",
        "block": 140123721,
        "ts": "2026-12-17T06:56:07.000Z",
        "ts_exact": true,
        "direct": true
      },
      {
        "address": "0x38f728351fd9565087a4ff0ad5049739e0ce235c",
        "name": "Monero",
        "symbol": "XMR",
        "deployer": "0x46149ac27e6aa417f3db65a7db08fba3c2204986",
        "block": 140123666,
        "ts": "2026-12-17T06:56:01.000Z",
        "ts_exact": true,
        "direct": false
      }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
