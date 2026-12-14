export const site = {
  name: "Finesse Gardens Ltd",
  legalName: "FINESSE GARDEN AND OUTDOOR LIMITED",
  companyNumber: "8470170",
  phoneDisplay: "0210 242 0337",
  phoneTel: "02102420337",
  email: "steph.finessegardens@gmail.com",
  facebook: "https://www.facebook.com/people/Finesse-Gardens-Ltd/61570824321404/",
  builderscrack: "https://builderscrack.co.nz/tradies/2fzftcv0/finesse-gardens-ltd",
  areas: ["Hutt Valley", "Kāpiti Coast", "Porirua", "Wellington"] as const,
  services: [
    {
      slug: "gardening",
      name: "Gardening",
      summary: "Garden maintenance across the Wellington region, from lawns and weeding to hedges and seasonal tidy-ups.",
    },
    {
      slug: "landscaping",
      name: "Landscaping",
      summary: "Landscaping and garden design work, including planting, paths, beds, and outdoor spaces.",
    },
    {
      slug: "tree-services",
      name: "Tree services",
      summary: "Tree and large-plant work, including removals customers have reviewed.",
    },
    {
      slug: "waste-removal",
      name: "Waste removal",
      summary: "Garden waste removal as part of outdoor work around the Wellington region.",
    },
  ],
} as const;

export function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
}

export const reviews = [
  {
    quote: "Very happy with the Job from start to finish",
    detail: "Lawn mowing, Tawa",
    source: "Builderscrack",
  },
  {
    quote: "Outstanding service, lovely tidy job..",
    detail: "Weeding, Tawa",
    source: "Builderscrack",
  },
  {
    quote: "Excellent work, would recommend.",
    detail: "Hedge trimming, Churton Park",
    source: "Builderscrack",
  },
  {
    quote: "Great comms. Great workmanship.",
    detail: "Flax removal, Belmont",
    source: "Builderscrack",
  },
  {
    quote:
      "I cannot recommend Steph highly enough. Really knowledgeable, creative, hard working, and fabulous to deal with. I feel very lucky to have secured her skills. Thank you Steph",
    detail: "Kelly, 2 September 2025, garden designer, Khandallah",
    source: "Builderscrack",
  },
  {
    quote: "Excellent work done & lovely people to work with. Can highly recommend",
    detail: "Removing overgrown plants, Camborne",
    source: "Builderscrack",
  },
  {
    quote:
      "Great service, good communication and very satisfied with Steph's work. Had our backyard overhauled - weeds removed, shrubs cleared and unwanted plants off. Even had our pond cleaned as an extra job and have never seen our fish happier. Highly recommended.",
    detail: "Ronnel, 15 February 2025, Churton Park",
    source: "Builderscrack",
  },
  {
    quote:
      "amazing work done, huge difference before and after. Steph and the team even cleared up some of our garden cuttings too :) highly recommended!",
    detail: "Tim, 6 February 2025, Paparangi",
    source: "Builderscrack",
  },
  {
    quote:
      "Steph did an amazing job of tidying up this overgrown section. Her communication was excellent, her responsiveness was fast and I absolutely cannot fault her work. I look forward to using her services again.",
    detail: "Stuart / Helena, 18 December 2024, Grenada North",
    source: "Builderscrack",
  },
  {
    quote:
      "A wonderful job Finesse Garden and Outdoor services do - the section clearing and cut back of shrubs and gorse was done nicely. Making the section and garden look tidy and making the outside area look beautiful. Thank you for your work, we appreciate it. Recommend to others looking for garden or section work.",
    detail: "SG, 13 March 2025, Crofton Downs. Quality, cost, schedule, and communications scored 4.0 on this review.",
    source: "Builderscrack",
  },
  {
    quote: "Very good, excellent communication",
    detail: "Grass repair, Lower Hutt",
    source: "Builderscrack",
  },
] as const;
