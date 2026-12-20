const OLD=[
["Dark Academia","Candlelit libraries where rain taps the window and every sentence feels important.",[["#2b1d14","Inkwell Brown"],["#5a3e2b","Library Leather"],["#8c7a5b","Foxed Paper"],["#c9b78f","Taper Wax"]],["Brass fountain pen","Leather commonplace book","Half-melted taper candle"]],
["Cottagecore","Slow Sunday mornings in a garden where the bread is always rising.",[["#f2e8d5","Flour Dust"],["#a9b88a","Sage Clipping"],["#d98e84","Rosehip Blush"],["#7a5c3e","Wicker Basket"]],["Linen apron","Enamel jug of wildflowers","Wooden rolling pin"]],
["Y2K Chrome","A mall at midnight in 2001, glossy with the future.",[["#c6d4e1","Liquid Chrome"],["#ff7ac8","Bubblegum Gloss"],["#5ee0ff","Aqua Ping"],["#3b3f8c","Flip Phone Indigo"]],["Translucent flip phone","Butterfly hair clips","Inflatable armchair"]],
["Vaporwave","Sunsets over dead malls, humming a slowed-down jingle.",[["#ff71ce","Fountain Pink"],["#01cdfe","Dial-Up Cyan"],["#b967ff","Sunset Grape"],["#05ffa1","Terminal Mint"]],["Marble bust","CRT monitor","Potted palm"]],
["Brutalist Concrete","Raw poured walls, hard light, and a silence the size of a stairwell.",[["#8d8d89","Poured Slab"],["#4a4a48","Shadow Stair"],["#c9c6bd","Bleached Aggregate"],["#b5532f","Rust Bolt"]],["Cast-concrete stool","Rebar sculpture","Single bare bulb"]],
["Mid-Century Modern","Teak, tangerine, and a hi-fi spinning in a sunlit den.",[["#d9822b","Tangerine Dream"],["#6b4226","Walnut Credenza"],["#2f6f6a","Peacock Tile"],["#f0e4c8","Oatmeal Wool"]],["Tapered-leg sideboard","Starburst wall clock","Ceramic bud vase"]],
["Goblincore","Damp moss, lost buttons, and treasure found in the mud.",[["#4f5d2f","Moss Pelt"],["#7b5e3b","Mud Pocket"],["#c2b280","Lichen Gold"],["#2e3a2a","Deep Burrow"]],["Jar of acorns","Mushroom field guide","Chipped teacup of pebbles"]],
["Art Deco","Gilded geometry and champagne under a sunburst ceiling.",[["#123c3a","Speakeasy Emerald"],["#d4af37","Gilt Edge"],["#f3ead3","Pearl Ivory"],["#1a1a1a","Lacquer Black"]],["Ebony cigarette case","Fan-shaped sconce","Champagne coupe"]],
["Coastal Grandmother","Linen shirts, hydrangeas, and a quiet lunch by the harbor.",[["#f4efe6","Sea Salt"],["#9db4c0","Harbor Fog"],["#c9b79c","Driftwood"],["#5d7b8a","Tide Pool"]],["Striped linen cushion","Wicker basket","Hydrangeas in a milk pitcher"]],
["Cyberpunk Neon","Rain-slick alleys humming with noodle steam and hacked signage.",[["#0b0f1a","Blackout"],["#ff2e63","Neon Vein"],["#08f7fe","Static Cyan"],["#f9c80e","Sodium Warning"]],["Noodle-stall stool","Holographic koi sign","Jury-rigged cyberdeck"]],
["Wabi-Sabi","Beauty in the cracked, the worn, and the beautifully unfinished.",[["#e8e0d0","Rice Paper"],["#b8a58a","Aged Clay"],["#6e675d","River Stone"],["#3d3a35","Charred Cedar"]],["Kintsugi bowl","Bare branch in a vase","Hand-thrown tea cup"]],
["Victorian Gothic","Fog, lace, and candlelit grief in a house with too many staircases.",[["#1c1420","Mourning Velvet"],["#5b2a3c","Dried Claret"],["#b9aebf","Funeral Lace"],["#cfc6a8","Bone Cameo"]],["Jet brooch","Empty birdcage","Wax-sealed letter"]],
["Frutiger Aero","Glossy bubbles, blue skies, and early-2000s optimism in high definition.",[["#3aa5e8","Aero Sky"],["#7ed957","Fresh Lawn"],["#e6f6ff","Glass Droplet"],["#1c6ea4","Deep Water"]],["Translucent water bottle","MP3 player","Fern in a glass globe"]],
["90s Grunge","Thrifted flannel, a cracked amp, and a garage that smells of coffee.",[["#2f3a33","Alley Pine"],["#7a2e2e","Plaid Red"],["#a89f8c","Thrift Beige"],["#1b1b1b","Amp Black"]],["Beat-up electric guitar","Flannel tied at the waist","Cassette mixtape"]],
["Mermaidcore","Pearlescent tides and sea-glass light in a sunken cathedral.",[["#bfe6e0","Sea Glass"],["#7fb8c9","Lagoon Whisper"],["#e8d5f0","Pearl Lilac"],["#3c7d8a","Kelp Shadow"]],["Abalone shell","Strand of pearls","Scalloped mirror"]],
["Desert Western","Dusty horizons, sun-bleached bones, and a porch facing forever.",[["#d8a46a","Sunbaked Sand"],["#a4502f","Adobe Red"],["#5b6b4e","Sagebrush"],["#2d2a26","Campfire Coal"]],["Woven wool blanket","Dented tin canteen","Scuffed cowhide boot"]],
["Kidcore","Sticker-covered everything, juice-box colors, and a living-room fort.",[["#ff4757","Crayon Red"],["#ffd32a","Fruit Snack Yellow"],["#1e90ff","Ball-Pit Blue"],["#2ed573","Slime Green"]],["Bead bracelet","Sticker-covered binder","Plastic dinosaur"]],
["Scandi Hygge","Wool socks, pale wood, and a candle as the only plan for the evening.",[["#f5f1ea","Birch Milk"],["#cfc5b5","Oat Latte"],["#8b9aa5","Winter Window"],["#6d4c3d","Cocoa Mug"]],["Chunky knit blanket","Pillar candle","Speckled ceramic mug"]],
["Space Age Retro","1960s moon-race optimism in white plastic and orbit orange.",[["#f2f2f0","Capsule White"],["#ff6a13","Orbit Orange"],["#2c3e6b","Mission Navy"],["#9fb3c8","Satellite Silver"]],["Bubble chair","Transistor radio","Tin toy rocket"]],
["Forest Witchcore","Herb-scented hearths, moonlit rituals, and a kitchen full of jars.",[["#2f3f2c","Hedge Green"],["#6b4a6b","Nightshade Plum"],["#c9a66b","Beeswax"],["#e4dccb","Moon Chalk"]],["Bundle of dried herbs","Stone mortar and pestle","Pewter candlestick"]]
];


