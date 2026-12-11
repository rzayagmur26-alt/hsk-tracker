HSK word tracker — install as an app on Windows and Android
=============================================================

These files are the app. Put them online once (free), then install
the app from that address on every device.

1. Put the app online with GitHub Pages (free)
----------------------------------------------
1. Make a free account at https://github.com and sign in.
2. Press "+" (top right) -> "New repository".
   Name it, for example, hsk-tracker. Choose "Public". Press "Create repository".
3. On the new page press "uploading an existing file".
   Drag in ALL the files from this folder (index.html, sw.js,
   manifest.webmanifest and the three icon-*.png files; README.txt is optional).
   Press "Commit changes".
4. Open the repository's "Settings" -> "Pages".
   Under "Branch" choose "main" and "/ (root)", press "Save".
5. Wait 1-2 minutes. Your app address appears at the top of that page,
   like: https://YOUR-NAME.github.io/hsk-tracker/

2. Install it
-------------
Windows (Chrome or Edge):
  Open your app address. Click the install icon at the right end of the
  address bar ("Install HSK word tracker"), or menu -> "Install app".
  It gets its own window, Start menu entry and taskbar icon.

Android (Chrome):
  Open your app address. Menu (three dots) -> "Install app" or
  "Add to Home screen". It appears with your other apps.

After the first open, the app works offline.

3. Share progress between Windows and Android
---------------------------------------------
In the app press "Sync: off" (top right) and follow the steps there:
create a GitHub token with only the "gist" permission, paste it, press
Connect. Use the same token on the other device. After that, changes
sync automatically (a few seconds after each change, and when you open
the app).

4. Bring over words you already added
-------------------------------------
Old copy of the app -> Words tab -> My words -> Backup and restore ->
"Download backup file". In the installed app -> same place ->
"Import backup file". Then sync.

5. Updating the app later
-------------------------
Upload the new index.html to the same repository (replace the old one).
Installed apps pick up the new version the next time they open with
internet. Your data is not affected.
