// Actualités reprises du site d'origine (2 articles publiés)

export type NewsItem = {
  slug: string;
  title: string;
  date: string;
  month: string;
  thumbnail: string;
  image: string;
  description: string;
};

export const news: NewsItem[] = [
  {
    slug: "mon-chat-de-12-ans-maigrit",
    title: "Mon chat de 12 ans maigrit alors qu’il mange beaucoup, que dois-je faire ?",
    date: "14 décembre 2023",
    month: "décembre 2023",
    thumbnail: "/images/photos/crop600x600/mon-chat-12-ans-maigrit.jpg",
    image: "/images/photos/crop640x480/mon-chat-12-ans-maigrit.jpg",
    description:
      "Si votre chat a plus de 10 ans et qu’il présente ces symptômes, une prise de sang est nécessaire afin de détecter une éventuelle hyperthyroïdie. \nL’hyperthyroïdie qu’est-ce-que",
  },
  {
    slug: "bienvenue-sur-le-nouveau-site",
    title: "Bienvenue sur le nouveau site de Valentine Wyckmans, vétérinaire à Ixelles et Wolume-Saint-Lambert",
    date: "23 mai 2023",
    month: "mai 2023",
    thumbnail: "/images/photos/crop600x600/adobestock_164473416-.jpg",
    image: "/images/photos/crop640x480/adobestock_164473416-.jpg",
    description:
      "Retrouvez ici les prochaines actualités de votre vétérinaire près de Bruxelles ainsi que ses conseils pour animaux.",
  },
];