const mk=(n,d,hx,nm,ob,ad)=>{const hs=hx.split(' '),ns=nm.split('|'),pal=hs.map((x,i)=>['#'+x,ns[i]]);return ad?[n,d,pal,ob.split('|'),null,ad]:[n,d,pal,ob.split('|')]};
const ao=(n,old,hx,nm)=>{const o=OLD.find(x=>x[0]===old);return mk(n,o[1],hx,nm,o[3].join('|'))};
const A=[
ao("Dark Academia","Dark Academia","2B2118 5C4033 C2B280 1C1917","Espresso|Mahogany|Aged Parchment|Fountain Ink"),
mk("Light Academia","Sunlit reading rooms, linen sleeves, and tea beside an open window.","F5F0E6 D8C3A5 8E8D8A A67B5B","Linen|Oatmeal|Limestone|Warm Chai","Poetry anthology|Porcelain teacup|Pressed-flower bookmark"),
mk("Chaotic Academia","Stacked books, coffee rings, and a thrifted sweater that has survived three all-nighters.","3D312E 9E472A D9CFC1 556B2F","Coffee Stain|Rust Sweater|Dog-Eared Page|Thrifted Olive","Coffee-stained notebook|Chewed pencil|Mismatched mug"),
mk("Romantic Academia","Candlelit love letters, dried roses, and poetry read aloud by a window.","E8D5D5 8A4F5B F7F3EE 4A3B3C","Blush Silk|Dried Rose|Vellum|Sepia","Wax-sealed letter|Rose pressed between pages|Silver letter opener"),
mk("Art Academia","A paint-speckled studio where charcoal dust settles on everything.","E6E2D8 363636 B85D43 7A8B99","Raw Canvas|Vine Charcoal|Terracotta Clay|Turpentine Blue","Wooden easel|Tin of charcoal sticks|Paint-smudged apron"),
mk("Spiffy Academia","Tweed jackets, crisp collars, and a perfectly knotted tie before the lecture.","1E2D2F 6E260E D4AF37 EDE6D6","Hunter Tweed|Oxblood|Brass Nib|Crisp Collar","Gold-nibbed pen|Leather satchel|Brass collar pin"),
mk("Green Academia","Greenhouse mornings where botany notes and damp soil share the desk.","2D4739 708238 E5DEC9 5C4A38","Conservatory Moss|Pressed Fern|Herbarium Paper|Rich Soil","Pressed-fern herbarium folio|Brass watering can|Terracotta pot of seedlings"),
mk("Theatre Academia","Velvet curtains, ghost lights, and a script marked in three colors of pencil.","630D16 141414 D4AF37 F2E8DC","Stage Velvet|Backstage Shadow|Gilded Trim|Script Paper","Annotated script|Opera glasses|Velvet curtain tassel"),
mk("Royal Academia","Crests, signet rings, and marble halls where tradition has the final word.","1B263B 780000 C5A059 F8F9FA","Regal Navy|Crimson Crest|Signet Gold|Marble","Signet ring|Wax-sealed scroll|Crested stationery"),
mk("Poet’s Cliff","Windswept cliffs, wool coats, and verses scribbled on a ferry ticket.","4A5568 A0AEC0 2D3748 E2E8F0","Slate Cliff|Sea Mist|Wool Overcoat|Typewriter Bond","Battered typewriter|Notebook of verse|Wool overcoat"),
mk("Old Hollywood Glamour","Silver-screen spotlights, satin gloves, and champagne after the premiere.","800020 F3E5AB 121212 C0C0C0","Oxblood Lip|Champagne Satin|Cinema Noir|Silver Screen","Satin opera gloves|Film-reel canister|Bulb-lit vanity mirror"),
ao("Mid-Century Modern","Mid-Century Modern","D96B27 6B8E23 2A6F97 8B5A2B","Burnt Orange|Avocado|Peacock Teal|Warm Teak"),
mk("1950s Rockabilly","Cherry-red convertibles, jukebox glow, and a pompadour that defies gravity.","D90429 1D1E2C F8F9FA 48CAE4","Cherry Red|Leather Black|Polka White|Diner Chrome","Jukebox|Polka-dot swing skirt|Pomade tin"),
mk("1960s Mod","Bold geometry, go-go boots, and a Vespa parked outside the discotheque.","FF5400 FFBD00 FFFFFF 000000","Tangerine|Marigold|Go-Go White|Graphic Black","Vespa scooter|Op-art poster|Go-go boots"),
mk("1970s Boho","Fringe, afternoon haze, and a record player humming in a plant-filled room.","C87D55 D4A373 582F0E A3B18A","Suede Tan|Amber|Saddle Brown|Macramé Sage","Macramé wall hanging|Vinyl record|Suede fringe bag"),
mk("1980s Synthwave","Neon grids, chrome sunsets, and a highway that never ends.","FF007F 00F0FF 240046 FF9E00","Neon Magenta|Electric Cyan|Midnight Grid|Chrome Sunset","Cassette deck|Neon grid poster|Retro sports-car model"),
ao("1990s Grunge","90s Grunge","4A1C1C 3B4252 5E6452 1E1E1E","Flannel Maroon|Faded Denim|Army Surplus|Scuffed Leather"),
mk("Y2K Futurism","Glossy pink plastic, translucent gadgets, and the future arriving in bubblegum.","FF69B4 00BFFF C0C0C0 E0AAFF","Frosted Pink|Translucent Blue|Liquid Silver|Cyber Lilac","Frosted flip phone|Glitter gel pen|Metallic platform sneakers"),
ao("Victorian Gothic","Victorian Gothic","1A0F14 4A1525 6C757D D8CFC4","Mourning Black|Claret Lace|Wrought Iron|Cameo Ivory"),
mk("Rococo","Powder-pink parlors, gilded curves, and a tea party that never ends.","F7CAD0 BDE0FE E6C27A FFFDF9","Powder Pink|Pastel Sky|Gilded Gold|Porcelain","Gilded mirror|Porcelain shepherdess figurine|Silver tea service"),
mk("Regency Ball","Empire waists, garden strolls, and a ball where one glance means everything.","D8E2DC FFE5D9 F4ACB7 FAF9F6","Celadon Silk|Empire Peach|Rosewater|Pearl","Paper fan|Embroidered reticule|Calling card"),
mk("Edwardian","Pintucked blouses, straw boaters, and a lawn party in a long summer.","FAF3E0 B7C9E2 C8B6A6 7D8471","Pintuck Cream|Periwinkle|Straw Boater|Conservatory Sage","Straw boater|Lace parasol|Pocket watch"),
mk("Art Nouveau","Whiplash curves, lilies, and a peacock feather in every doorway.","4F772D D4A373 90A955 31572C","Peacock Green|Antique Brass|Lily Pad|Stained Emerald","Peacock-feather comb|Stained-glass lamp|Enamel lily brooch"),
ao("Art Deco","Art Deco","0D1B2A D4AF37 1B4332 F4F1DE","Midnight Onyx|Gatsby Gold|Malachite|Ivory"),
mk("Roaring Twenties","Sequins, saxophones, and a speakeasy door that opens for the right password.","1C1C1C E5C158 8C2F39 D9D9D9","Sequined Black|Champagne Coupe|Speakeasy Velvet|Platinum","Saxophone|Feathered headband|Password card"),
ao("Cottage Garden","Cottagecore","F4EFE6 A3B18A E6B8A2 8B5E34","Sourdough Crumb|Meadow Sage|Wildflower Blush|Wicker"),
ao("Goblin Den","Goblincore","3A4F41 6B4423 A68A64 8F9779","Deep Moss|Forest Mud|Pebble|Lichen"),
mk("Fairy Glade","Dewdrop mornings, gossamer wings, and a mushroom ring that might be a doorway.","E0FBFC CDB4DB B5E48C FFC8DD","Dewdrop|Gossamer Lilac|Willow Leaf|Petal Pink","Jar of fireflies|Acorn-cap teacup|Spider-silk ribbon"),
mk("Mossgaze","A quiet forest floor in blue-green fog, softly overgrown.","1B2620 4A5D4E 8C9A9E 2C3639","Forest Shadow|Damp Fern|Pine Fog|Wet Bark","Moss-covered stone|Foggy lantern|Fallen birch log"),
mk("Cabin Hearth","Cedar smoke, wool blankets, and a snowed-in afternoon with nowhere to be.","5C2C16 8C1C13 283618 DDA15E","Cedar Log|Wool Blanket Red|Evergreen|Hearth Ember","Cast-iron stove|Plaid wool blanket|Enamel camp mug"),
ao("Coastal Grandmother","Coastal Grandmother","FFFFFF 89CFF0 D2B48C 2B4C7E","Crisp Linen|Hydrangea Blue|Woven Tote|Nautical Navy"),
mk("Beachcomber","Low tide at dawn, pockets full of sea glass, salt in your hair.","E0DCD3 A8DADC F1FAEE C2B280","Driftwood|Sea Glass|Sea Foam|Wet Sand","Jar of sea glass|Driftwood plank|Spiral shell"),
mk("Desert Minimalism","Sun-baked walls, sparse shade, and one perfect cactus in a clay pot.","C66B3D E6CCB2 8A9A5B DDB892","Terracotta|Adobe|Sagebrush|Golden Dune","Terracotta vase|Woven rug|Dried pampas stems"),
mk("Tropical Maximalism","Hibiscus, mango, and a monstera in every corner of a loud, joyful room.","1B4332 FF0054 FF9F1C 00BBF9","Monstera|Hibiscus|Mango|Lagoon","Rattan peacock chair|Banana-leaf cushion|Bowl of cut mango"),
mk("Nordic Frost","A snowfield at dawn, birch bark, and breath you can see.","CAF0F8 F8F9FA 6C757D D4C5B9","Glacial Ice|Snowfield|Fjord Stone|Birch Wood","Wool mittens|Birch-bark candle holder|Frosted pine branch"),
mk("Autumnal","Crunchy maple leaves, corduroy, and cinnamon steaming from a mug.","9B2226 CA6702 606C38 BB9457","Maple Leaf|Pumpkin Spice|Corduroy Olive|Cinnamon","Corduroy jacket|Cinnamon-stick bundle|Pile of maple leaves"),
mk("Spring Awakening","Cherry blossoms, rain puddles, and the first warm window left open.","FFB7C5 B7E4C7 A2D2FF FFF3B0","Cherry Blossom|Fresh Grass|Rain Puddle|Daffodil","Cherry-blossom branch|Rain boots|Daffodil in a jam jar"),
mk("Solarpunk","Rooftop gardens, solar glass, and a hopeful city powered by sunlight.","2D6A4F FFB703 8ECAE6 F4F1DE","Canopy Green|Solar Gold|Clear Sky|Raw Linen","Glass terrarium|Bicycle with a crate of herbs|Solar lantern"),
mk("Jungle Canopy","Humid rainforest canopy, expedition khaki, and a toucan somewhere above.","132A13 4F772D A4AC86 E07A5F","Rainforest Canopy|Vine Green|Expedition Khaki|Toucan Coral","Binoculars|Safari field journal|Hanging vine basket"),
mk("Stargazer","A midnight hilltop, a brass telescope, and the Milky Way unfurling overhead.","0B132B 1C2541 C5A059 E0E1DD","Midnight Sky|Deep Indigo|Brass Telescope|Starlight","Brass telescope|Star chart|Thermos of cocoa"),
ao("Cyberpunk","Cyberpunk Neon","090A0F FF003C 00F0FF FCEE09","Asphalt|Neon Crimson|Hologram Cyan|Acid Yellow"),
mk("Steampunk","Polished brass, whirring gears, and an airship waiting at the dock.","B5835A 4A2C2A 2B2D42 D9C5B2","Polished Brass|Oiled Leather|Coal Smoke|Blueprint","Brass goggles|Clockwork compass|Leather-bound journal"),
mk("Dieselpunk","Riveted steel, aviator leather, and a prop engine roaring in the hangar.","3D405B 6B4423 5C5346 C4A484","Riveted Steel|Aviator Leather|Motor Oil|Khaki Canvas","Aviator helmet|Riveted toolbox|Oil-stained map"),
mk("Atompunk","Atomic-age optimism in coral, mint, and chrome, with a raygun on the diner counter.","FF6B6B 4ECDC4 F7FFF7 FFE66D","Retro Coral|Formica Mint|Chrome White|Raygun Yellow","Boomerang-pattern Formica table|Chrome toaster|Toy raygun"),
mk("Biopunk","A glowing lab where something green is quietly learning to grow.","0A192F 00FF87 9D4EDD 38B000","Abyssal Lab|Bioluminescent Green|Mutagen Violet|Algae","Petri dish|Glowing test-tube rack|Bioluminescent specimen jar"),
ao("Frutiger Aero","Frutiger Aero","00A8E8 70E000 FFFFFF FF9E00","Glossy Sky|Vibrant Hill|Water Droplet|Clownfish Orange"),
ao("Vaporwave","Vaporwave","FF71CE 01CDFE B967FF E5E5E5","Neon Pink|Mall Cyan|Retro Purple|Marble Bust"),
mk("Dial-Up Web","Hyperlink blue, gray window chrome, and a guestbook from a website nobody visits anymore.","0000FF C0C0C0 FF00FF 00FF00","Hyperlink Blue|Windows Grey|Pixel Magenta|Matrix Lime","Tower PC|Dial-up modem|Burned CD-R labeled in marker"),
mk("Lo-Fi","A rainy window, a warm desk lamp, and a soft beat looping past midnight.","2B2D42 F4A261 6D597A 355070","Rainy Window|Warm Desk Lamp|Twilight Purple|Midnight Vinyl","Desk lamp|Vinyl turntable|Steaming mug beside a notebook"),
mk("Deep Space","Deep vacuum, violet nebulae, and the hush of floating beyond a visor.","000000 480CA8 D8E2DC B5179E","Deep Vacuum|Nebula Violet|Astronaut Suit|Cosmic Dust","Astronaut helmet|Star projector|Mission patch"),
mk("Soft Grunge","Thrifted cardigans, smudged eyeliner, and pastel light through a bedroom window.","D8BFD8 2F2F2F 8B7D7B F5E6E8","Pastel Thistle|Faded Black|Ash|Washed Blush","Oversized cardigan|Polaroid camera|String of fairy lights"),
mk("Trad Goth","Black velvet, silver ankhs, and a dance floor under fog.","0A0A0A 590D22 4A0E4E C0C0C0","Pitch Black|Dark Crimson|Velvet Plum|Silver Ankh","Silver ankh pendant|Lace gloves|Pillar candle"),
mk("Pastel Goth","Candy-sweet and a little haunted, with lavender hair and a heart-shaped coffin purse.","E0BBE4 1A1A1D FFDFD3 957DAD","Lavender Hair|Choker Black|Baby Peach|Spooky Mauve","Heart-shaped coffin purse|Jar of hair dye|Choker with a charm"),
mk("Cyber Goth","UV rave lights, latex shine, and a club where the fog glows green.","0F0F0F 39FF14 FF10F0 1F51FF","Latex Black|UV Neon Green|Rave Pink|Electric Blue","Welding goggles|Neon glow sticks|Platform boots"),
mk("Punk","Safety pins, tartan, and a basement show with the volume all the way up.","111111 C1121F D9D9D9 F8F9FA","Studded Leather|Tartan Red|Safety Pin|Zine Paper","Studded leather jacket|Safety-pin zine|Tartan patch"),
mk("Emo","Eyeliner, checkered laces, and a song on repeat that explains everything.","121212 800000 FFFFFF 495057","Eyeliner Black|Dark Maroon|Checkered White|Asphalt","Checkered sneakers|Studded belt|Burned mix CD"),
mk("Scene","Neon streaks, raccoon stripes, and a camera-flash selfie in a bedroom mirror.","FF007F 00FFFF CCFF00 000000","Hot Magenta|Electric Cyan|Highlighter Lime|Raccoon Stripe","Arm warmers|Neon hair extensions|Digital camera"),
mk("Skater","Scuffed decks, grip tape, and an empty parking lot at golden hour.","556B2F D2B48C A8DADC 333333","Cargo Olive|Grip Tape Tan|Faded Skate Blue|Scuffed Canvas","Worn skateboard deck|Canvas sneakers|Roll of grip tape"),
mk("Techwear","Matte shells, tactical straps, and a rainy city commute in black.","141414 2B2D42 4A4E69 FF5400","Matte Gore-Tex|Tactical Slate|Carbon Grey|Utility Tag","Waterproof shell jacket|Modular utility vest|Carabiner key clip"),
mk("Trail Gear","Fleece, carabiners, and a trail map folded into the pocket of a storm shell.","2D6A4F E76F51 E9C46A 264653","Trail Pine|Carabiner Coral|Fleece Mustard|Storm Shell","Hiking boots|Insulated flask|Folded trail map"),
mk("Streetwear","Heavyweight hoodies, limited drops, and a sneaker line wrapping around the block.","181818 EAE2B7 D62828 8D99AE","Heavyweight Black|Cream Hoodie|Drop Red|Concrete","Heavyweight hoodie|Boxed sneakers|Fitted cap"),
mk("Acubi","Seoul-minimal knits, soft grays, and a quiet cool that never tries too hard.","1C1C1C A5A5A5 F5F5F5 5C5470","Charcoal Knit|Distressed Grey|Stark White|Muted Ash","Distressed knit cardigan|Slim shoulder bag|Wired earbuds"),
mk("Indie Sleaze","Flash-lit nights, smudged kohl, and a metallic mini under a borrowed jacket.","101010 D4AF37 C0C0C0 7209B7","Smudged Kohl|Flash Gold|Metallic Mini|Club Neon","Disposable camera|Metallic mini skirt|Skinny scarf"),
mk("Visual Kei","Theatrical black, dramatic eyeliner, and a stage lit like a gothic cathedral.","0D0208 800F2F 3A0CA3 E5E5E5","Theatrical Black|Gothic Rose|Royal Indigo|Porcelain Stage","Studded stage boots|Lace-trimmed cuffs|Rose-print guitar strap"),
mk("Harajuku Decora","Rainbow hair clips, layered plushies, and a candy-colored avalanche of accessories.","FF4D6D FFBE0B 3A86FF 8338EC","Strawberry Clip|Canary Yellow|Toy Blue|Grape Pop","Strawberry hair clips|Stacked bead bracelets|Plush toy"),
mk("Coquette","Satin bows, pearl-cream lace, and a letter sealed with a cherry-red kiss.","FAD2E1 FFF1E6 E2ECE9 C9184A","Satin Ribbon|Pearl Cream|Porcelain Blue|Cherry Lip","Satin hair bow|Pearl necklace|Heart-shaped locket"),
mk("Ballet Studio","Pointe-shoe ribbons, chalk dust, and a barre in morning light.","F8EDEB FCD5CE D8E2DC ECE4DB","Pointe Silk|Tulle Blush|Warm-Up Grey|Chalk","Satin pointe shoes|Wrap cardigan|Rosin box"),
mk("Porcelain Doll","Lace collars, Mary Janes, and a tea set laid for two dolls.","FFE5EC FFFFFF 1D1E2C BDE0FE","Porcelain Cheek|Lace Collar|Mary Jane Black|Ribbon Blue","Mary Jane shoes|Lace collar|Porcelain doll"),
mk("Storybook Princess","Rose gardens, chiffon, and a tiara forgotten on a palace windowsill.","F4ACB7 FFE5D9 E6C27A D8E2DC","Rose Garden|Chiffon|Tiara Gold|Palace Mint","Gold tiara|Chiffon gloves|Rose-gold hand mirror"),
mk("Cloud Angel","Feathered wings, halo light, and a heaven of soft marble and mist.","FFFFFF FAF3DD E8E8E4 D8E2DC","Feathered Wing|Halo Gold|Marble Cherub|Cloud Mist","Feathered wings|Gold halo headband|Marble cherub figurine"),
mk("Orchard Summer","Heart-shaped sunglasses, white sundresses, and long afternoons in an orchard.","D90429 FFF0F3 80B918 FFB3C1","Heart Sunglasses|Sundress White|Orchard Grass|Sunburn Pink","Straw sun hat|Wicker picnic basket|Heart-shaped sunglasses"),
mk("Soft Girl","Pastel clouds, butter-yellow cardigans, and a milkshake after tennis.","FFC8DD BDE0FE FFF3B0 FFFFFF","Cloud Pink|Baby Blue|Butter Yellow|Tennis Skirt","Pleated tennis skirt|Gel pens|Heart sticker sheet"),
mk("McBling","Velour tracksuits, rhinestone everything, and a flip phone dripping with charms.","FF1493 FFB6C1 E5E4E2 FFFFFF","Velour Hot Pink|Gloss Pink|Rhinestone|French Tip","Rhinestone flip phone|Velour tracksuit|Charm bracelet"),
mk("Whimsigoth","Velvet moons, amethyst crystals, and a ’90s witch-show set full of stars.","240046 5A189A FF9E00 10002B","Celestial Velvet|Amethyst|Crescent Gold|Midnight Sky","Crescent-moon wall hanging|Amethyst cluster|Pendulum necklace"),
mk("Lolita","Lace, tea parties, and a parasol twirled over a bell-shaped skirt.","800020 FFF8F0 1A1A1A E6B8A2","Burgundy Velvet|Antique Lace|Parasol Black|Tea Rose","Lace parasol|Bell-shaped petticoat|Tea-rose headdress"),
mk("Granny’s Parlor","Cross-stitch cushions, apple pie cooling, and a doily on every surface.","F4E4BA C88A8A 8FA998 FAF6F0","Apple Pie Crust|Teacup Rose|Cross-Stitch Sage|Doily White","Crocheted doily|Cross-stitch sampler|Floral teapot"),
mk("Grandpa’s Den","Corduroy armchairs, argyle sweaters, and a half-finished crossword.","5C4033 3B5249 D4A373 E6CCB2","Corduroy Brown|Argyle Green|Watch Leather|Oatmeal Vest","Pocket watch|Argyle vest|Crossword book with a stubby pencil"),
mk("Warm Glow","Golden-hour light spilling across a knit blanket.","F4A261 E76F51 E9C46A F8EDEB","Golden Hour|Toasted Amber|Honey Light|Soft Knit","Lamp|Chunky knit throw|Glass candle"),
mk("Cozy Gamer","Pastel keycaps, LED glow, and a blanket fort by the monitor.","E0B1CB BE95C4 F2E9E4 9F86C0","Pastel Keycap|LED Lilac|Desk Mat Cream|Twilight Glow","Mechanical keyboard|Headset|Fuzzy blanket"),
mk("Honey Hive","Dripping honey, clover fields, and the low hum of a happy hive.","FFB703 FB8500 FFF3B0 606C38","Dripping Honey|Amber Comb|Beeswax|Clover Field","Wooden honey dipper|Beeswax candle|Jar of honeycomb"),
mk("Café Corner","Chalkboard menus, steaming oat-milk lattes, and rain on the window.","4A2C2A D4A373 2B2D42 F5EBE0","Espresso|Steamed Oat Milk|Chalkboard|Ceramic Mug","Chalkboard menu|Ceramic latte mug|Paper pastry bag"),
mk("Bookstore Girl","Canvas totes, cracked-spine paperbacks, and a scarf pulled up in the aisle.","D5BDAF 8D5B4C EDEDE9 3D405B","Canvas Tote|Leather Spine|Paperback Page|Scarf Navy","Canvas tote|Dog-eared paperback|Bookshop bookmark"),
mk("Slumber","Chamomile tea, plush duvets, and a flannel hush after the lights go out.","E2ECE9 F0EFEB BEE1E6 DFE7FD","Chamomile|Plush Duvet|Flannel Blue|Dream Mist","Chamomile tea tin|Flannel pajamas|Plush duvet"),
mk("Summer Memories","Disposable-camera flashes, firefly evenings, and a VHS tape of someone’s birthday.","F4A261 90BE6D F9C74F 577590","Disposable Flash|Summer Grass|Firefly Glow|VHS Blue","Disposable camera|VHS tape|Mason-jar lantern"),
mk("Storybook","Woodland paths, cobblestone lanes, and a lantern lit in a cottage window.","6B705C CB997E FFE8D6 DDB892","Woodland Moss|Cobblestone|Watercolor Page|Brass Lantern","Brass lantern|Watercolor picture book|Woven forest basket"),
mk("Liminal Space","Fluorescent hallways, an empty pool at night, and the feeling that someone just left.","E9EDC9 0077B6 CED4DA 343A40","Fluorescent Yellow|Night Pool Blue|Empty Hallway|Exit Shadow","Humming fluorescent tube|Exit sign|Pool-edge ladder"),
mk("Lucid Dream","Pastel clouds, half-remembered rooms, and a horizon that keeps moving.","FFAFCC A2D2FF CDB4DB FFF3B0","Surreal Cloud|Pastel Horizon|Hazy Memory|Lucid Light","Cloud-shaped lamp|Polaroid of a blurred room|Spinning mobile"),
mk("Static Void","Low-res green text, glitching screens, and something just behind the static.","00FF00 FF0000 1A1A1A D9D9D9","Low-Res Green|Cryptic Text|Void Black|Static Grey","Flickering CRT|Cryptic sticky note|Floppy disk"),
mk("Cryptid Woods","Trail-cam flashes, misty pines, and a shape between the trees nobody can explain.","1B2620 4F5D53 8D7B68 2B2D42","Trail-Cam Night|Misty Pine|Moth Wing|Folklore Dusk","Trail camera|Plaster footprint cast|Thermos of coffee"),
mk("Ethereal","Sheer silk, moonlit mist, and something luminous just out of reach.","F8F9FA CAF0F8 D8E2DC E2ECE9","Sheer Silk|Bioluminescent Mist|Moonlit Silver|Twilight Fog","Sheer silk veil|Moonstone pendant|Dewdrop-glass vase"),
mk("Witchy","Tarot candles, dried sage, and a cauldron humming at midnight.","231942 5E548E 1A1A1A 6B705C","Tarot Indigo|Amethyst|Black Candle|Dried Sage","Tarot deck|Sage bundle|Taper candle"),
mk("Vampiric","Crimson velvet, antique silver, and a candle that flickers when someone enters.","590D22 0B090A A4161A D3D3D3","Crimson Velvet|Nocturnal Black|Garnet|Antique Silver","Gemstone ring|Antique silver goblet|Lace cravat"),
mk("Surrealism","Checkerboard floors, impossible skies, and a bowler hat floating where it shouldn’t.","111111 F8F9FA 3A86FF E07A5F","Checkerboard Black|Checkerboard White|Magritte Sky|Desert Horizon","Checkerboard tile|Bowler hat|Melting clock"),
mk("Soft Dread","Pastel plush toys in a hallway where the light feels slightly wrong.","FFB3C1 1A1A1A F8F9FA 9B2226","Pastel Plush|Stark Shadow|Gauze White|Heavy Crimson","Worn teddy bear|Cracked music box|Gauze curtain"),
mk("After Hours","A 3 AM diner, streetlight amber on wet asphalt, and neon humming over empty booths.","0D1B2A FF9F1C E63946 415A77","3 AM Asphalt|Streetlight Amber|Diner Neon|Wet Reflection","Neon diner sign|Thick ceramic coffee mug|Rain-slick umbrella"),
mk("Quiet Luxury","Cashmere, saddle leather, and wealth that never announces itself.","E6DEC8 4A3F35 F9F8F6 2C2C2C","Cashmere Beige|Saddle Leather|Ivory Silk|Tailored Charcoal","Cashmere sweater|Leather tote|Slim gold watch"),
mk("Clean Girl","Dewy skin, gold hoops, and a slicked-back bun at the pilates studio.","F7EDE2 D4AF37 FFFFFF D5BDAF","Dewy Skin|Gold Hoop|Crisp Tank|Nude Lip","Gold hoop earrings|Pilates mat|Lip balm tin"),
mk("Scandinavian Minimalism","Gallery-white walls, pale oak, and the calm of nothing extra.","F8F9FA D4A373 ADB5BD E9ECEF","Gallery White|Pale Oak|Soft Grey|Diffused Light","Pale oak chair|Paper pendant lamp|Single-stem vase"),
ao("Brutalism","Brutalist Concrete","8D99AE 2B2D42 EDF2F4 4A4E69","Raw Concrete|Monolith Shadow|Overcast Sky|Steel Rebar"),
mk("Maximalism","Ruby velvet, peacock teal, and every wall covered in something wonderful.","9B2226 005F73 EE9B00 5F0F40","Ruby Velvet|Peacock Teal|Marigold|Plum","Mismatched gallery wall|Patterned velvet armchair|Stack of antique books")
];
[["Wabi-Sabi","Wabi-Sabi"],["Desert Western","Desert Western"],["Scandi Hygge","Scandi Hygge"],["Space Age Retro","Space Age Retro"],["Mermaidcore","Pearl Tide"],["Kidcore","Toybox"],["Forest Witchcore","Forest Witch"]].forEach(p=>{const o=OLD.find(x=>x[0]===p[0]);A.push([p[1],o[1],o[2],o[3]])});

