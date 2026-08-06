// Get the form from the HTML page
const gameForm = document.getElementById("gameForm");

// Get all form inputs
const gameTitle = document.getElementById("gameTitle");
const genre = document.getElementById("genre");
const platform = document.getElementById("platform");
const releaseYear = document.getElementById("releaseYear");
const rating = document.getElementById("rating");
const developer = document.getElementById("developer");
const gameMode = document.getElementById("gameMode");
const imageUrl = document.getElementById("imageUrl");
const description = document.getElementById("description");
const successMessage = document.getElementById("successMessage");

// Display an error below an input
function showError(input, errorId, message) {
    const errorElement = document.getElementById(errorId);

    errorElement.textContent = message;
    input.classList.add("input-error");
}

// Remove an error from an input
function clearError(input, errorId) {
    const errorElement = document.getElementById(errorId);

    errorElement.textContent = "";
    input.classList.remove("input-error");
}

// Check whether a URL is valid
function isValidUrl(value) {
    try {
        new URL(value);
        return true;
    } catch (error) {
        return false;
    }
}

// Run when the form is submitted
gameForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let formIsValid = true;

    successMessage.textContent = "";

    const currentYear = new Date().getFullYear();

    // Validate game title
    if (gameTitle.value.trim() === "") {
        showError(
            gameTitle,
            "titleError",
            "Please enter the game title."
        );

        formIsValid = false;
    } else {
        clearError(gameTitle, "titleError");
    }

    // Validate genre
    if (genre.value === "") {
        showError(
            genre,
            "genreError",
            "Please select a genre."
        );

        formIsValid = false;
    } else {
        clearError(genre, "genreError");
    }

    // Validate platform
    if (platform.value === "") {
        showError(
            platform,
            "platformError",
            "Please select a platform."
        );

        formIsValid = false;
    } else {
        clearError(platform, "platformError");
    }

    // Validate release year
    if (releaseYear.value === "") {
        showError(
            releaseYear,
            "yearError",
            "Please enter the release year."
        );

        formIsValid = false;
    } else if (
        Number(releaseYear.value) < 1970 ||
        Number(releaseYear.value) > currentYear + 5
    ) {
        showError(
            releaseYear,
            "yearError",
            "Enter a realistic release year."
        );

        formIsValid = false;
    } else {
        clearError(releaseYear, "yearError");
    }

    // Validate rating
    if (rating.value === "") {
        showError(
            rating,
            "ratingError",
            "Please enter a rating."
        );

        formIsValid = false;
    } else if (
        Number(rating.value) < 1 ||
        Number(rating.value) > 10
    ) {
        showError(
            rating,
            "ratingError",
            "Rating must be between 1 and 10."
        );

        formIsValid = false;
    } else {
        clearError(rating, "ratingError");
    }

    // Validate developer
    if (developer.value.trim() === "") {
        showError(
            developer,
            "developerError",
            "Please enter the game developer."
        );

        formIsValid = false;
    } else {
        clearError(developer, "developerError");
    }

    // Validate game mode
    if (gameMode.value === "") {
        showError(
            gameMode,
            "modeError",
            "Please select a game mode."
        );

        formIsValid = false;
    } else {
        clearError(gameMode, "modeError");
    }

    // Validate image URL
    if (imageUrl.value.trim() === "") {
        showError(
            imageUrl,
            "imageError",
            "Please enter the cover image URL."
        );

        formIsValid = false;
    } else if (!isValidUrl(imageUrl.value.trim())) {
        showError(
            imageUrl,
            "imageError",
            "Please enter a valid URL."
        );

        formIsValid = false;
    } else {
        clearError(imageUrl, "imageError");
    }

    // Validate description
    if (description.value.trim().length < 10) {
        showError(
            description,
            "descriptionError",
            "Description must contain at least 10 characters."
        );

        formIsValid = false;
    } else {
        clearError(description, "descriptionError");
    }

    // Stop if the form contains errors
    if (!formIsValid) {
        return;
    }

    // Create a game object using the form values
    const newGame = {
        id: Date.now(),
        title: gameTitle.value.trim(),
        genre: genre.value,
        platform: platform.value,
        releaseYear: Number(releaseYear.value),
        rating: Number(rating.value),
        developer: developer.value.trim(),
        gameMode: gameMode.value,
        imageUrl: imageUrl.value.trim(),
        description: description.value.trim()
    };

    // Get previously saved games or start with an empty array
    const savedGames =
        JSON.parse(localStorage.getItem("gameHubGames")) || [];

    // Add the new game
    savedGames.push(newGame);

    // Save the updated games array
    localStorage.setItem(
        "gameHubGames",
        JSON.stringify(savedGames)
    );

    // Show a success message
    successMessage.textContent =
        `${newGame.title} was added successfully!`;

    // Clear the form
    gameForm.reset();
});