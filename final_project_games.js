const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const gameResults = document.getElementById("game-results");
const cartResults = document.getElementById("cart-results");
const emptyCartMessage = document.getElementById("empty-cart-message");

searchForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const search = searchInput.value.trim();

    if (!search) return;

    gameResults.textContent = "Loading games...";

    try {
        const response = await fetch(
            `/api/games?search=${encodeURIComponent(search)}`
        );

        if (!response.ok) {
            throw new Error("Unable to retrieve games");
        }

        const games = await response.json();

        gameResults.innerHTML = "";

        if (games.length === 0) {
            gameResults.textContent = "No games found.";
            return;
        }

        games.forEach(game => {
            const item = document.createElement("div");

            item.innerHTML = `
            <h3>${game.title}</h3>
            <p>Price: $${game.salePrice}</p>
            <p>Savings: ${Number(game.savings).toFixed(2)}%</p>
            <p>Store ID: ${game.storeID}</p>
            <button>Add to Cart</button>`;

            item.querySelector("button").addEventListener("click", () => {
                addToCart(game);
            });

            gameResults.appendChild(item);
        });
    } catch (error) {
        gameResults.textContent = error.message;
    }
});

async function addToCart(game) {
    const response = await fetch("/api/cart", {
        method : "POST",
        headers : {
            "Content-Type" : "application/json"
        },
        body : JSON.stringify({ game })
    });

    if (response.ok) {
        loadCart();
    } else {
        alert("Unable to add game to cart.");
    }
}

async function loadCart() {
    const response = await fetch("/api/cart");

    if (!response.ok) return;

    const games = await response.json();
    emptyCartMessage.style.display = games.length === 0 ? "block" : "none";

    cartResults.innerHTML = "<h2>Shopping Cart</h2>";

    games.forEach(game => {
        const item = document.createElement("div");

        item.innerHTML = `<p>${game.title} - $${game.sale_price}</p>
        <button>Remove</button>`;

        item.querySelector("button").addEventListener("click", async() => {
            await fetch(`/api/cart?id=${game.id}`, {
                method : "DELETE"
            });

            loadCart();
        });
        cartResults.appendChild(item);
    });
}

loadCart();