import { FaShippingFast } from "react-icons/fa";
import { MdWorkspacePremium } from "react-icons/md";
import { GiChoice } from "react-icons/gi";
import { MdMoneyOff } from "react-icons/md";
import { BiCoinStack } from "react-icons/bi";
import { BiSolidLike } from "react-icons/bi";

const WHY_CHOOSE_US = [
  {
    title: "Fast Turnaround & Low Minimums",
    description:
      "Get your custom patches delivered in as little as 5 days for select styles, with minimum orders starting at just 10 pieces.",
    icon: <FaShippingFast />,
  },
  {
    title: "Premium Quality Materials",
    description:
      "Crafted with top-grade threads and durable fabrics to ensure vibrant colors, crisp detail, and long-lasting wear through every wash.",
    icon: <MdWorkspacePremium />,
  },
  {
    title: "Flexible Backing Options",
    description:
      "Choose from a wide range of attachment styles including iron-on, heat press, peel-and-stick adhesive, Velcro, and traditional sew-on.",
    icon: <GiChoice />,
  },
  {
    title: "Zero Setup & Artwork Fees",
    description:
      "We keep pricing straightforward and affordable with no hidden setup costs, digitizing charges, or artwork preparation fees.",
    icon: <MdMoneyOff />,
  },
  {
    title: "Generous Bulk Savings",
    description:
      "Enjoy tiered quantity discounts—save significantly on larger orders with automated volume pricing.",
    icon: <BiCoinStack />,
  },
  {
    title: "100% Satisfaction Guarantee",
    description:
      "We stand by our craftsmanship. If there is any manufacturing defect, reach out within 45 days for a hassle-free replacement or refund.",
    icon: <BiSolidLike />,
  },
];

const NAV_ITEMS = [
  {
    label: "Explore",
    href: "/explore",
    featured: [
      { label: "Popular", href: "/explore/popular", icon: "trending" },
      { label: "New Design", href: "/explore/new", icon: "sparkle" },
    ],
    links: [
      { label: "Embroidered Patches", href: "/explore/embroidered-patches" },
      { label: "PVC Patches", href: "/explore/pvc-patches" },
      { label: "Chenille Patches", href: "/explore/chenille-patches" },
      { label: "Leather Patches", href: "/explore/leather-patches" },
      {
        label: "3D Embroidered Patches",
        href: "/explore/3d-embroidered-patches",
      },
      {
        label: "Woven Patches / Labels",
        href: "/explore/woven-patches-labels",
      },
      { label: "Printed Patches", href: "/explore/printed-patches" },
      { label: "Nametag Patches", href: "/explore/nametag-patches" },
    ],
  },
  {
    label: "About Us",
    href: "/about-us",
  },
  {
    label: "Help",
    href: "/get-help",
    links: [
      { label: "Contact us", href: "/get-hired/jobs" },
      { label: "Order issue", href: "/get-hired/freelance" },
      { label: "FAQs", href: "/get-hired/profile" },
    ],
  },
  {
    label: "Community",
    href: "/community",
    links: [
      { label: "Blog", href: "/community/blog" },
      { label: "Podcast", href: "/community/podcast" },
      { label: "Events", href: "/community/events" },
    ],
  },
];

const INSTRUCTION_FOR_PRESSING = [
  {
    title: "Heatpress for Shirts",
    url: "heatpress-for-garments",
    imgUrl: "/images/instruction/heatpressGarments.webp",
    alt: "Heatpress for Shirts",
  },
  {
    title: "Heatpress for Hats",
    url: "heatpress-for-hats",

    imgUrl: "/images/instruction/heatpressHats.webp",
    alt: "Heatpress for Hats",
  },
  {
    title: "Iron On",
    url: "iron-on-garments",
    imgUrl: "/images/instruction/ironPressGarments.webp",
    alt: "Iron On",
  },
  {
    title: "Peel and Stick",
    url: "peel-and-stick",
    imgUrl: "/images/instruction/peelAndStick.webp",
    alt: "Peel and Stick",
  },
];

const USE_CASES = [
  {
    title: "Design Your Own Custom Patches",
    para: "Creating custom patches is simple with Go Custom Patches. Choose your preferred patch style, upload your artwork or design, select the shape and size, and place your order. You can also customize details such as border thread color, background color, and backing to create patches that perfectly match your brand, outfit, or personal style.",
  },
  {
    title: "Custom Patches for Every Purpose",
    para: "Custom patches are a great way to add personality, branding, and style to almost anything. They are commonly used on uniforms, workwear, jackets, hats, backpacks, bags, sportswear, clubs, organizations, and promotional products. Whether you need patches for business branding or a unique personal design, custom patches offer a durable and stylish solution.",
  },
  {
    title: "Apply Your Patches With Ease",
    para: "Our patches are designed for easy application, so you don't always need to sew them onto your clothing or accessories. With a heat-press backing, you can securely apply your patch in just a few simple steps. For the best results, follow the recommended temperature, pressing time, and pressure for your specific patch and backing type.",
  },
  {
    title: "Find the Perfect Patch Style",
    para: "Not sure which type of patch is right for your design? We've got you covered. Go Custom Patches offers a variety of patch styles to suit different designs, materials, and applications. From classic embroidered patches and vibrant printed patches to premium leather patches and textured chenille patches, you can choose the option that best fits your project and style.",
  },
];

