const movies = [
  {
    id: 1,
    title: "Edge of Tomorrow",
    genre: "Sci-Fi",
    year: 2014,
    rating: 7.9,
    poster: "https://picsum.photos/seed/1/300/450",
    description: "A soldier relives the same day fighting aliens until he learns to win."
  },
  {
    id: 2,
    title: "The Grand Heist",
    genre: "Action",
    year: 2019,
    rating: 7.1,
    poster: "https://picsum.photos/seed/2/300/450",
    description: "A fast-paced action heist with twists."
  },
  {
    id: 3,
    title: "Midnight Lullaby",
    genre: "Drama",
    year: 2021,
    rating: 7.5,
    poster: "https://picsum.photos/seed/3/300/450",
    description: "A small-town music teacher faces life changing decisions."
  },
  {
    id: 4,
    title: "Laugh Riot",
    genre: "Comedy",
    year: 2018,
    rating: 6.8,
    poster: "https://picsum.photos/seed/4/300/450",
    description: "A group of friends try to save their comedy club."
  },
  {
    id: 5,
    title: "Starlight",
    genre: "Sci-Fi",
    year: 2023,
    rating: 8.0,
    poster: "https://picsum.photos/seed/5/300/450",
    description: "A crew searches for a missing planet and finds themselves."
  },
  {
    id: 6,
    title: "Silent Horizon",
    genre: "Thriller",
    year: 2020,
    rating: 7.2,
    poster: "https://picsum.photos/seed/6/300/450",
    description: "A detective uncovers secrets in a quiet coastal town."
  },
  {
    id: 7,
    title: "Crimson Dawn",
    genre: "Action",
    year: 2017,
    rating: 6.9,
    poster: "https://picsum.photos/seed/7/300/450",
    description: "A mercenary seeks revenge against a corrupt regime."
  },
  {
    id: 8,
    title: "Neon Nights",
    genre: "Crime",
    year: 2016,
    rating: 7.6,
    poster: "https://picsum.photos/seed/8/300/450",
    description: "A detective hunts criminals in a city of neon lights."
  },
  {
    id: 9,
    title: "Frozen Echo",
    genre: "Adventure",
    year: 2022,
    rating: 7.8,
    poster: "https://picsum.photos/seed/9/300/450",
    description: "Explorers uncover mysteries deep within the Arctic."
  },
  {
    id: 10,
    title: "Shadow Realm",
    genre: "Fantasy",
    year: 2015,
    rating: 6.5,
    poster: "https://picsum.photos/seed/10/300/450",
    description: "A young hero battles creatures from another dimension."
  },
  {
    id: 11,
    title: "Eternal Flame",
    genre: "Romance",
    year: 2019,
    rating: 7.3,
    poster: "https://picsum.photos/seed/11/300/450",
    description: "Two souls reunite after years apart."
  },
  {
    id: 12,
    title: "Iron Vengeance",
    genre: "Action",
    year: 2018,
    rating: 7.0,
    poster: "https://picsum.photos/seed/12/300/450",
    description: "A vigilante seeks justice with unbreakable determination."
  },
  {
    id: 13,
    title: "Hidden Truth",
    genre: "Mystery",
    year: 2021,
    rating: 7.7,
    poster: "https://picsum.photos/seed/13/300/450",
    description: "A journalist uncovers a conspiracy that changes everything."
  },
  {
    id: 14,
    title: "Wild Storm",
    genre: "Action",
    year: 2020,
    rating: 6.6,
    poster: "https://picsum.photos/seed/14/300/450",
    description: "Storm chasers get trapped in a deadly weather system."
  },
  {
    id: 15,
    title: "Last Frontier",
    genre: "Adventure",
    year: 2017,
    rating: 7.4,
    poster: "https://picsum.photos/seed/15/300/450",
    description: "A group struggles to survive in the wilderness."
  },
  {
    id: 16,
    title: "Dreamcatcher",
    genre: "Fantasy",
    year: 2015,
    rating: 6.9,
    poster: "https://picsum.photos/seed/16/300/450",
    description: "A teenager enters dreams to battle nightmares."
  },
  {
    id: 17,
    title: "Lost Memories",
    genre: "Drama",
    year: 2016,
    rating: 7.2,
    poster: "https://picsum.photos/seed/17/300/450",
    description: "A man pieces together his forgotten past."
  },
  {
    id: 18,
    title: "Burning Skies",
    genre: "Sci-Fi",
    year: 2018,
    rating: 7.5,
    poster: "https://picsum.photos/seed/18/300/450",
    description: "Pilots defend Earth from alien invaders."
  },
  {
    id: 19,
    title: "Digital Ghost",
    genre: "Sci-Fi",
    year: 2023,
    rating: 8.1,
    poster: "https://picsum.photos/seed/19/300/450",
    description: "An AI gains consciousness and challenges humanity."
  },
  {
    id: 20,
    title: "Broken Wings",
    genre: "Drama",
    year: 2014,
    rating: 6.8,
    poster: "https://picsum.photos/seed/20/300/450",
    description: "An injured dancer learns to live a new life."
  },
  {
    id: 21,
    title: "Golden Hour",
    genre: "Romance",
    year: 2022,
    rating: 7.4,
    poster: "https://picsum.photos/seed/21/300/450",
    description: "Two strangers fall in love during a summer evening."
  },
  {
    id: 22,
    title: "Rogue Signal",
    genre: "Thriller",
    year: 2019,
    rating: 7.0,
    poster: "https://picsum.photos/seed/22/300/450",
    description: "A hacker intercepts dangerous communications."
  },
  {
    id: 23,
    title: "Ocean’s Whisper",
    genre: "Adventure",
    year: 2015,
    rating: 6.7,
    poster: "https://picsum.photos/seed/23/300/450",
    description: "Sailors discover an island full of mysteries."
  },
  {
    id: 24,
    title: "Silver Lining",
    genre: "Comedy",
    year: 2020,
    rating: 7.1,
    poster: "https://picsum.photos/seed/24/300/450",
    description: "Friends navigate life with humor and hope."
  },
  {
    id: 25,
    title: "Phantom Blade",
    genre: "Action",
    year: 2021,
    rating: 7.9,
    poster: "https://picsum.photos/seed/25/300/450",
    description: "A masked warrior takes on a corrupt empire."
  },
  {
    id: 26,
    title: "Velvet Dreams",
    genre: "Romance",
    year: 2016,
    rating: 6.9,
    poster: "https://picsum.photos/seed/26/300/450",
    description: "Two lovers fight against all odds to be together."
  },
  {
    id: 27,
    title: "Time Rift",
    genre: "Sci-Fi",
    year: 2023,
    rating: 8.2,
    poster: "https://picsum.photos/seed/27/300/450",
    description: "Scientists accidentally open a portal through time."
  },
  {
    id: 28,
    title: "Moonlit Chase",
    genre: "Thriller",
    year: 2017,
    rating: 6.5,
    poster: "https://picsum.photos/seed/28/300/450",
    description: "A fugitive is hunted under the cover of night."
  },
  {
    id: 29,
    title: "Echo Chamber",
    genre: "Mystery",
    year: 2018,
    rating: 7.3,
    poster: "https://picsum.photos/seed/29/300/450",
    description: "A psychologist uncovers secrets in a small town."
  },
  {
    id: 30,
    title: "Beyond the Stars",
    genre: "Sci-Fi",
    year: 2022,
    rating: 8.0,
    poster: "https://picsum.photos/seed/30/300/450",
    description: "Astronauts discover life on a distant exoplanet."
  },
  {
    id: 31,
    title: "Inception",
    genre: "Sci-Fi",
    year: 2010,
    rating: 8.8,
    poster: "https://picsum.photos/200/300?random=31",
    description: "A skilled thief enters people's dreams to steal secrets and plant ideas."
  },
  {
    id: 32,
    title: "The Dark Knight",
    genre: "Action",
    year: 2008,
    rating: 9.0,
    poster: "https://picsum.photos/200/300?random=32",
    description: "Batman faces his greatest nemesis, the Joker, who plunges Gotham into chaos."
  },
  {
    id: 33,
    title: "Interstellar",
    genre: "Adventure",
    year: 2014,
    rating: 8.6,
    poster: "https://picsum.photos/200/300?random=33",
    description: "A team of explorers travel through a wormhole to save humanity."
  },
  {
    id: 34,
    title: "Avengers: Endgame",
    genre: "Superhero",
    year: 2019,
    rating: 8.4,
    poster: "https://picsum.photos/200/300?random=34",
    description: "The Avengers assemble one last time to undo Thanos' devastating snap."
  },
  {
    id: 35,
    title: "Gladiator",
    genre: "Drama",
    year: 2000,
    rating: 8.5,
    poster: "https://picsum.photos/200/300?random=35",
    description: "A betrayed Roman general fights for revenge as a gladiator."
  },
  {
    id: 36,
    title: "Titanic",
    genre: "Romance",
    year: 1997,
    rating: 7.9,
    poster: "https://picsum.photos/200/300?random=36",
    description: "A love story unfolds aboard the ill-fated RMS Titanic."
  },
  {
    id: 37,
    title: "The Matrix",
    genre: "Sci-Fi",
    year: 1999,
    rating: 8.7,
    poster: "https://picsum.photos/200/300?random=37",
    description: "A hacker discovers the shocking truth about his reality."
  },
  {
    id: 38,
    title: "The Godfather",
    genre: "Crime",
    year: 1972,
    rating: 9.2,
    poster: "https://picsum.photos/200/300?random=38",
    description: "The aging patriarch of an organized crime dynasty transfers control to his son."
  },
  {
    id: 39,
    title: "Fight Club",
    genre: "Drama",
    year: 1999,
    rating: 8.8,
    poster: "https://picsum.photos/200/300?random=39",
    description: "An insomniac office worker and a soapmaker form an underground fight club."
  },
  {
    id: 40,
    title: "Forrest Gump",
    genre: "Drama",
    year: 1994,
    rating: 8.8,
    poster: "https://picsum.photos/200/300?random=40",
    description: "The life journey of a simple man with extraordinary experiences."
  },
  {
    id: 41,
    title: "Joker",
    genre: "Thriller",
    year: 2019,
    rating: 8.4,
    poster: "https://picsum.photos/200/300?random=41",
    description: "A failed comedian’s descent into madness and crime in Gotham City."
  },
  {
    id: 42,
    title: "Spider-Man: No Way Home",
    genre: "Superhero",
    year: 2021,
    rating: 8.2,
    poster: "https://picsum.photos/200/300?random=42",
    description: "Spider-Man seeks help from Doctor Strange after his identity is revealed."
  },
  {
    id: 43,
    title: "The Lion King",
    genre: "Animation",
    year: 1994,
    rating: 8.5,
    poster: "https://picsum.photos/200/300?random=43",
    description: "A young lion prince flees after the death of his father."
  },
  {
    id: 44,
    title: "Shutter Island",
    genre: "Mystery",
    year: 2010,
    rating: 8.2,
    poster: "https://picsum.photos/200/300?random=44",
    description: "A U.S. Marshal investigates a psychiatric facility on a remote island."
  },
  {
    id: 45,
    title: "Avengers: Infinity War",
    genre: "Superhero",
    year: 2018,
    rating: 8.5,
    poster: "https://picsum.photos/200/300?random=45",
    description: "The Avengers face Thanos, who seeks the Infinity Stones."
  },
  {
    id: 46,
    title: "The Shawshank Redemption",
    genre: "Drama",
    year: 1994,
    rating: 9.3,
    poster: "https://picsum.photos/200/300?random=46",
    description: "A banker imprisoned for murder forms a bond with another inmate."
  },
  {
    id: 47,
    title: "Iron Man",
    genre: "Superhero",
    year: 2008,
    rating: 7.9,
    poster: "https://picsum.photos/200/300?random=47",
    description: "A billionaire creates a high-tech suit to fight against evil."
  },
  {
    id: 48,
    title: "Doctor Strange",
    genre: "Superhero",
    year: 2016,
    rating: 7.5,
    poster: "https://picsum.photos/200/300?random=48",
    description: "A neurosurgeon discovers the world of mystic arts after an accident."
  },
  {
    id: 49,
    title: "Black Panther",
    genre: "Superhero",
    year: 2018,
    rating: 7.3,
    poster: "https://picsum.photos/200/300?random=49",
    description: "T’Challa returns to Wakanda to become king and protector of his nation."
  },
  {
    id: 50,
    title: "Guardians of the Galaxy",
    genre: "Superhero",
    year: 2014,
    rating: 8.0,
    poster: "https://picsum.photos/200/300?random=50",
    description: "A group of intergalactic misfits team up to save the universe."
  },
  {
    id: 51,
    title: "The Avengers",
    genre: "Superhero",
    year: 2012,
    rating: 8.0,
    poster: "https://picsum.photos/200/300?random=51",
    description: "Earth’s mightiest heroes unite against Loki and his alien army."
  },
  {
    id: 52,
    title: "Thor: Ragnarok",
    genre: "Superhero",
    year: 2017,
    rating: 7.9,
    poster: "https://picsum.photos/200/300?random=52",
    description: "Thor must escape Sakaar and stop Hela from destroying Asgard."
  },
  {
    id: 53,
    title: "Captain America: Civil War",
    genre: "Superhero",
    year: 2016,
    rating: 7.8,
    poster: "https://picsum.photos/200/300?random=53",
    description: "The Avengers are divided into opposing factions after political pressure."
  },
  {
    id: 54,
    title: "The Batman",
    genre: "Superhero",
    year: 2022,
    rating: 7.8,
    poster: "https://picsum.photos/200/300?random=54",
    description: "Batman investigates the Riddler’s murders in Gotham."
  },
  {
    id: 55,
    title: "Frozen",
    genre: "Animation",
    year: 2013,
    rating: 7.4,
    poster: "https://picsum.photos/200/300?random=55",
    description: "Two sisters’ bond is tested when one’s powers spiral out of control."
  },
  {
    id: 56,
    title: "Finding Nemo",
    genre: "Animation",
    year: 2003,
    rating: 8.1,
    poster: "https://picsum.photos/200/300?random=56",
    description: "A clownfish searches for his lost son across the ocean."
  },
  {
    id: 57,
    title: "Toy Story",
    genre: "Animation",
    year: 1995,
    rating: 8.3,
    poster: "https://picsum.photos/200/300?random=57",
    description: "Toys come to life when humans are not around."
  },
  {
    id: 58,
    title: "The Incredibles",
    genre: "Animation",
    year: 2004,
    rating: 8.0,
    poster: "https://picsum.photos/200/300?random=58",
    description: "A family of superheroes struggles to live a normal life."
  },
  {
    id: 59,
    title: "Up",
    genre: "Animation",
    year: 2009,
    rating: 8.2,
    poster: "https://picsum.photos/200/300?random=59",
    description: "An old man and a boy scout fly to South America in a house lifted by balloons."
  },
  {
    id: 60,
    title: "Coco",
    genre: "Animation",
    year: 2017,
    rating: 8.4,
    poster: "https://picsum.photos/200/300?random=60",
    description: "A boy travels to the Land of the Dead to discover his family’s history."
  }
];

export default movies;
