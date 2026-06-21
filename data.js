// Simplified Metro-North lines departing Grand Central Terminal, NYC.
// Coordinates are stylized positions on the 1000x700 SVG map, not geographically precise.

const LINES = [
  {
    id: "hudson",
    name: "Hudson Line",
    color: "#7fb3ff",
    angle: -100, // degrees, used for fan layout reference only
    stations: [
      {
        id: "yonkers",
        name: "Yonkers",
        x: 470, y: 240,
        blurb: "Riverside city with the restored Beaux-Arts Yonkers Pier.",
        things: ["Walk the Yonkers Pier on the Hudson", "Hudson River Museum", "Trevor Park at Glenview"],
        sights: ["Untermyer Park & Gardens", "Philipse Manor Hall"],
        food: ["X20 Xaviars on the Hudson", "Lighthouse Bar & Grill"]
      },
      {
        id: "tarrytown",
        name: "Tarrytown",
        x: 440, y: 170,
        blurb: "Sleepy Hollow country &mdash; Gothic estates above the river.",
        things: ["Tour Lyndhurst mansion", "Sleepy Hollow Cemetery walk", "Headless Horseman Bridge"],
        sights: ["Kykuit, the Rockefeller Estate", "Old Dutch Church"],
        food: ["Sweet Grass Grill", "Taco Project"]
      },
      {
        id: "cold-spring",
        name: "Cold Spring",
        x: 400, y: 95,
        blurb: "Antique shops and the best Hudson Highlands views in the valley.",
        things: ["Hike Breakneck Ridge", "Browse Main Street antiques", "Picnic at the riverside bandstand"],
        sights: ["Hudson Highlands State Park", "Constitution Marsh"],
        food: ["Hudson Hil's Cafe", "Cold Spring Depot"]
      },
      {
        id: "poughkeepsie",
        name: "Poughkeepsie",
        x: 360, y: 35,
        blurb: "Home to the dramatic Walkway Over the Hudson.",
        things: ["Walk the Walkway Over the Hudson", "Vassar College campus stroll", "Locust Grove estate"],
        sights: ["FDR's Springwood (Hyde Park)", "Mid-Hudson Bridge views"],
        food: ["Crafted Kup", "Mahoney's Irish Pub"]
      }
    ]
  },
  {
    id: "harlem",
    name: "Harlem Line",
    color: "#ff9f6b",
    angle: -60,
    stations: [
      {
        id: "scarsdale",
        name: "Scarsdale",
        x: 560, y: 230,
        blurb: "Genteel Westchester village with leafy boutique streets.",
        things: ["Stroll the Scarsdale Village shops", "Weinberg Nature Center"],
        sights: ["Greenburgh Nature Center nearby", "Harwood Court historic district"],
        food: ["Lange's Little Store & Deli", "Cafe Tatin"]
      },
      {
        id: "katonah",
        name: "Katonah",
        x: 590, y: 150,
        blurb: "Arts town that relocated itself for a reservoir, twice as charming since.",
        things: ["Caramoor performing arts grounds", "Katonah Museum of Art", "John Jay Homestead"],
        sights: ["Muscoot Farm", "Lasdon Park & Arboretum"],
        food: ["Blue Dolphin Ristorante", "Char Steakhouse"]
      },
      {
        id: "wassaic",
        name: "Wassaic",
        x: 640, y: 60,
        blurb: "End of the line in deep Dutchess County farmland.",
        things: ["Wassaic Project art center", "Maple Hollow farm shop", "Rail Trail biking"],
        sights: ["Harlem Valley Rail Trail", "Eleven Eleven Sculpture Park nearby"],
        food: ["The Lantern Inn", "Irving Farm Coffee"]
      }
    ]
  },
  {
    id: "newhaven",
    name: "New Haven Line",
    color: "#9ed9a8",
    angle: -20,
    stations: [
      {
        id: "greenwich",
        name: "Greenwich, CT",
        x: 640, y: 270,
        blurb: "Coastal Connecticut polish with a beachy harbor.",
        things: ["Greenwich Avenue shopping", "Bruce Museum of art & science", "Tod's Point beach walk"],
        sights: ["Bush-Holley House", "Greenwich Harbor"],
        food: ["Méli-Mélo Crêperie", "The Spread"]
      },
      {
        id: "stamford",
        name: "Stamford, CT",
        x: 700, y: 220,
        blurb: "Harborfront city with surprising public art and food halls.",
        things: ["Stamford Town Center", "Bartlett Arboretum", "Mill River Park & Carousel"],
        sights: ["Stamford Museum & Nature Center", "Cove Island Park"],
        food: ["Kane's Coffee", "Mediterraneo"]
      },
      {
        id: "new-haven",
        name: "New Haven, CT",
        x: 800, y: 130,
        blurb: "Yale's Gothic quads meet the birthplace of American pizza.",
        things: ["Walk the Yale campus & Beinecke Library", "Yale University Art Gallery", "East Rock Park summit"],
        sights: ["New Haven Green", "Peabody Museum of Natural History"],
        food: ["Frank Pepe Pizzeria Napoletana", "Sally's Apizza", "Mecha Noodle Bar"]
      }
    ]
  },
  {
    id: "newhaven-shore",
    name: "Shore Line East",
    color: "#d79bf0",
    angle: 10,
    stations: [
      {
        id: "branford",
        name: "Branford, CT",
        x: 870, y: 175,
        blurb: "Quiet shoreline green steps from Long Island Sound.",
        things: ["Branford Town Green", "Stony Creek Quarry kayaking", "Thimble Islands boat tour"],
        sights: ["Bittersweet Farm", "Branford Trolley Museum"],
        food: ["Lenny's Indian Head Inn", "Le Petit Cafe"]
      },
      {
        id: "old-saybrook",
        name: "Old Saybrook, CT",
        x: 920, y: 230,
        blurb: "Where the Connecticut River meets the Sound &mdash; classic New England.",
        things: ["Saybrook Point lighthouse walk", "Katharine Hepburn Cultural Arts Center", "Main Street boutiques"],
        sights: ["Fort Saybrook Monument Park", "General William Hart House"],
        food: ["The Cuckoo's Nest", "Liv's Oyster Bar"]
      }
    ]
  }
];
