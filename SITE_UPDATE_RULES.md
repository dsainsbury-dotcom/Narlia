# Cat Dashboard update rules

Any new cat-related input triggers a site update and publish. This includes GPX files, photos, written notes, milestones, birthdays/events, identity confirmations, corrections and other story information.

- GPX: treat every new upload as an overlapping export. Deduplicate by exact timestamp before any GPS cleaning, smoothing, distance, territory, speed, heatmap, hotspot, daily, lifetime, or infographic calculation. Existing timestamps must never be counted twice; only genuinely new timestamps are added to the lifetime history. After deduplication, apply the agreed GPS-noise filtering, rebuild Narlia's current GPS analytics/infographic/tabs, and publish.
- Photos: process for web use, add to Journey by real date/age, preserve uncertain identity until confirmed, and publish.
- Notes/text: add or update the relevant Journey story or metadata and publish.
- Video uploads are not used in the site. Journey is photo-and-story only.
- Identification: Narlia is tabby; Amara is lilac; Dante develops warmer brown/chocolate colouring. Make a first-pass guess on new kitten photos, but do not permanently assign an uncertain image without confirmation.
- Journey can include the cats and their cat daddies Darren and Jason.
- A media failure must never take down the GPS dashboard.
- Every cat-related entry triggers a rebuild/update/publish of the site, even when the entry is only a note or correction.
- Never say updated/published/done until the GitHub write is successful and the resulting repository/public site has been checked.

- Kitten weights: keep each cat's measurements separate; never invent a weighing date or calculate a trend from a single undated value. Record the date when supplied, preserve past readings and update the relevant profile page.
- Dante and Amara profiles: birth date 23 July 2026, joined 29 October 2026. Update `cat-profiles-data.js` when confirmed details change.

- The kitten profile portraits are provisionally assigned from coat colour/collar: grey/lilac/pink-collar image to Amara, warmer brown/blue-collar image to Dante. Seek confirmation if any ambiguity arises.
- Kitten Watch: do not claim a live camera or insert a fabricated YouTube URL. When supplied, configure `kittenWatch.youtubeUrl` in `cat-profiles-data.js`; use an actual YouTube video/live ID and confirm embedding works.
- Keep the Narlia GPS dashboard scripts, infographic modes, map controls, and daily/records/trends data bindings intact during kitten-only changes. Do not reinitialise or reset GPS data.

- Photo source: use the full connected Auto Photos library as the ongoing source for all three cats. The separate `Dante and Amara` album is not maintained and must not be treated as complete. Place photos of a single confirmed cat in that cat's gallery; place confirmed shared photos in each relevant gallery. Ask for identification if unclear, particularly for red/orange collars in older litter photos. Do not publish pictures of other kittens as Dante/Amara.
- Update weightDate and weights[] with the measurement date, never the screenshot upload date. Baseline: both measured 2026-10-27 at their second jabs.
- New Auto Photos uploads do not automatically appear on GitHub Pages; only promise regular checks/updates when a real scheduled workflow has been configured.

- User-confirmed identity key: Dante red collar in breeder-era photos, blue collar after adoption; Amara orange collar before adoption, pink collar after adoption. Do not infer that all cats in group photos are one of the two kittens.

- For future Auto Photos updates, scan the full library (not an album filter), deduplicate using each gallery item's `autoId`, and fetch photo bytes for stable assets in `media/` rather than embedding expiring Auto Photos signed URLs. Put shared confirmed Dante+Amara pictures in both galleries, and update the photo counts.

- **Mandatory on every app update, including GPX-only updates:** check the connected Auto Photos full library for newly synced cat images. Compare with existing `autoId` values in `cat-profiles-data.js`, import new confirmed images as stable media files, and update Narlia, Dante, and Amara galleries as appropriate. Put shared Dante+Amara photos in both kitten profiles. Use confirmed collars (Dante red before adoption/blue now; Amara orange before/pink now), ask the user if identification is uncertain, and report the full-library check in the release summary. This is a step in each requested update, not a claim of unattended automatic monitoring.

- **Narlia photo profile:** search connected Auto Photos for genuine photographs of the user's adult tabby Narlia (not product ads, screenshots, or the cream-coloured kittens). Import verified images to her separate gallery in `cat-profiles-data.js`, deduplicate by `autoId`, and preserve the approved Narlia GPS dashboard/avatar. The 13 September 2026 window-perch tabby photo is the first candidate; confirm with the user if identification is uncertain. Do not confuse her with Dante or Amara.

- GPS exclusions: read gps-exclusions.json before every GPX merge. Exclude all fixes on 2026-12-02 (vet trip with owner) from the cleaned lifetime dataset, distance, range, maps, heatmaps, records and rolling infographic, including overlapping future exports. Keep the original export privately in Google Drive. Latest included date currently 1 December 2026. Load GPS layers synchronously in date order as wired in both launchers.

- Litter maintenance: Darren confirmed on 2 January 2027 that every completed full clean and empty with full fresh-litter replacement must also record one poo-bin empty/change for that date. The tracker derives that row from completed deep-clean and full-replacement entries, deduplicating an existing same-day bin emptying. Planned work never counts as completed. Do not infer a litter quantity, liner replacement or deodorizer change that was not reported.

- KatKin Scoop: one 4.5 kg bag was used after the full clean on 2 January 2027. Use one bag as a planning allowance for future full refills, respecting the MAX line; confirm actual amounts before logging new events. Keep historic PETKIT 14.4 kg separate from the KatKin refill and top-ups.

- PETKIT air-purifying liquid refill stock: owner reported three spare 50 ml bottles after the 2 January 2027 change. Track dated confirmed stock separately from the bin freshener. Reconcile with explicit refill use or purchase; do not infer an unreported purchase or replacement.

- Water bowl maintenance: on 2 January 2027 Darren confirmed the water bowl was cleaned, pump recharged and filters changed. Keep three separate dated histories in the Litter & Water tracker. Record only confirmed work, no invented earlier dates or filter quantities; derive elapsed days and actual intervals.

- Water pump filter stock: four spare packs reported 2 January 2027 after filter changes. Track packs, not individual filters, until pack contents are confirmed.