{const wi=A.findIndex(a=>a[0]==='Wabi-Sabi');A[wi]=mk("Wabi-Sabi","Quiet Japanese philosophy finding beauty in imperfection, asymmetry, and natural aging.","8D877D D8D2C5 5C5346 3A4F41","Weathered Stone|Raw Linen|Aged Cedar|Tea Moss","Kintsugi ceramic bowl|Rough linen cloth|Dried branch in a clay vase")}
const D1="2026-12-01";
[
["French New Wave","Effortless Parisian cinema, existential café conversations, and monochrome street photography.","1C1C1C D90429 F8F9FA 6C757D","Beret Black|Rouge Lip|Breton White|Cobblestone","Striped Breton shirt|Vintage film reel|Porcelain espresso cup"],
["Mediterranean Summer","Sun-drenched coastal villages, citrus groves, and slow afternoon lunches by the sea.","0077B6 FFFFFF FFB703 C66B3D","Aegean Blue|Whitewash|Amalfi Lemon|Terracotta Tile","Woven straw sunhat|Ceramic olive oil cruet|Leather sandals"],
["Japandi","Harmonious fusion of Japanese rustic minimalism and Scandinavian functional warmth.","EAE2D6 C2A887 2B2B2B 7D8471","Warm Shoji|Pale Bamboo|Sumi Ink|Matcha Sage","Low oak floor table|Paper lantern|Stoneware matcha whisk bowl"],
["English Countryside","Misty rolling hills, heritage tweed, muddy Wellington boots, and historic manor gardens.","2D4739 6B4423 C2B280 8B2635","Barbour Green|Saddle Brown|Oatmeal Wool|Pheasant Plum","Waxed cotton jacket|Brass walking stick|Plaid wool lap blanket"],
["Tuscan Villa","Warm golden stone, cypress trees, vineyard harvests, and rustic candlelit feasts.","D4A373 556B2F 722F37 F4EFE6","Limestone|Olive Grove|Chianti Red|Parchment","Woven wicker wine bottle|Hand-painted ceramic platter|Wrought-iron candelabra"],
["Moroccan Riad","Intricate geometric zellige tilework, courtyard fountains, spiced tea, and warm desert twilight.","C85A32 1D4E89 E09F3E F4F1DE","Marrakech Clay|Majorelle Blue|Saffron|Plaster","Pierced brass lantern|Silver mint teapot|Patterned kilim cushion"],
["Nordic Hygge","Cozy Danish contentment built on candlelight, soft woolens, and shelter from winter winds.","F5F0E6 8D7B68 D4A373 4A5568","Cream Knit|Driftwood|Candle Glow|Winter Dusk","Cluster of pillar candles|Sheepskin throw rug|Stoneware mug of cocoa"],
["Alpine Chalet","Crisp mountain air, carved timber balconies, après-ski firesides, and snow-dusted peaks.","5C2C16 D90429 F8F9FA 1B263B","Pine Timber|Ski Sweater Red|Fresh Powder|Alpine Night","Wooden snowshoes|Enamel fondue pot|Patterned wool mittens"],
["Hacienda","Sun-baked adobe courtyards, carved dark wood, wrought iron, and vibrant desert bougainvillea.","E6CCB2 9B2226 3D2B1F 2A9D8F","Adobe Sand|Bougainvillea|Mesquite Wood|Talavera Teal","Carved wooden door|Hammered copper pitcher|Woven agave rug"],
["Kyoto Twilight","Rain-slicked lantern alleys, wooden machiya townhouses, and quiet evening temple bells.","1A1A2E E94560 4A3B32 D8CFC4","Indigo Dusk|Paper Lantern|Cedar Lattice|Shoji Mist","Oiled paper umbrella|Wooden geta sandals|Brass temple bell"],
["Parisian Haussmann","Ornate wrought-iron balconies, herringbone parquet floors, marble fireplaces, and afternoon light.","F4F1DE 2B2D42 D4AF37 8D99AE","Limestone Cream|Iron Balcony|Gilded Mirror|Zinc Roof","French press coffee maker|Gilt-framed mirror|Linen-bound novel"],
["Scottish Highlands","Wind-swept heather moors, dramatic lochs, ancestral tartans, and ancient stone ruins.","4A3B5C 2D4739 6C757D 8C2F39","Heather Purple|Peat Moss|Granite Cairn|Tartan Claret","Heavy tartan wool shawl|Silver flask|Weathered leather hiking boots"],
["Venetian Carnival","Mysterious masquerade balls, gilded canals, velvet cloaks, and theatrical secrecy.","590D22 D4AF37 0D1B2A F8F9FA","Venetian Crimson|Mask Gold|Canal Night|Porcelain","Hand-painted filigree mask|Velvet cape|Brass gondola lantern"],
["Greek Island","Sun-bleached cliffs, cobalt domes, bougainvillea vines, and breezy linen afternoons.","FFFFFF 00509D E07A5F 80B918","Chalk White|Cycladic Blue|Clay Pot|Olive Leaf","Woven market basket|Ceramic evil-eye charm|Leather-bound travel sketchpad"],
["Victorian Conservatory","Humid glasshouses, rare tropical ferns, wrought-iron filigree, and botanical collection.","2D4739 A8DADC 36454F E5DEC9","Fern Frond|Misted Glass|Cast Iron|Seed Packet","Copper watering can|Glass cloche dome|Wooden plant labels"],
["Bauhaus","Primary colors, functional geometric forms, tubular steel, and modernist architectural clarity.","D90429 00509D FFB703 F8F9FA","Bauhaus Red|Primary Blue|Signal Yellow|Gallery White","Chrome cantilever chair|Geometric wall poster|Drafting compass"],
["Chinoiserie","Hand-painted silk wallpapers, blue-and-white porcelain, pagoda motifs, and lush garden scenes.","1D4E89 FFFFFF 8FA998 D4AF37","Cobalt Glaze|Porcelain White|Celadon|Gilt Lacquer","Porcelain ginger jar|Painted silk folding fan|Lacquered jewelry box"],
["American Diner","Chrome booths, neon open signs, checkerboard floors, and late-night cherry milkshakes.","D90429 48CAE4 F8F9FA 121212","Vinyl Red|Aqua Booth|Milkshake White|Checker Black","Glass milkshake cup|Chrome napkin dispenser|Jukebox table selector"],
["Desert Adobe","Minimalist Southwestern warmth, smooth plaster curves, desert cacti, and sunset terracotta.","D4A373 F4EFE6 606C38 BC6C25","Sunlit Clay|White Plaster|Saguaro Green|Canyon Rust","Woven cactus-silk pillow|Clay chiminea|Turquoise silver ring"],
["Medieval Illuminated","Gold-leaf manuscripts, stone abbey cloisters, heraldic tapestries, and candlelight.","780000 1D3557 D4AF37 E9DEC8","Vermilion Ink|Ultramarine|Gold Leaf|Vellum","Goose-quill pen|Illuminated prayer book|Heavy iron ring of keys"],
["Renaissance Painter","Chiaroscuro shadows, rich oil pigments, velvet doublets, and classical marble studios.","590D22 2B2118 C5A059 D8CFC4","Venetian Lake|Umber Shadow|Ochre Gold|Carrara Marble","Wooden paint palette|Lapis lazuli mortar|Draped velvet cloth"],
["Baroque Opulence","Dramatic theatrical contrast, heavy gilding, sculptural curves, and royal grandeur.","121212 D4AF37 630D16 F4F1DE","Dramatic Shadow|Ormolu Gold|Royal Crimson|Ivory Silk","Ornate gilt candelabra|Carved marble bust|Brocade armchair"],
["Pre-Raphaelite","Flowing auburn hair, medieval Arthurian romance, lush wildflower meadows, and jewel tones.","2D4739 9B2226 D4A373 E8D5D5","Forest Emerald|Auburn Silk|Golden Halo|Blush Lily","Crown of woven meadow flowers|Medieval tapestry|Hammered silver goblet"],
["Gilded Age","New York mansion ballrooms, crystal chandeliers, tailored evening tails, and champagne towers.","E5C158 0D1B2A F8F9FA 6C757D","Champagne Gold|Midnight Tailcoat|Ostrich Plume|Silverware","Mother-of-pearl opera glasses|Crystal champagne coupe|Engraved calling card"]
].forEach(r=>A.push(mk(r[0],r[1],r[2],r[3],r[4],D1)));
const D2="2026-12-15";
[
["Belle Époque","Parisian boulevard cafés, poster art, bicycle outings, and turn-of-the-century optimism.","E07A5F 3D405B F4F1DE 81B29A","Poster Coral|Twilight Blue|Absinthe Cream|Mint Glass","Slotted absinthe spoon|Lithograph theater poster|Lace-trimmed parasol"],
["1920s Aviator","Leather flight jackets, brass altimeters, canvas biplanes, and daring transoceanic exploration.","5C4033 C4A484 B5835A 8D99AE","Distressed Leather|Canvas Wing|Brass Compass|Cloud Sky","Shearling-lined leather helmet|Brass pocket compass|Silk scarf"],
["1930s Noir","Rain-slicked city alleys, Venetian blind shadows, trench coats, and smoky jazz lounges.","0A0A0A 495057 ADB5BD 800020","Shadow Black|Trench Grey|Cigarette Smoke|Femme Fatale Red","Felt fedora hat|Rotary desk telephone|Brass lighter"],
["1940s Wartime Swing","Victory rolls, ration books, wool swing coats, and big-band dance halls.","1B263B C1121F D2B48C F8F9FA","Navy Uniform|Victory Red|Trench Khaki|Pearl Button","Vinyl swing record|Vintage Bakelite radio|Hand-written airmail letter"],
["1950s Googie","Space-age roadside architecture, boomerang shapes, neon starbursts, and optimistic futurism.","00B4D8 FF6B6B FFE66D F8F9FA","Turquoise Neon|Coral Sign|Starburst Yellow|Chrome White","Kidney-shaped coffee table|Atomic starburst clock|Vintage travel postcard"],
["1960s Space Age","Vinyl minidresses, bubble chairs, glossy plastics, and moon-landing wonder.","FFFFFF C0C0C0 FF5400 121212","Moonboot White|Mylar Silver|Module Orange|Visor Black","Acrylic bubble chair|Vinyl go-go boots|Futuristic spherical TV"],
["1960s Hippie","Tie-dye cotton, acoustic guitars, daisy chains, and sunlit festival meadows.","FF9F1C 80B918 E63946 F4EFE6","Marigold|Meadow Green|Poppy Red|Unbleached Cotton","Round wire-rimmed sunglasses|Acoustic guitar|Woven daisy headband"],
["1970s Disco","Mirrored disco balls, metallic lamé jumpsuits, velvet ropes, and roller-rink neon.","D4AF37 C0C0C0 7209B7 FF007F","Lamé Gold|Mirror Ball|Club Violet|Dancefloor Pink","Faceted mirror ball|Platform disco boots|Vinyl 12-inch single"],
["1970s Laurel Canyon","Acoustic folk records, denim bell-bottoms, wooden canyon porches, and golden California sun.","C87D55 3B5998 E9C46A 5C4033","Suede Fringe|Faded Indigo|Canyon Sun|Acoustic Wood","Vintage vinyl record crate|Embroidered denim jacket|Woven wool poncho"],
["1980s Memphis Design","Clashing geometric squiggles, bold laminates, terrazzo patterns, and playful postmodernism.","FF007F 00F0FF FFBE0B 121212","Hot Pink|Electric Teal|Canary Yellow|Graphic Black","Squiggle-patterned ceramic vase|Geometric laminate table|Neon wristwatch"],
["1980s Preppy","Pastel polo shirts, cable-knit sweaters tied over shoulders, tennis courts, and country clubs.","F4ACB7 90BE6D 1B263B FFFFFF","Nantucket Pink|Lawn Green|Blazer Navy|Tennis White","Wooden tennis racket|Canvas boat tote|Tortoiseshell sunglasses"],
["1990s Minimalism","Slip dresses, matte lipstick, sleek leather, and understated urban cool.","121212 6B4423 D8CFC4 495057","Slip Black|Espresso Lip|Stone Silk|Slate","Bias-cut silk slip dress|Tiny oval sunglasses|Square-toe leather boots"],
["1990s Sitcom Cozy","Oversized sweaters, patterned ceramic mugs, warm apartment lamps, and VHS movie nights.","9B2226 E9C46A 2A9D8F D4A373","Brick Wall|Mustard Sofa|Teal Mug|Pine Table","Oversized ceramic coffee mug|Corduroy armchair|Stack of VHS tapes"],
["2000s Frutiger Metro","Glossy vector flourishes, dynamic silhouettes, music-player graphics, and energetic pop art.","FF0054 00BBF9 CCFF00 121212","Vector Magenta|Cyan Swirl|Lime Accent|Silhouette Black","Wired earbuds|Glossy MP3 player|Floral vector sticker pack"],
["Ancient Greco-Roman","Fluted marble columns, laurel wreaths, terracotta amphorae, and sun-drenched courtyards.","F8F9FA C66B3D D4AF37 1D4E89","Pentelic Marble|Amphora Clay|Laurel Gold|Mediterranean Sea","Carved marble bust|Terracotta olive amphora|Bronze oil lamp"]
].forEach(r=>A.push(mk(r[0],r[1],r[2],r[3],r[4],D2)));
const D3="2026-12-15";
[
["Petrichor","Wet asphalt after summer rain, damp earth, gray storm clouds, and fresh green leaves.","4A5568 2D4739 8D99AE 5C4A38","Raincloud|Wet Foliage|Puddle Reflection|Damp Soil","Clear umbrella|Wet slate stepping stone|Glass jar of rainwater"],
["Golden Hour","Warm late-afternoon sunbeams, long amber shadows, glowing dust motes, and nostalgic warmth.","FF9F1C E76F51 F4E4BA 6B4423","Amber Sun|Sunset Coral|Warm Glow|Long Shadow","Brass-framed mirror|Sheer linen curtain|Film camera"],
["Blue Hour","Deep cobalt twilight just after sunset, glowing streetlights, and quiet atmospheric stillness.","1D3557 457B9D FF9E00 0D1B2A","Twilight Cobalt|Dusk Blue|Distant Window|Evening Shadow","Illuminated streetlamp|Steaming ceramic mug|Wool scarf"],
["Morning Fog","Dense morning mist, muted silhouettes, damp pine needles, and quiet coastal solitude.","CED4DA 8C9A9E 4A5D4E E9ECEF","Heavy Mist|Fog Grey|Muted Pine|Pale Cloud","Brass foghorn|Knit fisherman beanie|Frosted glass lantern"],
["Deep Sea / Abyssal","Bioluminescent jellyfish, crushing midnight blue, coral trenches, and oceanic mystery.","03045E 00B4D8 7209B7 000000","Midnight Trench|Bioluminescent Cyan|Deep Violet|Abyss Black","Brass diving helmet|Glass specimen jar|Glowing jellyfish lamp"],
["Tidepool","Anemone greens, barnacle shells, wet granite, and salty coastal discovery.","2A9D8F E0DCD3 5C677D E76F51","Sea Anemone|Barnacle White|Wet Granite|Starfish Coral","Bucket of seashells|Magnifying glass|Salt-crusted canvas sneakers"],
["Mushroom Forest","Forest floor fungi, spotted toadstools, damp logs, and woodland foraging.","C1121F F8F9FA 6B4423 556B2F","Amanita Red|Spore White|Rotting Log|Forest Moss","Wicker foraging basket|Folding mushroom knife|Botanical field guide"],
["Cherry Blossom / Sakura","Delicate petals drifting in a spring breeze, matcha tea, and wooden temple bridges.","FFB7C5 FFF0F3 708238 5C4033","Sakura Petal|Blossom Mist|Matcha Green|Bridge Timber","Lacquered bento box|Ceramic matcha bowl|Pressed cherry blossom"],
["Lavender Field","Endless rows of fragrant blooms under a warm Provençal summer sun.","7B2CBF C77DFF 8FA998 F4EFE6","Bloom Violet|Sunlit Lavender|Silvery Stem|Linen Sunhat","Bundled dried lavender|Woven market basket|Glass essential oil bottle"],
["Sunflower Meadow","Towering golden blooms, warm late-summer afternoons, denim overalls, and honeybees.","FFB703 3D2B1F 80B918 8ECAE6","Petal Gold|Seed Brown|Stalk Green|Summer Sky","Mason jar of wildflowers|Woven straw hat|Vintage bicycle"],
["Volcanic / Basalt","Black lava rock, glowing magma veins, geothermal steam, and stark elemental power.","121212 FF5400 6C757D D90429","Basalt Black|Magma Orange|Volcanic Ash|Ember Red","Chunk of porous lava rock|Obsidian arrowhead|Cast-iron skillet"],
["Crystal Cave","Shimmering geode caverns, quartz clusters, subterranean pools, and prismatic light.","9D4EDD CAF0F8 2B2D42 FFAFCC","Amethyst|Quartz Ice|Cavern Stone|Rose Quartz","Raw amethyst geode|Brass miner’s lantern|Faceted crystal prism"],
["Arctic Aurora","Shimmering northern lights in emerald and violet over endless frozen tundra.","0B132B 00FF87 9D4EDD F8F9FA","Polar Night|Aurora Green|Magnetic Violet|Snowdrift","Fur-lined parka hood|Insulated thermos|Brass compass"],
["Bayou","Spanish moss hanging from cypress trees, murky waters, fireflies, and Southern gothic mystery.","2D3A3A 6B705C 3D2B1F F9C74F","Bayou Water|Spanish Moss|Cypress Bark|Firefly Light","Wooden rowboat oar|Wrought-iron lantern|Glass jar of fireflies"],
["Alpine Meadow","Wildflowers blooming at high altitude beneath jagged snow-capped mountain peaks.","48CAE4 80B918 FFBE0B ADB5BD","Mountain Sky|Alpine Grass|Buttercup|Granite Peak","Enamel camping mug|Canvas backpack|Pressed edelweiss flower"],
["Apple Orchard","Crisp autumn apple harvests, wooden cider presses, woven baskets, and dappled sunlight.","9B2226 CA6702 606C38 D4A373","Honeycrisp Red|Spiced Cider|Orchard Leaf|Woven Bushel","Wooden bushel basket|Glass jug of apple cider|Paring knife"],
["Sandstone Canyon","Towering rock formations, desert wind, juniper trees, and dramatic sunset shadows.","BC6C25 DDA15E 283618 0077B6","Red Rock|Canyon Sand|Desert Juniper|High Desert Sky","Canteen with leather strap|Topographic trail map|Weathered wide-brim hat"],
["Bamboo Forest","Towering stalks, filtered light, rustling wind, and serene stone pathways.","2D6A4F 95D5B2 6C757D 1B4332","Bamboo Stalk|Filtered Leaf|Path Stone|Deep Shade","Woven bamboo tea whisk|Stone lantern|Bamboo flute"],
["Glacier","Ancient compressed ice, crevasses, crisp polar air, and stark mineral beauty.","0096C7 CAF0F8 FFFFFF 495057","Glacial Blue|Ice Crystal|Snowpack|Moraine Rock","Steel ice axe|Polarized glacier goggles|Aluminum thermos"],
["Starlight Desert","Cool midnight sand dunes beneath an unobstructed Milky Way sky.","0B132B C2B280 E0E1DD 3D405B","Desert Night|Moonlit Dune|Milky Way|Shadow Ridge","Woven wool blanket|Brass telescope|Silver lantern"]
].forEach(r=>A.push(mk(r[0],r[1],r[2],r[3],r[4],D3)));
const D4="2026-12-17";
[
["High Fantasy","Elven silverwork, ancient leather tomes, enchanted forests, and noble quests.","1B4332 C5A059 F4EFE6 780000","Elven Forest|Crown Gold|Scroll Vellum|Royal Cloak","Wax-sealed parchment map|Silver leaf brooch|Ornate longsword hilt"],
["Dark Fantasy","Ruined gothic cathedrals, ash-covered battlefields, cursed relics, and grim resilience.","121212 590D22 6C757D 3D312E","Ash Black|Dried Blood|Tarnished Steel|Scorched Wood","Notched iron broadsword|Cracked skull candleholder|Tattered hooded cloak"],
["Mermaid Lagoon","Iridescent scales, seafoam pearls, sunken shipwrecks, and sunlit turquoise lagoons.","00B4D8 E0AAFF FFAFCC 90E0EF","Lagoon Teal|Iridescent Pearl|Coral Blush|Seafoam","Scallop shell compact|Strand of freshwater pearls|Sea-glass bottle"],
["Knight’s Honor","Polished plate armor, heraldic banners, tournament grounds, and chivalric honor.","ADB5BD 780000 D4AF37 2B2D42","Polished Steel|Heraldic Crimson|Gilt Trim|Chainmail","Steel gauntlet|Embroidered heraldic shield|Leather sword belt"],
["Alchemist","Bubbling glass alembics, dried herbs, mortar and pestle, and arcane manuscripts.","2D4739 D4A373 B5835A 2B2118","Herbal Elixir|Amber Glass|Brass Scale|Apothecary Wood","Stone mortar and pestle|Corked glass potion vial|Brass balance scale"],
["Astrology / Celestial","Zodiac wheels, sun-and-moon motifs, indigo velvet, and brass astrolabes.","10002B FF9E00 E0E1DD 5A189A","Cosmos Indigo|Sun Gold|Moon Silver|Nebula Purple","Brass armillary sphere|Embroidered zodiac tapestry|Crystal gazing ball"],
["Fae / Changeling","Wild woodland magic, mushroom rings, mischievous charm, and twilight glamour.","3A4F41 CDB4DB C5A059 8F9779","Deep Thicket|Glamour Violet|Fae Gold|Lichen","Ring of dried rowan berries|Silver hand mirror|Mossy crown"],
["Dragon’s Hoard","Hoarded gold coins, obsidian scales, smoky mountain caverns, and ancient fire.","1A1A1A D90429 D4AF37 495057","Obsidian Scale|Dragonfire|Hoarded Gold|Cave Smoke","Gilded chalice|Charred dragon scale|Heavy iron chest key"],
["Druid Grove","Standing stone circles, oak mistletoe, seasonal solstices, and earthbound wisdom.","283618 8D877D DDA15E A3B18A","Sacred Oak|Megalith Stone|Solstice Amber|Mistletoe","Carved wooden staff|Bundle of dried mistletoe|Engraved rune stones"],
["Pirate / Nautical","Weathered galleons, brass spyglasses, treasure maps, and stormy high seas.","1D3557 5C4033 D4AF37 780000","Stormy Sea|Ship Timber|Doubloon Gold|Captain’s Coat","Collapsible brass spyglass|Burnt-edge treasure map|Compass rose"],
["Necromancer","Bone carvings, black candles, ancient catacombs, and eerie emerald soul-fire.","0A0A0A E5DEC9 00FF87 4A4E69","Catacomb Black|Aged Bone|Soul Fire|Crypt Slate","Carved bone talisman|Melted candle|Leather-bound grimoire"],
["Arcane Scholar","Floating spellbooks, glowing runes, astronomical towers, and midnight study.","1B263B 00F0FF C5A059 4A1525","Tower Midnight|Rune Cyan|Gilt Binding|Velvet Robe","Glowing crystal orb|Silver astrolabe|Inkwell with quill"],
["Siren","Storm-tossed cliffs, dark ocean waves, shipwrecked pearls, and haunting twilight melodies.","0D1B2A 415A77 D8E2DC 1A0F14","Abyssal Blue|Storm Wave|Sea Pearl|Wet Rock","Carved bone comb|Pearl-encrusted mirror|Driftwood harp"],
["Gargoyle / Cathedral","Rain-streaked stone spires, stained-glass rose windows, incense, and gothic arches.","6C757D 780000 1D4E89 2B2D42","Carved Limestone|Stained Ruby|Stained Cobalt|Lead Came","Brass incense censer|Stone gargoyle statuette|Stained-glass panel"],
["Clockwork / Automaton","Intricate brass gears, porcelain faces, wind-up keys, and delicate mechanical life.","B5835A FAF3E0 3D405B 8C2F39","Gear Brass|Porcelain Face|Tempered Steel|Velvet Lining","Ornate brass wind-up key|Exposed pocket watch|Mechanical songbird"]
].forEach(r=>A.push(mk(r[0],r[1],r[2],r[3],r[4],D4)));
const D5="2026-12-19";
[
["Cassette Futurism","Chunky computers, tactile mechanical switches, CRT glow, and 1970s spaceflight.","D8CFC4 00FF41 FF5400 2B2D42","Retro Plastic|Phosphor Green|Hazard Orange|Console Grey","Chunky mechanical keyboard|Magnetic reel-to-reel tape|CRT monitor"],
["Solarpunk Tech","Wood-paneled electronics, living moss walls, kinetic wind sculptures, and clean energy.","2D6A4F D4A373 FFB703 F8F9FA","Living Wall|Bamboo Casing|Solar Cell|Ceramic White","Wooden-cased tablet|Miniature wind turbine|Terrarium desk lamp"],
["Analog Horror","Grainy VHS static, emergency broadcast tones, late-night television, and uncanny nostalgia.","121212 0000FF D90429 ADB5BD","Static Black|VCR Blue Screen|Alert Red|Snow Static","Unlabeled VHS tape|Bulky CRT television|Handheld camcorder"],
["Y2K Cyber Chrome","Chrome exoskeletons, liquid metal, futuristic rave visors, and millennium club flyers.","C0C0C0 00B4D8 FFFFFF 1A1A1D","Liquid Chrome|Ice Blue|Gloss White|Carbon Black","Wrap-around sunglasses|Metallic puffer vest|Translucent CD case"],
["Cyberprep","Sleek, utopian cities, holographic displays, spotless architecture, and smart wearables.","FFFFFF 00F0FF E9ECEF 38B000","Utopian White|Hologram Blue|Brushed Aluminum|Bio-Accent","Transparent glass tablet|Sleek AR glasses|Minimalist pod chair"],
["Low-Poly / PS1","Nostalgic 1990s 3D video game graphics, pixelated textures, and jagged dreamscapes.","577590 90BE6D F9C74F 2B2D42","Fog Horizon|Pixel Grass|Polygon Gold|Shadow Mesh","Game controller|Memory card|Jewel-case game disc"],
["Digital Glitch","Corrupted digital files, RGB color splitting, neon artifacts, and chaotic internet art.","FF0054 00FF87 0050FF 0A0A0A","Red Channel|Green Channel|Blue Channel|Dead Pixel","Cracked LCD screen|Tangled HDMI cables|Neon acrylic visor"],
["Terminal / Hacker","Scrolling code, dark mechanical keyboards, hoodies, and late-night server rooms.","0A0A0A 00FF41 2B2D42 ADB5BD","Terminal Black|Matrix Green|Server Rack|Keycap Grey","Custom mechanical keyboard|Matte laptop|Tangle of Ethernet cables"],
["Retro-Computing","Floppy disks, dot-matrix printers, rainbow-striped logos, and 1980s home offices.","E5DEC9 4A5568 FF5400 2A9D8F","Beige Tower|Monitor Bezel|Floppy Label|Screen Teal","3.5-inch floppy disk|Coiled telephone cord|Trackball mouse"],
["Orbital Station","Zero-gravity observation decks, padded walls, velcro straps, and Earthrise views.","F8F9FA 0077B6 FF5400 495057","Module White|Earth Blue|Flight Suit Orange|Airlock Steel","Freeze-dried food pouch|Floating pen on a tether|Window viewport"],
["Mob Wife","Faux fur coats, bold gold jewelry, espresso martinis, and unapologetic 1990s maximalist glamour.","121212 D4AF37 800020 C87D55","Faux Fur Black|Chunky Gold|Vamp Red|Leopard Print","Oversized gold hoop earrings|Leopard-print coat|Coupe glass of espresso martini"],
["Tomato Girl","Mediterranean vacation style, linen sundresses, bright accents, and sun-kissed skin.","E63946 FAF3E0 606C38 F4A261","Heirloom Tomato|Crisp Linen|Basil Leaf|Terracotta Sun","Woven raffia tote|Silk headscarf|Ceramic bowl of tomatoes"],
["Vanilla Girl","Creamy neutrals, cashmere loungewear, warm gourmand scents, and soft-focus coziness.","FAF3E0 E6CCB2 D4A373 FFFFFF","Vanilla Bean|Cashmere Cream|Caramel|Cloud Sock","Ribbed cashmere socks|Glass vanilla perfume bottle|Fluffy claw clip"],
["Office Siren","1990s corporate chic, narrow glasses, fitted button-downs, and sharp tailored pencil skirts.","1C1C1C 6C757D 800020 FFFFFF","Pinstripe Black|Charcoal Wool|Burgundy Lip|Crisp Poplin","Narrow rectangular glasses|Leather portfolio|Pointed-toe kitten heels"],
["Eclectic Grandpa","Patterned knitwear, corduroy trousers, vintage baseball caps, and playful retro comfort.","2A9D8F E9C46A E76F51 5C4033","Teal Cardigan|Mustard Corduroy|Rust Argyle|Leather Loafer","Patterned vintage sweater vest|Corduroy dad cap|Leather-strapped watch"],
["Blokette","Sporty vintage football jerseys paired unexpectedly with ballet flats, ribbons, and dainty skirts.","1D3557 FAD2E1 FFFFFF D90429","Jersey Navy|Satin Ribbon|Crisp Stripe|Team Red","Vintage soccer jersey|Satin hair bows|Leather ballet flats"],
["Scandi Girl","Effortless Copenhagen street style: oversized knits, straight denim, and claw clips.","FFB7C5 3B5998 FFBE0B F8F9FA","Pastel Knit|Vintage Denim|Butter Yellow|Sneaker White","Chunky sweater|Tortoiseshell claw clip|Woven leather tote"],
["Dark Feminine","Mysterious, alluring evening elegance with lace, dark florals, velvet, and confident poise.","0A0A0A 590D22 D4AF37 2B2D42","Midnight Velvet|Black Cherry|Gold Perfume|Smoky Shadow","Cut-crystal perfume flacon|Lace gloves|Lipstick tube"],
["Light Feminine","Soft, radiant daytime grace with flowing chiffon, pearl accents, and pastel florals.","FFF0F3 F8F9FA F4ACB7 E6C27A","Blush Chiffon|Pearl White|Peony Pink|Dainty Gold","Freshwater pearl bracelet|Floral silk scarf|Leather handbag"],
["Coastal Cowgirl","Sun-bleached cowboy boots, breezy lace dresses, turquoise jewelry, and beach bonfires.","F8F9FA D2B48C 48CAE4 8D99AE","Eyelet Lace|Suede Boot|Turquoise Stone|Driftwood","Worn leather cowboy boots|Woven straw cowboy hat|Turquoise cuff bracelet"],
["Avant-Garde","Experimental sculptural silhouettes, asymmetric tailoring, monochrome drama, and wearable art.","0A0A0A F8F9FA 6C757D D90429","Architectural Black|Gallery White|Raw Slate|Single Slash Red","Sculptural pleated coat|Geometric platform boots|Asymmetrical silver ring"],
["Model Off-Duty","Effortless NYC street style with oversized leather blazers, straight-leg jeans, and dark sunglasses.","121212 457B9D FFFFFF 495057","Leather Blazer|Vintage Denim Blue|Baby Tee|Asphalt","Oversized leather jacket|Rectangular sunglasses|Iced matcha cup"],
["Preppy / Ivy League","Classic collegiate heritage, Oxford shirts, crest blazers, and autumn campus quads.","1B263B 780000 C2B280 2D4739","Varsity Navy|Crimson Tie|Chino Khaki|Ivy Green","Striped silk necktie|Leather penny loafers|Canvas varsity tote"],
["Athleisure","Sleek matching workout sets, oversized hoodies, crisp sneakers, and wellness errands.","2B2D42 E9ECEF FFFFFF 8FA998","Slate Legging|Heather Grey|Crew Sock|Matcha","Insulated stainless tumbler|Crew socks|Sleek baseball cap"],
["Boho Chic","Flowing maxi skirts, layered silver rings, fringed suede bags, and sunlit artisan markets.","C87D55 FAF3E0 2A9D8F 8B5E34","Cognac Suede|Crochet Cream|Turquoise|Tooled Leather","Fringed crossbody bag|Stack of silver rings|Wide-brimmed felt hat"],
["Pottery Studio","Cool wet stoneware clay, wooden ribs, splattered canvas aprons, and kiln-fired glazes.","A68A64 E0DCD3 457B9D 5C4033","Raw Stoneware|Slip Cream|Celadon Glaze|Wooden Rib","Wooden pottery rib|Bisque-fired mug|Clay-stained canvas apron"],
["Printmaking / Letterpress","Heavy cotton rag paper, oil-based block ink, carved linoleum, and lead type.","121212 FAF3E0 9B2226 6C757D","Relief Ink|Cotton Rag|Linocut Red|Lead Type","Rubber ink brayer|Carved linoleum block|Wooden drawer of letterpress type"],
["Darkroom Photography","A safelight glow, chemical trays, hanging wet negatives, and tactile silver prints.","780000 0A0A0A D8CFC4 495057","Safelight Red|Darkroom Black|Photo Paper|Film Strip","Metal film developing tank|Strip of 35mm negatives|Wooden clothespins"],
["Botanical Illustration","Delicate watercolor washes, fine-liner ink pens, magnifying loupes, and herbarium sheets.","606C38 F7F3EE C9184A 3D312E","Leaf Wash|Hot-Press Paper|Petal Pigment|Sepia Nib","Sable watercolor brush|Brass jeweler’s loupe|Pressed botanical specimen"],
["Bookbinding","Marbled endpapers, waxed linen thread, bone folders, and gilded leather spines.","590D22 1D4E89 D4AF37 F4EFE6","Morocco Leather|Marbled Blue|Gold Tooling|Signature Paper","Smooth bone folder|Spool of waxed linen thread|Marbled paper sheet"],
["Stained Glass Workshop","Jewel-toned glass shards, copper foil tape, soldering irons, and sunlit windows.","D90429 FFB703 0077B6 495057","Ruby Glass|Amber Glass|Cobalt Glass|Lead Solder","Glass scorer tool|Roll of copper foil|Stained-glass sun catcher"],
["Textile / Weaving Loom","Hand-dyed wool skeins, wooden shuttles, raw linen warps, and tactile tapestries.","C66B3D 1D3557 E9C46A F4EFE6","Madder Terracotta|Indigo Vat|Weld Yellow|Raw Warp","Wooden boat shuttle|Skein of hand-dyed wool|Brass tapestry comb"],
["Calligraphy / Scriptorium","Sumi ink stones, pointed brass nibs, deckle-edged envelopes, and wax seals.","121212 F7F3EE 800020 C5A059","India Ink|Deckle Paper|Sealing Wax|Brass Holder","Oblique pen holder|Carved inkstone|Brass wax seal stamp"],
["Zine / DIY Press","Photocopied collages, staple-bound booklets, cut-out magazine letters, and punk spirit.","F8F9FA 121212 FF0054 FFBE0B","Copy Paper|Toner Black|Highlighter Pink|Construction Yellow","Heavy-duty stapler|Glue stick|Stack of photocopied zines"],
["Sculpture Atelier","Marble dust, steel calipers, wet armature clay, and dramatic skylight shadows.","E9ECEF 8D99AE 5C5346 2B2D42","Marble Dust|Plaster Cast|Modeling Clay|Iron Armature","Wooden sculpting calipers|Plaster hand cast|Wire-end clay tool"]
].forEach(r=>A.push(mk(r[0],r[1],r[2],r[3],r[4],D5)));
const D6="2026-12-20";
[
["Rainy Tokyo Night","Neon kanji reflections on wet asphalt, clear plastic umbrellas, and glowing vending machines.","0D1B2A FF007F 00F0FF ADB5BD","Midnight Asphalt|Neon Pink|Vending Cyan|Rain Mist","Clear vinyl umbrella|Canned hot coffee|Glowing neon sign"],
["Subway Commuter","Fluorescent train cars, scuffed leather boots, wired headphones, and paperback novels.","495057 FF9F1C 121212 E9ECEF","Steel Car|Seat Orange|Coat Black|Tile White","Metro transit card|Dog-eared paperback|Wired headphones"],
["Rooftop Golden Hour","City water towers, string lights, brick parapets, and sunset over concrete skylines.","E76F51 FF9F1C 4A5568 F4E4BA","Sunset Brick|String Light|Skyline Haze|Warm Glow","Strand of outdoor bulb lights|Folding lawn chair|Glass soda bottle"],
["Vinyl Record Shop","Wooden crates, worn cardboard sleeves, warm tube amplifiers, and dusty afternoon sunbeams.","5C4033 121212 D4A373 FF5400","Record Crate|Vinyl Groove|Cardboard Sleeve|Amplifier Glow","12-inch vinyl LP|Turntable tonearm|Stamped paper record bag"],
["24-Hour Laundromat","Spinning dryers, detergent bottles, a fluorescent glow, and late-night solitude.","CAF0F8 FF9F1C F8F9FA 48CAE4","Fluorescent Blue|Plastic Basket|Tile White|Detergent Aqua","Wire rolling laundry cart|Box of detergent powder|Stack of quarters"],
["Skatepark Concrete","Sun-baked bowls, colorful grip tape, scuffed suede shoes, and late-afternoon energy.","ADB5BD D90429 2B2D42 8ECAE6","Smooth Concrete|Deck Graphic|Scuffed Suede|Open Sky","Sticker-covered skateboard|Metal skate tool|Canvas backpack"],
["Brutalist Garden","Raw concrete planters overtaken by wild ivy, ferns, and architectural shadows.","8D99AE 2D6A4F 2B2D42 80B918","Raw Concrete|Creeping Ivy|Deep Shadow|Moss Accent","Concrete geometric planter|Trailing ivy vine|Steel watering can"],
["Chinatown Midnight","Paper lanterns, steam rising from noodle stalls, neon signs, and bustling alleys.","D90429 FFB703 121212 00BBF9","Lantern Red|Lantern Gold|Night Alley|Neon Accent","Bamboo steamer basket|Paper lantern|Porcelain soup spoon"],
["Jazz Club","Smoky stage lights, gleaming brass saxophones, velvet booths, and clinking rocks glasses.","0D1B2A D4AF37 590D22 F4A261","Stage Indigo|Saxophone Brass|Velvet Booth|Amber Whiskey","Brass trumpet|Heavy crystal rocks glass|Upright bass scroll"],
["Abandoned Greenhouse","Shattered glass panes, overgrown wild vines, rusted iron frames, and quiet reclamation.","4A5D4E 8D7B68 CED4DA 2B2D42","Overgrown Vine|Rusted Iron|Broken Glass|Shadow Corner","Cracked terracotta pot|Rusted iron latch|Wild ivy tendril"],
["Bakery Morning","Flour-dusted wooden counters, flaky golden croissants, warm ovens, and early dawn light.","F4E4BA FAF6F0 8B5E34 D4A373","Pastry Crust|Pastry Flour|Baguette Bake|Warm Butter","Wooden rolling pin|Wire cooling rack|Linen bread bag"],
["Tea Sommelier","Cast-iron teapots, loose-leaf tins, delicate glass infusers, and tranquil afternoon rituals.","708238 4A2C2A 1C1C1C F5F0E6","Sencha Green|Oolong Amber|Cast Iron|Porcelain Cup","Cast-iron tetsubin teapot|Bamboo tea scoop|Tin of loose-leaf tea"],
["Sunday Newspaper","A sunlit breakfast table, crisp newsprint, soft-boiled eggs, and slow morning coffee.","E9ECEF 121212 FFB703 4A2C2A","Newsprint|Printer Ink|Egg Yolk|Filter Coffee","Folded broadsheet newspaper|Ceramic egg cup|Stainless coffee pot"],
["Apothecary Kitchen","Hanging bundles of dried herbs, glass jars, wooden spoons, and simmering broths.","606C38 BC6C25 8B5E34 F4EFE6","Dried Rosemary|Amber Jar|Olive Wood|Linen Towel","Glass apothecary jar|Bundle of hanging thyme|Carved wooden spoon"],
["Blanket Fort","Fairy lights draped over sheets, stacks of pillows, flashlight beams, and childhood wonder.","FFF3B0 F8EDEB BDE0FE 2B2D42","Fairy Light|Cotton Sheet|Pillow Pastel|Cozy Shadow","String of fairy lights|Heavy flashlight|Stack of patterned pillows"],
["Rainy Windowpane","Condensation droplets on glass, oversized knit socks, hot soup bowls, and gray skies.","8D99AE E9ECEF 9E472A D8CFC4","Rainy Sky|Window Mist|Tomato Soup|Wool Sock","Deep ceramic soup bowl|Cable-knit wool socks|Fogged window glass"],
["Picnic in the Park","A gingham blanket on the grass, a wicker basket, fresh strawberries, and hardcover books.","D90429 FFFFFF 80B918 D4A373","Gingham Red|Gingham White|Park Lawn|Wicker","Gingham blanket|Woven picnic hamper|Punnet of strawberries"],
["Candlelit Bath","A clawfoot tub, floating flower petals, flickering tapers, and steamy botanical relaxation.","FAF3E0 D4A373 F4ACB7 8FA998","Warm Steam|Candlelight|Rose Petal|Eucalyptus","Brass chamberstick holder|Glass jar of bath salts|Natural sea sponge"],
["Quiltmaker","Patchwork cotton scraps, wooden sewing boxes, vintage thimbles, and heirloom handwork.","9B2226 1D4E89 E9C46A FAF6F0","Calico Red|Indigo Patch|Mustard Print|Muslin Backing","Brass sewing thimble|Wooden spool of thread|Folded patchwork quilt"],
["Attic Treasure","Dusty cedar trunks, yellowed photo albums, lace wedding veils, and forgotten family history.","6B4423 D8CFC4 8D99AE C5A059","Cedar Trunk|Sepia Photo|Attic Dust|Tarnished Frame","Leather-strapped steamer trunk|Stack of sepia postcards|Brass padlock"],
["Indoor Pool","Empty tiled pools, turquoise water reflections, chlorine air, and tranquil solitude.","00B4D8 90E0EF FFFFFF CAF0F8","Pool Tile Blue|Water Ripple|Grout White|Chlorine Mist","Chrome pool ladder|Inflatable pool ring|Ceramic tile"],
["Cloud Drift","Drifting cumulus clouds, sunlit sky gradients, weightless daydreams, and soft horizons.","FFFFFF A2D2FF FFAFCC CDB4DB","Cumulus White|Sky Blue|Sunset Cloud|Twilight Mist","Airplane window frame|Feather|Silk sleeping mask"],
["Mirror / Reflection","Infinite reflections, silvered antique glass, distorted symmetry, and quiet introspection.","E9ECEF ADB5BD 2B2D42 D4AF37","Silver Glass|Reflection Grey|Shadow Depth|Gilt Frame","Beveled hand mirror|Glass prism|Silver tray"],
["Clockwork Time","Ticking pendulums, hourglass sand, antique pocket watches, and fleeting moments.","B5835A E6CCB2 2B2118 F4F1DE","Brass Gear|Hourglass Sand|Grandfather Oak|Clock Face","Glass hourglass|Open-face pocket watch|Brass pendulum"],
["Paper & Origami","Crisp folded creases, translucent vellum, delicate paper cranes, and geometric patience.","FAF6F0 E63946 457B9D D8CFC4","Washi White|Origami Red|Indigo Fold|Crease Shadow","Folded paper crane|Bamboo bone folder|Stack of patterned origami paper"],
["Monochrome / Noir","Pure black, white, and silver gradients emphasizing stark shadow, texture, and form.","000000 495057 ADB5BD FFFFFF","Pure Black|Charcoal|Silver|Pure White","Film photograph|Marble chess piece|Silver fountain pen"],
["Kaleidoscope","Symmetrical stained-glass patterns, shifting jewel colors, and hypnotic optical wonder.","FF0054 00BBF9 FFBE0B 7209B7","Ruby Shard|Sapphire Shard|Topaz Shard|Amethyst Shard","Brass kaleidoscope tube|Faceted glass marbles|Stained-glass mirror"],
["Porcelain & Cracks","Delicate china, hairline crazing, fragile beauty, and quiet museum stillness.","FFFFFF E9ECEF 4A5568 8FA998","Bone China|Glaze Shadow|Hairline Crack|Celadon Tint","Cracked porcelain figurine|Velvet display cushion|Glass museum dome"],
["Velvet & Smoke","Heavy theatrical drapes, curling incense smoke, dim amber lights, and sensual mystery.","590D22 121212 ADB5BD D4A373","Crushed Burgundy|Stage Black|Incense Smoke|Dim Amber","Heavy velvet curtain tassel|Brass incense burner|Glass coupe"],
["Labyrinth","Hedge mazes, mossy stone walls, brass keys, and mysterious winding pathways.","2D4739 6C757D C5A059 1B2620","Boxwood Hedge|Stone Wall|Master Key|Maze Shadow","Ornate iron key|Hand-drawn maze map|Stone sundial"],
["Train Travel / Orient Express","Velvet sleeper compartments, brass luggage racks, dining cars, and passing landscapes.","1B263B D4AF37 780000 D8CFC4","Pullman Navy|Brass Rail|Dining Velvet|Linen Tablecloth","Leather-bound passport holder|Brass luggage tag|Porcelain dining car cup"],
["Observatory","Giant rotating copper domes, brass star wheels, midnight quiet, and cosmic discovery.","10002B B5835A E0E1DD 3D405B","Observatory Night|Copper Dome|Star Chart|Steel Gear","Rotating planisphere star wheel|Brass telescope eyepiece|Astronomy logbook"],
["Board Game Night","Wooden meeples, polyhedral dice, warm living room lamps, and friendly strategy.","8B5E34 D90429 0077B6 F4E4BA","Game Board Wood|Red Meeple|Blue Token|Cardstock","Set of polyhedral dice|Wooden chess clock|Velvet drawstring bag"],
["Arcade / Token","Glowing cabinet marquees, clinking brass tokens, pixelated high scores, and neon carpets.","121212 FF007F FFBE0B 00F0FF","Arcade Carpet|Neon Joystick|Brass Token|Screen Glow","Brass arcade token|Ball-top joystick|Paper ticket strip"],
["Circus / Vintage Carnival","Striped canvas tents, brass calliope pipes, ticket booths, and nostalgic spectacle.","D90429 FAF3E0 FFB703 1D3557","Big Top Red|Canvas Cream|Marquee Bulb|Ringmaster Blue","Roll of paper raffle tickets|Striped carnival tent flag|Brass megaphone"],
["Museum Archive","Cotton gloves, acid-free specimen boxes, brass label holders, and preserved history.","E9ECEF FFFFFF B5835A 495057","Archive Box|Cotton Glove|Brass Label|Catalog Ink","Pair of archival gloves|Acid-free storage box|Brass magnifier"],
["Lighthouse Keeper","Crashing coastal waves, spiral iron stairs, brass Fresnel lenses, and windswept solitude.","D90429 FFFFFF 1D3557 FFB703","Tower Stripe|Whitewash|North Sea|Beacon Light","Brass oil lamp|Heavy knit fisherman sweater|Leather-bound weather log"],
["Post Office / Snail Mail","Rubber date stamps, airmail stripes, wax seals, and thoughtful handwritten letters.","D4A373 D90429 00509D FAF6F0","Kraft Envelope|Airmail Red|Airmail Blue|Stationery","Wooden rubber date stamp|Sheet of postage stamps|Brass letter opener"],
["Botanical Apothecary","Dropper bottles, dried lavender, handwritten labels, and natural remedies.","6B4423 606C38 F4EFE6 D4A373","Amber Glass|Dried Herb|Apothecary Label|Cork Stopper","Glass dropper bottle|Corked specimen vial|Wooden herb press"],
["Ski Lodge Retro","1970s striped ski suits, wooden skis, crackling fireplaces, and hot toddies.","FF5400 1D4E89 5C2C16 F8F9FA","Retro Ski Orange|Alpine Blue|Log Cabin|Snowcap","Vintage wooden skis|Knitted pom-pom beanie|Enamel campfire mug"]
].forEach(r=>A.push(mk(r[0],r[1],r[2],r[3],r[4],D6)));





