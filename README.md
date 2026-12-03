# SelfieTalk

SelfieTalk is a front-end portfolio project: a selfie camera joined to a chat app. Take or upload a photo, add an effect and a colour filter, then share the Shot with sample friends, post it as a Moment or keep it in your Album.

**Live demo:** https://sabahatatta200.github.io/SelfieTalk/

> Portfolio demo by Sabahat Atta. Not a real social network: there is no server, no real accounts and nothing you type leaves your browser.

## Demo login

- Email: `ayla@selfietalk.test` (or username `ayla.talks`)
- Password: `talk1234`

You can also create your own local demo account on the sign-up page. Do not use a real password.

## Features

- Camera page with live camera (HTTPS or localhost), photo/video upload and a sample photo
- Effects before capture and colour filters after capture
- Talks: conversation list, chat view, reactions, typing indicator and photo sharing
- Daily Chains with sample friends
- Moments viewer with replies
- Buzz: a short clip feed with favourites, follow, comments, share and search
- Album with saved Shots, an imported Gallery and a passcode Locker
- Nearby page with a drawn map and fictional pins (no GPS, no map service)
- People, Alerts, profile editing, light/dark appearance and data export

## Tech

HTML, CSS and vanilla JavaScript. All data is saved in `localStorage`. No build step and no external services.

## Run locally

Open `index.html`, or serve the folder (for example `python -m http.server`) and open `http://localhost:8000/`. The live camera needs HTTPS or localhost; upload and the sample photo work everywhere.

Built by Sabahat Atta.
