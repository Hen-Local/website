// Event facts and artwork are shared; translated copy lives in messages/*.json.
const agic = {
  id: "0",
  start: "2026-08-26",
  end: "2026-08-28",
  website: "https://www.szaiexpo.com/sz/",
  image: "/events/agic-2026.webp",
  width: 1265,
  height: 566,
  artwork: "agic",
  imageOverlay: null,
} as const;

const gosimShenzhen = {
  id: "1",
  start: "2026-10-16",
  end: "2026-10-17",
  website: "https://shenzhen2026.gosim.org/",
  image: "/events/gosim-shenzhen-2026-kv.jpg",
  width: 1600,
  height: 900,
  artwork: "gosim-shenzhen",
  imageOverlay: null,
} as const;

export const featuredEvents = [gosimShenzhen, agic] as const;

export const events = [
  agic,
  gosimShenzhen,
  {
    "id": "2",
    "start": "2026-05-04",
    "end": "2026-05-06",
    "website": "https://paris2026.gosim.org/",
    "image": "/events/gosim-paris-2026-kv.jpg",
    "artwork": "gosim-paris",
    "imageOverlay": null
  },
  {
    "id": "3",
    "start": "2026-08-07",
    "end": "2026-08-09",
    "website": "https://asia.communityovercode.org/",
    "image": "/events/coc-asia-2026.webp",
    "artwork": "coc",
    "imageOverlay": "/events/coc-asia-2026-title.webp"
  },
  {
    "id": "4",
    "start": "2026-10-15",
    "end": "2026-10-17",
    "website": "https://rustchinaconf.org/",
    "image": "/events/rustchina-2026.webp",
    "artwork": "rust",
    "imageOverlay": null
  }
] as const;
