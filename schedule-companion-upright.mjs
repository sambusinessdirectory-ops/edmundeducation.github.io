// Generated from workers/eddy-mansion-assets/src/adventure.js by tools/build-portrait.mjs.

// src/adventure.js
import * as T3 from "./vendor/three/three.module.js";

// src/character.js
import * as T2 from "./vendor/three/three.module.js";
import { GLTFLoader as GLTFLoader2 } from "./vendor/three/loaders/GLTFLoader.js";

// src/friends.json
var friends_default = {
  cast: {
    Eddy: {
      name: "Eddy",
      model: {
        file: "d78566b4c6a9e372f65722a4fd3558c5020e65ada99cdbfbeed53526101d0482.bin",
        atlas: null,
        sha: "088d1fcd9b3ea006a192c15b7d25be395948104a74c381364a809ca5eedb32b3"
      },
      outfit: {
        file: "8858dc92a5defa80899a26a1a9751d7ea7bac56349b3430a5ad74e181c021c69.bin",
        atlas: "2ac3a98d611c84cfb3cdcb3131b62bade5b40425b0597eb80fceb5db6b35d9a1.bin",
        sha: "38de32ba0a54ad76f19708b011cd0a917c1c99bea0acde0b802194cf0e023ba4"
      },
      portrait: "934f3bda5741e76025dc44fdcd2e74b88c0c59b94867d332ab154abf28e26475.png",
      actions: "66a8520de761cbda91ca45ac97a0c0bc0cd2184eb21d3fc83be69de657afea58.bin"
    },
    Phoebe: {
      name: "Phoebe",
      model: {
        file: "481a3ee6002a658aa93be4f555b886cbb091b7d41c66a9ea85d932faa6ac1f8c.bin",
        atlas: null,
        sha: "7bec7fde93a642e203f4ef4618dc6070bde5751e1d3b3b84f1a0e4083b5fbbc2"
      },
      outfit: {
        file: "37c35a4340d8f9b082f02d86418b80f741cd216ac0cde9e3e17bbf3411343b7f.bin",
        atlas: "2ac3a98d611c84cfb3cdcb3131b62bade5b40425b0597eb80fceb5db6b35d9a1.bin",
        sha: "239b1a577657d94e7eef958d5bf225ac2fda0b7652a0d5ceffe8c9c0bbeba04c"
      },
      portrait: "04046993241619cfc23effae83f7fa489f11d10eb862def66cbd288493190171.png",
      actions: "1b4a93adb4bee403567037df280641a20af1c8271f4753aa43c5889cb4ac6996.bin"
    },
    Noir: {
      name: "Noir",
      model: {
        file: "c1dc56c9d890b14e1737618c4e516aaa4129a23beee5c354b04d0d7a4b1ab106.bin",
        atlas: null,
        sha: "4f8801d6675828563aeac143f98fd6482e0e563035bbb27e74d200fdad693539"
      },
      outfit: {
        file: "d5bbef87ce484371d182124104292d71cfbc5397fc577ca172a01166ec16711e.bin",
        atlas: "2ac3a98d611c84cfb3cdcb3131b62bade5b40425b0597eb80fceb5db6b35d9a1.bin",
        sha: "fc3ef93d5934be8fa740e8f5398b5ff85b090a359c6c4944ff724c281010cd9c"
      },
      portrait: "15d1eb77c6098a3f4239b4f766d5891d4365fd32d2d7d7617249d5a0fb19a190.png",
      actions: "be8a085c8b1b211c6a57b2e7638aaea6a4fdc58cbab9852383291a5855326181.bin",
      poses: "c6a31664b711bd2137e9209f6280e762a2af17821743ea0c100fd34e40bdf95f.bin"
    },
    Celeste: {
      name: "Celeste",
      model: {
        file: "3203b10b71ed735cd5f1a2882be94f21f203f95b5513cbbd72b635c42d246fef.bin",
        atlas: null,
        sha: "2ae14a6b69194124c63d3de519071d77913f8d6a9be46fba8feef2b216c24820"
      },
      outfit: {
        file: "4317a163bb80686a373b844c6fb9dfe5600645f8811e446482ff4ddee1d4fbbb.bin",
        atlas: "2ac3a98d611c84cfb3cdcb3131b62bade5b40425b0597eb80fceb5db6b35d9a1.bin",
        sha: "0822111fd5d8e73e7aae6f83d76505831a12748cd02602ce778e533e8264869b"
      },
      portrait: "8875403159934b5f079385049d30884c26ad3f40c331602f6813ec1ad50af292.png",
      actions: "b58793f6e96153c3d80b3ec3f9af191837c1df4425d4e3c9daf874e661d7e7dc.bin",
      poses: "020754271ab493a15caf7dcff0518a90262ddf754b4c9f6dd596a6d86a7c6ea7.bin"
    },
    Elsie: {
      name: "Elsie",
      model: {
        file: "b02ddf283dbdb07cbcf3c706dad15e7ff2cc74d8b91be1aabc83fed4de6a28a2.bin",
        atlas: null,
        sha: "5dea0f5718b2d8f6c9d65bf07457547f7231cfff89b7789cb8cedbc3d4ddf67f"
      },
      outfit: {
        file: "32f0d48b1a21960784c809962b1f23a1f49a9a307346416567ba2864f6296784.bin",
        atlas: "2ac3a98d611c84cfb3cdcb3131b62bade5b40425b0597eb80fceb5db6b35d9a1.bin",
        sha: "426e773b3f33ba931929cb4f730eeca52f067759f71d491e1be3d14e84b25d8e"
      },
      portrait: "8d3fe64bca4ba6fd423a25de415a07e1cbe91572581c63b0e914c9c067cdc966.png",
      actions: "721f9b52f9c7849f64948f79edf3badb5206ab3343f92052b05b9e5298ae7fcd.bin",
      poses: "e9b8c095ba0770b56cbb66acedef3adafa611bd15089e996ddf5837066552c4c.bin"
    }
  },
  finishes: {
    "069dccebe7d0.jpeg": "069dccebe7d0d85ad989a06f117a129cce7440f0cc9569c03c3e564250587adb.jpg",
    "0f15a1d3405a.jpeg": "0f15a1d3405ad7265a83caa036f4eb6bb7231bcd8a4695c4db74246816476224.jpg",
    "14a9bf1f79a2.jpeg": "14a9bf1f79a24ca523c9d2199bc9857087f5baa6a9d1f34ea8902626a3149777.jpg",
    "17f25fbd8ce3.png": "17f25fbd8ce39c141ffe37ae57580049886dc93b4b6174dcc0fd78da5a02e62c.png",
    "2a2cb209675e.jpeg": "2a2cb209675e8bbf98f08fc2e197965029f92df6636afcbf01bbd274463a56bf.jpg",
    "2a6a261ef8c9.jpeg": "2a6a261ef8c9a6be34c33aed1110d8cc4b9eda41e733130ee6b8d9c09c20571e.jpg",
    "2ddf8e185e79.jpeg": "2ddf8e185e79d6640978c41a50a8441c8ec58be4f38ecba417d055d1b5628335.jpg",
    "2f1814978c7b.jpeg": "2f1814978c7bad6bc992fd3068b59def0a3b87c70ff9a8d68c2d08e4743b0549.jpg",
    "43d14da8b8a0.jpeg": "43d14da8b8a0081f98c194f83b4d5b772290e397ebcda50602982755bc3431c2.jpg",
    "490af2b2b02b.jpeg": "490af2b2b02ba0bb927e7b969ffa3b4976d72cf7da5543a180a288fcfb4d8ccc.jpg",
    "62e3509f21ef.jpeg": "62e3509f21ef90deb70ccc2c2c75a96317000bc4cd84a02179c3d1d61c9da64c.jpg",
    "65aaf4c82de7.jpeg": "65aaf4c82de76f920204e8d29da2968e0e813945c228e5b7523e7f26b436e84a.jpg",
    "66a3b26f81fb.png": "66a3b26f81fb062f78d8605f6543c36b51000ea665a255fd13385a4d108a647d.png",
    "66c1735ac838.png": "66c1735ac838d7dd0cffef4e160810d5b8074ed464d05d8293a7286d5f75eae9.png",
    "788665b6207d.jpeg": "788665b6207d548c0d15da6c43e3025a42498f2ac8d3a872c6f7b05033e50193.jpg",
    "828a48e82f21.jpeg": "828a48e82f2174e8121fa5734dbbb0175c0a0fcdc270bc2acad4d6bea0d3d58d.jpg",
    "8692f6d8b207.png": "8692f6d8b2070edc48675db51c2a8631240b302cf89292150511d13567cf04e1.png",
    "8989d8258353.jpeg": "8989d825835334b867bb6807a1d43b2a10e2d7079ddd6f1b99ff022ace8881e7.jpg",
    "8c0446a6e60b.jpeg": "8c0446a6e60b574365e81dd9f298ab85df58ab77a07f4a461973b0059af3b6cc.jpg",
    "9bf8048b5679.jpeg": "9bf8048b5679e04ddfbd9738e3dc04725c42f9e094419b194ae62cc72c13d41c.jpg",
    "a04dc5cd5d37.png": "a04dc5cd5d375cbfb80a47950bea0c6d7639bb66f7417336a5a6818fbf24ab1e.png",
    "ab003f43568c.jpeg": "ab003f43568c1196af0397407fc4b0fc53a54e6bb07710957bf70817021f3a70.jpg",
    "b0205249fa90.jpeg": "b0205249fa90fd44b84c982ddc69efbeb1d93f5f1f1ea1ecdd2fc242e9755d7b.jpg",
    "bd331457c0a3.jpeg": "bd331457c0a35d7c6e7856e7f77cf00236f48d079e3ed26fbf1a86691b2c9aa4.jpg",
    "c712f5d81f69.jpeg": "c712f5d81f69b1f095bcfd7d6025f94f607fcb770e3c98aa2964b950bf1446f4.jpg",
    "c9bf00ee37c8.jpeg": "c9bf00ee37c8a1d753f6731d9799ea0c19115c014f81322562d38392d938897c.jpg",
    "cf5529a98d6f.jpeg": "cf5529a98d6fe0e0d26602d61ff96d7a47ada376e1ac36eef908c68c91e55f05.jpg",
    "d3fe056c48e1.jpeg": "d3fe056c48e135a613d1f0832d01ea6e1670d738172300cf48acc13ad66942df.jpg",
    "db8658fe07a2.jpeg": "db8658fe07a2a332d26ffd89e3d5fe88ccec33417f6ed932d73a511cd7da983c.jpg",
    "e301cd3dbf01.jpeg": "e301cd3dbf01c96c1082f648a764580cbae428ebc4ff7c7ba8dd5ab6ce382b28.jpg",
    "e4912f4842bf.jpeg": "e4912f4842bfa5f5e21f2c1050d62947c3f7b95959cd617496688f41f4b8570e.jpg",
    "ea4fc2622bbf.jpeg": "ea4fc2622bbf7b17997e1f9c01d1550be9912e490cbccba016d614990d517510.jpg",
    "fb5c93cea675.jpeg": "fb5c93cea6756f3d94bdf1735991e09eebeee62204466211e2d7d033ff583cbd.jpg"
  },
  icons: "4af77bd04d753bd2353967735516c312c1ba01e814857f2606082477299196cc.bin",
  assets: {
    "d78566b4c6a9e372f65722a4fd3558c5020e65ada99cdbfbeed53526101d0482.bin": 4491730,
    "2ac3a98d611c84cfb3cdcb3131b62bade5b40425b0597eb80fceb5db6b35d9a1.bin": 4177283,
    "8858dc92a5defa80899a26a1a9751d7ea7bac56349b3430a5ad74e181c021c69.bin": 2043337,
    "934f3bda5741e76025dc44fdcd2e74b88c0c59b94867d332ab154abf28e26475.png": 181448,
    "66a8520de761cbda91ca45ac97a0c0bc0cd2184eb21d3fc83be69de657afea58.bin": 633994,
    "481a3ee6002a658aa93be4f555b886cbb091b7d41c66a9ea85d932faa6ac1f8c.bin": 5819660,
    "37c35a4340d8f9b082f02d86418b80f741cd216ac0cde9e3e17bbf3411343b7f.bin": 2078258,
    "04046993241619cfc23effae83f7fa489f11d10eb862def66cbd288493190171.png": 197679,
    "1b4a93adb4bee403567037df280641a20af1c8271f4753aa43c5889cb4ac6996.bin": 671560,
    "c1dc56c9d890b14e1737618c4e516aaa4129a23beee5c354b04d0d7a4b1ab106.bin": 7947178,
    "d5bbef87ce484371d182124104292d71cfbc5397fc577ca172a01166ec16711e.bin": 2078244,
    "15d1eb77c6098a3f4239b4f766d5891d4365fd32d2d7d7617249d5a0fb19a190.png": 192889,
    "be8a085c8b1b211c6a57b2e7638aaea6a4fdc58cbab9852383291a5855326181.bin": 607961,
    "c6a31664b711bd2137e9209f6280e762a2af17821743ea0c100fd34e40bdf95f.bin": 32179,
    "3203b10b71ed735cd5f1a2882be94f21f203f95b5513cbbd72b635c42d246fef.bin": 10856968,
    "4317a163bb80686a373b844c6fb9dfe5600645f8811e446482ff4ddee1d4fbbb.bin": 2078254,
    "8875403159934b5f079385049d30884c26ad3f40c331602f6813ec1ad50af292.png": 223167,
    "b58793f6e96153c3d80b3ec3f9af191837c1df4425d4e3c9daf874e661d7e7dc.bin": 727987,
    "020754271ab493a15caf7dcff0518a90262ddf754b4c9f6dd596a6d86a7c6ea7.bin": 31279,
    "b02ddf283dbdb07cbcf3c706dad15e7ff2cc74d8b91be1aabc83fed4de6a28a2.bin": 11076944,
    "32f0d48b1a21960784c809962b1f23a1f49a9a307346416567ba2864f6296784.bin": 2078250,
    "8d3fe64bca4ba6fd423a25de415a07e1cbe91572581c63b0e914c9c067cdc966.png": 250096,
    "721f9b52f9c7849f64948f79edf3badb5206ab3343f92052b05b9e5298ae7fcd.bin": 772647,
    "e9b8c095ba0770b56cbb66acedef3adafa611bd15089e996ddf5837066552c4c.bin": 38298,
    "069dccebe7d0d85ad989a06f117a129cce7440f0cc9569c03c3e564250587adb.jpg": 216845,
    "0f15a1d3405ad7265a83caa036f4eb6bb7231bcd8a4695c4db74246816476224.jpg": 324925,
    "14a9bf1f79a24ca523c9d2199bc9857087f5baa6a9d1f34ea8902626a3149777.jpg": 557999,
    "17f25fbd8ce39c141ffe37ae57580049886dc93b4b6174dcc0fd78da5a02e62c.png": 762315,
    "2a2cb209675e8bbf98f08fc2e197965029f92df6636afcbf01bbd274463a56bf.jpg": 304396,
    "2a6a261ef8c9a6be34c33aed1110d8cc4b9eda41e733130ee6b8d9c09c20571e.jpg": 295321,
    "2ddf8e185e79d6640978c41a50a8441c8ec58be4f38ecba417d055d1b5628335.jpg": 299583,
    "2f1814978c7bad6bc992fd3068b59def0a3b87c70ff9a8d68c2d08e4743b0549.jpg": 535010,
    "43d14da8b8a0081f98c194f83b4d5b772290e397ebcda50602982755bc3431c2.jpg": 205729,
    "490af2b2b02ba0bb927e7b969ffa3b4976d72cf7da5543a180a288fcfb4d8ccc.jpg": 23646,
    "62e3509f21ef90deb70ccc2c2c75a96317000bc4cd84a02179c3d1d61c9da64c.jpg": 24944,
    "65aaf4c82de76f920204e8d29da2968e0e813945c228e5b7523e7f26b436e84a.jpg": 466595,
    "66a3b26f81fb062f78d8605f6543c36b51000ea665a255fd13385a4d108a647d.png": 1113969,
    "66c1735ac838d7dd0cffef4e160810d5b8074ed464d05d8293a7286d5f75eae9.png": 1033471,
    "788665b6207d548c0d15da6c43e3025a42498f2ac8d3a872c6f7b05033e50193.jpg": 639509,
    "828a48e82f2174e8121fa5734dbbb0175c0a0fcdc270bc2acad4d6bea0d3d58d.jpg": 25209,
    "8692f6d8b2070edc48675db51c2a8631240b302cf89292150511d13567cf04e1.png": 1371644,
    "8989d825835334b867bb6807a1d43b2a10e2d7079ddd6f1b99ff022ace8881e7.jpg": 438235,
    "8c0446a6e60b574365e81dd9f298ab85df58ab77a07f4a461973b0059af3b6cc.jpg": 25168,
    "9bf8048b5679e04ddfbd9738e3dc04725c42f9e094419b194ae62cc72c13d41c.jpg": 230271,
    "a04dc5cd5d375cbfb80a47950bea0c6d7639bb66f7417336a5a6818fbf24ab1e.png": 1508062,
    "ab003f43568c1196af0397407fc4b0fc53a54e6bb07710957bf70817021f3a70.jpg": 624698,
    "b0205249fa90fd44b84c982ddc69efbeb1d93f5f1f1ea1ecdd2fc242e9755d7b.jpg": 24980,
    "bd331457c0a35d7c6e7856e7f77cf00236f48d079e3ed26fbf1a86691b2c9aa4.jpg": 617559,
    "c712f5d81f69b1f095bcfd7d6025f94f607fcb770e3c98aa2964b950bf1446f4.jpg": 219207,
    "c9bf00ee37c8a1d753f6731d9799ea0c19115c014f81322562d38392d938897c.jpg": 216923,
    "cf5529a98d6fe0e0d26602d61ff96d7a47ada376e1ac36eef908c68c91e55f05.jpg": 287728,
    "d3fe056c48e135a613d1f0832d01ea6e1670d738172300cf48acc13ad66942df.jpg": 216132,
    "db8658fe07a2a332d26ffd89e3d5fe88ccec33417f6ed932d73a511cd7da983c.jpg": 288545,
    "e301cd3dbf01c96c1082f648a764580cbae428ebc4ff7c7ba8dd5ab6ce382b28.jpg": 25593,
    "e4912f4842bfa5f5e21f2c1050d62947c3f7b95959cd617496688f41f4b8570e.jpg": 25204,
    "ea4fc2622bbf7b17997e1f9c01d1550be9912e490cbccba016d614990d517510.jpg": 211186,
    "fb5c93cea6756f3d94bdf1735991e09eebeee62204466211e2d7d033ff583cbd.jpg": 306052,
    "4af77bd04d753bd2353967735516c312c1ba01e814857f2606082477299196cc.bin": 356176
  }
};

