export const STRAPI_URL = "https://strapi.monis.rent";

export interface ProductCategory {
  id: number;
  name: string;
  slug: string;
}

export interface ProductTag {
  id: number;
  name: string;
}

export interface ProductBrand {
  id: number;
  name: string;
  slug: string | null;
}

export interface ProductVariant {
  id: number;
  monthlyPrice: number;
}

export interface Product {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  sale: number | null;
  description: string;
  weeklyPrice: number;
  monthlyPrice: number;
  overOneMonthWeeklyPrice: number;
  images: string[];
  categories: ProductCategory[];
  tags: ProductTag[];
  brand: ProductBrand | null;
  variants: ProductVariant[];
  primaryCategory: string;
  canvasImage: string;
  addedToCanvas: boolean;
}

export const ALL_PRODUCTS: Product[] = [
  {
    "id": 1,
    "documentId": "y6q5asxibv54s0ftcdgz4vxw",
    "name": "24\" Full HD Office Monitor 1C",
    "slug": "full-hd-office-24",
    "sale": 20,
    "description": "Xiaomi Mi 23.8 Monitor 1C at 75 Hz, 1920 x 1080 FHD, 250 Nits, 99& sRGB, 6ms response time.",
    "weeklyPrice": 7,
    "monthlyPrice": 20,
    "overOneMonthWeeklyPrice": 5,
    "images": [
      "https://strapi.monis.rent/uploads/24_Full_HD_75_Hz_IPS_Desktop_1_C_Monitor_front_7eeba14881.jpg",
      "https://strapi.monis.rent/uploads/24_Full_HD_75_Hz_IPS_Desktop_1_C_Monitor_side_7c7de8c400.jpg",
      "https://strapi.monis.rent/uploads/24_Full_HD_75_Hz_IPS_Desktop_1_C_Monitor_back_954795a206.jpg",
      "https://strapi.monis.rent/uploads/24_Full_HD_75_Hz_IPS_Desktop_1_C_Monitor_mockup_bd1ec3b173.jpg"
    ],
    "categories": [
      {
        "id": 1,
        "name": "Monitors",
        "slug": "monitors"
      }
    ],
    "tags": [
      {
        "id": 29,
        "name": "Full HD Monitor"
      }
    ],
    "brand": {
      "id": 2,
      "name": "Xiaomi",
      "slug": "xiaomi"
    },
    "variants": [],
    "primaryCategory": "monitors",
    "canvasImage": "/images/canvas/full-hd-office-24.png",
    "addedToCanvas": false
  },
  {
    "id": 2,
    "documentId": "ptew4bdpby1h4c7ihd7ov8kr",
    "name": "27\" Full HD Office Monitor MiD",
    "slug": "27-work-monitor-mi-d",
    "sale": 10,
    "description": "Xiaomi Monitor MiD, 27-inch screen at 75 Hz, 1920 x 1080 FHD, 100% sRGB, 8 bit, 300 Nits, 6ms response time.",
    "weeklyPrice": 10,
    "monthlyPrice": 28,
    "overOneMonthWeeklyPrice": 7,
    "images": [
      "https://strapi.monis.rent/uploads/24_essentail_front_ea36cec7cf.jpg",
      "https://strapi.monis.rent/uploads/27_essentail_side_27ae210bfe.jpg",
      "https://strapi.monis.rent/uploads/27_essentail_back_765b693e82.jpg",
      "https://strapi.monis.rent/uploads/27_essentail_side_mockup_9bac1af251.jpg"
    ],
    "categories": [
      {
        "id": 1,
        "name": "Monitors",
        "slug": "monitors"
      }
    ],
    "tags": [
      {
        "id": 29,
        "name": "Full HD Monitor"
      }
    ],
    "brand": {
      "id": 2,
      "name": "Xiaomi",
      "slug": "xiaomi"
    },
    "variants": [],
    "primaryCategory": "monitors",
    "canvasImage": "/images/canvas/27-work-monitor-mi-d.png",
    "addedToCanvas": false
  },
  {
    "id": 3,
    "documentId": "fzsoeq6q03cqp93f03gn2yaz",
    "name": "30\" Full HD Gaming Monitor",
    "slug": "mi-30-curved-monitor",
    "sale": null,
    "description": "Xiaomi Monitor 30\" IPS screen at 200Hz, WFHD (2560 × 1080) ultra-wide display, 99% sRGB, 300 Nits, 4ms response time.",
    "weeklyPrice": 19,
    "monthlyPrice": 56,
    "overOneMonthWeeklyPrice": 14,
    "images": [
      "https://strapi.monis.rent/uploads/30_Full_HD_Gaming_Monitor_5_9b321bb7e5.jpg",
      "https://strapi.monis.rent/uploads/30_Full_HD_Gaming_Monitor_4_10be2e9e13.jpg",
      "https://strapi.monis.rent/uploads/30_Full_HD_Gaming_Monitor_3_f96266d094.jpg",
      "https://strapi.monis.rent/uploads/30_Full_HD_Gaming_Monitor_2_308a92124a.jpg",
      "https://strapi.monis.rent/uploads/30_Full_HD_Gaming_Monitor_1_41440d24d9.jpg"
    ],
    "categories": [
      {
        "id": 1,
        "name": "Monitors",
        "slug": "monitors"
      }
    ],
    "tags": [
      {
        "id": 6,
        "name": "Gaming Monitor"
      },
      {
        "id": 29,
        "name": "Full HD Monitor"
      }
    ],
    "brand": {
      "id": 2,
      "name": "Xiaomi",
      "slug": "xiaomi"
    },
    "variants": [],
    "primaryCategory": "monitors",
    "canvasImage": "/images/canvas/mi-30-curved-monitor.png",
    "addedToCanvas": false
  },
  {
    "id": 4,
    "documentId": "u17dzr0p8xrpdzk5ujzne0e5",
    "name": "34\" 4K Curved Monitor",
    "slug": "4-k-ultra-wide-34",
    "sale": 0,
    "description": "Xiaomi Mi Curved 34\" Multitasking Monitor at 144Hz, WQHD 3440 × 1440, 300 Nits, 121% sRGB, 4ms response time.",
    "weeklyPrice": 23,
    "monthlyPrice": 76,
    "overOneMonthWeeklyPrice": 19,
    "images": [
      "https://strapi.monis.rent/uploads/34_4_K_Ultra_Wide_Curved_Monitor_front_3636b63aed.jpg",
      "https://strapi.monis.rent/uploads/34_4_K_Ultra_Wide_Curved_Monitor_side_76c1837cce.jpg",
      "https://strapi.monis.rent/uploads/34_professional_back_f20ec5f05d.jpg",
      "https://strapi.monis.rent/uploads/34_4_K_Ultra_Wide_Curved_Monitor_mockup_abbc484978.jpg",
      "https://strapi.monis.rent/uploads/34_4_K_Ultra_Wide_Curved_Monitor_mockup_2_a140fddef8.jpg"
    ],
    "categories": [
      {
        "id": 1,
        "name": "Monitors",
        "slug": "monitors"
      }
    ],
    "tags": [
      {
        "id": 1,
        "name": "4K Monitor"
      }
    ],
    "brand": {
      "id": 2,
      "name": "Xiaomi",
      "slug": "xiaomi"
    },
    "variants": [],
    "primaryCategory": "monitors",
    "canvasImage": "/images/canvas/4-k-ultra-wide-34.png",
    "addedToCanvas": false
  },
  {
    "id": 5,
    "documentId": "zyudx967dldsgzdzipo5hvm3",
    "name": "27\" 4K+ Grading Monitor",
    "slug": "4k-grading-monitor-27",
    "sale": null,
    "description": "Xiaomi 27\" monitor with USB-C connection and charging, 400 Nits, 4K (3840×2160) resolution, 99% DCI-P3 Adobe RGB, Cinematic Wide Color Gamut, PANTONE Validated, 6ms response time, VESA mount.",
    "weeklyPrice": 24,
    "monthlyPrice": 72,
    "overOneMonthWeeklyPrice": 18,
    "images": [
      "https://strapi.monis.rent/uploads/27_4_K_60_Hz_IPS_Grading_Monitor_front_01b90d6ac0.jpg",
      "https://strapi.monis.rent/uploads/27_4_K_60_Hz_IPS_Grading_Monitor_side_c8747c6315.jpg",
      "https://strapi.monis.rent/uploads/27_4_K_60_Hz_IPS_Grading_Monitor_top_3079ccb1e7.jpg",
      "https://strapi.monis.rent/uploads/27_4_K_60_Hz_IPS_Grading_Monitor_back_9bbca8a153.jpg",
      "https://strapi.monis.rent/uploads/27_4_K_60_Hz_IPS_Grading_Monitor_Display_64334a5ac0.jpg",
      "https://strapi.monis.rent/uploads/27_4_K_60_Hz_IPS_Grading_Monitor_mockup_efe75e6e6d.jpg"
    ],
    "categories": [
      {
        "id": 1,
        "name": "Monitors",
        "slug": "monitors"
      }
    ],
    "tags": [
      {
        "id": 1,
        "name": "4K Monitor"
      },
      {
        "id": 3,
        "name": "Grading Monitor"
      }
    ],
    "brand": {
      "id": 2,
      "name": "Xiaomi",
      "slug": "xiaomi"
    },
    "variants": [],
    "primaryCategory": "monitors",
    "canvasImage": "/images/canvas/4k-grading-monitor-27.png",
    "addedToCanvas": false
  },
  {
    "id": 27,
    "documentId": "ue1q8mzqyk1fo2coxxhtayr0",
    "name": "27\" Full HD Office Monitor A27i ",
    "slug": "27-work-monitor-a27i",
    "sale": null,
    "description": "Xiaomi Monitor 27\" IPS screen at 100Hz, 1920 x 1080 FHD, 100% sRGB, ΔE<2, 8 bit, 250 Nits, 6ms response time, VESA mount.",
    "weeklyPrice": 10,
    "monthlyPrice": 32,
    "overOneMonthWeeklyPrice": 8,
    "images": [
      "https://strapi.monis.rent/uploads/A27i_front_35acc32043.jpg",
      "https://strapi.monis.rent/uploads/A27i_side_eb347a0dc4.jpg",
      "https://strapi.monis.rent/uploads/A27i_back_a7e318ef8f.jpg",
      "https://strapi.monis.rent/uploads/A27i_specs_e073341f3c.jpg",
      "https://strapi.monis.rent/uploads/A27i_mockup_5772b56d43.jpg"
    ],
    "categories": [
      {
        "id": 1,
        "name": "Monitors",
        "slug": "monitors"
      }
    ],
    "tags": [
      {
        "id": 29,
        "name": "Full HD Monitor"
      }
    ],
    "brand": {
      "id": 2,
      "name": "Xiaomi",
      "slug": "xiaomi"
    },
    "variants": [],
    "primaryCategory": "monitors",
    "canvasImage": "/images/canvas/27-work-monitor-a27i.png",
    "addedToCanvas": false
  },
  {
    "id": 47,
    "documentId": "w4pc1wocm3rpln4thsptm5vu",
    "name": "34\" 4K Gaming Monitor",
    "slug": "34-4-k-curved-monitor-180-hz",
    "sale": 20,
    "description": "Xiaomi Mi Curved 34\" Gaming Monitor at 180Hz, WQHD 3440 × 1440, 350 Nits, DCI-P3 95%, sRGB 100%, 1ms response time.",
    "weeklyPrice": 23,
    "monthlyPrice": 76,
    "overOneMonthWeeklyPrice": 19,
    "images": [
      "https://strapi.monis.rent/uploads/34_4_K_Gaming_Monitor_7_3f6b2ba627.jpg",
      "https://strapi.monis.rent/uploads/34_4_K_Gaming_Monitor_5_7bbb276417.jpg",
      "https://strapi.monis.rent/uploads/34_4_K_Gaming_Monitor_4_3ef5661fea.jpg",
      "https://strapi.monis.rent/uploads/34_4_K_Gaming_Monitor_3_c11336c004.jpg",
      "https://strapi.monis.rent/uploads/34_4_K_Gaming_Monitor_1_4dd866cfa0.jpg",
      "https://strapi.monis.rent/uploads/34_4_K_Gaming_Monitor_2_16a75189b5.jpg"
    ],
    "categories": [
      {
        "id": 1,
        "name": "Monitors",
        "slug": "monitors"
      },
      {
        "id": 8,
        "name": "Gaming",
        "slug": "gaming"
      }
    ],
    "tags": [
      {
        "id": 1,
        "name": "4K Monitor"
      },
      {
        "id": 6,
        "name": "Gaming Monitor"
      }
    ],
    "brand": {
      "id": 2,
      "name": "Xiaomi",
      "slug": "xiaomi"
    },
    "variants": [],
    "primaryCategory": "monitors",
    "canvasImage": "/images/canvas/34-4-k-curved-monitor-180-hz.png",
    "addedToCanvas": false
  },
  {
    "id": 63,
    "documentId": "ycdj77ecsil3llknlws2b912",
    "name": "32\" QHD Ergonomic Monitor",
    "slug": "32-4-k-ergonomic-monitor",
    "sale": 20,
    "description": "LG Ergo Fine Art 32\" QHD (2560 x 1440) IPS screen, 350 cd/m², sRGB 99%, HDR10, 5ms, 48-75Hz, 1x USB-C (supports data, display, and power delivery up to 96W), 2x HDMI ports, 1x DisplayPort, 2x USB 3.0 ports, Ergo stand, integrated speakers, VESA mount.",
    "weeklyPrice": 26,
    "monthlyPrice": 76,
    "overOneMonthWeeklyPrice": 19,
    "images": [
      "https://strapi.monis.rent/uploads/32_LG_Fine_Art_addtition_1_1c49831c40.jpg",
      "https://strapi.monis.rent/uploads/32_LG_Fine_Art_addtition_2_d2cb41da5a.jpg",
      "https://strapi.monis.rent/uploads/32_LG_Fine_Art_addtition_3_2dcb606562.jpg",
      "https://strapi.monis.rent/uploads/32_LG_Fine_Art_addtition_4_854a9e48f1.jpg",
      "https://strapi.monis.rent/uploads/32_LG_Fine_Art_addtition_5_d06ffaa855.jpg",
      "https://strapi.monis.rent/uploads/32_LG_Fine_Art_addtition_6_329ce4afa9.jpg",
      "https://strapi.monis.rent/uploads/32_LG_Fine_Art_addtition_7_d700a25b18.jpg"
    ],
    "categories": [
      {
        "id": 1,
        "name": "Monitors",
        "slug": "monitors"
      }
    ],
    "tags": [
      {
        "id": 2,
        "name": "2K Monitor"
      }
    ],
    "brand": {
      "id": 6,
      "name": "LG",
      "slug": "lg"
    },
    "variants": [],
    "primaryCategory": "monitors",
    "canvasImage": "/images/canvas/32-4-k-ergonomic-monitor.png",
    "addedToCanvas": false
  },
  {
    "id": 104,
    "documentId": "ka3bwd13i52znbnc2wzyn36f",
    "name": "24\" Full HD Office Monitor A24i",
    "slug": "24-full-hd-office-monitor-a24i-2",
    "sale": null,
    "description": "Xiaomi Mi 23.8 Desktop Monitor A24i at 100 Hz, IPS Monitor, 1920 x 1080 FHD, 250 Nits, 99% sRGB, 6ms response time, HDMI, Viewing Angle 178°, Ultra-thin (7.5 mm at the thinnest part).",
    "weeklyPrice": 8,
    "monthlyPrice": 24,
    "overOneMonthWeeklyPrice": 6,
    "images": [
      "https://strapi.monis.rent/uploads/24_Full_HD_Office_Monitor_A24i_1_7f987306af.jpg",
      "https://strapi.monis.rent/uploads/24_Full_HD_Office_Monitor_A24i_2_aa52a4e4a5.jpg",
      "https://strapi.monis.rent/uploads/24_Full_HD_Office_Monitor_A24i_4_075c973997.jpg",
      "https://strapi.monis.rent/uploads/24_Full_HD_Office_Monitor_A24i_5_38ccd5787d.jpg",
      "https://strapi.monis.rent/uploads/24_Full_HD_Office_Monitor_A24i_6_3f85d8bc57.jpg",
      "https://strapi.monis.rent/uploads/24_Full_HD_Office_Monitor_A24i_3_d562fdbd3e.jpg"
    ],
    "categories": [
      {
        "id": 1,
        "name": "Monitors",
        "slug": "monitors"
      }
    ],
    "tags": [
      {
        "id": 29,
        "name": "Full HD Monitor"
      }
    ],
    "brand": {
      "id": 2,
      "name": "Xiaomi",
      "slug": "xiaomi"
    },
    "variants": [],
    "primaryCategory": "monitors",
    "canvasImage": "/images/canvas/24-full-hd-office-monitor-a24i-2.png",
    "addedToCanvas": false
  },
  {
    "id": 105,
    "documentId": "ofqdq2ar4i7w9xt0frd5pc9c",
    "name": "27\" 5K Apple Studio Display",
    "slug": "apple-studio-display",
    "sale": null,
    "description": " 27-inch 5K Retina display (5120 by 2880 pixels), 600 nits brightness, P3 wide color gamut, True Tone technology, Tilt adjustable stand, 12MP Ultra-Wide camera with Center Stage, six-speaker sound system, studio-quality three-microphone, 1x Thunderbolt 3 port (up to 96W power delivery), 3x USB-C ports.",
    "weeklyPrice": 99,
    "monthlyPrice": 300,
    "overOneMonthWeeklyPrice": 75,
    "images": [
      "https://strapi.monis.rent/uploads/Apple_Studio_Display_6_94c6329a05.jpg",
      "https://strapi.monis.rent/uploads/Apple_Studio_Display_5_e4dde7ef16.jpg",
      "https://strapi.monis.rent/uploads/apple_magic_trackpad_4_3d047e739a.jpg",
      "https://strapi.monis.rent/uploads/Apple_Studio_Display_3_2d957d627c.jpg",
      "https://strapi.monis.rent/uploads/Apple_Studio_Display_1_0b3d98d2f4.jpg",
      "https://strapi.monis.rent/uploads/Apple_Studio_Display_2_9972140a51.jpg"
    ],
    "categories": [
      {
        "id": 1,
        "name": "Monitors",
        "slug": "monitors"
      }
    ],
    "tags": [
      {
        "id": 4,
        "name": "5K Monitor"
      }
    ],
    "brand": {
      "id": 1,
      "name": "Apple",
      "slug": "apple"
    },
    "variants": [
      {
        "id": 74,
        "monthlyPrice": 340
      },
      {
        "id": 75,
        "monthlyPrice": 300
      },
      {
        "id": 83,
        "monthlyPrice": 340
      }
    ],
    "primaryCategory": "monitors",
    "canvasImage": "/images/canvas/apple-studio-display.png",
    "addedToCanvas": false
  },
  {
    "id": 126,
    "documentId": "m8hv3eku022cyjqny922hpxu",
    "name": "27\" 4K Multimedia Monitor",
    "slug": "27-4-k-multimedia-monitor",
    "sale": 25,
    "description": "Redmi 27\" monitor with USB-C or HDMI connection, 350 Nits, 4K (3840×2160) resolution, 100% sRGB, 95% DCI-P3, HDR support, IPS panel, 60Hz refresh rate, 6ms response time, VESA mount.",
    "weeklyPrice": 21,
    "monthlyPrice": 52,
    "overOneMonthWeeklyPrice": 13,
    "images": [
      "https://strapi.monis.rent/uploads/27_4_K_A27_U_Multitasking_Monitor_1_ce29d15357.jpg",
      "https://strapi.monis.rent/uploads/27_4_K_A27_U_Multitasking_Monitor_3_f58d3a7b12.jpg",
      "https://strapi.monis.rent/uploads/27_4_K_A27_U_Multitasking_Monitor_2_9ba0dc068f.jpg",
      "https://strapi.monis.rent/uploads/27_4_K_A27_U_Multitasking_Monitor_5_447aa81eb8.jpg",
      "https://strapi.monis.rent/uploads/27_4_K_A27_U_Multitasking_Monitor_7_b4a4ccc1ae.jpg",
      "https://strapi.monis.rent/uploads/27_4_K_A27_U_Multitasking_Monitor_4_50855138ee.jpg",
      "https://strapi.monis.rent/uploads/27_4_K_A27_U_Multitasking_Monitor_6_f17fe7c6ae.jpg"
    ],
    "categories": [
      {
        "id": 1,
        "name": "Monitors",
        "slug": "monitors"
      }
    ],
    "tags": [
      {
        "id": 1,
        "name": "4K Monitor"
      },
      {
        "id": 3,
        "name": "Grading Monitor"
      }
    ],
    "brand": {
      "id": 2,
      "name": "Xiaomi",
      "slug": "xiaomi"
    },
    "variants": [
      {
        "id": 48,
        "monthlyPrice": 52
      },
      {
        "id": 49,
        "monthlyPrice": 48
      }
    ],
    "primaryCategory": "monitors",
    "canvasImage": "/images/canvas/27-4-k-multimedia-monitor.png",
    "addedToCanvas": false
  },
  {
    "id": 156,
    "documentId": "razn1dfi6ta14mcgr24oqa16",
    "name": "24\" Full HD Office Monitor A24i 2026",
    "slug": "24-full-hd-office-monitor-a24i-2026",
    "sale": null,
    "description": "Xiaomi Monitor A24i 2026, 23.8″ Fast IPS Monitor, 1920 × 1080 FHD, 144 Hz Refresh Rate, 300 Nits Brightness, 1500:1 Contrast Ratio, 99% sRGB, 8-bit (6-bit + FRC), 6 ms Response Time, HDMI 2.0, DisplayPort 1.4, Viewing Angle 178°, Low Blue Light Mode, VESA 75 × 75 mm, Tilt Adjustment 5°/15°.",
    "weeklyPrice": 9,
    "monthlyPrice": 26,
    "overOneMonthWeeklyPrice": 6.5,
    "images": [
      "https://strapi.monis.rent/uploads/24_full_HD_office_monitor_a24i_2026_be9e6bf958.jpg",
      "https://strapi.monis.rent/uploads/24_full_HD_office_monitor_a24i_2026_2_1fb63cc46b.jpg",
      "https://strapi.monis.rent/uploads/24_full_HD_office_monitor_a24i_2026_5_6bd2a9b458.jpg",
      "https://strapi.monis.rent/uploads/24_full_HD_office_monitor_a24i_2026_3_a63ae92e07.jpg",
      "https://strapi.monis.rent/uploads/24_full_HD_office_monitor_a24i_2026_4_3e2b401817.jpg",
      "https://strapi.monis.rent/uploads/24_full_HD_office_monitor_a24i_2026_6_5cf69e9fdf.jpg"
    ],
    "categories": [
      {
        "id": 1,
        "name": "Monitors",
        "slug": "monitors"
      }
    ],
    "tags": [
      {
        "id": 29,
        "name": "Full HD Monitor"
      }
    ],
    "brand": {
      "id": 2,
      "name": "Xiaomi",
      "slug": "xiaomi"
    },
    "variants": [
      {
        "id": 99,
        "monthlyPrice": 24
      }
    ],
    "primaryCategory": "monitors",
    "canvasImage": "/images/canvas/24-full-hd-office-monitor-a24i-2026.png",
    "addedToCanvas": false
  },
  {
    "id": 8,
    "documentId": "ezqgemskjigbeui07xxgz3h1",
    "name": "Logitech MX Keyboard",
    "slug": "logitech-mx-keyboard",
    "sale": 20,
    "description": "Up to 10 meters wireless range, Easy-Switch™ keys to work on up to 3 computers, supported by all operating systems, up to 5-month battery live.",
    "weeklyPrice": 7,
    "monthlyPrice": 28,
    "overOneMonthWeeklyPrice": 7,
    "images": [
      "https://strapi.monis.rent/uploads/Logitech_MX_keys_1_9977480ae1.jpg",
      "https://strapi.monis.rent/uploads/Logitech_MX_keys_2_a227764d16.jpg",
      "https://strapi.monis.rent/uploads/Logitech_MX_keys_3_ffe28e2531.jpg",
      "https://strapi.monis.rent/uploads/MX_Keyboard_26f60f36fa.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 30,
        "name": "Keyboard"
      }
    ],
    "brand": {
      "id": 15,
      "name": "Logitech",
      "slug": "logitech"
    },
    "variants": [
      {
        "id": 8,
        "monthlyPrice": 24
      },
      {
        "id": 7,
        "monthlyPrice": 24
      }
    ],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/logitech-mx-keyboard.png",
    "addedToCanvas": false
  },
  {
    "id": 9,
    "documentId": "fmqb0of4a5c1lfophiz5l81g",
    "name": "Logitech M331 Silent Mouse",
    "slug": "logitech-mx-mouse",
    "sale": 20,
    "description": "RedDot winning mouse, Logi Bolt USB 2.4 GHz receiver, supports all operating systems.",
    "weeklyPrice": 2.5,
    "monthlyPrice": 6,
    "overOneMonthWeeklyPrice": 1.5,
    "images": [
      "https://strapi.monis.rent/uploads/mouse_side_M33_030834aea0.jpg",
      "https://strapi.monis.rent/uploads/logitech_m331_silent_plus_wireless_mouse_caa5a0655b.jpg",
      "https://strapi.monis.rent/uploads/logitech_m331_silent_plus_wireless_mouse_2_04bfd9c7b3.jpg",
      "https://strapi.monis.rent/uploads/logitech_m331_silent_plus_wireless_mouse_3_d97d2dc8be.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 10,
        "name": "Mouse"
      }
    ],
    "brand": {
      "id": 15,
      "name": "Logitech",
      "slug": "logitech"
    },
    "variants": [],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/logitech-mx-mouse.png",
    "addedToCanvas": false
  },
  {
    "id": 13,
    "documentId": "bpqixc60pna59idcsuyqjpfd",
    "name": "6-in-1 Converter Hub",
    "slug": "6-in-1-converter-hub",
    "sale": null,
    "description": "This all-in-one device features USB-C, USB 3.0, 4K HDMI, and SD card slots, offering a sleek solution for all your connectivity needs.",
    "weeklyPrice": 2,
    "monthlyPrice": 6,
    "overOneMonthWeeklyPrice": 1.5,
    "images": [
      "https://strapi.monis.rent/uploads/mac_dongle_product_photo_0316bc4b50.jpg",
      "https://strapi.monis.rent/uploads/6_in_1_Converter_Hub_new_1_612ef1b268.jpg",
      "https://strapi.monis.rent/uploads/6_in_1_Converter_Hub_new_2_4c522b64fc.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 5,
        "name": "Converter"
      }
    ],
    "brand": {
      "id": 16,
      "name": "Ugreen",
      "slug": "ugreen"
    },
    "variants": [],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/6-in-1-converter-hub.png",
    "addedToCanvas": false
  },
  {
    "id": 14,
    "documentId": "didgvpj8dpbj6qbsekioh2bu",
    "name": "Smart Power Strip 3",
    "slug": "international-power-strip",
    "sale": 0,
    "description": "Your ultimate connectivity companion incl. European (type F), American without ground (type A), Australian (type I), 3x USB ports with 2.0 m in length. ",
    "weeklyPrice": 1.5,
    "monthlyPrice": 4,
    "overOneMonthWeeklyPrice": 1,
    "images": [
      "https://strapi.monis.rent/uploads/Xiaomi_MI_Smart_Power_Strip_Plug_black_3965e07e42.jpg",
      "https://strapi.monis.rent/uploads/smart_power_strip_3_f77e066970.jpg",
      "https://strapi.monis.rent/uploads/smart_power_strip_4_aefd8758e4.jpg",
      "https://strapi.monis.rent/uploads/smart_power_strip_5_ca4d9c13df.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 11,
        "name": "Power Strip"
      }
    ],
    "brand": {
      "id": 2,
      "name": "Xiaomi",
      "slug": "xiaomi"
    },
    "variants": [],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/international-power-strip.png",
    "addedToCanvas": false
  },
  {
    "id": 16,
    "documentId": "kdtp30ewem6bpzfkidglr4g8",
    "name": "Monitor Light Bar",
    "slug": "metal-monitor-light-bar",
    "sale": null,
    "description": "Mijia dimmable light bar, changeable color (2700-6500K), Premium metal body, High Ra95 color rendering index, Magnetic rotation system. ",
    "weeklyPrice": 7,
    "monthlyPrice": 20,
    "overOneMonthWeeklyPrice": 5,
    "images": [
      "https://strapi.monis.rent/uploads/Monitor_Light_Bar_1_8e97972171.jpg",
      "https://strapi.monis.rent/uploads/Monitor_Light_Bar_3_8850801a33.jpg",
      "https://strapi.monis.rent/uploads/Monitor_Light_Bar_2_ecdd40552a.jpg",
      "https://strapi.monis.rent/uploads/Monitor_Light_Bar_4_2042dc6b76.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 31,
        "name": "Lighting"
      }
    ],
    "brand": null,
    "variants": [],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/metal-monitor-light-bar.png",
    "addedToCanvas": false
  },
  {
    "id": 17,
    "documentId": "k9hywfxltimcvjhus93pkkii",
    "name": "Adjustable Monitor Stand",
    "slug": "adjustable-monitor-stand",
    "sale": null,
    "description": "Adjustable height of 11-18cm, up to 15kg load bearing, ergonomic comfort and storage function compatible with all monitors.",
    "weeklyPrice": 3,
    "monthlyPrice": 8,
    "overOneMonthWeeklyPrice": 2,
    "images": [
      "https://strapi.monis.rent/uploads/Adjustable_Monitor_Stand_4_e6ae3a1d06.jpg",
      "https://strapi.monis.rent/uploads/Adjustable_Monitor_Stand_3_24820afeca.jpg",
      "https://strapi.monis.rent/uploads/Adjustable_Monitor_Stand_2_82a0f675c5.jpg",
      "https://strapi.monis.rent/uploads/Adjustable_Monitor_Stand_1_1c76d26460.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 9,
        "name": "Stand"
      }
    ],
    "brand": null,
    "variants": [],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/adjustable-monitor-stand.png",
    "addedToCanvas": false
  },
  {
    "id": 18,
    "documentId": "cvwemasxxfojbkdr9bczl34u",
    "name": "Apple Magic Trackpad",
    "slug": "apple-magic-trackpad",
    "sale": null,
    "description": "Multi-Touch Surface, Bluetooth-enabled, Rechargeable, Lightning cable included.",
    "weeklyPrice": 10,
    "monthlyPrice": 28,
    "overOneMonthWeeklyPrice": 7,
    "images": [
      "https://strapi.monis.rent/uploads/apple_magic_trackpad_1_5430d919cc.jpg",
      "https://strapi.monis.rent/uploads/apple_magic_trackpad_3_8ed9f47304.jpg",
      "https://strapi.monis.rent/uploads/apple_magic_trackpad_2_ec71f7a334.jpg",
      "https://strapi.monis.rent/uploads/Trackpad_new_2_2f6f5fbc58.jpg",
      "https://strapi.monis.rent/uploads/Trackpad_new_1_c387d59d7c.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 10,
        "name": "Mouse"
      }
    ],
    "brand": {
      "id": 1,
      "name": "Apple",
      "slug": "apple"
    },
    "variants": [],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/apple-magic-trackpad.png",
    "addedToCanvas": false
  },
  {
    "id": 19,
    "documentId": "iqcy85wjna3qty0p5nqacyws",
    "name": "Ergonomic Laptop Stand",
    "slug": "ergonomic-laptop-stand",
    "sale": 20,
    "description": "With all laptops from 10''-17\", raises and angles a laptop for comfortable and efficient use.",
    "weeklyPrice": 3,
    "monthlyPrice": 8,
    "overOneMonthWeeklyPrice": 2,
    "images": [
      "https://strapi.monis.rent/uploads/Laptop_stand_back_new2_91df29c3c8.jpg",
      "https://strapi.monis.rent/uploads/Ergonomic_Laptop_Stand_2_9d93e0b477.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 9,
        "name": "Stand"
      }
    ],
    "brand": null,
    "variants": [],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/ergonomic-laptop-stand.png",
    "addedToCanvas": false
  },
  {
    "id": 20,
    "documentId": "p48xamova8p9ldhlorb3t758",
    "name": "Dual-Band Wi-Fi 6 Router",
    "slug": "wi-fi-6-router-5-g",
    "sale": null,
    "description": "TP-Link Archer AX72 | AX5400, 5400 Mbps WiFi 6, 2.4GHz + 5GHz, up to 200+ devices, 4x LAN, 1x USB 3.0, 6× antennas, 64-bit Qualcomm CPU, TP-Link HomeShield. ",
    "weeklyPrice": 12,
    "monthlyPrice": 28,
    "overOneMonthWeeklyPrice": 7,
    "images": [
      "https://strapi.monis.rent/uploads/Archer_AX_72_AX_5400_Dual_Band_Gigabit_Wi_Fi_6_Router_4_69792f5825.jpg",
      "https://strapi.monis.rent/uploads/Archer_AX_72_AX_5400_Dual_Band_Gigabit_Wi_Fi_6_Router_3_142773c0b7.jpg",
      "https://strapi.monis.rent/uploads/Archer_AX_72_AX_5400_Dual_Band_Gigabit_Wi_Fi_6_Router_2_8d8b578ae6.jpg",
      "https://strapi.monis.rent/uploads/Archer_AX_72_AX_5400_Dual_Band_Gigabit_Wi_Fi_6_Router_1_02fb072dc8.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 12,
        "name": "WiFi"
      }
    ],
    "brand": {
      "id": 19,
      "name": "Tp-Link",
      "slug": "tp-link"
    },
    "variants": [],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/wi-fi-6-router-5-g.png",
    "addedToCanvas": false
  },
  {
    "id": 21,
    "documentId": "wsvyi1shii4vurlcrg3nue61",
    "name": "WiFi Range Extender",
    "slug": "wi-fi-range-extender",
    "sale": null,
    "description": "Up to 1200Mbps, 2.5GHz and 5GHz dual-band technology, ethernet port, plug and connect via phone.",
    "weeklyPrice": 4.5,
    "monthlyPrice": 12,
    "overOneMonthWeeklyPrice": 3,
    "images": [
      "https://strapi.monis.rent/uploads/Wifi_Range_Extender_AC_1200_6_0fe8118acf.jpg",
      "https://strapi.monis.rent/uploads/Wifi_Range_Extender_AC_1200_5_df4ba26f8f.jpg",
      "https://strapi.monis.rent/uploads/Wifi_Range_Extender_AC_1200_3_85f68c4efe.jpg",
      "https://strapi.monis.rent/uploads/Wifi_Range_Extender_AC_1200_4_02e8f515ba.jpg",
      "https://strapi.monis.rent/uploads/Wifi_Range_Extender_AC_1200_2_d59f53e8a6.jpg",
      "https://strapi.monis.rent/uploads/Wifi_Range_Extender_AC_1200_1_b114af5737.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 12,
        "name": "WiFi"
      }
    ],
    "brand": {
      "id": 2,
      "name": "Xiaomi",
      "slug": "xiaomi"
    },
    "variants": [],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/wi-fi-range-extender.png",
    "addedToCanvas": false
  },
  {
    "id": 23,
    "documentId": "b41s1ln9ntt7yq7ktd2gtib1",
    "name": "Logitech 4K Webcam",
    "slug": "logitech-4-k-webcam",
    "sale": null,
    "description": "Logitech Brio 4K 5x HD zoom, Integrated microphone, 4K Ultra HD video at 30-60fps, noise canceling, adjustable field of view, tripod mount. ",
    "weeklyPrice": 9,
    "monthlyPrice": 24,
    "overOneMonthWeeklyPrice": 6,
    "images": [
      "https://strapi.monis.rent/uploads/Logitech_Brio_4_K_Webcam_6_d7ea7e69b0.jpg",
      "https://strapi.monis.rent/uploads/Logitech_Brio_4_K_Webcam_5_12e2bca3e5.jpg",
      "https://strapi.monis.rent/uploads/Logitech_Brio_4_K_Webcam_4_4c432ccd7d.jpg",
      "https://strapi.monis.rent/uploads/Logitech_Brio_4_K_Webcam_3_5bb21d5a68.jpg",
      "https://strapi.monis.rent/uploads/Logitech_Brio_4_K_Webcam_1_c4128c23fb.jpg",
      "https://strapi.monis.rent/uploads/Logitech_Brio_4_K_Webcam_2_7e731edddb.jpg"
    ],
    "categories": [
      {
        "id": 7,
        "name": "Audio & Video",
        "slug": "audio-and-video"
      },
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 24,
        "name": "Webcam"
      }
    ],
    "brand": {
      "id": 15,
      "name": "Logitech",
      "slug": "logitech"
    },
    "variants": [],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/logitech-4-k-webcam.png",
    "addedToCanvas": false
  },
  {
    "id": 30,
    "documentId": "u1v78ibfvqwa2w7limno3q5l",
    "name": "Smart Power Strip 6",
    "slug": "smart-power-strip-6",
    "sale": null,
    "description": "Your ultimate connectivity companion incl. European (type F), American without ground (type A), Australian (type I), 3x USB ports with 2.0 m in length. ",
    "weeklyPrice": 3,
    "monthlyPrice": 8,
    "overOneMonthWeeklyPrice": 2,
    "images": [
      "https://strapi.monis.rent/uploads/Xiaomi_MI_Smart_Power_Strip_Plug_white_4b97124ba0.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_MI_Smart_Power_Strip_Plug_white2_1e624fe862.jpg",
      "https://strapi.monis.rent/uploads/smart_power_strip_7009c5deab.jpg",
      "https://strapi.monis.rent/uploads/smart_power_strip_2_8f455f81c4.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 11,
        "name": "Power Strip"
      }
    ],
    "brand": {
      "id": 2,
      "name": "Xiaomi",
      "slug": "xiaomi"
    },
    "variants": [],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/smart-power-strip-6.png",
    "addedToCanvas": false
  },
  {
    "id": 32,
    "documentId": "iasd0itc3b9kr9kv2bkgi84b",
    "name": "Apple Magic Keyboard",
    "slug": "apple-magic-keyboard",
    "sale": null,
    "description": "Touch ID, numeric keypad, wireless connection, Apple silicon, lightning port.",
    "weeklyPrice": 12,
    "monthlyPrice": 32,
    "overOneMonthWeeklyPrice": 8,
    "images": [
      "https://strapi.monis.rent/uploads/magic_keyboard_with_touch_id_1_7124075f1d.jpg",
      "https://strapi.monis.rent/uploads/magic_keyboard_with_touch_id_2_837cba49bb.jpg",
      "https://strapi.monis.rent/uploads/magic_keyboard_with_touch_id_3_e910c23c32.jpg",
      "https://strapi.monis.rent/uploads/magic_keyboard_with_touch_id_4_2e1ddcb698.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 30,
        "name": "Keyboard"
      }
    ],
    "brand": {
      "id": 1,
      "name": "Apple",
      "slug": "apple"
    },
    "variants": [
      {
        "id": 16,
        "monthlyPrice": 32
      },
      {
        "id": 21,
        "monthlyPrice": 32
      }
    ],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/apple-magic-keyboard.png",
    "addedToCanvas": false
  },
  {
    "id": 33,
    "documentId": "qde9xo1fisl7nc7phqimkerv",
    "name": "Apple Magic Mouse",
    "slug": "apple-magic-mouse",
    "sale": null,
    "description": "Multi-touch surface, wireless connectivity, automatic pairing.",
    "weeklyPrice": 9,
    "monthlyPrice": 24,
    "overOneMonthWeeklyPrice": 6,
    "images": [
      "https://strapi.monis.rent/uploads/Apple_Magic_Mouse_4_022f966524.jpg",
      "https://strapi.monis.rent/uploads/Apple_Magic_Mouse_3_5ac2047cde.jpg",
      "https://strapi.monis.rent/uploads/Apple_Magic_Mouse_1_d603900e78.jpg",
      "https://strapi.monis.rent/uploads/Apple_Magic_Mouse_2_2494b1d1d0.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 10,
        "name": "Mouse"
      }
    ],
    "brand": {
      "id": 1,
      "name": "Apple",
      "slug": "apple"
    },
    "variants": [],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/apple-magic-mouse.png",
    "addedToCanvas": false
  },
  {
    "id": 35,
    "documentId": "goeyjymhnyqceell6pwwcce1",
    "name": "Logitech MX Master Mouse S3",
    "slug": "logitech-mx-master-mouse-s3",
    "sale": 20,
    "description": "Compatible with Windows and macOS, wireless connection, 8,000 DPI Darkfield sensor up to 8,000 DPI, ergonomic design, 70 days with one charge. ",
    "weeklyPrice": 5,
    "monthlyPrice": 12,
    "overOneMonthWeeklyPrice": 3,
    "images": [
      "https://strapi.monis.rent/uploads/Logitech_S3_6_4cf1e523b8.jpg",
      "https://strapi.monis.rent/uploads/Logitech_S3_5_6c7ebd9183.jpg",
      "https://strapi.monis.rent/uploads/Logitech_S3_4_e52116e298.jpg",
      "https://strapi.monis.rent/uploads/Logitech_S3_3_27e04f3ba5.jpg",
      "https://strapi.monis.rent/uploads/Logitech_S3_2_8e346190e7.jpg",
      "https://strapi.monis.rent/uploads/Logitech_S3_1_40e28ce0e6.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 10,
        "name": "Mouse"
      }
    ],
    "brand": {
      "id": 15,
      "name": "Logitech",
      "slug": "logitech"
    },
    "variants": [],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/logitech-mx-master-mouse-s3.png",
    "addedToCanvas": false
  },
  {
    "id": 36,
    "documentId": "uzwebp93uvcczr92wzs69oka",
    "name": "Extension Cable",
    "slug": "extension-cable",
    "sale": null,
    "description": "Length from 2 - 10 meters, high-quality material, home and office use. ",
    "weeklyPrice": 0.8,
    "monthlyPrice": 3.2,
    "overOneMonthWeeklyPrice": 0.8,
    "images": [
      "https://strapi.monis.rent/uploads/extension_cable_547a728512.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 11,
        "name": "Power Strip"
      },
      {
        "id": 13,
        "name": "Cable"
      }
    ],
    "brand": null,
    "variants": [
      {
        "id": 14,
        "monthlyPrice": 2
      },
      {
        "id": 15,
        "monthlyPrice": 2
      },
      {
        "id": 17,
        "monthlyPrice": 3.6
      }
    ],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/extension-cable.png",
    "addedToCanvas": false
  },
  {
    "id": 44,
    "documentId": "xc7f498h69p6ja66ybyi2is0",
    "name": "USB-C to HDMI Display Cable",
    "slug": "usb-c-to-hdmi-display-cable",
    "sale": null,
    "description": "Universal compatible USB C to HDMI, up to 4K (3840x2160, Ultra HD), 1080P (Full HD), audio pass-thru uncompressed digital 7.1, 5.1 or 2 channels, Gold-plated connectors, support 144hz and lower 60Hz in 4K resolution.",
    "weeklyPrice": 1.5,
    "monthlyPrice": 4,
    "overOneMonthWeeklyPrice": 1,
    "images": [
      "https://strapi.monis.rent/uploads/USB_C_to_HDMI_Display_Cable_21f0cb1e2b.jpg",
      "https://strapi.monis.rent/uploads/USB_C_to_HDMI_cable_fd6c773996.jpg",
      "https://strapi.monis.rent/uploads/USB_C_to_HDMI_cable_3_c2f1630e85.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 13,
        "name": "Cable"
      }
    ],
    "brand": null,
    "variants": [],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/usb-c-to-hdmi-display-cable.png",
    "addedToCanvas": false
  },
  {
    "id": 48,
    "documentId": "wa17pndr9ynfpv6lgqdleoue",
    "name": "Mini DisplayPort to HDMI Adapter",
    "slug": "mini-display-port-to-hdmi-adapter",
    "sale": null,
    "description": "Connect your MacBook to your HDTV using the Mini DisplayPort to HDMI Adapter. Delivering both digital audio the adapter converts video to connect to any device enabled with HDMI technology.",
    "weeklyPrice": 1.5,
    "monthlyPrice": 4,
    "overOneMonthWeeklyPrice": 1,
    "images": [
      "https://strapi.monis.rent/uploads/Belkin_4_K_Mini_Display_Port_to_HDMI_Adapter1_a1328b288b.jpg",
      "https://strapi.monis.rent/uploads/Belkin_4_K_Mini_Display_Port_to_HDMI_Adapter2_3fda8230aa.jpg",
      "https://strapi.monis.rent/uploads/Belkin_4_K_Mini_Display_Port_to_HDMI_Adapter3_e906a9686c.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 13,
        "name": "Cable"
      }
    ],
    "brand": null,
    "variants": [],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/mini-display-port-to-hdmi-adapter.png",
    "addedToCanvas": false
  },
  {
    "id": 50,
    "documentId": "uvgz8dcloib68abipngh7shu",
    "name": "USB-C to DisplayPort Cable",
    "slug": "usb-c-to-display-port-cable",
    "sale": null,
    "description": "Up to 8K @60Hz, 4K @144Hz, 2K @165Hz, universal compatible USB-C to DisplayPort 1.4 cable, bandwidth up to 32.4 Gbps, optimal for gaming and direct laptop-to-monitor connections.",
    "weeklyPrice": 1.5,
    "monthlyPrice": 4,
    "overOneMonthWeeklyPrice": 1,
    "images": [
      "https://strapi.monis.rent/uploads/USB_C_to_Display_Port_Cable_new_8b1864b821.jpg",
      "https://strapi.monis.rent/uploads/USB_C_to_Display_Port_Cable_4_ea43494957.jpg",
      "https://strapi.monis.rent/uploads/USB_C_to_Display_Port_Cable_2_e76a4e9adc.jpg",
      "https://strapi.monis.rent/uploads/USB_C_to_Display_Port_Cable_3_071624bae7.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 13,
        "name": "Cable"
      }
    ],
    "brand": null,
    "variants": [],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/usb-c-to-display-port-cable.png",
    "addedToCanvas": false
  },
  {
    "id": 119,
    "documentId": "x0c97l45v9gxifoggbjt2rvx",
    "name": "Portable TV Stand ",
    "slug": "portable-tv-stand",
    "sale": null,
    "description": "Oximus TC6100 TV stand, supports 32–90\" screens, up to 70kg, height adjustable, Eiffel-style heavy-duty steel frame, built-in wheels for mobility, integrated accessory shelf, compact and portable design.",
    "weeklyPrice": 7,
    "monthlyPrice": 16,
    "overOneMonthWeeklyPrice": 4,
    "images": [
      "https://strapi.monis.rent/uploads/Oximus_TC_6100_2_5b3b7d0822.jpg",
      "https://strapi.monis.rent/uploads/Oximus_TC_6100_1_8a9669002a.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 9,
        "name": "Stand"
      }
    ],
    "brand": null,
    "variants": [],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/portable-tv-stand.png",
    "addedToCanvas": false
  },
  {
    "id": 130,
    "documentId": "a5t3mfr7iy7i7df18gocl0rp",
    "name": "USB-C 3.1 100W 10Gbps Cable",
    "slug": "usb-c-3-1-100-w-10-gbps-cable",
    "sale": null,
    "description": "USB-C 3.1 Gen 2, 10Gbps data transfer, 100W (20V/5A) PD charging, 4K@60Hz video output, Thunderbolt 3 compatible, supports QC 3.0 & PD 3.0, nylon braided.",
    "weeklyPrice": 1.5,
    "monthlyPrice": 4,
    "overOneMonthWeeklyPrice": 1,
    "images": [
      "https://strapi.monis.rent/uploads/USB_C_3_1_100_W_10_Gbps_Cable_5_e809734c67.jpg",
      "https://strapi.monis.rent/uploads/USB_C_3_1_100_W_10_Gbps_Cable_3_0d1fbe36bc.jpg",
      "https://strapi.monis.rent/uploads/USB_C_3_1_100_W_10_Gbps_Cable_2_e25557066e.jpg",
      "https://strapi.monis.rent/uploads/USB_C_3_1_100_W_10_Gbps_Cable_1_6542107fe5.jpg",
      "https://strapi.monis.rent/uploads/USB_C_3_1_100_W_10_Gbps_Cable_4_53d64e25a7.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 13,
        "name": "Cable"
      }
    ],
    "brand": null,
    "variants": [],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/usb-c-3-1-100-w-10-gbps-cable.png",
    "addedToCanvas": false
  },
  {
    "id": 132,
    "documentId": "y50di6grkh48zrf6tkh627fb",
    "name": "DisplayPort 1.4 4K Cable",
    "slug": "display-port-1-4-4-k-cable",
    "sale": 50,
    "description": "DisplayPort 1.4, 8K@60Hz, 4K@144Hz, 1080p@240Hz, 32.4Gbps bandwidth, Adaptive Sync, G-Sync & FreeSync compatible, dynamic HDR, 32-bit audio support, gold-plated connectors, pure copper conductor, 1 meter length.",
    "weeklyPrice": 1,
    "monthlyPrice": 2,
    "overOneMonthWeeklyPrice": 0.5,
    "images": [
      "https://strapi.monis.rent/uploads/Displayport_cable_1_8345698159.jpg",
      "https://strapi.monis.rent/uploads/Displayport_cable_5_c309f8977b.jpg",
      "https://strapi.monis.rent/uploads/Displayport_cable_4_7099fc806c.jpg",
      "https://strapi.monis.rent/uploads/Displayport_cable_3_6c1e4c5eba.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 13,
        "name": "Cable"
      }
    ],
    "brand": {
      "id": 16,
      "name": "Ugreen",
      "slug": "ugreen"
    },
    "variants": [
      {
        "id": 62,
        "monthlyPrice": 4
      }
    ],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/display-port-1-4-4-k-cable.png",
    "addedToCanvas": false
  },
  {
    "id": 133,
    "documentId": "fwaca4a412gnlkwyzohsjpyk",
    "name": "Thunderbolt 5 USB-C Cable",
    "slug": "thunderbolt-5-usb-c-cable",
    "sale": null,
    "description": "Thunderbolt 5, 80Gbps data transfer, 240W PD charging, dual 6K or 8K@60Hz video, PCIe tunneling, USB4/Thunderbolt 4/3 compatible, braided cable, gold-plated connectors.",
    "weeklyPrice": 2,
    "monthlyPrice": 6,
    "overOneMonthWeeklyPrice": 1.5,
    "images": [
      "https://strapi.monis.rent/uploads/Thunderbolt_5_Cable_5_bc864bbb0f.jpg",
      "https://strapi.monis.rent/uploads/Thunderbolt_5_Cable_4_2860aa219f.jpg",
      "https://strapi.monis.rent/uploads/Thunderbolt_5_Cable_1_0339590bea.jpg",
      "https://strapi.monis.rent/uploads/Thunderbolt_5_Cable_2_2aae1a0a45.jpg",
      "https://strapi.monis.rent/uploads/Thunderbolt_5_Cable_3_526998399e.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 13,
        "name": "Cable"
      }
    ],
    "brand": {
      "id": 16,
      "name": "Ugreen",
      "slug": "ugreen"
    },
    "variants": [],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/thunderbolt-5-usb-c-cable.png",
    "addedToCanvas": false
  },
  {
    "id": 135,
    "documentId": "sim15ck1r75byh8js8pejw8v",
    "name": "Display Docking Station",
    "slug": "display-docking-station",
    "sale": null,
    "description": "DisplayLink triple display dock, 100W USB‑C laptop charging, USB‑C/USB‑A 10 Gbps ports, Gigabit Ethernet, audio I/O, 4K@60Hz & 2.5K monitor support, ABS compact body.",
    "weeklyPrice": 8,
    "monthlyPrice": 18,
    "overOneMonthWeeklyPrice": 4.5,
    "images": [
      "https://strapi.monis.rent/uploads/Display_Docking_Station_29c69a673e.jpg",
      "https://strapi.monis.rent/uploads/Display_Docking_Station_2_589dcd2e9b.jpg",
      "https://strapi.monis.rent/uploads/Display_Docking_Station_3_eba8127e45.jpg",
      "https://strapi.monis.rent/uploads/Display_Docking_Station_4_9d6ec4c4e0.jpg",
      "https://strapi.monis.rent/uploads/Display_Docking_Station_5_a962f62e25.jpg",
      "https://strapi.monis.rent/uploads/Display_Docking_Station_6_02184cb2c8.jpg",
      "https://strapi.monis.rent/uploads/Display_Docking_Station_7_290675651b.jpg"
    ],
    "categories": [
      {
        "id": 3,
        "name": "Office Accessories",
        "slug": "office-accessories"
      }
    ],
    "tags": [
      {
        "id": 5,
        "name": "Converter"
      }
    ],
    "brand": null,
    "variants": [
      {
        "id": 65,
        "monthlyPrice": 18
      }
    ],
    "primaryCategory": "office-accessories",
    "canvasImage": "/images/canvas/display-docking-station.png",
    "addedToCanvas": false
  },
  {
    "id": 12,
    "documentId": "yx1vlbht6c5uw0sk2il2mnb7",
    "name": "Smart Air Purifier",
    "slug": "smart-air-purifier",
    "sale": null,
    "description": "50m² coverage, 5-layer filtration, UV-LED sterilization, CADR 443 m³/h, 32dB sleep mode, smart app control, real-time air quality display, 40W power, 5.2kg, Xiaomi Home compatible",
    "weeklyPrice": 11,
    "monthlyPrice": 28,
    "overOneMonthWeeklyPrice": 7,
    "images": [
      "https://strapi.monis.rent/uploads/Smart_Air_Purifier_6_5_bad4579786.jpg",
      "https://strapi.monis.rent/uploads/Smart_Air_Purifier_6_4_f54c3fba3c.jpg",
      "https://strapi.monis.rent/uploads/Smart_Air_Purifier_6_3_1d1ed2b830.jpg",
      "https://strapi.monis.rent/uploads/Smart_Air_Purifier_6_2_ce0d355728.jpg",
      "https://strapi.monis.rent/uploads/Smart_Air_Purifier_6_1_ac6c6e543f.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 34,
        "name": "Air Care"
      }
    ],
    "brand": {
      "id": 2,
      "name": "Xiaomi",
      "slug": "xiaomi"
    },
    "variants": [
      {
        "id": 82,
        "monthlyPrice": 28
      }
    ],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/smart-air-purifier.png",
    "addedToCanvas": false
  },
  {
    "id": 54,
    "documentId": "e2l1m6p48vens2islslbau28",
    "name": "Washing machine 7kg",
    "slug": "washing-machine-7kg",
    "sale": null,
    "description": "Up to 7kg capacity, Quick wash in 18 minutes, Delayed start of washing, Drum cleaning",
    "weeklyPrice": 19,
    "monthlyPrice": 53.2,
    "overOneMonthWeeklyPrice": 13.3,
    "images": [
      "https://strapi.monis.rent/uploads/Washer_Samsung_WW_70_T3020_WW_1_a82f1bb83d.jpg",
      "https://strapi.monis.rent/uploads/Washer_Samsung_WW_70_T3020_WW_2_96eecd454d.jpg",
      "https://strapi.monis.rent/uploads/Washer_Samsung_WW_70_T3020_WW_3_b80ce69675.jpg",
      "https://strapi.monis.rent/uploads/Washer_Samsung_WW_70_T3020_WW_4_b380c0a216.jpg",
      "https://strapi.monis.rent/uploads/Washer_Samsung_WW_70_T3020_WW_5_cca666b4fa.jpg",
      "https://strapi.monis.rent/uploads/Washer_Samsung_WW_70_T3020_WW_7_ca47e31ff6.jpg",
      "https://strapi.monis.rent/uploads/Washer_Samsung_WW_70_T3020_WW_6_0672981d4f.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 16,
        "name": "Laundry Essentials"
      }
    ],
    "brand": null,
    "variants": [],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/washing-machine-7kg.png",
    "addedToCanvas": false
  },
  {
    "id": 55,
    "documentId": "p47zjmef1612e44qjv7mbnct",
    "name": "3 in 1 Blender",
    "slug": "3-in-1-blender",
    "sale": null,
    "description": "KLAZ 3-in-1 Blender, 1.5L capacity, 500W motor, blend, grind, and chop all in one device.",
    "weeklyPrice": 5,
    "monthlyPrice": 13,
    "overOneMonthWeeklyPrice": 3.25,
    "images": [
      "https://strapi.monis.rent/uploads/KLAZ_3_in_1_Blender_1_e4ed6edf96.jpg",
      "https://strapi.monis.rent/uploads/KLAZ_3_in_1_Blender_2_01846c1c63.jpg",
      "https://strapi.monis.rent/uploads/KLAZ_3_in_1_Blender_4_b7215816d0.jpg",
      "https://strapi.monis.rent/uploads/KLAZ_3_in_1_Blender_3_8100adaff7.jpg",
      "https://strapi.monis.rent/uploads/KLAZ_3_in_1_Blender_5_3e29d171fb.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 15,
        "name": "Kitchen Appliances"
      }
    ],
    "brand": null,
    "variants": [],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/3-in-1-blender.png",
    "addedToCanvas": false
  },
  {
    "id": 57,
    "documentId": "z67kx9af7tfj7vlm5puiw5mg",
    "name": "Dolce Gusto Capsule Coffee Machine",
    "slug": "capsule-coffee-machine",
    "sale": null,
    "description": "15-bar pump pressure, 0.8 liters, 1500W, Adjustable for different cup sizes, Energy-saving feature, Hot & cold beverage preparation.",
    "weeklyPrice": 12,
    "monthlyPrice": 33.6,
    "overOneMonthWeeklyPrice": 8.4,
    "images": [
      "https://strapi.monis.rent/uploads/Dolce_Gusto_Type_9781_5_dd90ffc8b2.jpg",
      "https://strapi.monis.rent/uploads/Dolce_Gusto_Type_9781_4_920fb94386.jpg",
      "https://strapi.monis.rent/uploads/Dolce_Gusto_Type_9781_3_6cf032eede.jpg",
      "https://strapi.monis.rent/uploads/Dolce_Gusto_Type_9781_1_e2a980ebf1.jpg",
      "https://strapi.monis.rent/uploads/Dolce_Gusto_Type_9781_6_152d3829b4.jpg",
      "https://strapi.monis.rent/uploads/Dolce_Gusto_Type_9781_2_05bb5206d3.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 15,
        "name": "Kitchen Appliances"
      },
      {
        "id": 33,
        "name": "Coffee Maker"
      }
    ],
    "brand": {
      "id": 24,
      "name": "Dolce Gusto",
      "slug": "dolce-gusto"
    },
    "variants": [],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/capsule-coffee-machine.png",
    "addedToCanvas": false
  },
  {
    "id": 60,
    "documentId": "pt1uf2r0m7kpz7nnmce1219u",
    "name": "Table Fan",
    "slug": "table-fan",
    "sale": null,
    "description": "20 inches, 70W motor, Oscillation, Adjustable height, Multiple speed options.",
    "weeklyPrice": 5,
    "monthlyPrice": 14,
    "overOneMonthWeeklyPrice": 3.5,
    "images": [
      "https://strapi.monis.rent/uploads/Kris_Table_Fan_4_fba4785b6b.jpg",
      "https://strapi.monis.rent/uploads/Kris_Table_Fan_3_cc36853e97.jpg",
      "https://strapi.monis.rent/uploads/Kris_Table_Fan_2_338d0677b3.jpg",
      "https://strapi.monis.rent/uploads/Kris_Table_Fan_1_8faea156b1.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [],
    "brand": null,
    "variants": [],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/table-fan.png",
    "addedToCanvas": false
  },
  {
    "id": 66,
    "documentId": "z0vwjhym46u3ij26m9gx39ji",
    "name": "2 in 1 Washing machine",
    "slug": "2-in-1-washing-machine",
    "sale": null,
    "description": "Up to 11kg washing capacity, up to 7kg drying capacity, EcoBubble™ technology, AI Control panel, 1,400 RPM spin speed, Hygiene Steam function, Air Wash function, Digital Inverter Motor, SmartThings™ compatibility, Energy efficiency class A.",
    "weeklyPrice": 24,
    "monthlyPrice": 67.2,
    "overOneMonthWeeklyPrice": 16.8,
    "images": [
      "https://strapi.monis.rent/uploads/2_in_1_Washing_machine_1_1527e869e8.jpg",
      "https://strapi.monis.rent/uploads/2_in_1_Washing_machine_2_5df16b7b9f.jpg",
      "https://strapi.monis.rent/uploads/2_in_1_Washing_machine_3_051355c255.jpg",
      "https://strapi.monis.rent/uploads/2_in_1_Washing_machine_4_53b0e044c0.jpg",
      "https://strapi.monis.rent/uploads/2_in_1_Washing_machine_5_9c7b30d800.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 16,
        "name": "Laundry Essentials"
      }
    ],
    "brand": null,
    "variants": [],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/2-in-1-washing-machine.png",
    "addedToCanvas": false
  },
  {
    "id": 70,
    "documentId": "hcp92erls5i22i4rp6j5grfa",
    "name": "Microwave",
    "slug": "microwave",
    "sale": null,
    "description": "23 liters capacity, 800W power output, 6 power levels, Triple distribution system, Ceramic enamel (scratch-resistant and easy to clean), LED display, Touch control, Auto-Cook programs, Defrost function, Turntable size: 28 cm.",
    "weeklyPrice": 6,
    "monthlyPrice": 15.6,
    "overOneMonthWeeklyPrice": 3.9,
    "images": [
      "https://strapi.monis.rent/uploads/Microwave_435dc5759b.jpg",
      "https://strapi.monis.rent/uploads/Microwave_2_b0bcbf6657.jpg",
      "https://strapi.monis.rent/uploads/Microwave_3_4944d62b32.jpg",
      "https://strapi.monis.rent/uploads/Microwave_4_71221dcb43.jpg",
      "https://strapi.monis.rent/uploads/Microwave_5_4debf71cf7.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 15,
        "name": "Kitchen Appliances"
      }
    ],
    "brand": null,
    "variants": [],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/microwave.png",
    "addedToCanvas": false
  },
  {
    "id": 73,
    "documentId": "kpwrcdbkdssxzoe6mngyvwvw",
    "name": "Hanger Bundle",
    "slug": "hanger-bundle",
    "sale": null,
    "description": "17 ¾ inches width, ½ inch thick, Solid wood, Acrylic paint, 8 hangers per pack.\n",
    "weeklyPrice": 1.5,
    "monthlyPrice": 6,
    "overOneMonthWeeklyPrice": 1.5,
    "images": [
      "https://strapi.monis.rent/uploads/Hanger_Bundle_1_e538364409.jpg",
      "https://strapi.monis.rent/uploads/Hanger_Bundle_2_4faf90991d.jpg",
      "https://strapi.monis.rent/uploads/Hanger_Bundle_4_07709f723a.jpg",
      "https://strapi.monis.rent/uploads/Hanger_Bundle_3_0bfb1f0033.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 16,
        "name": "Laundry Essentials"
      }
    ],
    "brand": {
      "id": 25,
      "name": "Ikea",
      "slug": null
    },
    "variants": [],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/hanger-bundle.png",
    "addedToCanvas": false
  },
  {
    "id": 74,
    "documentId": "t58b1do3bw94f8rqy3g0j3x9",
    "name": "Clothes Rack",
    "slug": "clothes-rack",
    "sale": null,
    "description": "100 cm width, 45 cm depth, height: 151 cm, max load: 20 kg, steel material, polyester powder coating, 2.7 kg.",
    "weeklyPrice": 2,
    "monthlyPrice": 8,
    "overOneMonthWeeklyPrice": 2,
    "images": [
      "https://strapi.monis.rent/uploads/Cloths_Rack_1_31865a537e.jpg",
      "https://strapi.monis.rent/uploads/Cloths_Rack_3_e9dcf51c07.jpg",
      "https://strapi.monis.rent/uploads/Cloths_Rack_2_e529bc2106.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 16,
        "name": "Laundry Essentials"
      }
    ],
    "brand": {
      "id": 25,
      "name": "Ikea",
      "slug": null
    },
    "variants": [],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/clothes-rack.png",
    "addedToCanvas": false
  },
  {
    "id": 75,
    "documentId": "gs49iyfacb4ex6tq4w4i40sb",
    "name": "Drying Rack",
    "slug": "drying-rack",
    "sale": null,
    "description": "99 cm width, 39 cm depth, 79 cm height, 9 meters drying capacity, Steel, polyester powder coating, 2.1 kg.",
    "weeklyPrice": 4,
    "monthlyPrice": 11.2,
    "overOneMonthWeeklyPrice": 2.8,
    "images": [
      "https://strapi.monis.rent/uploads/Drying_Rack_1_808f3ffdc7.jpg",
      "https://strapi.monis.rent/uploads/Drying_Rack_2_dcf8133b64.jpg",
      "https://strapi.monis.rent/uploads/Drying_Rack_3_4499aa8584.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 16,
        "name": "Laundry Essentials"
      }
    ],
    "brand": {
      "id": 25,
      "name": "Ikea",
      "slug": null
    },
    "variants": [],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/drying-rack.png",
    "addedToCanvas": false
  },
  {
    "id": 76,
    "documentId": "aarf21mbvu343vy4z12o8v87",
    "name": "Ironing Board",
    "slug": "ironing-board",
    "sale": null,
    "description": "120 cm length, 37 cm width, 60-90 cm height, steel, polyester powder coating, 100% cotton cover, polyurethane foam padding, 5.2 kg.",
    "weeklyPrice": 4,
    "monthlyPrice": 11.2,
    "overOneMonthWeeklyPrice": 2.8,
    "images": [
      "https://strapi.monis.rent/uploads/Ironing_Board_1_2d7a7a9d95.jpg",
      "https://strapi.monis.rent/uploads/Ironing_Board_4_26499d4fc3.jpg",
      "https://strapi.monis.rent/uploads/Ironing_Board_2_0aba3f584b.jpg",
      "https://strapi.monis.rent/uploads/Ironing_Board_3_cda195c3f1.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 16,
        "name": "Laundry Essentials"
      }
    ],
    "brand": {
      "id": 25,
      "name": "Ikea",
      "slug": null
    },
    "variants": [],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/ironing-board.png",
    "addedToCanvas": false
  },
  {
    "id": 77,
    "documentId": "z60seutabynru4s15h0i220n",
    "name": "Steam Iron",
    "slug": "steam-iron",
    "sale": null,
    "description": "26 cm length, 11 cm width, 13 cm height, 180 cm cord length, water tank capacity 160 ml, 1200W power, 0.9 kg.\n",
    "weeklyPrice": 4,
    "monthlyPrice": 11.2,
    "overOneMonthWeeklyPrice": 2.8,
    "images": [
      "https://strapi.monis.rent/uploads/Iron_3df40eabbf.jpg",
      "https://strapi.monis.rent/uploads/Iron_2_3da051063c.jpg",
      "https://strapi.monis.rent/uploads/Iron_3_a1f685a434.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 16,
        "name": "Laundry Essentials"
      }
    ],
    "brand": null,
    "variants": [],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/steam-iron.png",
    "addedToCanvas": false
  },
  {
    "id": 78,
    "documentId": "qdkno48syjak6plpbh5mry07",
    "name": "Nespresso Capsule Coffee Machine",
    "slug": "nespresso-inissia",
    "sale": null,
    "description": "19-bar pump pressure, 0.7-liter water tank, 1260W power, Adjustable for different cup sizes, Energy-saving auto shut-off feature, Fast 25-second heat-up time.",
    "weeklyPrice": 12,
    "monthlyPrice": 31.2,
    "overOneMonthWeeklyPrice": 7.8,
    "images": [
      "https://strapi.monis.rent/uploads/Nespresso_Inissia_M105_2_8f9255da68.jpg",
      "https://strapi.monis.rent/uploads/Nespresso_Inissia_M105_1_15ddd47055.jpg",
      "https://strapi.monis.rent/uploads/Nespresso_Inissia_M105_3_997aec672f.jpg",
      "https://strapi.monis.rent/uploads/Nespresso_Inissia_M105_4_23d649e5b5.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 15,
        "name": "Kitchen Appliances"
      },
      {
        "id": 33,
        "name": "Coffee Maker"
      }
    ],
    "brand": {
      "id": 8,
      "name": "Nespresso",
      "slug": "nespresso"
    },
    "variants": [],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/nespresso-inissia.png",
    "addedToCanvas": false
  },
  {
    "id": 80,
    "documentId": "o8xci1q2yeg23oy23xhjxj3l",
    "name": "Kettle",
    "slug": "kettle",
    "sale": null,
    "description": "1.8-liter capacity, 1500W power, Automatic shut-off, Boil-dry protection, 360-degree swivel base, Concealed heating element, Stainless steel and plastic construction, Water level indicator, 70 cm cord length, Lightweight design.",
    "weeklyPrice": 2.5,
    "monthlyPrice": 7,
    "overOneMonthWeeklyPrice": 1.75,
    "images": [
      "https://strapi.monis.rent/uploads/Kettle_1_82d5a63e48.jpg",
      "https://strapi.monis.rent/uploads/Kettle_2_37dc90d557.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 15,
        "name": "Kitchen Appliances"
      }
    ],
    "brand": null,
    "variants": [],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/kettle.png",
    "addedToCanvas": false
  },
  {
    "id": 120,
    "documentId": "zq2ojaiull3tvn7wr695qygt",
    "name": "Mini Bar Fridge",
    "slug": "mini-bar-fridge",
    "sale": null,
    "description": "GEA GMB 50 mini bar, 46L capacity, 0°C to 8°C cooling range, matt grey finish, R600a refrigerant, 90W power, analog thermostat, recessed handle with door lock, compact and portable design.",
    "weeklyPrice": 6,
    "monthlyPrice": 14,
    "overOneMonthWeeklyPrice": 3.5,
    "images": [
      "https://strapi.monis.rent/uploads/Mini_Bar_1_1305a9b18c.jpg",
      "https://strapi.monis.rent/uploads/Mini_Bar_2_4273d31610.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 15,
        "name": "Kitchen Appliances"
      }
    ],
    "brand": null,
    "variants": [],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/mini-bar-fridge.png",
    "addedToCanvas": false
  },
  {
    "id": 122,
    "documentId": "kmxwqviycoyxf1zy180rzzy4",
    "name": "Starlink Kit (incl. plan)",
    "slug": "starlink-kit-incl-plan",
    "sale": 20,
    "description": "Wi-Fi 6 router with dual-band (2.4 GHz/5 GHz) support, satellite antenna with motorized auto-adjustment, throughput speed: up to 220 Mbps, latency: 20-40 ms, IPv4 and IPv6 support, AES encryption, power input: 100-240V AC, weather-resistant design (IP65), weight: 4.2 kg, plug-and-go setup, requires clear sky view.",
    "weeklyPrice": 68,
    "monthlyPrice": 236,
    "overOneMonthWeeklyPrice": 59,
    "images": [
      "https://strapi.monis.rent/uploads/Starlink_V4_Gen_3_7_41ef714dbb.jpg",
      "https://strapi.monis.rent/uploads/Starlink_V4_Gen_3_6_c15e64d37b.jpg",
      "https://strapi.monis.rent/uploads/Starlink_V4_Gen_3_3_9762f68bcf.jpg",
      "https://strapi.monis.rent/uploads/Starlink_V4_Gen_3_8_1277c7256c.jpg",
      "https://strapi.monis.rent/uploads/Starlink_V4_Gen_3_2_13ff7268d4.jpg",
      "https://strapi.monis.rent/uploads/Starklink_3_cab0d87bbe.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 12,
        "name": "WiFi"
      }
    ],
    "brand": {
      "id": 11,
      "name": "Starlink",
      "slug": "starlink"
    },
    "variants": [
      {
        "id": 38,
        "monthlyPrice": 236
      },
      {
        "id": 39,
        "monthlyPrice": 196
      }
    ],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/starlink-kit-incl-plan.png",
    "addedToCanvas": false
  },
  {
    "id": 147,
    "documentId": "qp9bopux9g6ew395xakael5e",
    "name": "Hue Signe Gradient Lamp",
    "slug": "hue-signe-gradient-lamp",
    "sale": null,
    "description": "Multicolour gradient smart light, 730 – 1,040 lm brightness, 2000 – 6500 K colour range, Bluetooth & Zigbee, >25,000 h LED lifespan, IP20, aluminium body, dimmable via app/switch, voice control (Alexa/Google/Siri), 100–240 V, 2 m cable, 55.3 cm height, 0.72 kg.",
    "weeklyPrice": 12,
    "monthlyPrice": 32,
    "overOneMonthWeeklyPrice": 8,
    "images": [
      "https://strapi.monis.rent/uploads/Philips_Hue_Signe_gradient_table_lamp_new_e4eeba8c56.jpg",
      "https://strapi.monis.rent/uploads/Philips_Hue_Signe_gradient_table_lamp_2_33ac45c981.jpg",
      "https://strapi.monis.rent/uploads/Philips_Hue_Signe_gradient_table_lamp_3_20e9721028.jpg",
      "https://strapi.monis.rent/uploads/Philips_Hue_Signe_gradient_table_lamp_6_c4abe870f0.jpg",
      "https://strapi.monis.rent/uploads/Philips_Hue_Signe_gradient_table_lamp_4_05b8a80fc2.jpg",
      "https://strapi.monis.rent/uploads/Philips_Hue_Signe_gradient_table_lamp_7_d2b47f9405.jpg",
      "https://strapi.monis.rent/uploads/Philips_Hue_Signe_gradient_table_lamp_5_5232793c0f.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 31,
        "name": "Lighting"
      }
    ],
    "brand": {
      "id": 30,
      "name": "Philips Hue",
      "slug": null
    },
    "variants": [
      {
        "id": 79,
        "monthlyPrice": 32
      },
      {
        "id": 97,
        "monthlyPrice": 32
      }
    ],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/hue-signe-gradient-lamp.png",
    "addedToCanvas": false
  },
  {
    "id": 148,
    "documentId": "lx13nvgg4ybn6juvxpegxujl",
    "name": "Smart Air Purifier Elite",
    "slug": "smart-air-purifier-elite",
    "sale": null,
    "description": "Effective area up to 125 m², 600 m³/h CADR particle, 592 m³/h pollen CADR, removes 99.98% particles ≥0.3 µm, eliminates 99.9% H1N1 & allergens, TÜV Rheinland Allergy Care, LED UV‑C + plasma sterilization, real‑time PM2.5/PM10 sensors, OLED display, ultra‑quiet 20.2 dB sleep mode, smart app + voice control, 3‑in‑1 filtration, silver/white finish.",
    "weeklyPrice": 18,
    "monthlyPrice": 44,
    "overOneMonthWeeklyPrice": 11,
    "images": [
      "https://strapi.monis.rent/uploads/Xiaomi_Smart_Air_Purifier_Elite_1_90abdbb814.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_Smart_Air_Purifier_Elite_2_681383e408.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_Smart_Air_Purifier_Elite_7_8f02cca3b2.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_Smart_Air_Purifier_Elite_5_4cba0b832b.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_Smart_Air_Purifier_Elite_3_4ea645d7cf.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_Smart_Air_Purifier_Elite_4_4e0d130eab.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_Smart_Air_Purifier_Elite_6_99d097fb82.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_Smart_Air_Purifier_Elite_8_671ab54149.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 34,
        "name": "Air Care"
      }
    ],
    "brand": {
      "id": 2,
      "name": "Xiaomi",
      "slug": "xiaomi"
    },
    "variants": [
      {
        "id": 81,
        "monthlyPrice": 56
      }
    ],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/smart-air-purifier-elite.png",
    "addedToCanvas": false
  },
  {
    "id": 149,
    "documentId": "n36yyzbr9eqeczbhyus5lk9a",
    "name": "Bosch Coffee Maker",
    "slug": "bosch-coffee-maker",
    "sale": null,
    "description": "Filter coffee maker, 1200 W power, 1.4 L water tank (10–15 cups), removable water tank, drip‑stop system, auto‑off after 40 min, swing‑out filter holder, glass carafe with aroma protection, easy‑clean design, black finish.",
    "weeklyPrice": 5,
    "monthlyPrice": 12,
    "overOneMonthWeeklyPrice": 3,
    "images": [
      "https://strapi.monis.rent/uploads/Bosch_Drip_95f3cf0130.jpg",
      "https://strapi.monis.rent/uploads/Bosch_Drip_2_3b25c202dc.jpg",
      "https://strapi.monis.rent/uploads/Bosch_Drip_4_2da2540c32.jpg",
      "https://strapi.monis.rent/uploads/Bosch_Drip_3_5c8d855967.jpg",
      "https://strapi.monis.rent/uploads/Bosch_Drip_5_59eb6ab63f.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 33,
        "name": "Coffee Maker"
      },
      {
        "id": 15,
        "name": "Kitchen Appliances"
      }
    ],
    "brand": {
      "id": 31,
      "name": "Bosch",
      "slug": null
    },
    "variants": [
      {
        "id": 85,
        "monthlyPrice": 12
      }
    ],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/bosch-coffee-maker.png",
    "addedToCanvas": false
  },
  {
    "id": 150,
    "documentId": "gke5sii75mfq4xlbyxd9ivbf",
    "name": "Nespresso Essenza Coffee Machine",
    "slug": "nespresso-essenza-coffee-machine",
    "sale": 20,
    "description": "19-bar pressure pump, 0.6-liter removable water tank, 1260W power, 2 programmable cup sizes (Espresso & Lungo), Fast 25-second heat-up, Energy-saving auto shut-off, Compact & minimalist design.",
    "weeklyPrice": 12,
    "monthlyPrice": 28,
    "overOneMonthWeeklyPrice": 7,
    "images": [
      "https://strapi.monis.rent/uploads/NESPRESSO_Essenza_Mini_2_4ea4cc0abc.jpg",
      "https://strapi.monis.rent/uploads/NESPRESSO_Essenza_Mini_1_b87883f961.jpg",
      "https://strapi.monis.rent/uploads/NESPRESSO_Essenza_Mini_5_16f2c52e15.jpg",
      "https://strapi.monis.rent/uploads/NESPRESSO_Essenza_Mini_4_700383ee47.jpg",
      "https://strapi.monis.rent/uploads/NESPRESSO_Essenza_Mini_3_9430fa033d.jpg",
      "https://strapi.monis.rent/uploads/NESPRESSO_Essenza_Mini_6_da629b4f03.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 33,
        "name": "Coffee Maker"
      },
      {
        "id": 15,
        "name": "Kitchen Appliances"
      }
    ],
    "brand": {
      "id": 8,
      "name": "Nespresso",
      "slug": "nespresso"
    },
    "variants": [
      {
        "id": 86,
        "monthlyPrice": 28
      }
    ],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/nespresso-essenza-coffee-machine.png",
    "addedToCanvas": false
  },
  {
    "id": 152,
    "documentId": "uc9gkf3e608bpoceycye6365",
    "name": "Smart Dehumidifier Lite",
    "slug": "smart-dehumidifier-lite",
    "sale": null,
    "description": "13 L/day dehumidification, 3.0 L water tank, smart Wi‑Fi control, 38 dB quiet mode, clothes drying mode, sleep mode, 140 m³/h airflow, automatic shut‑off when full, R290 refrigerant, 190 W rated power",
    "weeklyPrice": 9,
    "monthlyPrice": 24,
    "overOneMonthWeeklyPrice": 6,
    "images": [
      "https://strapi.monis.rent/uploads/Xiaomi_Smart_Dehumidifier_Lite_2_1e722aab84.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_Smart_Dehumidifier_Lite_1_07c0107c79.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_Smart_Dehumidifier_Lite_4_c149a7cf92.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_Smart_Dehumidifier_Lite_3_643529c29b.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_Smart_Dehumidifier_Lite_6_bcdd28b5cc.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_Smart_Dehumidifier_Lite_5_17491a0e16.jpg"
    ],
    "categories": [
      {
        "id": 10,
        "name": "Smart Home",
        "slug": "smart-home"
      }
    ],
    "tags": [
      {
        "id": 34,
        "name": "Air Care"
      }
    ],
    "brand": {
      "id": 2,
      "name": "Xiaomi",
      "slug": "xiaomi"
    },
    "variants": [
      {
        "id": 89,
        "monthlyPrice": 24
      }
    ],
    "primaryCategory": "smart-home",
    "canvasImage": "/images/canvas/smart-dehumidifier-lite.png",
    "addedToCanvas": false
  },
  {
    "id": 38,
    "documentId": "z0qf8g7u1rnkv5tgry15o8ue",
    "name": "Sony PlayStation®5",
    "slug": "play-station-5",
    "sale": 20,
    "description": "Resolution up to 8K, 4K 120, HDR-ready, 1TB SSD, disc port, DualSense wireless controller, adaptive triggers, haptic feedback, built-in microphone. \n",
    "weeklyPrice": 39,
    "monthlyPrice": 112,
    "overOneMonthWeeklyPrice": 28,
    "images": [
      "https://strapi.monis.rent/uploads/Monis_PS_5_Titel_Photo_e3d9eb0af1.jpg",
      "https://strapi.monis.rent/uploads/sony_playstation_5_3_8b4b91510c.jpg",
      "https://strapi.monis.rent/uploads/sony_playstation_5_4_bf0e849cef.jpg",
      "https://strapi.monis.rent/uploads/Monis_PS_5_Titel_2_06bfed5a38.jpg",
      "https://strapi.monis.rent/uploads/sony_playstation_5_1_19295d980c.jpg"
    ],
    "categories": [
      {
        "id": 8,
        "name": "Gaming",
        "slug": "gaming"
      }
    ],
    "tags": [
      {
        "id": 23,
        "name": "Game Console"
      }
    ],
    "brand": {
      "id": 3,
      "name": "Sony",
      "slug": "sony"
    },
    "variants": [
      {
        "id": 46,
        "monthlyPrice": 112
      },
      {
        "id": 47,
        "monthlyPrice": 112
      }
    ],
    "primaryCategory": "gaming",
    "canvasImage": "/images/canvas/play-station-5.png",
    "addedToCanvas": false
  },
  {
    "id": 39,
    "documentId": "kznueb5jny1xt8ij2q01ht05",
    "name": "PS5 Wireless Controller",
    "slug": "ps-5-wireless-controller",
    "sale": null,
    "description": "1x DualSense™ wireless controller, haptic feedback, adaptive triggers, built-in microphones, signature comfort. ",
    "weeklyPrice": 6,
    "monthlyPrice": 24,
    "overOneMonthWeeklyPrice": 6,
    "images": [
      "https://strapi.monis.rent/uploads/Sony_charging_station_4_d0825bba0c.jpg",
      "https://strapi.monis.rent/uploads/Sony_charging_station_2_869fbf3267.jpg",
      "https://strapi.monis.rent/uploads/Sony_charging_station_3_6c8149855b.jpg",
      "https://strapi.monis.rent/uploads/Sony_charging_station_1_ff85e4a2c5.jpg"
    ],
    "categories": [
      {
        "id": 8,
        "name": "Gaming",
        "slug": "gaming"
      }
    ],
    "tags": [
      {
        "id": 22,
        "name": "Controller"
      }
    ],
    "brand": {
      "id": 3,
      "name": "Sony",
      "slug": "sony"
    },
    "variants": [],
    "primaryCategory": "gaming",
    "canvasImage": "/images/canvas/ps-5-wireless-controller.png",
    "addedToCanvas": false
  },
  {
    "id": 52,
    "documentId": "olw4b3htmhlo3ck7ea4ovbj9",
    "name": "50'' Smart TV 4K",
    "slug": "smart-tv-4-k-50-grom-rent",
    "sale": null,
    "description": "4K UHD (3840 x 2160 pixels), HDR technology, Dolby Digital Plus, Voice control, Wi-Fi 5, Bluetooth 5.2, Slim design, VESA mount compatible, Optical audio out, Ethernet, RF input for TV tuners.\n",
    "weeklyPrice": 22,
    "monthlyPrice": 61.6,
    "overOneMonthWeeklyPrice": 15.4,
    "images": [
      "https://strapi.monis.rent/uploads/Smart_TV_4_K_50_1_9de8d7fa6b.jpg",
      "https://strapi.monis.rent/uploads/Smart_TV_4_K_50_2_484cfba35e.jpg",
      "https://strapi.monis.rent/uploads/Smart_TV_4_K_50_3_54afca66ae.jpg",
      "https://strapi.monis.rent/uploads/Smart_TV_4_K_50_4_f3aef0f400.jpg",
      "https://strapi.monis.rent/uploads/Smart_TV_4_K_50_5_550f53d67f.jpg",
      "https://strapi.monis.rent/uploads/Smart_TV_4_K_50_6_0b7938fd7d.jpg"
    ],
    "categories": [
      {
        "id": 8,
        "name": "Gaming",
        "slug": "gaming"
      }
    ],
    "tags": [
      {
        "id": 14,
        "name": "TV"
      }
    ],
    "brand": {
      "id": 18,
      "name": "Samsung",
      "slug": "samsung"
    },
    "variants": [],
    "primaryCategory": "gaming",
    "canvasImage": "/images/canvas/smart-tv-4-k-50-grom-rent.png",
    "addedToCanvas": false
  },
  {
    "id": 53,
    "documentId": "nt39m962pekbh2rdrzs8lw8j",
    "name": "Sony PSVR2 VR Headset",
    "slug": "sony-psvr-2-vr-headset",
    "sale": null,
    "description": "Playstation VR2, OLED display, 4K HDR, 4 embedded cameras, eye tracking, Bluetooth® Ver. 5.1​ , USB-C charging, Built-in microphone, 90Hz - 120Hz refresh rate ",
    "weeklyPrice": 54,
    "monthlyPrice": 108,
    "overOneMonthWeeklyPrice": 27,
    "images": [
      "https://strapi.monis.rent/uploads/Sony_PSVR_2_VR_Headset_1_2662290f33.jpg",
      "https://strapi.monis.rent/uploads/Sony_PSVR_2_VR_Headset_3_2d5cf3df21.jpg",
      "https://strapi.monis.rent/uploads/Sony_PSVR_2_VR_Headset_2_4ebe9b6533.jpg",
      "https://strapi.monis.rent/uploads/Sony_PSVR_2_VR_Headset_5_db8ef64047.jpg",
      "https://strapi.monis.rent/uploads/Sony_PSVR_2_VR_Headset_4_b31c874d7b.jpg"
    ],
    "categories": [
      {
        "id": 8,
        "name": "Gaming",
        "slug": "gaming"
      }
    ],
    "tags": [
      {
        "id": 22,
        "name": "Controller"
      }
    ],
    "brand": {
      "id": 3,
      "name": "Sony",
      "slug": "sony"
    },
    "variants": [],
    "primaryCategory": "gaming",
    "canvasImage": "/images/canvas/sony-psvr-2-vr-headset.png",
    "addedToCanvas": false
  },
  {
    "id": 56,
    "documentId": "wqupz60j9rcby7889dx9uhy0",
    "name": "Sony PlayStation 5",
    "slug": "sony-play-station-5",
    "sale": null,
    "description": "Resolution up to 8K, 4K 120, HDR-ready, 825 GB SSD, 16 GB GDDR6, disc port/digital, DualSense wireless controller, adaptive triggers, haptic feedback, built-in microphone.",
    "weeklyPrice": 56,
    "monthlyPrice": 224,
    "overOneMonthWeeklyPrice": 56,
    "images": [
      "https://strapi.monis.rent/uploads/Sony_Play_Station_5_1_83581eeb3e.jpg",
      "https://strapi.monis.rent/uploads/Sony_Play_Station_5_2_3e46519c69.jpg",
      "https://strapi.monis.rent/uploads/Sony_Play_Station_5_3_808eaa624e.jpg",
      "https://strapi.monis.rent/uploads/Sony_Play_Station_5_4_9ab0d66862.jpg",
      "https://strapi.monis.rent/uploads/Sony_Play_Station_5_5_e29aa9f466.jpg"
    ],
    "categories": [
      {
        "id": 8,
        "name": "Gaming",
        "slug": "gaming"
      }
    ],
    "tags": [
      {
        "id": 23,
        "name": "Game Console"
      }
    ],
    "brand": {
      "id": 3,
      "name": "Sony",
      "slug": "sony"
    },
    "variants": [
      {
        "id": 28,
        "monthlyPrice": 112
      },
      {
        "id": 29,
        "monthlyPrice": 112
      }
    ],
    "primaryCategory": "gaming",
    "canvasImage": "/images/canvas/sony-play-station-5.png",
    "addedToCanvas": false
  },
  {
    "id": 58,
    "documentId": "w8wlh1x8i1d1idcm30a7v7wr",
    "name": "55'' Smart TV 4K",
    "slug": "smart-tv-4-k-55",
    "sale": null,
    "description": "4K UHD (3840 x 2160 pixels), HDR technology, Dolby Digital Plus, Voice control, Wi-Fi 5, Bluetooth 5.2, Slim design, VESA mount compatible, Optical audio out, Ethernet, RF input for TV tuners.",
    "weeklyPrice": 29,
    "monthlyPrice": 75.4,
    "overOneMonthWeeklyPrice": 18.85,
    "images": [
      "https://strapi.monis.rent/uploads/55_4_K_TV_5_6d395b4acc.jpg",
      "https://strapi.monis.rent/uploads/55_4_K_TV_3_be3ca11f40.jpg",
      "https://strapi.monis.rent/uploads/55_4_K_TV_2_8ff0da9510.jpg",
      "https://strapi.monis.rent/uploads/55_4_K_TV_4_5cabc9c8a8.jpg",
      "https://strapi.monis.rent/uploads/55_4_K_TV_1_59095330d7.jpg"
    ],
    "categories": [
      {
        "id": 8,
        "name": "Gaming",
        "slug": "gaming"
      }
    ],
    "tags": [
      {
        "id": 14,
        "name": "TV"
      }
    ],
    "brand": {
      "id": 18,
      "name": "Samsung",
      "slug": "samsung"
    },
    "variants": [],
    "primaryCategory": "gaming",
    "canvasImage": "/images/canvas/smart-tv-4-k-55.png",
    "addedToCanvas": false
  },
  {
    "id": 59,
    "documentId": "of1kml2tht2p9ahg6sou1cmu",
    "name": "65'' Smart TV 4K",
    "slug": "smart-tv-4-k-65",
    "sale": null,
    "description": "4K UHD (3840 x 2160 pixels), HDR technology, Dolby Digital Plus, Voice control, Wi-Fi 5, Bluetooth 5.2, Slim design, VESA mount compatible, Optical audio out, Ethernet, RF input for TV tuners.",
    "weeklyPrice": 42,
    "monthlyPrice": 117.6,
    "overOneMonthWeeklyPrice": 29.4,
    "images": [
      "https://strapi.monis.rent/uploads/smart_tv_4k_65_1_7f45a982ed.jpg",
      "https://strapi.monis.rent/uploads/smart_tv_4k_65_2_cab492b837.jpg",
      "https://strapi.monis.rent/uploads/smart_tv_4k_65_4_ecf803b927.jpg",
      "https://strapi.monis.rent/uploads/smart_tv_4k_65_3_96219d4519.jpg",
      "https://strapi.monis.rent/uploads/smart_tv_4k_65_5_25ba0126b3.jpg"
    ],
    "categories": [
      {
        "id": 8,
        "name": "Gaming",
        "slug": "gaming"
      }
    ],
    "tags": [
      {
        "id": 14,
        "name": "TV"
      }
    ],
    "brand": {
      "id": 18,
      "name": "Samsung",
      "slug": "samsung"
    },
    "variants": [],
    "primaryCategory": "gaming",
    "canvasImage": "/images/canvas/smart-tv-4-k-65.png",
    "addedToCanvas": false
  },
  {
    "id": 79,
    "documentId": "ydqe0jxh9x2d6usfx12zag3x",
    "name": "43\" Smart TV 4K",
    "slug": "43-smart-tv-4-k",
    "sale": null,
    "description": "4K UHD (3840 x 2160 pixels), HDR10+ technology, Dolby Digital Plus, Voice control (Alexa, Google Assistant, Bixby), Wi-Fi, Bluetooth, Slim design, VESA mount compatible, HDMI (x3), USB (x1), Ethernet, Optical audio out, RF input for TV tuners.",
    "weeklyPrice": 17,
    "monthlyPrice": 47.6,
    "overOneMonthWeeklyPrice": 11.9,
    "images": [
      "https://strapi.monis.rent/uploads/Smart_TV_4_K_43_1_8c5b8dbc8b.jpg",
      "https://strapi.monis.rent/uploads/Smart_TV_4_K_43_2_1b072bd206.jpg",
      "https://strapi.monis.rent/uploads/Smart_TV_4_K_43_3_961337c350.jpg",
      "https://strapi.monis.rent/uploads/Smart_TV_4_K_43_4_47fac47e11.jpg"
    ],
    "categories": [
      {
        "id": 8,
        "name": "Gaming",
        "slug": "gaming"
      }
    ],
    "tags": [
      {
        "id": 14,
        "name": "TV"
      }
    ],
    "brand": {
      "id": 18,
      "name": "Samsung",
      "slug": "samsung"
    },
    "variants": [],
    "primaryCategory": "gaming",
    "canvasImage": "/images/canvas/43-smart-tv-4-k.png",
    "addedToCanvas": false
  },
  {
    "id": 128,
    "documentId": "jblyxwcxfbtab4gkjzvvhwme",
    "name": "Nintendo Switch 2",
    "slug": "nintendo-switch-2",
    "sale": 10,
    "description": "7\" OLED display, detachable Joy-Con controllers, preinstalled Mario Kart World, TV & handheld mode, multiplayer ready, 256GB storage, HDMI & USB-C included.",
    "weeklyPrice": 29,
    "monthlyPrice": 76,
    "overOneMonthWeeklyPrice": 19,
    "images": [
      "https://strapi.monis.rent/uploads/Nintendo_Switch_2_3_207ed0a9cd.jpg",
      "https://strapi.monis.rent/uploads/Nintendo_Switch_2_4_5a0911a95c.jpg",
      "https://strapi.monis.rent/uploads/Nintendo_Switch_2_2_32b9956d0d.jpg",
      "https://strapi.monis.rent/uploads/Nintendo_Switch_2_7_c801a8382a.jpg",
      "https://strapi.monis.rent/uploads/Nintendo_Switch_2_6_a8764fecd5.jpg",
      "https://strapi.monis.rent/uploads/Nintendo_Switch_2_5_92e7fe0e9f.jpg"
    ],
    "categories": [
      {
        "id": 8,
        "name": "Gaming",
        "slug": "gaming"
      }
    ],
    "tags": [
      {
        "id": 23,
        "name": "Game Console"
      }
    ],
    "brand": {
      "id": 23,
      "name": "Nintendo",
      "slug": "nintendo"
    },
    "variants": [
      {
        "id": 54,
        "monthlyPrice": 89
      }
    ],
    "primaryCategory": "gaming",
    "canvasImage": "/images/canvas/nintendo-switch-2.png",
    "addedToCanvas": false
  },
  {
    "id": 129,
    "documentId": "r6iw5gav5d0fj54hpojd9514",
    "name": "Switch 2 Controller Pack",
    "slug": "switch-2-controller-pack",
    "sale": null,
    "description": "2x Joy-Con controller pairs (Light Blue + Red), 2x Powerwave multifunctional grips, 1 Powerwave quad charging stand.",
    "weeklyPrice": 18,
    "monthlyPrice": 48,
    "overOneMonthWeeklyPrice": 12,
    "images": [
      "https://strapi.monis.rent/uploads/Nintendo_Switch_2_extra_controller_1_6508ccd5e2.jpg",
      "https://strapi.monis.rent/uploads/Nintendo_Switch_2_extra_controller_3_5644ab9af6.jpg",
      "https://strapi.monis.rent/uploads/Nintendo_Switch_2_extra_controller_2_f02741577b.jpg",
      "https://strapi.monis.rent/uploads/Nintendo_Switch_2_extra_controller_4_191456407a.jpg"
    ],
    "categories": [
      {
        "id": 8,
        "name": "Gaming",
        "slug": "gaming"
      }
    ],
    "tags": [
      {
        "id": 22,
        "name": "Controller"
      }
    ],
    "brand": null,
    "variants": [
      {
        "id": 55,
        "monthlyPrice": 48
      }
    ],
    "primaryCategory": "gaming",
    "canvasImage": "/images/canvas/switch-2-controller-pack.png",
    "addedToCanvas": false
  },
  {
    "id": 131,
    "documentId": "jj4fg3996vhhfhzch9qg18s4",
    "name": "PS5 Disc Games",
    "slug": "ps-5-games",
    "sale": null,
    "description": "Featuring NBA 2K25, Call of Duty Black Ops 6, EA Sports FC 25, Gran Turismo 7, Grand Theft Auto V, Minecraft and more.",
    "weeklyPrice": 10,
    "monthlyPrice": 36,
    "overOneMonthWeeklyPrice": 9,
    "images": [
      "https://strapi.monis.rent/uploads/PS_5_Games_Titel_Photo_0946d017bb_bea93fb984.jpg",
      "https://strapi.monis.rent/uploads/FC_26_PS_5_Disc_7275e18521.jpg",
      "https://strapi.monis.rent/uploads/COD_7_PS_5_Disc_feabf062c4.jpg",
      "https://strapi.monis.rent/uploads/2k25_PS_5_Disc_b1c1306137.jpg",
      "https://strapi.monis.rent/uploads/COD_6_PS_5_Disc_a3bdfc2311.jpg",
      "https://strapi.monis.rent/uploads/FC_25_PS_5_Disc_a0e2c1d03e.jpg",
      "https://strapi.monis.rent/uploads/Gran_Turismo_7_PS_5_Disc_830e1f7add.jpg",
      "https://strapi.monis.rent/uploads/Minecraft_PS_5_Disc_45a811f743.jpg",
      "https://strapi.monis.rent/uploads/GTA_PS_5_Disc_00969cf118.jpg"
    ],
    "categories": [
      {
        "id": 8,
        "name": "Gaming",
        "slug": "gaming"
      }
    ],
    "tags": [
      {
        "id": 35,
        "name": "Games"
      }
    ],
    "brand": null,
    "variants": [
      {
        "id": 56,
        "monthlyPrice": 12
      },
      {
        "id": 57,
        "monthlyPrice": 12
      },
      {
        "id": 58,
        "monthlyPrice": 12
      },
      {
        "id": 59,
        "monthlyPrice": 12
      },
      {
        "id": 60,
        "monthlyPrice": 12
      },
      {
        "id": 61,
        "monthlyPrice": 12
      },
      {
        "id": 66,
        "monthlyPrice": 20
      },
      {
        "id": 76,
        "monthlyPrice": 16
      },
      {
        "id": 80,
        "monthlyPrice": 20
      }
    ],
    "primaryCategory": "gaming",
    "canvasImage": "/images/canvas/ps-5-games.png",
    "addedToCanvas": false
  },
  {
    "id": 10,
    "documentId": "zazgzms4yo2x209qr5n3f3tm",
    "name": "Foldable Walking Pad R2 Pro",
    "slug": "foldable-walk-pad",
    "sale": null,
    "description": "Kingsmith Walking Pad R2 Pro with a speed of 0.5–12 km/h, Bluetooth, Remote control, PC display, 918W DC low noise brushless motor.",
    "weeklyPrice": 32,
    "monthlyPrice": 96,
    "overOneMonthWeeklyPrice": 24,
    "images": [
      "https://strapi.monis.rent/uploads/Walking_pad_new_05f1ab2d48.jpg",
      "https://strapi.monis.rent/uploads/Kingsmith_R2_Pro_R_2_Pro_2_564a755ba3.jpg",
      "https://strapi.monis.rent/uploads/Kingsmith_R2_Pro_R_2_Pro_3_5a15a789f6.jpg",
      "https://strapi.monis.rent/uploads/Kingsmith_R2_Pro_R_2_Pro_4_5579dbb087.jpg",
      "https://strapi.monis.rent/uploads/Kingsmith_R2_Pro_R_2_Pro_6_8c8b6517f5.jpg",
      "https://strapi.monis.rent/uploads/Kingsmith_R2_Pro_R_2_Pro_5_0132dd7f93.jpg"
    ],
    "categories": [
      {
        "id": 4,
        "name": "Health & Fitness",
        "slug": "health-and-fitness"
      }
    ],
    "tags": [
      {
        "id": 26,
        "name": "Cardio Equipment"
      }
    ],
    "brand": {
      "id": 13,
      "name": "Kingsmith",
      "slug": "kingsmith"
    },
    "variants": [],
    "primaryCategory": "health-and-fitness",
    "canvasImage": "/images/canvas/foldable-walk-pad.png",
    "addedToCanvas": false
  },
  {
    "id": 29,
    "documentId": "zshz0dt5serxgo1ypzfcvxh7",
    "name": "Home Spinning Bike",
    "slug": "home-spinning-bike-yesoul-S3",
    "sale": 15,
    "description": "Yesoul Smart Exercise Bike S3 with magnetic resistance, Bluetooth and maximum weight of 120kg. ",
    "weeklyPrice": 29,
    "monthlyPrice": 76,
    "overOneMonthWeeklyPrice": 19,
    "images": [
      "https://strapi.monis.rent/uploads/Home_Spinning_Bike_4_45de07b098.jpg",
      "https://strapi.monis.rent/uploads/Home_Spinning_Bike_1_578686290e.jpg",
      "https://strapi.monis.rent/uploads/Home_Spinning_Bike_3_c67d0c88db.jpg",
      "https://strapi.monis.rent/uploads/Home_Spinning_Bike_2_07eac075fb.jpg",
      "https://strapi.monis.rent/uploads/Home_Spinning_Bike_5_27cda78d89.jpg"
    ],
    "categories": [
      {
        "id": 4,
        "name": "Health & Fitness",
        "slug": "health-and-fitness"
      }
    ],
    "tags": [
      {
        "id": 26,
        "name": "Cardio Equipment"
      }
    ],
    "brand": {
      "id": 26,
      "name": "Yesoul",
      "slug": null
    },
    "variants": [],
    "primaryCategory": "health-and-fitness",
    "canvasImage": "/images/canvas/home-spinning-bike-yesoul-S3.png",
    "addedToCanvas": false
  },
  {
    "id": 45,
    "documentId": "ui92jh8ww4v0o9vcijkkjuib",
    "name": "Adjustable Dumbbell Weight Set",
    "slug": "adjustable-dumbbell-weight-set",
    "sale": null,
    "description": "Up to 50kg adjustable dumbbells and barbells, rubber grips, carrying case for easy transport and storage.",
    "weeklyPrice": 12,
    "monthlyPrice": 24,
    "overOneMonthWeeklyPrice": 6,
    "images": [
      "https://strapi.monis.rent/uploads/Dumbbell_Barbell_50kg_Set_3_731d6080d4.jpg",
      "https://strapi.monis.rent/uploads/Dumbbell_Barbell_20kg_Set_5_a5807157cf.jpg",
      "https://strapi.monis.rent/uploads/Dumbbell_Barbell_50kg_Set_2_1272e468be.jpg"
    ],
    "categories": [
      {
        "id": 4,
        "name": "Health & Fitness",
        "slug": "health-and-fitness"
      }
    ],
    "tags": [
      {
        "id": 27,
        "name": "Weight Training"
      }
    ],
    "brand": null,
    "variants": [
      {
        "id": 50,
        "monthlyPrice": 16
      },
      {
        "id": 51,
        "monthlyPrice": 24
      }
    ],
    "primaryCategory": "health-and-fitness",
    "canvasImage": "/images/canvas/adjustable-dumbbell-weight-set.png",
    "addedToCanvas": false
  },
  {
    "id": 103,
    "documentId": "vfashil5do0fuo6aaoqmsz0u",
    "name": "Massage Gun",
    "slug": "massage-gun",
    "sale": null,
    "description": "Xiaomi Massage Gun: 3 Speed Levels (1,800 RPM, 2,400 RPM, 3,200 RPM), 5 Interchangeable Massage Heads, Quiet Motor (Noise Level: ≤45 dB), 2,600 mAh Lithium-Ion Battery, Up to 5 Hours of Battery Life, 10mm Deep Tissue Penetration, 570g Lightweight Design, Type-C Charging Port, Anti-Slip Ergonomic Grip.",
    "weeklyPrice": 7,
    "monthlyPrice": 16,
    "overOneMonthWeeklyPrice": 4,
    "images": [
      "https://strapi.monis.rent/uploads/Massage_Gun_2_a8d7d7bda8.jpg",
      "https://strapi.monis.rent/uploads/Massage_Gun_1_a6b2297128.jpg",
      "https://strapi.monis.rent/uploads/Massage_Gun_3_daeb6ddd8c.jpg",
      "https://strapi.monis.rent/uploads/Massage_Gun_4_88105e9ee2.jpg",
      "https://strapi.monis.rent/uploads/Massage_Gun_5_4fa4506f30.jpg",
      "https://strapi.monis.rent/uploads/Massage_Gun_6_5128431fa4.jpg"
    ],
    "categories": [
      {
        "id": 4,
        "name": "Health & Fitness",
        "slug": "health-and-fitness"
      }
    ],
    "tags": [
      {
        "id": 28,
        "name": "Muscle Recovery"
      }
    ],
    "brand": {
      "id": 2,
      "name": "Xiaomi",
      "slug": "xiaomi"
    },
    "variants": [],
    "primaryCategory": "health-and-fitness",
    "canvasImage": "/images/canvas/massage-gun.png",
    "addedToCanvas": false
  },
  {
    "id": 145,
    "documentId": "st4fvukwhybnmywv0kq4zywv",
    "name": "Red Light Therapy Panel",
    "slug": "red-light-therapy-panel",
    "sale": 20,
    "description": "1500W output, 180 dual-chip LEDs, 5 wavelengths (630nm, 660nm, 810nm, 830nm, 850nm), >190mW/cm² irradiance, 30° convex lens angle, zero EMF, digital display, RED & NIR control, timer function, wall-mountable, full-body coverage, 100,000h lifespan, 35.8×7.7×2.4\", 14 lbs.",
    "weeklyPrice": 14,
    "monthlyPrice": 32,
    "overOneMonthWeeklyPrice": 8,
    "images": [
      "https://strapi.monis.rent/uploads/Red_Light_Therapy_Panel_5_c895a06430.jpg",
      "https://strapi.monis.rent/uploads/Red_Light_Therapy_Panel_8_8f2e2867ec.jpg",
      "https://strapi.monis.rent/uploads/Red_Light_Therapy_Panel_4_70938cd0ef.jpg",
      "https://strapi.monis.rent/uploads/Red_Light_Therapy_Panel_1_287535d60c.jpg",
      "https://strapi.monis.rent/uploads/Red_Light_Therapy_Panel_2_7bbc43a347.jpg",
      "https://strapi.monis.rent/uploads/Red_Light_Therapy_Panel_3_d01eaf413e.jpg"
    ],
    "categories": [
      {
        "id": 4,
        "name": "Health & Fitness",
        "slug": "health-and-fitness"
      }
    ],
    "tags": [
      {
        "id": 28,
        "name": "Muscle Recovery"
      }
    ],
    "brand": null,
    "variants": [
      {
        "id": 77,
        "monthlyPrice": 56
      }
    ],
    "primaryCategory": "health-and-fitness",
    "canvasImage": "/images/canvas/red-light-therapy-panel.png",
    "addedToCanvas": false
  },
  {
    "id": 41,
    "documentId": "t7ip01i3ctwgt63618mnb9dg",
    "name": "Marshall Woburn III Bluetooth",
    "slug": "marshall-woburn-ii-bluetooth",
    "sale": 20,
    "description": "Bluetooth 5.0, 1\" tweeters and dual 5.25\" subwoofers, powered by class D amplifiers, RCA and 3.5mm inputs, analog controls for fine-tuning bass, treble, and volume, 110 watts of power.",
    "weeklyPrice": 24,
    "monthlyPrice": 68,
    "overOneMonthWeeklyPrice": 17,
    "images": [
      "https://strapi.monis.rent/uploads/marshall_woburn_2_1_227171e0f8.jpg",
      "https://strapi.monis.rent/uploads/marshall_woburn_2_4_7b19267fc5.jpg",
      "https://strapi.monis.rent/uploads/marshall_woburn_2_2_8a1f02e7e4.jpg",
      "https://strapi.monis.rent/uploads/marshall_woburn_2_5_57aa2cb850.jpg",
      "https://strapi.monis.rent/uploads/marshall_woburn_2_7_3060f89cc0.jpg",
      "https://strapi.monis.rent/uploads/marshall_woburn_2_6_5dc4f77448.jpg"
    ],
    "categories": [
      {
        "id": 7,
        "name": "Audio & Video",
        "slug": "audio-and-video"
      }
    ],
    "tags": [
      {
        "id": 21,
        "name": "Speaker"
      }
    ],
    "brand": {
      "id": 12,
      "name": "Marshall",
      "slug": "marshall"
    },
    "variants": [],
    "primaryCategory": "audio-and-video",
    "canvasImage": "/images/canvas/marshall-woburn-ii-bluetooth.png",
    "addedToCanvas": false
  },
  {
    "id": 65,
    "documentId": "i7bu2g74jhk11pwgv15ph3j4",
    "name": "Wanbo T6 Projector ",
    "slug": "wanbo-t6-projector",
    "sale": null,
    "description": "Full HD (1920 x 1080), 550 ANSI Lumens, Projection size up to 120 inches, Built-in stereo speakers, Android operating system, Wi-Fi, Bluetooth, HDMI, USB, AV, 3.5mm audio jack, Contrast ratio: 2000:1. ",
    "weeklyPrice": 19,
    "monthlyPrice": 53.2,
    "overOneMonthWeeklyPrice": 13.3,
    "images": [
      "https://strapi.monis.rent/uploads/Projector_Wanbo_T6_Max_1_aa4529e8fd.jpg",
      "https://strapi.monis.rent/uploads/Projector_Wanbo_T6_Max_3_b979cbc5b7.jpg",
      "https://strapi.monis.rent/uploads/Projector_Wanbo_T6_Max_2_0b8cb227e3.jpg",
      "https://strapi.monis.rent/uploads/Projector_Wanbo_T6_Max_4_8b514ca74d.jpg",
      "https://strapi.monis.rent/uploads/Projector_Wanbo_T6_Max_5_0008650398.jpg"
    ],
    "categories": [
      {
        "id": 7,
        "name": "Audio & Video",
        "slug": "audio-and-video"
      }
    ],
    "tags": [
      {
        "id": 17,
        "name": "Projector"
      }
    ],
    "brand": {
      "id": 27,
      "name": "Wanbo",
      "slug": null
    },
    "variants": [],
    "primaryCategory": "audio-and-video",
    "canvasImage": "/images/canvas/wanbo-t6-projector.png",
    "addedToCanvas": false
  },
  {
    "id": 125,
    "documentId": "mt0fbak413gcu42fcdbt14wg",
    "name": "Podcast Microphone Kit",
    "slug": "podcast-microphone-kit",
    "sale": null,
    "description": "Shure MV7/MV7+ Podcast Kit Bundle, XLR, USB, 3.5mm monitor output, dynamic sound, 50 to 16,000 Hz, XLR -55 dBV/Pa (1.78 mV) at 1 kHz, Shure Plus MOTIV app.",
    "weeklyPrice": 18,
    "monthlyPrice": 48,
    "overOneMonthWeeklyPrice": 12,
    "images": [
      "https://strapi.monis.rent/uploads/Shure_MV_7_Podcast_Microphone_Kit_1_fefd9453fb.jpg",
      "https://strapi.monis.rent/uploads/Shure_MV_7_Podcast_Microphone_Kit_3_26a4e8e416.jpg",
      "https://strapi.monis.rent/uploads/Shure_1_39eb4c4e05.jpg",
      "https://strapi.monis.rent/uploads/Shure_2_c15111598e.jpg",
      "https://strapi.monis.rent/uploads/Shure_MV_7_Podcast_Microphone_Kit_2_1ad9595eee.jpg",
      "https://strapi.monis.rent/uploads/Podcast_Microphone_Display_73db6d9760.jpg",
      "https://strapi.monis.rent/uploads/Shure_MV_7_Podcast_Microphone_Kit_6_1c70f57a71.jpg"
    ],
    "categories": [
      {
        "id": 7,
        "name": "Audio & Video",
        "slug": "audio-and-video"
      }
    ],
    "tags": [
      {
        "id": 25,
        "name": "Microphone"
      }
    ],
    "brand": {
      "id": 17,
      "name": "Shure",
      "slug": "shure"
    },
    "variants": [
      {
        "id": 44,
        "monthlyPrice": 48
      },
      {
        "id": 45,
        "monthlyPrice": 56
      }
    ],
    "primaryCategory": "audio-and-video",
    "canvasImage": "/images/canvas/podcast-microphone-kit.png",
    "addedToCanvas": false
  },
  {
    "id": 127,
    "documentId": "cksb7svb9rbvg4t8b9tw5d3c",
    "name": "XLR Female to 3.5mm Cable",
    "slug": "xlr-female-to-3-5mm-cable",
    "sale": null,
    "description": "Canare XLR Female to 3.5mm Gold-Plated Audio Cable, 2 meters, Model L-2T2S, Japan Standard, gold-plated connectors, compatible with Podcast Microphone Kit.",
    "weeklyPrice": 1,
    "monthlyPrice": 6,
    "overOneMonthWeeklyPrice": 1.5,
    "images": [
      "https://strapi.monis.rent/uploads/XLR_to_3_5mm_Cable_Photo_1_37b141dafc.jpg",
      "https://strapi.monis.rent/uploads/XLR_to_3_5mm_Cable_Photo_2_88c916667f.jpg",
      "https://strapi.monis.rent/uploads/XLR_to_3_5mm_Cable_Photo_3_909cb5e7b7.jpg",
      "https://strapi.monis.rent/uploads/XLR_to_3_5mm_Cable_Photo_4_1c4d38b717.jpg"
    ],
    "categories": [
      {
        "id": 7,
        "name": "Audio & Video",
        "slug": "audio-and-video"
      }
    ],
    "tags": [
      {
        "id": 13,
        "name": "Cable"
      }
    ],
    "brand": null,
    "variants": [
      {
        "id": 53,
        "monthlyPrice": 6
      }
    ],
    "primaryCategory": "audio-and-video",
    "canvasImage": "/images/canvas/xlr-female-to-3-5mm-cable.png",
    "addedToCanvas": false
  },
  {
    "id": 134,
    "documentId": "odvttlgug6t10fnc4sts8dme",
    "name": "Apple HomePod",
    "slug": "apple-home-pod",
    "sale": null,
    "description": "Apple HomePod 2nd Gen, high-excursion woofer, five tweeters, spatial audio, Siri voice control, AirPlay 2, Matter & Thread smart home hub, Bluetooth 5.0, Wi-Fi, UWB.",
    "weeklyPrice": 21,
    "monthlyPrice": 60,
    "overOneMonthWeeklyPrice": 15,
    "images": [
      "https://strapi.monis.rent/uploads/Apple_homepod_1_4fe0a77250.jpg",
      "https://strapi.monis.rent/uploads/Apple_homepod_5_16403deafa.jpg",
      "https://strapi.monis.rent/uploads/Apple_homepod_2_2ab23e6ca6.jpg",
      "https://strapi.monis.rent/uploads/Apple_homepod_3_743924969d.jpg",
      "https://strapi.monis.rent/uploads/Apple_homepod_4_99e9499b52.jpg"
    ],
    "categories": [
      {
        "id": 7,
        "name": "Audio & Video",
        "slug": "audio-and-video"
      }
    ],
    "tags": [
      {
        "id": 21,
        "name": "Speaker"
      }
    ],
    "brand": {
      "id": 1,
      "name": "Apple",
      "slug": "apple"
    },
    "variants": [
      {
        "id": 63,
        "monthlyPrice": 48
      },
      {
        "id": 64,
        "monthlyPrice": 48
      }
    ],
    "primaryCategory": "audio-and-video",
    "canvasImage": "/images/canvas/apple-home-pod.png",
    "addedToCanvas": false
  },
  {
    "id": 146,
    "documentId": "yjwhuy1obxvy3up1wp93sd0o",
    "name": "Google TV Home Projector",
    "slug": "google-tv-home-projector",
    "sale": 10,
    "description": "1200 ANSI Lumens, Full HD 1080p native resolution, 4K online content support, HDR10, MEMC motion enhancement, Google TV with 10,000+ apps, 20W bass speaker, ASA 3.0 automation, HDMI 2.0, PixelPro 5.0 sealed optical engine, VRR, 32dB low noise",
    "weeklyPrice": 19,
    "monthlyPrice": 56,
    "overOneMonthWeeklyPrice": 14,
    "images": [
      "https://strapi.monis.rent/uploads/Wanbo_Mozart_1_Pro_6_f56d136951.jpg",
      "https://strapi.monis.rent/uploads/Wanbo_Mozart_1_Pro_4_92bbdd76b1.jpg",
      "https://strapi.monis.rent/uploads/Wanbo_Mozart_1_Pro_5_db8e8de421.jpg",
      "https://strapi.monis.rent/uploads/Wanbo_Mozart_1_Pro_3_ba651056af.jpg",
      "https://strapi.monis.rent/uploads/Wanbo_Mozart_1_Pro_1_f3c6eb5398.jpg",
      "https://strapi.monis.rent/uploads/Wanbo_Mozart_1_Pro_2_c62eafcd3e.jpg"
    ],
    "categories": [
      {
        "id": 7,
        "name": "Audio & Video",
        "slug": "audio-and-video"
      }
    ],
    "tags": [
      {
        "id": 17,
        "name": "Projector"
      }
    ],
    "brand": {
      "id": 27,
      "name": "Wanbo",
      "slug": null
    },
    "variants": [
      {
        "id": 78,
        "monthlyPrice": 56
      }
    ],
    "primaryCategory": "audio-and-video",
    "canvasImage": "/images/canvas/google-tv-home-projector.png",
    "addedToCanvas": false
  },
  {
    "id": 154,
    "documentId": "a5b38kkwrug31oy85qdha2n3",
    "name": "Pioneer DJ Controller",
    "slug": "pioneer-dj-controller",
    "sale": null,
    "description": "2-channel DJ controller, USB-C powered, rekordbox & Serato compatible, Smart Mixing features, Bluetooth audio input, compact and travel-friendly. ",
    "weeklyPrice": 29,
    "monthlyPrice": 84,
    "overOneMonthWeeklyPrice": 21,
    "images": [
      "https://strapi.monis.rent/uploads/Pioneer_DDJ_FLX_4_DJ_Controller_1_e10d47ee5f.jpg",
      "https://strapi.monis.rent/uploads/Pioneer_DDJ_FLX_4_DJ_Controller_4_22e6166f2f.jpg",
      "https://strapi.monis.rent/uploads/Pioneer_DDJ_FLX_4_DJ_Controller_2_40400462cf.jpg",
      "https://strapi.monis.rent/uploads/Pioneer_DDJ_FLX_4_DJ_Controller_3_467206a1b3.jpg",
      "https://strapi.monis.rent/uploads/Pioneer_DDJ_FLX_4_DJ_Controller_5_a72056eaec.jpg",
      "https://strapi.monis.rent/uploads/Pioneer_DDJ_FLX_4_DJ_Controller_6_a80f53c28b.jpg"
    ],
    "categories": [
      {
        "id": 7,
        "name": "Audio & Video",
        "slug": "audio-and-video"
      }
    ],
    "tags": [
      {
        "id": 36,
        "name": "DJ Gear"
      }
    ],
    "brand": {
      "id": 32,
      "name": "Pioneer",
      "slug": null
    },
    "variants": [
      {
        "id": 96,
        "monthlyPrice": 84
      }
    ],
    "primaryCategory": "audio-and-video",
    "canvasImage": "/images/canvas/pioneer-dj-controller.png",
    "addedToCanvas": false
  },
  {
    "id": 155,
    "documentId": "zkk0ldlbovtozr3ws8uukya0",
    "name": "Microphone Boom Arm",
    "slug": "microphone-boom-arm",
    "sale": null,
    "description": "Heavy-duty suspension boom arm, 800 mm reach, 1 kg load capacity, full-range motion, integrated cable management, table clamp mount, matte black finish",
    "weeklyPrice": 3,
    "monthlyPrice": 8,
    "overOneMonthWeeklyPrice": 2,
    "images": [
      "https://strapi.monis.rent/uploads/Boom_arm_6_5e6dadb9ab.jpg",
      "https://strapi.monis.rent/uploads/Boom_arm_5_3e9e41a976.jpg",
      "https://strapi.monis.rent/uploads/Boom_arm_4_3298000a5b.jpg",
      "https://strapi.monis.rent/uploads/Boom_arm_3_987f422433.jpg",
      "https://strapi.monis.rent/uploads/Boom_arm_2_8cd8a10bd2.jpg",
      "https://strapi.monis.rent/uploads/Boom_arm_1_520c049fbc.jpg"
    ],
    "categories": [
      {
        "id": 7,
        "name": "Audio & Video",
        "slug": "audio-and-video"
      }
    ],
    "tags": [
      {
        "id": 25,
        "name": "Microphone"
      }
    ],
    "brand": {
      "id": 17,
      "name": "Shure",
      "slug": "shure"
    },
    "variants": [
      {
        "id": 98,
        "monthlyPrice": 10.8
      }
    ],
    "primaryCategory": "audio-and-video",
    "canvasImage": "/images/canvas/microphone-boom-arm.png",
    "addedToCanvas": false
  },
  {
    "id": 6,
    "documentId": "g4xgoj0a7no53q3sltc633ck",
    "name": "Ergonomic Office Chair",
    "slug": "ergonomic-office-chair",
    "sale": 20,
    "description": "Breathable mesh back, high-density molded foam seat, 4D adjustable armrests, adjustable headrest, height-adjustable lumbar support, multi-angle reclining backrest with lock, retractable leg rest, smooth 60mm silent casters, reinforced 5-star metal base, built-in coat hanger.",
    "weeklyPrice": 12,
    "monthlyPrice": 28,
    "overOneMonthWeeklyPrice": 7,
    "images": [
      "https://strapi.monis.rent/uploads/fantech_oca259s_chair_6_b632a0c529.jpg",
      "https://strapi.monis.rent/uploads/fantech_oca259s_chair_7_d0b9bd2d1e.jpg",
      "https://strapi.monis.rent/uploads/fantech_oca259s_chair_1_97e50244e7.jpg",
      "https://strapi.monis.rent/uploads/fantech_oca259s_chair_4_ea23743c27.jpg",
      "https://strapi.monis.rent/uploads/fantech_oca259s_chair_3_43a5ef840d.jpg",
      "https://strapi.monis.rent/uploads/fantech_oca259s_chair_2_1d0d899371.jpg"
    ],
    "categories": [
      {
        "id": 2,
        "name": "Furniture",
        "slug": "furniture"
      }
    ],
    "tags": [
      {
        "id": 7,
        "name": "Chair"
      }
    ],
    "brand": {
      "id": 9,
      "name": "Fantech",
      "slug": "fantech"
    },
    "variants": [],
    "primaryCategory": "furniture",
    "canvasImage": "/images/canvas/ergonomic-office-chair.png",
    "addedToCanvas": false
  },
  {
    "id": 7,
    "documentId": "shb97p5uss6zml3sozde8pjq",
    "name": "Mechanical Adjustable Desk",
    "slug": "adjustable-wooden-desk",
    "sale": 0,
    "description": "Effortlessly adjust the height from 70-120cm, no electricity needed, available in two sizes: 120x70cm, 160x70cm",
    "weeklyPrice": 13,
    "monthlyPrice": 36,
    "overOneMonthWeeklyPrice": 9,
    "images": [
      "https://strapi.monis.rent/uploads/Mechanical_Adjustable_Desk_front_new_a83b8077b0.jpg",
      "https://strapi.monis.rent/uploads/Mechanical_Adjustable_Desk_handle_37a1bd35ce.jpg",
      "https://strapi.monis.rent/uploads/Mechanical_Adjustable_Desk_mockup_4e62d2a213.jpg",
      "https://strapi.monis.rent/uploads/Mechanical_Adjustable_Desk_120_61878d2812.jpg",
      "https://strapi.monis.rent/uploads/Mechanical_Adjustable_Desk_160_363ae877ec.jpg"
    ],
    "categories": [
      {
        "id": 2,
        "name": "Furniture",
        "slug": "furniture"
      }
    ],
    "tags": [
      {
        "id": 18,
        "name": "Desk"
      }
    ],
    "brand": {
      "id": 25,
      "name": "Ikea",
      "slug": null
    },
    "variants": [
      {
        "id": 3,
        "monthlyPrice": 28
      },
      {
        "id": 4,
        "monthlyPrice": 36
      },
      {
        "id": 37,
        "monthlyPrice": 28
      }
    ],
    "primaryCategory": "furniture",
    "canvasImage": "/images/canvas/adjustable-wooden-desk.png",
    "addedToCanvas": false
  },
  {
    "id": 15,
    "documentId": "ognpafblejqlc3tz71on5fju",
    "name": "Magnetic Whiteboard",
    "slug": "magnetic-whiteboard",
    "sale": null,
    "description": "Magnetic flip chart whiteboard in 60x90 cm, including magnets, marker, and whiteboard eraser.",
    "weeklyPrice": 6.5,
    "monthlyPrice": 18,
    "overOneMonthWeeklyPrice": 4.5,
    "images": [
      "https://strapi.monis.rent/uploads/Magnatic_Whiteboard_6aa8a86e74.jpg",
      "https://strapi.monis.rent/uploads/Whiteboard_1_24ce16ef5b.jpg",
      "https://strapi.monis.rent/uploads/Product_Photos_monis_rent_photoshop_77c67b00d1.jpg"
    ],
    "categories": [
      {
        "id": 2,
        "name": "Furniture",
        "slug": "furniture"
      }
    ],
    "tags": [
      {
        "id": 8,
        "name": "Whiteboard"
      }
    ],
    "brand": null,
    "variants": [],
    "primaryCategory": "furniture",
    "canvasImage": "/images/canvas/magnetic-whiteboard.png",
    "addedToCanvas": false
  },
  {
    "id": 28,
    "documentId": "n4u5u727gepcs296s9ljvmrn",
    "name": "Electrical Adjustable Desk",
    "slug": "electrical-adjustable-desk",
    "sale": 30,
    "description": "Electric height adjustment (70-118cm), smooth and quiet motor, spacious, durable tabletop, ergonomic sit-stand design, improves posture and circulation, available in three sizes.",
    "weeklyPrice": 7,
    "monthlyPrice": 20,
    "overOneMonthWeeklyPrice": 5,
    "images": [
      "https://strapi.monis.rent/uploads/desk_titel_new_3db151d44c.jpg",
      "https://strapi.monis.rent/uploads/Electrical_Adjustable_Desk_new_3_7b74467f03.jpg",
      "https://strapi.monis.rent/uploads/Electrical_Adjustable_Desk_new_1_5e5987de34.jpg",
      "https://strapi.monis.rent/uploads/Electrical_Adjustable_Desk_new_2_fd0412ed52.jpg",
      "https://strapi.monis.rent/uploads/Electrical_Adjustable_Desk_details_6cf5dd379a.jpg"
    ],
    "categories": [
      {
        "id": 2,
        "name": "Furniture",
        "slug": "furniture"
      }
    ],
    "tags": [
      {
        "id": 18,
        "name": "Desk"
      }
    ],
    "brand": {
      "id": 9,
      "name": "Fantech",
      "slug": "fantech"
    },
    "variants": [
      {
        "id": 9,
        "monthlyPrice": 24
      },
      {
        "id": 10,
        "monthlyPrice": 26
      },
      {
        "id": 24,
        "monthlyPrice": 28
      }
    ],
    "primaryCategory": "furniture",
    "canvasImage": "/images/canvas/electrical-adjustable-desk.png",
    "addedToCanvas": false
  },
  {
    "id": 31,
    "documentId": "elsl8xxbxhzbgxib65lzdgh1",
    "name": "Standing Whiteboard",
    "slug": "standing-whiteboard-120x240",
    "sale": null,
    "description": "Bigger standing whiteboards in 120x180 cm and more size variants, including marker and whiteboard eraser.",
    "weeklyPrice": 10,
    "monthlyPrice": 28,
    "overOneMonthWeeklyPrice": 7,
    "images": [
      "https://strapi.monis.rent/uploads/standing_whiteboard_240x120_4a5a6f2c47.jpg",
      "https://strapi.monis.rent/uploads/Whiteboard_2_120x180_66d72a180c.jpg",
      "https://strapi.monis.rent/uploads/Whiteboard_2_90x120_195f489e59.jpg",
      "https://strapi.monis.rent/uploads/Whiteboard_3_c5a8a67abc.jpg"
    ],
    "categories": [
      {
        "id": 2,
        "name": "Furniture",
        "slug": "furniture"
      }
    ],
    "tags": [
      {
        "id": 8,
        "name": "Whiteboard"
      }
    ],
    "brand": null,
    "variants": [
      {
        "id": 22,
        "monthlyPrice": 24
      },
      {
        "id": 23,
        "monthlyPrice": 28
      }
    ],
    "primaryCategory": "furniture",
    "canvasImage": "/images/canvas/standing-whiteboard-120x240.png",
    "addedToCanvas": false
  },
  {
    "id": 151,
    "documentId": "kga53ybrvyglgdmgt15y403g",
    "name": "Smart LED Desk Lamp 1S",
    "slug": "smart-led-desk-lamp-1-s",
    "sale": 20,
    "description": "520 lm luminous flux, Ra 90 high color rendering, 2600–5000 K color range, 4 lighting modes (Reading/Computer/Child/Focus), flicker‑free dimming, Wi‑Fi smart control, Google Assistant/Alexa/Siri voice support, 25,000 h lifespan, 9 W power, 2.4 GHz Wi‑Fi.",
    "weeklyPrice": 4,
    "monthlyPrice": 12,
    "overOneMonthWeeklyPrice": 3,
    "images": [
      "https://strapi.monis.rent/uploads/Xiaomi_Mi_Led_Desk_Lamp_1_S_10_3777ddd163.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_Mi_Led_Desk_Lamp_1_S_9_0375bf3664.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_Mi_Led_Desk_Lamp_1_S_8_9fc2cfec1b.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_Mi_Led_Desk_Lamp_1_S_7_b72d0e8c4d.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_Mi_Led_Desk_Lamp_1_S_2_89345c86b4.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_Mi_Led_Desk_Lamp_1_S_1_63cee423d6.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_Mi_Led_Desk_Lamp_1_S_3_fcbcb5a35f.jpg",
      "https://strapi.monis.rent/uploads/Xiaomi_Mi_Led_Desk_Lamp_1_S_4_928d77715a.jpg"
    ],
    "categories": [
      {
        "id": 2,
        "name": "Furniture",
        "slug": "furniture"
      }
    ],
    "tags": [
      {
        "id": 31,
        "name": "Lighting"
      }
    ],
    "brand": {
      "id": 2,
      "name": "Xiaomi",
      "slug": "xiaomi"
    },
    "variants": [
      {
        "id": 87,
        "monthlyPrice": 12
      },
      {
        "id": 88,
        "monthlyPrice": 12
      }
    ],
    "primaryCategory": "furniture",
    "canvasImage": "/images/canvas/smart-led-desk-lamp-1-s.png",
    "addedToCanvas": false
  },
  {
    "id": 11,
    "documentId": "ly8avbnmax4isvkgt47oz2zl",
    "name": "15\" Office Windows Laptop",
    "slug": "office-windows-laptop",
    "sale": 30,
    "description": "11th Gen Intel® Core™ i3, 8 GB RAM, 256 GB SSD, Windows 10 Home, Long battery life (30+ hours), Large touch pane.\n",
    "weeklyPrice": 24,
    "monthlyPrice": 64,
    "overOneMonthWeeklyPrice": 16,
    "images": [
      "https://strapi.monis.rent/uploads/15_Office_Windows_Laptop_1_c1221bb234.jpg",
      "https://strapi.monis.rent/uploads/15_Office_Windows_Laptop_2_a2582c1259.jpg",
      "https://strapi.monis.rent/uploads/15_Office_Windows_Laptop_4_68ad12e21a.jpg",
      "https://strapi.monis.rent/uploads/15_Office_Windows_Laptop_3_1fc29b1176.jpg"
    ],
    "categories": [
      {
        "id": 6,
        "name": "Computer",
        "slug": "computer"
      }
    ],
    "tags": [
      {
        "id": 20,
        "name": "Laptop"
      }
    ],
    "brand": {
      "id": 2,
      "name": "Xiaomi",
      "slug": "xiaomi"
    },
    "variants": [],
    "primaryCategory": "computer",
    "canvasImage": "/images/canvas/office-windows-laptop.png",
    "addedToCanvas": false
  },
  {
    "id": 121,
    "documentId": "ahw2mowkbzradasp2muhrngy",
    "name": "Apple Mac Mini M4",
    "slug": "apple-mac-mini-m4",
    "sale": null,
    "description": "Apple M4 with 10-core CPU, 10-core GPU, 16-core Neural Engine, 16GB unified memory, 256GB SSD storage, Gigabit Ethernet, 2x Thunderbolt 4 ports, HDMI port, two USB-A ports, and a headphone jack.",
    "weeklyPrice": 44,
    "monthlyPrice": 128,
    "overOneMonthWeeklyPrice": 32,
    "images": [
      "https://strapi.monis.rent/uploads/Mac_mini_M4_front_b152d10743.jpg",
      "https://strapi.monis.rent/uploads/Mac_mini_M4_back_bfac919249.jpg",
      "https://strapi.monis.rent/uploads/Mac_mini_M4_top_e6ab8cf76d.jpg",
      "https://strapi.monis.rent/uploads/Mac_mini_M4_hand_photo_6dea5f7b0b.jpg",
      "https://strapi.monis.rent/uploads/Mac_mini_M4_work_setup_ad6af676f7.jpg"
    ],
    "categories": [
      {
        "id": 6,
        "name": "Computer",
        "slug": "computer"
      }
    ],
    "tags": [
      {
        "id": 19,
        "name": "Mac"
      }
    ],
    "brand": {
      "id": 1,
      "name": "Apple",
      "slug": "apple"
    },
    "variants": [],
    "primaryCategory": "computer",
    "canvasImage": "/images/canvas/apple-mac-mini-m4.png",
    "addedToCanvas": false
  },
  {
    "id": 123,
    "documentId": "kk9rikj30wlc17sv6xgguyqh",
    "name": "Apple Mac Mini M2",
    "slug": "apple-mac-mini-m2-new",
    "sale": null,
    "description": "Apple M2 with 8-core CPU, 10-core GPU, 16‑core Neural Engine, 8/16GB unified memory, 256/512GB SSD storage, Gigabit Ethernet, 2x Thunderbolt 4 ports, HDMI port, two USB-A ports, headphone jack.",
    "weeklyPrice": 39,
    "monthlyPrice": 112,
    "overOneMonthWeeklyPrice": 28,
    "images": [
      "https://strapi.monis.rent/uploads/Apple_Mac_Mini_M2_6_1d4fce6808.jpg",
      "https://strapi.monis.rent/uploads/Apple_Mac_Mini_M2_5_be6db3e1e4.jpg",
      "https://strapi.monis.rent/uploads/Apple_Mac_Mini_M2_4_312a16fba1.jpg",
      "https://strapi.monis.rent/uploads/Apple_Mac_Mini_M2_3_406294ed39.jpg",
      "https://strapi.monis.rent/uploads/Apple_Mac_Mini_M2_2_f71f6fa9de.jpg",
      "https://strapi.monis.rent/uploads/Apple_Mac_Mini_M2_1_014bb49a9b.jpg"
    ],
    "categories": [
      {
        "id": 6,
        "name": "Computer",
        "slug": "computer"
      }
    ],
    "tags": [
      {
        "id": 19,
        "name": "Mac"
      }
    ],
    "brand": {
      "id": 1,
      "name": "Apple",
      "slug": "apple"
    },
    "variants": [
      {
        "id": 40,
        "monthlyPrice": 112
      },
      {
        "id": 41,
        "monthlyPrice": 128
      }
    ],
    "primaryCategory": "computer",
    "canvasImage": "/images/canvas/apple-mac-mini-m2-new.png",
    "addedToCanvas": false
  },
  {
    "id": 124,
    "documentId": "axj1nr2xh9p59w3o5u5vwy2j",
    "name": "Apple Mac Studio",
    "slug": "apple-mac-studio",
    "sale": null,
    "description": "Apple M1 Max with 10‑core CPU, 24‑core GPU, 16‑core Neural Engine, 32GB unified memory, 512GB SSD storage, or Apple M2 Ultra with 24-core CPU, 60-core GPU, 32-core Neural Engine, 64GB unified memory, 1TB SSD storage. Two USB-C ports (front), one SDXC card slot, four (M1 Max) or six (M2 Ultra) Thunderbolt 4 ports, two USB-A ports, one HDMI port, one 10Gb Ethernet port, one 3.5mm headphone jack.",
    "weeklyPrice": 69,
    "monthlyPrice": 196,
    "overOneMonthWeeklyPrice": 49,
    "images": [
      "https://strapi.monis.rent/uploads/Mac_Studio_M1_6_7488521ebb.jpg",
      "https://strapi.monis.rent/uploads/Mac_Studio_M1_4_c7d3d55d4c.jpg",
      "https://strapi.monis.rent/uploads/Mac_Studio_M1_5_a450fcfd2d.jpg",
      "https://strapi.monis.rent/uploads/Mac_Studio_M1_3_907e90c940.jpg",
      "https://strapi.monis.rent/uploads/Mac_Studio_M1_2_0578be7309.jpg",
      "https://strapi.monis.rent/uploads/Mac_Studio_M1_1_133d7b5fb1.jpg"
    ],
    "categories": [
      {
        "id": 6,
        "name": "Computer",
        "slug": "computer"
      }
    ],
    "tags": [
      {
        "id": 19,
        "name": "Mac"
      }
    ],
    "brand": {
      "id": 1,
      "name": "Apple",
      "slug": "apple"
    },
    "variants": [
      {
        "id": 42,
        "monthlyPrice": 196
      },
      {
        "id": 43,
        "monthlyPrice": 236
      }
    ],
    "primaryCategory": "computer",
    "canvasImage": "/images/canvas/apple-mac-studio.png",
    "addedToCanvas": false
  },
  {
    "id": 125,
    "documentId": "g4xgoj0a7no53q3sltc633ck",
    "name": "Ergonomic Office Chair Pink",
    "slug": "ergonomic-office-chair-pink",
    "sale": 20,
    "description": "Breathable mesh back, high-density molded foam seat, 4D adjustable armrests, adjustable headrest, height-adjustable lumbar support, multi-angle reclining backrest with lock, retractable leg rest, smooth 60mm silent casters, reinforced 5-star metal base, built-in coat hanger.",
    "weeklyPrice": 12,
    "monthlyPrice": 28,
    "overOneMonthWeeklyPrice": 7,
    "images": [
      "https://fantech.id/cdn/shop/files/e8e1e719.png?v=1750738132&width=823"
    ],
    "categories": [
      {
        "id": 2,
        "name": "Furniture",
        "slug": "furniture"
      }
    ],
    "tags": [
      {
        "id": 7,
        "name": "Chair"
      }
    ],
    "brand": {
      "id": 9,
      "name": "Fantech",
      "slug": "fantech"
    },
    "variants": [],
    "primaryCategory": "furniture",
    "canvasImage": "/images/canvas/ergonomic-office-chair.png",
    "addedToCanvas": false
  },
];

export const CATEGORY_SLUGS = ["monitors","office-accessories","smart-home","gaming","health-and-fitness","audio-and-video","furniture","computer"] as const;
export type CategorySlug = typeof CATEGORY_SLUGS[number];

export const CATEGORY_LABELS: Record<CategorySlug, string> = {
  "monitors": "Monitors",
  "office-accessories": "Office Accessories",
  "smart-home": "Smart Home",
  "gaming": "Gaming",
  "health-and-fitness": "Health & Fitness",
  "audio-and-video": "Audio & Video",
  "furniture": "Furniture",
  "computer": "Computer",
};

export function getProductsByCategory(category: CategorySlug): Product[] {
  return ALL_PRODUCTS.filter((p) => p.primaryCategory === category);
}

export function getProductById(id: number): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.slug === slug);
}
