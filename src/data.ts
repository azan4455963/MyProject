/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "aether-chronos",
    name: "Aether Chronos",
    category: "TECH",
    categoryLabel: "DIGITAL HOROLOGY SERIES 01",
    price: 1299.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAnlyRhTlt_0_ONe6e554jQaeXWCzo64dkAISEcg3VpjUBW5z4DgpL11KosBRkGxd2LHgVrAUGcVUe-W62aPRR74JOOBZbdNjv6PEfOX6GIpmfqppStpf-z_-lGgk5T-W5eCLVSmbu-8Inn5qkUCuZKgZEZY88A2y7L77yx5j-ZxMC0j8SXZXCAcukqsLz3-40-W8LhSaeLjTmR0n_-8VOIq_e6RnqsNgY1QnLttRNNWglD6YDFplVp8zq0_iLYEBy9CdKNNCF6QJA",
    dataAlt: "A ultra-high-resolution photograph of a premium titanium luxury smartwatch.",
    color: "Titanium / Silver",
    colors: ["#1c1b1b", "#c6c7c6", "#5d5f5f"],
    sizes: ["42MM", "45MM"],
    description: "A masterpiece of digital materiality. The Aether Chronos combines a grade-5 titanium chassis with our proprietary spectral display, delivering a weightless yet indestructible interface for the modern pioneer.",
    isNew: true,
    specs: [
      { label: "PROCESSOR", value: "X-1 AETHER", icon: "Cpu" },
      { label: "BATTERY", value: "72 HOURS", icon: "Battery" },
      { label: "RESISTANCE", value: "100 METERS", icon: "Droplets" },
      { label: "DISPLAY", value: "2500 NITS", icon: "Eye" }
    ]
  },
  {
    id: "sonic-elite-x",
    name: "Sonic Elite X",
    category: "TECH",
    categoryLabel: "AUDIO / HARDWARE",
    price: 449.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCO4Cvh2kwYnbp3Rz5m1dZEFMT5WgnLDwOZEFNzSpcapUqfxYHVE5l0yBpw1askUOB36FXQ4f_f58DY0da2X2WuxTa_5D7d3ymRFicDE0xkQPC82mug4uM1zzlK5ivigAIesXGG7B6avN3h1Hs6mVGMUvRoBQHJg3FUE2Ylg6AbXyjxeI_1NO3Reo5R05jAORCqLOeBULaA9piT5VyPoVoJ3I_nbKYw_f81dj1Vj9q7nryfP2f59ROcxKnrD2geAs0tMXL7_P-PBVY",
    description: "Sleek, black over-ear headphones displayed against a minimal, clean background. Soft pressure cushions, precision acoustic resonance.",
    color: "Matte Black",
    colors: ["#1C1B1B"],
    sizes: ["OS"]
  },
  {
    id: "linear-chrono",
    name: "Linear Chrono",
    category: "TECH",
    categoryLabel: "TIMEPICE / ESSENTIALS",
    price: 280.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5raRebYrHHaZC-Sypg4aqUKnUQI_5sOcw1yVxG6MX05i7g3WMbKp3kS8jPmbSr4xpF94X9nz7vI3OGYCjnRCpbRePy36NQXRDBseMYWybskYG7rZVr3sSfNeBtfiaONxJ4y7GC2wMxyVtqXwiL3fYshX55VFeQNKfp2Ckc_4Q9eZVsa28s4UzSAjAOa-Sh-RLKgw6_tUyEtSHYHxWkttuGjkZO1H6q-IW98iE12CDxdI158WGxOhmBjtr3Ia4TgNcpGnWfsxH1Ro",
    description: "A minimalist white wrist watch with a clean face and silver hands, resting on flat neutral surfaces. Calm, quiet luxury.",
    color: "Classic White",
    colors: ["#FFFFFF"],
    sizes: ["40MM"]
  },
  {
    id: "aura-low-top",
    name: "Aura Low-Top",
    category: "FOOTWEAR",
    categoryLabel: "FOOTWEAR / ACTIVE",
    price: 185.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBMWN9NdPPAqNiuhGB6eYktV2hR_ozWkjzg4X8vC3oLo_rsgKIN_CMJYEwV3FqDmr7kzVQ3_wde3pkOzvUGKdHpcXhb9jjoY0_egY7JjDkxKQ7QckyrDbjN2oVoUOKPvYkIhqsdNJ0XLBLjtyWfmsRih35bP7C0Lv6RXlZVHDXmCEZzG9fbg0Ub5dIiiGVW6Xf30xUnbXXjQgOYZ76hp3QfCI8nua9zCRsVeEuZHJJIyW3-bqQpLMBD-9FaN8kXKqZjNtLpFj8bqwc",
    description: "A pair of clean, white leather sneakers with a simple, athletic silhouette against a stark, light gray background.",
    color: "Pristine White",
    colors: ["#FFFFFF"],
    sizes: ["8", "9", "10", "11"]
  },
  {
    id: "vector-optic-01",
    name: "Vector Optic 01",
    category: "TECH",
    categoryLabel: "STUDIO / OPTICS",
    price: 1200.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC_maLkjQnyMEVMzbLUbIdr6Qoh1Y9usxuXsH_1FraVLHVXBOuyq4L0eZYNZwjfqJ-ssX9tpm26Nkk5jgjMsyRZVp7eNTiBIuZ1j9qRfJ2-kS-QicTubn_MysuYpNpopZu_lA5rwhllLxHQv2dn7XlVII3o_L5ZTGV0Xlb-2OQsUYCOLF9pHKzChBygWVrpPSnUuHvqdvRMB93ZFBuRFpPW9SB7yeVLLEA8CZUrhrDAmcN0vdpTBa3MfcQNZa6J-hMFrdbTqHd9goA",
    description: "A sleek, modern film camera with a metallic finish and minimal controls, positioned against a charcoal backdrop.",
    color: "Steel Chrome",
    colors: ["#E5E2E1", "#1C1B1B"],
    sizes: ["35MM"]
  },
  {
    id: "orbit-lounge-chair",
    name: "Orbit Lounge Chair",
    category: "LIVING",
    categoryLabel: "FURNITURE",
    price: 3400.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDwJwbROUwFRLrNQ6vwffyGuwF68sTzEl3HKjaC6D--kd-wcnCRRdOsosxy_V3XZ7Z5q5LBlCQgQ4KQrw52TfXo8Ef3igacIB5wdUc8l636apyieSkfJBKhp83zPQpXzGjZjUf7fMYStvGG5IOYZx-tftX2PaBbd2a1ijc0QYNjMaMuD_oGXb9PdDs9IeLosduS5H41PbfFNsXpyfbrmqrnFo5GYlXyGzYhFJkOyJIM2LnQC-2aSh6oEdS4iCeuLYhsdT1an2m5npM",
    description: "Designed by K. Vance. The Orbit series combines aerospace carbon-fiber structures with maximum residential comfort cushionings.",
    color: "Obisidian Black",
    colors: ["#1C1B1B"],
    isNew: true
  },
  {
    id: "aura-card-case",
    name: "Aura Card Case",
    category: "LIVING",
    categoryLabel: "SMALL LEATHER GOODS",
    price: 120.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4Txlj3_15wESoxje3mY7IH8IaBvAuY0qG7bPMTNXAGfWFuUyR4b_wM0HnJ0dugFwRC_QiOM7axFqyTRQ5n-r2_dekZjR149P4ze4ZUflY3rOdtbPi3T9i_OW-i-KEayOrz73bl2zW9CXy9Ia5UHdmaHyG_dDUhlxUDCfbepIXvIif_LLLq0Yi_Pqk3e8kQ-SSsPIw3FS9tum9dkbuMpLlS8zgQr_WVG5hPVtby-OLbcq5RkTOFmZ1adDZQx7aElobdzBPq8Aeqs0",
    description: "Signature full-grain leather essentials. Heavy macro stitching and sleek pockets.",
    color: "Obsidian Black",
    colors: ["#1C1B1B"],
    sizes: ["OS"]
  },
  {
    id: "aether-step-ultra",
    name: "Aether Step Ultra",
    category: "FOOTWEAR",
    categoryLabel: "FOOTWEAR / ACTIVE",
    price: 350.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAp-O6jzbTFy6PPqj-WYdiE0kCcOc4RyKYL_C6h0JWipMCZ6hA75bX14HyEjMk7qC2GxrBITAVwNv_Xn5ziirMuXposqigcfQEkxOdRyyZ8FjaUnOPmWJ7IcjhCbdnj21KlThAdQFuxIDgZbsymIBWou5KbW4dLeezxrKri22aRjl77Vf7ZocjEmG_QuIgX3v2n19fS9dDkOq0LSUPRRzB3jX9WEasJbeuQYSfVpXXnHzV9oPU8ufYxj01yJsvtvwZkq-O2XwB8gm4",
    description: "Futuristic red track runners floating with custom active lighting components.",
    color: "Crimson Neon",
    colors: ["#BA1A1A"],
    sizes: ["9", "10", "11"]
  },
  {
    id: "nova-chronograph-v2",
    name: "NOVA Chronograph v2",
    category: "TECH",
    categoryLabel: "TIMEPICE / ESSENTIALS",
    price: 1299.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJi6kaV87e1NwaN6tYmWfOmXD1uwQVOOxZE1c3AC3Xbs5RfEq_gHvBXzO9XwBKKbab34OG4bxQJrWsn7HphyA3FvcdB0UZvz3CHrgyH0xtu2wV_cFS5gSoVi8Bu8utAhk1v8b5BwPMiMYXSCybTyQJjErtiYXIS_KORd2FPoGGBQj-aI0p0ChsUmJB7fV_-sT9WUlV6E1bz1ydmPIbslPEI3dPncY9cpu5gvr33fMv8vHisd78htng8_9eT4PTK8Kr4ZdEoXI0vno",
    description: "Minimalist supreme white watch with obsidian dial and custom luxury components.",
    color: "Obsidian White",
    colors: ["#FFFFFF"],
    sizes: ["42MM"]
  },
  {
    id: "aether-tex-shell",
    name: "Aether-Tex Shell",
    category: "APPAREL",
    categoryLabel: "OUTERWEAR / PREMIUM",
    price: 1250.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuClS6mWgw3EQOlFzadxOtnfagbPk8-Mr3EzFLhvvxxWtSvyw25F_33eDgTzXe2zV8RLGuCvUzZjkY5vo_hj68VChLHe_yzKRmJi6ngQiD2XQM4Cmk8-dYvaUm37MGn-M24oN42-X-13MrIGAljstzJ8-KhETb2YJVplCE9BmTt1ASOYLTDObb_5kwqkLlHFI2TG9nBZfX-zA_ZpDj3JT2z0_wYB8ysWdxpYAEzkj5c0zQVVIygbovkPPICIX8v7_PLxTP83Hi8qg9o",
    description: "Carbon Grey technical outerwear displaying hyper hydrophobic micro membrane fabrics.",
    color: "Carbon Grey",
    colors: ["#474646"],
    sizes: ["S", "M", "L", "XL"],
    isNew: true
  },
  {
    id: "mono-chron-01",
    name: "Mono-Chron 01",
    category: "TECH",
    categoryLabel: "ARCHITECTURAL SERIES",
    price: 580.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZAmUN0IuYZxBAUKsFZhtjJ--HApXnwkhDbYJ7HbjcH6eSm_ByHv8wSblgrSybJgwlSs5UaO5jxG5_FTYypu5aaDb-3cU2QUxlIA0_0GpKfE9jBzqIPHlLYjYwq_JvxkMD-GRRacgUYUVWA6SCS3o1kvuSLQPK3DDG7c8qIPKOczfufv9omK2lg4wevzNQ26qEMGGUFPKyxfXO4smeU9-k10Or0b2Hca1WpUfDAYm-1K8vUQNZBFshI2f4XZ5-o1FlbmpuvComfCE",
    description: "Elegant wrist watch showcasing structural architectural geometry.",
    color: "Architectural Slate",
    colors: ["#1C1B1B"],
    sizes: ["40MM"]
  },
  {
    id: "sonic-pure-2.0",
    name: "Sonic Pure 2.0",
    category: "TECH",
    categoryLabel: "AUDIO / SOUNDSTAGES",
    price: 399.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZw5AawagSxH3qcJQxB6RDizvD1Nlo23o1OlKelq_NBbb4b6NqB62bERoYPKecKaOfgWGZb76lrs8Z4qJqKsB6LIYfpEdzEVZVh8d6r1iyVFCBphzUJCDJwxyS2-zMSfzu6a6gMR3UdlZ1GeI3qm0smvUBPqkRQUN-51mDSuCbFIahgrK_0Ram8YdQeIfnZk_jxhtUoLbuqNvk0ZbF_Pb5OdJ46Jjckj-aDuSK7-KLWnorlb2SLlihmd501TPq1RMoc-VepYlACzA",
    description: "High fidelity studio headphones with extreme noise isolation layers.",
    color: "Brushed Aluminium",
    colors: ["#C6C7C6"],
    sizes: ["OS"]
  },
  {
    id: "midnight-ash",
    name: "Midnight Ash",
    category: "LIVING",
    categoryLabel: "HOME FRAGRANCE",
    price: 75.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkKNDtVl21sJJ0EXMURAY8wEKI2tOth7xpwJl6Jvr284Gjm7aFsBdvu3llD9V6E-vnbcqWtHeGTuMinbUrExqxHQbxOFjJQUIaIGzUDw6_0XQMnwUsLvdwwpP7y9-YYasRIVfYxVpCxuD_2LEcJ9KsIcELZH5loHcr0YZnnhbn1CfiTm0ReCgYvNhnO6WszmShrhIzJKDoUDSO3aBcKpeHHUq2wwo_kSuVulgkHxqfnODvw1yUkEH2AgkB1jlk46FcitTGGHIO5zY",
    description: "Soot and custom timber infused wax offering high luxury olfactory cues.",
    color: "Frosted Velvet",
    colors: ["#1C1B1B"],
    sizes: ["OS"]
  },
  {
    id: "nebula-pods-max",
    name: "Nebula Pods Max",
    category: "TECH",
    categoryLabel: "AUDIO / IMMERSIVE",
    price: 449.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2jvWQrMraJ2E4zdDvlmUAYtmjOnztlTonWJFn7GkD4sCioX6oqID5Zx6vj-3Vt7ytjz6sdVdbaav9RKz0vz4kPxG12AfoRieHKgWa9VbHykbhMAsqRXcqMqG3Oq-6Gvtqv07COL40B_787_1SkgEJG1oT5xUs_5syouFEMjqOJ5VXgvDtspC73CuHwwNvfS2L-P_oUxnepUM3TVHaBpNXuH75YO75lslxwk6OwTnBSb_I9Mn0DuCAs1wgtgLBTH2oymTKid6whNQ",
    description: "Atmospheric side reflections on high-fidelity carbon sound drivers.",
    color: "Matte Obsidian",
    colors: ["#1C1B1B"],
    sizes: ["OS"]
  },
  {
    id: "aether-chronos-white",
    name: "Aether Chronos White Strap",
    category: "TECH",
    categoryLabel: "DIGITAL HOROLOGY",
    price: 599.00,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBbxwLi4zS0ygAza9hEmHPIzhRx1ZAzgTMv6sqsXkYpPpAxpq3vFZh_8Xeknq9iustdBmOBTxs55h9BGyO-tbBKOhFcYAvP1N8vYRcG_PsPi7qbDVUa27UFW3q_ltkABrphXBOSgIBuQVOQ6TTA-s0WCnVmmsUvNLcLEiYNcUtxcGapSQUBOwKkQXaRNHFyQ32FkHpD670Q2gvA3MCeyI37_i0WwPPXeAjuYI1fCPx0IARjNKUByy44ZGSOpFnodL5ITWYTKSgtUB0",
    description: "Sleek silicone athletic hybrid strap on the core Aether watch series.",
    color: "Titanium / Silver",
    colors: ["#FFFFFF"],
    sizes: ["42MM"]
  }
];