// node_modules/three/examples/jsm/libs/fflate.module.js
var u8 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u8([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]);
var fdeb = new u8([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]);
var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var freb = function(eb, start) {
  var b = new u16(31);
  for (var i2 = 0; i2 < 31; ++i2) {
    b[i2] = start += 1 << eb[i2 - 1];
  }
  var r = new i32(b[30]);
  for (var i2 = 1; i2 < 30; ++i2) {
    for (var j = b[i2]; j < b[i2 + 1]; ++j) {
      r[j] = j - b[i2] << 5 | i2;
    }
  }
  return { b, r };
};
var _a = freb(fleb, 2);
var fl = _a.b;
var revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
var revfd = _b.r;
var rev = new u16(32768);
for (i = 0; i < 32768; ++i) {
  x = (i & 43690) >> 1 | (i & 21845) << 1;
  x = (x & 52428) >> 2 | (x & 13107) << 2;
  x = (x & 61680) >> 4 | (x & 3855) << 4;
  rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var x;
var i;
var hMap = (function(cd, mb, r) {
  var s = cd.length;
  var i2 = 0;
  var l = new u16(mb);
  for (; i2 < s; ++i2) {
    if (cd[i2])
      ++l[cd[i2] - 1];
  }
  var le = new u16(mb);
  for (i2 = 1; i2 < mb; ++i2) {
    le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
  }
  var co;
  if (r) {
    co = new u16(1 << mb);
    var rvb = 15 - mb;
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        var sv = i2 << 4 | cd[i2];
        var r_1 = mb - cd[i2];
        var v = le[cd[i2] - 1]++ << r_1;
        for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
          co[rev[v] >> rvb] = sv;
        }
      }
    }
  } else {
    co = new u16(s);
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
      }
    }
  }
  return co;
});
var flt = new u8(288);
for (i = 0; i < 144; ++i)
  flt[i] = 8;