const h=(n,d,w,v,y,hx,nm,pr,pt)=>{const H=hx.split(' '),N=nm.split('|');return [n,d,H.map((x,i)=>['#'+x,N[i]]),pr.split('|'),{w:w,v:v,d:y,p:pt}]};
const H=[
h("Spider-Man","Spandex, web-lines, and a friendly neighborhood skyline.","Marvel","Classic",1962,"D71920 1560BD 171717 FFFFFF","Spandex Red|Skyline Blue|Web-Line Black|Mask-Eye White","Wrist web-shooters|Press-pass camera|Patched mask"),
h("Moon Knight","A pale hooded figure moving through the night like a moonbeam.","Marvel","Classic",1975,"F4F1E8 B9C1CB 333B49 10131B","Moonlit Linen|Crescent Silver|Midnight Cowl|Cairo Midnight","Crescent darts|Bird-skull of Khonshu|Tattered cape"),
h("Scarlet Witch","Crimson spellwork and a crown that hums with chaos.","Marvel","Classic",1964,"A71930 64152E 171326 D9A0A9","Chaos Red|Dried Rose|Hex Night|Petal Blush","Winged headdress|Worn spellbook|Cape clasp"),
h("Raven","Cloaked in twilight violet, calm on the surface and storming within.","DC","Classic",1980,"332052 171322 7770A6 C5C1D5","Azarathian Violet|Cloak Shadow|Soul-Self Lavender|Moonmist","Hooded cloak|Chakra gem|Tattered spellbook"),
h("Black Panther","Stealth black with a quiet shimmer of vibranium.","Marvel","Classic",1966,"090909 29243A 7560A8 C7B6A0","Vibranium Black|Wakandan Night|Heart-Herb Violet|Savanna Dust","Vibranium claws|Kimoyo beads|Heart-shaped herb"),
h("Zatanna","Stage-door glamour with a spell hidden in every sleeve.","DC","Classic",1964,"111111 FFFFFF 263C70 B9A0C9","Stage Tuxedo|Starched Cuff|Velvet Curtain|Smoke Lilac","Silk top hat|Wand|Marked card deck"),
h("Venom","Ink-black menace with a flash of white teeth.","Marvel","Classic (Eddie Brock)",1988,"050505 242424 F4F4F4 7C183A","Symbiote Ink|Wet Tar|Fang White|Tongue Crimson","Press camera|Bell-tower rope|Jar of goo"),
h("Storm","Black and white lines against a sky about to break.","Marvel","Classic",1975,"111111 F4F4F4 A8AEBB D5C7A2","Thunderhead Black|Lightning White|Rain Silver|Savanna Sand","Silver tiara|Floor-length cape|Rooftop garden pot"),
h("Doctor Strange","Sanctum blue, a crimson cloak, and a touch of golden magic.","Marvel","Classic",1963,"B52A31 1C315B E3B64F 29202C","Levitation Red|Sanctum Blue|Agamotto Gold|Grimoire Dusk","Eye of Agamotto amulet|Cloak of Levitation|Sling Ring"),
h("Nightcrawler","Midnight blue, circus red, and a smoky teleport trail.","Marvel","Classic X-Men",1975,"244A9A 171B2A D83D38 E5C8A8","X-Uniform Blue|Teleport Smoke|Circus Red|Candle Cream","Rosary beads|Trapeze bar|Fencing sabre"),
h("Hela","Forest-dark armor and a crown of antlers over a throne of shadow.","Marvel","Classic",1964,"101D18 315B43 C2A45B 090909","Helheim Pine|Death-Goddess Green|Antler Gold|Void Black","Antlered crown|Necrosword|Mist-weave cloak"),
h("Wolverine","Rugged browns and tans with a spark of yellow.","Marvel","Brown & Tan",1974,"A66C3B D8B77A 28231F E6C849","Brown-Suit Leather|Tan Panel|Soot|Claw-Fight Yellow","Adamantium claws|Cigar stub|Scuffed biker jacket"),
h("Black Canary","Smoky bar light, leather, and a flash of canary yellow.","DC","Classic",1947,"111111 F2D44D E8E2D6 6B4A37","Leather Jacket|Canary Yellow|Bar-Light Cream|Whiskey Brown","Fishnet tights|Motorcycle jacket|Vintage microphone"),
h("Silver Surfer","Liquid chrome gliding through a cold, starlit void.","Marvel","Classic",1966,"D9DDE3 8997A8 263C5B F5F5F5","Cosmic Chrome|Starlit Steel|Void Blue|Power-Cosmic White","Silver surfboard|Polished chrome sphere|Folded star map"),
h("She-Hulk","Jade strength dressed for court in purple and cream.","Marvel","Classic",1980,"5B9B58 6E3D91 F2E9D9 202020","Jade Skin|Courtroom Purple|Legal-Pad Cream|Briefcase Black","Leather briefcase|Gavel|Legal pad"),
h("Ghost Rider","Black leather, bone white, and a skull wrapped in flame.","Marvel","Classic",1972,"111111 F5E7D0 E66A21 A82219","Leather Black|Bone Skull|Hellfire Orange|Ember Red","Spiked chain|Chopper motorcycle|Flaming skull helmet"),
h("Supergirl","A Kansas-sky blue suit with a bright red cape.","DC","Classic",1959,"1766B2 D92B35 F1C94C FFFFFF","Krypton Blue|Cape Red|Sun-Lamp Yellow|Kansas Cloud","Cape|Gold belt buckle|Kryptonite shard"),
h("Man-Thing","Murky swamp greens where something old is watching.","Marvel","Classic",1971,"233D2B 536C3C 8C7954 171D16","Everglades Murk|Bog Moss|Rotted Cypress|Swamp Night","Tangle of vines|Glowing mushroom|Rusted swamp lantern"),
h("Iron Fist","Jade and gold, calm as a temple at dawn.","Marvel","Classic",1974,"267447 B9A54D E6D6B8 202020","Jade Dragon|Dragon-Scale Gold|Temple Rice Paper|Ink Brush","Dragon sash|Jade scroll|Wooden training dummy"),
h("Loki","Mischief in emerald and gold, with a trick up the sleeve.","Marvel","Classic",1962,"28523A C6A34A 171717 D9D0B7","Mischief Green|Horned-Helm Gold|Trickster Black|Aged Parchment","Gold horned helm|Gem cape clasp|Trick dagger"),
h("Thor","Storm-lit gold and steel, with a thunderclap waiting under the cape.","Marvel","Classic",1962,"D6B34A 41618A 8D292D C7C4BC","Asgardian Gold|Storm Steel|Cape Crimson|Mjolnir Silver","Mjolnir|Winged helm|Cape clasp"),
h("Superman","Bright primary colors and a Kansas-sky promise to catch you.","DC","Classic",1938,"1768A8 C62832 F1C94B 111827","Metropolis Blue|Cape Red|Sun-Crest Gold|Fortress Night","Daily Planet press badge|Fortress crystal|Kent-farm glasses"),
h("Captain Marvel","Starlit navy and flight-line red, burning gold at the horizon.","Marvel","Classic (Carol Danvers)",1968,"173B70 B52A35 E5B83F D8DCE5","Starforce Navy|Flight Red|Photon Gold|Cloud Silver","Gold star emblem|Pilot’s flight jacket|Vintage aviator goggles"),
h("Power Girl","Clean white, bold red, and a confident glow.","DC","Classic",1976,"F0EEE8 C72B35 1764A5 D7B34B","Arctic White|Heroine Red|Earth-Two Blue|Emblem Gold","Keyhole-cutout emblem|Flowing cape|Starr Labs ID badge"),
h("Emma Frost","Cool diamond whites and a smile as sharp as glass.","Marvel","Classic",1980,"F5F1EA D4D9E1 A7AFC0 24212B","Diamond White|Frost Glass|Hellfire Silver|Ice Shadow","Cape|Diamond shard|Hellfire Club invitation"),
h("Black Bolt","Midnight and silver, with a silence that carries more than a shout.","Marvel","Classic",1965,"111111 D2D5DC 473B69 A8A8B0","Silence Black|Tuning-Fork Silver|Inhuman Violet|Quiet Steel","Tuning-fork antenna|Silver mask|Royal Inhuman crest"),
h("Aquaman","Marigold armor against a cold, glittering deep.","DC","Classic",1941,"E87525 24744F D8B34D 172C36","Marigold Scale|Trench Green|Tide Gold|Abyss Navy","Golden trident|Scale-armor gauntlet|Conch shell"),
h("Quicksilver","Blue streaks and silver blurs, always a moment ahead.","Marvel","Classic",1964,"4D83B8 C5CED8 E9EDF1 26344C","Speed-Line Blue|Mercury Silver|Frost Streak|Dusk Run","Lightning-bolt emblem|Worn sneakers|Silver stopwatch"),
h("Star-Lord","Oxblood leather, space-bar neon, and a mixtape on repeat.","Marvel","Classic",1976,"852F35 4A5263 B88A53 242329","Oxblood Leather|Blaster Steel|Dusty Brass|Space-Bar Black","Twin element guns|Cassette player with mixtape|Visored mask"),
h("Hawkeye","Plum purple and quiet focus, one arrow from the target.","Marvel","Classic (Clint Barton)",1964,"563B83 171717 A8A8B1 D5C7A8","Archer Purple|Quiver Black|Arrowhead Steel|Bowstring Tan","Recurve bow|Trick-arrow quiver|Fingerless archery glove"),
h("Booster Gold","Future-bright blue and gold, with a sponsor on every sleeve.","DC","Classic",1986,"1768B0 DDBB45 E7E9ED 17212C","Future Blue|Trophy Gold|Sponsor White|Time-Vault Navy","Gold visor|Hovering robot sidekick|Endorsement trophy"),
h("Northstar","Arctic blue and snow white, sprinting across a windswept sky.","Marvel","Classic",1979,"1E4FA0 F2F4F8 8FB4E3 1B2236","Alpha Flight Blue|Snow-Flight White|Aurora Sky|Polar Night","Star chest emblem|Windswept scarf|Maple-leaf pin"),
h("Sentry","A golden sun over a deep-blue horizon, calm before the light gets too bright.","Marvel","Classic",2000,"E6B943 1B2A4A 1763A6 E8E4DC","Golden Sun|Void Navy|Hero Blue|Cloud White","Sunburst chest emblem|Serum vial|Gold domino mask"),
h("Namor","Sea-green depths, golden trinkets, and a prince’s temper.","Marvel","Classic",1939,"235C48 D5B24D E6C6A2 17252A","Atlantean Green|Gilded Trinket|Seashell Sand|Deep Current","Winged ankle bands|Gold royal armlets|Coral crown"),
h("The Flash","Scarlet streaks and lightning gold, humming just before the blur.","DC","Classic (Barry Allen)",1956,"C92332 F0C23D 751E2B E9E5DD","Scarlet Streak|Lightning Gold|Friction Burn|Speed-Lab White","Winged cowl|Lightning-bolt emblem|Flash ring"),
h("Iceman","Glass-clear blues and fresh snow, frozen mid-breath.","Marvel","Classic",1963,"C9E8F2 82BBD5 EAF7FA 668DAA","Glacier Glass|Frostbite|Snowdrift|Polar Shade","Ice sculpture|Frost-covered window|Chilled ice skates"),
h("Green Arrow","Sherwood greens, brass buckles, and a hood pulled low.","DC","Classic",1941,"286443 78934C D4B34B 252A25","Sherwood Green|Leaf Lining|Brass Buckle|Hood Shadow","Longbow|Boxing-glove arrow|Feathered cap"),
h("Adam Warlock","Cosmic crimson and gold, wrapped in a cocoon of starlight.","Marvel","Classic",1967,"B52C32 D5AD4B E6C5A1 29213A","Cosmic Crimson|Soul Gem Gold|Cocoon Linen|Starless Violet","Soul Gem|Broken cocoon shell|Gold-trimmed cape"),
h("Blue Beetle","Beetle blue, night-shift black, and gadgets humming in the dark.","DC","Classic (Ted Kord)",1966,"1767A5 17202D D8DCE2 B7A5D4","Beetle Blue|Night-Owl Black|Scarab Silver|Lilac Lens","Flight goggles|Model of the Bug airship|Gadget belt"),
h("Hercules","Olympian gold, lion-pelt browns, and the swagger of a demigod.","Marvel","Classic",1965,"A72B31 D8AD43 E7C4A0 5A3529","Nemean Crimson|Olympian Gold|Marble Sand|Lion-Pelt Brown","Lion-pelt cape|Wooden club|Laurel wreath"),
h("Batman","Slate, steel, and fog, with a Gotham skyline watching from a rooftop.","DC","Classic",1939,"101116 343B46 858B96 C7C9D0","Gotham Slate|Cowl Charcoal|Batarang Steel|Rooftop Fog","Batarang|Utility belt|Bat-Signal lamp"),
h("Daredevil","Rooftop reds and ash rose, a city seen through sound and touch.","Marvel","Classic",1964,"8D1728 4A101C 171719 B7A0A0","Hell’s Kitchen Red|Devil’s Maroon|Rooftop Black|Ash Rose","Billy club|Glasses|Braille-printed note"),
h("Blade","Night leather and a silver edge, hunting in the hour before dawn.","Marvel","Classic",1973,"101014 34343D 751D2A A6A6AE","Hunter Black|Night Leather|Dried Blood|Silver Edge","Silver sword|Wooden stakes|UV flashlight"),
h("Black Cat","Alley black and snow fur, with a lucky streak that never lasts.","Marvel","Classic",1979,"111116 F1F0ED 777681 642B45","Alley Black|Snow Fur|Moonlit Gray|Plum Shadow","Fur-trimmed cuffs|Grappling hook|Lucky charm"),
h("Elektra","Silk reds and ink black, quiet as a blade leaving its sheath.","Marvel","Classic",1981,"9D172B 5B1422 17171C D3C2B5","Assassin Red|Wine Silk|Midnight Ink|Paper Lantern","Twin sai|Silk sash|Ninja scroll"),
h("John Constantine","Rumpled tan, cigarette-smoke gray, and magic that costs more than it pays.","DC","Classic",1985,"B7A17E 3A3C3D 19191B 6B795E","Trench Tan|Smoke Gray|Pub Black|Ash Sage","Loosened tie|Occult tarot deck|Battered lighter"),
h("Huntress","Twilight violet over rooftop black, patient as a crossbow string.","DC","Classic (Helena Wayne)",1977,"39264F 17151D 8C79A4 D1C7D9","Twilight Violet|Rooftop Black|Lavender Dusk|Pale Orchid","Crossbow|Cape|Torn Gotham street map"),
h("Catwoman","Velvet black and moon-whisker silver, always one step from the exit.","DC","Classic",1940,"101014 34343B 777780 B9A9A2","Velvet Black|Midnight Gray|Moon Whisker|Pearl Taupe","Cat-eye goggles|Whip|Stolen emerald"),
h("Jessica Jones","Whiskey mauve, rain on the office window, and a case that won’t stay closed.","Marvel","Classic",2001,"29242C 51434B 17191E 8A6C66","Neon-Sign Shadow|Whiskey Mauve|Office Gloom|Worn Leather","Leather jacket|Private-eye case file|Rain-streaked office window"),
h("Elsa Bloodstone","Hunter red and muddy boots, with a monster always one hedgerow ahead.","Marvel","Classic",2001,"8B2635 242329 A7A0A0 5B4237","Hunter Red|Monster Black|Ash Silver|Muddy Boots","Bloodstone amulet|Double-barreled shotgun|Field journal"),
h("The Spectre","A pale hood, ghost-white cloak, and judgment drifting in on the mist.","DC","Classic",1940,"234D3A D8D9D5 17191D 8B9A78","Spirit Green|Ghost Cloak|Void Black|Mist Sage","Hood|Cloak clasp|Ghostly lantern"),
h("Cloak","Living darkness folded into indigo, with a shard of light inside.","Marvel","Classic",1982,"101020 29254D 514B83 A9A5C4","Void Ink|Nightfall Indigo|Twilight Lilac|Pale Ether","Billowing cloak|Shard of light|Rain-soaked street sign"),
h("Midnight","Cold steel and silver-white, a shadow that wears the city like armor.","Marvel","Classic",1989,"101014 252A35 737D91 D8DCE5","Midnight Hour|Charcoal Alley|Cyborg Steel|Moonlit Chrome","Cybernetic gauntlet|Cracked visor|Stolen crescent dart"),
h("Morbius","Lab-coat black and crimson serum, a scientist who stayed up too late.","Marvel","Classic",1971,"16151C 67202B A9A5AD E2DDE0","Lab Coat Black|Crimson Serum|Pale Ash|Chalk Skin","Laboratory flask|Lined cape|Cracked beaker"),
h("Shroud","Shadow suit, midnight cloak, and a night that bends around him.","Marvel","Classic",1980,"10131D 17294B 343C55 8B8D9C","Shadow Suit|Midnight Cloak|Deep Slate|Fog Gray","Cloak of darkness|Goggles|Shadow-lined glove"),
h("Archangel","Midnight plumage and steel feathers, falling slower than the sky.","Marvel","Classic",1963,"18243D 697B99 BFC7D2 34313B","Midnight Plumage|Steel Feather|Frost Silver|Dusk Graphite","Steel feather|X-Men training harness|Metal wing frame"),
h("Spawn","Hellspawn black, bone white, and a cape that never stops moving.","Image","Classic",1992,"101014 E6E4E2 A31E2B 47404D","Hellspawn Black|Bone White|Cape Crimson|Chain Gray","Tattered cape|Chain wraps|Skull mask"),
h("The Phantom","Jungle violet and skull-cave stone, a legend passed from father to son.","King Features","Classic",1936,"563A83 17151E A99AC5 C9C2B8","Jungle Violet|Skull Cave Black|Lavender Mist|Cave-Wall Stone","Skull-mark ring|Jungle drum|Trusty holster"),
h("Psylocke","Psychic purple and ninja midnight, with a flicker of orchid flame.","Marvel","Classic",1976,"542D77 21162D 9B70C1 C7A9D8","Psychic Purple|Ninja Midnight|Orchid Flame|Lilac Mist","Psychic katana|Ninja sash|Butterfly hairpin"),
h("The Question","Hat-band blue and faceless gray, a trench coat full of unanswered questions.","DC","Classic",1967,"243C65 17191D A9AEB7 D0C8B9","Hat-Band Blue|Gotham Gutter|Faceless Gray|Trench Sand","Fedora|Faceless mask|Case-file corkboard"),
h("Hello Kitty","A cozy bakery morning with a red bow and a tray of fresh cookies.","Sanrio","Classic",1974,"F5E9DF D94F67 F4C7CE B94D52","Milk Cream|Strawberry Bow|Petal Blush|Cherry Jam","Hair bow|Cookie tin|Toy piano"),
h("Kuromi","Midnight mischief in a jester hat, with a pink skull and a rebellious grin.","Sanrio","Classic",2005,"24202D 79518F E6C8DF C7B8D8","Midnight Plum|Rebel Violet|Orchid Mist|Lilac Smoke","Jester hat|Studded choker|Skull-print diary"),
h("My Melody","Forest tea parties in a pink hood, with something sweet in the oven.","Sanrio","Classic",1975,"EBA5B7 F5E8DE D88C9C B9C9AD","Rose Hood|Warm Ivory|Dusty Rose|Sage Leaf","Hood|Basket of strawberries|Tiny teapot"),
h("Cinnamoroll","A cloud café where a floppy-eared pup floats past the window.","Sanrio","Classic",2001,"F4F1EA A8C9E5 D5E5F0 B6A8D5","Cloud White|Powder Blue|Sky Mist|Dream Lilac","Café menu board|Cinnamon roll on a plate|Fluffy cloud cushion"),
h("Pompompurin","Custard-colored mornings and a brown beret on a very comfy cushion.","Sanrio","Classic",1996,"E9B85B F4D99B 8C603D F2E8D2","Butterscotch|Custard Cream|Caramel Beret|Cream Puff","Beret|Pudding cup|Plush cushion"),
h("Badtz-Maru","A cheeky penguin with spiky hair and zero interest in being cute.","Sanrio","Classic",1993,"20232A F0EEE8 8AA5B7 D5B75A","Ink Black|Icy White|Steel Blue|Mischief Gold","Skateboard|Headphones|Sticker-covered backpack"),
h("Keroppi","A lily-pad pond after a rainstorm, with one very happy frog in the middle.","Sanrio","Classic",1988,"65A95B D9E7A5 E8C95B E8F0DD","Frog Green|Lime Fizz|Sunshine|Lily Cream","Lily pad|Rain boots|Teru-teru-bozu charm"),
h("Chococat","A curious cat whose whiskers pick up every secret in town.","Sanrio","Classic",1996,"25252D C5A16B A8C9D8 E9E4D9","Cocoa Black|Toasted Beige|Dusty Blue|Oat Milk","Collar|Chocolate bar|Pocket radio"),
h("Pochacco","A sunny morning jog with a sporty pup in a fresh white tee.","Sanrio","Classic",1989,"F3F0E8 25272E 9FC8DC D9B9A8","Soft White|Charcoal Ears|Sky Blue|Dusty Peach","Sweatband|Soccer ball|Gym bag"),
h("Tuxedo Sam","A dapper penguin in a bow tie, strolling the pier at dusk.","Sanrio","Classic",1979,"83B6D5 F2EDE5 D5B8C8 B5C6D8","Powder Blue|Pearl White|Muted Rose|Harbor Mist","Bow tie|Sailor hat|Paper cone of fish snacks"),
h("Hangyodon","A lonely fish with big dreams and a worried look at the bottom of the sea.","Sanrio","Classic",1985,"398CA7 77C5CF E8A8A6 F1E5D7","Deep Ocean Teal|Sea Breeze|Coral Blush|Shell Cream","Pearl in a clamshell|Coral branch|Message in a bottle"),
h("Little Twin Stars","Kiki and Lala drifting down a ribbon of stars.","Sanrio","Classic",1975,"9BB8E9 E9B6D1 F4E9F1 B8A5D9","Celestial Blue|Cotton Candy|Starlight|Lavender Dream","Crescent-moon cushion|Star-shaped lantern|Cloud pillow"),
h("Gudetama","A lazy egg yolk in a puddle of whites, done with everything.","Sanrio","Classic",2013,"E8C95F F4E7C5 D9A66D B8A18A","Egg Yolk|Buttercream|Toasted Edge|Sleepy Beige","Slice of bacon|Fried-egg pan|Slice of bread"),
h("Aggretsuko","Office gray by day, death-metal karaoke by night.","Sanrio","Classic",2015,"B94746 25252B E7D9C8 D49A56","Burnt Red|Office Charcoal|Warm Tan|Karaoke Amber","Karaoke microphone|Office ID badge|Crumpled to-do list"),
h("Wish Me Mell","A hilltop where thank-yous bloom like flowers.","Sanrio","Classic",2010,"F0C4C9 F5E9D8 C5D8B6 E5A5A8","Peach Blush|Vanilla|Meadow Green|Rosy Wish","Thank-you card|Ribbon|Wish-star charm"),
h("U*SA*HA*NA","A summer island of colorful rabbit ears and seaside ballet.","Sanrio","Classic",2001,"E97BA9 F1D45B 8BB9DA A6C77D","Candy Pink|Lemon Drop|Seaside Blue|Fresh Clover","Ballet slippers|Tulip bouquet|Box of sweets"),
h("Marron Cream","A Paris-suburb afternoon of pastries, crafts, and flowery stationery.","Sanrio","Classic",1985,"D9A6B3 F1E4D4 B99B83 C6C7A4","Vintage Rose|Biscuit Cream|Café au Lait|Faded Olive","Floral stationery set|Chestnut pastry|Sewing box"),
h("Pekkle","A tap-dancing duckling in a blue tee with a big laugh.","Sanrio","Classic",1989,"F1E9D7 79B7CE E6B95F B9C6A5","Duckling Cream|Soft Blue|Golden Beak|Pond Sage","Tap shoes|Letter-P tee|Pond pebble"),
h("Cogimyun","A flour fairy floating through a bakery dusted in soft powder.","Sanrio","Classic",2015,"F1E8E0 D8B9B0 C6B9D9 E8D5A9","Flour White|Dusty Mauve|Lilac Dust|Wheat Gold","Flour sack|Onigiri rice ball|Tiny fried-shrimp toy"),
h("Nya Ni Nyu Nye Nyon","Five kitten siblings in one pink-and-cream living room, and nobody is asleep.","Sanrio","Classic",1984,"E8A6B7 F2E5D5 B5C7D8 D6B77C","Rose Whisker|Cream Nap|Pale Yarn Blue|Honey Collar","Ball of yarn|Tiny cushion|Cat-bell collar")
];

