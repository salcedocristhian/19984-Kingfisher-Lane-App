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

## 2.6 walls and guide
- Added the interior walls that sheets A2A/E1 show and the model lacked: hallway piers on both sides, foyer/dining returns, WC and shower partitions, cabana linen and AHU closets, and the closet returns of bedrooms 2, 3 and 4. Moved three walls to their plan position: master WC east wall (x 14.6 to 16.5, with its door), studio west and north wall start (x 26.4 to 25.45), dining/bedroom 2 wall (x 64.5 to 63.6), bathroom 2/laundry wall (z 35.2 to 33.7). Room floors were not re-cut, so floor finishes can be up to 1 ft off those walls.
- No electrical box sits on a missing wall any more (was 23). Framing, drywall and wiring now show there, in the MEP pages and in build stage 8.
- Electrical page: a Guide button plays six steps on the live 3D (view, layers, room, wall, E1 plan, circuit) with captions in Spanish. `electrical.html?guide` starts it directly; the MEP menu has an "Electrician guide" entry.

## 2.7 plan verification pass
- Every interior wall was measured against sheet E1 (same architectural base as A2A/A2B) by fitting the two wall-face lines along its length. Eleven walls were more than 3 in off and were moved: master closet north walls (+6.7 in), closet 1 east wall (-5.9 in), master bath north wall (+3.7 in), bedroom 4 south wall (+12.6 in) and closet front (+8.6 in), bathroom 2 west wall (-10 in), bedroom 3 closet end wall (-15.6 in), bedroom 2 closet end wall (-4 in). The front block wall of dining and bedroom 2 moved 7.6 in south. After the pass every interior wall is within 3 in of the plan line and every exterior wall within 2.5 in; the small AHU 1 wall could not be confirmed.
- Floor boxes of the affected rooms were re-cut to the new walls.
- Entry switches of bedrooms 2, 3 and 4 moved from the closet front to the closet end wall, where E1 draws them.
- Light list rechecked symbol by symbol: 118 fixtures (was 110). Added four linear LEDs in the pantry passage and cabana bath, one storage light, one garage door wall light and three flood lights; removed one false mark on an A/C disconnect.
- Not verified in this pass: wall end points and door positions, exterior window positions, roof. Service worker cache bumped to v270.

## 2.8 plumbing per the P1 risers
- `plumbing.html` now follows the two riser diagrams on P1: four groups (master, bathroom 2 + laundry, cabana, kitchen), each with its own 3 in drain branch into the 4 in building drain, a 4 in cleanout, three 2 in vents through the roof, air admittance valves at the sinks, 1-1/4 in service, 1 in mains, 3/4 in group branches and 1/2 in fixture supplies.
- Hot water is split as drawn: the 50 gal tank feeds the east side with a 1/2 in return loop and pump; the 27 kW tankless feeds the master group.
- Pipe routes in plan remain estimates; P1 is a diagram.

## 2.9 P1 full-resolution pass and progress tracking
- Plumbing re-read from P1 at full resolution: the drain starts at 3 in and becomes 4 in at the cabana bath; the master side has its own 1 in cold line; mains reduce to 3/4 in toward the kitchen; the dishwasher is its own fixture on the kitchen sink branch; three air admittance valves; the laundry sink vents through a 1-1/2 in line to the group vent; the remote sink is fed at 1/2 in from the tankless.
- `hvac.html` and `plumbing.html` have a Progress tab: four phases per room plus system steps. On GitHub Pages it is saved in the browser of each device (localStorage), not shared between devices.