var i;
for (i = 144; i < 256; ++i)
  flt[i] = 9;
var i;
for (i = 256; i < 280; ++i)
  flt[i] = 7;
var i;
for (i = 280; i < 288; ++i)
  flt[i] = 8;
var i;
var fdt = new u8(32);
for (i = 0; i < 32; ++i)
  fdt[i] = 5;
var i;
var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
var max = function(a) {
  var m = a[0];
  for (var i2 = 1; i2 < a.length; ++i2) {
    if (a[i2] > m)
      m = a[i2];
  }
  return m;
};
var bits = function(d, p, m) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
};
var bits16 = function(d, p) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
};
var shft = function(p) {
  return (p + 7) / 8 | 0;
};
var slc = function(v, s, e) {
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v.length)
    e = v.length;
  return new u8(v.subarray(s, e));
};
var ec = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  "no callback",
  "invalid UTF-8 data",
  "extra field too long",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data"
  // determined by unknown compression method
];
var err = function(ind, msg, nt) {
  var e = new Error(msg || ec[ind]);
  e.code = ind;
  if (Error.captureStackTrace)
    Error.captureStackTrace(e, err);
  if (!nt)
    throw e;
  return e;
};
var inflt = function(dat, st, buf, dict) {
  var sl = dat.length, dl = dict ? dict.length : 0;
  if (!sl || st.f && !st.l)
    return buf || new u8(0);
  var noBuf = !buf;
  var resize = noBuf || st.i != 2;
  var noSt = st.i;
  if (noBuf)
    buf = new u8(sl * 3);
  var cbuf = function(l2) {
    var bl = buf.length;
    if (l2 > bl) {
      var nbuf = new u8(Math.max(bl * 2, l2));
      nbuf.set(buf);
      buf = nbuf;
    }
  };
  var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
  var tbts = sl * 8;
  do {
    if (!lm) {
      final = bits(dat, pos, 1);
      var type = bits(dat, pos + 1, 3);
      pos += 3;
      if (!type) {
        var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
        if (t > sl) {
          if (noSt)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + l);
        buf.set(dat.subarray(s, t), bt);
        st.b = bt += l, st.p = pos = t * 8, st.f = final;
        continue;
      } else if (type == 1)
        lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
      else if (type == 2) {
        var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
        var tl = hLit + bits(dat, pos + 5, 31) + 1;
        pos += 14;
        var ldt = new u8(tl);
        var clt = new u8(19);
        for (var i2 = 0; i2 < hcLen; ++i2) {
          clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
        }
        pos += hcLen * 3;
        var clb = max(clt), clbmsk = (1 << clb) - 1;
        var clm = hMap(clt, clb, 1);
        for (var i2 = 0; i2 < tl; ) {
          var r = clm[bits(dat, pos, clbmsk)];
          pos += r & 15;
          var s = r >> 4;
          if (s < 16) {
            ldt[i2++] = s;
          } else {
            var c = 0, n = 0;
            if (s == 16)
              n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1];
            else if (s == 17)
              n = 3 + bits(dat, pos, 7), pos += 3;
            else if (s == 18)
              n = 11 + bits(dat, pos, 127), pos += 7;
            while (n--)
              ldt[i2++] = c;
          }
        }
        var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
        lbt = max(lt);
        dbt = max(dt);
        lm = hMap(lt, lbt, 1);
        dm = hMap(dt, dbt, 1);
      } else
        err(1);
      if (pos > tbts) {
        if (noSt)
          err(0);
        break;
      }
    }
    if (resize)
      cbuf(bt + 131072);
    var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
    var lpos = pos;
    for (; ; lpos = pos) {
      var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
      pos += c & 15;
      if (pos > tbts) {
        if (noSt)
          err(0);
        break;
      }
      if (!c)
        err(2);
      if (sym < 256)
        buf[bt++] = sym;
      else if (sym == 256) {
        lpos = pos, lm = null;
        break;
      } else {
        var add = sym - 254;
        if (sym > 264) {
          var i2 = sym - 257, b = fleb[i2];
          add = bits(dat, pos, (1 << b) - 1) + fl[i2];
          pos += b;
        }
        var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
        if (!d)
          err(3);
        pos += d & 15;
        var dt = fd[dsym];
        if (dsym > 3) {
          var b = fdeb[dsym];
          dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
        }
        if (pos > tbts) {
          if (noSt)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + 131072);
        var end = bt + add;
        if (bt < dt) {
          var shift = dl - dt, dend = Math.min(dt, end);
          if (shift + bt < 0)
            err(3);
          for (; bt < dend; ++bt)
            buf[bt] = dict[shift + bt];
        }
        for (; bt < end; ++bt)
          buf[bt] = buf[bt - dt];
      }
    }
    st.l = lm, st.p = lpos, st.b = bt, st.f = final;
    if (lm)
      final = 1, st.m = lbt, st.d = dm, st.n = dbt;
  } while (!final);
  return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
};
var et = /* @__PURE__ */ new u8(0);
var gzs = function(d) {
  if (d[0] != 31 || d[1] != 139 || d[2] != 8)
    err(6, "invalid gzip data");
  var flg = d[3];
  var st = 10;
  if (flg & 4)
    st += (d[10] | d[11] << 8) + 2;
  for (var zs = (flg >> 3 & 1) + (flg >> 4 & 1); zs > 0; zs -= !d[st++])
    ;
  return st + (flg & 2);
};
var gzl = function(d) {
  var l = d.length;
  return (d[l - 4] | d[l - 3] << 8 | d[l - 2] << 16 | d[l - 1] << 24) >>> 0;
};
function gunzipSync(data, opts) {
  var st = gzs(data);
  if (st + 8 > data.length)
    err(6, "invalid gzip data");
  return inflt(data.subarray(st, -8), { i: 2 }, opts && opts.out || new u8(gzl(data)), opts && opts.dictionary);
}
var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
var tds = 0;
try {
  td.decode(et, { stream: true });
  tds = 1;
} catch (e) {
}

