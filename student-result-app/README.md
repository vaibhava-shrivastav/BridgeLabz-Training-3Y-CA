# Student Result App

A beginner-friendly React app for adding, viewing, editing, and deleting student results using `useState`, Fetch, and JSON Server.

## Run locally

Use Node.js 16 or newer.

1. Install dependencies:

   ```sh
   npm install
   ```

2. In one terminal, start the JSON Server API:

   ```sh
   npm run server
   ```

   The API is available at `http://localhost:3001/students`.

3. In another terminal, start the React app:

   ```sh
   npm start
   ```

The app does not fetch student data automatically. Select **Load students** to read the server records. After adding, editing, or deleting a record, select **Load students** again to refresh the list.
