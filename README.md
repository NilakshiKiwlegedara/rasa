# Rasa — Recipe Discovery

Rasa is a mobile application for discovering recipes, viewing cooking instructions and saving favourite meals. It was developed for IN3210 Mobile Applications Development — Assignment 2.

- **Student index:** 224225X
- **Domain:** Food & Recipes
- **Twist:** Infinite Scroll
- **Bonus feature:** Persistent dark mode

## Features

- Login and simulated registration with input validation and secure session storage.
- Recipe browsing with images, ratings, cuisine, cooking time and difficulty.
- Recipe details with ingredients and cooking instructions.
- Persistent, account-specific favourites.
- Infinite scroll, pull-to-refresh, loading indicators and pagination progress.
- Loading, error, retry and empty states.
- Persistent dark mode and responsive layouts.

## Technologies

| Technology | Purpose |
| --- | --- |
| React Native, Expo and TypeScript | Mobile application development |
| React Navigation | Typed screen navigation |
| Redux Toolkit and RTK Query | State management, API requests and caching |
| DummyJSON | Authentication and recipe data |
| Expo SecureStore | Secure storage of authentication tokens |
| AsyncStorage | Favourites and theme preference |
| Feather icons | Consistent interface icons |
| Jest and ESLint | Testing and code quality |

## Getting started

Install Node.js, npm, Git and a compatible version of Expo Go. Clone the repository, open the project folder and run:

```bash
npm ci
npx expo start
```

On Windows PowerShell, use `npm.cmd ci` and `npx.cmd expo start` if required. Scan the QR code using Expo Go. Connect the phone and computer to the same network or use `npx expo start --tunnel` when necessary.

### Demo account

| Username | Password |
| --- | --- |
| `emilys` | `emilyspass` |

These are public DummyJSON test credentials. Registration is simulated using `/users/add`; newly registered accounts are not permanently saved by the API. Use an existing demo account to sign in.

## Project structure

```text
App.tsx             Application entry component and providers
src/
  components/       Reusable UI components
  features/
    auth/           Authentication and profile
    recipes/        Recipe API, models, screens and pagination
    favourites/     Favourites state, storage and screen
  navigation/       Typed navigation and auth flow
  services/         Shared API and secure storage
  store/            Redux store and typed hooks
  theme/            Theme tokens and appearance settings
__tests__/          Unit tests
docs/screenshots/   Application screenshots
```

## Architecture and state management

The application separates UI components, API requests, state management and local storage. React Navigation controls the authentication flow and bottom tabs. The recipe details screen receives an ID and fetches its own recipe data through RTK Query. Redux Toolkit manages authentication and favourites, while SecureStore and AsyncStorage persist the appropriate data between sessions.

## Infinite scroll

The Home screen initially requests ten recipes. `FlatList.onEndReached` triggers the next API request as the user approaches the end of the list. The API uses `limit` and `skip` for pagination. Recipes are combined by unique ID to prevent duplicates, and overlapping requests are guarded. Pull-to-refresh reloads the first page. The footer shows loading progress, retry feedback when needed, and a completion message when all available recipes are loaded.

## Key decisions

1. **DummyJSON Recipes:** I chose this API instead of TheMealDB because it supports `limit` and `skip`. This makes it suitable for loading recipes in small batches rather than retrieving the entire list at once.
2. **Redux Toolkit and RTK Query:** I used RTK Query to manage API requests, caching and loading states. Redux Toolkit also keeps shared state, such as favourites, consistent across screens.
3. **Feature-based structure:** I separated authentication, recipes and favourites to keep the code easier to maintain and understand. Shared components and theme tokens reduce repeated UI code.
4. **Local storage:** I used SecureStore for authentication tokens and AsyncStorage for favourites and dark mode. Favourites are separated by account to avoid mixing different users' saved recipes.

## Testing

```bash
npm run typecheck
npm test
npm run lint
```

| Check | Result |
| --- | --- |
| TypeScript | Passed |
| Jest | 8 tests passed |
| ESLint | No errors |
| Expo Doctor | 20/20 checks passed |
| Expo dependency check | Passed |
| Android bundle export | Successful |

The unit tests cover pagination, duplicate prevention, favourites state and login validation. The application was also tested on a physical phone using Expo Go.

## Screenshots

| Login | Registration | Home |
| --- | --- | --- |
| <img src="docs/screenshots/login.jpg" width="240" alt="Login screen"> | <img src="docs/screenshots/register.jpg" width="240" alt="Registration screen"> | <img src="docs/screenshots/home.jpg" width="240" alt="Recipe discovery home"> |

| Recipe details | Ingredients and instructions | Favourites |
| --- | --- | --- |
| <img src="docs/screenshots/details.jpg" width="240" alt="Recipe details"> | <img src="docs/screenshots/instructions.jpg" width="240" alt="Ingredients and cooking instructions"> | <img src="docs/screenshots/favourites.jpg" width="240" alt="Saved recipes"> |

| Infinite scroll: initial page | Infinite scroll: all pages loaded | Dark mode (bonus) |
| --- | --- | --- |
| <img src="docs/screenshots/home.jpg" width="240" alt="10 of 50 recipes loaded"> | <img src="docs/screenshots/infinite-scroll.jpg" width="240" alt="50 of 50 recipes loaded with full progress bar"> | <img src="docs/screenshots/dark-mode.jpg" width="240" alt="Dark theme recipe list"> |

The phone screenshots show the initial 10 recipes and the completed 50-recipe list after scrolling. The count depends on the API response.

## Notes

Recipe browsing and API-based authentication require an internet connection. Favourites and the theme preference are stored locally on the device. Registration follows the simulated behaviour of DummyJSON.

## References

- [DummyJSON API](https://dummyjson.com/docs)
- [React Navigation](https://reactnavigation.org/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Expo documentation](https://docs.expo.dev/)