const ha=(...a)=>{const e=h(...a);e[5]="2026-12-01";return e};
[
ha("Doctor Occult","A rain-slicked Depression-era street, a trench coat pulled tight, and a mystery waiting under the lamp.","DC","Classic",1935,"1B263B 780000 D4AF37 495057","Midnight Trench|Mystic Cloak|Talisman Gold|Fog Grey","Felt noir fedora|Gold pocket talisman|Leather-bound notebook"),
ha("Red Tornado (Ma Hunkel)","Scrappy neighborhood heroics, kitchen-sink style, with a golden heart under a cooking pot.","DC","Classic",1940,"C1121F 6C757D 2D6A4F E9C46A","Long-John Red|Cooking Pot Steel|Cloak Green|Flannel Cream","Enamel cooking pot|Flannel union suit|Clothesline rope"),
ha("The Crimson Avenger","Pulp-era midnight drives along Art Deco boulevards in a crimson cape and a sleek roadster.","DC","Classic",1938,"800020 121212 FFB703 D8CFC4","Crimson Cape|Slouch Hat Black|Gaslight Amber|Silk Scarf","Slouch hat|Silk scarf|Leather driving gloves"),
ha("Black Orchid","A quiet 1970s mystery in violet and gold, with a flower at its center.","DC","Classic",1973,"3A0CA3 FFB703 121212 2D6A4F","Orchid Violet|Petal Gold|Shadow Bodysuit|Greenhouse Leaf","Orchid corsage|Silk cape|Gold pendant"),
ha("Nightshade","Mod-era spy glamour that slips in and out of the shadows.","DC","Classic (Eve Eden)",1966,"0A0A0A 4A4E69 F8F9FA 7209B7","Shadow Dimension|Dusk Slate|Mod Collar|Portal Violet","Velvet headband|Round sunglasses|Folded dossier"),
ha("B’wana Beast","1960s jungle adventure under a bright savanna sun, with a horned helmet.","DC","Classic",1967,"BC6C25 121212 D90429 606C38","Savanna Ochre|Mask Black|Helm Accent|Jungle Canopy","Horned helmet|Goggles|Safari field journal"),
ha("The Creeper","Kinetic neon-yellow street theater with a manic laugh and a fluffy red boa.","DC","Classic",1968,"FFBE0B D90429 2D6A4F 121212","Ditko Yellow|Shearling Red|Glove Green|Manic Shadow","Fluffy boa|TV press badge|Gloves"),
ha("Space Cabbie","Atomic-age optimism and a checkered cab cruising the asteroid belt.","DC","Classic",1954,"FFBE0B 121212 0077B6 C0C0C0","Checker Yellow|Checker Black|Nebula Blue|Chrome Fin","Visored dispatcher cap|Chrome thermos|Fare meter box"),
ha("Shade, the Changing Man","Surreal, sharp-edged dimensional paranoia, drawn in Ditko style.","DC","Classic",1977,"FF5400 FFBE0B 00509D 121212","M-Vest Orange|Warp Yellow|Meta-Zone Blue|Void Black","Vest|Geometric paperweight cube|Brass pocket compass"),
ha("Amethyst","1980s high fantasy with amethyst armor, winged horses, and a court full of secrets.","DC","Classic (Princess of Gemworld)",1983,"7B2CBF E0AAFF FFFFFF D4AF37","Gemworld Amethyst|Starlight Lilac|Pegasus White|Royal Diadem","Amethyst pendant|Gold diadem|Silver sword"),
ha("Vixen","Runway glamour and amber animal-spirit energy, Detroit in 1981.","DC","Classic (Mari McCabe)",1981,"FF9F1C 3D2B1F D4AF37 F4E4BA","Tantu Amber|Sable Bodysuit|Totem Gold|Runway Cream","Gold totem necklace|Fashion magazine|Gemstone ring"),
ha("Dr. Light (Kimiyo Hoshi)","Crisp cosmic-physics heroism in starlight white and solar flare gold.","DC","Classic",1985,"FFFFFF 0D1B2A FFBE0B 48CAE4","Starlight White|Cosmos Navy|Photon Gold|Astral Cyan","Cape|Observatory star chart|Lab coat"),
ha("Looker","Glam-punk 1980s attitude with neon-pink shades and a hint of vampire mystique.","DC","Classic (Emily Briggs)",1985,"FF007F 00BBF9 121212 E0AAFF","Psychic Magenta|Electric Cyan|Club Black|Telepathic Glow","Sunglasses|Metallic headband|Crystal pendant"),
ha("Aztek","1990s Mesoamerican-futurist armor in gold and jade, with a solar prophecy.","DC","Classic",1996,"D4AF37 2D6A4F FFFFFF 121212","Quetzalcoatl Gold|Jade Armor|Solar White|Obsidian Visor","Gold winged helmet|Jade pendant|Obsidian hand mirror"),
ha("Extraño","A flamboyant rainbow-silk fortune teller with a worn tarot deck and a big theatrical heart.","DC","Classic (Gregorio de la Vega)",1988,"9D4EDD FF5400 00B4D8 D4AF37","Mystic Violet|Marigold Silk|Turquoise Scarf|Fortune Gold","Silk sash|Worn tarot deck|Silver ring"),
ha("Sandman (Wesley Dodds)","Moody neo-noir in 1938 New York, with green gas and dim streetlamps.","DC","Sandman Mystery Theatre (1993)",1939,"2D4739 5C4033 B5835A 1A1A1A","Sleep-Gas Green|Trench Leather|Mask Brass|Night Alley","Brass-and-leather gas mask|Folded 1938 newspaper|Glass bottle"),
ha("Starman (Jack Knight)","Antique-shop cool: leather jackets, tin toys, and a sheriff’s star.","DC","Classic",1994,"1C1C1C D4AF37 00F0FF 8D5B4C","Vintage Leather|Sheriff Star Gold|Cosmic Rod Glow|Antique Wood","Vintage leather jacket|Tin space toy|Aviator glasses"),
ha("Ragman","Patchwork urban mysticism, stitched from tattered rags and old souls.","DC","1991 Reboot",1976,"3A4F41 6B4423 C2B280 00FF87","Tattered Moss|Patchwork Brown|Burlap Stitch|Soul Glow","Patchwork cloak|Pawnshop ledger|Brass menorah"),
ha("Phantom Stranger","A trench-coat enigma wrapped in cigarette smoke and midnight blue.","DC","Books of Magic (1990s)",1952,"1B263B 6C757D E9ECEF 0D1B2A","Stranger Navy|Shadow Mist|Collar White|Abyssal Blue","Fedora|Silver medallion|Silver lighter"),
ha("Resurrection Man","A gritty road trip where every death hands you a strange new gift.","DC","Classic (Mitch Shelley)",1997,"3D312E 590D22 8D99AE 00B4D8","Roadworn Coat|Resurrection Crimson|Highway Fog|Spark Blue","Scuffed leather duster|Tattered highway map|Silver pocket watch"),
ha("The Question (Renee Montoya)","Hardboiled modern noir in a cobalt trench coat, always one step behind the case.","DC","Renee Montoya (2006)",1992,"1D4E89 E6CCB2 121212 FF9F1C","Cobalt Trench|Faceless Mask|Fedora Band|Streetlight Amber","Trench coat|Detective’s notepad|Fedora"),
ha("Traci Thirteen","Early-2000s urban witch fashion: gothic lace, striped sleeves, and neon city magic.","DC","Classic",2003,"121212 7209B7 D90429 ADB5BD","Goth Lace|Urban Hex Violet|Streak Crimson|Sidewalk Grey","Striped arm warmers|Silver keychain|Lace choker"),
ha("Bunker","Joyful pop heroism in magenta, violet, and fresh white streetwear.","DC","Classic (Miguel Barragan)",2011,"FF007F 5A189A FFFFFF 121212","Psionic Brick Pink|Royal Violet|Crisp Jacket|Visor Trim","Bomber jacket|Sticker-covered phone case|Enamel pin"),
ha("Sideways","Late-2010s streetwear with a glowing cyan crack through it, streamed live.","DC","Classic (Derek James)",2018,"090A0F 00F0FF FFFFFF 495057","Rift Black|Dimensional Cyan|Suit Trim|Concrete","Sleeveless athletic hoodie|Phone tripod|Sunglasses"),
ha("Jinny Hex","A modern Western inheritance: a pickup truck, a denim jacket, and cursed silver spurs.","DC","Classic",2019,"3B5998 6B4423 C0C0C0 800020","Worn Denim|Saddle Leather|Cursed Silver|Bandana Red","Denim jacket|Bandana|Tarnished silver spurs"),
ha("Blue Beetle (Jaime Reyes)","Cobalt armor and glowing plasma energy, with El Paso teen spirit.","DC","Jaime Reyes (2006)",2006,"0077B6 121212 00F0FF FF9F1C","Scarab Cobalt|Exoskeleton Black|Plasma Cyan|Desert Sunset","High-school backpack|Jacket|Scarab-shaped pendant"),
ha("Starfire","Sunburst joy in magenta and emerald, with endless cosmic curiosity.","DC","Teen Titans (2003)",1980,"FF007F 00FF87 FF5400 7209B7","Tamaranean Magenta|Starbolt Green|Fiery Hair Orange|Boot Violet","Silver arm cuffs|Jar of mustard|Boots"),
ha("Beast Boy","Playful green mischief, video games, tofu burritos, and very loud sneakers.","DC","Teen Titans (2003)",1965,"38B000 7209B7 121212 FFBE0B","Shapeshifter Green|Doom Patrol Purple|Suit Black|Tofu Taco Gold","Handheld game console|Chunky sneakers|Comic book stack"),
ha("Impulse","Hyper-kinetic 1990s chaos in oversized goggles and unstoppable snack energy.","DC","Classic (Bart Allen)",1994,"D90429 FFFFFF FFBE0B 00B4D8","Speedster Red|Tornado White|Goggle Yellow|Speed-Force Spark","Goggles|Bag of snacks|Lightning-bolt sneakers"),
ha("Stargirl","All-American optimism in royal blue, crimson, and stars.","DC","Classic (Courtney Whitmore)",1999,"00509D D90429 FFFFFF FFBE0B","Star-Spangled Blue|Stripe Red|Star White|Cosmic Staff Gold","Gold star hair clips|Cheer megaphone|Varsity jacket"),
ha("Supergirl (Animated)","Breezy, sunny Kryptonian spunk with a white crop top and a flying red cape.","DC","Animated Series (1996)",1959,"0077B6 D90429 FFFFFF FFBE0B","Krypton Blue|Cape Crimson|Crop-Top White|Shield Yellow","Headband|Cape|Gold crest necklace"),
ha("Plastic Man","Cartoon slapstick stretched into red spandex and white wraparound shades.","DC","Classic",1941,"D90429 FFBE0B 121212 FFFFFF","Elastic Red|Belt Yellow|Trunks Black|Goggle White","Wraparound sunglasses|Utility belt|Accordion spring toy"),
ha("Harley Quinn","Chaotic, bubbly Gotham mischief in diamond-patterned red and black.","DC","Classic Jester (1999)",1992,"D90429 121212 FFFFFF FFBE0B","Jester Crimson|Domino Black|Greasepaint White|Pom-Pom Gold","Wooden carnival mallet|Jester cap|Cork-gun toy pistol"),
ha("Harley Quinn (Rebirth)","Punk-pop bubblegum anarchy on neon roller skates.","DC","Roller Derby (2016)",1992,"FF007F 00BBF9 121212 FFFFFF","Bubblegum Pink|Electric Blue|Shorts Black|Tee White","Painted baseball bat|Quad roller skates|Spiked choker"),
ha("Batgirl","DIY hipster-vigilante cool, with a purple moto jacket and a snap-on yellow cape.","DC","Burnside (2014)",1967,"5A189A FFBE0B 121212 00B4D8","Burnside Purple|Snap-Cape Yellow|Combat Boot Black|Smartphone Glow","Cropped leather jacket|Combat boots|Phone in a bat-ear case"),
ha("Spoiler","Plucky Gotham street smarts wrapped in eggplant purple and canary yellow.","DC","Classic (Stephanie Brown)",1992,"7209B7 FFBE0B 121212 F4A261","Spoiler Violet|Lining Yellow|Cowl Black|Waffle Gold","Hooded jacket|Plate of diner waffles|Scarf"),
ha("Nightwing (Disco Collar)","Flamboyant 1980s acrobat flair, with a plunging collar and sky-blue stripes.","DC","Disco Collar (1984)",1984,"0077B6 FFBE0B 121212 48CAE4","Sky-Blue Stripe|Disco Collar Gold|Acrobat Black|Trapeze Cyan","High-collared tunic|Escrima sticks|Chalk bag"),
ha("Nightwing (Blüdhaven)","Sunny, sleek acrobat optimism with a three-legged pup at his side.","DC","Blüdhaven (2021)",1984,"00B4D8 0D1B2A FF9F1C FFFFFF","Electric Fingerstripe|Midnight Suit|Blüdhaven Sun|Bitewing Fur","Dog collar|Escrima sticks|Hoodie"),
ha("Red Hood","Rebellious punk swagger in a sleeveless red hoodie and a white domino mask.","DC","Outlaws (2018)",1983,"D90429 FFFFFF 2B2D42 ADB5BD","Hoodie Crimson|Domino Mask|Armored Vest|Steel Crowbar","Sleeveless hoodie|Domino mask|Steel crowbar"),
ha("Arsenal","Sun-soaked outlaw swagger in a backward red trucker cap.","DC","Outlaws (2011)",1941,"D90429 FF9F1C 121212 ADB5BD","Trucker Cap Red|Mirrorshades Amber|Tank Top Black|Compound Bow","Trucker cap|Aviator sunglasses|Tank top"),
ha("Shazam","Golden-age thunderbolt joy in scarlet and gold, with a bright white cape.","DC","Classic (Billy Batson)",1940,"D90429 FFBE0B FFFFFF 00F0FF","Marvel Scarlet|Thunderbolt Gold|Heroic Cape|Living Lightning","Vintage radio microphone|Gold lightning-bolt pin|Tiger plush"),
ha("Guy Gardner","Loud, pugnacious 1980s bravado in emerald green and a high-collared vest.","DC","Bowl-Cut Era (1985)",1968,"38B000 121212 FFFFFF FF5400","Willpower Emerald|Vest Black|Gauntlet White|Ginger Hair","Power ring|High-collared vest|Aluminum baseball bat"),
ha("Jessica Cruz","Heartfelt modern willpower in emerald green and white, with a sunny streak.","DC","Classic",2014,"00FF87 2D6A4F FFFFFF 121212","Emerald Construct|Lantern Green|Chestplate White|Mask Black","Power ring|Potted succulent|Sneakers"),
ha("Bumblebee","High-flying tech-genius spunk in marigold-and-black stripes.","DC","Classic (Karen Beecher)",1977,"FFBE0B 121212 CAF0F8 00B4D8","Bumblebee Yellow|Stripe Black|Translucent Wing|Sonic Sting Blue","Gold hoop earrings|Striped jacket|Translucent wing clips"),
ha("Fire","Glamorous Brazilian supermodel-spy energy, white jumpsuits, and emerald flame.","DC","Classic (Beatriz da Costa)",1979,"00FF87 FFFFFF 2D6A4F FFBE0B","Emerald Flame|Spy Jumpsuit|Amazon Green|Rio Sun","Spy boots|Tropical sunglasses|Flame brooch"),
ha("Ice","Sweet, serene Nordic ice magic in icy blue, with snow-white fur trim.","DC","Classic (Tora Olafsdotter)",1988,"48CAE4 FFFFFF 0077B6 CAF0F8","Glacial Cyan|Snowdrift White|Nordic Blue|Frost Crystal","Fur-trimmed headband|Crystal pendant|Scarf"),
ha("Mister Miracle","Kirby-style psychedelic cosmic escapes in primary red, green, and yellow.","DC","Classic (Scott Free)",1971,"D90429 38B000 FFBE0B 00F0FF","Escape Artist Red|Kirby Green|Cape Yellow|Mother Box Glow","Cape|Gold handcuffs|Aviator goggles"),
ha("Lobo","Over-the-top heavy-metal biker anarchy, with chains, leather, and a space dolphin.","DC","Main Man (1990)",1983,"121212 D90429 ADB5BD 00B4D8","Biker Leather|Crimson Eye|Chain Hook Steel|Space Dolphin Blue","Leather biker vest|Heavy chain|Toy space dolphin")
].forEach(e=>H.push(e));
{const put=(n,e)=>{const i=H.findIndex(x=>x[0]===n);H[i]=e};
put("Booster Gold",ha("Booster Gold","Flashy 25th-century celebrity heroism in royal blue and gold-plated swagger.","DC","Classic",1986,"00509D FFBE0B FFFFFF 48CAE4","Showboat Blue|Booster Gold|Crisp Spandex|Forcefield Cyan","Gold-plated wristwatch|Visor goggles|Sponsor-logo jacket"));
put("Zatanna",ha("Zatanna","Dazzling stage-magician glamour in a sharp black tuxedo and white bow tie.","DC","Classic",1964,"121212 FFFFFF 00F0FF D90429","Top-Hat Black|Tuxedo Shirt|Spell-Spark Cyan|Stage Velvet","Silk top hat|Leather boots|Fountain pen"));
H.find(x=>x[0]==='Blue Beetle')[0]='Blue Beetle (Ted Kord)';
H.find(x=>x[0]==='The Question')[0]='The Question (Vic Sage)';}

