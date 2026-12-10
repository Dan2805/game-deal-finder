const featuredGames = document.getElementById("featured-games");

async function loadFeaturedGames() {
    try {
        const response = await fetch("/api/games");

        if (!response.ok) {
            throw new Error("Unable to load featured games");
        }

        const games = await response.json();
        const featured = games.slice(0, 6);
        featuredGames.innerHTML = "";

        featured.forEach(game => {
            const item = document.createElement("div");
            item.className = "swiper-slide";

            item.innerHTML = `
            <img src = "${game.thumb}" alt = "${game.title}">
            <h3>${game.title}</h3>
            <p>Price: $${game.salePrice}</p>
            <p>Savings: ${Number(game.savings).toFixed(2)}%</p>`;

            featuredGames.appendChild(item);
        });

        new Swiper(".swiper", {
            slidesPerView : 1,
            spaceBetween : 20,
            pagination : {
                el : ".swiper-pagination",
                clickable : true
            },

            breakpoints : {
                768 : {slidesPerView : 3}
            }
        });

        new Chart(document.getElementById("priceChart"), {
            type : "bar",
            data : {labels : featured.map(game => game.title),
                datasets : [
                    {
                        label : "Regular Price",
                        data : featured.map(game => Number(game.normalPrice))
                    },

                    { label : "Sale Price",
                        data : featured.map(game => Number(game.salePrice))
                    }
                ]
            },

            options : {
                responsive : true,
                scales : {
                    y : {
                        beginAtZero : true,
                        title : {
                            display : true,
                            text : "Price ($)"
                        }
                    }
                }
            }
        });

    } catch (error) {
        featuredGames.textContent = error.message;
    }
}

loadFeaturedGames();