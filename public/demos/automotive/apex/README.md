# Apex Auto photography

The photo pack has been extracted here and every file below is wired
into `src/content/demos/apex-auto.ts` / `apex-auto-inventory.ts` via
each image slot's `src`. Files resolve at
`/demos/automotive/apex/<filename>`.

## Files → where they're wired

| File | Used for |
|---|---|
| `apex-hero.jpg` | Homepage hero background (`apex-auto.ts` → `hero.image`) |
| `apex-showroom.jpg` | About section image (`apex-auto.ts` → `about.image`) |
| `bmw-330i-01.jpg` | 2022 BMW 330i gallery — front three-quarter exterior |
| `bmw-330i-02.jpg` | 2022 BMW 330i gallery — rear three-quarter exterior |
| `bmw-330i-03.jpg` | 2022 BMW 330i gallery — alternate exterior angle |
| `bmw-330i-interior.jpg` | 2022 BMW 330i gallery — interior |
| `bmw-330i-dashboard.jpg` | 2022 BMW 330i gallery — dashboard |
| `vehicle-02.jpg` | 2021 Mercedes-Benz C300 |
| `vehicle-03.jpg` | 2023 Audi Q5 |
| `vehicle-04.jpg` | 2020 Ford F-150 XLT |
| `vehicle-05.jpg` | 2022 Toyota Camry XSE |
| `vehicle-06.jpg` | 2021 Chevrolet Tahoe LT |
| `vehicle-07.jpg` | 2023 Honda Accord Sport |
| `vehicle-08.jpg` | 2019 Porsche Macan |
| `vehicle-09.jpg` | 2022 Tesla Model 3 |
| `vehicle-10.jpg` | 2021 Jeep Wrangler Unlimited Sahara |
| `vehicle-11.jpg` | 2020 Audi A4 |
| `vehicle-12.jpg` | 2022 GMC Sierra 1500 |

The BMW 330i is the one vehicle with a full 5-photo gallery — all five
should be the same physical car. Every other vehicle gets one photo,
used as both its inventory-card thumbnail and its whole detail-page
gallery.

## Replacing a file later

Overwrite the file here under the same name and it picks up automatically
— no code change needed unless the filename itself changes. To swap in a
completely different photo (a different filename), update that slot's
`src` in `apex-auto.ts` / `apex-auto-inventory.ts` to match.

## Known issues in the current pack (flagged, not fixed here)

All five `bmw-330i-*.jpg` files have a text label baked into the bottom-left
corner of the image itself (e.g. "FRONT 3/4", "INTERIOR"). These render
as-is — nothing crops or masks them. Replace those five files with
clean versions (no burned-in text) when available.

Every image in this pack is also fairly low-resolution (roughly
200–800px on the long edge). They're wired in and functional, but will
look soft when stretched across a large desktop hero or a wide vehicle
gallery. Higher-resolution versions would sharpen that up without any
code changes.
