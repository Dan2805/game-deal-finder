Game Deal Finder - Developer Manual

1. Project Overview:
Game Deal Finder is a web application that allows users to search for PC game
deals, compare prices, and maintain a shopping cart.

The application uses the CheapShark API to retrieve game deals and Supabase to 
store shopping cart information.

Audience
This manual is intended for those who want to understand why the Game Deal Finder works the way it does.
This manual provides the technical information that is needed to understand the project structure, install dependencies

2. Installation And Setup 
1. Install Node.js
2. Clone the project repository from GitHub
3. Open the project folder in Visual Studio Code (VS Code)
4. Open the terminal in the project folder
5. Install the project dependencies with: npm install
6. Create a .env.local file in the project root with the SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY
7. Replace the placeholder values with the Supabase credentials.
8. In Supabase create a table named cart_items with the columns:
   - id
   - game_id
   - title
   - sale_price
   - store_id
   - savings
   - created_at

3. To Run The Application.
To run the application, run these steps:
1. Open the project folder in the terminal
2. Start the local development server: npx vercel dev
3. Open the application from the browser and localhost: http://localhost:3000/final_project_index.html

4. Testing
To run the tests, I used Insomnia and here is how:
1. GET /api/games: Confirmed that the games were retrieved
2. GET /api/games?search=Elden%20Ring: Testing to make sure game returns the matching results of the name
3. GET /api/cart: To confirm that the saved games were received.
4. POST /api/cart: To confirm that a game can be added to the shopping cart
5. DELETE /api/cart?id=ID: To confirm if the game can be removed from the shopping cart

5. The application use two backend API files: api/games.js and api/cart.js
CheapShark Game Deals
- GET /api/games: It retrieves the game's deal from the CheapShark API
- GET /api/games?search=GAME_NAME: Searches for game deals using the provided game name

Supabase Shopping Cart
- GET /api/cart: Retrieves saved shopping cart items from Supabase
- POST /api/cart: Adds a game to the shopping cart database
- DELETE /api/cart?id=ID: Removes a shopping cart item using the database ID

6. Known Bugs And Potential Bugs
As of now there are no known bugs as I made sure the API requests and the formatting is correct.
A potential bug that can occur is when the application may not work if the server is not running properly.

7. Future Roadmap
- Adding more digital stores from other APIs to give more variety
- Adding more filtering and sorting options
- Improving mobile user's experience with a better interface
