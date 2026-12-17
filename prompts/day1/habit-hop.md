# Habit Hop (lesson 1-1-1)

The request from the video, sent as is in a new session on an empty folder:

> Build a 3D browser game called Habit Hop in one index.html file with three.js from a CDN: a paper plane flies over a small low-poly island at sunset, I steer it with the arrow keys to collect glowing orbs labeled Water, Walk, Read and Sleep while dodging storm clouds, with a 60-second round, a title screen with the controls, a score, a best score saved in the browser, simple sounds, and R to restart, then open it in the browser and check that it runs without console errors.

The game Claude wrote in the video is in `games/habit-hop/index.html`. It needs an internet connection (three.js
comes from a CDN) and must be opened through a local server, for example `python3 -m http.server 8765` in that folder,
then http://localhost:8765. Your own game will look different: Claude writes it fresh every time.
