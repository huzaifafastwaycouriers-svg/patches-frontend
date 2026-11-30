import {
  FiMaximize,
  FiGrid,
  FiDroplet,
  FiTarget,
  FiLayers,
  FiPaperclip,
  FiPackage,
  FiEdit3,
} from "react-icons/fi";

const APPLICATION_PAGE_DATA = {
  heroSection: {
    title: "Custom Patches for Every Project",
    shortDescription:
      "From apparel brands and motorcycle clubs to teams, organisations and workwear, create custom patches around your design, application and requirements.",
    image: "/images/application/application_1.png",
  },
  applicationSection: {
    tagline: "Industry Diversity",
    title: "Patches Made for Your Application",
    shortDescription:
      "Explore how organizations, creators, and brands configure custom patches for diverse gear and garments.",
    application: [
      {
        id: 1,
        tag: "APPAREL",
        title: "Clothing & Apparel",
        description:
          "Custom patches for clothing brands, jackets, shirts, uniforms and apparel collections.",
        feature: "MERROWED • LASER-CUT",
      },
      {
        id: 2,
        tag: "MOTORCYCLE",
        title: "Motorcycle & Biker",
        description:
          "Patches for motorcycle clubs, riding gear, jackets, vests and biker merchandise.",
        feature: "HEAVY SEW-ON BACKING",
      },
      {
        id: 3,
        tag: "ATHLETIC",
        title: "Sports & Teams",
        description:
          "Custom patches for sports teams, clubs, schools, competitions and team apparel.",
        feature: "CHENILLE • HIGH CONTRAST",
      },
      {
        id: 4,
        tag: "COMMERCE",
        title: "Brands & Merchandise",
        description:
          "Branded patches for clothing brands, promotional merchandise, product collections and customer giveaways.",
        feature: "RETAIL READY FINISH",
      },
      {
        id: 5,
        tag: "INDUSTRIAL",
        title: "Workwear & Uniforms",
        description:
          "Custom patches for businesses, workwear, staff uniforms, identification and branded clothing.",
        feature: "INDUSTRIAL WASH PROOF",
      },
      {
        id: 6,
        tag: "COMMUNITY",
        title: "Clubs & Organisations",
        description:
          "Patches for clubs, communities, associations, events and member apparel.",
        feature: "HIGH DETAIL CRESTS",
      },
      {
        id: 7,
        tag: "TACTICAL",
        title: "Outdoor & Utility Gear",
        description:
          "Custom patches for bags, equipment, outdoor apparel and utility gear.",
        feature: "VELCRO • WATERPROOF PVC",
      },
      {
        id: 8,
        tag: "ACADEMIC",
        title: "Schools & Institutions",
        description:
          "Custom patches for schools, colleges, student organisations, societies and institutional apparel.",
        feature: "TRADITION • HERITAGE",
      },
    ],
  },
  useCase: {
    tagline: "FUNCTIONAL ENGINEERING",
    title: "Designed for Your Application",
    shortDescription:
      "Application requirements dictate construction. Different gear demands specific consideration of size, backing, and material resilience.",
    list: [
      {
        id: "jackets-vests",
        category: "APPAREL",
        specCode: "SPEC-01",
        title: "Jackets & Vests",
        description:
          "Requires substantial footprint and perimeter security to withstand friction, high winds, and heavy wear.",
        specs: {
          recommendedSizing:
            '4.0" to 12.0"+ multi-piece rockers & centrepieces',
          backingChannel: "Heavy sew-on perimeter border or iron-on pre-bond",
          optimalMaterial:
            "Reinforced twill embroidery or burnished genuine leather",
        },
      },
      {
        id: "caps-headwear",
        category: "HEADWEAR",
        specCode: "SPEC-02",
        title: "Caps & Headwear",
        description:
          "Constrained by the structural curvature and crown height of snapbacks, trucker hats, and dad caps.",
        specs: {
          recommendedSizing:
            'Max 2.0" to 2.5" height (to avoid seam wrinkling)',
          backingChannel: "Structured heat-press glue with needle border lock",
          optimalMaterial: "Laser-cut woven damask or micro-embossed leather",
        },
      },
      {
        id: "bags-backpacks",
        category: "TACTICAL & CARRY",
        specCode: "SPEC-03",
        title: "Bags & Backpacks",
        description:
          "Modular deployment across MOLLE webbing and cordura panels demanding high shear resistance.",
        specs: {
          recommendedSizing:
            'Standard 2"x3" flag/insignia or 3" circular morale cut',
          backingChannel: "Heavy-duty Hook & Loop (Velcro) sew-sealed backing",
          optimalMaterial:
            "Weather-proof 2D/3D PVC rubber or tightly woven nylon",
        },
      },
      {
        id: "uniforms-workwear",
        category: "COMMERCIAL",
        specCode: "SPEC-04",
        title: "Uniforms & Workwear",
        description:
          "Engineered for extreme laundering cycles, chemical detergents, and constant commercial handling.",
        specs: {
          recommendedSizing: '3" to 4" chest insignia, rectangular name badges',
          backingChannel:
            "Commercial heat-seal film or reinforced merrowed sew-on",
          optimalMaterial:
            "Colorfast 100% polyester threads on poly-cotton twill",
        },
      },
      {
        id: "sports-apparel",
        category: "SPORTSWEAR",
        specCode: "SPEC-05",
        title: "Sports Apparel",
        description:
          "Needs flexibility to move with athletic textiles without restricting range of motion or adding bulk.",
        specs: {
          recommendedSizing: '4" to 8" team varsity letters and mascot emblems',
          backingChannel:
            "Double-layer felt sew-on backing or lightweight adhesive",
          optimalMaterial:
            "Plush tactile chenille yarn or vibrant sublimated crests",
        },
      },
      {
        id: "outdoor-utility-gear",
        category: "FIELD & EXPEDITIONS",
        specCode: "SPEC-06",
        title: "Outdoor & Utility Gear",
        description:
          "Withstands direct sunlight, UV fading, rainstorms, sub-zero temperatures, and abrasive brush.",
        specs: {
          recommendedSizing:
            '2.5" to 4" geometric, hexagonal, or arched designs',
          backingChannel:
            "Industrial hook & loop or perimeter stitching groove",
          optimalMaterial:
            "Soft waterproof PVC rubber or thick oiled saddle leather",
        },
      },
    ],
  },
  pricing: {
    tagline: "VISUAL SELECTION MATRIX",
    title: "From Personal Projects to Bulk Orders.",
    shortDescription:
      "Tailored manufacturing support whether you need an initial run or high-volume enterprise production.",
    list: [
      {
        id: "tier-1",
        badge: "TIER I",
        title: "Personal Projects",
        subtitle: "For individual designs, clubs, groups and special projects.",
        description:
          "Turn your custom sketches or one-off concepts into physical, high-craft patches without demanding corporate minimums.",
        features: [
          "Flexible digital artwork review & vector digitizing",
          "Dedicated support for rough hand-drawn sketches",
          "Accessible small batches without punishing overheads",
        ],
        ctaText: "START PERSONAL RUN",
        isPopular: false,
      },
      {
        id: "tier-2",
        badge: "TIER II",
        popularBadge: "MOST POPULAR",
        title: "Growing Brands",
        subtitle:
          "For clothing brands, creators and businesses building branded merchandise.",
        description:
          "Precision manufacturing engineered for commercial drop schedules, streetwear lines, and e-commerce labels.",
        features: [
          "Repeatable Pantone color-matching accuracy across runs",
          "Retail-ready packaging, backing cards & barcode prep",
          "Flexible multi-SKU label and patch combined runs",
        ],
        ctaText: "CONFIGURE BRAND ORDER",
        isPopular: true,
      },
      {
        id: "tier-3",
        badge: "TIER III",
        title: "Larger Projects",
        subtitle:
          "For organisations, teams, events and larger custom patch requirements.",
        description:
          "Full-scale industrial capacity providing multi-thousand piece volume, priority scheduling, and enterprise QA assurance.",
        features: [
          "Scheduled batch deliveries & split destination logistics",
          "Strict pre-press QA checkpoints & master sample approvals",
          "Dedicated corporate account coordinator & tiered economics",
        ],
        ctaText: "INQUIRE ENTERPRISE RUN",
        isPopular: false,
      },
    ],
  },
  chooseRightPatch: {
    tagline: "VISUAL SELECTION MATRIX",
    title: "Choose the Right Patch for Your Application",
    shortDescription:
      "Find the ideal patch construction tailored to your design's detail and garment requirements.",
    list: [
      {
        id: "embroidered",
        question: "NEED A TRADITIONAL STITCHED LOOK?",
        title: "Embroidered Patches",
        description:
          "Classic textured thread relief, ideal for club crests, uniforms, and timeless retro aesthetic.",
        href: "#",
      },
      {
        id: "pvc-rubber",
        question: "NEED A BOLD DIMENSIONAL FINISH?",
        title: "PVC Rubber Patches",
        description:
          "Rugged waterproof moulding with crisp 2D/3D depth. Perfect for tactical bags and outdoor gear.",
        href: "#",
      },
      {
        id: "woven-damask",
        question: "NEED FINE WOVEN DETAIL?",
        title: "Woven Damask Patches",
        description:
          "Flat, tight thread interlacing capable of micro-typography and fine intricate logos without bulk.",
        href: "#",
      },
      {
        id: "leather",
        question: "WANT A PREMIUM LEATHER FINISH?",
        title: "Leather Patches",
        description:
          "Debossed and laser-etched genuine saddle leather. Adds rustic luxury to denim, beanies, and workwear.",
        href: "#",
      },
      {
        id: "printed-sublimated",
        question: "NEED COMPLEX FULL-COLOUR ARTWORK?",
        title: "Printed Sublimated Patches",
        description:
          "Photographic fidelity and delicate gradient reproduction with zero thread detail limitations.",
        href: "#",
      },
      {
        id: "chenille",
        question: "WANT A BOLD TEXTURED VARSITY LOOK?",
        title: "Chenille Patches",
        description:
          "Fluffy yarn loops paired with felt backing. The iconic standard for varsity jackets and spirit wear.",
        href: "#",
      },
    ],
  },
  customisation: {
    tagline: "BESPOKE CUSTOMISATION",
    title: "Your Artwork, Your Specifications",
    shortDescription:
      "Every custom patch is manufactured to suit your project requirements. You have complete flexibility across all essential specifications.",
    list: [
      {
        title: "SHAPE",
        description: "Custom Die-Cut",
        iconComponent: FiMaximize,
      },
      {
        title: "SIZE",
        description: '0.5" to 5+"',
        iconComponent: FiGrid,
      },
      {
        title: "COLOURS",
        description: "Pantone Matched",
        iconComponent: FiDroplet,
      },
      {
        title: "BORDER",
        description: "Merrow / Laser",
        iconComponent: FiTarget,
      },
      {
        title: "BACKING",
        description: "Velcro / Heat Seal",
        iconComponent: FiLayers,
      },
      {
        title: "ATTACHMENT",
        description: "Sew / Iron / Peel",
        iconComponent: FiPaperclip,
      },
      {
        title: "QUANTITY",
        description: "Low Minimums",
        iconComponent: FiPackage,
      },
      {
        title: "ARTWORK",
        description: "Free Proofing",
        iconComponent: FiEdit3,
      },
    ],
  },

  footerHero: {
    title: "Tell Us What You’re Making",
    shortDescription:
      "Share your artwork, intended application and requirements. We’ll help you work out the appropriate patch specifications for your project.",
  },
};

export { APPLICATION_PAGE_DATA };
