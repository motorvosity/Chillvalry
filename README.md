# Chillvalry

A pixel-art medieval auto-battler. Recruit knights, wizards and beasts from the market, line them up on the ledge, and send them into battle to rule the realm.

© 2026 the Chillvalry creator. All rights reserved. The source is visible here so the game can be hosted on GitHub Pages, but it is not open source: please don't copy, redistribute or republish the game, its code or its art without permission.

## Play

Open `index.html` in any modern browser. Everything (code, styles, pixel art, music and fonts) is in that one file, so it needs no build step and no dependencies, and it works offline.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole game |
| `manifest.webmanifest`, `sw.js` | Let players install it as an app and play offline |
| `icon-180.png`, `icon-192.png`, `icon-512.png` | App icons |
| `og-image.png` | The picture shown when someone shares a link to the game |
| `README.md` | This file |
| `tools/train-ai.js` | The AI trainer (for development; the game doesn't need it) |

## Publish with GitHub Pages

1. Upload the files above to a repository.
2. Go to **Settings → Pages**, set **Source** to *Deploy from a branch*, pick `main` and `/ (root)`, and save.
3. The game will be live at `https://<your-username>.github.io/<repo-name>/` after a minute or two.
4. **Link previews:** some sites (Facebook, iMessage, Discord) only show the preview picture when its address is complete. Once you know your Pages address, open `index.html`, find the two lines containing `og-image.png`, and change them to `https://<your-username>.github.io/<repo-name>/og-image.png`.

## How it plays

- **Market:** you get 10 coins each round, rising to 11 at Rank IV and 12 at Rank VI, and can hold at most 20. Heroes and power-ups cost 3 coins (Rank V and VI power-ups cost 4), and **New Recruits** (a fresh market) costs 1. Selling a hero gives back 1 coin per level. When you press Battle, up to 1 leftover coin drops into your **treasury chest** and comes back next round; the game warns you before the rest is lost. **Reserve** a hero or power-up to keep it for next round.
- **Team:** you have 5 spots, with the front on the right. Drop a hero onto a copy of itself to level it up (Lv1 → Lv2 → Lv3).
- **Level-up pick:** each level-up puts two heroes from the next rank in the market marked **Pick 1**. Buying one removes the other.
- **Battle:** the two front heroes trade hits until one team is wiped out. Powers trigger at the start of battle, before attacks, when hurt, when a friend faints, and so on.
- **Goal:** earn 10 Glory (one per win) before you lose all 5 banners. If you lose a banner in the first two rounds, you get one back at round 3.
- **Bosses:** rounds 5, 10, 15 and 20 are boss fights: the Ogre Warlord, the Goblin King (with his Goblin Raiders) and the Mountain Giant, plus a boss for every backdrop you own. The boss of the backdrop you're playing on always comes at round 10; rounds 5, 15 and 20 draw at random from the rest, never repeating in a run (in the base game, round 5 is the Ogre Warlord, the Goblin King or the Mountain Giant), scaled to that round: Elder Ent (Forest), Leviathan (Seaside), Wyrm (Base Camp), Abominable Snowman (Snowy Mountain), Dire Werewolf (Haunted Forest), Fire Demon (Volcano), Skull Slime (Misty Swamp), Throne Guardian (Throne Room), Skeleton Lord (Dungeon), Dark Archmage (Monastery) and the Golden Angel (Castle). With The Plague expansion on, the two-headed Rat King joins them too. Most unleash their special at the start of battle. Winning a siege or boss fight lets you choose +attack or +health for your whole team. Sieges, bosses and Brokk's siege weapons are single-player only; battles against a friend have none.
- **Siege weapons:** at round 10, Brokk the engineer offers one siege weapon for 8 coins (Ballista, Catapult, Battering Ram or Siege Tower). It stays with your team and acts in every battle.
- **The computer opponent:** it shops like a player, using hero values and habits learned by the AI trainer. It pairs heroes to level them up, rolls and sells at sensible times, and lines up with tanks in front and snipers at the back. On Normal it makes the occasional slip.
- **Hard mode:** open **Battle** and pick **Hard**. Each enemy drafts several teams (some around combos), fine-tunes each line-up with practice battles, and sends in whichever team does best.
- **Gold Crowns:** earned when a game ends (+50 for a win, +70 on Hard, +20 for a loss). Spend them in the **Store** on horses and riders, backdrops, hero skins, market stalls, coins and treasury chests.

## Tutorial

Open **Battle → Tutorial** for a short guided round with two Archers, a Puppeteer and a Bread Loaf: buying, your team, levelling up, power-ups, new recruits and reserving, coins and banners, and fighting. Nothing in it is saved, and it returns you to the menu when it ends.

## Install on your phone

- **iPhone / iPad:** open the game link in Safari, tap Share, then **Add to Home Screen**. It opens full-screen with its own icon.
- **Android / desktop Chrome:** open the link and choose **Install app** (or Add to Home screen).

After the first visit it also works offline. The installed app keeps its own save, separate from the browser.

## Play a friend (live)

Press **Battle → Play a friend**. One player picks a market timer and the number of banners, then presses **Create a room** to get a 4-letter code. The other player types the code and presses **Join**. You shop at the same time, then your two teams fight and you both watch the same battle. The first to 10 Glory, or the last with banners, wins.

Live play links the two browsers directly with [PeerJS](https://peerjs.com) (WebRTC), loaded from unpkg.com, and uses PeerJS's free public server to match room codes. It needs an internet connection and works on GitHub Pages and itch.io. Some strict school or office networks block it.

## Saving

A game in progress saves after every move, so players can close the browser and press **Continue** later. Crowns, unlocks, achievements and history are saved in the browser's `localStorage`, on the device and browser where you play.

## Contents

- 60 heroes across 6 ranks (I–VI), 10 per rank, with roles: Attack, Buff, Coin, Defense, Jumper, Snipe, Summon and Support.
- 14 summoned creatures to collect, from Puppets and Poison Frogs to Dragon Spawn.
- 18 market power-ups.
- 4 siege battles, 3 bosses and 4 siege weapons.
- 14 portraits, 10 pixel backdrops (each with its own island, music and weather), 15 hero skins, plus market stall, coin and treasury chest styles.
- 15 achievements for winning with themed teams; winning one on Hard earns the King's wax seal.
- An Achievements page: get a hero to max level to collect it, and win with it at max level to earn its gold star.
- A Heroes & Powers catalog with role filters, and a History page with stats on the heroes and power-ups you buy most.

## Expansion: The Plague

6 extra heroes and 2 power-ups (Flea Jar, Beaked Mask) built around Plague tokens (each token makes a hero take +1 damage from every hit). It unlocks after 5 victories. Switch it on under **Battle**, below Normal / Hard. It applies to new games, and the computer's teams use it too. Play a friend always uses the base game.

## AI trainer (for development)

`tools/train-ai.js` teaches the computer opponent to play better, then saves what it learned into `index.html`. It needs [Node.js](https://nodejs.org) and nothing else.

```
node tools/train-ai.js          # train for about 3 minutes and save
node tools/train-ai.js 600      # train for about 10 minutes
node tools/train-ai.js 120 --dry   # train without changing index.html
```

It plays thousands of computer-vs-computer games to measure how much each hero really helps a team win. Then it tries small changes to the shopping habits and keeps a change only when it beats the current version. Re-run it after you change heroes or powers so the AI keeps up with the new balance.


## Party mode (3–8 players)
Create a party, share the 4-letter code, start once 3+ have joined. Each round everyone gets a 60-second market, then fights a random rival (an odd player out fights an echo of someone's team). Losing costs a banner; the last player standing wins. Leaving counts as being knocked out. The host's device runs the party, so the host should stay until it ends.


## Painted backdrops
The Castle, Forest, Seaside, Snowy Mountain, Haunted Forest, Volcano, Misty Swamp, Base Camp, Monastery, Throne Room and Dungeon markets and battle islands are painted live by the `FINE` painter in `index.html`, so they fit any screen. Each battle gets its own island shape. Flags, fires, clouds, smoke, water and small animals move; with Reduce Motion on, they stay still. Every market has its own ground texture, shadows and path. The title screen is painted the same way, and the Store, Heroes & Powers, History and Achievements pages each have a painted room behind them (a shop, a great hall and a library), with cards and signs framed to match the room. Hero animations: every hero and boss has idle, attack, hit, walk and cheer frames, drawn from the same pixel painter, and a swing always finishes even when an item redraws the hero. Markets are washed slightly lighter so heroes, stats and buttons stand out. In the market only the sky, falling snow, birds and small insects move; the livelier animals and water are kept for battles.
