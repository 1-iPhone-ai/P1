# P1 test report: version 0.9.2 (December 28, 2026)

Game file: `p1.html` (3,840,375 bytes), one file that opens directly in a browser.

**No person has played this build.** All driving was done by the game's autopilot, scripted
inputs or staged finishes. The browser checks ran in headless Chromium without a graphics card
(software rendering), so nothing here says how fast or how good the game looks and feels on your
machine.

## Which build each result comes from

The game kept changing while it was checked. Each table names the build that was tested.
"0.9.0+" is the build after the first fix round, before 0.9.1. Later builds changed race control,
pit assist, snow strategy and several screens; they passed the three release suites and targeted
checks, but the longer checks below were not all repeated.

## Release suites (0.9.2)

| Check | Result |
| --- | --- |
| `check.js`: all 12 circuits build | 0 track warnings, 0 errors, 0 external requests |
| `race_e2e.js`: 20-car race from P10, P3 and P19 | each runs flag, automatic replay, done; 20 finishers, 0 duplicates |
| `smoke.js`: menu, race, replay, results in the browser | 0 errors, 0 warnings, 0 external requests |

## AI-only races (0.9.2, simulation)

All 12 circuits in all 5 classes: 60 races, 20 cars, 3 laps, 4 cars told to pit.

- 60 of 60 races finished with all 20 cars classified.
- All 240 forced pit stops were served. No stuck cars.
- 161 car contacts, none hard. 3 "caused a collision" penalties, in 2 races (Desert Crown Touring
  Cup, Neon District Endurance Prototype). The same two races had them in 0.9.0.

## Automatic finish replay

| Scenario | Build | Result |
| --- | --- | --- |
| Player finishes in every position P1 to P20 | 0.9.0+ | pass: one replay each, on the player (P1, P5, P11, P20 also viewed) |
| Leader finishes while the player still drives, one lap down | 0.9.0+ | pass: controls stay live until the player's own finish |
| 0.038 s gap, then a penalty demotion | 0.9.0+ | pass: replay shows the on-track gap, results show the adjusted place and reason |
| Same-tick crossings, lapped car beside the player | 0.9.0+ | pass: order follows timing; lapped car not called a photo finish |
| Timed multiclass, wet night, pit-lane finish | 0.9.0+ | pass |
| Retirement, invalid lap, reverse, rewind, qualifying | 0.9.0+ | pass: no false finish |
| Skip, watch, scrub, replay twice, reload | 0.9.0+ | pass: same classification, points, rewards and next round |
| Controller held at the line or unplugged | 0.9.0+ | pass with a simulated gamepad (no physical controller) |
| Full storage, empty gallery, short race, ten restarts | 0.9.0+ | pass: no growth in clips or listeners, no duplicate results |

### Midfield duel and solo last place (0.9.2)

Both finishes were staged with the game's developer stage and replayed by the normal finish code.
See [finish-stills.jpg](finish-stills.jpg).

| Case | Start | Finish and order | Margin | On screen | Memory |
| --- | --- | --- | --- | --- | --- |
| Midfield duel | P10 | P11 of 20: #77 Ada Cerin just ahead, #82 Lumi Saar 1.661 s behind | 0.011 s | 10.3 s (7.1 s of race time, slow motion and a hold at the line) | 45 MB JavaScript heap while playing; 0.51 MB replay data |
| Solo last place | P10 | P20 of 20: #45 Luca Arden 2.832 s ahead | no car close | 8.5 s | 63 MB heap while playing; 0.84 MB replay data |

## Career, saves and offline use