// src/vault.js
var host = "https://eddy-mansion-assets.edmundeducation.workers.dev";
var url = (file) => host + "/web/" + file;
var family = { ...friends_default, cast: Object.fromEntries(Object.entries(friends_default.cast).map(([name, actor]) => [name, { ...actor, portrait: url(actor.portrait) }])) };
var sha = async (b) => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", b)), (v) => v.toString(16).padStart(2, "0")).join("");
var check = async (b, file) => b.byteLength === friends_default.assets[file] && await sha(b) === file.split(".")[0];
async function resource(file, signal) {
  if (!Object.hasOwn(friends_default.assets, file)) throw Error("Unknown friend resource");
  const src = url(file);
  signal?.throwIfAborted();
  let cache;
  try {
    cache = await caches.open("edmund-friends-v1");
    const hit = await cache.match(src);
    if (hit) {
      const data = await hit.arrayBuffer();
      if (await check(data, file)) return data;
      await cache.delete(src);
    }
  } catch {
  }
  for (const route of [src, host + "/r2/web/" + file]) {
    let arm = function() {
      clearTimeout(timer);
      timer = setTimeout(stop, 2e4);
    };
    signal?.throwIfAborted();
    const abort = new AbortController(), stop = () => abort.abort();
    let timer;
    signal?.addEventListener("abort", stop, { once: true });
    try {
      arm();
      const res = await fetch(route, { signal: abort.signal, credentials: "omit", mode: "cors" });
      if (!res.ok) throw Error("Friend resource HTTP " + res.status);
      const reader = res.body.getReader(), data = new Uint8Array(friends_default.assets[file]);
      let offset = 0;
      for (; ; ) {
        const { done, value } = await reader.read();
        if (done) break;
        arm();
        data.set(value, offset);
        offset += value.length;
      }
      if (offset !== data.byteLength || !await check(data, file)) throw Error("Friend resource integrity error");
      cache?.put(src, new Response(data)).catch(() => {
      });
      return data.buffer;
    } catch (e) {
      if (signal?.aborted || route !== src) throw e;
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", stop);
    }
  }
}
async function inflate(file, signal) {
  const bytes = await resource(file, signal);
  signal?.throwIfAborted();
  if (!globalThis.DecompressionStream) return gunzipSync(new Uint8Array(bytes));
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}
async function readJSON(file, signal) {
  return JSON.parse(new TextDecoder().decode(await inflate(file, signal)));
}
async function readBinary(spec, signal) {
  const [bytes, atlas] = await Promise.all([inflate(spec.file, signal), spec.atlas && inflate(spec.atlas, signal)]);
  signal?.throwIfAborted();
  const end = bytes.indexOf(10);
  const { strides, images } = JSON.parse(new TextDecoder().decode(bytes.subarray(0, end)));
  const glb = bytes.slice(end + 1);
  for (const [offset, size, n] of strides) {
    let src = end + 1 + offset;
    for (let j = 0; j < n; j++) for (let i2 = j; i2 < size; i2 += n) glb[offset + i2] = bytes[src++];
  }
  let p = 0;
  for (const [offset, size] of images) {
    glb.set(atlas.subarray(p, p + size), offset);
    p += size;
  }
  if (await sha(glb) !== spec.sha) throw Error("Model reconstruction failed");
  return glb.buffer;
}

// src/collection.js
import * as T from "./vendor/three/three.module.js";
import { GLTFLoader } from "./vendor/three/loaders/GLTFLoader.js";