const PATCH_TYPES_DATA = [
  {
    category: "Modular Attachment",
    title: "Hook & Loop (Velcro)",
    description: "Ideal for tactical vests, uniforms & removable gear.",

    feature: "Instant Interchange",
    image: "/images/hookAndVelcro.jpeg",
  },
  {
    category: "Thermal Bond",
    title: "Iron-On / Heat Press",
    description: "Great for hoodies, T-shirts, caps & casual wear.",
    feature: "Heat Press 320°F",
    image: "/images/ironOn.jpeg",
  },
  {
    category: "Permanent Stitch",
    title: "Traditional Sew-On",
    description: "Maximum durability for leather, denim & heavy garments.",
    feature: "Needle & Heavy Thread",
    image: "/images/sewOn.jpeg",
  },
  {
    category: "Pressure Sensitive",
    title: "Peel & Stick",
    description: "Perfect for temporary branding, events & giveaways.",
    feature: "Self-Adhesive Liner",
    image: "/images/peelAndStick.jpeg",
  },
];

const BUILT_FOR_TEAM_DATA = [
  {
    id: 1,
    title: "First Responders & Tactical Units",
    description:
      "High-visibility, rugged patches designed for police, fire departments, military squads, and federal agencies.",
    bgColor: "#062040",
    image: "/images/patchOnShoulder.webp",
  },
  {
    id: 2,
    title: "Biker & Social Clubs",
    description:
      "Heavy-duty, classic back patches and side rockers that handle wind, rain, and highway miles.",
    bgColor: "#6b0f1a",
    image: "/images/patchOnBack.webp",
  },
  {
    id: 3,
    title: "Businesses & Engineering Firms",
    description:
      "Clean, professional branding for uniforms, workwear, and field jackets to make your crew look sharp.",
    bgColor: "#064232",
    image: "/images/patchOnChest.webp",
  },
  {
    id: 4,
    title: "Sports Teams & Communities",
    description:
      "Durable patches for soccer, racing, camping groups, and live events.",
    bgColor: "#0a4595",
    image: "/images/patchOnHead.webp",
  },
];

const PATCH_STYLE_CATEGORIES = [
  {
    title: "Chenille Patches",
    description:
      "Thick textured yarn with a distinctive vintage collegiate look.",
    image: "/images/patchStyle/Chenille.webp",
  },
  {
    title: "PVC Patches",
    description:
      "Durable, dimensional 3D molded rubber, all-weather and tactical.",
    image: "/images/patchStyle/PVC.webp",
  },
  {
    title: "Embroidered Patches",
    description:
      "Detailed multi-color satin thread stitching with traditional merrowed border.",
    image: "/images/patchStyle/Embroidery.webp",
  },
  {
    title: "Leather Patches",
    description:
      "Premium genuine leather with rich debossed branding and contrast perimeter stitching.",
    image: "/images/patchStyle/Leather.webp",
  },
  {
    title: "Printed Patches",
    description:
      "High-definition dye-sublimation and heat-seal transfer reproduction for intricate designs.",
    image: "/images/patchStyle/Printed.webp",
  },
  {
    title: "Woven Patches",
    description:
      "Smooth ultra-fine damask weave with laser-cut clean edges for sharp micro-typography.",
    image: "/images/patchStyle/Woven.webp",
  },
];

const MADE_FOR_DATA = [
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
];
const REQUIREMENT_DATA = [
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
];

const DIFFERENCE_IN_DETAILS_DATA = [
  {
    title: "EMBROIDERY STITCHING",
    shortDescription:
      "High-luster rayon and polyester threads with tight 100,000+ stitch density capacity.",
    image: "/images/difference",
  },
  {
    title: "PVC TEXTURE",
    shortDescription:
      "Multi-tiered 3D dimensional rubber relief built with custom steel mold tooling.",
  },
  {
    title: "WOVEN DETAIL",
    shortDescription:
      "Ultra-fine 50-denier jacquard warp enabling legible 1mm typography reproduction.",
  },
  {
    title: "LEATHER FINISH",
    shortDescription:
      "Full-grain natural leather hot-stamped with deep, permanent branding dies.",
  },
  {
    title: "CHENILLE LOOP PILE",
    shortDescription:
      "High-density tufted yarn loops mounted on double-layer wool blend felt backing.",
  },
  {
    title: "PRINTED & MERROWED BORDER",
    shortDescription:
      "Vibrant sub-transfer with authentic continuous heavy overlock merrowed edging.",
  },
];
export {
  WHY_CHOOSE_US,
  NAV_ITEMS,
  INSTRUCTION_FOR_PRESSING,
  USE_CASES,
  PATCH_TYPES_DATA,
  BUILT_FOR_TEAM_DATA,
  PATCH_STYLE_CATEGORIES,
  MADE_FOR_DATA,
  REQUIREMENT_DATA,
  DIFFERENCE_IN_DETAILS_DATA,
};