export const RELATED_ACCESSORIES = [
  { id: "titanium-link", name: "Titanium Link", price: 299, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD2OZsdaBvk_LPxqVyVibvNmokGSfnqR3Gj3rG6V2-HNMVC5j7n9KnCIKF626WwTMbLO3A5tV2pLj1kdDpDKPK75Pk3JrB9mTZeAvPbdcUIyrQXimkeg-dCRE42FHY7OCFiLLcgyCuSljxiDvJx27uIu_zXkQc6Qu-4U7GXv_i5BHk-mfp1PuTHqVx2nCLFsBtm1wqGHKC8cG8-s_-EKwfoJ4Os6WOc6BjSCwX_Y29XaD31vTIHZdvMNNlHJmzURSz8d6uEeuZNK8I" },
  { id: "power-pillar", name: "Power Pillar", price: 149, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD2cFVvPOETyfrL8Ei8uYjpocNtrE2UfsBVkAKM36xdXRqfRVN-JCYEe7Hqj4BOMFnDUsAsTftC0zhXLytyXmeSypzhG_n3GCA2dNKu8u7mH6sj62n1Ks133nN4ThZLQmgtPN-hveoJpB4vRxUjw-sql1BgEvwK6WBrsMp-ukbJqNwcRxti-FAzI285BcZ4f0iX7IEFAFhXa9AmARgQmIbGIE2uu3vi7ZOB41wszgI1fteycNR9vez3PqINavqBdtEHfRY2ALnz5m8" },
  { id: "vault-case", name: "Vault Case", price: 89, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_fkH5bDuvFvFDDECcX0KwQBehAF4LMBgCa8D53ozW6aB1QpOsE8Vw_8Ioz-qBT_1KUDAip7ZYvQRYbxOW-iiLfP6gAAHL5oyg2o13PXVDG-7_U-Fe8g3fKS4ZB3Ux9Hj5uloEp47YS0ADt7TILFKh6T8x0D2K5u9w-ypoCY0g8F0x1Ba1G8j54wnGwySr0FbJNYEl0tFP3mFNZVkwy2dm5-v5gGHEhcJx0Qpv1gXfwbbnDvH0HzXgKAO3fHOTRoi0DTuUHvsY8cU" }
];
