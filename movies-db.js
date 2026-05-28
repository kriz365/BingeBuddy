// Embedded Movie Database - Works completely offline
// Uses TMDb public image CDN for posters (no API key required)

export const moviesDB = {
    happy: [
        {
            id: 1,
            title: "The Grand Budapest Hotel",
            overview: "A writer encounters the owner of an aging high-class hotel, who tells him of his early years serving as a lobby boy in the hotel's glorious years.",
            release_date: "2014-03-07",
            vote_average: 8.1,
            genres: ["Comedy", "Drama"],
            poster_path: "/eWivRgPN3PRiAGfce2tSRaQoQgl.jpg",
            runtime: 99,
            director: "Wes Anderson",
            cast: ["Ralph Fiennes", "F. Murray Abraham", "Mathieu Amalric"]
        },
        {
            id: 2,
            title: "Paddington 2",
            overview: "Paddington, now happily settled with the Brown family and a popular member of the local community, picks up a series of odd jobs to buy the perfect present for his Aunt Lucy's 100th birthday.",
            release_date: "2017-11-09",
            vote_average: 8.2,
            genres: ["Family", "Comedy", "Adventure"],
            poster_path: "/v9nkEAdh2O2TiaXJ0wE47E6eJ7K.jpg",
            runtime: 104,
            director: "Paul King",
            cast: ["Ben Whishaw", "Hugh Grant", "Sally Hawkins"]
        },
        {
            id: 3,
            title: "Spider-Man: Into the Spider-Verse",
            overview: "Teen Miles Morales becomes the Spider-Man of his universe, and must join with five spider-powered individuals from other dimensions to stop a threat for all realities.",
            release_date: "2018-12-06",
            vote_average: 8.4,
            genres: ["Action", "Adventure", "Animation"],
            poster_path: "/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg",
            runtime: 117,
            director: "Bob Persichetti, Peter Ramsey, Rodney Rothman",
            cast: ["Shameik Moore", "Jake Johnson", "Hailee Steinfeld"]
        }
    ],
    sad: [
        {
            id: 4,
            title: "The Green Mile",
            overview: "A supernatural tale set on death row in a Southern prison, where gentle giant John Coffey possesses the mysterious power to heal people's ailments.",
            release_date: "1999-12-10",
            vote_average: 8.5,
            genres: ["Fantasy", "Drama", "Crime"],
            poster_path: "/8VG8fDNiy50H4FedGwdSVUPoaJe.jpg",
            runtime: 189,
            director: "Frank Darabont",
            cast: ["Tom Hanks", "Michael Clarke Duncan", "David Morse"]
        },
        {
            id: 5,
            title: "Schindler's List",
            overview: "The true story of how businessman Oskar Schindler saved over a thousand Jewish lives from the Nazis while they worked as slaves in his factory during World War II.",
            release_date: "1993-11-30",
            vote_average: 8.6,
            genres: ["Drama", "History", "War"],
            poster_path: "/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg",
            runtime: 195,
            director: "Steven Spielberg",
            cast: ["Liam Neeson", "Ben Kingsley", "Ralph Fiennes"]
        }
    ],
    excited: [
        {
            id: 6,
            title: "Mad Max: Fury Road",
            overview: "An apocalyptic story set in the furthest reaches of our planet, in a stark desert landscape where humanity is broken, and most everyone is crazed fighting for the necessities of life.",
            release_date: "2015-05-13",
            vote_average: 7.6,
            genres: ["Action", "Adventure", "Sci-Fi"],
            poster_path: "/hA2ple9q4cbBUGfVKpvu3pjoESN.jpg",
            runtime: 121,
            director: "George Miller",
            cast: ["Tom Hardy", "Charlize Theron", "Nicholas Hoult"]
        },
        {
            id: 7,
            title: "Avengers: Infinity War",
            overview: "As the Avengers and their allies have continued to protect the world from threats too large for any one hero to handle, a new danger has emerged from the cosmic shadows: Thanos.",
            release_date: "2018-04-25",
            vote_average: 8.3,
            genres: ["Adventure", "Action", "Sci-Fi"],
            poster_path: "/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
            runtime: 149,
            director: "Anthony Russo, Joe Russo",
            cast: ["Robert Downey Jr.", "Chris Hemsworth", "Mark Ruffalo"]
        }
    ],
    relaxed: [
        {
            id: 8,
            title: "Spirited Away",
            overview: "A young girl, Chihiro, becomes trapped in a strange new world of spirits. When her parents undergo a mysterious transformation, she must call upon the courage she never knew she had to free her family.",
            release_date: "2001-07-20",
            vote_average: 8.5,
            genres: ["Animation", "Family", "Fantasy"],
            poster_path: "/39wmItIWsg5sZMyRUHLkBg8lS30.jpg",
            runtime: 125,
            director: "Hayao Miyazaki",
            cast: ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki"]
        },
        {
            id: 9,
            title: "My Neighbor Totoro",
            overview: "Two sisters move to the country with their father in order to be closer to their hospitalized mother, and discover the surrounding trees are inhabited by Totoros, magical spirits of the forest.",
            release_date: "1988-04-16",
            vote_average: 8.1,
            genres: ["Fantasy", "Animation", "Family"],
            poster_path: "/rtGDOeG9LzoerkC2fb5N5KGlMvP.jpg",
            runtime: 86,
            director: "Hayao Miyazaki",
            cast: ["Noriko Hidaka", "Chika Sakamoto", "Shigesato Itoi"]
        }
    ],
    mysterious: [
        {
            id: 10,
            title: "Inception",
            overview: "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: \"inception\".",
            release_date: "2010-07-15",
            vote_average: 8.4,
            genres: ["Action", "Sci-Fi", "Adventure"],
            poster_path: "/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
            runtime: 148,
            director: "Christopher Nolan",
            cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"]
        },
        {
            id: 11,
            title: "Prisoners",
            overview: "When Keller Dover's daughter and her friend go missing, he takes matters into his own hands as the police pursue multiple leads and the pressure mounts.",
            release_date: "2013-09-18",
            vote_average: 8.1,
            genres: ["Drama", "Thriller", "Crime"],
            poster_path: "/jsZkVqHaq5hsAA0P9D0cQG4BvjN.jpg",
            runtime: 153,
            director: "Denis Villeneuve",
            cast: ["Hugh Jackman", "Jake Gyllenhaal", "Viola Davis"]
        }
    ],
    romantic: [
        {
            id: 12,
            title: "La La Land",
            overview: "Mia, an aspiring actress, serves lattes to movie stars in between auditions and Sebastian, a jazz musician, scrapes by playing cocktail party gigs in dingy bars, but as success mounts they are faced with decisions that begin to fray the fragile fabric of their love affair.",
            release_date: "2016-11-29",
            vote_average: 7.9,
            genres: ["Comedy", "Drama", "Romance"],
            poster_path: "/uDO8zWDhfWwoFdKS4fblXZTEyd.jpg",
            runtime: 128,
            director: "Damien Chazelle",
            cast: ["Ryan Gosling", "Emma Stone", "John Legend"]
        },
        {
            id: 13,
            title: "Pride & Prejudice",
            overview: "A story of love and life among the landed gentry during the Georgian era. Mr. Bennet is a gentleman living in Hertfordshire with his overbearing wife and five daughters, but if he dies their house will be inherited by a distant cousin whom they have never met.",
            release_date: "2005-09-16",
            vote_average: 8.1,
            genres: ["Drama", "Romance"],
            poster_path: "/sGjti4lzO0NNEya3PzQxZ0W7hE2.jpg",
            runtime: 127,
            director: "Joe Wright",
            cast: ["Keira Knightley", "Matthew Macfadyen", "Brenda Blethyn"]
        }
    ]
};

// Map original genres to our new structure for simpler demo
export const genreDB = {
    action: [...moviesDB.excited, ...moviesDB.mysterious].slice(0, 3),
    comedy: [...moviesDB.happy, moviesDB.romantic[0]],
    drama: [...moviesDB.sad, ...moviesDB.mysterious],
    horror: [moviesDB.mysterious[1]], // Just using existing data
    romance: moviesDB.romantic,
    "sci-fi": [moviesDB.excited[0], moviesDB.mysterious[0]],
    thriller: moviesDB.mysterious,
    animation: [moviesDB.happy[2], ...moviesDB.relaxed]
};
