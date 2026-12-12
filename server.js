import express from "express";

const app = express();
app.set("view engine", "ejs");

app.use((req, res, next) => {
    console.log(`[GAME BACKLOG TRACKER] ${req.method} ${req.path}`);
    next();
});

app.use(express.urlencoded({ extended: false }));

// Allows Express to serve files from the public folder
app.use(express.static("public"));

const PORT = process.env.PORT || 3000;

const games = [
    {
        id: 1,
        title: "Batman: Arkham Knight",
        genre: "Action",
        platform: "PC",
        status: "Completed"
    },
    {
        id: 2,
        title: "Marvel's Spider-Man 2",
        genre: "Action Adventure",
        platform: "PC",
        status: "Completed"
    },
    {
        id: 3,
        title: "LEGO Star Wars: The Skywalker Saga",
        genre: "Adventure",
        platform: "PC",
        status: "Completed"
    },
    {
        id: 4,
        title: "Portal 2",
        genre: "Puzzle",
        platform: "PC",
        status: "Playing"
    },
    {
        id: 5,
        title: "Hollow Knight",
        genre: "Metroidvania",
        platform: "PC",
        status: "Not Started"
    }
];

// Logs when someone views the game collection
function gamePageTracker(req, res, next) {
    console.log(
        `[GAME BACKLOG] ${req.method} ${req.path} | ${games.length} games in the collection`
    );
    next();
}

// Home page
app.get("/", (req, res) => {
    res.render("home", {
        pageTitle: "Game Backlog Tracker"
    });
});

// About page
app.get("/about", (req, res) => {
    res.render("about", {
        pageTitle: "About the Game Backlog Tracker",
        description: "The Game Backlog Tracker is designed to help keep my video game collection organized."
    });
});

// Games page
app.get("/games", gamePageTracker, (req, res) => {
    res.render("games", {
        pageTitle: "My Game Backlog",
        games: games
    });
});

// Wishlist page
app.get("/wishlist", (req, res) => {
    res.render("wishlist", {
        pageTitle: "Wishlist - Game Backlog Tracker"
    });
});

// Recommend page
app.get("/recommend", (req, res) => {
    res.render("recommend", {
        pageTitle: "Recommend a Game - Game Backlog Tracker"
    });
});

app.post("/recommend", (req, res) => {
    const { gameTitle, genre, reason } = req.body;

    if (
        typeof gameTitle !== "string" ||
        typeof genre !== "string" ||
        typeof reason !== "string" ||
        !gameTitle.trim() ||
        !genre.trim() ||
        !reason.trim()
    ) {
        return res.status(400).send(
            "Please fill out all required fields."
        );
    }

    res.render("recommendation-received", {
        pageTitle: "Recommendation Received",
        gameTitle: gameTitle.trim(),
        genre: genre.trim(),
        reason: reason.trim()
    });
});

app.get("/api/games", (req, res) => {
    res.json(games);
});

app.use((req, res) => {
    res.status(404).render("404", {
        pageTitle: "Page Not Found"
    });
});

app.use((err, req, res, next) => {
    console.error("[Application Error]", err);

    if (res.headersSent) {
        return next(err);
    }

    res.status(500).render("500", {
        pageTitle: "Something Went Wrong"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(
        `The Game Backlog Tracker is running on http://localhost:${PORT}`
    );
});
