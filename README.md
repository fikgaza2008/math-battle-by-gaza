# MATH BATTLE by GAZA

A mobile-friendly, real-time mathematics quiz starter app. It includes:
- Room creation and shareable invitation links
- Nickname-based joining
- Host-controlled start
- Live participant list and score updates
- Timed multiple-choice questions and automatic marking
- End-of-battle leaderboard

## Run it on your computer

1. Install Node.js 18 or newer.
2. Extract this ZIP.
3. Open a terminal in this folder.
4. Run `npm install`
5. Run `npm start`
6. Open `http://localhost:3000`

To test multiplayer locally, open the same address in two or more browser tabs.

## Put it online

Deploy this folder to a Node.js hosting provider that supports WebSockets (Socket.IO), set the start command to `npm start`, and use the public HTTPS URL it gives you. Share that URL plus the room invitation link.

**Important:** This is a starter implementation, not yet a deployed public service. The room data is stored in server memory, so rooms reset when the server restarts, and one server instance is assumed. For a dependable public launch, add persistent storage, rate limits, moderation/reporting controls, host controls, and a managed Socket.IO adapter if scaling to multiple server instances. Do not publish private credentials in the code.

## Customise

- Edit the question list in `server.js`.
- Change colours and typography in `public/index.html`.
- The first version uses 10 mixed Senior Five-friendly questions and 30 seconds per question.