[
ha("Sailor Moon","A tearful-turned-fierce Guardian of Love and Justice, odango buns and all.","Sailor Moon","Classic (Usagi Tsukino)",1991,"0077B6 FF007F FFBE0B FFFFFF","Sailor Blue|Bow Pink|Crescent Gold|Collar White","Heart brooch|Gold crescent tiara|Boots"),
ha("Sailor Mercury","A calm, bookish Guardian of Water who solves battles like puzzles.","Sailor Moon","Classic (Ami Mizuno)",1991,"00B4D8 00509D FFFFFF 48CAE4","Water Blue|Deep Marine|Sailor White|Aqua Spark","Visor|Mini computer|Boots"),
ha("Sailor Mars","A fiery shrine maiden with sharp instincts and paper talismans.","Sailor Moon","Classic (Rei Hino)",1991,"D90429 7209B7 121212 FFBE0B","Flame Red|Heel Violet|Hair Black|Fire Gold","Tiara|Paper talisman|Heels"),
ha("Sailor Jupiter","Thunder-strong and warm-hearted, with a baker’s soft spot and rose earrings.","Sailor Moon","Classic (Makoto Kino)",1991,"2D6A4F FFAFCC D4AF37 FFFFFF","Thunder Green|Rose Pink|Tiara Gold|Sailor White","Choker|Gold tiara|Boots"),
ha("Sailor Venus","A bright, veteran Guardian of Love in orange and gold ribbons.","Sailor Moon","Classic (Minako Aino)",1991,"FF7B00 FFBE0B 0077B6 FFFFFF","Venus Orange|Bow Gold|Accent Blue|Sailor White","Ribbon|Gold chain|Boots"),
ha("Tuxedo Mask","A masked ally who always arrives with a rose and perfect timing.","Sailor Moon","Classic (Mamoru Chiba)",1991,"121212 D90429 FFFFFF D4AF37","Tuxedo Black|Crimson Rose|Shirt White|Cane Gold","Domino mask|Cape|Gold-handled cane"),
ha("Sailor Chibi Moon","A spunky future princess with pink twin buns and heart-shaped courage.","Sailor Moon","Classic (Chibiusa)",1992,"FF4D8D 0077B6 FFBE0B FFFFFF","Chibi Pink|Sailor Blue|Crescent Gold|Collar White","Gold bell|Heart brooch|Boots"),
ha("Sailor Uranus","A cool, wind-chasing racer in navy and gold, sharp and sure.","Sailor Moon","Classic (Haruka Tenoh)",1993,"1D3557 FFBE0B 00B4D8 FFFFFF","Wind Navy|Gold Trim|Sky Blue|Collar White","Gold-hilted sword|Visor|Boots"),
ha("Sailor Neptune","A graceful, violin-playing ocean Guardian in deep sea teal.","Sailor Moon","Classic (Michiru Kaioh)",1993,"0077B6 2A9D8F FFBE0B FFFFFF","Deep Sea|Ocean Teal|Gold Trim|Collar White","Hand mirror|Violin|Gold-trimmed boots"),
ha("Sailor Pluto","A stoic Guardian of Time in garnet and void black, always watching the door.","Sailor Moon","Classic (Setsuna Meioh)",1992,"590D22 121212 D4AF37 4A4E69","Garnet Red|Void Black|Gold Trim|Time Slate","Staff|Orb|Boots"),
ha("Sailor Saturn","A quiet Guardian of Silence in deep violet and plum, glaive in hand.","Sailor Moon","Classic (Hotaru Tomoe)",1994,"3A0CA3 590D22 121212 D4AF37","Silence Violet|Plum Trim|Shadow Black|Glaive Gold","Gold glaive|Crystal|Boots"),
ha("Luna","A wise black cat mentor with a golden crescent on her forehead.","Sailor Moon","Classic",1991,"121212 FFBE0B 0077B6 E63946","Midnight Fur|Crescent Gold|Collar Blue|Tag Red","Gold crescent charm|Collar|Bell"),
ha("Artemis","A playful white cat with a crescent mark and endless loyalty.","Sailor Moon","Classic",1991,"FFFFFF FFBE0B D90429 0077B6","Snow Fur|Crescent Gold|Collar Red|Eye Blue","Gold crescent charm|Collar|Gold bell"),
ha("Diana","A polite lavender kitten from the future, always at Chibiusa’s side.","Sailor Moon","Classic",1993,"C77DFF FFBE0B FF4D8D F8F9FA","Lavender Fur|Crescent Gold|Ribbon Pink|Soft White","Gold crescent charm|Ribbon|Gold bell")
].forEach(e=>H.push(e));