## 3.0 electrician requests (Dec 24)
- `electrical.html`, Panels & circuits: wiring layers by conductor size as printed on E2 (#14, #12, #10, #8, #6, #4), Panel A / Panel B filters, home runs only, circuit number tags, and a Home runs table (circuit, breaker, wire, load as written on E2, where it lands, length, basis).
- General branch circuits are marked Proposed: E2 does not say what each one feeds and E1 has no circuit numbers.
- Lighting tab and a Lighting dimensions plan plus table in every room: distances scaled from E1 (E1 writes no fixture dimensions).
- Corrections from the plans: the three tankless water heater circuits now run to the disconnect in the master hall (E1, P1); AHU #1 and #2 circuits land on the units as numbered on M1.

## 3.1 CMU wall marking
- `electrical.html` has a CMU marking tab: every box on a block wall by room and wall, distance from both corners, height, circuit, and the grout-filled cells (#5 bars) read from the dowel marks on F1A and F2B. Boxes that land on a filled cell are ringed with a proposed new position.
- The same red bands appear on every block wall elevation in the room tabs, and as red columns in the 3D.
- `cmu-marking.pdf`: the printable marking sheets, linked from that tab.

## 3.2 pre-upload audit
- Electrical progress tracking now works on GitHub Pages too: it is saved in the browser of each device (localStorage), like HVAC and Plumbing. Inside Claude it stays shared.
- `cmu-marking.pdf` is in the offline cache list.
- Home run tags sit where each run lands; CMU cell columns and light dimensions turn off when you leave their tab; layer chips are taller for touch.
- Not cleaned: the image files in the repo root duplicate the ones in `assets/` and are not referenced by the pages.

## 3.3 filled cells and openings, checked against the plan
- The filled cells were overlaid on E1, which draws them as black squares: the house cells matched; the garage cells were 3 ft 10 in too far south (wrong reference wall) and are corrected.
- Exterior windows and doors were re-placed between the jamb cells the plan draws. Moved: kitchen window +1 ft 6 in, laundry window +1 ft, garage side door +2 ft 2 in, service door +8 in, dining and bedroom 2 front windows -8 in, master WC window +6 in, bathroom 2 window -2 in. Hinged door openings use the masonry opening on the plan.
- With that, no cell crosses an opening and none had to be adjusted.

## 3.4 exterior devices and wall names
- `electrical.html` has an Exterior tab: the 24 items E1 draws on the outside face of the walls (weatherproof GFI receptacles, disconnects, meter, doorbell, wall and flood lights), each on an outside elevation of its wall with distance from both corners, to the next item and to the nearest opening. The same sheets are at the end of `cmu-marking.pdf`.
- Walls are named rear, front, garage side and master side. Sheets A5 and A6 call these the South, North, West and East elevations, which is the opposite of plan-up, so compass names were removed from the app.
- Sheet A1 (written dimensions) was checked for the front and rear walls: every window and door center in the model matches it.

## 3.5 exterior inside the room tabs, mounting heights
- No separate Exterior tab: each room tab ends with "Outside face of this room", and the CMU marking tab keeps the full outside set.
- Panels & circuits has a Mounting heights table. E1 writes 42 in. (counter GFI) and 60 in. (TV / CAT6); the meter uses the FPL standard (5 ft 6 in. preferred, 5 to 6 ft); the rest are trade standards or assumptions and can be set per job. Values are kept in the browser of each device.
- Sheet A1 also confirms the garage side door (8 ft 8 in. from the rear corner).

## 3.6 center-to-center dimensions at final positions
- Block-wall elevations, tables and plan views now show each box where it will actually go: a box that E1 draws on a filled cell is moved to the nearest spot clear of every cell and of the other boxes, and the dashed outline shows where E1 had it.
- Chains are center to center: one reference from the left corner, then box to box. A vertical chain gives the difference in height between levels; drawings carry no dimensions from the floor, and each wall states one height for its first box.
- Same treatment for the outside faces.

## 3.7 one set of positions everywhere
- The final box positions (clear of filled cells) now drive the 3D boxes, the 3D floor dimensions, the cable routes, the room tables and the marking sheets, inside and outside.
- Four boxes on room sides that are block for only part of their length were missing from the block list and are now included: 45 on the inside face, 12 outside.
- The Dimensions layer button also switches the outside-face chains.

## 3.8 kitchen window, openings audit
- The kitchen finishes follow the window where the plan puts it: sink and faucet centered under it, open shelves on each side, backsplash and interior trim cut around it. Plumbing fixture positions updated to match.
- Relocated boxes are kept out of door and window openings as well as filled cells. One box has no clear position and is flagged: the 5-gang switch on the living room rear wall, between the sliding door and the corner.
- Audit script result: no box, outside item or cabinet inside an opening.

## 3.9 as-built register
- `electrical.html`, CMU marking tab: an as-built register for the 69 penetrations (45 on the inside face of block walls, 24 on the outside face). Tap any tag to enter the built distance from the left corner, the height from the slab, a status, a note and a photo.
- The app compares built against planned: within 3 in. is Verified, more is Relocated, a built position touching a grout-filled cell is Requires review. Penetrations not on the plans can be added as ADD-n. A button colors the 3D boxes by status; Export CSV writes the whole register.
- Tape labels are room code plus the tag on the sheet (MB-R1, KIT-R3, X7) and are printed in `cmu-marking.pdf`.
- Storage is per device: measurements in localStorage, photos in IndexedDB. Photos are not in the CSV.
- This register is a field record. It does not replace the approved plans or any revision the county requires.

## 3.10 AR camera view
- `electrical.html`, CMU marking tab, button "AR camera view": live camera with the boxes, tags, distances and grout-filled cells of one block wall drawn on the picture. Tap a box to open its as-built entry.
- It is anchored by two printed sheets, `ar-markers.pdf` (LEFT and RIGHT), taped at the two ends of the wall with the bottom edge on the slab. Print at 100%: the black square must measure 7 in. The same two sheets work on every wall.
- Both sheets must be in the picture. Tested only on computer-generated images, where the error was about 1.5 in.; expect 2 to 4 in. on site. It is a visual check, not a layout tool: every mark is confirmed with a tape.
- Needs camera permission and a web address that starts with https (GitHub Pages is fine). Marker detection: js-aruco, MIT license.

- Without the sheets: "No sheets: freeze and tap 4 points" freezes the picture; tap the wall at the slab at its left end, at its right end, then a mark measured 48 in. above the slab over each of them. The boxes are drawn on the frozen picture. It does not follow the phone.

## 3.11 Headset mode (Meta Quest)
- Open the app in the headset's browser. A panel appears at the bottom left only where the browser offers WebXR: "Enter VR" on the home page and on `electrical.html`, "Enter AR on site" on `electrical.html`.
- VR: real-size walk through the model. Left stick walks, right stick turns, right trigger reads the box you point at.
- AR: the boxes, their tags, the grout-filled cells and the room outlines at real size over the real site. Pick a room and a wall before entering, then touch the two floor corners of that wall with the right controller. The panel on the left controller compares the distance between your two points with the plans. Right grip switches between boxes only and the whole model; left grip lines up again.
- The line-up is saved on the headset (persistent anchors, up to 6 rooms, the oldest is dropped). The next time AR is entered the model lines up by itself; if the headset does not recognize the place within 7 seconds it asks for the two corners again. A line-up whose check differs from the plans by more than 3 in. is not saved. Left grip erases the saved one and lines up again.
- Tested only with an emulated Quest 3 (IWER), not on a real headset. Use it in shade or indoors, standing still or with a spotter. It is a visual check; marks are confirmed with a tape.

## 3.13 Real size mode (phone)
- A "Real size" button on the home page and on `electrical.html`, `hvac.html` and `plumbing.html`. The view drops to eye height inside the model.
- Look: drag the picture, or "Move phone" to turn the view with the phone (gyroscope; iPhone asks for motion access once). "Square up" snaps the heading to the nearest wall direction, which is also how to line the view up with the real room.
- Walk: joystick at the lower left, or W A S D. On the home page walls stop you and doors let you through ("Walls: open" turns that off). The other three pages have no collision.
- Mini map at the lower right: your position and view cone. Tap the plan to jump there; tap "Map" to enlarge it.
- Layers: the page's own layer and phase buttons keep working while the mode is on.
- Readout at the top: height above the slab and distance to whatever the center ring is on, plus the distance to the left and right corners when it is on a wall of the room you are standing in. "Tape" measures between two taps. "Photo" saves or shares the current view. "Eye" cycles the eye height.
- Rooms for the map and the corner distances come from `EL_ROOMS` in the electrical data.
- Limits: the phone knows where it points, not where it is, so walking is by joystick. Distances come from the model, not from the site; every mark is confirmed with a tape.
- Tested in headless Chrome at phone size on the four pages (enter, walk, readout, tape, exit). The gyroscope, iPhone motion permission and sharing a photo could not be tested there and need a real phone.
- Source: `kf_real.js` logic is inlined at the end of each page between `KF-REAL start` and `KF-REAL end`.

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


### 3.12 Plumbing fixtures (12/27)

Toilets, vanities, showers, the freestanding tub, washer and dryer, laundry sink, both water heaters and the summer kitchen are drawn as real shapes from one shared list (`kfFixtures` inside `index.html` and `plumbing.html`). Positions were checked against sheet A2A; sizes are typical catalogue dimensions until the owner selects fixtures. The underground stubs and the Plumbing tab use the same points. Known gaps: the kitchen island and the refrigerator columns sit about 6 to 12 in. west of where A2A draws them, hose bibbs were not re-checked, and the folding counter over the washer is drawn at 41 in. because a 38.6 in. front-load washer does not fit under a 36 in. counter.
