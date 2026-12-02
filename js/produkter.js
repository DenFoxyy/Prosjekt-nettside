const produkter = [
    {
        name: "Horizon Zero Dawn Complete Edition",
        poster: "https://i.ebayimg.com/images/g/KWYAAOSwUFRdYa0k/s-l1200.jpg",
        url: "https://www.playstation.com/en-us/games/horizon-zero-dawn/",
        rating: 4, // Metacritic PC: 87
        year: 2020,
        genre: "Action RPG"
    },
    {
        name: "Days Gone",
        poster: "https://m.media-amazon.com/images/M/MV5BMmIwNjMzOTItNzg1Ni00M2Y4LThlYWQtMGFjOGNhNWY5M2EwXkEyXkFqcGc@._V1_.jpg",
        url: "https://www.playstation.com/en-us/games/days-gone/",
        rating: 3, // Metacritic PC: 69
        year: 2021,
        genre: "Action Adventure"
    },
    {
        name: "God of War",
        poster: "https://m.media-amazon.com/images/M/MV5BNjJiNTFhY2QtNzZkYi00MDNiLWEzNGEtNWE1NzBkOWIxNmY5XkEyXkFqcGc@._V1_.jpg",
        url: "https://www.playstation.com/en-us/games/god-of-war/",
        rating: 5, // Metacritic PC: 94
        year: 2022,
        genre: "Action Adventure"
    },
    {
        name: "Marvel's Spider-Man Remastered",
        poster: "https://m.media-amazon.com/images/M/MV5BMmRiOTExM2EtMDgwZi00OGY0LWIxNDgtNTZiY2RjNDc5NGU2XkEyXkFqcGc@._V1_.jpg",
        url: "https://www.playstation.com/en-us/games/marvels-spider-man-remastered/",
        rating: 4, // Metacritic PC: 87
        year: 2022,
        genre: "Action Adventure"
    },
    {
        name: "Marvel's Spider-Man: Miles Morales",
        poster: "https://image.api.playstation.com/vulcan/ap/rnd/202008/1020/PRfYtTZQsuj3ALrBXGL8MjAH.jpg",
        url: "https://www.playstation.com/en-us/games/marvels-spider-man-miles-morales/",
        rating: 4, // Metacritic PC: 85
        year: 2022,
        genre: "Action Adventure"
    },
    {
        name: "Sackboy: A Big Adventure",
        poster: "https://m.media-amazon.com/images/I/61CoBgnr7AL._AC_UF1000,1000_QL80_.jpg",
        url: "https://www.playstation.com/en-us/games/sackboy-a-big-adventure/",
        rating: 4, // Metacritic PC: 83
        year: 2022,
        genre: "Platformer"
    },
    {
        name: "Uncharted: Legacy of Thieves Collection",
        poster: "https://m.media-amazon.com/images/M/MV5BYTViYzU2MDUtZTIxZC00ZTc3LWE4ZTMtNjczYzRhMDNkM2I1XkEyXkFqcGc@._V1_.jpg",
        url: "https://www.playstation.com/en-us/games/uncharted-legacy-of-thieves-collection/",
        rating: 4, // Metacritic PC: 89
        year: 2022,
        genre: "Action Adventure"
    },
    {
        name: "Returnal",
        poster: "https://m.media-amazon.com/images/M/MV5BMDQxYjQ1YWEtZjJlZS00MTUwLTllZTItMmNjM2I2N2E1YTM2XkEyXkFqcGc@._V1_.jpg",
        url: "https://www.playstation.com/en-us/games/returnal/",
        rating: 4, // Metacritic PC: 88
        year: 2023,
        genre: "Roguelike"
    },
    {
        name: "The Last of Us Part I",
        poster: "https://m.media-amazon.com/images/M/MV5BOTdkZTNmNDEtNmFiNy00MjhmLTkzNTQtMWY3MTA1MjYwZDZlXkEyXkFqcGc@._V1_.jpg",
        url: "https://www.playstation.com/en-us/games/the-last-of-us-part-i/",
        rating: 4, // Metacritic PC: 86
        year: 2023,
        genre: "Action Adventure"
    },
    {
        name: "Ratchet & Clank: Rift Apart",
        poster: "https://m.media-amazon.com/images/M/MV5BZTcyMWRjYTYtOTZkZi00YzJlLThmYmMtZGNmZGEzYTNkYzgxXkEyXkFqcGc@._V1_.jpg",
        url: "https://www.playstation.com/en-us/games/ratchet-and-clank-rift-apart/",
        rating: 4, // Metacritic PC: 89
        year: 2023,
        genre: "Platformer"
    },
    {
        name: "Helldivers 2",
        poster: "https://m.media-amazon.com/images/M/MV5BN2IyY2VjMDctNGMzYS00ZWEwLTkyNTgtNTdkNDQ3MzA0MDhmXkEyXkFqcGc@._V1_.jpg",
        url: "https://www.playstation.com/en-us/games/helldivers-2/",
        rating: 4, // Metacritic PC: 82
        year: 2024,
        genre: "Shooter"
    },
    {
        name: "Horizon Forbidden West Complete Edition",
        poster: "https://m.media-amazon.com/images/M/MV5BMjU5YzU1OTItMDM5YS00ZmFlLTgxZGQtODYzMDliMTQyZDdkXkEyXkFqcGc@._V1_.jpg",
        url: "https://www.playstation.com/en-us/games/horizon-forbidden-west/",
        rating: 4, // Metacritic PC: 84
        year: 2024,
        genre: "Action RPG"
    },
    {
        name: "Ghost of Tsushima Director's Cut",
        poster: "https://m.media-amazon.com/images/M/MV5BMzVhMGQyM2ItNTVkNi00NDZiLWFiMDMtMTQwOGE3NzQxZmM2XkEyXkFqcGc@._V1_.jpg",
        url: "https://www.playstation.com/en-us/games/ghost-of-tsushima/",
        rating: 4, // Metacritic PC: 83
        year: 2024,
        genre: "Action Adventure"
    },
    {
        name: "Until Dawn",
        poster: "https://m.media-amazon.com/images/M/MV5BNWY1MTI2YjMtMGFhZS00MzQ2LTllMDgtMjEyNDRkODI1MTkyXkEyXkFqcGc@._V1_.jpg",
        url: "https://www.playstation.com/en-us/games/until-dawn/",
        rating: 3, // Metacritic PC: 72
        year: 2024,
        genre: "Horror"
    },
    {
        name: "God of War Ragnarök",
        poster: "https://m.media-amazon.com/images/M/MV5BMTQ5YTA1ZmUtYzVlNC00YjI2LWJhYjgtNWE4MjY2OWEzMGQwXkEyXkFqcGc@._V1_.jpg",
        url: "https://www.playstation.com/en-us/games/god-of-war-ragnarok/",
        rating: 5, // Metacritic PC: 90
        year: 2024,
        genre: "Action Adventure"
    },
    {
        name: "Horizon Zero Dawn Remastered",
        poster: "https://m.media-amazon.com/images/M/MV5BNjcyNDVkMWEtNzM0NC00ZGQyLTgwN2YtMDFlZjdjOGM2OTdmXkEyXkFqcGc@._V1_.jpg",
        url: "https://www.playstation.com/en-us/games/horizon-zero-dawn/",
        rating: 4, // Metacritic PC: 85
        year: 2024,
        genre: "Action RPG"
    },
    {
        name: "LEGO Horizon Adventures",
        poster: "https://m.media-amazon.com/images/M/MV5BNGNmNjNlN2UtN2I2Ny00MmQ4LWE2OGEtMWIxMGM5MzQxOWJjXkEyXkFqcGc@._V1_.jpg",
        url: "https://www.playstation.com/en-us/games/lego-horizon-adventures/",
        rating: 3, // Metacritic PC: 64-70
        year: 2024,
        genre: "Platformer"
    },
    {
        name: "Marvel's Spider-Man 2",
        poster: "https://m.media-amazon.com/images/M/MV5BZmUwYTNjZTAtOTYxYS00NmM3LTkwODEtNWM2NDNlOGZlYzMyXkEyXkFqcGc@._V1_.jpg",
        url: "https://www.playstation.com/en-us/games/marvels-spider-man-2/",
        rating: 5, // Metacritic PC: 90
        year: 2025,
        genre: "Action Adventure"
    },
    {
        name: "Stellar Blade",
        poster: "https://m.media-amazon.com/images/M/MV5BZDI4ZjU5NzUtMmVkYy00MGI0LTk3MzktNjU1YTAyZDA5NDU1XkEyXkFqcGc@._V1_.jpg",
        url: "https://www.playstation.com/en-us/games/stellar-blade/",
        rating: 4, // Metacritic PC: 74
        year: 2025,
        genre: "Action RPG"
    },
    {
        name: "The Last of Us Part II Remastered",
        poster: "https://m.media-amazon.com/images/M/MV5BM2I2NmZmMzgtMjJkYi00YmY1LWJhMWUtMWEyYzFlZGUwM2I3XkEyXkFqcGc@._V1_.jpg",
        url: "https://www.playstation.com/en-us/games/the-last-of-us-part-ii-remastered/",
        rating: 5, // Metacritic PC: 90
        year: 2025,
        genre: "Action Adventure"
    },
    {
        name: "Lost Soul Aside",
        poster: "https://m.media-amazon.com/images/M/MV5BZTgyMjljYjEtNjc0OC00MGM3LTlmMjQtYTYzMWIzNjAzNjgyXkEyXkFqcGc@._V1_.jpg",
        url: "https://www.playstation.com/en-us/games/lost-soul-aside/",
        rating: 3, // Metacritic PC: 62
        year: 2025,
        genre: "Action RPG"
    },
    {
        name: "Death Stranding 2: On The Beach - Digital Deluxe Edition",
        poster: "https://m.media-amazon.com/images/M/MV5BYmVkNDM3MzUtN2YyYS00MDg0LWIxN2EtMjQ2ZGQ1ZDhlZWY4XkEyXkFqcGc@._V1_.jpg",
        url: "https://www.playstation.com/en-us/games/death-stranding-2-on-the-beach/",
        rating: 4, // Metacritic PS5: 89
        year: 2025,
        genre: "Action Adventure"
    },
];