[
ha("Sailor Moon","A sleepy-to-brave moonlit heroine in blush pink and soft lilac, with a heart as big as the moon.","Sailor Moon","Transformed (Usagi Tsukino)",1991,"F4A6C8 FBE0EA D5B7E8 FFF4D6","Moonbeam Pink|Blush Ribbon|Lilac Crescent|Cream Moonlight","Crescent compact|Moon hair clips|Satin scrunchie","Moonbeam Blush"),
ha("Sailor Mercury","Quiet study hours and cool blue calm, with a notebook that has every answer.","Sailor Moon","Transformed (Ami Mizuno)",1991,"5C9FE8 BDE4F7 354F9B EAF7FC","Water Sprite Blue|Clear Brook|Midnight Study|Frost Page","Reading glasses|Water bottle|Pocket notebook","Sailor Blue"),
ha("Sailor Mars","Shrine incense, sharp instincts, and a fire that lights up the whole courtyard.","Sailor Moon","Transformed (Rei Hino)",1991,"C83D4D F1A09A 682C45 FBE0D5","Ember Red|Coral Spark|Shrine Wine|Paper Talisman","Prayer beads|Folding fan|Ankle boots","Shrine Ember"),
ha("Sailor Jupiter","Strong, soft, and always baking: a garden-gloved heart with thunder in her pockets.","Sailor Moon","Transformed (Makoto Kino)",1991,"65A86B C5DFA8 4B6C55 F1E5C4","Thunder Sprig|Garden Mint|Deep Leaf|Baker’s Flour","Rose earrings|Gardening gloves|Chunky trainers","Thunderleaf"),
ha("Sailor Venus","A sunny, idol-bright spark in orange and honey, with a bow and a big wink.","Sailor Moon","Transformed (Minako Aino)",1991,"F2A34A FFE0A1 E97858 FFF4D9","Marigold Idol|Honey Shine|Sunset Bow|Vanilla Glow","Star pendant|Heart-shaped purse|Hair bow","Venusian Gold"),
ha("Sailor Chibi Moon","A candy-pink comet from the future, with a wand, a rabbit, and zero chill.","Sailor Moon","Transformed (Chibiusa)",1992,"F6B5D5 F9E5F0 C98ACF FFF2F8","Sugar Comet|Marshmallow|Grape Candy|Pink Frosting","Miniature wand|Plush rabbit|Charm keychain","Pink Sugar Comet"),
ha("Sailor Uranus","Wind-swept confidence on an open road, with racing gloves and a jacket that never zips up.","Sailor Moon","Transformed (Haruka Tenoh)",1993,"E5C65A F7E7A8 7198C7 F4F0D8","Sunlit Wheat|Racing Dawn|Open Sky|Windbreak Cream","Signet ring|Leather jacket|Racing gloves","Skybreaker"),
ha("Sailor Neptune","A graceful, tide-calm musician in opal teal, with a music box and a quiet pearl glow.","Sailor Moon","Transformed (Michiru Kaioh)",1993,"55B9B2 C6E9E4 477B9B F0F9E9","Opal Wave|Sea Glass|Deep Tide|Pearl Foam","Seashell hair comb|Music box|Pearl bracelet","Tidal Opal"),
ha("Sailor Pluto","A patient guardian of time, with an antique key and a pocket watch that never skips a beat.","Sailor Moon","Transformed (Setsuna Meioh)",1992,"713F68 B78BB4 392D55 E8D7E9","Garnet Orchid|Time Mauve|Door-Keeper Night|Clock Pearl","Pocket watch|Antique key|Long gloves","Timekeeper’s Garnet"),
ha("Sailor Saturn","A gentle, silent violet with a glaive charm and a very old brooch.","Sailor Moon","Transformed (Hotaru Tomoe)",1994,"8A76B9 D5C9E8 4D3C72 F1EAF8","Quiet Violet|Hush Lilac|Midnight Plum|Silence Cloud","Scythe charm|Lace gloves|Antique brooch","Silent Violet")
].forEach(e=>{const i=H.findIndex(x=>x[0]===e[0]);H[i]=e});

[
].forEach(e=>H.push(e));

[
].forEach(e=>{const i=H.findIndex(x=>x[0]===e[0]);H[i]=e});
[
ha("Iris","A rose-pink, sky-blue Sunny Bay afternoon, with the next song already stuck in her head.","LoliRock","Civilian (Princess of Ephedia)",2014,"FF4D8D FFF3B0 A2D2FF FFFFFF","Rose Pink|Sunny Blonde|Sky Blue|Stage White","Headphones|Canvas tote|Star notebook","Rose & Sky"),
].forEach(e=>H.push(e));

[
ha("Doctor Manhattan","A glowing blue physicist drifting far from the people he loves, watching every moment at once.","DC","Watchmen (Jon Osterman)",1986,"00B4D8 00509D 121212 E9ECEF","Quantum Cyan|Cobalt Skin|Void Black|Hydrogen Glow","Wristwatch|Atom model|Grid-ruled notebook"),
ha("Rorschach","A battered trench coat, a shifting inkblot mask, and a conviction that never blinks.","DC","Watchmen (Walter Kovacs)",1986,"F8F9FA 121212 6B4A2F 4B2E6B","Ink White|Inkblot Black|Overcoat Brown|Pinstripe Purple","Inkblot mask|Battered overcoat|Handwritten journal"),
ha("Nite Owl","A gadget-loving nostalgic in retro goggles, wishing the old patrol days weren’t over.","DC","Watchmen (Dan Dreiberg)",1986,"7A4B32 8A8D91 E9B824 2B211C","Cowl Brown|Feather Gray|Utility Belt Yellow|Hangar Shadow","Retro goggles|Owlship model|Owl emblem pin"),
ha("Silk Spectre","A reluctant legacy heroine stepping out of her mother’s shadow in a bold yellow-and-black dress.","DC","Watchmen (Laurie Juspeczyk)",1986,"F4C20D 141414 B8860B F6EBC8","Costume Yellow|Latex Black|Mustard Shadow|Candlelight Cream","Short costume dress|Knee-high boots|Utility belt"),
ha("The Comedian","A cynical soldier in dark leather, with a smiley pin and a laugh that isn’t funny.","DC","Watchmen (Edward Blake)",1986,"121212 FFBE0B 780000 6C757D","Leather Black|Smiley Yellow|Crimson Stain|Gunmetal","Smiley badge|Cigar|Leather holster"),
ha("Ozymandias","A calculating genius in royal purple and gold, who plans everything and regrets nothing.","DC","Watchmen (Adrian Veidt)",1986,"5A189A D4AF37 121212 00B4D8","Ozymandias Purple|Pharaoh Gold|Cape Black|Tech Blue","Gold-trimmed cape|Pharaoh crown|Gauntlet")
].forEach(e=>{e[5]="2026-12-17";H.push(e)});

