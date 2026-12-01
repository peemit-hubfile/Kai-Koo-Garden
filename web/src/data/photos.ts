/**
 * EDITORIAL PHOTOGRAPHY — Unsplash (free license), used as mood / species-reference imagery ONLY.
 * Never present these as the market's own shops or inventory: every placement carries an
 * "illustrative photo" caption. Replace with the market's own photography when supplied.
 */
const u = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const PHOTOS = {
  heroMain: u("1714691160168-345fae81b682"), // variegated monstera
  heroGarden: u("1532188978303-4bfaccc429d2"), // landscaped garden with shaped pines and a pond (Unsplash A57akxc-4BQ)
  heroSecond: u("1641412722397-3be359096577"), // sculpted bonsai
  nursery: u("1525033842647-a956848705f0"), // greenhouse market
  nursery2: u("1598902468171-0f50e32a7bf2"),
  leafDark: u("1503149779833-1de50ebe5f8a"),
  jungle: u("1602298674761-700e96568f5f"),
  shopFront: u("1775743093104-d8e53e5ed250"),
  shelf: u("1601985705806-5b9a71f6004f"),
};

export const CATEGORY_PHOTOS: Record<string, string> = {
  "form-trees": u("1599598177991-ec67b5c37318"),
  "large-trees": u("1520412099551-62b6bafeb5bb"),
  "small-plants": u("1592150621744-aca64f48394a"),
  flowering: u("1642070723756-6defe28609e8"),
  ornamental: u("1687552212914-03a30c82053c"),
  fruit: u("1598827903408-47bdc085921d"),
  variegated: u("1713755024374-1bc7f9fcd6d9"),
  indoor: u("1598764557991-b9f211b73b81"),
  landscape: u("1470058869958-2a77ade41c02"),
  cactus: u("1531668897726-0338038642f2"),
  accessories: u("1601985705806-5b9a71f6004f"),
};

/** Species reference photos (shown with "reference photo — not the plant for sale"). */
export const SPECIES_PHOTOS: Record<string, string> = {
  "Monstera deliciosa": u("1671391510017-3e39a3c51229"),
  "Philodendron erubescens": u("1633789242210-902ff168f81f"),
  "Dracaena trifasciata": u("1599009944997-3544a939813c"),
  "Zamioculcas zamiifolia": u("1501004318641-b39e6451bec6"),
  "Plumeria rubra": u("1586964272329-606304ad0436"),
  "Citrus aurantiifolia": u("1604950208582-4eefee699393"),
  "Bougainvillea glabra": u("1637924925587-2551d0661c52"),
};
