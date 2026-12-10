require("dotenv").config({ path : ".env.local" });
const { createClient } = require("@supabase/supabase-js");

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
);

module.exports = async (req, res) => {
    try {
        if (req.method == "GET") {
            const { data, error } = await supabase
            .from("cart_items")
            .select("*")
            .order("created_at", { ascending: false});

            if (error) throw error;

            return res.status(200).json(data);
        }

        if (req.method === "POST") {
            const game = req.body.game;

            if (!game || !game.title) {
                return res.status(400).json({
                    error: "Game information is required"
                });
            }

            const { data, error } = await supabase
            .from("cart_items")
            .insert({
                game_id: game.gameID || null,
                title: game.title,
                sale_price: Number(game.salePrice),
                store_id: game.storeID || null,
                savings: Number(game.savings || 0)
            })
            .select()
            .single();

            if (error) throw error;

            return res.status(201).json(data);
        }

        if (req.method === "DELETE") {
            const id = req.query.id;

            if (!id) {
                return res.status(400).json({
                    error: "Cart Item ID is required"
                });
            }

            const { data, error } = await supabase
            .from("cart_items")
            .delete()
            .eq("id", id)
            .select()
            .maybeSingle();

            if (error) throw error;

            if (!data) {
                return res.status(404).json({
                    error: "Cart item not found"
                });
            }

            return res.status(200).json(data);
        }

        return res.status(405).json({
            error: "Method not allowed"
        });
    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
};