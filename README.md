# Clinical Music Room

Static Vercel-ready site for the music works.

## Files

```text
index.html
styles.css
script.js
works/
```

## Behavior

Clicking anywhere on a work row switches the video player and starts playback.
No small `LISTEN` target is required.

## Local Preview

```powershell
python -m http.server 4173
```

Open:

```text
http://localhost:4173
```

## Deploy To Vercel

Deploy this folder as a static project:

```text
C:\Users\kyoug\OneDrive\Documents\Playground\clinical-music-room-site
```

Project settings for Vercel:

```text
Framework Preset: Other
Build Command: empty
Install Command: empty
Output Directory: .
```

If an older Next.js/v0 project setting remains, Vercel may keep waiting on a
build that this static site does not need.
