# King Fisher Residence — December 24, 2026

Framing and MEP updates with electrical, HVAC and plumbing views. The Christmas greeting runs once per session from December 24–31, 2026 (Miami time). Append `?navidad=1` to replay it.

# King Fisher Studio 2.2 — iPhone layout from the approved mockup

Production candidate from the prior Studio 2.0 release. Uses the same 3D geometry, finishes, camera views, menus, logo and save/export functionality. Changes are restricted to the native-inspired phone layout and mobile controller.

## What changed
- Fixed top header with current room and small Undo, AI and More actions.
- Four-button fixed bottom navigation: Explore / Design / Build / Saved.
- Reduced overlapping floating toolbar; camera views and other advanced tools moved under More.
- Material and build sheet moved above the bottom navigation with correct iPhone safe-area spacing.
- WebGL viewport resized to avoid being covered by the sheet and tab bar.
- Sharper solid control surfaces instead of excessively blurred panels.
- Saved section opens existing selections and saved design combinations, preserving budget functionality.
- Mobile AI icon shares a capture via neutral iOS share sheet, not a specific AI provider.
- Updated service worker cache version.


## 2.2 changes (approved mockup)
- Transparent header over the 3D model: MTD logo and title on Home; round back, undo, AI and More buttons on inner screens.
- Rounded bottom tab bar: Home / Design / Build / Saved.
- Round floating tools on the right, by screen: Home (share, walk, tour, mini plan), Room (walk, tour, compare, light), Build (stage list, play the build, hide roof, plan view).
- Home: camera view pill (Exterior, Entry, Rear patio, Floor plan) and a compass that resets the view.
- Design: a cut-away floor plan with room pins and live thumbnails; tapping a pin flies into that room.
- Room: circular mini map that follows your position, plus a room chip that opens Materials & finishes.
- Build: stage card with previous/next, description and progress; the stage list opens from the list button.
- Desktop layout unchanged. Service worker cache bumped to v22.

## 2.3 changes (framing per sheet S1)
- Build stage 8 is now "Framing, furring and insulation": P.T. sole plates, 2x4 studs at 16 in, continuous top plate, fire blocking row at 8 ft, jacks, kings and headers (detail 4/S1); 1x2 P.T. furring at 24 in with R5 foam board on the exterior block walls (detail 1/S1).
- "Play the build" animates stage 8 in that order, then windows and doors.
- Stage 9 text names the 5/8 in Type X board and the S1 minimum.
- Bearing walls per detail 3/S1 (J-bolts, mid-span blocking, double top plate, 2x12 headers, SPH straps), R-19 sound walls and 6 in walls read from A2A.
- Build stage 8 now also plays the electrical rough-in right after framing: service conduits, the two 200 A panels, a box at every device and light on E1, and the cable runs; stage 11 adds device plates (green = GFCI). Data lives in `KF_ELEC` inside index.html.
- New Electrical tab (desktop nav, phone tab bar and More menu) opens `electrical.html`: box layout by room on the real E1 sheet, wall elevations with construction layers, circuits, panel schedules and takeoff. Progress tracking on that page works only in the Claude version; on GitHub Pages it is view-only.
- Stage numbers and saved stage tracking are unchanged. Service worker cache bumped to v234.

## 2.4 changes (build player and drywall)
- Build player: scrub bar across the whole build with a tick per stage, previous/next stage, pause, half speed to 4x. It now also shows on phones (it was hidden there).
- Stage 8 order: framing, furring, electrical rough-in, windows and doors, insulation.
- Stage 9 hangs 4x8 gypsum sheets one by one, ceilings first, then walls, before switching to the finished walls.
- Phone tab bar has five tabs (adds Electrical). Service worker cache bumped to v235.

## 2.4 layout (3D first)
- New `kf24.css` and `kf24.js`, loaded after kf23. On phones the model fills the whole screen; header is a back button plus a small chip; the tab bar is icons only and hides while you move the model or play the build.
- Build player is one thin strip: play/pause, scrub line with stage ticks, stage counter, and a ··· button for previous/next stage, speed and close. The stage name shows as a short toast. After 3.5 s idle only the progress line stays. Double tap the model to pause or resume.
- Build stage card is one line; tap it to read the description.
- `electrical.html`: full-screen 3D with a sliding panel (peek, half, full), one layers button for views, each room has a 3D thumbnail that opens the room alone in 3D (the rest of the house is clipped away), with the E1 plan one tap away. The 3D renders only when something changes.

## 2.5 MEP
- The fifth tab is now MEP and opens a chooser: Electrical (`electrical.html`), HVAC (`hvac.html`), Plumbing (`plumbing.html`). Same links are in the desktop nav and both More menus.
- HVAC: 19 supply registers, 7 return grilles, ducts with diameters, two air handlers, two condensers, bath exhaust fans and the kitchen hood, read from M1 and M2. Duct lengths are estimates.
- Plumbing: every fixture placed from A2A with drain and water sizes and fixture units from the P1 risers, water heaters, recirculation, vents, shower detail from P2. Pipe routes and rough-in heights are estimates or trade standards.
- All three pages share the layout: full-screen 3D, sliding panel, layer chips that switch the 3D, gliding camera, a 3D thumbnail per room. On the electrical page the wall tabs turn the camera to face that wall.
- Build stage 8 plays the real order after framing: plumbing top-out, HVAC, electrical, then windows and doors, then insulation. Data in `KF_MEP` and `KF_ELEC` inside index.html.
- Service worker cache bumped to v250.

## Deploy to GitHub
1. Back up the existing `index.html` and app data before modifying.
2. Extract the ZIP. Upload the **contents** of the folder to the root of the `19984-Kingfisher-Lane-App` repository, replacing existing files.
3. Confirm GitHub Actions Pages deployment succeeds.
4. On iPhone, close the home-screen app completely and reopen with internet.
5. Check camera orbit, bottom tabs, expandable Materials & Finishes, More > Camera views, and AI capture/share.

## Caveats
- The desktop 3D/model code remains unchanged; no new photorealistic generation API.
- Saved designs remain device-specific unless integrated with external storage.
- Browser testing does not replace a final physical iPhone acceptance test.
