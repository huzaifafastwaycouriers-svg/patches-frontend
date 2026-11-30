// config/sectionsConfig.js
const GENERIC_SECTIONS = [
  {
    type: "hero",
    label: "Hero Section",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      image: "",
    },
  },
  {
    type: "whychoose",
    label: "Why Choose",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      items: [{ title: "", shortDescription: "" }],
    },
  },
  {
    type: "possibilities",
    label: "Design Possibilities",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      image: "",
      items: [{ title: "", shortDescription: "" }],
    },
  },
  {
    type: "application",
    label: "application",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      items: [{ title: "", shortDescription: "" }],
    },
  },
  {
    type: "process",
    label: "Process",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      items: [{ title: "", shortDescription: "" }],
    },
  },
  {
    type: "backing",
    label: "Backing",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      items: [{ title: "", shortDescription: "" }],
    },
  },
  {
    type: "faqs",
    label: "Frequently Asked Questions",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      items: [{ q: "", a: "" }],
    },
  },
  {
    type: "comparision",
    label: "comparision",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      items: [
        {
          title: "",
          shortDescription: "",
          options: ["hello world", "hello world"],
          image: "",
        },
        {
          title: "",
          shortDescription: "",
          options: ["hello world", "hello world"],
          image: "",
        },
      ],
    },
  },
];

const HOME_PAGE_SECTIONS = [
  {
    type: "hero",
    label: "Hero Section",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      image: "",
    },
  },
  {
    type: "catalogue",
    label: "Catalogue",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
    },
  },
  {
    type: "faqs",
    label: "Frequently Asked Questions",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      items: [{ q: "", a: "" }],
    },
  },
  {
    type: "quality",
    label: "Quality Section",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      image: "",
      items: [{ title: "", shortDescription: "" }],
    },
  },
  {
    type: "physicalsample",
    label: "Physical Sample",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",

      items: [
        { tagline: "", title: "", shortDescription: "", image: "" },
        { tagline: "", title: "", shortDescription: "", image: "" },
      ],
    },
  },
  {
    type: "backingtype",
    label: "Backing Type",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",

      items: [
        { tagline: "", title: "", shortDescription: "", image: "" },
        { tagline: "", title: "", shortDescription: "", image: "" },
      ],
    },
  },
  {
    type: "process",
    label: "Process",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      items: [
        { title: "", shortDescription: "", image: "" },
        { title: "", shortDescription: "", image: "" },
      ],
    },
  },
  {
    type: "madefor",
    label: "Made For",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      items: [
        { title: "", shortDescription: "" },
        { title: "", shortDescription: "" },
      ],
    },
  },
];

const APPLICATION_PAGE_DATA = [
  {
    type: "hero",
    label: "Hero Section",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      image: "",
    },
  },
  {
    type: "application",
    label: "Application",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      items: [{ tagline: "", tile: "", description: "" }],
    },
  },
  {
    type: "designapplication",
    label: "Designed for Your Application",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      items: [
        {
          tagline: "",
          tile: "",
          description: "",
          options: [
            "Recommended Sizing:",
            "Backing Channel",
            "Optimal Material",
          ],
        },
      ],
    },
  },
  {
    type: "package",
    label: "Package",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      items: [
        {
          title: "",
          shortDescription: "",
          options: ["hello world", "hello world"],
        },
        {
          title: "",
          shortDescription: "",
          options: ["hello world", "hello world"],
        },
      ],
    },
  },
  {
    type: "rightpatch",
    label: "Choose Right Patch",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      items: [
        {
          title: "",
          shortDescription: "",
        },
      ],
    },
  },
  {
    type: "bespoke",
    label: "BESPOKE CUSTOMISATION",
    defaultData: {
      title: "",
      shortDescription: "",
      items: [
        {
          title: "",
          shortDescription: "",
        },
      ],
    },
  },
];

const HOW_IT_WORKS_PAGE_DATA = [
  {
    type: "hero",
    label: "Hero Section",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      image: "",
    },
  },
  {
    type: "requirement",
    label: "Requirements We need",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      item: [{ title: "", shortDescription: "" }],
    },
  },
  {
    type: "verification",
    label: "Verification Check point",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      item: [{ shortDescription: "" }],
    },
  },
  {
    type: "finalstage",
    label: "Final Stage",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      image: "",
    },
  },
];

const WOVEN_UNGENERIC_SECTIONS = [
  {
    type: "labelconfiguration",
    label: "Label Configuration",
    defaultData: {
      tagline: "",
      title: "",
      shortDescription: "",
      items: [{ title: "", shortDescription: "" }],
    },
  },
];

export {
  GENERIC_SECTIONS,
  HOME_PAGE_SECTIONS,
  WOVEN_UNGENERIC_SECTIONS,
  APPLICATION_PAGE_DATA,
  HOW_IT_WORKS_PAGE_DATA,
};
