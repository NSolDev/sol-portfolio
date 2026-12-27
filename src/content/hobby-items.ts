export type HobbyCategory = 'games' | 'anime';

export interface HobbyGalleryItem {
  id: string;
  title: string;
  category: HobbyCategory;
  image?: string;
}

const imageGames: HobbyGalleryItem[] = [
  { id: 'world-of-warcraft', title: 'World of Warcraft', category: 'games', image: '/images/hobbies/games/world-of-warcraft.svg' },
  { id: 'valorant', title: 'Valorant', category: 'games', image: '/images/hobbies/games/valorant.svg' },
  { id: 'marvel-rivals', title: 'Marvel Rivals', category: 'games', image: '/images/hobbies/games/marvel-rivals.svg' },
];
const games = ['Super Mario Bros.', 'BioShock', 'Borderlands', 'Dragon Edge', 'Megabonk', 'Mini Cozy Room', 'Barony'];
const anime = ['Pokémon', 'Digimon', 'Sailor Moon', 'Dragon Ball'];

const items = (category: HobbyCategory, titles: string[]): HobbyGalleryItem[] => titles.map((title) => {
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return { id, title, category, image: `/images/hobbies/${category}/${id}.svg` };
});

export const hobbyItems: Record<HobbyCategory, { label: { es: string; en: string }; items: HobbyGalleryItem[] }> = {
  games: { label: { es: 'Juegos', en: 'Games' }, items: [...imageGames, ...items('games', games)] },
  anime: { label: { es: 'Anime', en: 'Anime & manga' }, items: items('anime', anime) },
};
