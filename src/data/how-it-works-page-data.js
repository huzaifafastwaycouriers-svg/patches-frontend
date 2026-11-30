import {
  FaBox,
  FaClipboardList,
  FaEye,
  FaFileUpload,
  FaRegCheckCircle,
} from "react-icons/fa";
import { FaFlaskVial } from "react-icons/fa6";

import {
  TbBadge,
  TbShape,
  TbMaximize,
  TbPalette,
  TbBorderOuter,
  TbLink,
  TbSparkles,
  TbPackages,
} from "react-icons/tb";

import { TbEye, TbMenu2, TbShieldCheck, TbCheck } from "react-icons/tb";
import { TbBolt, TbCalculator } from "react-icons/tb";

const HOW_IT_WORKS_DATA = {
  heroSection: {
    title: "From Your Design to Custom Patches",
    shortDescription:
      "Getting your custom patches made is simple. Share your artwork and requirements, review the details with our team, and move forward with production once everything is confirmed.",
    image: "/images/how-it-works/how_it_works_img_1.png",
    alt: "hello world",
  },
  startFinishSteps: {
    tagline: "STEP-BY-STEP CUSTOMER JOURNEY",
    title: "A Simple Process From Start to Finish",
    shortDescription:
      "We guide you through each stage with clear communication so your custom patches are produced exactly as intended.",
    processSteps: [
      {
        id: 1,
        title: "Share Your Design",
        description:
          "Send us your artwork, logo, image or idea along with your requirements.",
        footer: "All formats accepted (PNG, AI, PDF, JPG)",
        icon: FaFileUpload,
      },
      {
        id: 2,
        title: "Tell Us Your Requirements",
        description:
          "Let us know the patch type, size, quantity, shape, backing and other customisation requirements.",
        footer: "Tailored sizing, materials & backings",
        icon: FaClipboardList,
      },
      {
        id: 3,
        title: "Review & Confirm",
        description:
          "Our team reviews your requirements and confirms the specifications before production.",
        footer: "Expert technical review & alignment",
        icon: FaEye,
      },
      {
        id: 4,
        title: "Approve Your Order",
        description:
          "Review the final order details and approve the project before production begins.",
        footer: "Explicit customer sign-off checkpoint",
        icon: FaRegCheckCircle,
      },
      {
        id: 5,
        title: "Production",
        description:
          "Your patches are produced according to the confirmed specifications and selected finish.",
        footer: "Faithful material execution",
        icon: FaFlaskVial,
      },
      {
        id: 6,
        title: "Quality Check & Delivery",
        description:
          "Finished patches go through a final quality check before they are prepared for delivery.",
        footer: "Secure packaging & dispatch",
        icon: FaBox,
      },
    ],
  },
  fromCustomers: {
    tagline: "PROJECT PREPARATION",
    title: "What We Need From You",
    shortDescription:
      "You don’t need to have every technical detail finalized before reaching out. Providing any of these details helps us prepare an accurate proposal and recommend the best patch solution for your project.",
    list: [
      {
        title: "Artwork or Logo",
        description:
          "Any file format, drawing, sketch or high-resolution graphic.",
      },
      {
        title: "Patch Type",
        description:
          "Embroidered, PVC rubber, woven, leather, printed, or chenille.",
      },
      {
        title: "Approximate Size",
        description: "Desired width and height in inches or centimeters.",
      },
      {
        title: "Quantity",
        description: "Total count or batch breakdown needed for your run.",
      },
      {
        title: "Shape",
        description: "Round, rectangle, shield, or custom die-cut contour.",
      },
      {
        title: "Backing / Attachment",
        description:
          "Sew-on, iron-on heat press, hook & loop, or peel & stick.",
      },
      {
        title: "Colour or Thread Requirements",
        description:
          "Specific Pantone PMS shades, metallic threads, or tone preferences.",
      },
      {
        title: "Special Requirements",
        description:
          "Apparel compatibility, heavy duty use, or specific placement.",
      },
      {
        title: "Desired Deadline (If Applicable)",
        description:
          "Let us know if you have an upcoming event, launch date, or production schedule to align with.",
      },
    ],
  },
  artworkSpecification: {
    tagline: "BESPOKE CUSTOMISATION",
    title: "Your Artwork, Your Specifications",
    shortDescription:
      "Every custom patch is manufactured to suit your project requirements. You have complete flexibility across all essential specifications.",
    specifications: [
      {
        id: 1,
        title: "Patch Type",
        description: "Embroidered, PVC, woven, leather, printed, or chenille.",

        iconComponent: TbBadge,
      },
      {
        id: 2,
        title: "Shape",
        description:
          "Geometric cuts or custom die-cut contours following your logo.",

        iconComponent: TbShape,
      },
      {
        id: 3,
        title: "Size",
        description:
          'From compact 1" labels to prominent 12" jacket back pieces.',
        iconComponent: TbMaximize,
      },
      {
        id: 4,
        title: "Colours / Threads",
        description:
          "Precise shade matching with rich pigment and thread selections.",
        iconComponent: TbPalette,
      },
      {
        id: 5,
        title: "Border",
        description:
          "Overlocked merrowed borders, laser heat-sealed edges, or moulded channels.",
        iconComponent: TbBorderOuter,
      },
      {
        id: 6,
        title: "Backing",
        description:
          "Sew-on, iron-on, tactical hook & loop, or peel & stick adhesive.",
        iconComponent: TbLink,
      },
      {
        id: 7,
        title: "Finish",
        description:
          "Embossed, debossed, 3D sculpted, plush looped pile, or smooth satin twill.",
        iconComponent: TbSparkles,
      },
      {
        id: 8,
        title: "Quantity",
        description:
          "From small team batches to high-volume commercial apparel runs.",
        iconComponent: TbPackages,
      },
    ],
  },
  verification: {
    tagline: "ORDER VERIFICATION CHECKPOINT",
    title: "Everything COnfirmed Before Production",
    shortDescription:
      "We make sure the important project details are confirmed before production moves forward.",
    list: [
      { title: "Product Type" },
      { title: "Artwork" },
      { title: "size & Shape" },
      { title: "Quantity" },
      { title: "Backing" },
      { title: "Color / Thred Requirements" },
      { title: "Final Specifications Confirmed WIth Customer" },
    ],
    footerNote:
      "Nothing goes into production until all specifications are reviewed and approved.",
  },
  finalStage: {
    tagline: "FINAL MANUFACTURING STAGE",
    title: "Checked Before It Leaves Us",
    shortDescription:
      "Every batch of finished custom patches is inspected against the agreed specifications before packaging and dispatch.",
    image: "/images/how-it-works/how_it_works_img_2.png",
    list: [
      {
        iconComponent: TbEye,
        title: "Artwork & Detail",
        description:
          "Checking clarity of lines, lettering definition, colour accuracy and pattern alignment.",
      },
      {
        iconComponent: TbMenu2,
        title: "Edges & Finish",
        description:
          "Inspecting merrowed border consistency, laser heat-sealed cuts, and trim neatness.",
      },
      {
        iconComponent: TbShieldCheck,
        title: "Backing / Attachment",
        description:
          "Verifying backing adhesion, sew channels, hook & loop grip, and bond uniformity.",
      },
      {
        iconComponent: TbCheck,
        title: "Overall Product Quality",
        description:
          "Overall tactile feel, cleanliness, count accuracy, and secure protective packaging.",
      },
    ],
  },
  needHelp: {
    tagline: "NEXT STEPS FOR YOUR PROJECT",
    title: "Need Help Choosing Your Options?",
    shortDescription:
      "Choose the path that best matches where you are right now in your patch project.",
    data: [
      {
        iconComponent: TbBolt,
        title: '"I Know What I Want"',
        description:
          "Already have your artwork, dimensions, and preferred patch style ready? Send them directly for a prompt review and quote.",
        btnText: "GET A FREE QUOTE →",
      },
      {
        iconComponent: TbBadge,
        title: '"I Need Help Choosing a Patch Type"',
        description:
          "Not sure whether embroidered, PVC, woven, leather, printed or chenille is best suited to your design? Explore our dedicated material guides.",
        btnText: "EXPLORE PATCH TYPES →",
      },
      {
        iconComponent: TbCalculator,
        title: '"I Want to See My Price"',
        description:
          "Want to see pricing based on your desired dimensions, style, and quantity tier? Use our dedicated Patch Price Calculator.",
        btnText: "CALCULATE YOUR PRICE →",
      },
    ],
  },
  footerHero: {
    title: "Ready to Get Your Custom Patches Started?",
    shortDescription:
      "Send us your design and requirements, and let’s turn your idea into a finished custom patch.",
  },
};

export { HOW_IT_WORKS_DATA };
