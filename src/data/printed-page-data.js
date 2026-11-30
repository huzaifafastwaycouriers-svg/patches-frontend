import { AiOutlineEye } from "react-icons/ai";
import { BiShow } from "react-icons/bi";
import { FaShapes } from "react-icons/fa";
import { FiEye } from "react-icons/fi";
import { HiOutlineEye, HiPhotograph } from "react-icons/hi";
import { IoIosColorPalette } from "react-icons/io";
import { IoEyeOutline, IoLanguage } from "react-icons/io5";
import { MdDraw, MdVisibility } from "react-icons/md";
import { PiGradientFill } from "react-icons/pi";
import { RiEyeLine } from "react-icons/ri";
import { TbEye, TbListDetails } from "react-icons/tb";

const PRINTED_PAGE_DATA = {
  heroSection: {
    title: "Custom Printed Patches for Detailed Artwork",
    shortDescription:
      "Turn your logo, artwork or complex graphic into custom printed patches with your choice of shape, size, colour and backing.",
    image: "/images/printed/printed_img_1.png",
    alt: "Custom printed patch",
  },

  compareSection: {
    tagline: "CHOOSE THE RIGHT PATCH STYLE",
    title: "Printed or Embroidered?",
    shortDescription:
      "Printed and embroidered patches create different visual effects. Printed patches are useful when your design depends on detailed artwork, fine graphics or colour transitions, while embroidery gives your design a visible stitched texture.",

    comparisonData: [
      {
        title: "Printed Patches",
        description:
          "A smooth printed surface that allows detailed artwork, graphics and colour variation to be reproduced as part of the patch design.",
        list: [
          "Suitable for detailed artwork and graphics",
          "Works well with fine lines and colour transitions",
          "Smooth printed appearance",
        ],
        image: "/images/printed/printed_img_2.jpeg",
        footerNote: "Style: Printed Patch",
        actionText: "Configure Patches",
      },
      {
        title: "Embroidered Patches",
        description:
          "A stitched patch style that uses visible thread to create a textured and traditional embroidered appearance.",
        list: [
          "Visible stitched thread texture",
          "Traditional embroidered appearance",
          "Suitable for logos, lettering and defined artwork",
        ],
        image: "/images/printed/printed_img_3.jpeg",
        footerNote: "Style: Embroidered Patch",
        actionText: "Explore Embroidery",
      },
    ],
  },

  whyChooseThis: {
    tagLine: "PRINTED PATCH ADVANTAGES",
    title: "Why Choose Printed Patches?",
    shortDescription:
      "Printed patches are a useful choice when your artwork contains details, graphics or colour variations that you want to preserve in a smooth printed format.",
    data: [
      {
        title: "Detailed Artwork",
        description:
          "Printed patches can reproduce artwork with fine visual details that may be difficult to represent through stitched thread.",
        footer:
          "A practical option for artwork with more complex visual elements.",
      },
      {
        title: "Full-Colour Designs",
        description:
          "Use multiple colours across your artwork to create logos, illustrations and detailed graphic designs.",
        footer:
          "Suitable when colour is an important part of the finished design.",
      },
      {
        title: "Fine Lines & Graphics",
        description:
          "Printed surfaces can be well suited to designs containing fine lines, small graphic elements and detailed artwork.",
        footer:
          "Final suitability depends on the artwork and finished patch size.",
      },
      {
        title: "Smooth Printed Surface",
        description:
          "Unlike embroidered patches, printed patches have a smooth visual surface without the raised thread texture of embroidery.",
        footer:
          "A different look for brands and designs that prefer a cleaner graphic finish.",
      },
    ],
  },

  detailedSection: {
    tagline: "DESIGNED AROUND YOUR ARTWORK",
    title: "What Can We Print?",
    shortDescription:
      "Printed patches give you flexibility when your design relies on detailed graphics, colour variation or artwork that needs to remain visually close to the original.",
    image: "/images/printed/printed_img_4.png",
    data: [
      {
        title: "Detailed Logos",
        description:
          "Turn detailed brand logos and visual marks into custom printed patches.",
      },
      {
        title: "Small Graphic Details",
        description:
          "Include fine graphic elements and details where a printed surface is more suitable.",
      },
      {
        title: "Gradients & Colour Variation",
        description:
          "Printed artwork can include colour transitions and visual variations within the design.",
      },
      {
        title: "Illustrations",
        description:
          "Create patches from illustrated artwork, drawings and custom graphics.",
      },
      {
        title: "Fine Lines",
        description:
          "Use printed artwork for designs that contain fine lines and detailed graphic elements.",
      },
      {
        title: "Complex Artwork",
        description:
          "Printed patches can be considered for artwork with multiple visual elements and more intricate graphics.",
      },
      {
        title: "key missing",
        description: "key missing",
      },
    ],
  },

  useCaseSection: {
    tagline: "REAL-WORLD APPLICATIONS",
    title: "Made for Apparel, Branding & Custom Products",
    shortDescription:
      "Printed patches can be used across apparel, merchandise and branded products where detailed artwork and a smooth printed appearance suit the project.",
    data: [
      {
        tag: "01 / APPAREL",
        title: "Clothing Brands",
        description:
          "Add detailed logos, graphics and branding to suitable garments and apparel.",
      },
      {
        tag: "02 / STREETWEAR",
        title: "Streetwear",
        description:
          "Use printed patches for graphic-heavy designs and distinctive apparel branding.",
      },
      {
        tag: "03 / OUTERWEAR",
        title: "Jackets & Vests",
        description:
          "Add custom artwork, logos and graphics to suitable jackets and outerwear.",
      },
      {
        tag: "04 / BRANDS",
        title: "Branded Merchandise",
        description:
          "Create printed patches for branded products, merchandise and promotional projects.",
      },
      {
        tag: "05 / BAGS",
        title: "Bags & Accessories",
        description:
          "Use custom printed patches to add logos, artwork and branding to suitable bags and accessories.",
      },
      {
        tag: "06 / ORGANISATIONS",
        title: "Clubs & Organisations",
        description:
          "Create custom graphic patches for clubs, groups and organisations.",
      },
      {
        tag: "07 / CUSTOM ART",
        title: "Illustrated Designs",
        description:
          "Turn illustrations, artwork and creative graphics into custom printed patches.",
      },
      {
        tag: "08 / MERCHANDISE",
        title: "Custom Projects",
        description:
          "Create printed patches around your own artwork for suitable custom products and projects.",
      },
    ],
  },

  processSection: {
    tagline: "FROM ARTWORK TO FINISHED PATCH",
    title: "How Your Printed Patch Takes Shape",
    shortDescription:
      "Your artwork is reviewed first, then prepared for printing before the patch is finished, backed and checked against the agreed requirements.",
    data: [
      {
        title: "Artwork Review",
        description:
          "We review your artwork, colours, details and requirements to understand how the design should translate into a printed patch.",
      },
      {
        title: "Artwork Preparation",
        description:
          "Your approved artwork is prepared for the selected patch configuration and printing process.",
      },
      {
        title: "Printing",
        description:
          "The artwork is reproduced onto the patch surface according to the agreed design and specifications.",
      },
      {
        title: "Edge Finishing",
        description:
          "The patch is finished around the selected shape and edge requirements.",
      },
      {
        title: "Backing",
        description:
          "Your chosen backing or attachment option is applied to complete the patch.",
      },
      {
        title: "Quality Check",
        description:
          "The finished patches are checked against the approved artwork and requirements before delivery.",
      },
    ],
  },

  backingSection: {
    tagline: "PRINTED PATCH ATTACHMENT OPTIONS",
    title: "How Would You Like Your Printed Patch Attached?",
    shortDescription:
      "Choose the attachment option that best suits how your printed patch will be used. Available options can be selected around your project requirements.",
    data: [
      {
        id: "key missing",
        title: "Sew-On",
        description:
          "A traditional attachment option that allows the patch to be stitched directly onto suitable garments, bags and accessories.",
        bestFor: "Jackets, bags, apparel and long-term attachment",
      },
      {
        id: "key missing",
        title: "Iron-On / Heat Press",
        description:
          "An adhesive-backed option designed for application using heat and pressure where suitable for the chosen patch and fabric.",
        bestFor: "Suitable apparel and fabric applications",
      },
      {
        id: 3,
        title: "Hook & Loop",
        description:
          "A removable attachment option that allows the patch to be placed onto a compatible hook-and-loop surface.",
        bestFor: "Removable patches and compatible gear",
      },
      {
        id: 4,
        title: "Peel & Stick",
        description:
          "An adhesive-backed option for quick application where a sewn attachment is not required.",
        bestFor: "Suitable merchandise, accessories and temporary applications",
      },
    ],
  },

  faqs: {
    tagLine: "GOT QUESTIONS?",
    title: "Printed Patch FAQs",
    shortDescription:
      "Clear answers to common questions about printed patch artwork, colours, designs, applications and attachment options.",
    data: [
      {
        q: "What are printed patches?",
        a: "Printed patches use printed artwork to create the design on the patch surface. They are a useful option for detailed graphics, illustrations, fine lines and designs with colour variation.",
      },
      {
        q: "Are printed patches good for detailed artwork?",
        a: "They can be a good choice when your design contains detailed graphics, fine visual elements or colour variations. The final result depends on the artwork, patch size and selected configuration.",
      },
      {
        q: "Can I use my own logo or artwork?",
        a: "Yes. You can provide your own logo, artwork or graphic design. We review the artwork and requirements before production.",
      },
      {
        q: "Can printed patches include gradients?",
        a: "Printed artwork can be suitable for designs that include colour transitions and gradients. The artwork should be reviewed first to confirm the most suitable production approach.",
      },
      {
        q: "Can printed patches be made in custom shapes?",
        a: "Yes. Printed patches can be produced around custom shapes to suit your artwork rather than being limited to standard shapes.",
      },
      {
        q: "What backing options are available for printed patches?",
        a: "Depending on your project requirements, available options can include sew-on, iron-on or heat press, hook and loop, and peel and stick.",
      },
      {
        q: "Should I choose printed or embroidered patches?",
        a: "Printed patches have a smooth graphic appearance and can be useful for detailed artwork and colour variation. Embroidered patches use visible thread to create a textured stitched appearance. Your artwork and preferred look can help determine which option is more suitable.",
      },
    ],
  },

  footerHero: {
    title: "Ready to Turn Your Artwork Into a Custom Printed Patch?",
    shortDescription:
      "Send us your artwork and requirements and we’ll help you choose the right patch size, shape, backing and configuration for your project.",
  },
  printCapabilities: {
    tagline: "PRINT CAPABILITIES",
    title: "What Can Be Printed?",
    shortDescription:
      "From photographic portraits to intricate brand typography, dye-sublimation handles artwork requirements that traditional stitching cannot.",
    list: [
      {
        title: "Detailed Logos",
        description:
          "Multi-element corporate marks, brand crests and emblem insignias.",
        iconComponent: MdVisibility,
      },
      {
        title: "Small Text",
        description:
          "Crisp, legible typography down to 1mm cap height with razor sharpness.",
        iconComponent: IoLanguage,
      },
      {
        title: "Gradients",
        description:
          "Seamless ombre transitions and luminous lighting without thread banding.",
        iconComponent: PiGradientFill,
      },
      {
        title: "Illustrations",
        description:
          "Comic, tattoo, gaming and digital vector artwork with complex shading.",
        iconComponent: MdDraw,
      },
      {
        title: "Photographic Artwork",
        description:
          "True continuous-tone portraits, landscapes, and product imagery.",
        iconComponent: HiPhotograph,
      },
      {
        title: "Complex Multi-Colour",
        description:
          "Designs featuring dozens of shades without needle or bobbin limits.",
        iconComponent: IoIosColorPalette,
      },
      {
        title: "Fine Lines & Details",
        description:
          "Delicate vector paths, crosshatching, stippling, and blueprint lines.",
        iconComponent: TbListDetails,
      },
      {
        title: "Custom Shapes",
        description:
          "Laser-cut contours following your artwork's exact silhouette seamlessly.",
        iconComponent: FaShapes,
      },
    ],
  },
};

export { PRINTED_PAGE_DATA };
