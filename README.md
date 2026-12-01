# Screen Time Web Beta

A responsive, static front-end beta for the Nintendo 3DS Screen Time project.

## What you can try

- Choose a daily screen-time limit from the dropdown. The dashboard updates against sample usage.
- Open the pairing dialog and select New Nintendo 3DS or New Nintendo 3DS XL.
- Toggle the gentle-reminder preview.
- Use the sidebar on desktop or the bottom navigation on mobile.

The interface includes keyboard focus states, larger tap targets, and reduced-motion support.

## Current limits

All activity is sample data. Pairing, live device sync, accounts, real notifications, and limit enforcement are not connected. The pairing number is not sent or saved.

## Run locally

Open `index.html` in a modern browser, or serve this folder with any local static web server. No build command or paid service is required.

## Deploy with GitHub Pages

Configure GitHub Pages to publish the repository root from the chosen branch. This static front end uses plain HTML, CSS, and JavaScript.

## Design notes

The visual direction is inspired by iOS 26's restrained use of translucent controls and navigation, readable content cards, and soft motion. The New 3DS XL selection slightly increases control sizing. The actual New 3DS homebrew UI will be adapted separately to the console's fixed screen resolution.
