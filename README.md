# Recipes App

**Live demo:** https://recipes-app-demo.netlify.app

![Recipes App: three screens showing the recipe search page, the home page, and the saved recipes page](docs/ra-screen.webp)

A single-page application for exploring recipes, filtering them by category, and saving favourites locally.

## Features

- Search recipes by name
- Filter recipes by category
- Client-side pagination
- Add and remove favourites
- Ingredient list generation
- Responsive layout

## Tech Stack

- React
- TypeScript
- TanStack Router
- TanStack Query
- Tailwind CSS
- Vite

## Data Source

This project uses the free public API TheMealDB.

The free version of the API does not support authentication or write operations.  
For this reason, favourite recipes are stored in the browser’s local storage.

## Project Goal

This project was created to practice:

- Working with API data
- Client-side routing
- Managing asynchronous data
- Structuring a multi-page React application
