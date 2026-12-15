Game Deal Finder - Developer Manual

1. Project Overview:
Game Deal Finder is a web application that allows users to search for PC game
deals, compare prices, and maintain a shopping cart.

The application uses the CheapShark API to retrieve game deals and Supabase to 
store shopping cart information.

2. The Technologies I Used
- HTML: Webpage structure
- CSS: Webpage styling
- JavaScript: Frontend functionality and handling API requests
- Node.js: Handling the backend runtime
- Vercel: Serverless backend functions and deployment
- Supabase: Database storage to use to create the necessary tables
- Swiper.js: The game slider used in this website
- Chart.js: The game price comparison chart

3. Project Structure
- index.html: Main entry for the deployed website
- final_project_index.html: Home page
- final_project_about.html: About page
- final_project_games.html: Game search and shopping cart
- final_project_help.html: Help page
- final_project.css: Website styling
- final_project_main.js: Home page functionality
- final_project_games.js: Game search and shopping cart functionality
- api/games.js: Retrieves game deals from CheapShark
- api/cart.js: Handles shopping cart database operations
- docs/Developer_Manual.md: Developer documentation
- package.json: Project dependencies and configuration
- package-lock.json: Records installed dependency versions
- gitignore: Prevents the sensitive files to be uploaded
- READ.md: The documentation about this project

4. Installation and Setup
- Install Node.js
- Open the project folder in Visual Studio Code (VS Code)
- Open the terminal in the project folder
- Install the project dependencies with: npm install
- Create a .env.local file in the project root with the SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY
- Replace the placeholder values with the Supabase credentials.

5. Running the Application
- Start the local development server: npx vercel dev and then opened with the 
http://localhost:3000/final_project_index.html, and the server needs to be running
so the application can be used.

6. Backend API Endpoints
CheapShark Game Deals:
- GET /api/games: Retrieves the available game deals.
- GET /api/games?search=GAME_NAME - Searching for a specific game

SupaBase Shopping Cart:
- GET /api/cart - Retrieves saved cart items
- POST /api/cart - Adds a game to the shopping cart
- DELETE /api/cart?id=ID - Removes a game using its database ID

7. Database
The application uses a Supabase table named cart_items.

The table holds the following columns:
id - The unique cart identifier
game_id - The CheapShark game identifier
title - The name of the game
sale_price - The current sale price
store_id - The store identifier
savings - The discount percentage
created_at - Date and time the item was added

8. External Libraries
- Swiper.js: Used for the featured game slider
- Chart.js: Used to display game price comparisons
Both of these libraries are loaded through CDN links in the HTML files.

9. Security
Environment variables are stored in .env.local and excluded from GitHub using
.gitignore. The SupaBase service role key must be PRIVATE and not included in
frontend JavaScript or any shared files.
