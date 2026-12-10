module.exports = async(req, res) => {
    try {
        const search = req.query.search || "";

        const url = new URL("https://www.cheapshark.com/api/1.0/deals");

        url.searchParams.set("pageSize", "10");
        url.searchParams.set("sortBy", "DealRating");
        url.searchParams.set("onSale", "1");

        if (search) {
            url.searchParams.set("title", search);
        }

        const response = await fetch(url, {
            headers : {
                "User-Agent" : "GameDealFinder/1.0"
            }
        });

        if (!response.ok) {
            return res.status(response.status).json({
                error : "CheapShark API request failed"
            });
        }

        const games = await response.json();
        return res.status(200).json(games);
    } catch (error) {
        return res.status(500).json({
            error : "Unable to retrieve game deals"
        });
    }
};