[ha("Steven Universe","A warm-hearted Beach City kid in a star tee, with a rose shield and a big ukulele heart.","Steven Universe","Classic Star Tee (2013)",2013,"FF5A5F FFBE0B 1D4E89 FF85A1","Star Coral|Star Gold|Denim Blue|Shield Rose","Shield|Ukulele|Backpack"),
ha("Steven Universe","A grown-up Steven in a pink varsity jacket over his star tee, still figuring himself out.","Steven Universe","Future Varsity Jacket (2019)",2013,"FF7096 FFFFFF 121212 FFBE0B","Varsity Pink|Trim White|Future Tee Black|Star Gold","Letterman jacket|Greenhouse dome|Steering wheel"),
ha("Garnet","A calm, rhythmic leader behind triangular shades, with gauntlets that mean business.","Steven Universe","Classic Visor (2013)",2013,"590D22 D90429 121212 FF85A1","Garnet Plum|Shoulder Crimson|Bodysuit Black|Visor Tint","Gauntlets|Visor|Warp pad"),
ha("Garnet","A dreamy swirl of new love, drifting in sky-blue and rose-pink clouds.","Steven Universe","Cotton Candy Regeneration (2015)",2013,"FFAFCC A2D2FF 9B5DE5 F8F9FA","Cotton Pink|Cotton Blue|Twilight Violet|Cloud White","Visor|Ribbon|Cape"),
ha("Garnet","A joyful wedding fusion in crisp white and a tailored dark jacket.","Steven Universe","Wedding Fusion (2018)",2013,"FFFFFF 1B263B FF007F 48CAE4","Gown White|Suit Navy|Bouquet Magenta|Ring Cyan","Bouquet|Ring|Visor"),
ha("Amethyst","A scrappy kindergarten rebel in torn leggings, with a spiked whip and zero chill.","Steven Universe","Classic Torn Shoulder (2013)",2013,"9B5DE5 121212 F8F9FA E0AAFF","Amethyst Lilac|Legging Black|Hair White|Whip Glow","Whip|Drum kit|Arcade cabinet"),
ha("Amethyst","A confident big sister in a cropped jacket and star-cut shorts.","Steven Universe","Future White Jacket (2019)",2013,"FFFFFF 7B2CBF 1D4E89 FFBE0B","Jacket White|Skin Violet|Shorts Indigo|Star Gold","Cropped jacket|Whip|Skateboard"),
ha("Pearl","A poised perfectionist in a pale tunic, with a spear and a ballet-slipper step.","Steven Universe","Classic Ballet (2013)",2013,"A2D2FF FFBE0B FFB5A7 FFFFFF","Tunic Sky|Sash Gold|Hair Peach|Pearl White","Spear|Ribbon|Hourglass"),
ha("Pearl","A biker-chic makeover in a cropped moto jacket, cuffed jeans, and fierce confidence.","Steven Universe","1980s Rebel Jacket (2016)",2013,"FF7096 457B9D FFFFFF FFB5A7","Moto Pink|Cuffed Denim|Tank White|Hair Peach","Moto jacket|Motorcycle helmet|Bass guitar"),
ha("Pearl","A sleek turquoise blazer with a pink lining, and the glow of someone finally free.","Steven Universe","Future Blazer (2019)",2013,"7DD3C8 FFAFCC 2A9D8F 5F9EA0","Blazer Turquoise|Lining Pink|Strapless Teal|Cadet Leggings","Blazer|Smartphone|Spear"),
ha("Rose Quartz","A mythic, compassionate rebel leader in a tiered gown with cascading pink curls.","Steven Universe","Classic Gown (2013)",2013,"FF85A1 FFFFFF FF4D8D D4AF37","Curl Rose|Tiered Gown|Gem Pink|Hilt Gold","Broadsword|Scabbard|Tiered gown"),
ha("Connie Maheswaran","A bookish heroine turned swordfighter, in training teal with a magenta sash.","Steven Universe","Sword Training (2015)",2013,"00B4D8 FF007F 5C4033 D4AF37","Training Teal|Sash Magenta|Hair Espresso|Hilt Gold","Broadsword|Glasses|Hardcover tome"),
ha("White Diamond","A towering, radiant matriarch in a star cape, all sharp silhouette and polished glow.","Steven Universe","Starlight Sovereign (2018)",2018,"FFFFFF E9ECEF FFAFCC CAF0F8","Starlight White|Silver Sheen|Iridescent Pink|Iridescent Cyan","Star cape|Towering heels|Throne"),
ha("Yellow Diamond","A commanding strategist in sharp golden armor, with lightning in her stare.","Steven Universe","Military Armor (2016)",2016,"FFBE0B 9A8C38 FFF3B0 3D2B1F","Diamond Gold|Tunic Olive|Lightning Glow|Boot Umber","Helmet|Shoulder plates|Control console"),
ha("Blue Diamond","A melancholic, regal aristocrat wrapped in sweeping blue robes and falling tears.","Steven Universe","Mourning Cloak (2016)",2015,"00509D 48CAE4 1B263B CAF0F8","Sovereign Blue|Tear Cyan|Hood Shadow|Aura Mist","Hooded cloak|Palanquin|Comb"),
ha("Pink Diamond","A playful, rebellious youngest Diamond in a ruffled magenta bodice and puff shorts.","Steven Universe","Jester Court (2018)",2018,"FF007F FFAFCC FFFFFF FF4D8D","Diamond Magenta|Ruff Pink|Stocking White|Gem Rose","Puff shorts|Communicator orb|Palanquin"),
ha("Spinel","A manic, heart-broken cartoon anarchist with magenta pigtails and a glowing scythe.","Steven Universe","Rejuvenator Villain (2019)",2019,"FF007F 590D22 FF85A1 121212","Spinel Magenta|Boot Claret|Scythe Glow|Mascara Streak","Rejuvenator scythe|Injector|Hair ties"),
ha("Spinel","Bubbly, retro-cartoon sweetness with heart-shaped buns and springy cheer.","Steven Universe","Garden Innocence (2019)",2019,"FF7096 FFAFCC FFFFFF FF007F","Sweet Pink|Pastel Skirt|Glove White|Heart Gem","Ribbon|Carousel|Heart charm"),
ha("Yellow Pearl","A theatrical, runway-posing attendant in a sheer lemon skirt.","Steven Universe","Court Attendant (2016)",2016,"FFF3B0 FFBE0B FF9F1C FFFFFF","Chiffon Lemon|Skin Gold|Hair Amber|Tights White","Sheer skirt|Mirror|Headpiece"),
ha("Blue Pearl","A serene, artistic attendant behind a veil of bangs, sketching in quiet.","Steven Universe","Sketchbook Attendant (2016)",2015,"48CAE4 0077B6 CAF0F8 1D3557","Pearl Aqua|Skirt Cobalt|Veil Mist|Shadow Blue","Sketchpad|Sheer skirt|Stylus"),
ha("Pink Pearl (Volleyball)","A graceful, resilient gymnast with a ribbon wand and delicate poise.","Steven Universe","Cracked-Eye Ribbon (2018)",2018,"FF85A1 FFAFCC FFFFFF 9B5DE5","Ribbon Rose|Tunic Blush|Stocking White|Crack Violet","Ribbon wand|Ballet flats|Cape"),
ha("Aquamarine","A petite, haughty envoy in a teardrop dress, with freezing ribbon wands.","Steven Universe","Ribbon Wand Aristocrat (2017)",2017,"00B4D8 CAF0F8 1D3557 FFFFFF","Aqua Dress|Water Wings|Ribbon Navy|Collar White","Ribbon wand|Water wings|Bow"),
ha("Topaz","A stoic, golden-armored duo with twin war-hammers.","Steven Universe","Twin Fusion Guard (2017)",2017,"FFB703 E76F51 FFF3B0 5C4033","Topaz Amber|Armor Terracotta|Visor Gold|Boot Umber","War-hammer|Shoulder armor|Visor"),
ha("Holly Blue Agate","A strict, pompous commander in icy periwinkle, with an electric whip.","Steven Universe","Zoo Overseer (2017)",2017,"7209B7 48CAE4 A2D2FF 00F0FF","Uniform Plum|Skin Ice|Hair Periwinkle|Electric Whip","Electric whip|Cape|Boots"),
ha("Peridot","A snarky, logic-obsessed engineer with floating fingers and a very sharp visor.","Steven Universe","Limb Enhancer Era (2014)",2015,"80B918 2D6A4F FFBE0B 00FF87","Peridot Lime|Bodysuit Green|Hair Yellow|Screen Glow","Limb enhancers|Visor|Tablet screen"),
ha("Peridot","A gremlin-chic Beach City farmer-artist with star shades and cheerful enthusiasm.","Steven Universe","Future Star Visor (2019)",2015,"80B918 FFBE0B 2A9D8F FF5400","Peridot Green|Star Visor|Shorts Teal|Pumpkin Orange","Star visor|Tablet|Tin can"),
ha("Lapis Lazuli","A melancholic ocean powerhouse in a flowing halter top and translucent water wings.","Steven Universe","Classic Gown (2014)",2014,"0077B6 48CAE4 1D3557 CAF0F8","Lapis Cobalt|Water Wings|Skirt Indigo|Seafoam Crest","Water wings|Mirror|Halter top"),
ha("Lapis Lazuli","A free-spirited, peaceful artist in breezy blue-and-gold trousers.","Steven Universe","Future Jumpsuit (2019)",2014,"0096C7 FFBE0B 48CAE4 1B263B","Ocean Blue|Sash Gold|Wing Cyan|Hair Navy","Easel|Palette|Water wings"),
ha("Bismuth","A boisterous, big-hearted blacksmith with rainbow dreadlocks and a forge apron.","Steven Universe","Blacksmith Forge (2016)",2016,"7209B7 FF5400 00B4D8 5C4033","Bismuth Violet|Forge Ember|Rainbow Lock|Forge Apron","Anvil|Forge apron|War-hammer"),
ha("Jasper","A relentless, battle-hardened warrior in striped orange, with a crash-helmet summon.","Steven Universe","Quartz Warrior (2015)",2015,"FF5400 9B2226 FFBE0B F8F9FA","Jasper Orange|Stripe Crimson|Crash Helmet|Mane White","Crash helmet|Cape|Gauntlets"),
ha("Ruby","A hot-headed, fiercely devoted soldier with a red headband and flaming gauntlets.","Steven Universe","Eternal Flame Soldier (2015)",2015,"D90429 590D22 FF5400 121212","Ruby Red|Tunic Claret|Flame Aura|Hair Black","Headband|Gauntlet|Visor"),
ha("Sapphire","A serene, future-seeing noble in a sky-blue ballgown and a frosty aura.","Steven Universe","Aristocratic Seer (2015)",2015,"48CAE4 00509D FFFFFF CAF0F8","Sapphire Ice|Gown Cobalt|Glove White|Frost Mist","Ballgown|Opera gloves|Parasol"),
ha("Padparadscha","A sweet courtly noble in peach and tangerine, delivering revelations a little late.","Steven Universe","Past-Predicting Sapphire (2017)",2017,"FF7B00 FFB5A7 FFF3B0 E76F51","Padparadscha Orange|Gown Peach|Glove Cream|Trim Coral","Ballgown|Gloves|Teacup"),
ha("Rhodonite","An anxious, endearing four-eyed fusion in a ruffled tunic and dark leggings.","Steven Universe","Nervous Fusion (2017)",2017,"9B2226 FF7096 3A0CA3 FFAFCC","Rhodonite Crimson|Ruffle Pink|Legging Plum|Hair Blush","Ruffled tunic|Visor|Boots"),
ha("Fluorite","A wise, slow-speaking sage fusion in layered seafoam, lavender, and rose.","Steven Universe","Six-Gem Fusion (2017)",2017,"A3B18A E0AAFF FFAFCC CAF0F8","Sage Green|Lavender Trim|Blush Layer|Aqua Veil","Shawl|Spectacles|Lantern"),
ha("Rutile Twins","Clever, empathetic twins sharing one body in terracotta bodysuits and sharp geometric hair.","Steven Universe","Underground Rebels (2017)",2017,"C1121F FF7B00 2B2D42 FFB5A7","Rutile Scarlet|Stripe Amber|Boot Slate|Skin Peach","Boots|Visor|Lantern"),
ha("Lars Barriga","A swashbuckling, resurrected space outlaw in a tattered cape and pink-hued swagger.","Steven Universe","Space Captain (2017)",2013,"FF7096 FFFFFF D4AF37 1D3557","Captain Pink|Tattered Cape|Epaulette Gold|Trouser Navy","Space cape|Starship helm|Boots"),
ha("Emerald","A flamboyant fleet commander in jagged lime shoulder pads and a monocle visor.","Steven Universe","Star Captain (2018)",2018,"38B000 80B918 FFBE0B 1B263B","Emerald Green|Hair Lime|Monocle Gold|Uniform Navy","Monocle visor|Cape|Boots"),
ha("Opal","A tranquil, four-armed archer in pastel lavender with a glowing energy bow.","Steven Universe","Giant Archer (2014)",2014,"E0AAFF A2D2FF FFFFFF FFBE0B","Opal Lavender|Sash Sky|Hair White|Bow Gold","Longbow|Sash|Sandals"),
ha("Sugilite","A towering, reckless berserker in royal purple, shades, and a wrecking flail.","Steven Universe","Wrecking Ball Berserker (2014)",2014,"5A189A D90429 121212 FF007F","Sugilite Purple|Glasses Red|Arm-Guard Black|Flail Glow","Wrecking flail|Sunglasses|Gauntlets"),
ha("Sardonyx","A dazzling, charismatic entertainer in a sharp scarlet tuxedo and a war-hammer.","Steven Universe","Tuxedo Entertainer (2015)",2015,"D90429 FF7096 FFFFFF FFBE0B","Tuxedo Crimson|Lapel Pink|Shirt White|Hammer Gold","War-hammer|Bow tie|Glasses"),
ha("Alexandrite","A colossal, six-gem powerhouse in teal, magenta, and a breath of fire.","Steven Universe","Six-Gem Fusion (2014)",2014,"2A9D8F FF007F 80B918 FF5400","Torso Teal|Hair Magenta|Arm Green|Fire Breath","Visor|Gauntlets|Bow"),
ha("Smoky Quartz","A self-deprecating, acrobatic fusion in smoky-mauve denim and a very happy yo-yo.","Steven Universe","Yo-Yo Trickster (2016)",2016,"8D7B68 FF5A5F 1D4E89 FFBE0B","Smoky Mauve|Star Coral|Shorts Blue|Yo-Yo Gold","Yo-yo|Shorts|Boots"),
ha("Rainbow Quartz","An effortless, dazzling 1980s music-video dancer in neon legwarmers.","Steven Universe","1.0 Neon Dancer (2015)",2015,"FF7096 48CAE4 FFF3B0 E0AAFF","Neon Pink|Legwarmer Cyan|Hair Blonde|Aura Violet","Legwarmers|Ribbon|Boots"),
ha("Rainbow Quartz 2.0","A whimsical, theatrical fusion with a star umbrella and pastel hair.","Steven Universe","Umbrella Rider (2019)",2019,"48CAE4 FF85A1 FFBE0B FFFFFF","Jacket Sky|Hair Pink|Star Gold|Shirt White","Parasol umbrella|Cuffed jeans|Sneakers"),
ha("Sunstone","A radical, fourth-wall-breaking PSA mascot in neon orange with suction-cup gauntlets.","Steven Universe","PSA Mascot (2019)",2019,"FF5400 FFBE0B 121212 00B4D8","Sunstone Orange|Flame Gold|Shades Black|Shorts Cyan","Suction-cup gauntlets|Sunglasses|Skateboard"),
ha("Obsidian","A colossal, eight-armed volcanic warrior wielding a molten greatsword.","Steven Universe","Lava Titan (2019)",2019,"121212 FF5400 FFBE0B D90429","Obsidian Rock|Magma Vein|Molten Core|Lava Glow","Lava greatsword|Mask|Gauntlets"),
ha("Stevonnie","A graceful, courageous swordfighter in a crop top and rose-quartz armaments.","Steven Universe","Swordfighter (2015)",2015,"FF5A5F 1D4E89 FF85A1 D4AF37","Crop Coral|Denim Blue|Shield Rose|Hilt Gold","Broadsword|Shield|Boots"),
ha("Steg","A gravity-defying rock-star fusion in a jumpsuit with a double-neck guitar.","Steven Universe","Pompadour Guitar (2019)",2019,"FFFFFF FF5A5F FFBE0B 1D4E89","Jumpsuit White|Star Coral|Buckle Gold|Denim Trim","Double-neck guitar|Sunglasses|Belt buckle"),
ha("Malachite","An unstable, monstrous fusion in venomous sea-green, trailing water chains.","Steven Universe","Sea-Green Chains (2015)",2015,"00FF87 00509D 1B263B CAF0F8","Malachite Green|Ocean Stripe|Abyss Shadow|Hydro Chain","Crash helmet|Water chains|Gauntlets")
].forEach(e=>{e[5]="2026-12-17";H.push(e)});

const face=document.getElementById('face'),card=document.getElementById('card'),btn=document.getElementById('roll'),hint=document.getElementById('hint'),tab=document.getElementById('tab'),ktab=document.getElementById('ktab'),filters=document.getElementById('filters');
const SHOWS=['LoliRock','Sailor Moon','Steven Universe'];
const DECKS={
 aes:{items:A,btn:'Draw a card',title:'Your next world',sub:'Press the button and see what you land on.',tab:'Icons →',other:'hero',worlds:null},
 hero:{items:H,btn:'Draw an icon',title:'Who’s stepping in?',sub:'Pick a world, then draw an icon.',tab:'← Aesthetics',other:'aes',worlds:['All','Marvel','DC','Sanrio','Shows','Other']}
};
let deck='aes',world='All',subw='All',last=-1,busy=false,drawer=false;
function load(){try{return (JSON.parse(localStorage.getItem('er-keep'))||[]).filter(k=>{const p=k.split(':');return DECKS[p[0]]&&DECKS[p[0]].items[p[1]]})}catch(e){return []}}
function save(){try{localStorage.setItem('er-keep',JSON.stringify(keeps))}catch(e){}}
let keeps=load();
function updateTabs(){tab.textContent=DECKS[deck].tab;ktab.textContent=drawer?'← Back':'Keepsakes'+(keeps.length?' · '+keeps.length:'')}
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
function theme(a){
  const hs=a[2].map(c=>c[0]).sort((x,y)=>Math.abs(lum(x)-.5)-Math.abs(lum(y)-.5));
  const s=document.documentElement.style;
  s.setProperty('--page',hs[0]);
  s.setProperty('--onpage',lum(hs[0])>.55?'#241f1a':'#f7f2e8');
  s.setProperty('--tape',hs[1]);
  s.setProperty('--ontape',lum(hs[1])>.5?'#2a2622':'#f7f2e8');
}
let seen=(()=>{try{return JSON.parse(localStorage.getItem('er-seen'))||[]}catch(e){return []}})();
function sk(a){const it=DECKS[deck].items;return deck+':'+a[0]+(a[4]&&it.filter(x=>x[0]===a[0]).length>1?'|'+(a[4].p||a[4].v):'')}
function isNew(a){if(!a[5])return false;if(/[?&]shownew\b/.test(location.search))return true;return (Date.now()-Date.parse(a[5]))/864e5<=21&&seen.indexOf(sk(a))<0}
function markSeen(a){const k=sk(a);if(a[5]&&seen.indexOf(k)<0){seen.push(k);try{localStorage.setItem('er-seen',JSON.stringify(seen))}catch(e){}}}
function resetTheme(){const s=document.documentElement.style;['--page','--onpage','--tape','--ontape'].forEach(p=>s.removeProperty(p))}
function named(){return [].slice.call(filters.querySelectorAll('button:not(.subpill)')).map(b=>b.dataset.w).filter(w=>w!=='All'&&w!=='Other'&&w!=='Shows')}
function pool(){const it=DECKS[deck].items;return it.map((a,i)=>i).filter(i=>{if(deck==='aes'||world==='All')return true;const w=it[i][4].w;if(world==='Shows')return SHOWS.indexOf(w)>=0&&(subw==='All'||w===subw);if(world==='Other')return named().indexOf(w)<0&&SHOWS.indexOf(w)<0;return w===world})}
function intro(){
  const d=DECKS[deck];resetTheme();
  face.innerHTML='<div class="tape"></div><div class="no">№ 00</div><h2 class="name">'+d.title+'</h2><p class="desc">'+d.sub+'</p>';
}
function buildFilters(){const w=DECKS[deck].worlds;filters.hidden=!w;if(!w){filters.innerHTML='';return}
  let h=w.map(x=>'<button data-w="'+x+'"'+(x===world?' class="on"':'')+'>'+x+'</button>').join('');
  if(deck==='hero'&&world==='Shows')h+='<i class="br"></i>'+['All'].concat(SHOWS).map(s=>'<button class="subpill'+(s===subw?' on':'')+'" data-s="'+s+'">'+(s==='All'?'All':s)+'</button>').join('');
  filters.innerHTML=h}
function setDeck(k){
  deck=k;world='All';subw='All';last=-1;const d=DECKS[k];
  drawer=false;btn.textContent=d.btn;updateTabs();buildFilters();
  hint.textContent='Tap a swatch to copy its hex';intro();
}
function render(i,animate){
  drawer=false;updateTabs();const a=DECKS[deck].items[i],m=a[4],kk=deck+':'+i,nw=isNew(a);theme(a);
  const file=m?'<div class="file"><div><span>World</span>'+m.w+'</div><div><span>Variant</span>'+m.v+'</div><div><span>Debut</span>'+m.d+'</div>'+(m.p?'<div><span>Palette</span>'+m.p+'</div>':'')+'</div>':'';
  face.innerHTML=
   '<div class="tape"></div>'+
   (nw?'<div class="newstamp">New</div>':'')+
   '<div class="no">№ '+String(i+1).padStart(2,'0')+' · of '+DECKS[deck].items.length+'</div>'+
   '<h2 class="name'+(a[0].length>14?' long':'')+'">'+a[0]+'</h2>'+
   '<p class="desc">'+a[1]+'</p>'+
   '<div class="sw">'+a[2].map(c=>'<button class="chip" data-hex="'+c[0]+'"><i style="background:'+c[0]+'"></i><span><b>'+c[1]+'</b><em>'+c[0].toUpperCase()+'</em></span></button>').join('')+'</div>'+
   '<div class="tearwrap"><div class="stub"><div class="lbl"><span>Catalogue</span><button class="keep" data-k="'+kk+'">'+(keeps.indexOf(kk)<0?'Tear & keep':'Kept ✓')+'</button></div>'+file+
   '<ul class="tags">'+a[3].map(o=>'<li>'+o+'</li>').join('')+'</ul></div></div>';
  markSeen(a);
  if(animate){card.classList.remove('in');void card.offsetWidth;card.classList.add('in')}
}
let drawn=(()=>{try{return JSON.parse(localStorage.getItem('er-drawn'))||[]}catch(e){return []}})();
function dk(i){return sk(DECKS[deck].items[i])}
function pick(p){
  const it=DECKS[deck].items;
  let un=p.filter(i=>drawn.indexOf(dk(i))<0);
  if(!un.length){drawn=drawn.filter(k=>!p.some(i=>dk(i)===k));un=p.slice()}
  let c=p;
  if(un.length&&Math.random()<0.5){const nu=un.filter(i=>isNew(it[i]));c=(nu.length&&Math.random()<0.6)?nu:un}
  let i;do{i=c[Math.floor(Math.random()*c.length)]}while(i===last&&c.length>1);
  const k=dk(i);if(drawn.indexOf(k)<0){drawn.push(k);try{localStorage.setItem('er-drawn',JSON.stringify(drawn))}catch(e){}}
  return i;
}
function roll(){
  if(busy)return;
  if(drawer){drawer=false;intro();updateTabs()}
  const p=pool();if(!p.length)return;busy=true;
  let i=pick(p);
  last=i;let t=0;const it=DECKS[deck].items;
  const f=setInterval(()=>{
    const nm=face.querySelector('.name');
    if(nm)nm.textContent=it[p[Math.floor(Math.random()*p.length)]][0];
    if(++t>6){clearInterval(f);render(i,true);busy=false;hint.textContent='Tap a swatch to copy its hex'}
  },70);
}
card.addEventListener('click',e=>{
  const c=e.target.closest('.chip');if(!c)return;
  const hex=c.dataset.hex.toUpperCase();
  try{navigator.clipboard.writeText(hex).then(()=>{hint.textContent=hex+' copied'},()=>{hint.textContent=hex})}catch(err){hint.textContent=hex}
});
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
function slideTo(k){
  if(busy)return;
  if(reduce.matches){setDeck(k);return}
  busy=true;
  const dir=k==='hero'?1:-1,out=[];
  out.push(card.animate([{transform:'translateX(0) rotate(-.6deg)',opacity:1},{transform:'translateX('+(-dir*115)+'%) rotate('+(-dir*4)+'deg)',opacity:0}],{duration:260,easing:'cubic-bezier(.5,0,.9,.5)',fill:'forwards'}));
  if(!filters.hidden)out.push(filters.animate([{transform:'translateX(0)',opacity:1},{transform:'translateX('+(-dir*115)+'%)',opacity:0}],{duration:260,easing:'cubic-bezier(.5,0,.9,.5)',fill:'forwards'}));
  out[0].finished.then(()=>{
    setDeck(k);out.forEach(a=>a.cancel());
    const ins=[card.animate([{transform:'translateX('+(dir*115)+'%) rotate('+(dir*4)+'deg)',opacity:0},{transform:'translateX(0) rotate(-.6deg)',opacity:1}],{duration:360,easing:'cubic-bezier(.2,.8,.3,1)'})];
    if(!filters.hidden)ins.push(filters.animate([{transform:'translateX('+(dir*115)+'%)',opacity:0},{transform:'translateX(0)',opacity:1}],{duration:360,easing:'cubic-bezier(.2,.8,.3,1)'}));
    ins[0].finished.then(()=>{busy=false});
  });
}
tab.addEventListener('click',()=>slideTo(DECKS[deck].other));
filters.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.s!==undefined){subw=b.dataset.s;last=-1;buildFilters();hint.textContent=subw==='All'?'Drawing from all shows':'Drawing from '+subw+' only';return}
  world=b.dataset.w;subw='All';last=-1;buildFilters();
  hint.textContent=world==='All'?'Drawing from all worlds':(world==='Shows'?'Drawing from all shows':'Drawing from '+world+' only');
});
btn.addEventListener('click',roll);
function rv(a,d){const it=DECKS[d].items;return a[4]&&it.filter(x=>x[0]===a[0]).length>1?'<small class="rv"> · '+(a[4].p||a[4].v)+'</small>':''}
function openDrawer(){
  drawer=true;resetTheme();updateTabs();
  const names={aes:'Aesthetics',hero:'Icons'};
  const row=k=>{const p=k.split(':'),a=DECKS[p[0]].items[p[1]];return '<li><button class="krow" data-k="'+k+'"><span class="strip">'+a[2].map(c=>'<s style="background:'+c[0]+'"></s>').join('')+'</span>'+a[0]+rv(a,p[0])+'</button><button class="kx" data-rm="'+k+'" aria-label="Remove">×</button></li>'};
  const groups=['aes','hero'].map(d=>{const ks=keeps.filter(k=>k.split(':')[0]===d);return ks.length?'<div class="sect">'+names[d]+'</div><ul class="keeps">'+ks.map(row).join('')+'</ul>':''}).join('');
  face.innerHTML='<div class="tape"></div><div class="no">Keepsakes · '+keeps.length+'</div><h2 class="name">Your drawer</h2>'+(keeps.length?groups:'<p class="desc">Nothing kept yet. Tear a card to save it here.</p>');
}
ktab.addEventListener('click',()=>{if(drawer){drawer=false;updateTabs();if(last>=0)render(last,false);else intro()}else openDrawer()});
card.addEventListener('click',e=>{
  const k=e.target.closest('.keep'),r=e.target.closest('.krow'),x=e.target.closest('.kx');
  if(k){const n=keeps.indexOf(k.dataset.k);if(n<0)keeps.push(k.dataset.k);else keeps.splice(n,1);save();k.textContent=n<0?'Kept ✓':'Tear & keep';updateTabs()}
  else if(r){const p=r.dataset.k.split(':');deck=p[0];world='All';subw='All';last=+p[1];btn.textContent=DECKS[deck].btn;buildFilters();render(+p[1],true)}
  else if(x){keeps=keeps.filter(v=>v!==x.dataset.rm);save();openDrawer()}
});
buildFilters();
updateTabs();
intro();
