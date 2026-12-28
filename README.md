# Archita's Birthday Website ♡

A romantic, pink-and-white birthday website made by Parth for Archita (Baala).
It is a static website: no server, database, account, or paid hosting is required.

## Preview on your computer
1. Unzip the project.
2. Open the `archita_birthday_website` folder.
3. Double-click `index.html` to open it in a browser.
   - For the best local preview, use VS Code + the **Live Server** extension and click **Go Live**.

## Add your photos (important)
The photo picker on the Memories section lets you preview images on the device currently viewing the site. Those temporary previews are **not uploaded to the public website**.

To make your photos appear for Archita when she opens the shared link:
1. Choose your photos and copy them into the `assets` folder.
2. Rename your favourite main photo to `hero.jpg`.
3. Open `index.html`. Find the `heroPhoto` placeholder block and replace it with:
   `<img src="assets/hero.jpg" alt="Archita and Parth" class="hero-image">`
4. In `styles.css`, add:
   `.hero-image{width:100%;height:100%;object-fit:cover;display:block}`
5. In `index.html`, replace the three `.memory-photo` placeholder divs with image tags, for example:
   `<div class="memory-photo"><img src="assets/memory-1.jpg" alt="Our memory 1"></div>`
   Repeat with `memory-2.jpg` and `memory-3.jpg`. Add this CSS:
   `.memory-photo img{width:100%;height:100%;object-fit:cover;display:block}`
6. Add more memory cards by copying an existing `<article class="memory-card">...</article>` block.

Suggested names:
- `assets/hero.jpg`
- `assets/memory-1.jpg`
- `assets/memory-2.jpg`
- `assets/memory-3.jpg`

Use photos you both are comfortable sharing. Anyone with the public website link may be able to view the photos.

## Add background music
1. Choose an MP3 you have permission to use.
2. Rename it to `our-song.mp3`.
3. Put it inside `assets/`.
4. The music button plays/pauses it. Browsers block autoplay until the visitor taps the button, so Archita needs to press **Play our song**.

## Personalise the letter
The current letter is a ready-to-use draft from Parth. Edit the paragraphs inside `#letterModal` in `index.html` to add your own memories, inside jokes, or promises.

## Publish free with GitHub Pages
1. Sign in or create an account at https://github.com/.
2. Click **New repository**. Name it `archita-birthday`; choose **Public** (GitHub Pages free hosting generally requires a public repository on the free plan).
3. Upload the contents of this folder (not the ZIP itself): `index.html`, `styles.css`, `script.js`, `README.md`, and the `assets` folder.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Choose branch **main** and folder **/(root)**, then click **Save**.
7. Wait for the Pages deployment to finish. Your website address will look like:
   `https://YOUR-GITHUB-USERNAME.github.io/archita-birthday/`
8. Open that URL on your phone to test it before sending it to Archita.

## Before sending the link — quick checklist
- [ ] Add the real photos and check the crop on a phone.
- [ ] Add `assets/our-song.mp3` and test the music button.
- [ ] Personalise the letter if you want.
- [ ] Test the cake button, envelope, reason cards, and mobile layout.
- [ ] Check that the GitHub Pages URL opens in a private/incognito browser.

## Files
- `index.html` — page content and sections
- `styles.css` — pink/white design, responsive layout, animations
- `script.js` — hearts, cake surprise, letter modal, music and photo preview
- `assets/` — add your photos and MP3 here

The site does not collect or send visitor data anywhere.
