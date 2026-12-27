import type { Locale } from "./types";

export interface Hobby {
  name: string;
  description: string;
}

export const hobbiesByLocale: Record<Locale, Hobby[]> = {
  es: [
    {
      name: "Videojuegos",
      description:
        "Mi primera consola fue la Nintendo NES, jugando a Super Mario Bros., y desde entonces no he parado. Desde juegos conocidos como WoW, BioShock, Borderlands, Dragon Edge, etc., hasta indies como Megabonk, Mini Cozy Room y Barony. ¡Juego a todo! (excepto juegos de deportes).",
    },
    {
      name: "Anime y manga",
      description:
        "Crecí en la época de Pokémon, Digimon, Sailor Moon y Dragon Ball, y la cultura japonesa se convirtió en parte de mi vida sin darme cuenta. No podría enumerar todos los animes o mangas que he leído, pero si me nombras uno seguro que te doy mi opinión (aunque tendrás que enseñarme una imagen, porque no me acuerdo de «Higeki no Genkyou to Naru Saikyou Gedou Last Boss Joou wa Tami no Tame ni Tsukushimasu» por su nombre).",
    },
  ],
  en: [
    {
      name: "Video games",
      description:
        "My first console was the Nintendo NES, playing Super Mario Bros., and I haven't stopped playing since. From well-known games like WoW, BioShock, Borderlands, Dragon Edge, etc., to indie games like Megabonk, Mini Cozy Room, and Barony. I play everything! (except sports games).",
    },
    {
      name: "Anime & manga",
      description:
        "I grew up in the era of Pokémon, Digimon, Sailor Moon, and Dragon Ball, and Japanese culture became a part of my life without me even realizing it. I can't list all the anime or manga I've read, but if you mention one, I'll definitely give you my opinion (though you'll have to show me a picture, because I don't remember “Higeki no Genkyou to Naru Saikyou Gedou Last Boss Joou wa Tami no Tame ni Tsukushimasu” by name).",
    },
  ],
};
