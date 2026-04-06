# Through My Lens

Personal travel photo website by Jingwen Hu.
Live at: **https://echoooorz.github.io/photos**

## Adding New Photos

1. Export photos from iCloud to the matching folder under `photos/`:

   | Folder | Destination |
   |---|---|
   | `photos/italy/` | Italy |
   | `photos/spain/` | Spain |
   | `photos/croatia/` | Croatia |
   | `photos/portugal/` | Portugal |
   | `photos/france/` | France |
   | `photos/greece/` | Greece |
   | `photos/hungary/` | Hungary |
   | `photos/switzerland/` | Switzerland |
   | `photos/socal/` | Southern California |

2. Run the processing script (converts HEIC → JPEG and compresses to web size):

   ```bash
   bash process-photos.sh
   ```

3. Register the new photos in `photos.js` — add an entry for each file:

   ```js
   { src: 'photos/italy/DSC_1234.JPEG', title: '', location: 'Rome, Italy' },
   ```

4. Commit and push to GitHub:

   ```bash
   git add .
   git commit -m "Add new photos"
   git push
   ```

The site will update automatically within a minute.

## Project Structure

```
Vibe/
├── index.html          # Main page
├── style.css           # Styles
├── main.js             # Gallery, filters, lightbox
├── photos.js           # Photo catalog — edit this to add photos
├── process-photos.sh   # HEIC conversion + compression script
└── photos/
    ├── italy/
    ├── spain/
    ├── croatia/
    ├── portugal/
    ├── france/
    ├── greece/
    ├── hungary/
    ├── switzerland/
    └── socal/
```
