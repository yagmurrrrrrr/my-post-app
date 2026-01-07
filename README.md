# React Post Dashboard

This is a web programming assignment that demonstrates a modern React application structure using functional components and hooks.

## 🚀 Features
- **Fetch API:** Retrieves real-time data from JSONPlaceholder.
- **State Management:** Uses `useReducer` to handle loading, data, and error states.
- **Filtering:** Real-time search functionality to filter posts by title.
- **Modular Design:** Clear separation of concerns between API, components, and logic.

## 📁 Project Structure
The project is organized into folders to ensure maintainability:
- `src/api/`: Contains `postsApi.js` for data fetching logic.
- `src/reducer/`: Contains `postsReducer.js` to manage the application's complex state.
- `src/components/`:
  - `FilterForm.jsx`: A controlled component for the search input.
  - `PostList.jsx`: Responsible for rendering the list of post cards.
- `App.jsx`: The main entry point that connects the state with the UI.

## 🛠️ Challenges & Solutions
- **State Synchronization:** Managing the loading and error states together was solved by using a robust `reducer` pattern.
- **Filtering Logic:** To keep the performance high, I implemented filtering as a "derived state" during the render phase instead of creating an extra state variable.

## 🏃 How to Run
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install