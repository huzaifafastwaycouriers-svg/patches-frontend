import {
  LuEye, // or FiEye / LuFileCheck for "Free Digital Proofs" (review/view)
  LuLayers, // or FiLayers / LuBoxes for "Low Minimums"
  LuSparkles, // or FiAward / LuShieldCheck for "Premium Materials"
  LuClock, // or FiClock / LuTimer for "Reliable Turnaround"
} from "react-icons/lu";

const HOME_PAGE_DATA = {
  heroSection: {
    title: "Custom Patches Made to Represent Your Brand",
    shortDescription:
      "Premium embroidered, PVC, woven, leather and chenille patches made to your specifications with professional craftsmanship and consistent quality.",
    image: "/images/home-page/home_page_img_1.png",
    alt: "All patches image",
  },

  productCatalogue: {
    tagline: "PRODUCT CATALOGUE",
    title: "Choose your Custom Patch Style",
    shortDescription:
      "Select the patch that best fits you design, application and brand.",
    list: [
      {
        title: "Chenille Patches",
        description:
          "Thick textured yarn with a distinctive vintage collegiate look.",
        image: "/images/patchStyle/Chenille.webp",
        url: "/patch-type/chenille",
      },
      {
        title: "PVC Patches",
        description:
          "Durable, dimensional 3D molded rubber, all-weather and tactical.",
        image: "/images/patchStyle/PVC.webp",
        url: "/patch-type/pvc",
      },
      {
        title: "Embroidered Patches",
        description:
          "Detailed multi-color satin thread stitching with traditional merrowed border.",
        image: "/images/patchStyle/Embroidery.webp",
        url: "/patch-type/embroidered",
      },
      {
        title: "Leather Patches",
        description:
          "Premium genuine leather with rich debossed branding and contrast perimeter stitching.",
        image: "/images/patchStyle/Leather.webp",
        url: "/patch-type/leather",
      },
      {
        title: "Printed Patches",
        description:
          "High-definition dye-sublimation and heat-seal transfer reproduction for intricate designs.",
        image: "/images/patchStyle/Printed.webp",
        url: "/patch-type/printed",
      },
      {
        title: "Woven Patches",
        description:
          "Smooth ultra-fine damask weave with laser-cut clean edges for sharp micro-typography.",
        image: "/images/patchStyle/Woven.webp",
        url: "/patch-type/woven",
      },
    ],
  },
  madeFor: {
    tagline: "CLIENT SECTORS",
    title: "Made for Brands, Teams & Organizations",
    shortDescription:
      "Tailored manufacturing specifications engineered for diverse US industries.",
    list: [
      {
        title: "Clothing Brands",
        shortDescription:
          "High-definition woven and debossed leather tags built for apparel merchandise lines.",
      },
      {
        title: "Motorcycle Clubs",
        shortDescription:
          "Heavy-gauge embroidery and reinforced twill borders built for leather riding cuts..",
      },
      {
        title: "Military & Tactical",
        shortDescription:
          "Mil-spec 3D PVC rubber patches with industrial Hook & Loop backings for gear.",
      },
      {
        title: "Sports Teams",
        shortDescription:
          "Classic varsity chenille lettering and vibrant embroidered crests for jerseys and letterman jackets.",
      },
      {
        title: "MotoWorkwear",
        shortDescription:
          "Industrial-wash tested flame/fade resistant patches for utility uniforms and service fleets.",
      },
      {
        title: "Events & Organizations",
        shortDescription:
          "Heavy-gauge embroidery and reinforced twill borders built for leather riding cuts.",
      },
    ],
  },
  requirements: {
    tagline: "DESIGN FREEDOM",
    title: "Built Around Your Requirements",
    shortDescription: "Built Around Your Requirements",
    list: [
      {
        step: 1,
        title: "Size",
        shortDescription: '1.5" to 15" custom sizing',
      },
      {
        step: 2,
        title: "Shape",
        shortDescription: "Custom die-cut contours",
      },
      {
        step: 3,
        title: "Colours",
        shortDescription: "Pantone PMS match",
      },
      {
        step: 4,
        title: "Border",
        shortDescription: "Merrowed or laser-cut",
      },
      {
        step: 5,
        title: "Backing",
        shortDescription: "Velcro, iron-on, sew, peel",
      },
      {
        step: 6,
        title: "Quantity",
        shortDescription: "From 10 to 50,000+ pcs",
      },
      {
        step: 7,
        title: "Design Details",
        shortDescription: "Metallic & glow threads",
      },
    ],
  },
  physicalSample: {
    tagline: "GENUINE PHYSICAL SAMPLES",
    title: "See the Difference in the Details",
    shortDescription:
      "Physical patch photography showcasing thread densities, polymer relief, and edge tolerances.",
    list: [
      {
        title: "EMBROIDERY STITCHING",
        shortDescription:
          "High-luster rayon and polyester threads with tight 100,000+ stitch density capacity.",
        image: "/images/home-page/home_page_img_3.png",
      },
      {
        title: "PVC TEXTURE",
        shortDescription:
          "Multi-tiered 3D dimensional rubber relief built with custom steel mold tooling.",
        image: "/images/home-page/home_page_img_6.png",
      },
      {
        title: "WOVEN DETAIL",
        shortDescription:
          "Ultra-fine 50-denier jacquard warp enabling legible 1mm typography reproduction.",
        image: "/images/home-page/home_page_img_7.png",
      },
      {
        title: "LEATHER FINISH",
        shortDescription:
          "Full-grain natural leather hot-stamped with deep, permanent branding dies.",
        image: "/images/home-page/home_page_img_2.png",
      },
      {
        title: "CHENILLE LOOP PILE",
        shortDescription:
          "High-density tufted yarn loops mounted on double-layer wool blend felt backing.",
        image: "/images/home-page/home_page_img_4.png",
      },
      {
        title: "PRINTED & MERROWED BORDER",
        shortDescription:
          "Vibrant sub-transfer with authentic continuous heavy overlock merrowed edging.",
        image: "/images/home-page/home_page_img_5.png",
      },
    ],
  },
  buildAround: {
    tagline: "QUALITY WITHOUT COMPROMISE",
    title: "Built Around Quality, Detail & Reliability",
    shortDescription:
      "From logos and rough sketches to finished patches, we focus on precise artwork, durable materials, clean finishing and consistent production.",
    image: "/images/home-page/home_page_img_8.png",
    list: [
      {
        title: "Precision Detail",
        description:
          "Clean stitching, sharp artwork and carefully finished edges.",
      },
      {
        title: "Durable Materials",
        description: "Materials selected for the intended application.",
      },
      {
        title: "Custom Manufacturing",
        description:
          "Sizes, shapes, colours, borders and backings tailored to your requirements.",
      },
      {
        title: "Professional Support",
        description:
          "Clear communication and guidance throughout the ordering process.",
      },
    ],
  },
  toGetStarted: {
    tagline: "PRODUCTION PROCESS",
    title: "From Your Idea to Finished Patches",
    shortDescription:
      "A seamless 5-step manufacturing journey with complete quality verification.",
    list: [
      {
        title: "Upload your design",
        description:
          "Upload your artwork in any format—whether it's a pencil sketch, hand drawing, logo, or a fully vectorized design.",
        image: "/images/uploadFileDoodle.webp",
      },
      {
        title: "Artwork Digitization",
        description:
          "Our experts convert your design into a production-ready embroidery or printing file with precision and accuracy.",
        image: "/images/digitizeDoodle.webp",
      },
      {
        title: "Approve Your Sample",
        description:
          "Review your digital proof or first sample. Once you're satisfied, we'll begin full production.",
        image: "/images/approvalDoodle.webp",
      },
      {
        title: "Get Your Patches",
        description:
          "Sit back and relax while we manufacture your custom patches and deliver them straight to your doorstep.",
        image: "/images/delieveryDoodle.webp",
      },
    ],
  },
  trustBar: [
    {
      id: 1,
      title: "Free Digital Proofs",
      description: "Review your artwork before production.",
      iconComponent: LuEye,
    },
    {
      id: 2,
      title: "Low Minimums",
      description:
        "Order quantities suitable for growing brands and organizations.",
      iconComponent: LuLayers,
    },
    {
      id: 3,
      title: "Premium Materials",
      description: "Built with quality materials and professional finishing.",
      iconComponent: LuSparkles,
    },
    {
      id: 4,
      title: "Reliable Turnaround",
      description: "Clear production timelines and dependable service.",
      iconComponent: LuClock,
    },
  ],
  faqs: {
    tagline: "HAVE QUESTIONS?",
    title: "Frequently Asked Questions",
    shortDescription: "If you have any querry you can find it below.",
    list: [
      {
        q: "What are custom patches?",
        a: "Custom patches are personalized designs created through embroidery, weaving, or printing to showcase logos, messages, or unique artwork. They can be applied to clothing, hats, bags, and other accessories. Businesses, military units, sports teams, schools, clubs, and law enforcement commonly use custom patches for branding, identification, and representation.",
      },
      {
        q: "How does pricing work?",
        a: "Pricing is calculated automatically based on the selected patch style, size, quantity, and customization options. There are no artwork or setup fees, and larger quantities receive significant bulk discounts, helping you save more as you order more.",
      },
      {
        q: "What backing options are available?",
        a: "We offer a variety of backing options, including Iron-On, Heat Press, Adhesive, Sew-On, Safety Pin, Velcro (Hook & Loop), and Magnetic backing. The best option depends on how and where you plan to use your patches.",
      },
      {
        q: "How do I order patches?",
        a: "Ordering is simple. Choose your preferred patch type, size, shape, border, and backing option, then upload your artwork and provide any additional instructions. Our team will review your design before production begins.",
      },
      {
        q: "Can I create my own design?",
        a: "Yes. You can upload your own design during the ordering process. Vector files provide the best quality, while raster images should be at least 300 DPI. If you don't have a design, our design team can help turn your idea into a custom patch.",
      },
      {
        q: "Are patches washable?",
        a: "Yes, our patches are washable when properly applied. For the best durability, wash garments inside out using cold or lukewarm water on a gentle cycle. Avoid bleach and fabric softeners. With proper care, patches can withstand many wash cycles.",
      },
      {
        q: "Is there a minimum order quantity?",
        a: "Yes. Our minimum order quantity is 10 patches. Bulk pricing is available, with larger orders receiving greater discounts.",
      },
      {
        q: "How fast can I get my order?",
        a: "Production and shipping times depend on the patch type and shipping option selected. Rush production is available for select patch styles, while standard production and shipping typically take 9–12 business days.",
      },
      {
        q: "Do you offer a sample pack?",
        a: "Yes. We offer sample packs that allow you to explore different patch styles and materials before placing a larger order. You can also purchase individual samples based on your preferences.",
      },
    ],
  },
  footerHero: {
    title: "Ready to Turn your Design into a Custom Patch?",
    shortDescription:
      "Send us your artwork and specifications and we'll help you choose the right patch style, backing and production options.",
  },
};

export { HOME_PAGE_DATA };