| Check | Build | Result |
| --- | --- | --- |
| Full 20-round career through both endings, with save and reload between sessions | 0.9.0 (simulation) | pass: rewards paid once |
| A new career visits all 12 circuits; an 0.8.1 career keeps its calendar | 0.9.0 (simulation) | pass |
| Safety car, virtual safety car, red flag with two restarts, retirements and failures | 0.9.0 (simulation) | pass |
| False start, penalty that changes a podium, late penalty, mandatory stop, wet exemption, qualifying expiry, pit entry across the line, reverse crossing, rewind abuse, dead heat | 0.9.0 (simulation) | pass |
| Two rematches in a row, watched race gives no rewards, no duplicate payouts, tied championship | 0.9.0 (simulation) | pass |
| New career: license test, first weekend, on to round 2, through the real menus | 0.9.1 (browser) | pass (rounds 1 and 2 only) |
| Upgrade a 0.9.0 and a 0.8.1 profile in place | 0.9.1 (browser) | pass: career, settings and clips kept; a suspended session restarts from its beginning |
| `file://` with the network off: race, career, quit, reopen, Continue, export, import from a renamed copy | 0.9.0+ and 0.9.1 (browser) | pass: gallery reopens after a browser restart, 0 external requests, 0 errors |
| Damaged or edited save files; storage full | 0.9.0+ and 0.9.1 | pass: refused with nothing changed; stated on screen |
| Menus at 1280x720 and 1920x1080 | 0.9.0+ and 0.9.1 | pass: nothing cut off or off screen |

## Lighting, weather and Riviera Sunday (0.9.1, screenshots unless stated)

| Check | Result |
| --- | --- |
| Night laps: braking boards, pit entry and exit, grid box, run-off on all 12 circuits without headlights | pass (still pictures, not laps at speed) |
| Rain and snow switched off stay off; visual-only rain or snow gives identical results; graphics presets do not change physics | pass (0.9.0+, simulation) |
| Riviera yacht decks with people, moving water, day and night, solo P20 finish | pass, except that the marina was not seen inside a saved replay |
| Crowd setting low against high, same seed, wet night | identical result (winner 195.9786 s) |
| Wipers, visor, tunnel shelter, night pit stop, AI tire changes, career with precipitation off | pass; light changing during a long pit stop not observed |
| Same car at noon, sunset, dry night, wet night | four distinct looks; noon tire shadows and tunnel exposure not confirmed |
| Big screen at Riviera does not show itself | checked by code and render counters, not by eye |

## Performance (software rendering only, build 0.9.0+)

Machine: cloud container, 4 cores of an Intel Xeon at 2.6 GHz, headless Chromium 159, no graphics card. 20 cars, 1280x720.

| Scene | Quality | Median / 95th percentile frame time | Draw calls | Triangles |
| --- | --- | --- | --- | --- |
| Crowded start | Balanced | 867 / 995 ms | 387 | 1.41 M |
| Crowded start | High | 1082 / 1202 ms | 406 | 1.60 M |
| Wet night | Balanced | 750 / 913 ms | 382 | 1.43 M |
| Wet night | High | 1039 / 1192 ms | 581 | 2.23 M |

These frame times come from drawing on the processor and do **not** predict real graphics
hardware. The 60 FPS target at 1080p is unmeasured. The simulation alone costs about 2.9 ms per
60 Hz frame with 20 cars. The first load took 9 to 17 s here, with one long pause.

## Not checked

- Frame rate and appearance on a real graphics card.
- A physical DualSense or other gamepad, a wheel or touch.
- Sound: no recordings were supplied, so the game is silent and shows captions.
- Firefox and Safari; your system's own file dialogs.
- A person driving a full race, or a feel for the handling and the AI.

## Known limitations

- Rival cars gain little by overtaking.
- The simulation creates about 125 KiB of temporary memory per frame, which can cause hitches.
- A race scene takes about 3 s to build in one step, and the first frame is slow.
- Practice and qualifying cannot be ended early.
- Winter-tire calls are estimates: Formula Junior cars can stop for winters when snow is about to
  stop falling, and GT cars can stop a lap early on some circuits.
- In heavy snow, a rival on winter tires handing a place back to a car on slicks can still be
  penalized, or touch it.
- With pit lane assist on, full steering lock inside a bend before the pit lane takes the car back
  only after the bend (up to about 4 s).
- Crew figures blink when cars pass; rain drops look uniform; a lamp post crosses the opening TV
  shot of a watched race; at 640x360 the replay bar covers part of the finish caption.
- Engine and cooling wear carries over only in long formats with mechanical failures on.

## Outstanding work

1. Drive a race on real graphics hardware with a controller and record frame times.
2. Add sound effects if cleared recordings are supplied.
3. Make rival overtaking count for more, and cut the per-frame memory use.
