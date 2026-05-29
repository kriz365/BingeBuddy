// Embedded Movie Database
const moviesDB = {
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

const genreDB = {
    action: [...moviesDB.excited, ...moviesDB.mysterious].slice(0, 3),
    comedy: [...moviesDB.happy, moviesDB.romantic[0]],
    drama: [...moviesDB.sad, ...moviesDB.mysterious],
    horror: [moviesDB.mysterious[1]],
    romance: moviesDB.romantic,
    "sci-fi": [moviesDB.excited[0], moviesDB.mysterious[0]],
    thriller: moviesDB.mysterious,
    animation: [moviesDB.happy[2], ...moviesDB.relaxed]
};

// DOM Elements
const searchBtn = document.getElementById('searchBtn');
const newSearchBtn = document.getElementById('newSearchBtn');
const loadingSection = document.getElementById('loadingSection');
const resultsSection = document.getElementById('resultsSection');
const moviesGrid = document.getElementById('moviesGrid');
const movieModal = document.getElementById('movieModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.getElementById('closeModal');
const searchSection = document.querySelector('.search-section');

let currentSelection = {
    mood: null,
    genre: null
};

const DEFAULT_MOOD_BACKGROUND = 'linear-gradient(160deg, #0a0a0a, #111111, #080808)';
const DEFAULT_ACCENT_COLOR = '#ff0000';

const MOOD_THEMES = {
    thriller: {
        pattern: /thriller|horror/,
        background: 'linear-gradient(160deg, #0d0000, #1a0000, #0a0000)',
        accent: '#ff2a2a'
    },
    scifi: {
        pattern: /sci-fi|science fiction|action/,
        background: 'linear-gradient(160deg, #00040d, #000d1a, #000508)',
        accent: '#00aaff'
    },
    romance: {
        pattern: /romance|drama/,
        background: 'linear-gradient(160deg, #0d0008, #1a0015, #080010)',
        accent: '#ff69b4'
    },
    comedy: {
        pattern: /comedy/,
        background: 'linear-gradient(160deg, #0d0a00, #1a1400, #080700)',
        accent: '#ffd700'
    },
    fantasy: {
        pattern: /fantasy|animation/,
        background: 'linear-gradient(160deg, #05000d, #0a0019, #00080d)',
        accent: '#a855f7'
    },
    default: {
        pattern: null,
        background: DEFAULT_MOOD_BACKGROUND,
        accent: DEFAULT_ACCENT_COLOR
    }
};

const THEME_CATEGORY_ORDER = ['thriller', 'scifi', 'romance', 'comedy', 'fantasy'];

// Initialize
function init() {
    ensureHeroStyles();
    document.body.style.transition = 'background 1.2s ease';
    resetMoodBoardTheme();
    setupEventListeners();
    createFallingElements();
    searchBtn.disabled = true;
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%) translateY(20px);
        background: linear-gradient(135deg, var(--cinema-red), #8a1529);
        color: white;
        padding: 12px 30px;
        border-radius: 30px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.5);
        z-index: 9999;
        font-family: 'Playfair Display', serif;
        font-weight: 600;
        opacity: 0;
        transition: all 0.3s ease;
        border: 1px solid rgba(255,255,255,0.2);
    `;
    toast.innerText = message;
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(0)';
        toast.style.opacity = '1';
    }, 10);
    
    // Remove
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(20px)';
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function createFallingElements() {
    const container = document.getElementById('falling-elements');
    const icons = ['fa-ticket-alt', 'fa-glasses', 'fa-star', 'fa-film', 'fa-video'];
    const numElements = 25; // Number of falling items

    for (let i = 0; i < numElements; i++) {
        const el = document.createElement('i');
        const icon = icons[Math.floor(Math.random() * icons.length)];
        el.className = `fas ${icon} falling-element`;
        
        // Randomize properties for organic look
        const left = Math.random() * 100; // 0 to 100vw
        const size = Math.random() * 2 + 1; // 1rem to 3rem
        const duration = Math.random() * 15 + 10; // 10s to 25s falling time
        const delay = Math.random() * -20; // Negative delay to pre-populate screen
        
        el.style.left = `${left}vw`;
        el.style.fontSize = `${size}rem`;
        el.style.animationDuration = `${duration}s`;
        el.style.animationDelay = `${delay}s`;
        
        container.appendChild(el);
    }
}

function setupEventListeners() {
    // Mood buttons
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.mood-btn, .genre-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentSelection.mood = btn.dataset.mood;
            currentSelection.genre = null;
            searchBtn.disabled = false;
        });
    });

    // Genre buttons
    document.querySelectorAll('.genre-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.mood-btn, .genre-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentSelection.genre = btn.dataset.genre;
            currentSelection.mood = null;
            searchBtn.disabled = false;
        });
    });

    searchBtn.addEventListener('click', handleSearch);
    newSearchBtn.addEventListener('click', resetToSearch);

    closeModal.addEventListener('click', () => {
        movieModal.classList.remove('show');
        setTimeout(() => movieModal.style.display = 'none', 300);
    });

    window.addEventListener('click', (e) => {
        if (e.target === movieModal) {
            movieModal.classList.remove('show');
            setTimeout(() => movieModal.style.display = 'none', 300);
        }
    });
}



function mapAiResultsToMovies(aiResults) {
    return aiResults.map((item, idx) => ({
        id: idx + 1000,
        title: item.title || 'Unknown Title',
        overview: item.reason || 'AI recommended pick.',
        release_date: `${item.year || '2024'}-01-01`,
        vote_average: 0,
        genres: [item.genre || 'Movie'],
        runtime: 0,
        director: item.director || 'See details',
        cast: Array.isArray(item.cast) ? item.cast : ['See details'],
        trivia: item.trivia || '',
        vibeScore: Math.min(99, Math.max(70, Number(item.vibeScore) || 82)),
        whyThisForYou: item.whyThisForYou || item.reason || 'A strong match for your vibe.'
    }));
}

function getOfflineMovies() {
    if (currentSelection.mood && moviesDB[currentSelection.mood]) {
        return moviesDB[currentSelection.mood].slice(0, 5);
    }
    if (currentSelection.genre && genreDB[currentSelection.genre]) {
        return genreDB[currentSelection.genre].slice(0, 5);
    }
    return [];
}

function mapOfflineMoviesToCards(offlineMovies, vibeInput) {
    return offlineMovies.map((movie, idx) => ({
        id: movie.id || idx + 1,
        title: movie.title || 'Unknown Title',
        overview: movie.overview || 'A curated pick from our embedded cinema library.',
        release_date: movie.release_date || '2024-01-01',
        vote_average: movie.vote_average ?? 0,
        genres: Array.isArray(movie.genres) ? movie.genres : ['Movie'],
        runtime: movie.runtime || 0,
        director: movie.director || 'See details',
        cast: Array.isArray(movie.cast) ? movie.cast : ['See details'],
        trivia: movie.trivia || '',
        vibeScore: 80,
        whyThisForYou: `${movie.overview || 'This film fits your selection.'} It aligns with your ${vibeInput} vibe from our offline collection.`
    }));
}

function finishSearchDisplay(movies, startTime) {
    applyMoodBoardTheme(movies);

    const minLoadTime = 2500;
    const elapsed = Date.now() - startTime;
    const remainingTime = Math.max(0, minLoadTime - elapsed);

    setTimeout(() => {
        displayMovies(movies);
        document.querySelector('.curtain-left').style.transform = 'translateX(-90%)';
        document.querySelector('.curtain-right').style.transform = 'translateX(90%)';
        loadingSection.style.display = 'none';
        resultsSection.style.display = 'block';
        setTimeout(() => {
            resultsSection.style.opacity = '1';
            resultsSection.style.transform = 'translateY(0)';
        }, 50);
    }, remainingTime);
}

async function handleSearch() {
    if (!currentSelection.mood && !currentSelection.genre) return;

    const vibeInput = currentSelection.mood
        ? `mood: ${currentSelection.mood}`
        : `genre: ${currentSelection.genre}`;

    resetMoodBoardTheme();

    searchSection.style.display = 'none';
    loadingSection.style.display = 'flex';
    document.querySelector('.curtain-left').style.transform = 'translateX(0)';
    document.querySelector('.curtain-right').style.transform = 'translateX(0)';

    const startTime = Date.now();

    try {
        if (typeof getAIRecommendations !== 'function') {
            throw new Error('ai.js did not load. Refresh the page.');
        }
        const aiResults = await getAIRecommendations(vibeInput);
        const movies = mapAiResultsToMovies(aiResults);
        finishSearchDisplay(movies, startTime);
    } catch (err) {
        console.error('AI recommendation error:', err);
        const offlineMovies = getOfflineMovies();
        const isFileProtocol = window.location.protocol === 'file:';

        if (offlineMovies.length > 0) {
            const hint = isFileProtocol
                ? ' Run: npm run dev — then open http://localhost:3000'
                : '';
            showToast(`AI unavailable — offline picks.${hint} (${err.message})`);
            const movies = mapOfflineMoviesToCards(offlineMovies, vibeInput);
            finishSearchDisplay(movies, startTime);
        } else {
            showToast(`AI Error: ${err.message}`);
            loadingSection.style.display = 'none';
            searchSection.style.display = 'block';
            document.querySelector('.curtain-left').style.transform = 'translateX(-90%)';
            document.querySelector('.curtain-right').style.transform = 'translateX(90%)';
        }
    }
}

function escapeHtml(text) {
    return String(text ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getMovieYear(movie) {
    if (!movie?.release_date) return '';
    return String(movie.release_date).split('-')[0] || '';
}

function getGenreGradient(genreInput) {
    const genre = String(genreInput || '').toLowerCase();
    if (/thriller|horror/.test(genre)) {
        return 'linear-gradient(135deg, #0a0a0a, #1a0000, #2d0000)';
    }
    if (/romance|drama/.test(genre)) {
        return 'linear-gradient(135deg, #1a0010, #2d0028, #0d0020)';
    }
    if (/sci-fi|science fiction|action/.test(genre)) {
        return 'linear-gradient(135deg, #000d1a, #001a2d, #00101a)';
    }
    if (/comedy/.test(genre)) {
        return 'linear-gradient(135deg, #1a1500, #2d2200, #1a0d00)';
    }
    if (/animation|fantasy/.test(genre)) {
        return 'linear-gradient(135deg, #0d001a, #1a0033, #0d1a00)';
    }
    return 'linear-gradient(135deg, #0a0a0a, #1a1a1a, #0d0d0d)';
}

function resolveMovieGradient(movie) {
    const genres = Array.isArray(movie?.genres) ? movie.genres : [];
    return getGenreGradient(genres.join(' '));
}

function getThemeCategory(genreInput) {
    const genre = String(genreInput || '').toLowerCase();
    for (const key of THEME_CATEGORY_ORDER) {
        if (MOOD_THEMES[key].pattern.test(genre)) {
            return key;
        }
    }
    return 'default';
}

function detectDominantGenre(movies) {
    const scores = { thriller: 0, scifi: 0, romance: 0, comedy: 0, fantasy: 0 };
    (movies || []).forEach((movie) => {
        const genres = Array.isArray(movie?.genres) ? movie.genres : [];
        const category = getThemeCategory(genres.join(' '));
        if (category !== 'default') {
            scores[category] += 1;
        }
    });
    let dominant = 'default';
    let maxScore = 0;
    for (const key of THEME_CATEGORY_ORDER) {
        if (scores[key] > maxScore) {
            maxScore = scores[key];
            dominant = key;
        }
    }
    return dominant;
}

function applyMoodBoardTheme(movies) {
    const category = detectDominantGenre(movies);
    const theme = MOOD_THEMES[category] || MOOD_THEMES.default;
    document.body.style.background = theme.background;
    document.documentElement.style.setProperty('--accent-color', theme.accent);
}

function resetMoodBoardTheme() {
    document.body.style.background = DEFAULT_MOOD_BACKGROUND;
    document.documentElement.style.setProperty('--accent-color', DEFAULT_ACCENT_COLOR);
}

function getVibeScoreColor(score) {
    return score >= 85 ? '#21d07a' : '#d2d531';
}

function buildVibeScoreBadge(score) {
    const clamped = Math.min(99, Math.max(70, Number(score) || 70));
    const color = getVibeScoreColor(clamped);
    const degrees = clamped * 3.6;
    const meterStyle = `background: conic-gradient(${color} 0deg ${degrees}deg, rgba(255,255,255,0.12) ${degrees}deg 360deg);`;
    return `
        <div class="vibe-score-badge">
            <div class="vibe-score-meter" style="${meterStyle}">
                <span class="vibe-score-value">${clamped}</span>
            </div>
            <span class="vibe-score-label">Vibe Match</span>
        </div>
    `;
}

function ensureHeroStyles() {
    if (document.getElementById('movie-hero-styles')) return;
    const style = document.createElement('style');
    style.id = 'movie-hero-styles';
    style.textContent = `
        .movie-poster.movie-hero {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
        }
        .movie-hero::before,
        .movie-hero::after {
            content: '';
            position: absolute;
            inset: 0;
            pointer-events: none;
        }
        .movie-hero::before {
            z-index: 1;
            opacity: 0.14;
            mix-blend-mode: overlay;
            background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E");
            background-size: 180px 180px;
        }
        .movie-hero::after {
            z-index: 2;
            background: radial-gradient(ellipse at center, transparent 35%, rgba(0, 0, 0, 0.75) 100%);
        }
        .movie-hero-content {
            position: relative;
            z-index: 3;
            text-align: center;
            padding: 24px 16px;
            width: 100%;
        }
        .movie-hero-title {
            margin: 0;
            font-family: 'Playfair Display', serif;
            font-size: clamp(1.25rem, 4vw, 1.75rem);
            font-weight: 700;
            line-height: 1.2;
            color: #fff;
            text-shadow: 0 2px 12px rgba(0, 0, 0, 0.6);
        }
        .movie-hero-year {
            display: block;
            margin-top: 8px;
            font-family: 'Playfair Display', serif;
            font-size: 0.85rem;
            color: rgba(255, 255, 255, 0.55);
            letter-spacing: 0.05em;
        }
        .movie-card:hover .movie-hero {
            filter: brightness(1.06);
        }
        .modal-hero {
            width: 250px;
            min-height: 375px;
            flex-shrink: 0;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.8);
        }
        .modal-hero .movie-hero-title {
            font-size: 1.5rem;
        }
    `;
    document.head.appendChild(style);
}

function buildMovieHeroHtml(movie, variant = 'card') {
    const title = escapeHtml(movie.title || 'Unknown Title');
    const year = escapeHtml(getMovieYear(movie));
    const gradient = resolveMovieGradient(movie);
    const heroClass = variant === 'modal' ? 'movie-poster movie-hero modal-hero' : 'movie-poster movie-hero';
    return `
        <div class="${heroClass}" style="background: ${gradient};">
            <div class="movie-hero-content">
                <h3 class="movie-hero-title">${title}</h3>
                ${year ? `<span class="movie-hero-year">${year}</span>` : ''}
            </div>
        </div>
    `;
}

function displayMovies(movies) {
    moviesGrid.innerHTML = '';
    
    if(!movies || movies.length === 0) {
        moviesGrid.innerHTML += '<p style="color:white; grid-column: 1/-1; text-align:center;">No movies found for this selection.</p>';
        return;
    }

    movies.forEach((movie, index) => {
        const card = document.createElement('div');
        card.className = 'movie-card flip-card';
        card.style.animationDelay = `${index * 0.1}s`;

        const title = escapeHtml(movie.title || 'Unknown Title');
        const year = escapeHtml(getMovieYear(movie));
        const whyText = escapeHtml(movie.whyThisForYou || '');
        
        card.innerHTML = `
            <div class="flip-card-inner">
                <div class="flip-card-front">
                    ${buildVibeScoreBadge(movie.vibeScore)}
                    ${buildMovieHeroHtml(movie, 'card')}
                    <div class="movie-info">
                        <h3 class="movie-title">${title}</h3>
                        <div class="movie-meta">
                            <span class="movie-year">${year}</span>
                        </div>
                        <div class="movie-genres">
                            ${movie.genres.map(g => `<span class="genre-tag">${escapeHtml(g)}</span>`).join('')}
                        </div>
                        ${movie.trivia ? `<p class="movie-trivia">${escapeHtml(movie.trivia)}</p>` : ''}
                    </div>
                </div>
                <div class="flip-card-back">
                    <p class="flip-label">Why this for you</p>
                    <p class="why-this-text">${whyText}</p>
                    <div class="flip-footer">
                        <p class="flip-footer-title">${title}</p>
                        <p class="flip-footer-year">${year}</p>
                    </div>
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
        moviesGrid.appendChild(card);
    });
}

