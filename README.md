React CRM Dashboard
This is a dashboard I built using React. The main goal was to let users from different companies log in to the same app, while keeping their data completely separate.

1. How I organized the code
I tried to keep the folder structure clean so it’s easy to navigate:

src/components: All the reusable parts like buttons, tables, and the layout.

src/pages: The actual screens you see (Dashboard, Login, etc).

src/context: This is where I manage the "global" stuff—like who is logged in and the app's data.

src/App.jsx: Handles the routing (moving between pages).

2. Handling Multiple Users (The Logic)
The biggest challenge was making sure "Company A" never sees "Company B's" data.

Instead of building a complex backend for this assignment, I handled it with simple logic:

Login: When a user logs in, the app remembers their tenantId (basically their company ID).

Filtering: Before showing any lists (like Leads or Logs), the app runs a quick filter. It compares the data's ID with the user's ID. If they don't match, the data is hidden.

3. Making it Fast
To make sure the app feels snappy, I added a few improvements:

Lazy Loading: I set it up so the app doesn't try to load every single page at once. It only loads the code for the page you are currently looking at. This makes the initial load much faster.

Context API: I used React Context to handle state. This helps avoid passing data down through too many layers of components manually.

4. How to Run It
If you want to test it out on your machine:

Install the packages:

Bash
npm install
Run the local server:

Bash
npm run dev
Build for production:

Bash
npm run build