// src/finishes.json
var finishes_default = {
  Tie: {
    "Velvet Red": [
      {
        color: [
          0.4232676699860717,
          0.005181516702338386,
          0.016807375752887384
        ]
      },
      {
        color: [
          0.313218075789693,
          0.0038343223597304054,
          0.012437458057136664
        ]
      },
      {
        color: [
          0.43808203843558413,
          0.005362869786920229,
          0.01739563390423844
        ]
      }
    ],
    Black: [
      {
        color: [
          0.00972121732023785,
          0.00972121732023785,
          0.011612245179743885
        ]
      },
      {
        color: [
          0.0071937008169760085,
          0.0071937008169760085,
          0.008593061433010475
        ]
      },
      {
        color: [
          0.010061459926446173,
          0.010061459926446173,
          0.01201867376103492
        ]
      }
    ],
    "Burgundy Red": [
      {
        color: [
          0.1301364766903643,
          0.007499032043226175,
          0.02518685962736163
        ]
      },
      {
        color: [
          0.09630099275086958,
          0.00554928371198737,
          0.018638276124247607
        ]
      },
      {
        color: [
          0.13469125337452703,
          0.007761498164739091,
          0.026068399714319287
        ]
      }
    ],
    "Navy Blue": [
      {
        color: [
          0.006995410187265387,
          0.02315336617811041,
          0.07618538148130785
        ]
      },
      {
        color: [
          0.005176603538576386,
          0.017133490971801703,
          0.05637718229616781
        ]
      },
      {
        color: [
          0.007240249543819675,
          0.02396373399434427,
          0.07885186983315362
        ]
      }
    ],
    Orange: [
      {
        color: [
          0.6583748172794485,
          0.10702310297826761,
          0.008568125618069307
        ]
      },
      {
        color: [
          0.4871973647867919,
          0.07919709620391803,
          0.006340412957371287
        ]
      },
      {
        color: [
          0.6814179358842292,
          0.11076891158250697,
          0.008868010014701732
        ]
      }
    ]
  },
  Wizard: {
    "Midnight Blue": [
      {
        color: [
          1,
          1,
          1
        ],
        file: "0f15a1d3405a.jpeg"
      },
      {
        color: [
          1,
          1,
          1
        ],
        file: "9bf8048b5679.jpeg"
      },
      {
        color: [
          0.005181516520678997,
          0.015208514407277107,
          0.0423114113509655
        ]
      },
      {
        color: [
          0.006512090563774109,
          0.012286487966775894,
          0.027320891618728638
        ]
      },
      {
        color: [
          0.30946892499923706,
          0.19120168685913086,
          0.07036009430885315
        ]
      },
      {
        color: [
          1,
          1,
          1
        ],
        file: "490af2b2b02b.jpeg"
      },
      {
        color: [
          0.34191441535949707,
          0.13286831974983215,
          0.02955683507025242
        ]
      },
      {
        color: [
          0.009721217676997185,
          0.009134058840572834,
          0.01850022003054619
        ]
      },
      {
        color: [
          0.7991027235984802,
          0.4969329833984375,
          0.16513219475746155
        ]
      }
    ],
    "Burgundy Red": [
      {
        color: [
          1,
          1,
          1
        ],
        file: "db8658fe07a2.jpeg"
      },
      {
        color: [
          1,
          1,
          1
        ],
        file: "069dccebe7d0.jpeg"
      },
      {
        color: [
          0.03954623527673284,
          0.00972121732023785,
          0.018500220128379697
        ]
      },
      {
        color: [
          0.06124605423161761,
          0.010329823029626936,
          0.021219010376003555
        ]
      },
      {
        color: [
          0.41254261348390375,
          0.1946178304415758,
          0.1301364766903643
        ]
      },
      {
        color: [
          1,
          1,
          1
        ],
        file: "e4912f4842bf.jpeg"
      },
      {
        color: [
          0.23455058216100522,
          0.08865558628577294,
          0.06480326669290577
        ]
      },
      {
        color: [
          0.03189603307301153,
          0.010960094006488246,
          0.0202885630566524
        ]
      },
      {
        color: [
          0.7529422167760779,
          0.43415363617474895,
          0.2704977910130658
        ]
      }
    ],
    "Darker Navy Blue": [
      {
        color: [
          1,
          1,
          1
        ],
        file: "2a2cb209675e.jpeg"
      },
      {
        color: [
          1,
          1,
          1
        ],
        file: "ea4fc2622bbf.jpeg"
      },
      {
        color: [
          0.003346535763899161,
          0.005605391624202723,
          0.01599629336550963
        ]
      },
      {
        color: [
          0.005181516702338386,
          0.009134058702220787,
          0.024157632448504756
        ]
      },
      {
        color: [
          0.2195261997292692,
          0.30946892281750854,
          0.43415363617474895
        ]
      },
      {
        color: [
          1,
          1,
          1
        ],
        file: "62e3509f21ef.jpeg"
      },
      {
        color: [
          0.13286832155381798,
          0.17464740365558504,
          0.24620132670783548
        ]
      },
      {
        color: [
          0.007499032043226175,
          0.012286488356915872,
          0.027320891639074894
        ]
      },
      {
        color: [
          0.5906188409193369,
          0.7011018919329731,
          0.83879901174074
        ]
      }
    ],
    "Ghosty Gray": [
      {
        color: [
          1,
          1,
          1
        ],
        file: "cf5529a98d6f.jpeg"
      },
      {
        color: [
          1,
          1,
          1
        ],
        file: "43d14da8b8a0.jpeg"
      },
      {
        color: [
          0.06662593864377289,
          0.09989872824711389,
          0.1119324278369056
        ]
      },
      {
        color: [
          0.08650046203654976,
          0.12213877222960187,
          0.14126329114027164
        ]
      },
      {
        color: [
          0.4178850708481375,
          0.5209955732043543,
          0.5088813208549338
        ]
      },
      {
        color: [
          1,
          1,
          1
        ],
        file: "828a48e82f21.jpeg"
      },
      {
        color: [
          0.21223075741405523,
          0.3049873140698863,
          0.30946892281750854
        ]
      },
      {
        color: [
          0.0382043715953465,
          0.06124605423161761,
          0.07036009569659588
        ]
      },
      {
        color: [
          0.7454042095403874,
          0.8148465722161012,
          0.7758222183174236
        ]
      }
    ],
    "Magical Purple": [
      {
        color: [
          1,
          1,
          1
        ],
        file: "fb5c93cea675.jpeg"
      },
      {
        color: [
          1,
          1,
          1
        ],
        file: "c9bf00ee37c8.jpeg"
      },
      {
        color: [
          0.028426039504420793,
          0.008568125618069307,
          0.04817182422688942
        ]
      },
      {
        color: [
          0.03560131487502034,
          0.010329823029626936,
          0.07818742180518633
        ]
      },
      {
        color: [
          0.467783796112159,
          0.27467731206038465,
          0.1714411007328226
        ]
      },
      {
        color: [
          1,
          1,
          1
        ],
        file: "b0205249fa90.jpeg"
      },
      {
        color: [
          0.3005437944157765,
          0.1301364766903643,
          0.052860647023180246
        ]
      },
      {
        color: [
          0.03560131487502034,
          0.017641954488384078,
          0.03954623527673284
        ]
      },
      {
        color: [
          0.8713671191987972,
          0.6172065624196511,
          0.2831487404299921
        ]
      }
    ],
    "Mysterious Brown": [
      {
        color: [
          1,
          1,
          1
        ],
        file: "2a6a261ef8c9.jpeg"
      },
      {
        color: [
          1,
          1,
          1
        ],
        file: "d3fe056c48e1.jpeg"
      },
      {
        color: [
          0.028426039504420793,
          0.01599629336550963,
          0.012983032342173012
        ]
      },
      {
        color: [
          0.03688945040110004,
          0.016807375752887384,
          0.010960094006488246
        ]
      },
      {
        color: [
          0.31854677812509186,
          0.16826940018969075,
          0.07618538148130785
        ]
      },
      {
        color: [
          1,
          1,
          1
        ],
        file: "e301cd3dbf01.jpeg"
      },
      {
        color: [
          0.19120168274079138,
          0.08021982031446832,
          0.03560131487502034
        ]
      },
      {
        color: [
          0.021219010376003555,
          0.012286488356915872,
          0.00972121732023785
        ]
      },
      {
        color: [
          0.6307571363461468,
          0.39157247774972326,
          0.16826940018969075
        ]
      }
    ],
    "Red Moon": [
      {
        color: [
          1,
          1,
          1
        ],
        file: "2ddf8e185e79.jpeg"
      },
      {
        color: [
          1,
          1,
          1
        ],
        file: "c712f5d81f69.jpeg"
      },
      {
        color: [
          0.017641954488384078,
          0.004776953480693729,
          0.009134058702220787
        ]
      },
      {
        color: [
          0.09989872824711389,
          0.004776953480693729,
          0.011612245179743885
        ]
      },
      {
        color: [
          0.35153259950043936,
          0.01520851442291271,
          0.03189603307301153
        ]
      },
      {
        color: [
          1,
          1,
          1
        ],
        file: "8c0446a6e60b.jpeg"
      },
      {
        color: [
          0.09758734714186246,
          0.018500220128379697,
          0.02518685962736163
        ]
      },
      {
        color: [
          0.01599629336550963,
          0.004391442037410293,
          0.007499032043226175
        ]
      },
      {
        color: [
          0.5457244613701866,
          0.016807375752887384,
          0.03189603307301153
        ]
      }
    ]
  },
  Cape: {
    "Midnight Blue": [
      {
        color: [
          1,
          1,
          1
        ],
        file: "bd331457c0a3.jpeg"
      },
      {
        color: [
          0.005181516702338386,
          0.01520851442291271,
          0.042311410620809675
        ]
      },
      {
        color: [
          0.005181516702338386,
          0.013702083047289686,
          0.03688945040110004
        ]
      }
    ],
    "Burgundy Red": [
      {
        color: [
          1,
          1,
          1
        ],
        file: "14a9bf1f79a2.jpeg"
      },
      {
        color: [
          0.03954623527673284,
          0.00972121732023785,
          0.018500220128379697
        ]
      },
      {
        color: [
          0.06124605423161761,
          0.010329823029626936,
          0.021219010376003555
        ]
      }
    ],
    "Darker Navy Blue": [
      {
        color: [
          1,
          1,
          1
        ],
        file: "8989d8258353.jpeg"
      },
      {
        color: [
          0.003346535763899161,
          0.005605391624202723,
          0.01599629336550963
        ]
      },
      {
        color: [
          0.005181516702338386,
          0.009134058702220787,
          0.024157632448504756
        ]
      }
    ],
    "Ghosty Gray": [
      {
        color: [
          1,
          1,
          1
        ],
        file: "788665b6207d.jpeg"
      },
      {
        color: [
          0.06662593864377289,
          0.09989872824711389,
          0.1119324278369056
        ]
      },
      {
        color: [
          0.08650046203654976,
          0.12213877222960187,
          0.14126329114027164
        ]
      }
    ],
    "Magical Purple": [
      {
        color: [
          1,
          1,
          1
        ],
        file: "ab003f43568c.jpeg"
      },
      {
        color: [
          0.028426039504420793,
          0.008568125618069307,
          0.04817182422688942
        ]
      },
      {
        color: [
          0.03560131487502034,
          0.010329823029626936,
          0.07818742180518633
        ]
      }
    ],
    "Mysterious Brown": [
      {
        color: [
          1,
          1,
          1
        ],
        file: "2f1814978c7b.jpeg"
      },
      {
        color: [
          0.028426039504420793,
          0.01599629336550963,
          0.012983032342173012
        ]
      },
      {
        color: [
          0.03688945040110004,
          0.016807375752887384,
          0.010960094006488246
        ]
      }
    ],
    "Red Moon": [
      {
        color: [
          1,
          1,
          1
        ],
        file: "65aaf4c82de7.jpeg"
      },
      {
        color: [
          0.017641954488384078,
          0.004776953480693729,
          0.009134058702220787
        ]
      },
      {
        color: [
          0.09989872824711389,
          0.004776953480693729,
          0.011612245179743885
        ]
      }
    ]
  },
  Scarf: {
    Christmas: [
      {
        color: [
          1,
          1,
          1
        ],
        file: "17f25fbd8ce3.png"
      },
      {
        color: [
          0.3277781009674072,
          0.006512090563774109,
          0.014443843625485897
        ]
      },
      {
        color: [
          0.9046611785888672,
          0.7991027235984802,
          0.6514056324958801
        ]
      },
      {
        color: [
          0.007499032188206911,
          0.05951123684644699,
          0.02955683507025242
        ]
      }
    ],
    "Oat & Mist": [
      {
        color: [
          1,
          1,
          1
        ],
        file: "a04dc5cd5d37.png",
        mapping: {
          offset: [
            0,
            0.75
          ],
          scale: [
            1,
            0.25
          ]
        }
      },
      {
        color: [
          0.8796223968878317,
          0.8227857543962835,
          0.7156935005064807
        ]
      },
      {
        color: [
          0.8796223968878317,
          0.8227857543962835,
          0.7156935005064807
        ]
      },
      {
        color: [
          0.8796223968878317,
          0.8227857543962835,
          0.7156935005064807
        ]
      }
    ],
    "Plum & Lilac": [
      {
        color: [
          1,
          1,
          1
        ],
        file: "8692f6d8b207.png",
        mapping: {
          offset: [
            0,
            0.75
          ],
          scale: [
            1,
            0.25
          ]
        }
      },
      {
        color: [
          0.024157632448504756,
          0.007499032043226175,
          0.0595112381629812
        ]
      },
      {
        color: [
          0.024157632448504756,
          0.007499032043226175,
          0.0595112381629812
        ]
      },
      {
        color: [
          0.024157632448504756,
          0.007499032043226175,
          0.0595112381629812
        ]
      }
    ],
    "Black & Cream": [
      {
        color: [
          1,
          1,
          1
        ],
        file: "66a3b26f81fb.png",
        mapping: {
          offset: [
            0,
            0.75
          ],
          scale: [
            1,
            0.25
          ]
        }
      },
      {
        color: [
          0,
          0,
          0
        ]
      },
      {
        color: [
          0,
          0,
          0
        ]
      },
      {
        color: [
          0,
          0,
          0
        ]
      }
    ],
    "Midnight Navy": [
      {
        color: [
          1,
          1,
          1
        ],
        file: "66c1735ac838.png",
        mapping: {
          offset: [
            0,
            0.75
          ],
          scale: [
            1,
            0.25
          ]
        }
      },
      {
        color: [
          0,
          0,
          0
        ]
      },
      {
        color: [
          0,
          0,
          0
        ]
      },
      {
        color: [
          0,
          0,
          0
        ]
      }
    ]
  }
};

