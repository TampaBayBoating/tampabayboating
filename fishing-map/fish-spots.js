/* Fishing spot data for the standalone Fishing Map page.
   Extracted verbatim from the FISH_SPOTS array in the Dec 28, 2026 fishing-map preview
   (~/workspace/tampa-bay-boating/preview/fishing-map/index.html), which carries the 35 live
   inshore/bay spots plus the verified Gulf reef additions logged in that preview's build-notes.md.
   Borden Reef is EXCLUDED (flagged in build-notes.md: its second source republishes the FWC
   database, so it is not independently verified). cat: "inshore" = the original 35, "reef" = the 15 Gulf reefs.
   spear/spearWhy (added Dec 29, 2026): per-spot spearfishing determination under
   Fla. Admin. Code 68B-20.003(2) and FWC's spearing rules, applied to each spot's
   verified setting (see hidden_files/fishing-map-spearfishing-report-2026-12-29.md).
   Spots with no solid determination carry no spear field and show no line. */
window.FISH_SPOTS = [
 {
  "name": "Alafia River Mouth — Williams Park",
  "lat": 27.859416,
  "lng": -82.384663,
  "station": "8726614",
  "slabel": "Alafia River · Riverview",
  "species": [
   {
    "n": "Snook",
    "side": "salt",
    "slug": "snook"
   },
   {
    "n": "Redfish",
    "side": "salt",
    "slug": "redfish"
   }
  ],
  "bait": "Live sardines / greenbacks up under the mangroves, fresh cut bait, or a gold spoon across the flats.",
  "note": "Mangrove shorelines and creek mouths on the lower river — the Bait & Rods guide names the Alafia River mouth for snook & reds. Marker at the Williams Park ramp.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Hillsborough River — Lowry Park",
  "lat": 28.012589,
  "lng": -82.464422,
  "station": "8726674",
  "slabel": "East Bay / Tampa Bay",
  "species": [
   {
    "n": "Largemouth Bass",
    "side": "fresh",
    "slug": "bass"
   },
   {
    "n": "Bluegill",
    "side": "fresh",
    "slug": "bluegill"
   }
  ],
  "bait": "Live shiners under a bobber for bass — the #1 Florida bass bait. Red worms or crickets for bluegill.",
  "note": "The freshwater Hillsborough at the Lowry Park ramp — fish the shade, docks and fallen trees.",
  "cat": "inshore",
  "spear": "no",
  "spearWhy": "spearfishing is prohibited in freshwater"
 },
 {
  "name": "Little Manatee River Mouth — Shell Point",
  "lat": 27.718167,
  "lng": -82.479063,
  "station": "8726436",
  "slabel": "Little Manatee River · Ruskin",
  "species": [
   {
    "n": "Snook",
    "side": "salt",
    "slug": "snook"
   },
   {
    "n": "Redfish",
    "side": "salt",
    "slug": "redfish"
   }
  ],
  "bait": "Live sardines, pinfish or shrimp around the mouth and mangrove points.",
  "note": "Where the Little Manatee meets the bay — mangrove points, creek mouths and oyster bars. Marker at Shell Point Marina.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Skyway Fishing Piers",
  "lat": 27.60013,
  "lng": -82.643432,
  "station": "8726347",
  "slabel": "Egmont Key",
  "species": [
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Tarpon",
    "side": "salt",
    "slug": "tarpon"
   }
  ],
  "bait": "Small live shrimp or fiddler crab tight to the pilings for sheepshead; live pinfish are sold right on the pier.",
  "note": "The old Skyway spans are now fishing piers — billed as the world’s longest fishing pier, open around the clock.",
  "cat": "inshore",
  "spear": "no",
  "spearWhy": "the spot is the fishing pier itself"
 },
 {
  "name": "John’s Pass",
  "lat": 27.77985,
  "lng": -82.783734,
  "station": "8726486",
  "slabel": "Gulfport · Boca Ciega Bay",
  "species": [
   {
    "n": "Spanish Mackerel",
    "side": "salt",
    "slug": "spanish"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   }
  ],
  "bait": "Live sardines / whitebait while the bait schools hold in the pass.",
  "note": "Swift tidal current pours through the pass — fish the moving water, and mind the shoals at the corners.",
  "cat": "inshore"
 },
 {
  "name": "Weedon Island",
  "lat": 27.849,
  "lng": -82.613,
  "station": "8726520",
  "slabel": "St. Petersburg",
  "species": [
   {
    "n": "Redfish",
    "side": "salt",
    "slug": "redfish"
   },
   {
    "n": "Spotted Seatrout",
    "side": "salt",
    "slug": "seatrout"
   }
  ],
  "bait": "Live sardines or fresh cut bait for reds on the shorelines; soft-plastic jigs or live shrimp under a popping cork for trout over the flats.",
  "note": "Grass flats, mangrove shorelines and oyster bars — the Daily Report’s most-named water.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Cockroach Bay",
  "lat": 27.679715,
  "lng": -82.519732,
  "station": "8726425",
  "slabel": "Cockroach Bay · Apollo Beach",
  "species": [
   {
    "n": "Redfish",
    "side": "salt",
    "slug": "redfish"
   },
   {
    "n": "Snook",
    "side": "salt",
    "slug": "snook"
   }
  ],
  "bait": "Live sardines / greenbacks or fresh cut bait along the mangrove edges and creek mouths.",
  "note": "Grass flats and mangrove edges where the creeks meet the bay — work it on a rising tide and go slow over the flats.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Fort De Soto",
  "lat": 27.648068,
  "lng": -82.715863,
  "station": "8726347",
  "slabel": "Egmont Key",
  "species": [
   {
    "n": "Redfish",
    "side": "salt",
    "slug": "redfish"
   },
   {
    "n": "Spotted Seatrout",
    "side": "salt",
    "slug": "seatrout"
   }
  ],
  "bait": "Soft-plastic jigs or live shrimp under a popping cork for trout in the potholes; live sardines or cut bait for reds.",
  "note": "Grass flats and potholes out front, plus the park’s fishing piers by Bunces Pass.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Gandy Bridge",
  "lat": 27.892153,
  "lng": -82.533037,
  "station": "8726738",
  "slabel": "Safety Harbor · Old Tampa Bay",
  "species": [
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   }
  ],
  "bait": "Small live shrimp or fiddler crab, dropped tight to the bridge pilings.",
  "note": "Bridge pilings over Old Tampa Bay. Marker at the Gandy Boat Ramp, at the bridge’s Tampa end.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Egmont Key",
  "lat": 27.58692,
  "lng": -82.759201,
  "station": "8726347",
  "slabel": "Egmont Key",
  "species": [
   {
    "n": "King Mackerel",
    "side": "salt",
    "slug": "king"
   },
   {
    "n": "Cobia",
    "side": "salt",
    "slug": "cobia"
   },
   {
    "n": "Tarpon",
    "side": "salt",
    "slug": "tarpon"
   }
  ],
  "bait": "Live sardines / whitebait. Cobia cruise under rays, buoys and floating structure — keep a rod ready.",
  "note": "Run offshore of the island for kings, cobia & tarpon (Bait & Rods guide). Boat access only.",
  "cat": "inshore"
 },
 {
  "name": "Pass-a-Grille",
  "lat": 27.6906,
  "lng": -82.7315,
  "station": "8726486",
  "slabel": "Gulfport · Boca Ciega Bay",
  "species": [
   {
    "n": "Spanish Mackerel",
    "side": "salt",
    "slug": "spanish"
   }
  ],
  "bait": "Live sardines / whitebait while bait schools hold in the channel.",
  "note": "The dredged run behind Pass-a-Grille — skinny flats press in on both sides, so hold the markers.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Clearwater Pass",
  "lat": 27.9685,
  "lng": -82.84,
  "station": "8726724",
  "slabel": "Clearwater Beach",
  "species": [
   {
    "n": "Spanish Mackerel",
    "side": "salt",
    "slug": "spanish"
   }
  ],
  "bait": "Live sardines / whitebait while bait schools hold in the pass.",
  "note": "A busy dredged entrance — stay in the marked channel and fish the moving water at the edges.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Dunedin Causeway",
  "lat": 28.06,
  "lng": -82.8,
  "station": "8726724",
  "slabel": "Clearwater Beach",
  "species": [
   {
    "n": "Spotted Seatrout",
    "side": "salt",
    "slug": "seatrout"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   }
  ],
  "bait": "Live shrimp under a popping cork over the flats; small live shrimp by the causeway pilings for sheepshead.",
  "note": "Shallow sandbar flats and causeway pilings on the way out to Honeymoon Island.",
  "cat": "inshore"
 },
 {
  "name": "Anclote River Mouth",
  "lat": 28.172362,
  "lng": -82.786264,
  "station": "8726724",
  "slabel": "Clearwater Beach",
  "species": [
   {
    "n": "Snook",
    "side": "salt",
    "slug": "snook"
   },
   {
    "n": "Redfish",
    "side": "salt",
    "slug": "redfish"
   }
  ],
  "bait": "Live sardines, pinfish or shrimp at the mouth and along the mangrove shorelines.",
  "note": "The Anclote River mouth at Anclote Village Marina — mangrove shorelines and docks upriver.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Terra Ceia Bay",
  "lat": 27.556,
  "lng": -82.592,
  "station": "8726247",
  "slabel": "Manatee River · Palmetto",
  "species": [
   {
    "n": "Redfish",
    "side": "salt",
    "slug": "redfish"
   },
   {
    "n": "Snook",
    "side": "salt",
    "slug": "snook"
   }
  ],
  "bait": "Live sardines / greenbacks or fresh cut bait along the mangrove shorelines and creek mouths.",
  "note": "A quiet, shallow bay off the Manatee River — aquatic preserve water, all mangrove edges and creeks.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Courtney Campbell Reef",
  "lat": 27.9635,
  "lng": -82.614333,
  "station": "8726738",
  "slabel": "Safety Harbor · Old Tampa Bay",
  "species": [
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   },
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Snook",
    "side": "salt",
    "slug": "snook"
   }
  ],
  "bait": "Live shrimp or small whitebait fished tight to the pilings for sheepshead and snapper; a live pinfish on the bottom is the gag bait.",
  "note": "Concrete piling field (about 200 x 400 yards) in 16 feet of water just south of the Courtney Campbell Causeway on the Tampa side of Old Tampa Bay.",
  "cat": "inshore"
 },
 {
  "name": "Howard Frankland Reef",
  "lat": 27.911667,
  "lng": -82.554167,
  "station": "8726674",
  "slabel": "East Bay / Tampa Bay",
  "species": [
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   },
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Snook",
    "side": "salt",
    "slug": "snook"
   }
  ],
  "bait": "Live shrimp and cut bait on the bottom for snapper and sheepshead; free-line a live sardine for cruising snook in summer.",
  "note": "Bridge rubble and pilings in 16 feet of water between the Howard Frankland and Gandy bridges in Old Tampa Bay.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Ballast Point Pier Reef",
  "lat": 27.889333,
  "lng": -82.48,
  "station": "8726674",
  "slabel": "East Bay / Tampa Bay",
  "species": [
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Snook",
    "side": "salt",
    "slug": "snook"
   },
   {
    "n": "Flounder",
    "side": "salt",
    "slug": "flounder"
   }
  ],
  "bait": "Fiddler crabs and shrimp dropped straight down the pier pilings for sheepshead; small jigs and live shrimp for snapper.",
  "note": "Concrete pilings, slabs and culverts around the Ballast Point fishing pier in about 8 feet of water, partly exposed at low tide; fishable from the pier.",
  "cat": "inshore",
  "spear": "no",
  "spearWhy": "the reef rings the Ballast Point fishing pier"
 },
 {
  "name": "Ted Adams Reef",
  "lat": 27.860833,
  "lng": -82.563167,
  "station": "8726674",
  "slabel": "East Bay / Tampa Bay",
  "species": [
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   },
   {
    "n": "Tarpon",
    "side": "salt",
    "slug": "tarpon"
   }
  ],
  "bait": "Live pinfish or threadfins over the barges for gags; shrimp and cut bait for snapper and sheepshead.",
  "note": "Four steel barges plus bridge rubble and pilings (the old Port Tampa Reef site) in about 24 feet of water west of Port Tampa.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Picnic Island Pier Reef",
  "lat": 27.856833,
  "lng": -82.5545,
  "station": "8726674",
  "slabel": "East Bay / Tampa Bay",
  "species": [
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Snook",
    "side": "salt",
    "slug": "snook"
   },
   {
    "n": "Flounder",
    "side": "salt",
    "slug": "flounder"
   }
  ],
  "bait": "Shrimp and fiddler crabs around the pyramid modules for sheepshead; live shrimp under a float for snapper and snook.",
  "note": "Concrete pyramid modules placed about 75 feet off the end of the Picnic Island fishing pier in 16 feet of water; reachable from the pier and by boat.",
  "cat": "inshore"
 },
 {
  "name": "Picnic Island Reef",
  "lat": 27.832783,
  "lng": -82.5601,
  "station": "8726674",
  "slabel": "East Bay / Tampa Bay",
  "species": [
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Lane Snapper",
    "side": "salt",
    "slug": "lane"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   }
  ],
  "bait": "Live pinfish and cut bait on the bottom for grouper; shrimp and small jigs for snapper and sheepshead.",
  "note": "About 830 cubic yards of concrete culverts and fittings in 26 feet of water south of Picnic Island in Hillsborough Bay, an FWC-recorded site separate from the pier reef.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Bahia Beach Reef",
  "lat": 27.748167,
  "lng": -82.515333,
  "station": "8726425",
  "slabel": "Cockroach Bay · Apollo Beach",
  "species": [
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   },
   {
    "n": "Spanish Mackerel",
    "side": "salt",
    "slug": "spanish"
   }
  ],
  "bait": "Live pinfish for gags, shrimp and cut bait for snapper and sheepshead; free-line or troll sardines for spanish mackerel in spring and fall.",
  "note": "Large permitted reef area (about 200 x 400 yards) of concrete pyramids, bridge decking and pilings in roughly 19 to 24 feet of water off Bahia Beach near Ruskin.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Port Manatee Reef (Glenn Lockwood Reef)",
  "lat": 27.663167,
  "lng": -82.579,
  "station": "8726247",
  "slabel": "Manatee River · Palmetto",
  "species": [
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   },
   {
    "n": "Cobia",
    "side": "salt",
    "slug": "cobia"
   }
  ],
  "bait": "Live pinfish or sardines for gags and cobia; shrimp and cut bait on the bottom for snapper and sheepshead.",
  "note": "Bridge spans, decking and concrete culverts in about 19 to 21 feet of water, roughly 1.5 nautical miles northwest of Port Manatee; EPC now charts the site as Glenn Lockwood Reef.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Egmont Key Reef",
  "lat": 27.583333,
  "lng": -82.743333,
  "station": "8726347",
  "slabel": "Egmont Key",
  "species": [
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Spanish Mackerel",
    "side": "salt",
    "slug": "spanish"
   },
   {
    "n": "King Mackerel",
    "side": "salt",
    "slug": "king"
   }
  ],
  "bait": "Live sardines and threadfins for snapper and passing kingfish; shrimp and cut bait on the bottom for sheepshead and grouper.",
  "note": "Twenty-two large concrete pyramids plus bridge spans and pier pile cutoffs in about 18 to 23 feet of water by the Egmont Channel at the mouth of Tampa Bay; expect strong tidal current.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Bulkhead Reef",
  "lat": 27.55345,
  "lng": -82.706133,
  "station": "8726347",
  "slabel": "Egmont Key",
  "species": [
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   },
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Snook",
    "side": "salt",
    "slug": "snook"
   }
  ],
  "bait": "Live shrimp and small whitebait for snapper and sheepshead; a live pinfish on the bottom for gags.",
  "note": "Eighty-five concrete Reef Ball modules in 15 feet of water inside the bay near the Bulkhead flat off Terra Ceia.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Southeast Tampa Bay Reef",
  "lat": 27.548617,
  "lng": -82.671517,
  "station": "8726347",
  "slabel": "Egmont Key",
  "species": [
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   },
   {
    "n": "Snook",
    "side": "salt",
    "slug": "snook"
   },
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   }
  ],
  "bait": "Live shrimp under a popping cork or on the bottom for snapper, sheepshead and snook around the reef balls.",
  "note": "Eighty-one concrete Reef Ball modules in 14 feet of water in southeast Tampa Bay off the Manatee County shoreline.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Emerson Point Reef",
  "lat": 27.5306,
  "lng": -82.646117,
  "station": "8726247",
  "slabel": "Manatee River · Palmetto",
  "species": [
   {
    "n": "Snook",
    "side": "salt",
    "slug": "snook"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Redfish",
    "side": "salt",
    "slug": "redfish"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   }
  ],
  "bait": "Live shrimp and whitebait for snook and snapper; cut bait and shrimp on the bottom for redfish and sheepshead.",
  "note": "Eighty-one concrete Reef Ball modules in roughly 10 to 16 feet of water just off Emerson Point at the mouth of the Manatee River.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Skyway Bridge Rock Piles & Old Bridge Rubble",
  "lat": 27.621222,
  "lng": -82.65687,
  "station": "8726347",
  "slabel": "Egmont Key",
  "species": [
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   },
   {
    "n": "King Mackerel",
    "side": "salt",
    "slug": "king"
   }
  ],
  "bait": "Live pinfish or shrimp over the channel-edge rocks for gag and snapper; fiddler crabs tight to the rubble for sheepshead. Anchoring is not allowed in the channel — drift or hold with a trolling motor.",
  "note": "Rock piles line the north edge of the ship channel by the main span, and rubble from the collapsed 1980 span lies just west of the bridge — both hold fish year-round.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Egmont Channel Ledges",
  "lat": 27.6043,
  "lng": -82.7603,
  "station": "8726347",
  "slabel": "Egmont Key",
  "species": [
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Red Grouper",
    "side": "salt",
    "slug": "redgrouper"
   },
   {
    "n": "King Mackerel",
    "side": "salt",
    "slug": "king"
   },
   {
    "n": "Spanish Mackerel",
    "side": "salt",
    "slug": "spanish"
   }
  ],
  "bait": "Anchor on the rocky channel edge (never in the channel) and bottom-fish frozen Spanish sardines or live pinfish on heavy leader for gag; troll the edges in spring and fall for kings.",
  "note": "The deep shipping channel at the bay entrance is cut through rock — its ledges drop about 20 feet with undercuts and rubble that hold grouper.",
  "cat": "inshore"
 },
 {
  "name": "Gandy Bridge Rock Piles",
  "lat": 27.8792,
  "lng": -82.5805,
  "station": "8726520",
  "slabel": "St. Petersburg",
  "species": [
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Snook",
    "side": "salt",
    "slug": "snook"
   }
  ],
  "bait": "Fiddler crabs or small live shrimp dropped tight to the rocks and pilings for sheepshead and snapper; live greenbacks along the shadow line for snook.",
  "note": "Rock piles sit on the edge of the channel on the south side of the bridge at the St. Pete end, in roughly 12–30 feet of water.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Howard Frankland Bridge Rock Jetties",
  "lat": 27.926935,
  "lng": -82.58755,
  "station": "8726738",
  "slabel": "Safety Harbor · Old Tampa Bay",
  "species": [
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Snook",
    "side": "salt",
    "slug": "snook"
   }
  ],
  "bait": "Small live shrimp or fiddler crabs tight to the jetties and pilings for sheepshead and snapper; free-line a greenback along the rocks at dawn for snook.",
  "note": "Rock jetties line the Tampa-side causeway of the Howard Frankland, with bridge structure in about 12–18 feet of water.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Courtney Campbell Causeway Rocks",
  "lat": 27.972654,
  "lng": -82.609192,
  "station": "8726738",
  "slabel": "Safety Harbor · Old Tampa Bay",
  "species": [
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   },
   {
    "n": "Tarpon",
    "side": "salt",
    "slug": "tarpon"
   },
   {
    "n": "Snook",
    "side": "salt",
    "slug": "snook"
   }
  ],
  "bait": "Live shrimp or fiddler crabs against the rocks and pilings for snapper and sheepshead; live pinfish or a soft plastic along the bridge shadow line for snook and summer tarpon.",
  "note": "Miles of riprap rock line both sides of the causeway across Old Tampa Bay, with the main bridge span at the Tampa end.",
  "cat": "inshore"
 },
 {
  "name": "Big Bend Power Plant Outflow (TECO)",
  "lat": 27.793118,
  "lng": -82.402007,
  "station": "8726425",
  "slabel": "Cockroach Bay · Apollo Beach",
  "species": [
   {
    "n": "Cobia",
    "side": "salt",
    "slug": "cobia"
   },
   {
    "n": "Snook",
    "side": "salt",
    "slug": "snook"
   },
   {
    "n": "Tarpon",
    "side": "salt",
    "slug": "tarpon"
   }
  ],
  "bait": "In winter, sight-cast live shrimp, jigs or live pinfish to cobia cruising the warm-water outflow; snook and tarpon stack along the discharge edges.",
  "note": "The Big Bend power station's warm-water discharge canal at Apollo Beach draws cobia, snook and tarpon in winter — the marked manatee sanctuary at the outflow is closed to boats in winter, so fish the canal mouth and edges outside it.",
  "cat": "inshore"
 },
 {
  "name": "Albert Whitted Airport Rock Wall",
  "lat": 27.7641,
  "lng": -82.622,
  "station": "8726520",
  "slabel": "St. Petersburg",
  "species": [
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   },
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   }
  ],
  "bait": "Live shrimp free-lined or on a light jig tight to the rock wall for snapper and sheepshead; most gags here run short, so handle and release with care.",
  "note": "The rock wall and rock piles along the bay side of Albert Whitted Airport in downtown St. Pete hold snapper, sheepshead and small gags.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Cut C Channel Range Tower",
  "lat": 27.78655,
  "lng": -82.450733,
  "station": "8726425",
  "slabel": "Cockroach Bay · Apollo Beach",
  "species": [
   {
    "n": "Spanish Mackerel",
    "side": "salt",
    "slug": "spanish"
   },
   {
    "n": "King Mackerel",
    "side": "salt",
    "slug": "king"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Cobia",
    "side": "salt",
    "slug": "cobia"
   }
  ],
  "bait": "When bait schools gather at the tower, free-line live sardines or cast spoons for Spanish and kings; drop shrimp or small pinfish to the base for mangrove snapper, and keep a cobia rod ready.",
  "note": "The Cut C Channel south rear range tower is one of the ship channel's big in-bay range towers anglers fish for mackerel and snapper on the run from Apollo Beach to the Skyway.",
  "cat": "inshore",
  "spear": "yes"
 },
 {
  "name": "Veterans Reef",
  "lat": 28.05,
  "lng": -83.0125,
  "station": "8726724",
  "slabel": "Clearwater Beach",
  "species": [
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "King Mackerel",
    "side": "salt",
    "slug": "king"
   }
  ],
  "bait": "Live pinfish or sardines over the barges for gag and snapper; troll the edges in spring and fall for kings.",
  "note": "Three barges and veterans memorial plaques in about 45 feet of water off Clearwater — a Pinellas County reef. The Circle of Heroes statues were placed on this reef site in 2019.",
  "cat": "reef",
  "spear": "yes"
 },
 {
  "name": "Rube Allyn Reef",
  "lat": 27.933683,
  "lng": -83.025233,
  "station": "8726724",
  "slabel": "Clearwater Beach",
  "species": [
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "King Mackerel",
    "side": "salt",
    "slug": "king"
   }
  ],
  "bait": "Live pinfish on the bottom for gag; shrimp and cut bait for snapper over the rubble.",
  "note": "Barges, culverts, slabs and bridge rubble spread over a large site in about 42 to 50 feet of water off Clearwater — county reef material has been added here since 1982.",
  "cat": "reef",
  "spear": "yes"
 },
 {
  "name": "Indian Shores Reef",
  "lat": 27.8629,
  "lng": -83.02875,
  "station": "8726486",
  "slabel": "Gulfport · Boca Ciega Bay",
  "species": [
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   }
  ],
  "bait": "Live pinfish or cut bait on the bottom over the rubble; shrimp tight to the structure for snapper and sheepshead.",
  "note": "John’s Pass bridge rubble, reef-ball clusters and a WWII Navy landing craft in about 45 feet of water off Indian Shores.",
  "cat": "reef",
  "spear": "yes"
 },
 {
  "name": "South County Reef",
  "lat": 27.722917,
  "lng": -82.974167,
  "station": "8726347",
  "slabel": "Egmont Key",
  "species": [
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Cobia",
    "side": "salt",
    "slug": "cobia"
   }
  ],
  "bait": "Live pinfish or sardines over the wreck for gag and cobia; shrimp and cut bait on the bottom for snapper.",
  "note": "The 80-foot tug “Orange” in about 45 feet of water off St. Pete Beach — FWC lists this site as Pinellas South Reef.",
  "cat": "reef",
  "spear": "yes"
 },
 {
  "name": "St. Pete Beach Reef",
  "lat": 27.676667,
  "lng": -82.8625,
  "station": "8726347",
  "slabel": "Egmont Key",
  "species": [
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   },
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   }
  ],
  "bait": "Shrimp and cut bait tight to the structure for snapper and sheepshead; a live pinfish on the bottom for gag.",
  "note": "A 200-foot barge, M-60 Army tanks and bridge material in about 25 feet of water just off St. Pete Beach.",
  "cat": "reef",
  "spear": "yes"
 },
 {
  "name": "Treasure Island II Reef",
  "lat": 27.69585,
  "lng": -83.292617,
  "station": "8726347",
  "slabel": "Egmont Key",
  "species": [
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Red Grouper",
    "side": "salt",
    "slug": "redgrouper"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   }
  ],
  "bait": "Live pinfish or sardines on heavy leader over the wrecks for grouper; cut bait for snapper.",
  "note": "Steel trawlers and shrimp boats plus Goliath reef-ball clusters in about 100 feet of water off Treasure Island — the deepest Pinellas County reef in this set.",
  "cat": "reef",
  "spear": "yes"
 },
 {
  "name": "Pinellas #2 — Blackthorn & Sheridan",
  "lat": 27.876883,
  "lng": -83.18735,
  "station": "8726724",
  "slabel": "Clearwater Beach",
  "species": [
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "King Mackerel",
    "side": "salt",
    "slug": "king"
   }
  ],
  "bait": "Live pinfish or sardines over the wrecks for gag; troll the area in spring and fall for kings.",
  "note": "The 180-foot Coast Guard cutter Blackthorn (lost in the 1980 collision by the Skyway) and the 180-foot tug Sheridan lie on the same county reef site in about 80 feet of water off Clearwater.",
  "cat": "reef",
  "spear": "yes"
 },
 {
  "name": "Clearwater Reef",
  "lat": 28.014167,
  "lng": -82.892083,
  "station": "8726724",
  "slabel": "Clearwater Beach",
  "species": [
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   }
  ],
  "bait": "Live pinfish or cut bait on the bottom for gag; shrimp around the culvert piles for snapper and sheepshead.",
  "note": "A sunken barge and concrete culvert piles in about 30 feet of water off Clearwater Beach — FWC records placements here from 1974 to 1999.",
  "cat": "reef",
  "spear": "yes"
 },
 {
  "name": "Dunedin Reef",
  "lat": 28.0555,
  "lng": -82.909333,
  "station": "8726724",
  "slabel": "Clearwater Beach",
  "species": [
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   }
  ],
  "bait": "Shrimp and cut bait around the pyramids and culverts for snapper and sheepshead; live pinfish for gag.",
  "note": "Concrete culverts and high-profile pyramid structures in about 25 to 30 feet of water off Dunedin.",
  "cat": "reef",
  "spear": "yes"
 },
 {
  "name": "Tarpon Springs Reef",
  "lat": 28.139683,
  "lng": -82.930783,
  "station": "8726724",
  "slabel": "Clearwater Beach",
  "species": [
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   }
  ],
  "bait": "Shrimp and cut bait on the bottom over the concrete for snapper and sheepshead; live pinfish for gag.",
  "note": "Concrete reef material in about 26 feet of water off Tarpon Springs, placed in the 1980s.",
  "cat": "reef",
  "spear": "yes"
 },
 {
  "name": "King’s Reef",
  "lat": 27.6558,
  "lng": -82.844,
  "station": "8726347",
  "slabel": "Egmont Key",
  "species": [
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   },
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   }
  ],
  "bait": "Shrimp and cut bait tight to the concrete for snapper and sheepshead; live pinfish on the bottom for gag.",
  "note": "Secondary-use concrete placed in 2023 in about 27 feet of water off Fort De Soto and Pass-a-Grille — the newest Pinellas County reef area, built with FWC funding.",
  "cat": "reef",
  "spear": "yes"
 },
 {
  "name": "One Mile Reef",
  "lat": 27.4895,
  "lng": -82.734667,
  "station": "8726247",
  "slabel": "Manatee River · Palmetto",
  "species": [
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   },
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   }
  ],
  "bait": "Shrimp and cut bait around the reef balls for snapper and sheepshead; live pinfish for gag.",
  "note": "Reef Ball modules and bridge material about a mile and a half off Bradenton Beach in about 20 feet of water — a Manatee County reef.",
  "cat": "reef",
  "spear": "yes"
 },
 {
  "name": "Three Mile North Reef",
  "lat": 27.4984,
  "lng": -82.782433,
  "station": "8726247",
  "slabel": "Manatee River · Palmetto",
  "species": [
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   }
  ],
  "bait": "Live pinfish or cut bait on the bottom over the spans for gag; shrimp for snapper and sheepshead.",
  "note": "Bridge spans and rubble in about 30 feet of water off Anna Maria Island — a Manatee County reef.",
  "cat": "reef",
  "spear": "yes"
 },
 {
  "name": "Three Mile South Reef",
  "lat": 27.444167,
  "lng": -82.7475,
  "station": "8726247",
  "slabel": "Manatee River · Palmetto",
  "species": [
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   },
   {
    "n": "Sheepshead",
    "side": "salt",
    "slug": "sheepshead"
   }
  ],
  "bait": "Live pinfish or cut bait on the bottom for gag; shrimp around the reef balls for snapper.",
  "note": "Pilings, culverts, panels and reef balls in about 30 feet of water west of Longboat Pass — a Manatee County reef.",
  "cat": "reef",
  "spear": "yes"
 },
 {
  "name": "Seven Mile North Reef",
  "lat": 27.539,
  "lng": -82.877883,
  "station": "8726247",
  "slabel": "Manatee River · Palmetto",
  "species": [
   {
    "n": "Gag Grouper",
    "side": "salt",
    "slug": "gag"
   },
   {
    "n": "Red Grouper",
    "side": "salt",
    "slug": "redgrouper"
   },
   {
    "n": "Mangrove Snapper",
    "side": "salt",
    "slug": "mangrove"
   }
  ],
  "bait": "Live pinfish or sardines on heavy leader over the boulders for grouper; cut bait for snapper.",
  "note": "Limestone boulders and light poles in about 40 feet of water off Anna Maria Island — a Manatee County reef.",
  "cat": "reef",
  "spear": "yes"
 }
];
