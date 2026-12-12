# Rasa — Recipe Discovery

A React Native food and recipe discovery app for IN3210 Mobile Applications Development, Assignment 2. The application uses the Food & Recipes domain and the Infinite Scroll twist (index 224225X).

## Features

- DummyJSON login, simulated registration, validation and secure session storage.
- Typed React Navigation auth stack, bottom tabs and recipe-details stack.
- Real recipe browsing with images, metadata, loading, retry and empty states.
- Independent recipe-details requests using a recipe ID.
- Saved recipes synchronized across screens and stored locally per account.
- Server-side infinite scroll, pull-to-refresh, retry and duplicate prevention.
- Optional persistent dark theme (Profile > Appearance).

## Run locally

Install Node.js, npm, Git and an Expo Go version compatible with the Expo SDK in `package.json`. Clone the repository and run:

```bash
npm ci
npx expo start
```

On Windows PowerShell, use `npm.cmd ci` and `npx.cmd expo start` if PowerShell blocks the `.ps1` shims. Scan the QR code using Expo Go. Keep the laptop and phone on a network where they can reach one another, or use `npx expo start --tunnel` if needed.

### Demo login

- Username: `emilys`
- Password: `emilyspass`

These are public DummyJSON demo credentials, not a personal account. Registration is simulated by `POST /users/add`; the API does not retain the new user, so log in with an existing demo account.

## Architecture

```text
App.tsx                     Redux, theme and navigation providers
src/
  components/               Shared buttons, inputs, cards and feedback
  features/
    auth/                   API, auth state, validation and auth/profile screens
    recipes/                Typed models, recipe API, pagination, cards and screens
    favourites/             Reducer, storage thunks, hook and favourites screen
  navigation/               Auth flow, typed stacks and bottom tabs
  services/                 Shared API, error handling and secure token storage
  store/                    Central Redux store and typed hooks
  theme/                    Palette, typography, spacing, theme provider
__tests__/                  Unit tests
```

### State and data flow

RTK Query injects authentication and recipe endpoints into a shared API service. Home calls an infinite query; Details calls a separate by-ID query. Redux Toolkit slices manage authentication and per-user favourites. SecureStore holds access/refresh tokens; AsyncStorage holds non-sensitive favourite recipes and the display preference. Favourites hydrate before the toggle becomes available. Writes are serialized to prevent a stale save from overriding a newer one.

### Infinite scroll implementation

`src/features/recipes/recipesApi.ts` defines the infinite query with a starting offset of zero and a page size of ten. `pagination.ts` derives the next offset from the returned count and total, and merges pages by unique recipe ID. `HomeScreen.tsx` uses `FlatList.onEndReached` to trigger the next page, with a request lock and fetching flags. A failed next-page request has a retry control. Pull-to-refresh uses `refetchCachedPages: false` to discard later cached pages and reload page one. At the end of the result set, there are no more requests.

## Key decisions

**Student review:** The explanations below are draft technical notes. Rewrite them in your own words after reviewing the code and remove this instruction before submission.

1. **Recipe API:** DummyJSON Recipes was chosen instead of TheMealDB because `limit` and `skip` provide server-side pagination. This allows the app to demonstrate actual incremental requests rather than downloading the whole dataset and hiding items.
2. **RTK Query:** It keeps fetch logic, cached pages, loading and error states in one layer. This reduces the amount of asynchronous code that would otherwise be duplicated in screens.
3. **Feature-based folders:** Authentication, recipes and favourites have separate responsibilities. Shared components and theme tokens keep screens consistent and avoid repetition.
4. **Storage:** Authentication tokens require SecureStore. Favourites and the theme preference are not secrets and use AsyncStorage. A user-specific storage key prevents one demo account's favourites from appearing in another account's collection.
5. **Pagination:** The next offset uses the actual number returned by the server and stops at the total. A Map keyed by ID removes duplicates; the request lock prevents overlapping loads.

## Verification commands

```bash
npm run typecheck
npm test
npm run lint
npx expo-doctor
npx expo install --check
npx expo export --platform android
```

The tests cover login input validation, page offsets, duplicate prevention, hydration guards, favourite toggling and account separation. Run the commands on the development machine; don't claim they pass until verified.

## Screenshots

Capture the following screens from your actual running app and place the images in `docs/screenshots/` using the filenames below. Remove this instruction once the files exist.

| Login | Home | Details |
| --- | --- | --- |
| ![Login](docs/screenshots/login.png) | ![Home](docs/screenshots/home.png) | ![Details](docs/screenshots/details.png) |

| Favourites | Infinite scroll | Dark mode (bonus) |
| --- | --- | --- |
| ![Favourites](docs/screenshots/favourites.png) | ![Infinite scroll](docs/screenshots/infinite-scroll.png) | ![Dark mode](docs/screenshots/dark-mode.png) |

## Known limitations

DummyJSON registration is simulated. Recipe details and authenticated session restoration require network access. The favourites list stores recipe snapshots locally, not on a remote server. The application depends on the external API's availability and demo dataset.

## References

- [DummyJSON authentication](https://dummyjson.com/docs/auth)
- [DummyJSON recipes](https://dummyjson.com/docs/recipes)
- [Redux Toolkit infinite queries](https://redux.js.org/toolkit/rtk-query/usage/infinite-queries)
- [Expo SecureStore](https://docs.expo.dev/versions/latest/sdk/securestore/)
- [Expo unit testing](https://docs.expo.dev/develop/unit-testing/)
