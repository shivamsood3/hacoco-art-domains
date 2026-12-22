import type { StaticImageData } from "next/image";

import burgundy from "../../public/images/invest/burgundy.jpg";
import defenceColony from "../../public/images/invest/defence-colony.jpg";
import dubai from "../../public/images/invest/dubai-marina.jpg";
import goa from "../../public/images/invest/goa-house.jpg";
import gurugram from "../../public/images/invest/gurugram.jpg";
import janpath from "../../public/images/invest/janpath.jpg";
import jorBagh from "../../public/images/invest/jor-bagh.jpg";
import mussoorie from "../../public/images/invest/mussoorie.jpg";
import aerial from "../../public/images/invest/baghpat-aerial.jpg";
import sunderNagar from "../../public/images/investor/sunder-nagar.jpg";

/** `area` marks a photo of the place, not of a property for sale. */
export type Photo = { image: StaticImageData; alt: string; area?: string };

export const photos = {
  aerial: { image: aerial, alt: "Fields beside an expressway at Khekra, Baghpat, seen from above" },
  defenceColony: {
    image: defenceColony,
    alt: "Bungalow behind a gate covered in bougainvillea, B Block, Defence Colony",
  },
  jorBagh: { image: jorBagh, alt: "White villa behind trees in Jor Bagh" },
  janpath: { image: janpath, alt: "Pink commercial building on a lane off Janpath" },
  sunderNagar: { image: sunderNagar, alt: "Villa in Sunder Nagar at dusk" },
  goa: {
    image: goa,
    alt: "Low house with a tiled roof under palm trees in Mandrem, Goa",
    area: "Mandrem, Goa",
  },
  dubai: { image: dubai, alt: "Towers around the water at Dubai Marina", area: "Dubai Marina" },
  gurugram: { image: gurugram, alt: "Apartment towers behind trees in Gurugram", area: "Gurugram" },
  mussoorie: {
    image: mussoorie,
    alt: "Houses among trees on a hillside near Mussoorie",
    area: "Mussoorie",
  },
  burgundy: { image: burgundy, alt: "Rows of vines below low hills in Burgundy", area: "Burgundy" },
} satisfies Record<string, Photo>;
