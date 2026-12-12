# AI usage disclosure

**Student review required:** This is a draft based on the actual development conversation and uploaded source. Confirm the account below, add any other AI tools used, explain your own changes and remove this instruction before submission.

## Tools used

- Google Antigravity: initial Expo project, dependency installation, authentication, navigation, theme structure and partial recipe implementation.
- ChatGPT: assignment planning, staged coding prompts, debugging advice, source review after the Antigravity quota stopped development, and implementation assistance for recipe details, persistent favourites, infinite scroll, dark mode, tests and draft documentation.

## Correction of AI output

The initial AI-generated login compiled but displayed an `Object is not a function` render error on the phone. After the issue was reported, Antigravity changed the input component from `React.forwardRef` to React 19's ref prop pattern and installed the missing `expo-font` peer dependency. The student restarted Expo with a cleared Metro cache and confirmed that the login screen appeared. The precise cause was not independently isolated; the changes and clean restart resolved the observed login-screen failure.

A second correction concerned API choice: the initial plan suggested TheMealDB, but the app was changed to DummyJSON Recipes because its `limit` and `skip` parameters directly support the required server-side pagination. The partial AI output used temporary local favourite IDs; the update replaced them with Redux state and per-account AsyncStorage persistence, with hydration guards.

## Responsibility and verification

I must understand the final source code, test it on my device, review the AI-generated changes and explain the navigation, state management, storage and pagination in my narrated demonstration. I will report actual local test results and not claim unperformed checks. Add a personal example of a correction you made or reviewed here before submitting.