// src/settings.js
var memory = /* @__PURE__ */ new Map();
function recall(key, initial = null) {
  if (memory.has(key)) return memory.get(key);
  try {
    return JSON.parse(localStorage.getItem("family.v1." + key)) ?? initial;
  } catch {
    return initial;
  }
}
function remember(key, value) {
  memory.set(key, value);
  try {
    localStorage.setItem("family.v1." + key, JSON.stringify(value));
  } catch {
  }
}

// src/collection.js
var pieces = {
  Cowboy: ["Cowboy hat", "hat"],
  Wizard: ["Wizard hat", "hat"],
  Scarf: ["Christmas scarf", "neck"],
  Tie: ["Velvet bow tie", "neck"],
  Edmund: ["Edmund sweater", "knit"],
  Nordic: ["Christmas knit", "knit"],
  Santa: ["Santa & tree", "knit"],
  Cape: ["Wizard cape", "cape"]
};
var labels = {
  Applause: "Applause",
  TakeABow: "Take a bow",
  HypeCheer: "Hype cheer",
  VictoryJump: "Victory jump",
  HeartEyes: "Heart eyes",
  WinkStep: "Wink step",
  LaidBack: "Laid back",
  Sway: "Sway",
  Groove: "Groove",
  StarHop: "Star hop",
  ShuffleSpin: "Shuffle spin",
  DiscoStrut: "Disco strut",
  DiscoStrutPart1: "Disco \xB7 Part 1",
  DiscoStrutPart2: "Disco \xB7 Part 2"
};
var smooth = (t) => {
  t = T.MathUtils.clamp(t, 0, 1);
  return t * t * (3 - 2 * t);
};
function dress(pack, body, rig, profile, signal) {
  const key = pack.school ? null : "outfit." + profile.name;
  const saved = key ? recall(key) : null;
  const wardrobe = {}, color = {}, clothes = {}, maps = /* @__PURE__ */ new Map(), jobs = {}, fit = [], curl = [], hem = [];
  let batch = null, up = 0, disposed = false, pose = 0;
  const lifetime = new AbortController();
  const off = () => lifetime.abort();
  signal?.addEventListener("abort", off, { once: true });
  const arm = /* @__PURE__ */ new Map();
  rig.traverse((o) => {
    if (o.isBone) arm.set(o.name, o);
    for (const [k, i2] of Object.entries(o.morphTargetDictionary || {})) {
      if (/Under.?.?brim/i.test(k)) fit.push([o, i2]);
      if (k === "Tucked") curl.push([o, i2]);
    }
  });
  for (const [id, options] of Object.entries(finishes_default)) {
    const valid = Object.keys(options);
    color[id] = valid.includes(saved?.color?.[id]) ? saved.color[id] : valid[0];
  }
  if (Number.isInteger(saved?.pose) && saved.pose > 0 && saved.pose <= profile.options.length) pose = saved.pose;
  function save() {
    if (key) remember(key, { wardrobe: { ...saved?.wardrobe, ...wardrobe }, color: { ...color }, pose });
  }
  async function install() {
    const buf = await readBinary(profile.outfit, lifetime.signal);
    const { scene: model } = await new GLTFLoader().parseAsync(buf, "");
    if (disposed) {
      model.traverse((o) => {
        if (o.isMesh) {
          o.geometry.dispose();
          o.material.map?.dispose();
          o.material.dispose();
        }
      });
      return;
    }
    let skeleton;
    model.traverse((node) => {
      if (!node.isSkinnedMesh) return;
      const old = node.skeleton;
      if (!skeleton) {
        const bones = old.bones.map((b) => arm.get(b.name));
        if (bones.some((b) => !b)) throw Error("Wardrobe needs matching character rig");
        skeleton = new T.Skeleton(bones, old.boneInverses);
      }
      node.bind(skeleton, node.bindMatrix.clone());
      node.frustumCulled = false;
      node.material.side = T.DoubleSide;
      node.material.roughness = Math.max(0.5, node.material.roughness);
      if (node.material.map) node.material.map.anisotropy = 4;
    });
    for (const id of Object.keys(pieces)) {
      const mesh = clothes[id] = model.getObjectByName("Outfit_" + id);
      if (!mesh) throw Error("Missing " + id);
      mesh.visible = false;
    }
    const clasp = model.getObjectByName("Outfit_Collar");
    if (clasp) {
      clothes.Cape.add(clasp);
      clasp.visible = true;
    }
    clothes.Cape.traverse((o) => {
      if (o.morphTargetInfluences) hem.push(o.morphTargetInfluences);
    });
    body.add(model);
  }
  function prepare() {
    if (!batch) batch = install().catch((e) => {
      batch = null;
      throw e;
    });
    return batch;
  }
  async function fabric(file, mapping) {
    const bytes = await resource(pack.finishes[file], lifetime.signal);
    const url2 = URL.createObjectURL(new Blob([bytes], { type: file.endsWith(".png") ? "image/png" : "image/jpeg" }));
    try {
      const t = await new T.TextureLoader().loadAsync(url2);
      t.flipY = false;
      t.colorSpace = T.SRGBColorSpace;
      t.anisotropy = 4;
      t.wrapS = t.wrapT = T.RepeatWrapping;
      if (mapping?.offset) t.offset.fromArray(mapping.offset);
      if (mapping?.scale) t.repeat.fromArray(mapping.scale);
      return t;
    } finally {
      URL.revokeObjectURL(url2);
    }
  }
  async function apply(slot, id, hue, restore = false) {
    const stamp = jobs[slot] = /* @__PURE__ */ Symbol();
    if (id) {
      if (pieces[id]?.[1] !== slot) throw Error("Unrecognized garment");
      await prepare();
      if (disposed || jobs[slot] !== stamp) return;
      const shade = hue || color[id];
      const cfg = finishes_default[id]?.[shade], changes = [];
      if (finishes_default[id] && !cfg) throw Error("Unrecognized material");
      if (cfg) clothes[id].traverse((o) => {
        if (!o.isMesh) return;
        const mat = o.material, idx = Number(mat.name.split("_").pop());
        if (cfg[idx]) changes.push([mat, cfg[idx]]);
      });
      const ready = await Promise.all(changes.map(async ([mat, { file, color: color2, mapping }]) => {
        let map = mat.map;
        if (file) {
          if (!maps.has(file)) maps.set(file, fabric(file, mapping).catch((e) => {
            maps.delete(file);
            throw e;
          }));
          map = await maps.get(file);
        }
        return () => {
          mat.color.fromArray(color2);
          if (mat.map !== map) {
            mat.map = map;
            mat.needsUpdate = true;
          }
        };
      }));
      if (disposed || jobs[slot] !== stamp) return;
      ready.forEach((commit) => commit());
      if (shade) color[id] = shade;
    }
    wardrobe[slot] = id || "";
    for (const [k, m] of Object.entries(clothes)) if (pieces[k][1] === slot) m.visible = k === id;
    if (!restore) save();
  }
  const loading = Promise.all(Object.entries(saved?.wardrobe || {}).filter(([, id]) => id).map(([slot, id]) => apply(slot, id, null, true)));
  loading.catch(() => {
  });
  return {
    wardrobe,
    color,
    loading,
    apply,
    prepare,
    release() {
      disposed = true;
      off();
      signal?.removeEventListener("abort", off);
      for (const m of maps.values()) m.then((t) => t.dispose(), () => {
      });
    },
    get pose() {
      return pose;
    },
    set pose(value) {
      pose = value;
      save();
    },
    get idlePose() {
      return pose || (wardrobe.neck || wardrobe.knit || wardrobe.cape ? profile.open : profile.default);
    },
    toggle(id, name) {
      const slot = pieces[id][1];
      return apply(slot, wardrobe[slot] === id && !name ? "" : id, name);
    },
    clear() {
      for (const slot of ["hat", "knit", "neck", "cape"]) {
        jobs[slot] = /* @__PURE__ */ Symbol();
        wardrobe[slot] = "";
      }
      Object.values(clothes).forEach((m) => m.visible = false);
      save();
    },
    drape(hooves, points, dt, tuck) {
      const target = wardrobe.neck || wardrobe.knit || wardrobe.cape ? 1 : tuck;
      up = T.MathUtils.damp(up, target, 17, dt);
      for (const [o, j] of curl) o.morphTargetInfluences[j] = up;
      for (const [o, key2] of fit) o.morphTargetInfluences[key2] = wardrobe.hat ? 1 : 0;
      if (!wardrobe.cape) return;
      points.forEach((pt, i2) => {
        const j = hooves[i2].name.endsWith("L") ? 0 : 1;
        const raise = smooth((pt.z - 0.055) / 0.23) * 0.85 + smooth((pt.y - 0.165) / 0.17) * 0.3;
        for (const row of hem) row[j] = T.MathUtils.damp(row[j], Math.min(1, raise), dt > 0.1 ? 28 : 20, dt);
      });
    }
  };
}
function player(actions, rig) {
  const live = /* @__PURE__ */ new Map(), fx = [];
  let current = null;
  for (const id in labels) {
    const clip = actions[id];
    if (!clip) throw new Error("Missing motion " + id);
    clip.stop();
    clip.setLoop(T.LoopOnce, 1);
    clip.clampWhenFinished = true;
  }
  rig.traverse((o) => {
    if (o.name.startsWith("Effect_")) {
      const id = o.name.split("_")[1];
      o.visible = false;
      if (o.material) o.material.side = T.DoubleSide;
      fx.push([o, id]);
    }
  });
  function stop() {
    if (current) {
      current.exit = 0.19;
      current = null;
    }
  }
  function play(id) {
    if (!labels[id]) return;
    if (current?.id === id) {
      stop();
      return;
    }
    stop();
    const act = actions[id].reset().setEffectiveWeight(0).play();
    live.set(id, current = { id, act, duration: act.getClip().duration, age: 0, exit: null, amt: 0 });
  }
  return {
    play,
    stop,
    live,
    get current() {
      return current;
    },
    reset() {
      current = null;
      live.forEach((g) => g.act.stop());
      live.clear();
      fx.forEach(([o]) => o.visible = false);
    },
    tick(dt, moving) {
      if (moving) stop();
      let total = 0;
      for (const g of live.values()) {
        g.age += dt;
        if (g.exit !== null) {
          g.amt *= Math.max(0, 1 - dt / g.exit);
          g.exit -= dt;
        } else g.amt = smooth(g.age / 0.18) * smooth((g.duration - g.age) / 0.23);
        if (g.age >= g.duration || g.exit !== null && g.exit <= 0) {
          g.act.stop();
          live.delete(g.id);
          if (current === g) current = null;
        } else total += g.amt;
      }
      for (const g of live.values()) g.act.setEffectiveWeight(g.amt / Math.max(1, total));
      for (const [o, id] of fx) o.visible = (live.get(id)?.amt || 0) > 0.02;
      return Math.max(0, 1 - total);
    }
  };
}

