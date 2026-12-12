# AI Usage

## Tools and purpose

I used Google Antigravity and ChatGPT to assist with planning, generating and modifying application code, setting up libraries, implementing features, resolving errors, preparing tests and documentation. AI assistance contributed to the application structure, authentication, navigation, recipe browsing, favourites, infinite scroll and dark mode.

## Improvement to AI-generated output

During testing, I noticed that the recipe counter was only visible at the top of the Home screen. When users scrolled down to load more recipes, they could no longer see how many recipes had loaded.

I requested a change to display the loaded recipe count and a progress bar at the bottom of the list as well. ChatGPT assisted with the implementation. I applied the change and tested it on my phone. The screenshots show the initial 10 of 50 recipes and the completed 50 of 50 recipes with the progress bar.

This improvement makes the infinite scroll feature easier for users to understand.

## Verification and responsibility

I ran the TypeScript, Jest and ESLint checks and tested the application using Expo Go. All eight unit tests passed. I am responsible for understanding the submitted code and explaining the technical decisions and implementation during the demonstration.
