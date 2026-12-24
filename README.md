<div align="center">

<img src="images/banner.png" alt="Tiny Games, with a bunny and a kitten under a rainbow" width="100%">

**Nine cute little games for kids. No ads, no accounts, no internet needed after the first visit.**

### [🎈 Play now 🎈](https://hleoo.github.io/tiny/)

</div>

## 🌈 The games

<table>
<tr>
<td width="50%" valign="top">
<a href="https://hleoo.github.io/tiny/balloon-math/"><img src="images/balloon-math.jpg" alt="Balloon Math Pop: balloons with numbers floating over a bunny meadow"></a>
<h3>🎈 Balloon Math Pop</h3>
Pop the balloon with the right answer. 63 levels climb gently from 2 + 3 to times tables and three-number questions, with easy ones mixed in and a new background every time.
<br><br><b>Age 6 and up</b>
</td>
<td width="50%" valign="top">
<a href="https://hleoo.github.io/tiny/peekaboo-pairs/"><img src="images/peekaboo-pairs.jpg" alt="Peekaboo Pairs: cards with animals and smiling ice creams"></a>
<h3>🐰 Peekaboo Pairs</h3>
Find the matching animals, sea friends and ice creams. Two letters hide in every level, and each one brings a rainbow surprise.
<br><br><b>Age 3 and up</b>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://hleoo.github.io/tiny/bunny-mart/"><img src="images/bunny-mart.jpg" alt="Bunny Mart: a toy cash register with bakery items"></a>
<h3>🛒 Bunny Mart</h3>
A pretend cash register for playing shop with real toys. Scan, take coins or a card, give change and print a receipt.
<br><br><b>Age 3 and up</b>, with a calculator mode for older kids
</td>
<td width="50%" valign="top">
<a href="https://hleoo.github.io/tiny/letter-garden/"><img src="images/letter-garden.jpg" alt="Letter Garden: a bee leaving flowers along the letter A"></a>
<h3>🌸 Letter Garden</h3>
Guide the bee along each capital letter and watch flowers bloom behind it. Wobbly lines are welcome.
<br><br><b>Age 3 and up</b>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://hleoo.github.io/tiny/magic-fishing/"><img src="images/magic-fishing.jpg" alt="Magic Fishing: colorful fish in bubbles under a bunny and kitten in a boat"></a>
<h3>⭐ Magic Fishing</h3>
Catch 24 smiling fish in magic bubbles, then watch them leap home over a rainbow. Five starfish open a brand new sea.
<br><br><b>Age 3 and up</b>
</td>
<td width="50%" valign="top">
<a href="https://hleoo.github.io/tiny/balloon-party/"><img src="images/balloon-party.jpg" alt="Balloon Party: five apples above balloons with numbers"></a>
<h3>🎉 Balloon Party</h3>
Count the pictures, then pop the balloon with the right number. Touch each picture to count out loud. It grows slowly up to 12, with easy ones mixed in.
<br><br><b>Age 3 and up</b>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://hleoo.github.io/tiny/tidy-up/"><img src="images/tidy-up.jpg" alt="Tidy Up!: a messy bedroom and a card that says SOCKS"></a>
<h3>🧦 Tidy Up!</h3>
Read the word, then find the things in a messy room. A small picture helps early readers, and some things hide under others.
<br><br><b>Age 3 and up</b>, with a harder mode for confident readers
</td>
<td width="50%" valign="top">
<a href="https://hleoo.github.io/tiny/bunny-piano/"><img src="images/bunny-piano.jpg" alt="Bunny Piano: white bunnies singing on colorful piano keys"></a>
<h3>🎹 Bunny Piano</h3>
Play freely, follow the glowing bunny through a song, record your own tunes or copy the melody. A music staff can be switched on for young piano students.
<br><br><b>Age 3 and up</b>
</td>
</tr>
<tr>
<td colspan="2" valign="top" align="center">
<a href="https://hleoo.github.io/tiny/jingle-plane/"><img src="images/jingle-plane.jpg" width="62%" alt="Jingle Plane: a bunny flying a purple biplane over a snowy village"></a>
<h3>✈️ Jingle Plane</h3>
Fly a biplane over an endless Christmas world in 3D. Change lanes to collect 26 kinds of ornaments, dodge sleepy clouds, and hang everything on your own tree. Little pilots fly forever, big pilots have three hearts.
<br><br><b>Age 3 and up</b>
</td>
</tr>
</table>

## 📱 Put it on an iPad or iPhone

1. Open the [game page](https://hleoo.github.io/tiny/) in Safari.
2. Tap **Share**, then **Add to Home Screen**.
3. Open the new icon once while online and wait about 10 seconds.

After that, the games open without internet.

## 🔒 Private by design

- Names, scores and progress stay on the device.
- There are no ads, trackers, accounts or analytics.
- The Scan button in Bunny Mart is pretend. It never uses the camera.
- Spoken words use only the voices already on the device.

## 🧸 For grown-ups who like code

Each game is a single HTML file with its pictures, sounds and font built in. There is nothing to install or build.

```text
tiny/
├── index.html            the menu
├── sw.js                 keeps the games for offline play
├── icon.png              the Home Screen icon
├── balloon-math/
├── peekaboo-pairs/
├── bunny-mart/
├── letter-garden/
├── magic-fishing/
├── balloon-party/
├── tidy-up/
├── bunny-piano/
├── jingle-plane/
└── images/               pictures for this page
```

**To add a game**

1. Make a folder with its own `index.html`.
2. Add a button for it in the main `index.html`.
3. To give it a NEW badge, add it to `NEW` in the same file. Each player sees the badge until they open the game.
4. Add its path to `FILES` in `sw.js`, and raise the number in `CACHE`.
5. Save its progress under a new name, because all the games share the same browser storage.

## 💜 Thanks

The rounded lettering is [Fredoka](https://fonts.google.com/specimen/Fredoka), an open-source font. The 3D flying in Jingle Plane is drawn with [three.js](https://threejs.org), used under the MIT License.

<div align="center">

Made with love, for tiny hands. 🐾

</div>
