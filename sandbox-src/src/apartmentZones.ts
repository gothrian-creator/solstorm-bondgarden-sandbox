import type { Vec2 } from "./types";

export type ApartmentTier = 0 | 1 | 2 | 3;
export type AptSceneKey = "apt-2" | "apt-3" | "apt-corner" | "house-1" | "house-2" | "house-3" | "farm-1" | "farm-2" | "farm-3";
export type ApartmentZoneId = string;
export type ApartmentTierState = Record<string, ApartmentTier>;

export interface RoomPatchSpec {
  path: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface ApartmentZoneDef {
  id: ApartmentZoneId;
  shortLabel: string;
  label: string;
  icon: string;
  /** Highest upgrade tier for this zone (default 2 for apartments/houses, 1 or 3 for farms) */
  maxTier?: 1 | 2 | 3;
  tierNames: string[];
  /** Clickable / outline polygon in 1280x720 image coords */
  polygon: Vec2[];
  /** Label anchor point in 1280x720 image coords */
  labelPos: Vec2;
  /** Pre-aligned, feathered whole-room overlays for T1, T2, and optional T3 */
  t1Patch: RoomPatchSpec;
  t2Patch?: RoomPatchSpec;
  t3Patch?: RoomPatchSpec;
}

export const APT_2_ZONES: ApartmentZoneDef[] = [
  {
    "id": "apt-medical",
    "shortLabel": "Sjukvrå",
    "label": "Sjukvrå",
    "icon": "🩹",
    "tierNames": [
      "Bröte (Bas)",
      "Fältsäng & första hjälpen",
      "Utrustad sjukvrå"
    ],
    "polygon": [
      {
        "x": 288,
        "y": 82
      },
      {
        "x": 526,
        "y": 82
      },
      {
        "x": 488,
        "y": 302
      },
      {
        "x": 196,
        "y": 302
      },
      {
        "x": 176,
        "y": 212
      }
    ],
    "labelPos": {
      "x": 355,
      "y": 190
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-2/patches/medical-t1.webp",
      "x": 166,
      "y": 72,
      "w": 370,
      "h": 240
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-2/patches/medical-t2.webp",
      "x": 166,
      "y": 72,
      "w": 370,
      "h": 240
    }
  },
  {
    "id": "apt-radio",
    "shortLabel": "Radio",
    "label": "Radio",
    "icon": "📻",
    "tierNames": [
      "Bröte (Bas)",
      "Batteriradio & fältsäng",
      "Radiostation & säng"
    ],
    "polygon": [
      {
        "x": 526,
        "y": 82
      },
      {
        "x": 784,
        "y": 82
      },
      {
        "x": 808,
        "y": 302
      },
      {
        "x": 488,
        "y": 302
      }
    ],
    "labelPos": {
      "x": 650,
      "y": 190
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-2/patches/radio-t1.webp",
      "x": 478,
      "y": 72,
      "w": 340,
      "h": 240
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-2/patches/radio-t2.webp",
      "x": 478,
      "y": 72,
      "w": 340,
      "h": 240
    }
  },
  {
    "id": "apt-kitchen",
    "shortLabel": "Kök",
    "label": "Kök",
    "icon": "🍳",
    "tierNames": [
      "Bröte (Bas)",
      "Stormkök & hylla",
      "Riktigt kök & skafferi"
    ],
    "polygon": [
      {
        "x": 784,
        "y": 82
      },
      {
        "x": 1044,
        "y": 82
      },
      {
        "x": 1152,
        "y": 212
      },
      {
        "x": 1106,
        "y": 294
      },
      {
        "x": 996,
        "y": 302
      },
      {
        "x": 808,
        "y": 302
      }
    ],
    "labelPos": {
      "x": 935,
      "y": 190
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-2/patches/kitchen-t1.webp",
      "x": 774,
      "y": 72,
      "w": 388,
      "h": 240
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-2/patches/kitchen-t2.webp",
      "x": 774,
      "y": 72,
      "w": 388,
      "h": 240
    }
  },
  {
    "id": "apt-storage",
    "shortLabel": "Förråd",
    "label": "Förråd",
    "icon": "📦",
    "tierNames": [
      "Bröte (Bas)",
      "Trähyllor & lådor",
      "Fyllt förråd & frysbox"
    ],
    "polygon": [
      {
        "x": 496,
        "y": 304
      },
      {
        "x": 710,
        "y": 304
      },
      {
        "x": 710,
        "y": 486
      },
      {
        "x": 462,
        "y": 486
      },
      {
        "x": 462,
        "y": 324
      }
    ],
    "labelPos": {
      "x": 592,
      "y": 395
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-2/patches/storage-t1.webp",
      "x": 452,
      "y": 294,
      "w": 268,
      "h": 202
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-2/patches/storage-t2.webp",
      "x": 452,
      "y": 294,
      "w": 268,
      "h": 202
    }
  },
  {
    "id": "apt-bathroom",
    "shortLabel": "Badrum",
    "label": "Badrum",
    "icon": "🛁",
    "tierNames": [
      "Bröte (Bas)",
      "Tvättfat & vattenhinkar",
      "Badkar, handfat & kakel"
    ],
    "polygon": [
      {
        "x": 712,
        "y": 308
      },
      {
        "x": 958,
        "y": 308
      },
      {
        "x": 996,
        "y": 506
      },
      {
        "x": 712,
        "y": 506
      }
    ],
    "labelPos": {
      "x": 850,
      "y": 405
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-2/patches/bathroom-t1.webp",
      "x": 702,
      "y": 298,
      "w": 304,
      "h": 218
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-2/patches/bathroom-t2.webp",
      "x": 702,
      "y": 298,
      "w": 304,
      "h": 218
    }
  },
  {
    "id": "apt-crafting",
    "shortLabel": "Verkstad",
    "label": "Verkstad",
    "icon": "🔧",
    "tierNames": [
      "Bröte (Bas)",
      "Arbetsbänk & liggunderlag",
      "Verkstad & bänksäng"
    ],
    "polygon": [
      {
        "x": 456,
        "y": 488
      },
      {
        "x": 762,
        "y": 488
      },
      {
        "x": 782,
        "y": 668
      },
      {
        "x": 404,
        "y": 668
      }
    ],
    "labelPos": {
      "x": 592,
      "y": 578
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-2/patches/crafting-t1.webp",
      "x": 394,
      "y": 478,
      "w": 398,
      "h": 200
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-2/patches/crafting-t2.webp",
      "x": 394,
      "y": 478,
      "w": 398,
      "h": 200
    }
  },
  {
    "id": "apt-balcony",
    "shortLabel": "Balkong",
    "label": "Balkong",
    "icon": "🌱",
    "tierNames": [
      "Bröte (Bas)",
      "Regntunna & odlingslåda",
      "Odling, solpanel & elverk"
    ],
    "polygon": [
      {
        "x": 976,
        "y": 274
      },
      {
        "x": 1154,
        "y": 274
      },
      {
        "x": 1244,
        "y": 356
      },
      {
        "x": 1236,
        "y": 446
      },
      {
        "x": 1020,
        "y": 466
      },
      {
        "x": 968,
        "y": 352
      }
    ],
    "labelPos": {
      "x": 1105,
      "y": 370
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-2/patches/balcony-t1.webp",
      "x": 958,
      "y": 264,
      "w": 296,
      "h": 212
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-2/patches/balcony-t2.webp",
      "x": 958,
      "y": 264,
      "w": 296,
      "h": 212
    }
  }
];

export const APT_3_ZONES: ApartmentZoneDef[] = [
  {
    "id": "apt-bathroom",
    "shortLabel": "Badrum",
    "label": "Badrum",
    "icon": "🛁",
    "tierNames": [
      "Bröte (Bas)",
      "Tvättfat & vattenhinkar",
      "Badkar, handfat & kakel"
    ],
    "polygon": [
      {
        "x": 288,
        "y": 76
      },
      {
        "x": 506,
        "y": 76
      },
      {
        "x": 488,
        "y": 310
      },
      {
        "x": 286,
        "y": 310
      },
      {
        "x": 266,
        "y": 198
      }
    ],
    "labelPos": {
      "x": 388,
      "y": 205
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-3/patches/bathroom-t1.webp",
      "x": 256,
      "y": 66,
      "w": 260,
      "h": 254
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-3/patches/bathroom-t2.webp",
      "x": 256,
      "y": 66,
      "w": 260,
      "h": 254
    }
  },
  {
    "id": "apt-storage",
    "shortLabel": "Förråd",
    "label": "Förråd",
    "icon": "📦",
    "tierNames": [
      "Bröte (Bas)",
      "Trähyllor & lådor",
      "Fyllt förråd & frysbox"
    ],
    "polygon": [
      {
        "x": 508,
        "y": 76
      },
      {
        "x": 716,
        "y": 76
      },
      {
        "x": 726,
        "y": 310
      },
      {
        "x": 490,
        "y": 310
      }
    ],
    "labelPos": {
      "x": 610,
      "y": 205
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-3/patches/storage-t1.webp",
      "x": 480,
      "y": 66,
      "w": 256,
      "h": 254
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-3/patches/storage-t2.webp",
      "x": 480,
      "y": 66,
      "w": 256,
      "h": 254
    }
  },
  {
    "id": "apt-radio",
    "shortLabel": "Radio",
    "label": "Radio",
    "icon": "📻",
    "tierNames": [
      "Bröte (Bas)",
      "Batteriradio & fältsäng",
      "Radiostation & säng"
    ],
    "polygon": [
      {
        "x": 718,
        "y": 76
      },
      {
        "x": 948,
        "y": 76
      },
      {
        "x": 970,
        "y": 204
      },
      {
        "x": 952,
        "y": 310
      },
      {
        "x": 728,
        "y": 310
      }
    ],
    "labelPos": {
      "x": 842,
      "y": 205
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-3/patches/radio-t1.webp",
      "x": 708,
      "y": 66,
      "w": 272,
      "h": 254
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-3/patches/radio-t2.webp",
      "x": 708,
      "y": 66,
      "w": 272,
      "h": 254
    }
  },
  {
    "id": "apt-medical",
    "shortLabel": "Sjukvrå",
    "label": "Sjukvrå",
    "icon": "🩹",
    "tierNames": [
      "Bröte (Bas)",
      "Fältsäng & första hjälpen",
      "Utrustad sjukvrå"
    ],
    "polygon": [
      {
        "x": 258,
        "y": 346
      },
      {
        "x": 405,
        "y": 346
      },
      {
        "x": 412,
        "y": 318
      },
      {
        "x": 484,
        "y": 318
      },
      {
        "x": 462,
        "y": 576
      },
      {
        "x": 198,
        "y": 576
      }
    ],
    "labelPos": {
      "x": 340,
      "y": 468
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-3/patches/medical-t1.webp",
      "x": 188,
      "y": 308,
      "w": 306,
      "h": 278
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-3/patches/medical-t2.webp",
      "x": 188,
      "y": 308,
      "w": 306,
      "h": 278
    }
  },
  {
    "id": "apt-crafting",
    "shortLabel": "Verkstad",
    "label": "Verkstad",
    "icon": "🔧",
    "tierNames": [
      "Bröte (Bas)",
      "Arbetsbänk & liggunderlag",
      "Verkstad & bänksäng"
    ],
    "polygon": [
      {
        "x": 488,
        "y": 322
      },
      {
        "x": 584,
        "y": 322
      },
      {
        "x": 594,
        "y": 350
      },
      {
        "x": 722,
        "y": 350
      },
      {
        "x": 730,
        "y": 576
      },
      {
        "x": 468,
        "y": 576
      }
    ],
    "labelPos": {
      "x": 600,
      "y": 468
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-3/patches/crafting-t1.webp",
      "x": 458,
      "y": 312,
      "w": 282,
      "h": 274
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-3/patches/crafting-t2.webp",
      "x": 458,
      "y": 312,
      "w": 282,
      "h": 274
    }
  },
  {
    "id": "apt-kitchen",
    "shortLabel": "Kök",
    "label": "Kök",
    "icon": "🍳",
    "tierNames": [
      "Bröte (Bas)",
      "Stormkök & hylla",
      "Riktigt kök & skafferi"
    ],
    "polygon": [
      {
        "x": 726,
        "y": 342
      },
      {
        "x": 982,
        "y": 342
      },
      {
        "x": 1030,
        "y": 576
      },
      {
        "x": 736,
        "y": 576
      }
    ],
    "labelPos": {
      "x": 872,
      "y": 468
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-3/patches/kitchen-t1.webp",
      "x": 716,
      "y": 332,
      "w": 324,
      "h": 254
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-3/patches/kitchen-t2.webp",
      "x": 716,
      "y": 332,
      "w": 324,
      "h": 254
    }
  },
  {
    "id": "apt-balcony",
    "shortLabel": "Balkong",
    "label": "Balkong",
    "icon": "🌱",
    "tierNames": [
      "Bröte (Bas)",
      "Regntunna & odlingslåda",
      "Odling, solpanel & elverk"
    ],
    "polygon": [
      {
        "x": 956,
        "y": 54
      },
      {
        "x": 1074,
        "y": 54
      },
      {
        "x": 1220,
        "y": 530
      },
      {
        "x": 1206,
        "y": 602
      },
      {
        "x": 1036,
        "y": 602
      },
      {
        "x": 996,
        "y": 360
      },
      {
        "x": 1018,
        "y": 218
      },
      {
        "x": 976,
        "y": 196
      }
    ],
    "labelPos": {
      "x": 1095,
      "y": 385
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-3/patches/balcony-t1.webp",
      "x": 946,
      "y": 44,
      "w": 284,
      "h": 568
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-3/patches/balcony-t2.webp",
      "x": 946,
      "y": 44,
      "w": 284,
      "h": 568
    }
  }
];

export const APT_CORNER_ZONES: ApartmentZoneDef[] = [
  {
    "id": "apt-bathroom",
    "shortLabel": "Badrum",
    "label": "Badrum",
    "icon": "🛁",
    "tierNames": [
      "Bröte (Bas)",
      "Tvättfat & vattenhinkar",
      "Badkar, handfat & kakel"
    ],
    "polygon": [
      {
        "x": 298,
        "y": 82
      },
      {
        "x": 522,
        "y": 82
      },
      {
        "x": 495,
        "y": 300
      },
      {
        "x": 268,
        "y": 300
      },
      {
        "x": 258,
        "y": 170
      }
    ],
    "labelPos": {
      "x": 395,
      "y": 195
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-corner/patches/bathroom-t1.webp",
      "x": 248,
      "y": 72,
      "w": 284,
      "h": 238
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-corner/patches/bathroom-t2.webp",
      "x": 248,
      "y": 72,
      "w": 284,
      "h": 238
    }
  },
  {
    "id": "apt-storage",
    "shortLabel": "Förråd",
    "label": "Förråd",
    "icon": "📦",
    "tierNames": [
      "Bröte (Bas)",
      "Trähyllor & lådor",
      "Fyllt förråd & frysbox"
    ],
    "polygon": [
      {
        "x": 522,
        "y": 82
      },
      {
        "x": 756,
        "y": 82
      },
      {
        "x": 776,
        "y": 318
      },
      {
        "x": 495,
        "y": 318
      }
    ],
    "labelPos": {
      "x": 635,
      "y": 198
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-corner/patches/storage-t1.webp",
      "x": 485,
      "y": 72,
      "w": 301,
      "h": 256
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-corner/patches/storage-t2.webp",
      "x": 485,
      "y": 72,
      "w": 301,
      "h": 256
    }
  },
  {
    "id": "apt-kitchen",
    "shortLabel": "Kök",
    "label": "Kök",
    "icon": "🍳",
    "tierNames": [
      "Bröte (Bas)",
      "Stormkök & hylla",
      "Riktigt kök & skafferi"
    ],
    "polygon": [
      {
        "x": 756,
        "y": 82
      },
      {
        "x": 1012,
        "y": 82
      },
      {
        "x": 1072,
        "y": 195
      },
      {
        "x": 1032,
        "y": 318
      },
      {
        "x": 776,
        "y": 318
      }
    ],
    "labelPos": {
      "x": 900,
      "y": 198
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-corner/patches/kitchen-t1.webp",
      "x": 746,
      "y": 72,
      "w": 336,
      "h": 256
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-corner/patches/kitchen-t2.webp",
      "x": 746,
      "y": 72,
      "w": 336,
      "h": 256
    }
  },
  {
    "id": "apt-medical",
    "shortLabel": "Sjukvrå",
    "label": "Sjukvrå",
    "icon": "🩹",
    "tierNames": [
      "Bröte (Bas)",
      "Fältsäng & första hjälpen",
      "Utrustad sjukvrå"
    ],
    "polygon": [
      {
        "x": 182,
        "y": 376
      },
      {
        "x": 382,
        "y": 376
      },
      {
        "x": 384,
        "y": 332
      },
      {
        "x": 486,
        "y": 332
      },
      {
        "x": 486,
        "y": 438
      },
      {
        "x": 452,
        "y": 588
      },
      {
        "x": 144,
        "y": 588
      },
      {
        "x": 124,
        "y": 462
      }
    ],
    "labelPos": {
      "x": 300,
      "y": 485
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-corner/patches/medical-t1.webp",
      "x": 114,
      "y": 322,
      "w": 382,
      "h": 276
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-corner/patches/medical-t2.webp",
      "x": 114,
      "y": 322,
      "w": 382,
      "h": 276
    }
  },
  {
    "id": "apt-radio",
    "shortLabel": "Radio",
    "label": "Radio",
    "icon": "📻",
    "tierNames": [
      "Bröte (Bas)",
      "Batteriradio & fältsäng",
      "Radiostation & säng"
    ],
    "polygon": [
      {
        "x": 495,
        "y": 362
      },
      {
        "x": 762,
        "y": 362
      },
      {
        "x": 790,
        "y": 626
      },
      {
        "x": 464,
        "y": 626
      }
    ],
    "labelPos": {
      "x": 625,
      "y": 495
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-corner/patches/radio-t1.webp",
      "x": 454,
      "y": 352,
      "w": 346,
      "h": 284
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-corner/patches/radio-t2.webp",
      "x": 454,
      "y": 352,
      "w": 346,
      "h": 284
    }
  },
  {
    "id": "apt-crafting",
    "shortLabel": "Verkstad",
    "label": "Verkstad",
    "icon": "🔧",
    "tierNames": [
      "Bröte (Bas)",
      "Arbetsbänk & liggunderlag",
      "Verkstad & bänksäng"
    ],
    "polygon": [
      {
        "x": 768,
        "y": 358
      },
      {
        "x": 996,
        "y": 358
      },
      {
        "x": 1054,
        "y": 588
      },
      {
        "x": 794,
        "y": 588
      }
    ],
    "labelPos": {
      "x": 905,
      "y": 485
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-corner/patches/crafting-t1.webp",
      "x": 758,
      "y": 348,
      "w": 306,
      "h": 250
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-corner/patches/crafting-t2.webp",
      "x": 758,
      "y": 348,
      "w": 306,
      "h": 250
    }
  },
  {
    "id": "apt-balcony",
    "shortLabel": "Balkong",
    "label": "Balkong",
    "icon": "🌱",
    "tierNames": [
      "Bröte (Bas)",
      "Regntunna & odlingslåda",
      "Odling, solpanel & elverk"
    ],
    "polygon": [
      {
        "x": 1045,
        "y": 258
      },
      {
        "x": 1152,
        "y": 258
      },
      {
        "x": 1262,
        "y": 292
      },
      {
        "x": 1258,
        "y": 474
      },
      {
        "x": 1024,
        "y": 488
      },
      {
        "x": 1012,
        "y": 348
      }
    ],
    "labelPos": {
      "x": 1140,
      "y": 378
    },
    "t1Patch": {
      "path": "assets/bases/apt-25d-corner/patches/balcony-t1.webp",
      "x": 1002,
      "y": 248,
      "w": 270,
      "h": 250
    },
    "t2Patch": {
      "path": "assets/bases/apt-25d-corner/patches/balcony-t2.webp",
      "x": 1002,
      "y": 248,
      "w": 270,
      "h": 250
    }
  }
];

export const HOUSE_1_ZONES: ApartmentZoneDef[] = [
  {
    "id": "house1-bedroom",
    "shortLabel": "Sovrum",
    "label": "Sovrum",
    "icon": "🛏️",
    "tierNames": [
      "Bröte (Bas)",
      "Fältsängar & trasmatta",
      "Träsängar & lapptäcken"
    ],
    "polygon": [
      {
        "x": 184,
        "y": 52
      },
      {
        "x": 382,
        "y": 52
      },
      {
        "x": 358,
        "y": 276
      },
      {
        "x": 96,
        "y": 276
      }
    ],
    "labelPos": {
      "x": 235,
      "y": 168
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-1/patches/bedroom-t1.webp",
      "x": 86,
      "y": 42,
      "w": 306,
      "h": 244
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-1/patches/bedroom-t2.webp",
      "x": 86,
      "y": 42,
      "w": 306,
      "h": 244
    }
  },
  {
    "id": "house1-radio",
    "shortLabel": "Radio",
    "label": "Radio & Sjukvrå",
    "icon": "📻",
    "tierNames": [
      "Bröte (Bas)",
      "Batteriradio & första hjälpen",
      "Radiostation & sjukvrå"
    ],
    "polygon": [
      {
        "x": 386,
        "y": 52
      },
      {
        "x": 596,
        "y": 52
      },
      {
        "x": 596,
        "y": 274
      },
      {
        "x": 366,
        "y": 274
      }
    ],
    "labelPos": {
      "x": 485,
      "y": 165
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-1/patches/radio-t1.webp",
      "x": 358,
      "y": 42,
      "w": 248,
      "h": 242
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-1/patches/radio-t2.webp",
      "x": 358,
      "y": 42,
      "w": 248,
      "h": 242
    }
  },
  {
    "id": "house1-kitchen",
    "shortLabel": "Kök",
    "label": "Kök",
    "icon": "🍳",
    "tierNames": [
      "Bröte (Bas)",
      "Beredningsbord & hylla",
      "Riktigt kök & elspis"
    ],
    "polygon": [
      {
        "x": 604,
        "y": 52
      },
      {
        "x": 824,
        "y": 52
      },
      {
        "x": 866,
        "y": 224
      },
      {
        "x": 788,
        "y": 274
      },
      {
        "x": 604,
        "y": 274
      }
    ],
    "labelPos": {
      "x": 715,
      "y": 165
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-1/patches/kitchen-t1.webp",
      "x": 596,
      "y": 42,
      "w": 278,
      "h": 242
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-1/patches/kitchen-t2.webp",
      "x": 596,
      "y": 42,
      "w": 278,
      "h": 242
    }
  },
  {
    "id": "house1-crafting",
    "shortLabel": "Verkstad",
    "label": "Verkstad",
    "icon": "🔧",
    "tierNames": [
      "Bröte (Bas)",
      "Enkel arbetsbänk",
      "Snickarbänk & verktygstavla"
    ],
    "polygon": [
      {
        "x": 92,
        "y": 282
      },
      {
        "x": 334,
        "y": 282
      },
      {
        "x": 308,
        "y": 434
      },
      {
        "x": 24,
        "y": 434
      }
    ],
    "labelPos": {
      "x": 175,
      "y": 360
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-1/patches/crafting-t1.webp",
      "x": 18,
      "y": 274,
      "w": 324,
      "h": 168
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-1/patches/crafting-t2.webp",
      "x": 18,
      "y": 274,
      "w": 324,
      "h": 168
    }
  },
  {
    "id": "house1-storage",
    "shortLabel": "Förråd",
    "label": "Förråd",
    "icon": "📦",
    "tierNames": [
      "Bröte (Bas)",
      "Trähylla & lådor",
      "Fyllt förråd & frysbox"
    ],
    "polygon": [
      {
        "x": 406,
        "y": 268
      },
      {
        "x": 566,
        "y": 268
      },
      {
        "x": 560,
        "y": 450
      },
      {
        "x": 406,
        "y": 450
      }
    ],
    "labelPos": {
      "x": 486,
      "y": 365
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-1/patches/storage-t1.webp",
      "x": 398,
      "y": 260,
      "w": 176,
      "h": 198
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-1/patches/storage-t2.webp",
      "x": 398,
      "y": 260,
      "w": 176,
      "h": 198
    }
  },
  {
    "id": "house1-bathroom",
    "shortLabel": "Badrum",
    "label": "Badrum",
    "icon": "🛁",
    "tierNames": [
      "Bröte (Bas)",
      "Tvättfat & vattenhinkar",
      "Tassbadkar & handfat"
    ],
    "polygon": [
      {
        "x": 572,
        "y": 274
      },
      {
        "x": 766,
        "y": 274
      },
      {
        "x": 780,
        "y": 448
      },
      {
        "x": 566,
        "y": 448
      }
    ],
    "labelPos": {
      "x": 672,
      "y": 365
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-1/patches/bathroom-t1.webp",
      "x": 560,
      "y": 266,
      "w": 228,
      "h": 190
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-1/patches/bathroom-t2.webp",
      "x": 560,
      "y": 266,
      "w": 228,
      "h": 190
    }
  },
  {
    "id": "house1-outdoor-kitchen",
    "shortLabel": "Utekök",
    "label": "Utekök & Vatten",
    "icon": "🔥",
    "tierNames": [
      "Bröte (Bas)",
      "Vedspis & regntunna",
      "Utekök, vedbod & tunnor"
    ],
    "polygon": [
      {
        "x": 878,
        "y": 30
      },
      {
        "x": 1256,
        "y": 30
      },
      {
        "x": 1260,
        "y": 242
      },
      {
        "x": 882,
        "y": 242
      }
    ],
    "labelPos": {
      "x": 1055,
      "y": 145
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-1/patches/outdoor-kitchen-t1.webp",
      "x": 870,
      "y": 22,
      "w": 396,
      "h": 228
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-1/patches/outdoor-kitchen-t2.webp",
      "x": 870,
      "y": 22,
      "w": 396,
      "h": 228
    }
  },
  {
    "id": "house1-chicken-run",
    "shortLabel": "Hönsgård",
    "label": "Hönsgård",
    "icon": "🐔",
    "tierNames": [
      "Ogräs (Bas)",
      "Litet hönshus & nät",
      "Stor hönsgård & rött hönshus"
    ],
    "polygon": [
      {
        "x": 916,
        "y": 232
      },
      {
        "x": 1264,
        "y": 232
      },
      {
        "x": 1274,
        "y": 476
      },
      {
        "x": 924,
        "y": 476
      }
    ],
    "labelPos": {
      "x": 1095,
      "y": 355
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-1/patches/chicken-run-t1.webp",
      "x": 908,
      "y": 224,
      "w": 370,
      "h": 260
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-1/patches/chicken-run-t2.webp",
      "x": 908,
      "y": 224,
      "w": 370,
      "h": 260
    }
  },
  {
    "id": "house1-garden",
    "shortLabel": "Odling",
    "label": "Odling & Elverk",
    "icon": "🌱",
    "tierNames": [
      "Ogräs (Bas)",
      "Odlingslådor & vattning",
      "Odling, drivbänk, solpanel & elverk"
    ],
    "polygon": [
      {
        "x": 892,
        "y": 466
      },
      {
        "x": 1268,
        "y": 466
      },
      {
        "x": 1274,
        "y": 706
      },
      {
        "x": 892,
        "y": 706
      }
    ],
    "labelPos": {
      "x": 1085,
      "y": 585
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-1/patches/garden-t1.webp",
      "x": 884,
      "y": 458,
      "w": 394,
      "h": 256
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-1/patches/garden-t2.webp",
      "x": 884,
      "y": 458,
      "w": 394,
      "h": 256
    }
  }
];

export const HOUSE_2_ZONES: ApartmentZoneDef[] = [
  {
    "id": "house2-bedroom",
    "shortLabel": "Sovrum",
    "label": "Sovrum",
    "icon": "🛏️",
    "tierNames": [
      "Bröte (Bas)",
      "Fältsängar & trasmatta",
      "Träsängar & lapptäcken"
    ],
    "polygon": [
      {
        "x": 175,
        "y": 30
      },
      {
        "x": 499,
        "y": 30
      },
      {
        "x": 499,
        "y": 204
      },
      {
        "x": 175,
        "y": 204
      }
    ],
    "labelPos": {
      "x": 345,
      "y": 116
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-2/patches/bedroom-t1.webp",
      "x": 164,
      "y": 20,
      "w": 348,
      "h": 194
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-2/patches/bedroom-t2.webp",
      "x": 164,
      "y": 20,
      "w": 348,
      "h": 194
    }
  },
  {
    "id": "house2-kitchen",
    "shortLabel": "Kök",
    "label": "Kök",
    "icon": "🍳",
    "tierNames": [
      "Bröte (Bas)",
      "Beredningsbord & hylla",
      "Riktigt kök & elspis"
    ],
    "polygon": [
      {
        "x": 488,
        "y": 30
      },
      {
        "x": 797,
        "y": 30
      },
      {
        "x": 797,
        "y": 186
      },
      {
        "x": 488,
        "y": 186
      }
    ],
    "labelPos": {
      "x": 645,
      "y": 110
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-2/patches/kitchen-t1.webp",
      "x": 476,
      "y": 20,
      "w": 332,
      "h": 176
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-2/patches/kitchen-t2.webp",
      "x": 476,
      "y": 20,
      "w": 332,
      "h": 176
    }
  },
  {
    "id": "house2-radio",
    "shortLabel": "Radio",
    "label": "Radio & sjukvrå",
    "icon": "📻",
    "tierNames": [
      "Bröte (Bas)",
      "Batteriradio & första hjälpen",
      "Radiostation & sjukvrå"
    ],
    "polygon": [
      {
        "x": 796,
        "y": 30
      },
      {
        "x": 1118,
        "y": 30
      },
      {
        "x": 1118,
        "y": 186
      },
      {
        "x": 796,
        "y": 186
      }
    ],
    "labelPos": {
      "x": 949,
      "y": 110
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-2/patches/radio-t1.webp",
      "x": 784,
      "y": 20,
      "w": 346,
      "h": 176
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-2/patches/radio-t2.webp",
      "x": 784,
      "y": 20,
      "w": 346,
      "h": 176
    }
  },
  {
    "id": "house2-bathroom",
    "shortLabel": "Badrum",
    "label": "Badrum",
    "icon": "🛁",
    "tierNames": [
      "Bröte (Bas)",
      "Tvättfat & vattenhinkar",
      "Tassbadkar & handfat"
    ],
    "polygon": [
      {
        "x": 122,
        "y": 214
      },
      {
        "x": 333,
        "y": 214
      },
      {
        "x": 333,
        "y": 330
      },
      {
        "x": 122,
        "y": 330
      }
    ],
    "labelPos": {
      "x": 236,
      "y": 275
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-2/patches/bathroom-t1.webp",
      "x": 108,
      "y": 204,
      "w": 236,
      "h": 136
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-2/patches/bathroom-t2.webp",
      "x": 108,
      "y": 204,
      "w": 236,
      "h": 136
    }
  },
  {
    "id": "house2-storage",
    "shortLabel": "Förråd",
    "label": "Förråd",
    "icon": "📦",
    "tierNames": [
      "Bröte (Bas)",
      "Trälådor & kartonger",
      "Fyllt förråd & frysbox"
    ],
    "polygon": [
      {
        "x": 64,
        "y": 348
      },
      {
        "x": 320,
        "y": 348
      },
      {
        "x": 320,
        "y": 450
      },
      {
        "x": 64,
        "y": 450
      }
    ],
    "labelPos": {
      "x": 201,
      "y": 400
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-2/patches/storage-t1.webp",
      "x": 50,
      "y": 338,
      "w": 280,
      "h": 122
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-2/patches/storage-t2.webp",
      "x": 50,
      "y": 338,
      "w": 280,
      "h": 122
    }
  },
  {
    "id": "house2-crafting",
    "shortLabel": "Verkstad",
    "label": "Verkstad",
    "icon": "🔧",
    "tierNames": [
      "Bröte (Bas)",
      "Enkel arbetsbänk",
      "Snickarbänk & verktygstavla"
    ],
    "polygon": [
      {
        "x": 28,
        "y": 472
      },
      {
        "x": 266,
        "y": 472
      },
      {
        "x": 266,
        "y": 572
      },
      {
        "x": 28,
        "y": 572
      }
    ],
    "labelPos": {
      "x": 150,
      "y": 522
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-2/patches/crafting-t1.webp",
      "x": 16,
      "y": 462,
      "w": 260,
      "h": 120
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-2/patches/crafting-t2.webp",
      "x": 16,
      "y": 462,
      "w": 260,
      "h": 120
    }
  },
  {
    "id": "house2-outdoor-kitchen",
    "shortLabel": "Utekök",
    "label": "Utekök",
    "icon": "🔥",
    "tierNames": [
      "Stenläggning (Bas)",
      "Vedspis & regntunna",
      "Utekök, vedförråd & tunnor"
    ],
    "polygon": [
      {
        "x": 473,
        "y": 182
      },
      {
        "x": 920,
        "y": 182
      },
      {
        "x": 920,
        "y": 353
      },
      {
        "x": 473,
        "y": 353
      }
    ],
    "labelPos": {
      "x": 719,
      "y": 281
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-2/patches/outdoor-kitchen-t1.webp",
      "x": 462,
      "y": 172,
      "w": 468,
      "h": 191
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-2/patches/outdoor-kitchen-t2.webp",
      "x": 462,
      "y": 172,
      "w": 468,
      "h": 191
    }
  },
  {
    "id": "house2-garden",
    "shortLabel": "Odling",
    "label": "Odling & elverk",
    "icon": "🌱",
    "tierNames": [
      "Ogräs & grus (Bas)",
      "Två odlingsbäddar",
      "Odlingslådor, solpanel & elverk"
    ],
    "polygon": [
      {
        "x": 488,
        "y": 347
      },
      {
        "x": 922,
        "y": 347
      },
      {
        "x": 922,
        "y": 558
      },
      {
        "x": 488,
        "y": 558
      }
    ],
    "labelPos": {
      "x": 703,
      "y": 453
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-2/patches/garden-t1.webp",
      "x": 477,
      "y": 337,
      "w": 456,
      "h": 231
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-2/patches/garden-t2.webp",
      "x": 477,
      "y": 337,
      "w": 456,
      "h": 231
    }
  },
  {
    "id": "house2-chicken-run",
    "shortLabel": "Hönsgård",
    "label": "Hönsgård",
    "icon": "🐔",
    "tierNames": [
      "Gräshörn (Bas)",
      "Litet hönshus & nät",
      "Hönshus & stor hönsgård"
    ],
    "polygon": [
      {
        "x": 916,
        "y": 218
      },
      {
        "x": 1243,
        "y": 218
      },
      {
        "x": 1243,
        "y": 557
      },
      {
        "x": 916,
        "y": 557
      }
    ],
    "labelPos": {
      "x": 1077,
      "y": 387
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-2/patches/chicken-run-t1.webp",
      "x": 906,
      "y": 208,
      "w": 347,
      "h": 360
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-2/patches/chicken-run-t2.webp",
      "x": 906,
      "y": 208,
      "w": 347,
      "h": 360
    }
  }
];

export const HOUSE_3_ZONES: ApartmentZoneDef[] = [
  {
    "id": "house3-kitchen",
    "shortLabel": "Kök",
    "label": "Kök",
    "icon": "🍳",
    "tierNames": [
      "Bröte (Bas)",
      "Stormkök & bänk",
      "Torpkök & skafferi"
    ],
    "polygon": [
      {
        "x": 320,
        "y": 180
      },
      {
        "x": 562,
        "y": 180
      },
      {
        "x": 516,
        "y": 366
      },
      {
        "x": 236,
        "y": 355
      }
    ],
    "labelPos": {
      "x": 395,
      "y": 278
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-3/patches/kitchen-t1.webp",
      "x": 226,
      "y": 170,
      "w": 346,
      "h": 206
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-3/patches/kitchen-t2.webp",
      "x": 226,
      "y": 170,
      "w": 346,
      "h": 206
    }
  },
  {
    "id": "house3-storage",
    "shortLabel": "Förråd",
    "label": "Förråd",
    "icon": "📦",
    "tierNames": [
      "Bröte (Bas)",
      "Trälådor & säckar",
      "Fyllt skafferi & frysbox"
    ],
    "polygon": [
      {
        "x": 234,
        "y": 355
      },
      {
        "x": 462,
        "y": 355
      },
      {
        "x": 456,
        "y": 510
      },
      {
        "x": 160,
        "y": 506
      }
    ],
    "labelPos": {
      "x": 315,
      "y": 432
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-3/patches/storage-t1.webp",
      "x": 150,
      "y": 345,
      "w": 322,
      "h": 175
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-3/patches/storage-t2.webp",
      "x": 150,
      "y": 345,
      "w": 322,
      "h": 175
    }
  },
  {
    "id": "house3-radio",
    "shortLabel": "Radio",
    "label": "Radio & Sjukvrå",
    "icon": "📻",
    "tierNames": [
      "Bröte (Bas)",
      "Batteriradio & förband",
      "Radiostation & sjukvrå"
    ],
    "polygon": [
      {
        "x": 568,
        "y": 180
      },
      {
        "x": 798,
        "y": 180
      },
      {
        "x": 815,
        "y": 376
      },
      {
        "x": 530,
        "y": 376
      }
    ],
    "labelPos": {
      "x": 668,
      "y": 285
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-3/patches/radio-t1.webp",
      "x": 520,
      "y": 170,
      "w": 305,
      "h": 216
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-3/patches/radio-t2.webp",
      "x": 520,
      "y": 170,
      "w": 305,
      "h": 216
    }
  },
  {
    "id": "house3-bathroom",
    "shortLabel": "Badrum",
    "label": "Badrum",
    "icon": "🛁",
    "tierNames": [
      "Bröte (Bas)",
      "Tvättfat & vattenhinkar",
      "Tassbadkar, handfat & kakel"
    ],
    "polygon": [
      {
        "x": 695,
        "y": 378
      },
      {
        "x": 835,
        "y": 378
      },
      {
        "x": 895,
        "y": 448
      },
      {
        "x": 906,
        "y": 600
      },
      {
        "x": 695,
        "y": 596
      }
    ],
    "labelPos": {
      "x": 800,
      "y": 505
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-3/patches/bathroom-t1.webp",
      "x": 685,
      "y": 368,
      "w": 231,
      "h": 242
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-3/patches/bathroom-t2.webp",
      "x": 685,
      "y": 368,
      "w": 231,
      "h": 242
    }
  },
  {
    "id": "house3-bedroom",
    "shortLabel": "Sovrum",
    "label": "Sovrum",
    "icon": "🛏️",
    "tierNames": [
      "Bröte (Bas)",
      "Fältsäng & filtar",
      "Träsängar & trasmattor"
    ],
    "polygon": [
      {
        "x": 798,
        "y": 180
      },
      {
        "x": 1056,
        "y": 180
      },
      {
        "x": 1130,
        "y": 370
      },
      {
        "x": 820,
        "y": 370
      }
    ],
    "labelPos": {
      "x": 965,
      "y": 278
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-3/patches/bedroom-t1.webp",
      "x": 788,
      "y": 170,
      "w": 352,
      "h": 210
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-3/patches/bedroom-t2.webp",
      "x": 788,
      "y": 170,
      "w": 352,
      "h": 210
    }
  },
  {
    "id": "house3-crafting",
    "shortLabel": "Verkstad",
    "label": "Verkstad",
    "icon": "🔧",
    "tierNames": [
      "Bröte (Bas)",
      "Enkel arbetsbänk",
      "Snickarbänk & verktygstavla"
    ],
    "polygon": [
      {
        "x": 892,
        "y": 370
      },
      {
        "x": 1130,
        "y": 370
      },
      {
        "x": 1192,
        "y": 540
      },
      {
        "x": 906,
        "y": 540
      }
    ],
    "labelPos": {
      "x": 1035,
      "y": 455
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-3/patches/crafting-t1.webp",
      "x": 882,
      "y": 360,
      "w": 320,
      "h": 190
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-3/patches/crafting-t2.webp",
      "x": 882,
      "y": 360,
      "w": 320,
      "h": 190
    }
  },
  {
    "id": "house3-outdoor-kitchen",
    "shortLabel": "Utekök",
    "label": "Utekök",
    "icon": "🔥",
    "tierNames": [
      "Stenläggning (Bas)",
      "Vedspis & regntunna",
      "Takat utekök & vedförråd"
    ],
    "polygon": [
      {
        "x": 90,
        "y": 0
      },
      {
        "x": 445,
        "y": 0
      },
      {
        "x": 445,
        "y": 178
      },
      {
        "x": 90,
        "y": 178
      }
    ],
    "labelPos": {
      "x": 265,
      "y": 92
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-3/patches/outdoor-kitchen-t1.webp",
      "x": 80,
      "y": 0,
      "w": 375,
      "h": 188
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-3/patches/outdoor-kitchen-t2.webp",
      "x": 80,
      "y": 0,
      "w": 375,
      "h": 188
    }
  },
  {
    "id": "house3-garden",
    "shortLabel": "Odling",
    "label": "Odling & Elverk",
    "icon": "🌱",
    "tierNames": [
      "Ogräs & grus (Bas)",
      "Två odlingsbäddar",
      "Odlingslådor, solpanel & elverk"
    ],
    "polygon": [
      {
        "x": 445,
        "y": 4
      },
      {
        "x": 798,
        "y": 4
      },
      {
        "x": 798,
        "y": 178
      },
      {
        "x": 445,
        "y": 178
      }
    ],
    "labelPos": {
      "x": 625,
      "y": 95
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-3/patches/garden-t1.webp",
      "x": 435,
      "y": 0,
      "w": 373,
      "h": 188
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-3/patches/garden-t2.webp",
      "x": 435,
      "y": 0,
      "w": 373,
      "h": 188
    }
  },
  {
    "id": "house3-chicken-run",
    "shortLabel": "Hönsgård",
    "label": "Hönsgård",
    "icon": "🐔",
    "tierNames": [
      "Ängshörn (Bas)",
      "Litet hönshus",
      "Falurött hönshus & hönsgård"
    ],
    "polygon": [
      {
        "x": 798,
        "y": 0
      },
      {
        "x": 1145,
        "y": 0
      },
      {
        "x": 1145,
        "y": 185
      },
      {
        "x": 798,
        "y": 185
      }
    ],
    "labelPos": {
      "x": 965,
      "y": 95
    },
    "t1Patch": {
      "path": "assets/bases/house-25d-3/patches/chicken-run-t1.webp",
      "x": 788,
      "y": 0,
      "w": 367,
      "h": 195
    },
    "t2Patch": {
      "path": "assets/bases/house-25d-3/patches/chicken-run-t2.webp",
      "x": 788,
      "y": 0,
      "w": 367,
      "h": 195
    }
  }
];

export const FARM_1_ZONES: ApartmentZoneDef[] = [
  {
    "id": "farm1-bedroom",
    "shortLabel": "Sovrum",
    "label": "Sovrum",
    "icon": "🛏️",
    "maxTier": 3,
    "tierNames": [
      "Bröte (Bas)",
      "Enkel träsäng & trasmatta",
      "Lapptäcke & nattduksbord",
      "Ombonat sovrum & oljelampa"
    ],
    "polygon": [
      {
        "x": 195,
        "y": 34
      },
      {
        "x": 374,
        "y": 34
      },
      {
        "x": 354,
        "y": 222
      },
      {
        "x": 128,
        "y": 222
      }
    ],
    "labelPos": {
      "x": 248,
      "y": 128
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-1/patches/bedroom-t1.webp",
      "x": 118,
      "y": 26,
      "w": 264,
      "h": 204
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-1/patches/bedroom-t2.webp",
      "x": 118,
      "y": 26,
      "w": 264,
      "h": 204
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-1/patches/bedroom-t3.webp",
      "x": 118,
      "y": 26,
      "w": 264,
      "h": 204
    }
  },
  {
    "id": "farm1-kitchen",
    "shortLabel": "Kök",
    "label": "Kök & Förråd",
    "icon": "🍳",
    "maxTier": 3,
    "tierNames": [
      "Bröte (Bas)",
      "Beredningsbord & stormkök",
      "Kök, skafferi & frysbox",
      "Gårdskök, kopparkärl & frysbox"
    ],
    "polygon": [
      {
        "x": 382,
        "y": 34
      },
      {
        "x": 570,
        "y": 34
      },
      {
        "x": 564,
        "y": 218
      },
      {
        "x": 364,
        "y": 218
      }
    ],
    "labelPos": {
      "x": 470,
      "y": 125
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-1/patches/kitchen-t1.webp",
      "x": 356,
      "y": 26,
      "w": 222,
      "h": 200
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-1/patches/kitchen-t2.webp",
      "x": 356,
      "y": 26,
      "w": 222,
      "h": 200
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-1/patches/kitchen-t3.webp",
      "x": 356,
      "y": 26,
      "w": 222,
      "h": 200
    }
  },
  {
    "id": "farm1-radio",
    "shortLabel": "Radio",
    "label": "Radio & Sjukvrå",
    "icon": "📻",
    "maxTier": 3,
    "tierNames": [
      "Bröte (Bas)",
      "Batteriradio & förbandslåda",
      "Radiostation & sjukvrå",
      "Full sambands- & sjukvrå"
    ],
    "polygon": [
      {
        "x": 578,
        "y": 34
      },
      {
        "x": 762,
        "y": 34
      },
      {
        "x": 786,
        "y": 222
      },
      {
        "x": 572,
        "y": 222
      }
    ],
    "labelPos": {
      "x": 675,
      "y": 130
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-1/patches/radio-t1.webp",
      "x": 564,
      "y": 26,
      "w": 230,
      "h": 204
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-1/patches/radio-t2.webp",
      "x": 564,
      "y": 26,
      "w": 230,
      "h": 204
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-1/patches/radio-t3.webp",
      "x": 564,
      "y": 26,
      "w": 230,
      "h": 204
    }
  },
  {
    "id": "farm1-workshop",
    "shortLabel": "Verkstad",
    "label": "Verkstad & Smedja",
    "icon": "🔧",
    "maxTier": 3,
    "tierNames": [
      "Bröte (Bas)",
      "Enkel arbetsbänk",
      "Snickarbänk & verktygstavla",
      "Full verkstad & smidesstäd"
    ],
    "polygon": [
      {
        "x": 126,
        "y": 226
      },
      {
        "x": 322,
        "y": 226
      },
      {
        "x": 294,
        "y": 408
      },
      {
        "x": 60,
        "y": 408
      }
    ],
    "labelPos": {
      "x": 185,
      "y": 325
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-1/patches/workshop-t1.webp",
      "x": 52,
      "y": 218,
      "w": 278,
      "h": 198
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-1/patches/workshop-t2.webp",
      "x": 52,
      "y": 218,
      "w": 278,
      "h": 198
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-1/patches/workshop-t3.webp",
      "x": 52,
      "y": 218,
      "w": 278,
      "h": 198
    }
  },
  {
    "id": "farm1-water-tower",
    "shortLabel": "Vattentorn",
    "label": "Vattentorn & Brunn",
    "icon": "💧",
    "maxTier": 3,
    "tierNames": [
      "Gammal stenbrunn (Bas)",
      "Täckt brunn & vev",
      "Vattentorn i timmer",
      "Falurött vattentorn & vattenkar"
    ],
    "polygon": [
      {
        "x": 366,
        "y": 216
      },
      {
        "x": 528,
        "y": 216
      },
      {
        "x": 528,
        "y": 526
      },
      {
        "x": 366,
        "y": 526
      }
    ],
    "labelPos": {
      "x": 448,
      "y": 385
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-1/patches/water-tower-t1.webp",
      "x": 356,
      "y": 208,
      "w": 180,
      "h": 326
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-1/patches/water-tower-t2.webp",
      "x": 356,
      "y": 208,
      "w": 180,
      "h": 326
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-1/patches/water-tower-t3.webp",
      "x": 356,
      "y": 208,
      "w": 180,
      "h": 326
    }
  },
  {
    "id": "farm1-sauna",
    "shortLabel": "Bastuhus",
    "label": "Bastuhuset",
    "icon": "🧖",
    "maxTier": 3,
    "tierNames": [
      "Stengrund & virke (Bas)",
      "Enkel tvättstuga",
      "Falurött bastuhus & ved",
      "Uppgraderat bastuhus & badkar"
    ],
    "polygon": [
      {
        "x": 578,
        "y": 270
      },
      {
        "x": 776,
        "y": 270
      },
      {
        "x": 776,
        "y": 550
      },
      {
        "x": 578,
        "y": 550
      }
    ],
    "labelPos": {
      "x": 675,
      "y": 425
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-1/patches/sauna-t1.webp",
      "x": 570,
      "y": 262,
      "w": 214,
      "h": 296
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-1/patches/sauna-t2.webp",
      "x": 570,
      "y": 262,
      "w": 214,
      "h": 296
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-1/patches/sauna-t3.webp",
      "x": 570,
      "y": 262,
      "w": 214,
      "h": 296
    }
  },
  {
    "id": "farm1-generator",
    "shortLabel": "Elverk",
    "label": "Elverksplats",
    "icon": "⚡",
    "maxTier": 3,
    "tierNames": [
      "Stenplatta (Bas)",
      "Bärbart elverk",
      "Elverk & solpanel",
      "Väderskyddat elverk & solpanel"
    ],
    "polygon": [
      {
        "x": 32,
        "y": 494
      },
      {
        "x": 240,
        "y": 494
      },
      {
        "x": 240,
        "y": 684
      },
      {
        "x": 32,
        "y": 684
      }
    ],
    "labelPos": {
      "x": 132,
      "y": 595
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-1/patches/generator-t1.webp",
      "x": 24,
      "y": 486,
      "w": 224,
      "h": 204
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-1/patches/generator-t2.webp",
      "x": 24,
      "y": 486,
      "w": 224,
      "h": 204
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-1/patches/generator-t3.webp",
      "x": 24,
      "y": 486,
      "w": 224,
      "h": 204
    }
  },
  {
    "id": "farm1-garden",
    "shortLabel": "Odling",
    "label": "Odling",
    "icon": "🌱",
    "maxTier": 3,
    "tierNames": [
      "Ogräs (Bas)",
      "Två odlingslådor",
      "Frodiga bäddar & drivbänk",
      "Riklig köksträdgård & drivbänk"
    ],
    "polygon": [
      {
        "x": 858,
        "y": 86
      },
      {
        "x": 1048,
        "y": 86
      },
      {
        "x": 1048,
        "y": 236
      },
      {
        "x": 858,
        "y": 236
      }
    ],
    "labelPos": {
      "x": 948,
      "y": 165
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-1/patches/garden-t1.webp",
      "x": 850,
      "y": 78,
      "w": 206,
      "h": 166
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-1/patches/garden-t2.webp",
      "x": 850,
      "y": 78,
      "w": 206,
      "h": 166
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-1/patches/garden-t3.webp",
      "x": 850,
      "y": 78,
      "w": 206,
      "h": 166
    }
  },
  {
    "id": "farm1-chicken-run",
    "shortLabel": "Hönsgård",
    "label": "Hönsgård",
    "icon": "🐔",
    "maxTier": 3,
    "tierNames": [
      "Sly & gammalt stängsel (Bas)",
      "Litet hönshus & höns",
      "Falurött hönshus & hönsgård",
      "Stort hönshus & full hönsflock"
    ],
    "polygon": [
      {
        "x": 982,
        "y": 26
      },
      {
        "x": 1186,
        "y": 26
      },
      {
        "x": 1186,
        "y": 232
      },
      {
        "x": 1050,
        "y": 232
      },
      {
        "x": 1050,
        "y": 158
      },
      {
        "x": 982,
        "y": 158
      }
    ],
    "labelPos": {
      "x": 1078,
      "y": 128
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-1/patches/chicken-run-t1.webp",
      "x": 974,
      "y": 18,
      "w": 220,
      "h": 222
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-1/patches/chicken-run-t2.webp",
      "x": 974,
      "y": 18,
      "w": 220,
      "h": 222
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-1/patches/chicken-run-t3.webp",
      "x": 974,
      "y": 18,
      "w": 220,
      "h": 222
    }
  },
  {
    "id": "farm1-cow-pasture",
    "shortLabel": "Kohage",
    "label": "Kohage",
    "icon": "🐄",
    "maxTier": 3,
    "tierNames": [
      "Övervuxen äng (Bas)",
      "Inhägnad kohage & ko",
      "Kohage, vindskydd & två kor",
      "Uppgraderad kohage & höbal"
    ],
    "polygon": [
      {
        "x": 884,
        "y": 236
      },
      {
        "x": 1072,
        "y": 236
      },
      {
        "x": 1072,
        "y": 208
      },
      {
        "x": 1268,
        "y": 208
      },
      {
        "x": 1268,
        "y": 434
      },
      {
        "x": 884,
        "y": 434
      }
    ],
    "labelPos": {
      "x": 1085,
      "y": 335
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-1/patches/cow-pasture-t1.webp",
      "x": 876,
      "y": 200,
      "w": 398,
      "h": 242
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-1/patches/cow-pasture-t2.webp",
      "x": 876,
      "y": 200,
      "w": 398,
      "h": 242
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-1/patches/cow-pasture-t3.webp",
      "x": 876,
      "y": 200,
      "w": 398,
      "h": 242
    }
  },
  {
    "id": "farm1-horse-paddock",
    "shortLabel": "Hästhage",
    "label": "Hästhage",
    "icon": "🐴",
    "maxTier": 1,
    "tierNames": [
      "Övervuxen äng (Bas)",
      "Hästhage med vindskydd & häst"
    ],
    "polygon": [
      {
        "x": 896,
        "y": 428
      },
      {
        "x": 1274,
        "y": 428
      },
      {
        "x": 1274,
        "y": 678
      },
      {
        "x": 896,
        "y": 678
      }
    ],
    "labelPos": {
      "x": 1095,
      "y": 560
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-1/patches/horse-paddock-t1.webp",
      "x": 888,
      "y": 420,
      "w": 390,
      "h": 266
    }
  }
];

export const FARM_2_ZONES: ApartmentZoneDef[] = [
  {
    "id": "farm2-bedroom",
    "shortLabel": "Sovrum",
    "label": "Sovrum",
    "icon": "🛏️",
    "maxTier": 3,
    "tierNames": [
      "Bröte (Bas)",
      "Fältsängar & trasmatta",
      "Träsängar & lapptäcken",
      "Varmt sovrum med lykta"
    ],
    "polygon": [
      {
        "x": 218,
        "y": 32
      },
      {
        "x": 402,
        "y": 32
      },
      {
        "x": 384,
        "y": 206
      },
      {
        "x": 176,
        "y": 206
      }
    ],
    "labelPos": {
      "x": 295,
      "y": 120
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-2/patches/bedroom-t1.webp",
      "x": 166,
      "y": 22,
      "w": 246,
      "h": 194
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-2/patches/bedroom-t2.webp",
      "x": 166,
      "y": 22,
      "w": 246,
      "h": 194
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-2/patches/bedroom-t3.webp",
      "x": 166,
      "y": 22,
      "w": 246,
      "h": 194
    }
  },
  {
    "id": "farm2-radio",
    "shortLabel": "Radio",
    "label": "Radio & Sjukvrå",
    "icon": "📻",
    "maxTier": 3,
    "tierNames": [
      "Bröte (Bas)",
      "Batteriradio & första hjälpen",
      "Radiostation & sjukvrå",
      "Komplett samband & sjukstuga"
    ],
    "polygon": [
      {
        "x": 422,
        "y": 32
      },
      {
        "x": 598,
        "y": 32
      },
      {
        "x": 598,
        "y": 268
      },
      {
        "x": 406,
        "y": 268
      }
    ],
    "labelPos": {
      "x": 505,
      "y": 128
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-2/patches/radio-t1.webp",
      "x": 396,
      "y": 22,
      "w": 212,
      "h": 256
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-2/patches/radio-t2.webp",
      "x": 396,
      "y": 22,
      "w": 212,
      "h": 256
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-2/patches/radio-t3.webp",
      "x": 396,
      "y": 22,
      "w": 212,
      "h": 256
    }
  },
  {
    "id": "farm2-kitchen",
    "shortLabel": "Kök",
    "label": "Kök",
    "icon": "🍳",
    "maxTier": 3,
    "tierNames": [
      "Bröte (Bas)",
      "Beredningsbord & hylla",
      "Lantkök & spis",
      "Fullt gårdskök & kopparkärl"
    ],
    "polygon": [
      {
        "x": 614,
        "y": 32
      },
      {
        "x": 812,
        "y": 32
      },
      {
        "x": 828,
        "y": 194
      },
      {
        "x": 614,
        "y": 194
      }
    ],
    "labelPos": {
      "x": 718,
      "y": 115
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-2/patches/kitchen-t1.webp",
      "x": 604,
      "y": 22,
      "w": 234,
      "h": 182
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-2/patches/kitchen-t2.webp",
      "x": 604,
      "y": 22,
      "w": 234,
      "h": 182
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-2/patches/kitchen-t3.webp",
      "x": 604,
      "y": 22,
      "w": 234,
      "h": 182
    }
  },
  {
    "id": "farm2-workshop",
    "shortLabel": "Verkstad",
    "label": "Verkstad",
    "icon": "🔧",
    "maxTier": 3,
    "tierNames": [
      "Bröte (Bas)",
      "Enkel arbetsbänk",
      "Snickarbänk & verktygstavla",
      "Gårdsverkstad med virkesförråd"
    ],
    "polygon": [
      {
        "x": 166,
        "y": 210
      },
      {
        "x": 356,
        "y": 210
      },
      {
        "x": 338,
        "y": 338
      },
      {
        "x": 132,
        "y": 338
      }
    ],
    "labelPos": {
      "x": 248,
      "y": 276
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-2/patches/workshop-t1.webp",
      "x": 122,
      "y": 192,
      "w": 244,
      "h": 156
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-2/patches/workshop-t2.webp",
      "x": 122,
      "y": 192,
      "w": 244,
      "h": 156
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-2/patches/workshop-t3.webp",
      "x": 122,
      "y": 192,
      "w": 244,
      "h": 156
    }
  },
  {
    "id": "farm2-storage",
    "shortLabel": "Förråd",
    "label": "Förråd & Frysbox",
    "icon": "📦",
    "maxTier": 3,
    "tierNames": [
      "Bröte (Bas)",
      "Trähylla & matlådor",
      "Skafferi & frysbox",
      "Fullpackat gårdsskafferi & frysbox"
    ],
    "polygon": [
      {
        "x": 648,
        "y": 198
      },
      {
        "x": 836,
        "y": 198
      },
      {
        "x": 846,
        "y": 338
      },
      {
        "x": 648,
        "y": 338
      }
    ],
    "labelPos": {
      "x": 748,
      "y": 270
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-2/patches/storage-t1.webp",
      "x": 638,
      "y": 188,
      "w": 218,
      "h": 160
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-2/patches/storage-t2.webp",
      "x": 638,
      "y": 188,
      "w": 218,
      "h": 160
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-2/patches/storage-t3.webp",
      "x": 638,
      "y": 188,
      "w": 218,
      "h": 160
    }
  },
  {
    "id": "farm2-well-tower",
    "shortLabel": "Vattentorn",
    "label": "Vattentornet vid brunnen",
    "icon": "💧",
    "maxTier": 3,
    "tierNames": [
      "Stenbrunn (Bas)",
      "Handpump & hink",
      "Vattentorn i timmer",
      "Vattentorn med falurött pumphus"
    ],
    "polygon": [
      {
        "x": 856,
        "y": 8
      },
      {
        "x": 998,
        "y": 8
      },
      {
        "x": 998,
        "y": 212
      },
      {
        "x": 856,
        "y": 212
      }
    ],
    "labelPos": {
      "x": 926,
      "y": 115
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-2/patches/well-tower-t1.webp",
      "x": 844,
      "y": 0,
      "w": 166,
      "h": 224
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-2/patches/well-tower-t2.webp",
      "x": 844,
      "y": 0,
      "w": 166,
      "h": 224
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-2/patches/well-tower-t3.webp",
      "x": 844,
      "y": 0,
      "w": 166,
      "h": 224
    }
  },
  {
    "id": "farm2-sauna",
    "shortLabel": "Bastu",
    "label": "Bastuhuset",
    "icon": "🪵",
    "maxTier": 3,
    "tierNames": [
      "Stengrund & virke (Bas)",
      "Enkel timmerbastu",
      "Falurött bastuhus & vedstapel",
      "Gårdsbastu med badtunna"
    ],
    "polygon": [
      {
        "x": 1002,
        "y": 10
      },
      {
        "x": 1274,
        "y": 10
      },
      {
        "x": 1274,
        "y": 228
      },
      {
        "x": 1195,
        "y": 228
      },
      {
        "x": 1195,
        "y": 204
      },
      {
        "x": 1002,
        "y": 204
      }
    ],
    "labelPos": {
      "x": 1135,
      "y": 118
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-2/patches/sauna-t1.webp",
      "x": 968,
      "y": 0,
      "w": 312,
      "h": 238
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-2/patches/sauna-t2.webp",
      "x": 968,
      "y": 0,
      "w": 312,
      "h": 238
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-2/patches/sauna-t3.webp",
      "x": 968,
      "y": 0,
      "w": 312,
      "h": 238
    }
  },
  {
    "id": "farm2-garden",
    "shortLabel": "Odling",
    "label": "Terrasserad odling",
    "icon": "🌱",
    "maxTier": 3,
    "tierNames": [
      "Igänväxt terrass (Bas)",
      "Enkla grönsaksrader",
      "Odlingslådor & drivbänk",
      "Terrassodling & växthus"
    ],
    "polygon": [
      {
        "x": 4,
        "y": 412
      },
      {
        "x": 350,
        "y": 412
      },
      {
        "x": 350,
        "y": 690
      },
      {
        "x": 4,
        "y": 690
      }
    ],
    "labelPos": {
      "x": 175,
      "y": 565
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-2/patches/garden-t1.webp",
      "x": 0,
      "y": 400,
      "w": 362,
      "h": 302
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-2/patches/garden-t2.webp",
      "x": 0,
      "y": 400,
      "w": 362,
      "h": 302
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-2/patches/garden-t3.webp",
      "x": 0,
      "y": 400,
      "w": 362,
      "h": 302
    }
  },
  {
    "id": "farm2-generator",
    "shortLabel": "Elverk",
    "label": "Elverksplats",
    "icon": "⚡",
    "maxTier": 3,
    "tierNames": [
      "Stenplatta (Bas)",
      "Portabelt elverk",
      "Elverk & solpanel",
      "Takat elverk & solpanel"
    ],
    "polygon": [
      {
        "x": 584,
        "y": 472
      },
      {
        "x": 850,
        "y": 472
      },
      {
        "x": 850,
        "y": 684
      },
      {
        "x": 584,
        "y": 684
      }
    ],
    "labelPos": {
      "x": 715,
      "y": 585
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-2/patches/generator-t1.webp",
      "x": 572,
      "y": 460,
      "w": 290,
      "h": 236
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-2/patches/generator-t2.webp",
      "x": 572,
      "y": 460,
      "w": 290,
      "h": 236
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-2/patches/generator-t3.webp",
      "x": 572,
      "y": 460,
      "w": 290,
      "h": 236
    }
  },
  {
    "id": "farm2-cow-paddock",
    "shortLabel": "Kohage",
    "label": "Kohage",
    "icon": "🐄",
    "maxTier": 3,
    "tierNames": [
      "Tom hage (Bas)",
      "Mjölkko & vattenho",
      "Beteshage med mjölkko",
      "Uppgraderad kohage & ho"
    ],
    "polygon": [
      {
        "x": 958,
        "y": 210
      },
      {
        "x": 1228,
        "y": 210
      },
      {
        "x": 1234,
        "y": 340
      },
      {
        "x": 958,
        "y": 340
      }
    ],
    "labelPos": {
      "x": 1095,
      "y": 278
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-2/patches/cow-paddock-t1.webp",
      "x": 948,
      "y": 200,
      "w": 296,
      "h": 150
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-2/patches/cow-paddock-t2.webp",
      "x": 948,
      "y": 200,
      "w": 296,
      "h": 150
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-2/patches/cow-paddock-t3.webp",
      "x": 948,
      "y": 200,
      "w": 296,
      "h": 150
    }
  },
  {
    "id": "farm2-horse-paddock",
    "shortLabel": "Hästhage",
    "label": "Hästhage",
    "icon": "🐴",
    "maxTier": 1,
    "tierNames": [
      "Tom hage (Bas)",
      "Nordsvensk arbetshäst & vattenho"
    ],
    "polygon": [
      {
        "x": 956,
        "y": 330
      },
      {
        "x": 1240,
        "y": 330
      },
      {
        "x": 1252,
        "y": 492
      },
      {
        "x": 956,
        "y": 492
      }
    ],
    "labelPos": {
      "x": 1100,
      "y": 415
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-2/patches/horse-paddock-t1.webp",
      "x": 946,
      "y": 310,
      "w": 316,
      "h": 192
    }
  },
  {
    "id": "farm2-chicken-run",
    "shortLabel": "Hönsgård",
    "label": "Hönsgård",
    "icon": "🐔",
    "maxTier": 3,
    "tierNames": [
      "Ogräs (Bas)",
      "Litet hönshus & 3 höns",
      "Falurött hönshus & 5 höns",
      "Stor hönsgård & 5 höns"
    ],
    "polygon": [
      {
        "x": 934,
        "y": 490
      },
      {
        "x": 1105,
        "y": 490
      },
      {
        "x": 1105,
        "y": 464
      },
      {
        "x": 1255,
        "y": 464
      },
      {
        "x": 1274,
        "y": 686
      },
      {
        "x": 934,
        "y": 686
      }
    ],
    "labelPos": {
      "x": 1105,
      "y": 588
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-2/patches/chicken-run-t1.webp",
      "x": 924,
      "y": 454,
      "w": 356,
      "h": 242
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-2/patches/chicken-run-t2.webp",
      "x": 924,
      "y": 454,
      "w": 356,
      "h": 242
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-2/patches/chicken-run-t3.webp",
      "x": 924,
      "y": 454,
      "w": 356,
      "h": 242
    }
  }
];

export const FARM_3_ZONES: ApartmentZoneDef[] = [
  {
    "id": "farm3-bedroom",
    "shortLabel": "Sovrum",
    "label": "Sovrum",
    "icon": "🛏️",
    "maxTier": 3,
    "tierNames": [
      "Bröte (Bas)",
      "Enkla fältsängar",
      "Träsäng & lapptäcke",
      "Sovrum med garderob & lykta"
    ],
    "polygon": [
      {
        "x": 384,
        "y": 48
      },
      {
        "x": 540,
        "y": 48
      },
      {
        "x": 524,
        "y": 260
      },
      {
        "x": 324,
        "y": 260
      }
    ],
    "labelPos": {
      "x": 430,
      "y": 155
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-3/patches/bedroom-t1.webp",
      "x": 314,
      "y": 38,
      "w": 236,
      "h": 232
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-3/patches/bedroom-t2.webp",
      "x": 314,
      "y": 38,
      "w": 236,
      "h": 232
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-3/patches/bedroom-t3.webp",
      "x": 314,
      "y": 38,
      "w": 236,
      "h": 232
    }
  },
  {
    "id": "farm3-kitchen",
    "shortLabel": "Kök",
    "label": "Kök & Förråd",
    "icon": "🍳",
    "maxTier": 3,
    "tierNames": [
      "Bröte (Bas)",
      "Vedspis & skafferihylla",
      "Lantkök & konserver",
      "Fullutrustat kök & örter"
    ],
    "polygon": [
      {
        "x": 536,
        "y": 48
      },
      {
        "x": 692,
        "y": 48
      },
      {
        "x": 700,
        "y": 316
      },
      {
        "x": 518,
        "y": 316
      }
    ],
    "labelPos": {
      "x": 612,
      "y": 170
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-3/patches/kitchen-t1.webp",
      "x": 508,
      "y": 38,
      "w": 202,
      "h": 288
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-3/patches/kitchen-t2.webp",
      "x": 508,
      "y": 38,
      "w": 202,
      "h": 288
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-3/patches/kitchen-t3.webp",
      "x": 508,
      "y": 38,
      "w": 202,
      "h": 288
    }
  },
  {
    "id": "farm3-workshop",
    "shortLabel": "Verkstad",
    "label": "Verkstad, Radio & Frysbox",
    "icon": "🔧",
    "maxTier": 3,
    "tierNames": [
      "Bröte (Bas)",
      "Arbetsbänk & batteriradio",
      "Snickarbänk, radio & frysbox",
      "Full verkstad, sjukskåp & frysbox"
    ],
    "polygon": [
      {
        "x": 688,
        "y": 48
      },
      {
        "x": 852,
        "y": 48
      },
      {
        "x": 882,
        "y": 248
      },
      {
        "x": 694,
        "y": 248
      }
    ],
    "labelPos": {
      "x": 782,
      "y": 148
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-3/patches/workshop-t1.webp",
      "x": 678,
      "y": 38,
      "w": 214,
      "h": 220
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-3/patches/workshop-t2.webp",
      "x": 678,
      "y": 38,
      "w": 214,
      "h": 220
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-3/patches/workshop-t3.webp",
      "x": 678,
      "y": 38,
      "w": 214,
      "h": 220
    }
  },
  {
    "id": "farm3-garden",
    "shortLabel": "Odling",
    "label": "Grönsaksodling vid bäcken",
    "icon": "🥕",
    "maxTier": 3,
    "tierNames": [
      "Igänväxt åkerlapp (Bas)",
      "Enkla grönsaksrader",
      "Odlingsbäddar & vattentunnor",
      "Odlingsbäddar & växthus"
    ],
    "polygon": [
      {
        "x": 0,
        "y": 32
      },
      {
        "x": 188,
        "y": 32
      },
      {
        "x": 258,
        "y": 130
      },
      {
        "x": 200,
        "y": 298
      },
      {
        "x": 0,
        "y": 298
      }
    ],
    "labelPos": {
      "x": 112,
      "y": 185
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-3/patches/garden-t1.webp",
      "x": 0,
      "y": 22,
      "w": 268,
      "h": 286
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-3/patches/garden-t2.webp",
      "x": 0,
      "y": 22,
      "w": 268,
      "h": 286
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-3/patches/garden-t3.webp",
      "x": 0,
      "y": 22,
      "w": 268,
      "h": 286
    }
  },
  {
    "id": "farm3-sauna",
    "shortLabel": "Bastu",
    "label": "Bastuhuset vid bäcken",
    "icon": "🪵",
    "maxTier": 3,
    "tierNames": [
      "Stengrund & virke (Bas)",
      "Enkel timmerbastu",
      "Falurött bastuhus & brygga",
      "Gårdsbastu med badtunna"
    ],
    "polygon": [
      {
        "x": 218,
        "y": 258
      },
      {
        "x": 266,
        "y": 258
      },
      {
        "x": 345,
        "y": 315
      },
      {
        "x": 438,
        "y": 392
      },
      {
        "x": 438,
        "y": 595
      },
      {
        "x": 305,
        "y": 672
      },
      {
        "x": 112,
        "y": 672
      },
      {
        "x": 112,
        "y": 440
      },
      {
        "x": 205,
        "y": 360
      }
    ],
    "labelPos": {
      "x": 268,
      "y": 505
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-3/patches/sauna-t1.webp",
      "x": 102,
      "y": 248,
      "w": 346,
      "h": 434
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-3/patches/sauna-t2.webp",
      "x": 102,
      "y": 248,
      "w": 346,
      "h": 434
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-3/patches/sauna-t3.webp",
      "x": 102,
      "y": 248,
      "w": 346,
      "h": 434
    }
  },
  {
    "id": "farm3-water-tower",
    "shortLabel": "Vattentorn",
    "label": "Vattentornet vid brunnen",
    "icon": "💧",
    "maxTier": 3,
    "tierNames": [
      "Gammal stenbrunn (Bas)",
      "Stenbrunn med vinsch",
      "Upphöjd vattentunna & pump",
      "Vattentorn i trä över brunnen"
    ],
    "polygon": [
      {
        "x": 450,
        "y": 348
      },
      {
        "x": 610,
        "y": 348
      },
      {
        "x": 642,
        "y": 668
      },
      {
        "x": 438,
        "y": 668
      }
    ],
    "labelPos": {
      "x": 535,
      "y": 520
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-3/patches/water-tower-t1.webp",
      "x": 428,
      "y": 338,
      "w": 224,
      "h": 340
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-3/patches/water-tower-t2.webp",
      "x": 428,
      "y": 338,
      "w": 224,
      "h": 340
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-3/patches/water-tower-t3.webp",
      "x": 428,
      "y": 338,
      "w": 224,
      "h": 340
    }
  },
  {
    "id": "farm3-power-pad",
    "shortLabel": "Elverk",
    "label": "Elverksplats",
    "icon": "⚡",
    "maxTier": 3,
    "tierNames": [
      "Stenplatta & pall (Bas)",
      "Elverk & bränsledunk",
      "Elverk & solpanel",
      "Dubbla solpaneler, elverk & batteribank"
    ],
    "polygon": [
      {
        "x": 668,
        "y": 462
      },
      {
        "x": 962,
        "y": 462
      },
      {
        "x": 962,
        "y": 684
      },
      {
        "x": 668,
        "y": 684
      }
    ],
    "labelPos": {
      "x": 815,
      "y": 575
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-3/patches/power-pad-t1.webp",
      "x": 658,
      "y": 452,
      "w": 314,
      "h": 242
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-3/patches/power-pad-t2.webp",
      "x": 658,
      "y": 452,
      "w": 314,
      "h": 242
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-3/patches/power-pad-t3.webp",
      "x": 658,
      "y": 452,
      "w": 314,
      "h": 242
    }
  },
  {
    "id": "farm3-cow-pasture",
    "shortLabel": "Kohage",
    "label": "Kohage",
    "icon": "🐄",
    "maxTier": 3,
    "tierNames": [
      "Tom beteshage (Bas)",
      "Vattenho & mjölkko",
      "Höskjul & betande ko",
      "Falurött vindskydd & full kohage"
    ],
    "polygon": [
      {
        "x": 938,
        "y": 16
      },
      {
        "x": 1280,
        "y": 16
      },
      {
        "x": 1280,
        "y": 208
      },
      {
        "x": 962,
        "y": 208
      }
    ],
    "labelPos": {
      "x": 1110,
      "y": 120
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-3/patches/cow-pasture-t1.webp",
      "x": 928,
      "y": 6,
      "w": 352,
      "h": 212
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-3/patches/cow-pasture-t2.webp",
      "x": 928,
      "y": 6,
      "w": 352,
      "h": 212
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-3/patches/cow-pasture-t3.webp",
      "x": 928,
      "y": 6,
      "w": 352,
      "h": 212
    }
  },
  {
    "id": "farm3-horse-paddock",
    "shortLabel": "Hästhage",
    "label": "Hästhage",
    "icon": "🐴",
    "maxTier": 1,
    "tierNames": [
      "Tom hage (Bas)",
      "Nordsvensk arbetshäst & vattenho"
    ],
    "polygon": [
      {
        "x": 990,
        "y": 206
      },
      {
        "x": 1280,
        "y": 206
      },
      {
        "x": 1280,
        "y": 374
      },
      {
        "x": 1006,
        "y": 374
      }
    ],
    "labelPos": {
      "x": 1145,
      "y": 295
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-3/patches/horse-paddock-t1.webp",
      "x": 980,
      "y": 196,
      "w": 300,
      "h": 188
    }
  },
  {
    "id": "farm3-chicken-coop",
    "shortLabel": "Hönsgård",
    "label": "Hönsgård",
    "icon": "🐔",
    "maxTier": 3,
    "tierNames": [
      "Gammal inhägnad (Bas)",
      "Enkelt hönshus & höns",
      "Falurött hönshus & sprätthage",
      "Utbyggt hönshus, värprede & flock"
    ],
    "polygon": [
      {
        "x": 1018,
        "y": 374
      },
      {
        "x": 1280,
        "y": 374
      },
      {
        "x": 1280,
        "y": 658
      },
      {
        "x": 1035,
        "y": 658
      }
    ],
    "labelPos": {
      "x": 1150,
      "y": 525
    },
    "t1Patch": {
      "path": "assets/bases/farm-25d-3/patches/chicken-coop-t1.webp",
      "x": 1008,
      "y": 364,
      "w": 272,
      "h": 304
    },
    "t2Patch": {
      "path": "assets/bases/farm-25d-3/patches/chicken-coop-t2.webp",
      "x": 1008,
      "y": 364,
      "w": 272,
      "h": 304
    },
    "t3Patch": {
      "path": "assets/bases/farm-25d-3/patches/chicken-coop-t3.webp",
      "x": 1008,
      "y": 364,
      "w": 272,
      "h": 304
    }
  }
];

export const APT_25D_ZONES_BY_SCENE: Record<AptSceneKey, ApartmentZoneDef[]> = {
  "apt-2": APT_2_ZONES,
  "apt-3": APT_3_ZONES,
  "apt-corner": APT_CORNER_ZONES,
  "house-1": HOUSE_1_ZONES,
  "house-2": HOUSE_2_ZONES,
  "house-3": HOUSE_3_ZONES,
  "farm-1": FARM_1_ZONES,
  "farm-2": FARM_2_ZONES,
  "farm-3": FARM_3_ZONES,
};

function collectPatchPaths(zones: ApartmentZoneDef[]): string[] {
  return zones.flatMap((z) =>
    [z.t1Patch?.path, z.t2Patch?.path, z.t3Patch?.path].filter((p): p is string => Boolean(p))
  );
}

export const APT_25D_PRELOAD_PATHS: Record<AptSceneKey, string[]> = {
  "apt-2": collectPatchPaths(APT_2_ZONES),
  "apt-3": collectPatchPaths(APT_3_ZONES),
  "apt-corner": collectPatchPaths(APT_CORNER_ZONES),
  "house-1": collectPatchPaths(HOUSE_1_ZONES),
  "house-2": collectPatchPaths(HOUSE_2_ZONES),
  "house-3": collectPatchPaths(HOUSE_3_ZONES),
  "farm-1": collectPatchPaths(FARM_1_ZONES),
  "farm-2": collectPatchPaths(FARM_2_ZONES),
  "farm-3": collectPatchPaths(FARM_3_ZONES),
};

export const DEFAULT_APT_TIERS: ApartmentTierState = {
  "apt-bathroom": 0,
  "apt-storage": 0,
  "apt-crafting": 1,
  "apt-medical": 1,
  "apt-radio": 2,
  "apt-kitchen": 2,
  "apt-balcony": 2,
};

export function getSceneMaxTier(sceneKey: AptSceneKey): 2 | 3 {
  const zones = APT_25D_ZONES_BY_SCENE[sceneKey];
  return zones.some((z) => (z.maxTier ?? 2) >= 3) ? 3 : 2;
}

/** Mix-preset per scene: visar Bas, T1, T2 (och T3 på gårdar) samtidigt */
export function makeMixAptTiers(sceneKey?: AptSceneKey): ApartmentTierState {
  if (!sceneKey || sceneKey.startsWith("apt-")) {
    return { ...DEFAULT_APT_TIERS };
  }
  const zones = APT_25D_ZONES_BY_SCENE[sceneKey];
  const isFarm = sceneKey.startsWith("farm-");
  const out: ApartmentTierState = {};
  zones.forEach((z, idx) => {
    const maxT = z.maxTier ?? 2;
    if (isFarm) {
      if (maxT === 1) {
        out[z.id] = 1;
      } else {
        out[z.id] = Math.min(idx % 4, maxT) as ApartmentTier;
      }
    } else {
      // 3 Bas, 3 T1, 3 T2 för de 9 zonerna i husen
      out[z.id] = Math.min(idx % 3, maxT) as ApartmentTier;
    }
  });
  return out;
}

export function makeAllAptTiers(tier: ApartmentTier, sceneKey?: AptSceneKey): ApartmentTierState {
  const zones = sceneKey ? APT_25D_ZONES_BY_SCENE[sceneKey] : APT_2_ZONES;
  const out: ApartmentTierState = {};
  for (const z of zones) {
    out[z.id] = Math.min(tier, z.maxTier ?? 2) as ApartmentTier;
  }
  return out;
}

export function makeInitialAptTiersMap(): Record<AptSceneKey, ApartmentTierState> {
  return {
    "apt-2": makeMixAptTiers("apt-2"),
    "apt-3": makeMixAptTiers("apt-3"),
    "apt-corner": makeMixAptTiers("apt-corner"),
    "house-1": makeMixAptTiers("house-1"),
    "house-2": makeMixAptTiers("house-2"),
    "house-3": makeMixAptTiers("house-3"),
    "farm-1": makeMixAptTiers("farm-1"),
    "farm-2": makeMixAptTiers("farm-2"),
    "farm-3": makeMixAptTiers("farm-3"),
  };
}