// src/character.js
var profiles = {
  Eddy: {},
  Phoebe: {},
  Noir: { default: 2, open: 1, options: ["The Captain", "The Cool Protector", "The Natural Athlete", "The Gentleman", "The Trackside Ace", "The Quiet Guardian"] },
  Celeste: { default: 2, open: 3, options: ["The Gentle Lady", "Quiet Reassurance", "The Serene Companion", "The Thoughtful Mentor", "The Graceful Confidante", "The Welcoming Guardian"] },
  Elsie: { default: 7, open: 2, options: ["Come Join Me", "Little Miss Sunshine", "Can\u2019t Wait!", "The Social Butterfly", "Hey There!", "I\u2019ve Got an Idea!", "The Delighted Learner"] }
};
var scale = 1.09;
async function buildCharacter(pack, name, signal) {
  const profile = { rest: { 0: {} }, options: [], default: 0, open: 0, ...profiles[name], ...pack.cast[name] };
  const [bytes, poses] = await Promise.all([readBinary(profile.model, signal), profile.poses && readJSON(profile.poses, signal)]);
  if (poses) profile.rest = poses;
  signal?.throwIfAborted();
  const { scene: rig, animations } = await new GLTFLoader2().parseAsync(bytes, "");
  const body = new T2.Group();
  body.name = name;
  body.add(rig);
  body.scale.setScalar(scale);
  const mixer = new T2.AnimationMixer(rig), actions = {};
  for (const clip of animations) {
    const act = mixer.clipAction(clip).play();
    act.setEffectiveWeight(clip.name === "Idle" ? 1 : 0);
    actions[clip.name] = act;
  }
  const { Idle, Walk, Run } = actions;
  if (!Idle || !Walk || !Run) throw new Error(name + " animation library incomplete");
  const hooves = [];
  const lit = /* @__PURE__ */ new Set();
  rig.traverse((o) => {
    if (o.isSkinnedMesh) {
      o.frustumCulled = false;
      o.material.side = /Sapphire|Amber eyes|Amethyst|lash|brow|Brows|lid|[Ss]mile|Royal satin|^Ivory/.test(o.material.name) ? T2.DoubleSide : T2.FrontSide;
      o.material.roughness = Math.max(0.58, o.material.roughness);
      if (o.material.map) o.material.map.anisotropy = 4;
      const m = o.material;
      if (!lit.has(m)) {
        lit.add(m);
        if (/Chestnut/.test(m.name)) m.roughness = 0.82;
        if (/Charcoal/.test(m.name)) {
          m.roughness = 0.73;
          m.color.multiplyScalar(1.14);
        }
        if (/Ink and graphite/.test(m.name)) {
          m.roughness = 0.57;
          m.color.multiplyScalar(1.16);
        }
        if (/Polished silver/.test(m.name)) {
          m.roughness = 0.31;
          m.metalness = 0.48;
        }
        if (/silk/.test(m.name)) m.roughness = 0.63;
        if (/Royal satin/.test(m.name)) m.roughness = 0.41;
      }
    }
    if (o.isBone && o.name.startsWith("Hoof")) hooves.push(o);
  });
  const clothing = dress(pack, body, rig, profile, signal);
  const gestures = player(actions, rig);
  const stances = Object.entries(profile.rest).map(([k, bones]) => {
    const id = Number(k);
    const pose = { id, action: Idle, share: id === clothing.idlePose ? 1 : 0 };
    if (id !== profile.default) {
      let matches = 0;
      const tracks = Idle.getClip().tracks.map((t) => {
        const [key, kind] = t.name.split(".");
        if (kind !== "quaternion" || !bones[key]) return t;
        matches++;
        const points = bones[key];
        return new T2.QuaternionKeyframeTrack(t.name, points.map((v, i2) => i2 / 6), points.flat());
      });
      if (matches !== Object.keys(bones).length) throw new Error("Missing pose joints for " + name);
      pose.action = mixer.clipAction(new T2.AnimationClip("Rest " + k, 10, tracks)).play().setEffectiveWeight(0);
    }
    return pose;
  });
  function dispose() {
    gestures.reset();
    mixer.stopAllAction();
    mixer.uncacheRoot(rig);
    clothing.release();
    const resources = /* @__PURE__ */ new Set();
    body.traverse((o) => {
      if (!o.isMesh) return;
      resources.add(o.geometry);
      if (o.skeleton) resources.add(o.skeleton);
      const m = o.material;
      if (m) {
        resources.add(m);
        for (const v of Object.values(m)) if (v?.isTexture) resources.add(v);
      }
    });
    for (const a of resources) {
      a.dispose();
      if (a.isTexture) a.image?.close?.();
    }
  }
  if (signal?.aborted) {
    dispose();
    signal.throwIfAborted();
  }
  return { profile, body, gestures, clothing, hooves, mixer, actions, Idle, Walk, Run, stances, dispose };
}
function lighting(scene) {
  const sky = new T2.HemisphereLight(), key = new T2.DirectionalLight(), rim = new T2.DirectionalLight(), edge = new T2.DirectionalLight(15331071, 1.2);
  key.position.set(-3, 5, 4);
  rim.position.set(1, 2, -4);
  edge.position.set(3, 1.8, -1.4);
  scene.add(sky, key, rim, edge);
  function light(name) {
    const [top, bottom, ambient, front, power, back, glow] = name === "Eddy" ? [16774892, 16765614, 1.72, 16774111, 1.95, 16769722, 1.22] : name === "Phoebe" ? [16775665, 16769469, 1.84, 16774112, 1.96, 16769736, 1.17] : name === "Noir" ? [16776183, 14475260, 2.07, 16775149, 2.11, 16773094, 2.23] : [16776183, 14475260, 1.8, 16775149, 1.83, 16773094, 1.75];
    sky.color.set(top);
    sky.groundColor.set(bottom);
    sky.intensity = ambient;
    key.color.set(front);
    key.intensity = power;
    rim.color.set(back);
    rim.intensity = glow;
    edge.intensity = name === "Eddy" || name === "Phoebe" ? 0 : 1.2;
  }
  return light;
}