function showMovieDetails(movie) {
    modalBody.innerHTML = `
        <div class="modal-movie-header">
            ${buildMovieHeroHtml(movie, 'modal')}
            <div class="modal-movie-details">
                <h2>${movie.title}</h2>
                <div class="modal-movie-meta">
                    <div class="modal-rating"><i class="fas fa-star"></i> ${movie.vote_average.toFixed(1)}</div>
                    <span class="modal-year">${movie.release_date.split('-')[0]}</span>
                    <span class="modal-runtime">${movie.runtime} min</span>
                </div>
                <div class="modal-genres">
                    ${movie.genres.map(g => `<span class="modal-genre-tag">${g}</span>`).join('')}
                </div>
            </div>
        </div>
        
        <div class="modal-overview">${movie.overview}</div>
        <div class="modal-fun-facts">
            <h3><i class="fas fa-video"></i> Production Details</h3>
            <div class="fun-fact">Directed by ${movie.director}</div>
            <div class="fun-fact">Starring ${movie.cast.join(', ')}</div>
            <div class="fun-fact">Released on ${new Date(movie.release_date).toLocaleDateString()}</div>
        </div>
        ${movie.trivia ? `
        <div class="modal-trivia">
            <p>${movie.trivia}</p>
        </div>` : ''}
    `;
    
    movieModal.style.display = 'block';
    // Small delay to allow display block to apply before adding class for opacity transition
    setTimeout(() => {
        movieModal.classList.add('show');
    }, 10);
}

function resetToSearch() {
    document.querySelectorAll('.mood-btn, .genre-btn').forEach(b => b.classList.remove('active'));
    currentSelection = { mood: null, genre: null };
    searchBtn.disabled = true;
    resetMoodBoardTheme();
    
    resultsSection.style.opacity = '0';
    resultsSection.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        resultsSection.style.display = 'none';
        searchSection.style.display = 'block';
        // Reset curtains just in case
        document.querySelector('.curtain-left').style.transform = 'translateX(-90%)';
        document.querySelector('.curtain-right').style.transform = 'translateX(90%)';
    }, 300);
}
