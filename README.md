# Chillvalry

A pixel-art medieval auto-battler. Recruit knights, wizards and beasts from the store, arrange them on the ledge, and send them into battle to rule the realm.

## Play

Open `index.html` in any modern browser. Everything (code, styles and pixel art) is in that one file, so it needs no build step and no dependencies. The only external request is the Google Fonts stylesheet (Pixelify Sans and Nunito).

## Publish with GitHub Pages

1. Push `index.html` and this README to a repository.
2. Go to **Settings → Pages**, set **Source** to *Deploy from a branch*, pick `main` and `/ (root)`, and save.
3. The game will be live at `https://<your-username>.github.io/<repo-name>/` after a minute or two.

## How it plays

- **Store:** you get 10 coins each round. Heroes and power-ups cost 3 coins and calling **New Recruits** (a fresh store) costs 1. Selling a hero gives back 1 coin per level (1, 2 or 3). If you lose a banner in the first two rounds, you get one banner back at the start of round 3. Reserve a hero or power-up to keep it for next round.
- **Team:** you have 5 slots, with the front on the right. Drop a matching hero onto one already on your team to upgrade it (Lv1 → Lv2 → Lv3).
- **Level-up pick:** each time a hero levels up, two heroes from the next tier (tier 6 once all tiers are open) appear in the store marked **Pick 1**. Buying one removes the other. They stay through new recruits but vanish at the next round unless you reserve one; you can only reserve one of the pair.
- **Battle:** the two front heroes trade hits until one team is wiped out.
- **Goal:** earn 10 badges (one per battle won) before you lose all 5 banners.
- **Hard mode:** open **Battle** on the home screen and pick **Hard** under the Play button. Enemies get no extra coins. Instead, each enemy drafts several teams around different combos (summoners with summon-buffers, snipers, faint chains, food with the King, scaling buffers), hands power-ups to its best heroes, tests line-up orders, then sends in whichever team does best in practice battles.
- **Gold Crowns:** you earn them when a game ends (+50 for a win, +20 for a loss). Spend them in the **Store** on portraits and backdrops.

## Tutorial

Open **Battle → Tutorial** for a short guided walkthrough of a sample round-one store (two Archers, a Mother Hen and a Bread Loaf): buying, your team, leveling up, power-ups, new recruits and reserving, coins and banners, and fighting. It's separate from your real game: nothing is saved or counted, and it returns you to the menu when it ends.

## Install on your phone

Upload these files together: `index.html`, `manifest.webmanifest`, `sw.js`, `icon-180.png`, `icon-192.png` and `icon-512.png`.

- **iPhone / iPad:** open your game link in Safari, tap Share, then **Add to Home Screen**. It gets the Squire icon and opens full-screen.
- **Android / desktop Chrome:** open the link and choose **Install app** (or Add to Home screen).

After the first visit it also works offline. The installed app keeps its own save, separate from the browser.

## Mobile

It plays in any phone browser: tap or drag a store hero onto a slot. Turn the phone sideways for the landscape layout, with your team and the store side by side. Use **Add to Home Screen** in Safari or Chrome to run it full-screen like an app.

## Play a friend (live)

From the menu, press **Play a friend**.

1. One player picks a store timer (none, 30 s, 45 s, 60 s or 90 s) and how many banners each player starts with (5 to 10), then presses **Create a room**. The game shows a 4-letter room code.
2. The other player types the code and presses **Join**. It works between any two phones or computers.
3. Both of you visit the store at the same time. When the timer runs out, the game presses Battle for you. Once both players have pressed Battle, your two teams battle each other, and you both see the same fight.
4. The winner of each round earns a badge and the loser loses a banner. The first to 10 badges, or the last one with banners, rules the realm.

Live play links the two browsers directly using [PeerJS](https://peerjs.com) (WebRTC). The game loads it from unpkg.com, and it uses PeerJS's free public server to match the room code. That means it needs an internet connection, and it works on GitHub Pages and itch.io. It does **not** work inside the claude.ai artifact, which blocks these connections. Some very strict school or office networks may also block it.

## Saving

A game in progress saves after every move, so players can close the browser and press **Continue** later. Crowns, portraits, backdrops, the Collection, achievements and game history are saved in the browser's `localStorage`. Progress stays on the device and browser where you play.

## Contents

- 60 heroes across 6 tiers, plus 11 summoned tokens.
- 19 power-ups.
- 14 portraits, with mounted characters.
- 10 pixel backdrops (200 Crowns each).
- 12 achievements (winning one on Hard mode stamps it with a red H) for winning with themed teams (snipers only, tier 1 only, villagers, royals, summoners, five of the same hero and more), each with its own badge.
- An Achievements page: get a hero to max level to collect it, and win with it at max level to earn its gold star.
- A Heroes & Powers catalog with role filters: Summon, Snipe, Buff, Attack, Defense and Coin.
- Stats: bar graphs of how many times you've bought each hero and each store power-up, filterable by tier (open **History → Stats**, or the Stats button on the Heroes page).


## Expansion packs

The Plague is the first expansion: 6 extra heroes and 2 power-ups (Flea Jar, Beaked Mask) built around Plague tokens (each token makes a hero take +1 damage from every hit). It unlocks after winning 5 games (10-win victories). Once unlocked, switch it on under Battle, below Normal / Hard; it applies to new games, and the computer's teams use the pack too. Progress shows in Achievements under Unlocks. Play a friend always uses the base game.