// src/adventure.js
var parts = { bow: "Tie", scarf: "Scarf", cowboy: "Cowboy", wizard: "Wizard", cape: "Cape" };
var knits = { "Edmund Navy": "Edmund", "Christmas Snowflake": "Nordic", "Santa and Tree": "Santa" };
var startYaw = -0.38;
function tailored(slot, choice) {
  const target = slot === "sweater" ? "knit" : slot;
  if (!choice) return [target, ""];
  const piece = choice.part === "edmund" ? knits[choice.material] : parts[choice.part];
  const hue = choice.part === "scarf" && choice.material === "Original Christmas" ? "Christmas" : choice.material;
  if (!piece) throw Error("Missing wardrobe option");
  return [target, piece, choice.part === "cowboy" || slot === "sweater" ? null : hue];
}
async function mountAdventure(host2, asset, student, signal, onFailure, mountControls) {
  const stage = host2.closest(".character-level-stage");
  const life = new AbortController(), active = life.signal;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const scene = new T3.Scene(), camera = new T3.OrthographicCamera(-1, 1, 1, -1, 0.01, 15);
  const turn = stage.querySelector("[data-eddy-turn]");
  let hero, renderer, observer, sizer, raf = 0, last = 0, visible = true, drag, spin, delay = 10, action = "Idle", height = 1.7, eye = 0.88;
  let yaw = startYaw, zoom = 1, reach = 1;
  function close() {
    if (active.aborted) return;
    life.abort();
    cancelAnimationFrame(raf);
    sizer?.disconnect();
    observer?.disconnect();
    if (turn) {
      turn.hidden = true;
      turn.setAttribute("aria-pressed", "false");
    }
    if (renderer) {
      renderer.domElement.remove();
      renderer.dispose();
      renderer.forceContextLoss();
    }
    hero?.dispose();
    for (const key of ["ready", "interactive", "playing", "neck", "hat", "cape", "sweater", "upright", "angle"]) delete host2.dataset[key];
  }
  if (signal.aborted) return;
  signal.addEventListener("abort", close, { once: true });
  try {
    let play = function(name) {
      if (!choices.includes(name)) return;
      if (gait) {
        gait.act.setEffectiveWeight(0);
        gait = null;
      }
      gestures.reset();
      if (name === "Run" || name === "Walk") {
        const act = actions[name].reset().play();
        gait = { act, age: 0, duration: act.getClip().duration * 3 };
      } else gestures.play(name);
      delay = 10;
      resume();
    }, turnTo = function(end, period) {
      drag = null;
      spin = { start: yaw, difference: end - yaw, t: 0, period };
      turn?.setAttribute("aria-pressed", "true");
      resume();
    }, stopTurn = function() {
      spin = null;
      turn?.setAttribute("aria-pressed", "false");
    }, front = function() {
      yaw = startYaw + Math.atan2(Math.sin(yaw - startYaw), Math.cos(yaw - startYaw));
      turnTo(startYaw, reduced.matches ? 0.01 : 0.32);
    }, frame = function(now) {
      raf = 0;
      if (active.aborted || document.hidden || !visible) return;
      const dt = last ? Math.min(0.095, (now - last) / 1e3) : 0.016;
      last = now;
      if (spin) {
        spin.t = Math.min(1, spin.t + dt / spin.period);
        yaw = spin.start + spin.difference * (0.5 - 0.5 * Math.cos(Math.PI * spin.t));
        if (spin.t === 1) stopTurn();
      }
      if (!gestures.current && !gait && !drag && !spin && !reduced.matches) {
        delay -= dt;
        if (delay <= 0) play(randoms[Math.floor(Math.random() * randoms.length)]);
      }
      let idle = gestures.tick(dt, false);
      if (gait) {
        gait.age += dt;
        const w = T3.MathUtils.smoothstep(Math.min(gait.age, gait.duration - gait.age), 0, 0.17);
        gait.act.setEffectiveWeight(w);
        idle = 1 - w;
        if (gait.age >= gait.duration) gait = null;
      }
      for (const pose of stances) {
        pose.share = T3.MathUtils.damp(pose.share, pose.id === clothing.idlePose ? 1 : 0, 14, dt);
        if (pose.action !== Idle) pose.action.time = Idle.time;
        pose.action.setEffectiveWeight(pose.share * idle);
      }
      mixer.update(dt);
      body.rotation.y = yaw;
      body.updateMatrixWorld(true);
      hooves.forEach((o, i2) => body.worldToLocal(o.getWorldPosition(local[i2])));
      clothing.drape(hooves, local, dt, 0);
      const next = gestures.current?.id || gait?.act.getClip().name || "Idle";
      const hat = clothing.wardrobe.hat;
      const pad = hat === "Wizard" ? 0.32 : hat === "Cowboy" ? 0.095 : 0;
      const bonus = ["VictoryJump", "StarHop", "HypeCheer", "ShuffleSpin"].includes(next) ? 0.17 : 0;
      zoom = T3.MathUtils.damp(zoom, 1 + pad + bonus, 16, dt);
      reach = T3.MathUtils.damp(reach, 1 + pad + bonus * 0.62, 16, dt);
      const half = height * 0.62 * zoom, side = half * Math.max(1, host2.clientWidth / Math.max(host2.clientHeight, 1));
      const center = eye + (reach - 1) * height * 0.45;
      camera.left = -side;
      camera.right = side;
      camera.top = half;
      camera.bottom = -half;
      camera.position.set(0, center + 0.42, 6);
      camera.lookAt(axis.set(0, center, 0));
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
      host2.dataset.ready = "";
      if (next !== action || !host2.dataset.playing) host2.dataset.playing = action = next;
      if (spin || drag || !host2.dataset.angle) host2.dataset.angle = String(Math.round(yaw * 180 / Math.PI));
      if (!reduced.matches || gait || gestures.current || spin || Math.abs(zoom - 1 - pad) > 1e-3 || stances.some((p) => p.share > 1e-3 && p.share < 0.999)) resume();
      else last = 0;
    }, resume = function() {
      if (!visible || document.hidden) {
        last = 0;
        return;
      }
      if (!raf && !active.aborted) raf = requestAnimationFrame(frame);
    }, size = function() {
      if (!host2.clientWidth || !host2.clientHeight) return;
      renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
      renderer.setSize(host2.clientWidth, host2.clientHeight, false);
      resume();
    };
    hero = await buildCharacter({ ...family, school: true }, asset.character, active);
    if (active.aborted) {
      hero.dispose();
      return;
    }
    const { body, gestures, hooves, clothing, stances, Idle, actions, mixer } = hero;
    lighting(scene)(asset.character);
    scene.add(body);
    renderer = new T3.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    renderer.setClearColor(0, 0);
    renderer.outputColorSpace = T3.SRGBColorSpace;
    const canvas = renderer.domElement;
    const on = (target, type, handler) => target.addEventListener(type, handler, { signal: active });
    on(canvas, "webglcontextlost", (e) => {
      e.preventDefault();
      close();
      onFailure(Error("3D context lost"));
    });
    canvas.setAttribute("aria-hidden", "true");
    canvas.title = "\u5DE6\u53F3\u62D6\u66F3\uFF0C360\xB0 \u6B23\u8CDE" + asset.character + "\u3002\u6309\u5169\u4E0B\u5373\u53EF\u56DE\u6B63\u3002";
    host2.append(canvas);
    host2.dataset.upright = asset.character;
    mixer.update(0);
    body.updateMatrixWorld(true);
    const box = new T3.Box3(), part = new T3.Box3();
    body.traverseVisible((o) => {
      if (!o.isSkinnedMesh || o.name.startsWith("Effect_")) return;
      o.computeBoundingBox();
      part.copy(o.boundingBox).applyMatrix4(o.matrixWorld);
      box.union(part);
    });
    if (!box.isEmpty()) {
      height = box.max.y - box.min.y;
      eye = box.min.y + height * 0.5;
    }
    const axis = new T3.Vector3(), local = hooves.map(() => new T3.Vector3());
    const choices = Object.keys(actions).filter((n) => n !== "Idle");
    const randoms = choices.filter((n) => !["Walk", "Run", "DiscoStrutPart1", "DiscoStrutPart2"].includes(n));
    let gait = null;
    if (turn) {
      turn.hidden = false;
      on(turn, "click", () => {
        if (spin) return front();
        if (reduced.matches) return turnTo(yaw + Math.PI / 2, 0.01);
        const distance = startYaw - yaw;
        const drift = Math.atan2(Math.sin(distance), Math.cos(distance));
        turnTo(yaw + Math.PI * 2 + drift, 3.9);
      });
      on(turn, "keydown", (e) => {
        if (e.key === "Home") {
          e.preventDefault();
          front();
        }
        if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
        e.preventDefault();
        turnTo(yaw + (e.key === "ArrowRight" ? 1 : -1) * Math.PI / 8, reduced.matches ? 0.01 : 0.18);
      });
    }
    on(canvas, "pointerdown", (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      stopTurn();
      drag = { x: e.clientX, start: yaw, id: e.pointerId };
      canvas.setPointerCapture(e.pointerId);
    });
    on(canvas, "pointermove", (e) => {
      if (e.pointerId !== drag?.id) return;
      yaw = drag.start + (e.clientX - drag.x) * Math.PI * 2 / Math.max(164, host2.clientWidth);
      resume();
    });
    on(canvas, "lostpointercapture", () => {
      drag = null;
    });
    on(canvas, "dblclick", front);
    async function equip(slot, choice) {
      await clothing.apply(...tailored(slot, choice));
      if (active.aborted) return;
      host2.dataset[slot] = choice?.id || "";
      resume();
    }
    sizer = new ResizeObserver(size);
    sizer.observe(host2);
    observer = new IntersectionObserver(([item]) => {
      visible = item.isIntersecting;
      resume();
    });
    observer.observe(host2);
    on(document, "visibilitychange", resume);
    on(reduced, "change", resume);
    mountControls(stage, { asset, student, clips: choices, play, equip, signal: active });
    host2.dataset.interactive = "";
    size();
  } catch (error) {
    close();
    if (!signal.aborted) throw error;
  }
}
export {
  mountAdventure,
  tailored
};
/*! Bundled license information:

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
