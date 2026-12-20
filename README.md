# Chillvalry

A pixel-art medieval auto-battler. Recruit knights, wizards and beasts from the market, arrange them on the ledge, and send them into battle to rule the realm.

## Play

Open `index.html` in any modern browser. Everything (code, styles and pixel art) is in that one file, so it needs no build step and no dependencies. The fonts (Bitter for headings, Fira Sans for text, both under the SIL Open Font License) are embedded too, so the game looks the same on every device and works fully offline.

## Publish with GitHub Pages

1. Push `index.html` and this README to a repository.
2. Go to **Settings → Pages**, set **Source** to *Deploy from a branch*, pick `main` and `/ (root)`, and save.
3. The game will be live at `https://<your-username>.github.io/<repo-name>/` after a minute or two.

## How it plays

- **Market:** you get 10 coins each round, rising to 11 at Rank IV and 12 at Rank VI. You can hold at most 20 coins (the counter shows MAX). When you press Battle, up to 1 unspent coin drops into your **treasury chest** and comes back at the start of next round (each Pickpocket level lets it hold 1 more). Heroes and power-ups cost 3 coins (Rank V and VI power-ups cost 4, shown by a coin tag) and calling **New Recruits** (a fresh market) costs 1. Selling a hero gives back 1 coin per level (1, 2 or 3). If you lose a banner in the first two rounds, you get one banner back at the start of round 3. Reserve a hero or power-up to keep it for next round.
- **Team:** you have 5 slots, with the front on the right. Drop a matching hero onto one already on your team to upgrade it (Lv1 → Lv2 → Lv3).
- **Level-up pick:** each time a hero levels up, two heroes from the next rank (Rank VI once all ranks are open) appear in the market marked **Pick 1**. Buying one removes the other. They stay through new recruits but vanish at the next round unless you reserve one; you can only reserve one of the pair.
- **Battle:** the two front heroes trade hits until one team is wiped out.
- **Goal:** earn 10 Glory (one per battle won) before you lose all 5 banners.
- **Hard mode:** open **Battle** on the home screen and pick **Hard** under the Play button. Enemies get no extra coins. Instead, each enemy drafts several teams around different combos (summoners with summon-buffers, snipers, faint chains, food with the King, scaling buffers), hands power-ups to its best heroes, tests line-up orders, then sends in whichever team does best in practice battles.
- **Gold Crowns:** you earn them when a game ends (+50 for a win, +70 for a win on Hard, +20 for a loss). Spend them in the **Store** on portraits, backdrops, hero skins (unlocked by achievements, 125 Crowns each), market stalls, coins and treasury chests (100 Crowns each; the Plague styles need The Plague expansion).

## Tutorial

Open **Battle → Tutorial** for a short guided walkthrough of a sample round-one market (two Archers, a Mother Hen and a Bread Loaf): buying, your team, leveling up, power-ups, new recruits and reserving, coins and banners, and fighting. It's separate from your real game: nothing is saved or counted, and it returns you to the menu when it ends.

## Install on your phone

Upload these files together: `index.html`, `manifest.webmanifest`, `sw.js`, `icon-180.png`, `icon-192.png` and `icon-512.png`.

- **iPhone / iPad:** open your game link in Safari, tap Share, then **Add to Home Screen**. It gets the Squire icon and opens full-screen.
- **Android / desktop Chrome:** open the link and choose **Install app** (or Add to Home screen).

After the first visit it also works offline. The installed app keeps its own save, separate from the browser.

## Mobile

It plays in any phone browser: tap or drag a market hero onto a slot. Turn the phone sideways for the landscape layout, with your team and the market side by side. Use **Add to Home Screen** in Safari or Chrome to run it full-screen like an app.

## Play a friend (live)

From the menu, press **Play a friend**.

1. One player picks a market timer (none, 30 s, 45 s, 60 s or 90 s) and how many banners each player starts with (5 to 10), then presses **Create a room**. The game shows a 4-letter room code.
2. The other player types the code and presses **Join**. It works between any two phones or computers.
3. Both of you visit the market at the same time. When the timer runs out, the game presses Battle for you. Once both players have pressed Battle, your two teams battle each other, and you both see the same fight.
4. The winner of each round earns 1 Glory and the loser loses a banner. The first to 10 Glory, or the last one with banners, rules the realm.

Live play links the two browsers directly using [PeerJS](https://peerjs.com) (WebRTC). The game loads it from unpkg.com, and it uses PeerJS's free public server to match the room code. That means it needs an internet connection, and it works on GitHub Pages and itch.io. It does **not** work inside the claude.ai artifact, which blocks these connections. Some very strict school or office networks may also block it.

## Saving

A game in progress saves after every move, so players can close the browser and press **Continue** later. Crowns, portraits, backdrops, the Collection, achievements and game history are saved in the browser's `localStorage`. Progress stays on the device and browser where you play.

## Contents

- 60 heroes across 6 ranks (I–VI), plus 11 summoned tokens.
- 19 power-ups.
- 14 portraits, with mounted characters.
- 10 pixel backdrops (200 Crowns each).
- 15 hero skins that recolour every hero, one unlocked by each achievement (125 Crowns each).
- Market stall, coin and treasury chest styles (100 Crowns each).
- 15 achievements (winning one on Hard mode earns it the King's wax seal) for winning with themed teams (snipers only, Rank I only, villagers, royals, summoners, five of the same hero and more), each with its own badge.
- An Achievements page: get a hero to max level to collect it, and win with it at max level to earn its gold star.
- A Heroes & Powers catalog with role filters: Summon, Snipe, Buff, Attack, Defense and Coin.
- Stats: bar graphs of how many times you've bought each hero and each market power-up, filterable by rank (open **History → Stats**, or the Stats button on the Heroes page).


## Expansion packs

The Plague is the first expansion: 6 extra heroes and 2 power-ups (Flea Jar, Beaked Mask) built around Plague tokens (each token makes a hero take +1 damage from every hit). It unlocks after winning 5 games (10-win victories). Once unlocked, switch it on under Battle, below Normal / Hard; it applies to new games, and the computer's teams use the pack too. Progress shows in Achievements under Unlocks. Play a friend always uses the base game.
- **Siege rounds**: rounds 5, 10, 15 and 20 are sieges against a fixed garrison and a Castle Gate: Wooden Palisade, Stone Fort, Castle Walls and Royal Citadel. Siege-only defenders: Pikeman, Shieldbearer, Trebuchet and the Castellan. Castle powers stack each siege (Archer Towers, Fire Arrows, Boiling Oil, Iron Gate, Reinforcements). Win to choose +attack or +health for your whole team (+1 at the first siege, up to +4 at the last).
