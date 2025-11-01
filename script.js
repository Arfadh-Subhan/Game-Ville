// ========== PATH CONFIGURATION ==========
const PATHS = {
    videos: 'videos/',
    covers: 'images/game-covers/',
    screenshots: 'images/screenshots/'
};

// ========== GAME DATA ==========
const gameDetails = {
    'gtav': {
        title: 'GRAND THEFT AUTO V',
        subtitle: 'The Ultimate Open World Experience',
        video: 'https://www.youtube.com/embed/QkkoHAzjnUs',
        images: [
            `${PATHS.screenshots}gtav/GtaV1.jpeg`,
            `${PATHS.screenshots}gtav/Gtav2.jpeg`,
            `${PATHS.screenshots}gtav/Gtav3.jpeg`,
            `${PATHS.screenshots}gtav/Gtav4.jpeg`,
            `${PATHS.screenshots}gtav/Gtav5.jpeg`,
            `${PATHS.screenshots}gtav/Gtav6.jpeg`
        ],
        rating: '4.8★',
        size: '85GB',
        age: '18+',
        description: 'Grand Theft Auto V is a vast open world game set in the fictional state of San Andreas, based on Southern California.',
        features: [
            { icon: 'fa-globe-americas', title: 'Open World', desc: 'Explore the vast city of Los Santos' },
            { icon: 'fa-users', title: 'Multiplayer', desc: 'Play with friends online' },
            { icon: 'fa-car', title: 'Vehicles', desc: '100+ vehicles to drive and fly' }
        ],
        download: 'https://www.rockstargames.com/gta-v',
        badge: 'OPEN WORLD'
    },
    
    'cyberpunk': {
        title: 'CYBERPUNK 2077',
        subtitle: 'The Dark Future Awaits',
        video: 'https://www.youtube.com/embed/8X2kIfS6fb8',
        images: [
            `${PATHS.screenshots}cyberpunk/Cyber1.jpeg`,
            `${PATHS.screenshots}cyberpunk/Cyber11.jpg`,
            `${PATHS.screenshots}cyberpunk/Cyber3.jpeg`,
            `${PATHS.screenshots}cyberpunk/Cyber4.jpeg`,
            `${PATHS.screenshots}cyberpunk/Cyber5.jpeg`,
            `${PATHS.screenshots}cyberpunk/Cyber6.jpeg`
        ],
        rating: '4.5★',
        size: '60GB',
        age: '18+',
        description: 'Cyberpunk 2077 is an open-world, action-adventure RPG set in the megalopolis of Night City.',
        features: [
            { icon: 'fa-city', title: 'Night City', desc: 'Explore the massive futuristic city' },
            { icon: 'fa-robot', title: 'Cyberware', desc: 'Upgrade your body with cybernetic enhancements' },
            { icon: 'fa-gun', title: 'Combat', desc: 'First-person shooter and melee combat' }
        ],
        download: 'https://www.cyberpunk.net/lk/en/',
        badge: 'RPG'
    },

    'blackmythwukong': {
        title: 'BLACK MYTH: WUKONG',
        subtitle: 'An Action RPG Rooted in Chinese Mythology',
        video: 'https://www.youtube.com/embed/pnSsgRJmsCc',
        images: [
            `${PATHS.screenshots}wukong/wukong1.jpeg`,
            `${PATHS.screenshots}wukong/wukong2.jpeg`,
            `${PATHS.screenshots}wukong/wukong3.jpeg`,
            `${PATHS.screenshots}wukong/wukong4.jpeg`,
            `${PATHS.screenshots}wukong/wukong5.jpeg`,
            `${PATHS.screenshots}wukong/wukong6.jpeg`
        ],
        rating: '4.9★',
        size: '130GB',
        age: '16+',
        description: 'Black Myth: Wukong is an upcoming action role-playing game heavily inspired by Journey to the West.',
        features: [
            { icon: 'fa-dragon', title: 'Chinese Mythology', desc: 'Explore a world based on Journey to the West' },
            { icon: 'fa-fist-raised', title: 'Combat', desc: 'Master various combat styles and transformations' },
            { icon: 'fa-mountain', title: 'Epic World', desc: 'Discover breathtaking landscapes and ancient ruins' }
        ],
        download: 'https://store.steampowered.com/app/2358720/Black_Myth_Wukong/',
        badge: 'ACTION RPG'
    },

    'spiderman': {
        title: 'SPIDER-MAN: MILES MORALES',
        subtitle: 'Be Greater. Be Yourself.',
        video: 'https://www.youtube.com/embed/Gr5H85CxI58',
        images: [
            `${PATHS.screenshots}spiderman/spiderman1.jpeg`,
            `${PATHS.screenshots}spiderman/spiderman2.jpeg`,
            `${PATHS.screenshots}spiderman/spiderman3.jpeg`,
            `${PATHS.screenshots}spiderman/spiderman4.jpeg`,
            `${PATHS.screenshots}spiderman/spiderman5.jpeg`,
            `${PATHS.screenshots}spiderman/spiderman6.jpeg`
        ],
        rating: '4.7★',
        size: '75GB',
        age: '16+',
        description: 'In the latest adventure in the Marvel\'s Spider-Man universe, teenager Miles Morales becomes a new Spider-Man.',
        features: [
            { icon: 'fa-spider', title: 'Web Swinging', desc: 'Swing through a vibrant New York City' },
            { icon: 'fa-bolt', title: 'Venom Powers', desc: 'Unleash explosive bio-electric venom blasts' },
            { icon: 'fa-mask', title: 'Stealth', desc: 'Use camouflage to sneak past enemies' }
        ],
        download: 'https://store.steampowered.com/app/1817190/Marvels_SpiderMan_Miles_Morales/',
        badge: 'ACTION'
    },

    'rdr2': {
        title: 'RED DEAD REDEMPTION 2',
        subtitle: 'The Wild West Adventure',
        video: 'https://www.youtube.com/embed/gmA6MrX81z4',
        images: [
            `${PATHS.screenshots}rdr2/rdr1.jpeg`,
            `${PATHS.screenshots}rdr2/rdr2.jpeg`,
            `${PATHS.screenshots}rdr2/rdr3.jpeg`,
            `${PATHS.screenshots}rdr2/rdr4.jpeg`,
            `${PATHS.screenshots}rdr2/rdr5.jpeg`,
            `${PATHS.screenshots}rdr2/rdr6.jpeg`
        ],
        rating: '4.9★',
        size: '150GB',
        age: '18+',
        description: 'America, 1899. The end of the wild west era has begun.',
        features: [
            { icon: 'fa-horse', title: 'Open World', desc: 'Massive open world set in the American heartland' },
            { icon: 'fa-campground', title: 'Camp System', desc: 'Dynamic camp that evolves with your choices' },
            { icon: 'fa-hat-cowboy', title: 'Western', desc: 'Authentic wild west experience and atmosphere' }
        ],
        download: 'https://www.rockstargames.com/reddeadredemption2/',
        badge: 'OPEN WORLD'
    },

    'fc26': {
        title: 'FC 26',
        subtitle: 'Football Simulation Video Game',
        video: 'https://www.youtube.com/embed/XhP3Xh4LMA8',
        images: [
            `${PATHS.screenshots}fc26/fc1.jpeg`,
            `${PATHS.screenshots}fc26/fc2.jpeg`,
            `${PATHS.screenshots}fc26/fc3.jpeg`,
            `${PATHS.screenshots}fc26/fc4.jpeg`,
            `${PATHS.screenshots}fc26/fc5.jpeg`,
            `${PATHS.screenshots}fc26/fc6.jpeg`
        ],
        rating: '4.9★',
        size: '150GB',
        age: '18+',
        description: 'FC 26 is the latest football simulation video game developed by EA Sports.',
        features: [
            { icon: 'fa-futbol', title: 'Realistic Gameplay', desc: 'Authentic football simulation with advanced mechanics' },
            { icon: 'fa-users', title: 'Team Management', desc: 'Complete control over squad tactics and transfers' },
            { icon: 'fa-trophy', title: 'Competitive Modes', desc: 'Multiple tournaments and league competitions' }
        ],
        download: 'https://www.ea.com/games/ea-sports-fc/fc-26',
        badge: 'SPORTS'
    },

    // ========== ADDITIONAL GAME DETAILS FOR CATEGORY GAMES ==========
    //ACTION GAMES

    'spider-man-2': {
        title: 'MARVEL\'S SPIDER-MAN 2',
        subtitle: 'Be Greater. Together.',
        video: 'https://www.youtube.com/embed/qIQ3xNqkVC4',
        images: [
            'images/gamecards/spiderman2/spiderman1.jpg',
            'images/gamecards/spiderman2/spiderman2.jpg',
            'images/gamecards/spiderman2/spiderman3.jpeg',
            'images/gamecards/spiderman2/spiderman4.jpg',
            'images/gamecards/spiderman2/spiderman5.jpg',
            'images/gamecards/spiderman2/spiderman6.jpg',
        ],
        rating: '4.8★',
        size: '98 GB',
        age: '16+',
        description: 'Spider-Men Peter Parker and Miles Morales face the ultimate test of strength inside and outside the mask as they fight to save the city, each other and the ones they love.',
        features: [
            { icon: 'fa-spider', title: 'Dual Heroes', desc: 'Switch between Peter Parker and Miles Morales' },
            { icon: 'fa-bolt', title: 'Powers', desc: 'Venom powers and symbiote abilities' },
            { icon: 'fa-city', title: 'Expanded NYC', desc: 'Explore Brooklyn and Queens for the first time' },
        ],
        download: 'https://store.steampowered.com/app/1817190/Marvels_SpiderMan_Miles_Morales/',
        badge: 'ACTION'
    },

    'call-of-duty-mw3': {
        title: 'CALL OF DUTY: MODERN WARFARE III',
        subtitle: 'The Ultimate FPS Experience',
        video: 'https://www.youtube.com/embed/mHDEDDrGYvo',
        images: [
            'images/gamecards/callofduty/cod1.jpg',
            'images/gamecards/callofduty/cod2.jpg',
            'images/gamecards/callofduty/cod3.jpg',
            'images/gamecards/callofduty/cod4.jpg',
            'images/gamecards/callofduty/cod5.jpg',
            'images/gamecards/callofduty/cod6.jpg',
        ],
        rating: '4.5★',
        size: '150 GB',
        age: '18+',
        description: 'The ultimate Call of Duty experience with an epic campaign, intense multiplayer, and thrilling Zombies mode. Join Task Force 141 in global conflicts.',
        features: [
            { icon: 'fa-gun', title: 'Combat', desc: 'Tactical first-person shooter gameplay' },
            { icon: 'fa-users', title: 'Multiplayer', desc: 'Competitive online multiplayer modes' },
            { icon: 'fa-zombie', title: 'Zombies', desc: 'Cooperative zombie survival mode' },
        ],
        download: 'https://store.steampowered.com/app/1938090/Call_of_Duty/',
        badge: 'FPS'
    },

    'hogwarts-legacy': {
        title: 'HOGWARTS LEGACY',
        subtitle: 'Live the Unwritten',
        video: 'https://www.youtube.com/embed/1O6Qstncpnc',
        images: [
            'images/gamecards/hogwartslegacy/hl1.jpg',
            'images/gamecards/hogwartslegacy/hl2.jpg',
            'images/gamecards/hogwartslegacy/hl3.jpg',
            'images/gamecards/hogwartslegacy/hl4.jpg',
            'images/gamecards/hogwartslegacy/hl5.jpg',
            'images/gamecards/hogwartslegacy/hl6.jpg',
        ],
        rating: '4.7★',
        size: '85 GB',
        age: '16+',
        description: 'Experience Hogwarts in the 1800s. Your character is a student who holds the key to an ancient secret that threatens to tear the wizarding world apart.',
        features: [
            { icon: 'fa-hat-wizard', title: 'Magic', desc: 'Master spells, potions, and magical abilities' },
            { icon: 'fa-castle', title: 'Hogwarts', desc: 'Explore the iconic school and its secrets' },
            { icon: 'fa-dragon', title: 'Creatures', desc: 'Encounter magical beasts and creatures' },
        ],
        download: 'https://store.steampowered.com/app/990080/Hogwarts_Legacy/',
        badge: 'ACTION RPG'
    },

    'diablo-iv': {
        title: 'DIABLO IV',
        subtitle: 'Embrace the Darkness',
        video: 'https://www.youtube.com/embed/0SSYzl9fXOQ',
        images: [
            'images/gamecards/diablo4/diablo1.jpg',
            'images/gamecards/diablo4/diablo2.jpg',
            'images/gamecards/diablo4/diablo3.jpg',
            'images/gamecards/diablo4/diablo4.jpg',
            'images/gamecards/diablo4/diablo5.jpg',
            'images/gamecards/diablo4/diablo6.jpg',
        ],
        rating: '4.6★',
        size: '90 GB',
        age: '18+',
        description: 'Return to darkness with Diablo IV. The endless battle between the High Heavens and the Burning Hells rages on as chaos threatens to consume Sanctuary.',
        features: [
            { icon: 'fa-skull', title: 'Classes', desc: 'Multiple character classes with unique abilities' },
            { icon: 'fa-coins', title: 'Loot', desc: 'Extensive loot system with legendary items' },
            { icon: 'fa-users', title: 'Multiplayer', desc: 'Shared world with other players' },
        ],
        download: 'https://store.steampowered.com/app/2344520/Diablo_IV/',
        badge: 'ACTION RPG'
    },

    'star-wars-jedi-survivor': {
        title: 'STAR WARS JEDI: SURVIVOR',
        subtitle: 'The Story Continues',
        video: 'https://www.youtube.com/embed/VRaobDJjECM',
        images: [
            'images/gamecards/starwars/sw1.jpg',
            'images/gamecards/starwars/sw2.jpg',
            'images/gamecards/starwars/sw3.jpg',
            'images/gamecards/starwars/sw4.jpg',
            'images/gamecards/starwars/sw5.jpg',
            'images/gamecards/starwars/sw6.jpg',
        ],
        rating: '4.7★',
        size: '155 GB',
        age: '16+',
        description: 'The story of Cal Kestis continues in Star Wars Jedi: Survivor, a third-person, galaxy-spanning, action-adventure game.',
        features: [
            { icon: 'fa-jedi', title: 'Lightsaber', desc: 'Advanced lightsaber combat and Force powers' },
            { icon: 'fa-globe-americas', title: 'Exploration', desc: 'Explore new planets across the galaxy' },
            { icon: 'fa-robot', title: 'Droids', desc: 'Meet new characters and familiar droids' },
        ],
        download: 'https://store.steampowered.com/app/1774580/STAR_WARS_Jedi_Survivor/',
        badge: 'ACTION'
    },

    'armored-core-vi': {
        title: 'ARMORED CORE VI: FIRES OF RUBICON',
        subtitle: 'Mech Combat Evolved',
        video: 'https://www.youtube.com/embed/LBsyv5199_c',
        images: [
            'images/screenshots/armoredcore/ac1.jpg',
            'images/screenshots/armoredcore/ac2.jpg',
            'images/screenshots/armoredcore/ac3.jpg',
            'images/screenshots/armoredcore/ac4.jpg',
            'images/screenshots/armoredcore/ac5.jpg',
            'images/screenshots/armoredcore/ac6.jpg'
        ],
        rating: '4.8★',
        size: '65 GB',
        age: '16+',
        description: 'From the creators of Elden Ring and Dark Souls comes ARMORED CORE VI FIRES OF RUBICON. A new action experience with mech-based gameplay.',
        features: [
            { icon: 'fa-robot', title: 'Mechs', desc: 'Customizable mechs with various weapons' },
            { icon: 'fa-battle', title: 'Combat', desc: 'Fast-paced mech combat and boss battles' },
            { icon: 'fa-gears', title: 'Customization', desc: 'Deep mech customization system' },
        ],
        download: 'https://store.steampowered.com/app/1888160/ARMORED_CORE_VI_FIRES_OF_RUBICON/',
        badge: 'MECH ACTION'
    },

    'final-fantasy-xvi': {
        title: 'FINAL FANTASY XVI',
        subtitle: 'The Legacy of the Crystals',
        video: 'https://www.youtube.com/embed/a3o9lUCy_2c',
        images: [
            'images/screenshots/ff16/ff1.jpg',
            'images/screenshots/ff16/ff2.jpg',
            'images/screenshots/ff16/ff3.jpg',
            'images/screenshots/ff16/ff4.jpg',
            'images/screenshots/ff16/ff5.jpg',
            'images/screenshots/ff16/ff6.jpg'
        ],
        rating: '4.8★',
        size: '160 GB',
        age: '18+',
        description: 'An all-new standalone story in the FINAL FANTASY universe. A dark fantasy epic that follows the journey of Clive Rosfield.',
        features: [
            { icon: 'fa-crystal', title: 'Eikons', desc: 'Summon and control powerful Eikons in battle' },
            { icon: 'fa-sword', title: 'Combat', desc: 'Real-time action combat system' },
            { icon: 'fa-crown', title: 'Story', desc: 'Epic narrative with political intrigue' },
        ],
        download: 'https://store.steampowered.com/app/2167580/FINAL_FANTASY_XVI/',
        badge: 'ACTION RPG'
    },

    'lies-of-p': {
        title: 'LIES OF P',
        subtitle: 'A Dark Pinocchio Tale',
        video: 'https://www.youtube.com/embed/vJdAe-Q7e1Q',
        images: [
            'images/screenshots/liesofp/lop1.jpg',
            'images/screenshots/liesofp/lop2.jpg',
            'images/screenshots/liesofp/lop3.jpg',
            'images/screenshots/liesofp/lop4.jpg',
            'images/screenshots/liesofp/lop5.jpg',
            'images/screenshots/liesofp/lop6.jpg'
        ],
        rating: '4.7★',
        size: '50 GB',
        age: '17+',
        description: 'Lies of P is a thrilling souls-like action game set in the dark, Belle Époque-inspired city of Krat. Play as Pinocchio to find Mr. Geppetto.',
        features: [
            { icon: 'fa-puppet', title: 'Pinocchio', desc: 'Play as Pinocchio in a dark reimagining' },
            { icon: 'fa-sword', title: 'Combat', desc: 'Challenging souls-like combat mechanics' },
            { icon: 'fa-lie', title: 'Lies', desc: 'Lie system affecting story outcomes' },
        ],
        download: 'https://store.steampowered.com/app/1627720/Lies_of_P/',
        badge: 'SOULS-LIKE'
    },

    'remnant-ii': {
        title: 'REMNANT II',
        subtitle: 'Fight Against Evil',
        video: 'https://www.youtube.com/embed/Bj_3gDVP5cU',
        images: [
            'images/screenshots/remnant2/rem1.jpg',
            'images/screenshots/remnant2/rem2.jpg',
            'images/screenshots/remnant2/rem3.jpg',
            'images/screenshots/remnant2/rem4.jpg',
            'images/screenshots/remnant2/rem5.jpg',
            'images/screenshots/remnant2/rem6.jpg'
        ],
        rating: '4.6★',
        size: '80 GB',
        age: '17+',
        description: 'Remnant II is the sequel to the best-selling game Remnant: From the Ashes. A new adventure in a post-apocalyptic world filled with deadly creatures.',
        features: [
            { icon: 'fa-gun', title: 'Shooter', desc: 'Third-person shooter combat' },
            { icon: 'fa-dice', title: 'Procedural', desc: 'Procedurally generated worlds' },
            { icon: 'fa-users', title: 'Co-op', desc: 'Three-player cooperative gameplay' },
        ],
        download: 'https://store.steampowered.com/app/1282100/Remnant_II/',
        badge: 'ACTION SHOOTER'
    },

    'baldurs-gate-3': {
        title: 'BALDUR\'S GATE 3',
        subtitle: 'An Epic Dungeons & Dragons Adventure',
        video: 'https://www.youtube.com/embed/1T22wNvoNiU',
        images: [
            'images/screenshots/baldursgate/bg1.jpg',
            'images/screenshots/baldursgate/bg2.jpg',
            'images/screenshots/baldursgate/bg3.jpg',
            'images/screenshots/baldursgate/bg4.jpg',
            'images/screenshots/baldursgate/bg5.jpg',
            'images/screenshots/baldursgate/bg6.jpg'
        ],
        rating: '4.9★',
        size: '150 GB',
        age: '18+',
        description: 'Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal, sacrifice and survival, and the lure of absolute power.',
        features: [
            { icon: 'fa-dice', title: 'D&D', desc: 'Based on Dungeons & Dragons rules' },
            { icon: 'fa-users', title: 'Party', desc: 'Build your party and make choices' },
            { icon: 'fa-magic', title: 'Spells', desc: 'Vast spell and ability system' },
        ],
        download: 'https://store.steampowered.com/app/1086940/Baldurs_Gate_3/',
        badge: 'ACTION RPG'
    },

    'monster-hunter-rise': {
        title: 'MONSTER HUNTER RISE',
        subtitle: 'Hunt in Style',
        video: 'https://www.youtube.com/embed/3HorPYOmxeg',
        images: [
            'images/screenshots/mhrise/mh1.jpg',
            'images/screenshots/mhrise/mh2.jpg',
            'images/screenshots/mhrise/mh3.jpg',
            'images/screenshots/mhrise/mh4.jpg',
            'images/screenshots/mhrise/mh5.jpg',
            'images/screenshots/mhrise/mh6.jpg'
        ],
        rating: '4.7★',
        size: '36 GB',
        age: '16+',
        description: 'Rise to the challenge and join the hunt! In Monster Hunter Rise, the latest installment in the award-winning series, you\'ll become a hunter.',
        features: [
            { icon: 'fa-dragon', title: 'Monsters', desc: 'Hunt giant monsters with unique behaviors' },
            { icon: 'fa-wire', title: 'Wirebug', desc: 'New Wirebug mechanic for mobility' },
            { icon: 'fa-dog', title: 'Palamute', desc: 'Hunt with canine companions' },
        ],
        download: 'https://store.steampowered.com/app/1446780/Monster_Hunter_Rise/',
        badge: 'ACTION'
    },

    'devil-may-cry-5': {
        title: 'DEVIL MAY CRY 5',
        subtitle: 'Stylish Action Returns',
        video: 'https://www.youtube.com/embed/2Zrs7Ze-eCM',
        images: [
            'images/screenshots/dmc5/dmc1.jpg',
            'images/screenshots/dmc5/dmc2.jpg',
            'images/screenshots/dmc5/dmc3.jpg',
            'images/screenshots/dmc5/dmc4.jpg',
            'images/screenshots/dmc5/dmc5.jpg',
            'images/screenshots/dmc5/dmc6.jpg'
        ],
        rating: '4.8★',
        size: '40 GB',
        age: '18+',
        description: 'The ultimate Devil Hunter is back in style, in the game action fans have been waiting for. The threat of demonic power returns.',
        features: [
            { icon: 'fa-sword', title: 'Combat', desc: 'Stylish combat with multiple characters' },
            { icon: 'fa-devil', title: 'Demons', desc: 'Fight against demonic forces' },
            { icon: 'fa-combo', title: 'Style', desc: 'Build style rankings with combos' },
        ],
        download: 'https://store.steampowered.com/app/601150/Devil_May_Cry_5/',
        badge: 'HACK & SLASH'
    },

    'doom-eternal': {
        title: 'DOOM ETERNAL',
        subtitle: 'Rip and Tear',
        video: 'https://www.youtube.com/embed/FkklG9MA0vM',
        images: [
            'images/screenshots/doom/doom1.jpg',
            'images/screenshots/doom/doom2.jpg',
            'images/screenshots/doom/doom3.jpg',
            'images/screenshots/doom/doom4.jpg',
            'images/screenshots/doom/doom5.jpg',
            'images/screenshots/doom/doom6.jpg'
        ],
        rating: '4.8★',
        size: '80 GB',
        age: '18+',
        description: 'Hell\'s armies have invaded Earth. Become the Slayer in an epic single-player campaign to conquer demons across dimensions.',
        features: [
            { icon: 'fa-gun', title: 'Combat', desc: 'Fast-paced first-person combat' },
            { icon: 'fa-demon', title: 'Demons', desc: 'Fight against hell\'s armies' },
            { icon: 'fa-movement', title: 'Mobility', desc: 'Enhanced movement and platforming' },
        ],
        download: 'https://store.steampowered.com/app/782330/DOOM_Eternal/',
        badge: 'FPS'
    },

    'sekiro': {
        title: 'SEKIRO: SHADOWS DIE TWICE',
        subtitle: 'Shinobi Action',
        video: 'https://www.youtube.com/embed/rXMX4YJ9Lks',
        images: [
            'images/screenshots/sekiro/sek1.jpg',
            'images/screenshots/sekiro/sek2.jpg',
            'images/screenshots/sekiro/sek3.jpg',
            'images/screenshots/sekiro/sek4.jpg',
            'images/screenshots/sekiro/sek5.jpg',
            'images/screenshots/sekiro/sek6.jpg'
        ],
        rating: '4.8★',
        size: '25 GB',
        age: '18+',
        description: 'Game of the Year - The Academy Awards. Carve your own clever path to vengeance in this award-winning adventure from FromSoftware.',
        features: [
            { icon: 'fa-sword', title: 'Combat', desc: 'Sword combat with posture system' },
            { icon: 'fa-ninja', title: 'Shinobi', desc: 'Play as a shinobi in feudal Japan' },
            { icon: 'fa-resurrection', title: 'Resurrect', desc: 'Resurrection mechanic' },
        ],
        download: 'https://store.steampowered.com/app/814380/Sekiro_Shadows_Die_Twice/',
        badge: 'ACTION'
    },

    'hades': {
        title: 'HADES',
        subtitle: 'Defy the God of the Dead',
        video: 'https://www.youtube.com/embed/D_1g4upQPLU',
        images: [
            'images/screenshots/hades/had1.jpg',
            'images/screenshots/hades/had2.jpg',
            'images/screenshots/hades/had3.jpg',
            'images/screenshots/hades/had4.jpg',
            'images/screenshots/hades/had5.jpg',
            'images/screenshots/hades/had6.jpg'
        ],
        rating: '4.9★',
        size: '15 GB',
        age: '16+',
        description: 'Defy the god of the dead as you hack and slash out of the Underworld in this rogue-like dungeon crawler from the creators of Bastion.',
        features: [
            { icon: 'fa-skull', title: 'Roguelike', desc: 'Roguelike dungeon crawling' },
            { icon: 'fa-gods', title: 'Gods', desc: 'Greek mythology setting' },
            { icon: 'fa-story', title: 'Story', desc: 'Narrative-driven progression' },
        ],
        download: 'https://store.steampowered.com/app/1145360/Hades/',
        badge: 'ROGUELIKE'
    },

    'returnal': {
        title: 'RETURNAL',
        subtitle: 'Break the Cycle',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/returnal/ret1.jpg',
            'images/screenshots/returnal/ret2.jpg',
            'images/screenshots/returnal/ret3.jpg',
            'images/screenshots/returnal/ret4.jpg',
            'images/screenshots/returnal/ret5.jpg',
            'images/screenshots/returnal/ret6.jpg'
        ],
        rating: '4.6★',
        size: '60 GB',
        age: '16+',
        description: 'Break the cycle of chaos on an always-changing alien planet. After crash-landing on this shape-shifting world, Selene must search through the barren landscape.',
        features: [
            { icon: 'fa-alien', title: 'Alien World', desc: 'Explore a constantly changing alien planet' },
            { icon: 'fa-bullet', title: 'Bullet Hell', desc: 'Intense bullet-hell combat' },
            { icon: 'fa-cycle', title: 'Cycle', desc: 'Roguelike cycle-based progression' },
        ],
        download: 'https://store.steampowered.com/app/1649240/Returnal/',
        badge: 'ACTION'
    },

    'ghost-of-tsushima': {
        title: 'GHOST OF TSUSHIMA',
        subtitle: 'Forge a New Path',
        video: 'https://www.youtube.com/embed/iqysmS4lxwQ',
        images: [
            'images/screenshots/ghost/gh1.jpg',
            'images/screenshots/ghost/gh2.jpg',
            'images/screenshots/ghost/gh3.jpg',
            'images/screenshots/ghost/gh4.jpg',
            'images/screenshots/ghost/gh5.jpg',
            'images/screenshots/ghost/gh6.jpg'
        ],
        rating: '4.9★',
        size: '75 GB',
        age: '18+',
        description: 'In the late 13th century, the Mongol empire has laid waste to entire nations along their campaign to conquer the East. Tsushima Island is all that stands between mainland Japan.',
        features: [
            { icon: 'fa-samurai', title: 'Samurai', desc: 'Play as a samurai in feudal Japan' },
            { icon: 'fa-ghost', title: 'Ghost', desc: 'Choose between honor and ghost tactics' },
            { icon: 'fa-photo', title: 'Visuals', desc: 'Stunning visual presentation' },
        ],
        download: 'https://store.steampowered.com/app/1817060/Ghost_of_Tsushima/',
        badge: 'ACTION'
    },

    //RPG
    'cyberpunk': {
        title: 'CYBERPUNK 2077',
        subtitle: 'The Dark Future Awaits',
        video: 'https://www.youtube.com/embed/8X2kIfS6fb8',
        images: [
            'images/screenshots/cyberpunk/Cyber1.jpeg',
            'images/screenshots/cyberpunk/Cyber11.jpg',
            'images/screenshots/cyberpunk/Cyber3.jpeg',
            'images/screenshots/cyberpunk/Cyber4.jpeg',
            'images/screenshots/cyberpunk/Cyber5.jpeg',
            'images/screenshots/cyberpunk/Cyber6.jpeg'
        ],
        rating: '4.5★',
        size: '60 GB',
        age: '18+',
        description: 'Cyberpunk 2077 is an open-world, action-adventure RPG set in the megalopolis of Night City, where you play as V, a mercenary outlaw going after a one-of-a-kind implant.',
        features: [
            { icon: 'fa-city', title: 'Night City', desc: 'Explore the massive futuristic city' },
            { icon: 'fa-robot', title: 'Cyberware', desc: 'Upgrade your body with cybernetic enhancements' },
            { icon: 'fa-gun', title: 'Combat', desc: 'First-person shooter and melee combat' }
        ],
        download: 'https://www.cyberpunk.net/lk/en/',
        badge: 'RPG'
    },

    'blackmythwukong': {
        title: 'BLACK MYTH: WUKONG',
        subtitle: 'An Action RPG Rooted in Chinese Mythology',
        video: 'https://www.youtube.com/embed/pnSsgRJmsCc',
        images: [
            'images/screenshots/wukong/wukong1.jpeg',
            'images/screenshots/wukong/wukong2.jpeg',
            'images/screenshots/wukong/wukong3.jpeg',
            'images/screenshots/wukong/wukong4.jpeg',
            'images/screenshots/wukong/wukong5.jpeg',
            'images/screenshots/wukong/wukong6.jpeg'
        ],
        rating: '4.9★',
        size: '130 GB',
        age: '16+',
        description: 'Black Myth: Wukong is an upcoming action role-playing game heavily inspired by Journey to the West, one of the Four Great Classical Novels of Chinese literature.',
        features: [
            { icon: 'fa-dragon', title: 'Chinese Mythology', desc: 'Explore a world based on Journey to the West' },
            { icon: 'fa-fist-raised', title: 'Combat', desc: 'Master various combat styles and transformations' },
            { icon: 'fa-mountain', title: 'Epic World', desc: 'Discover breathtaking landscapes and ancient ruins' }
        ],
        download: 'https://store.steampowered.com/app/2358720/Black_Myth_Wukong/',
        badge: 'RPG'
    },

    'skyrim': {
        title: 'THE ELDER SCROLLS V: SKYRIM',
        subtitle: 'The Ultimate Fantasy Epic',
        video: 'https://www.youtube.com/embed/JSRtYpNRoN0',
        images: [
            'images/screenshots/skyrim/sky1.jpg',
            'images/screenshots/skyrim/sky2.jpg',
            'images/screenshots/skyrim/sky3.jpg',
            'images/screenshots/skyrim/sky4.jpg',
            'images/screenshots/skyrim/sky5.jpg',
            'images/screenshots/skyrim/sky6.jpg'
        ],
        rating: '4.8★',
        size: '25 GB',
        age: '18+',
        description: 'The epic fantasy from Bethesda Game Studios. Winner of more than 200 Game of the Year Awards, Skyrim Special Edition brings the complete fantasy to life.',
        features: [
            { icon: 'fa-dragon', title: 'Dragons', desc: 'Epic dragon battles and shouts' },
            { icon: 'fa-mountain', title: 'World', desc: 'Massive open world to explore' },
            { icon: 'fa-magic', title: 'Magic', desc: 'Deep magic and skill systems' }
        ],
        download: 'https://store.steampowered.com/app/489830/The_Elder_Scrolls_V_Skyrim_Special_Edition/',
        badge: 'RPG'
    },

    'fallout': {
        title: 'FALLOUT 4',
        subtitle: 'Welcome to the Wasteland',
        video: 'https://www.youtube.com/embed/X5aJfebzkrM',
        images: [
            'images/screenshots/fallout4/fo1.jpg',
            'images/screenshots/fallout4/fo2.jpg',
            'images/screenshots/fallout4/fo3.jpg',
            'images/screenshots/fallout4/fo4.jpg',
            'images/screenshots/fallout4/fo5.jpg',
            'images/screenshots/fallout4/fo6.jpg'
        ],
        rating: '4.6★',
        size: '35 GB',
        age: '18+',
        description: 'Bethesda Game Studios, the award-winning creators of Fallout 3 and Skyrim, welcome you to the world of Fallout 4 - their most ambitious game ever.',
        features: [
            { icon: 'fa-nuclear', title: 'Post-Apocalyptic', desc: 'Explore the radioactive wasteland' },
            { icon: 'fa-gun', title: 'Combat', desc: 'V.A.T.S. targeting system' },
            { icon: 'fa-settlement', title: 'Settlements', desc: 'Build and manage settlements' }
        ],
        download: 'https://store.steampowered.com/app/377160/Fallout_4/',
        badge: 'RPG'
    },

    'dragon-age': {
        title: 'DRAGON AGE: INQUISITION',
        subtitle: 'Lead the Inquisition',
        video: 'https://www.youtube.com/embed/JN4iCTvW-1A',
        images: [
            'images/screenshots/dragonage/da1.jpg',
            'images/screenshots/dragonage/da2.jpg',
            'images/screenshots/dragonage/da3.jpg',
            'images/screenshots/dragonage/da4.jpg',
            'images/screenshots/dragonage/da5.jpg',
            'images/screenshots/dragonage/da6.jpg'
        ],
        rating: '4.7★',
        size: '45 GB',
        age: '18+',
        description: 'When the sky opens up and rains down chaos, the only hope is you. You are the Inquisitor, tasked with saving the world from itself.',
        features: [
            { icon: 'fa-party', title: 'Party', desc: 'Lead a party of unique characters' },
            { icon: 'fa-choices', title: 'Choices', desc: 'Meaningful story decisions' },
            { icon: 'fa-fantasy', title: 'World', desc: 'Rich fantasy world and lore' }
        ],
        download: 'https://store.steampowered.com/app/1222690/Dragon_Age_Inquisition/',
        badge: 'RPG'
    },

    'mass-effect': {
        title: 'MASS EFFECT LEGENDARY EDITION',
        subtitle: 'The Complete Space Saga',
        video: 'https://www.youtube.com/embed/n8i53TtQ6IQ',
        images: [
            'images/screenshots/masseffect/me1.jpg',
            'images/screenshots/masseffect/me2.jpg',
            'images/screenshots/masseffect/me3.jpg',
            'images/screenshots/masseffect/me4.jpg',
            'images/screenshots/masseffect/me5.jpg',
            'images/screenshots/masseffect/me6.jpg'
        ],
        rating: '4.9★',
        size: '120 GB',
        age: '18+',
        description: 'The Mass Effect Legendary Edition includes single-player base content and over 40 DLC from the highly acclaimed Mass Effect, Mass Effect 2, and Mass Effect 3 games.',
        features: [
            { icon: 'fa-space', title: 'Space Opera', desc: 'Epic sci-fi story across galaxies' },
            { icon: 'fa-choices', title: 'Choices', desc: 'Decisions that carry across games' },
            { icon: 'fa-squad', title: 'Squad', desc: 'Build relationships with crew members' }
        ],
        download: 'https://store.steampowered.com/app/1328670/Mass_Effect_Legendary_Edition/',
        badge: 'RPG'
    },

    'divinity': {
        title: 'DIVINITY: ORIGINAL SIN 2',
        subtitle: 'Definitive Edition',
        video: 'https://www.youtube.com/embed/Ih8XgbwM-gQ',
        images: [
            'images/screenshots/divinity/dos1.jpg',
            'images/screenshots/divinity/dos2.jpg',
            'images/screenshots/divinity/dos3.jpg',
            'images/screenshots/divinity/dos4.jpg',
            'images/screenshots/divinity/dos5.jpg',
            'images/screenshots/divinity/dos6.jpg'
        ],
        rating: '4.9★',
        size: '60 GB',
        age: '18+',
        description: 'The critically acclaimed RPG that raised the bar, from the creators of Baldur\'s Gate 3. Gather your party and master deep, tactical combat.',
        features: [
            { icon: 'fa-tactics', title: 'Tactical', desc: 'Turn-based tactical combat' },
            { icon: 'fa-multiplayer', title: 'Co-op', desc: 'Up to 4 player cooperative play' },
            { icon: 'fa-story', title: 'Story', desc: 'Branching narrative with choices' }
        ],
        download: 'https://store.steampowered.com/app/435150/Divinity_Original_Sin_2__Definitive_Edition/',
        badge: 'RPG'
    },

    'baldurs-gate': {
        title: 'BALDUR\'S GATE 3',
        subtitle: 'An Epic Dungeons & Dragons Adventure',
        video: 'https://www.youtube.com/embed/1T22wNvoNiU',
        images: [
            'images/screenshots/baldursgate/bg1.jpg',
            'images/screenshots/baldursgate/bg2.jpg',
            'images/screenshots/baldursgate/bg3.jpg',
            'images/screenshots/baldursgate/bg4.jpg',
            'images/screenshots/baldursgate/bg5.jpg',
            'images/screenshots/baldursgate/bg6.jpg'
        ],
        rating: '4.9★',
        size: '150 GB',
        age: '18+',
        description: 'Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal, sacrifice and survival, and the lure of absolute power.',
        features: [
            { icon: 'fa-dice', title: 'D&D', desc: 'Based on Dungeons & Dragons rules' },
            { icon: 'fa-users', title: 'Party', desc: 'Build your party and make choices' },
            { icon: 'fa-magic', title: 'Spells', desc: 'Vast spell and ability system' }
        ],
        download: 'https://store.steampowered.com/app/1086940/Baldurs_Gate_3/',
        badge: 'RPG'
    },

    'persona': {
        title: 'PERSONA 5 ROYAL',
        subtitle: 'Take Your Heart',
        video: 'https://www.youtube.com/embed/YZy03dl2e6Y',
        images: [
            'images/screenshots/persona5/p51.jpg',
            'images/screenshots/persona5/p52.jpg',
            'images/screenshots/persona5/p53.jpg',
            'images/screenshots/persona5/p54.jpg',
            'images/screenshots/persona5/p55.jpg',
            'images/screenshots/persona5/p56.jpg'
        ],
        rating: '4.9★',
        size: '40 GB',
        age: '16+',
        description: 'Don the mask and join the Phantom Thieves of Hearts as they stage grand heists, infiltrate the minds of the corrupt, and make them change their ways!',
        features: [
            { icon: 'fa-mask', title: 'Phantom Thieves', desc: 'Live dual lives as student and thief' },
            { icon: 'fa-calendar', title: 'Life Sim', desc: 'Daily life simulation elements' },
            { icon: 'fa-personas', title: 'Personas', desc: 'Collect and fuse Personas' }
        ],
        download: 'https://store.steampowered.com/app/1687950/Persona_5_Royal/',
        badge: 'RPG'
    },

    'final-fantasy': {
        title: 'FINAL FANTASY VII REMAKE',
        subtitle: 'The Legend Reborn',
        video: 'https://www.youtube.com/embed/ERgrKV4Thtc',
        images: [
            'images/screenshots/ff7r/ff71.jpg',
            'images/screenshots/ff7r/ff72.jpg',
            'images/screenshots/ff7r/ff73.jpg',
            'images/screenshots/ff7r/ff74.jpg',
            'images/screenshots/ff7r/ff75.jpg',
            'images/screenshots/ff7r/ff76.jpg'
        ],
        rating: '4.8★',
        size: '100 GB',
        age: '16+',
        description: 'The world has fallen under the control of the Shinra Electric Power Company, a shadowy corporation controlling the planet\'s very life force as mako energy.',
        features: [
            { icon: 'fa-materia', title: 'Materia', desc: 'Classic materia system enhanced' },
            { icon: 'fa-combat', title: 'Combat', desc: 'Hybrid real-time/turn-based combat' },
            { icon: 'fa-story', title: 'Story', desc: 'Expanded story and characters' }
        ],
        download: 'https://store.steampowered.com/app/1462040/FINAL_FANTASY_VII_REMAKE/',
        badge: 'RPG'
    },

    'nier': {
        title: 'NIER: AUTOMATA',
        subtitle: 'Become as Gods',
        video: 'https://www.youtube.com/embed/wJxNhJ8fjFk',
        images: [
            'images/screenshots/nier/ni1.jpg',
            'images/screenshots/nier/ni2.jpg',
            'images/screenshots/nier/ni3.jpg',
            'images/screenshots/nier/ni4.jpg',
            'images/screenshots/nier/ni5.jpg',
            'images/screenshots/nier/ni6.jpg'
        ],
        rating: '4.9★',
        size: '50 GB',
        age: '18+',
        description: 'NieR: Automata tells the story of androids 2B, 9S and A2 and their battle to reclaim the machine-driven dystopia overrun by powerful machines.',
        features: [
            { icon: 'fa-android', title: 'Androids', desc: 'Play as combat androids' },
            { icon: 'fa-philosophy', title: 'Story', desc: 'Deep philosophical narrative' },
            { icon: 'fa-combat', title: 'Combat', desc: 'Multiple combat styles and perspectives' }
        ],
        download: 'https://store.steampowered.com/app/524220/NieRAutomata/',
        badge: 'RPG'
    },

    'monster-hunter': {
        title: 'MONSTER HUNTER: WORLD',
        subtitle: 'Welcome to the New World',
        video: 'https://www.youtube.com/embed/Ro6r15wzp2o',
        images: [
            'images/screenshots/mhw/mhw1.jpg',
            'images/screenshots/mhw/mhw2.jpg',
            'images/screenshots/mhw/mhw3.jpg',
            'images/screenshots/mhw/mhw4.jpg',
            'images/screenshots/mhw/mhw5.jpg',
            'images/screenshots/mhw/mhw6.jpg'
        ],
        rating: '4.7★',
        size: '50 GB',
        age: '16+',
        description: 'Welcome to a new world! Take on the role of a hunter and slay ferocious monsters in a living, breathing ecosystem where you can use the landscape and its inhabitants.',
        features: [
            { icon: 'fa-monster', title: 'Monsters', desc: 'Hunt massive, unique monsters' },
            { icon: 'fa-crafting', title: 'Crafting', desc: 'Craft gear from monster parts' },
            { icon: 'fa-coop', title: 'Co-op', desc: '4-player cooperative hunting' }
        ],
        download: 'https://store.steampowered.com/app/582010/Monster_Hunter_World/',
        badge: 'RPG'
    },

    'dark-souls': {
        title: 'DARK SOULS III',
        subtitle: 'Embrace the Darkness',
        video: 'https://www.youtube.com/embed/_zDZYrIUgKE',
        images: [
            'images/screenshots/darksouls3/ds1.jpg',
            'images/screenshots/darksouls3/ds2.jpg',
            'images/screenshots/darksouls3/ds3.jpg',
            'images/screenshots/darksouls3/ds4.jpg',
            'images/screenshots/darksouls3/ds5.jpg',
            'images/screenshots/darksouls3/ds6.jpg'
        ],
        rating: '4.8★',
        size: '25 GB',
        age: '16+',
        description: 'Dark Souls continues to push the boundaries with the latest, ambitious chapter in the critically-acclaimed and genre-defining series.',
        features: [
            { icon: 'fa-difficulty', title: 'Challenging', desc: 'Infamous difficulty and learning curve' },
            { icon: 'fa-lore', title: 'Lore', desc: 'Deep, environmental storytelling' },
            { icon: 'fa-multiplayer', title: 'Multiplayer', desc: 'Unique online multiplayer features' }
        ],
        download: 'https://store.steampowered.com/app/374320/DARK_SOULS_III/',
        badge: 'RPG'
    },

    'elden-ring': {
        title: 'ELDEN RING',
        subtitle: 'Become the Elden Lord',
        video: 'https://www.youtube.com/embed/E3Huy2cdih0',
        images: [
            'images/gamecards/eldenring/eldenring1.jpg',
            'images/gamecards/eldenring/eldenring2.jpg',
            'images/gamecards/eldenring/eldenring3.jpg',
            'images/gamecards/eldenring/eldenring4.jpg',
            'images/gamecards/eldenring/eldenring5.jpg',
            'images/gamecards/eldenring/eldenring6.jpg',
        ],
        rating: '4.9★',
        size: '60 GB',
        age: '17+',
        description: 'THE NEW FANTASY ACTION RPG. Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.',
        features: [
            { icon: 'fa-globe-americas', title: 'Vast World', desc: 'Explore the Lands Between, a vast world full of mystery' },
            { icon: 'fa-dragon', title: 'Epic Story', desc: 'Unravel the mysteries of the Elden Ring' },
            { icon: 'fa-shield-alt', title: 'Customization', desc: 'Create your own character and fighting style' }
        ],
        download: 'https://store.steampowered.com/app/1245620/ELDEN_RING/',
        badge: 'RPG'
    },

    'bloodborne': {
        title: 'BLOODBORNE',
        subtitle: 'Hunt Your Nightmares',
        video: 'https://www.youtube.com/embed/G203e1HhixY',
        images: [
            'images/screenshots/bloodborne/bb1.jpg',
            'images/screenshots/bloodborne/bb2.jpg',
            'images/screenshots/bloodborne/bb3.jpg',
            'images/screenshots/bloodborne/bb4.jpg',
            'images/screenshots/bloodborne/bb5.jpg',
            'images/screenshots/bloodborne/bb6.jpg'
        ],
        rating: '4.9★',
        size: '35 GB',
        age: '18+',
        description: 'Hunt your nightmares as you search for answers in the ancient city of Yharnam, now cursed with a strange endemic illness spreading through the streets.',
        features: [
            { icon: 'fa-gothic', title: 'Gothic', desc: 'Lovecraftian gothic horror setting' },
            { icon: 'fa-aggressive', title: 'Combat', desc: 'Fast-paced, aggressive combat' },
            { icon: 'fa-trick', title: 'Weapons', desc: 'Trick weapons that transform' }
        ],
        download: 'https://store.playstation.com/en-us/product/UP9000-CUSA00900_00-BLOODBORNE000000',
        badge: 'RPG'
    },

    'dragon-quest': {
        title: 'DRAGON QUEST XI',
        subtitle: 'Echoes of an Elusive Age',
        video: 'https://www.youtube.com/embed/vgQ2Isw1lZ4',
        images: [
            'images/screenshots/dq11/dq1.jpg',
            'images/screenshots/dq11/dq2.jpg',
            'images/screenshots/dq11/dq3.jpg',
            'images/screenshots/dq11/dq4.jpg',
            'images/screenshots/dq11/dq5.jpg',
            'images/screenshots/dq11/dq6.jpg'
        ],
        rating: '4.7★',
        size: '40 GB',
        age: '12+',
        description: 'The latest installment in the legendary RPG series. Follow the perilous journey of The Luminary and his companions in this epic adventure.',
        features: [
            { icon: 'fa-turnbased', title: 'Turn-Based', desc: 'Classic turn-based combat' },
            { icon: 'fa-toriyama', title: 'Art', desc: 'Akira Toriyama character designs' },
            { icon: 'fa-story', title: 'Story', desc: 'Epic, classic JRPG narrative' }
        ],
        download: 'https://store.steampowered.com/app/742120/DRAGON_QUEST_XI_Echoes_of_an_Elusive_Age/',
        badge: 'RPG'
    },

    'xenoblade': {
        title: 'XENOBLADE CHRONICLES',
        subtitle: 'Definitive Edition',
        video: 'https://www.youtube.com/embed/qb6e6DgV-QM',
        images: [
            'images/screenshots/xenoblade/xb1.jpg',
            'images/screenshots/xenoblade/xb2.jpg',
            'images/screenshots/xenoblade/xb3.jpg',
            'images/screenshots/xenoblade/xb4.jpg',
            'images/screenshots/xenoblade/xb5.jpg',
            'images/screenshots/xenoblade/xb6.jpg'
        ],
        rating: '4.8★',
        size: '30 GB',
        age: '16+',
        description: 'A massive, organic world where everything lives and dies in real-time. Two titans, the Bionis and Mechonis, stand frozen in the midst of an eternal battle.',
        features: [
            { icon: 'fa-world', title: 'World', desc: 'Massive, living world to explore' },
            { icon: 'fa-realtime', title: 'Combat', desc: 'Real-time combat with positioning' },
            { icon: 'fa-story', title: 'Story', desc: 'Epic sci-fi fantasy narrative' }
        ],
        download: 'https://www.nintendo.com/store/products/xenoblade-chronicles-definitive-edition-switch/',
        badge: 'RPG'
    },

    'pillars-of-eternity': {
        title: 'PILLARS OF ETERNITY II',
        subtitle: 'Deadfire',
        video: 'https://www.youtube.com/embed/4T7_Za2d9x8',
        images: [
            'images/screenshots/pillarsofeternity/poe1.jpg',
            'images/screenshots/pillarsofeternity/poe2.jpg',
            'images/screenshots/pillarsofeternity/poe3.jpg',
            'images/screenshots/pillarsofeternity/poe4.jpg',
            'images/screenshots/pillarsofeternity/poe5.jpg',
            'images/screenshots/pillarsofeternity/poe6.jpg'
        ],
        rating: '4.6★',
        size: '35 GB',
        age: '18+',
        description: 'Pursue a rogue god over land and sea in the sequel to the multi-award-winning RPG Pillars of Eternity. Captain your ship on a dangerous voyage of discovery.',
        features: [
            { icon: 'fa-isometric', title: 'CRPG', desc: 'Classic isometric RPG gameplay' },
            { icon: 'fa-ship', title: 'Ships', desc: 'Ship combat and exploration' },
            { icon: 'fa-choices', title: 'Choices', desc: 'Meaningful story decisions' }
        ],
        download: 'https://store.steampowered.com/app/560130/Pillars_of_Eternity_II_Deadfire/',
        badge: 'RPG'
    },

    //Sports and Race

    'forza-horizon-5': {
        title: 'FORZA HORIZON 5',
        subtitle: 'Open-World Racing Adventure',
        video: 'https://www.youtube.com/embed/FYH9n37B7Yw',
        images: [
            'images/screenshots/forza5/fh1.jpg',
            'images/screenshots/forza5/fh2.jpg',
            'images/screenshots/forza5/fh3.jpg',
            'images/screenshots/forza5/fh4.jpg',
            'images/screenshots/forza5/fh5.jpg',
            'images/screenshots/forza5/fh6.jpg'
        ],
        rating: '4.8★',
        size: '110 GB',
        age: '3+',
        description: 'Your Ultimate Horizon Adventure awaits! Explore the vibrant and ever-evolving open world landscapes of Mexico with limitless, fun driving action in hundreds of the world\'s greatest cars.',
        features: [
            { icon: 'fa-car', title: '500+ Cars', desc: 'Massive collection of licensed vehicles' },
            { icon: 'fa-map', title: 'Mexico', desc: 'Vast open world based on Mexico' },
            { icon: 'fa-weather', title: 'Dynamic Weather', desc: 'Changing seasons and weather systems' }
        ],
        download: 'https://store.steampowered.com/app/1551360/Forza_Horizon_5/',
        badge: 'Racing'
    },

    'f1-23': {
        title: 'F1 23',
        subtitle: 'Official Formula One Game',
        video: 'https://www.youtube.com/embed/XhP3Xh4LMA8',
        images: [
            'images/screenshots/f123/f11.jpg',
            'images/screenshots/f123/f12.jpg',
            'images/screenshots/f123/f13.jpg',
            'images/screenshots/f123/f14.jpg',
            'images/screenshots/f123/f15.jpg',
            'images/screenshots/f123/f16.jpg'
        ],
        rating: '4.5★',
        size: '80 GB',
        age: '3+',
        description: 'EA SPORTS F1 23 is the official video game of the 2023 FIA Formula One World Championship. Experience the thrill of Formula 1 with enhanced handling and new features.',
        features: [
            { icon: 'fa-flag', title: '2023 Season', desc: 'Official 2023 F1 teams and drivers' },
            { icon: 'fa-track', title: 'Circuits', desc: 'All official F1 circuits' },
            { icon: 'fa-career', title: 'Career Mode', desc: 'In-depth career progression' }
        ],
        download: 'https://store.steampowered.com/app/2108330/F1_23/',
        badge: 'Racing'
    },

    'need-for-speed-unbound': {
        title: 'NEED FOR SPEED UNBOUND',
        subtitle: 'Street Racing Reimagined',
        video: 'https://www.youtube.com/embed/kcy0dK3Hl04',
        images: [
            'images/screenshots/nfsunbound/nfs1.jpg',
            'images/screenshots/nfsunbound/nfs2.jpg',
            'images/screenshots/nfsunbound/nfs3.jpg',
            'images/screenshots/nfsunbound/nfs4.jpg',
            'images/screenshots/nfsunbound/nfs5.jpg',
            'images/screenshots/nfsunbound/nfs6.jpg'
        ],
        rating: '4.0★',
        size: '35 GB',
        age: '12+',
        description: 'Race to the top in Need for Speed Unbound. Outsmart the cops, and enter weekly qualifiers for The Grand: Lakeshore\'s ultimate street racing challenge.',
        features: [
            { icon: 'fa-art', title: 'Cel-Shaded', desc: 'Unique cel-shaded visual style' },
            { icon: 'fa-custom', title: 'Customization', desc: 'Deep car customization system' },
            { icon: 'fa-cops', title: 'Police Chases', desc: 'Intense police pursuit gameplay' }
        ],
        download: 'https://store.steampowered.com/app/1846380/Need_for_Speed_Unbound/',
        badge: 'Racing'
    },

    'riders-republic': {
        title: 'RIDERS REPUBLIC',
        subtitle: 'Mass Multiplayer Sports',
        video: 'https://www.youtube.com/embed/YXQN_Xy-_8s',
        images: [
            'images/screenshots/ridersrepublic/rr1.jpg',
            'images/screenshots/ridersrepublic/rr2.jpg',
            'images/screenshots/ridersrepublic/rr3.jpg',
            'images/screenshots/ridersrepublic/rr4.jpg',
            'images/screenshots/ridersrepublic/rr5.jpg',
            'images/screenshots/ridersrepublic/rr6.jpg'
        ],
        rating: '4.2★',
        size: '50 GB',
        age: '12+',
        description: 'Jump into the Riders Republic massive multiplayer playground! Bike, ski, snowboard, or wingsuit across a colorful open world in this extreme sports adventure.',
        features: [
            { icon: 'fa-bike', title: 'Multiple Sports', desc: 'Biking, skiing, snowboarding, wingsuit' },
            { icon: 'fa-users', title: 'Mass Multiplayer', desc: 'Play with 50+ players simultaneously' },
            { icon: 'fa-openworld', title: 'Open World', desc: 'Seamless open world national parks' }
        ],
        download: 'https://store.steampowered.com/app/1125210/Riders_Republic/',
        badge: 'Sports'
    },

    'hot-wheels-unleashed': {
        title: 'HOT WHEELS UNLEASHED',
        subtitle: 'Ultimate Stunt Racing',
        video: 'https://www.youtube.com/embed/3g7tbgk2wJw',
        images: [
            'images/screenshots/hotwheels/hw1.jpg',
            'images/screenshots/hotwheels/hw2.jpg',
            'images/screenshots/hotwheels/hw3.jpg',
            'images/screenshots/hotwheels/hw4.jpg',
            'images/screenshots/hotwheels/hw5.jpg',
            'images/screenshots/hotwheels/hw6.jpg'
        ],
        rating: '4.3★',
        size: '25 GB',
        age: '3+',
        description: 'The most complete and authentic Hot Wheels game ever! Race amazing cars on incredible tracks and build your own stunning courses with the track editor.',
        features: [
            { icon: 'fa-toy', title: 'Hot Wheels', desc: 'Authentic Hot Wheels cars and tracks' },
            { icon: 'fa-editor', title: 'Track Editor', desc: 'Build your own custom tracks' },
            { icon: 'fa-stunts', title: 'Stunts', desc: 'Epic jumps and loop-de-loops' }
        ],
        download: 'https://store.steampowered.com/app/1271700/Hot_Wheels_Unleashed/',
        badge: 'Racing'
    },

    'wrc-generations': {
        title: 'WRC GENERATIONS',
        subtitle: 'The Official Game',
        video: 'https://www.youtube.com/embed/2z9_6Q8h5F4',
        images: [
            'images/screenshots/wrc/wrc1.jpg',
            'images/screenshots/wrc/wrc2.jpg',
            'images/screenshots/wrc/wrc3.jpg',
            'images/screenshots/wrc/wrc4.jpg',
            'images/screenshots/wrc/wrc5.jpg',
            'images/screenshots/wrc/wrc6.jpg'
        ],
        rating: '4.1★',
        size: '30 GB',
        age: '3+',
        description: 'WRC Generations is the most comprehensive and ambitious rally game ever developed. Experience the intensity of the official World Rally Championship.',
        features: [
            { icon: 'fa-rally', title: 'Rally', desc: 'Authentic rally racing experience' },
            { icon: 'fa-cars', title: 'Cars', desc: 'Official WRC and historic rally cars' },
            { icon: 'fa-stages', title: 'Stages', desc: '750km of special stages across 22 countries' }
        ],
        download: 'https://store.steampowered.com/app/1953520/WRC_Generations/',
        badge: 'Racing'
    },

    'trackmania': {
        title: 'TRACKMANIA',
        subtitle: 'Arcade Racing Excellence',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/trackmania/tm1.jpg',
            'images/screenshots/trackmania/tm2.jpg',
            'images/screenshots/trackmania/tm3.jpg',
            'images/screenshots/trackmania/tm4.jpg',
            'images/screenshots/trackmania/tm5.jpg',
            'images/screenshots/trackmania/tm6.jpg'
        ],
        rating: '4.6★',
        size: '3 GB',
        age: '3+',
        description: 'Trackmania is a legendary arcade racing game focused on pure fun. Race on impossible tracks, beat records, and create your own tracks in this competitive racer.',
        features: [
            { icon: 'fa-time', title: 'Time Attack', desc: 'Competitive time attack racing' },
            { icon: 'fa-editor', title: 'Track Editor', desc: 'Powerful track creation tools' },
            { icon: 'fa-community', title: 'Community', desc: 'Massive community content sharing' }
        ],
        download: 'https://store.steampowered.com/app/2225070/Trackmania/',
        badge: 'Racing'
    },

    'dirt-5': {
        title: 'DIRT 5',
        subtitle: 'Global Off-Road Racing',
        video: 'https://www.youtube.com/embed/4zL7z7o0pY4',
        images: [
            'images/screenshots/dirt5/d5.jpg',
            'images/screenshots/dirt5/d2.jpg',
            'images/screenshots/dirt5/d3.jpg',
            'images/screenshots/dirt5/d4.jpg',
            'images/screenshots/dirt5/d5.jpg',
            'images/screenshots/dirt5/d6.jpg'
        ],
        rating: '4.0★',
        size: '60 GB',
        age: '3+',
        description: 'DIRT 5 is the most ambitious title yet in Codemasters\' off-road franchise. A vibrant, exciting, and accessible off-road arcade racing experience.',
        features: [
            { icon: 'fa-globe', title: 'Global Locations', desc: 'Race across 10 global locations' },
            { icon: 'fa-weather', title: 'Dynamic Weather', desc: 'Real-time dynamic weather system' },
            { icon: 'fa-split', title: 'Split Screen', desc: '4-player split screen multiplayer' }
        ],
        download: 'https://store.steampowered.com/app/1038250/DIRT_5/',
        badge: 'Racing'
    },

    'motogp-23': {
        title: 'MOTOGP 23',
        subtitle: 'Official Motorcycle Racing',
        video: 'https://www.youtube.com/embed/5Y7L2k2w5k4',
        images: [
            'images/screenshots/motogp23/mg1.jpg',
            'images/screenshots/motogp23/mg2.jpg',
            'images/screenshots/motogp23/mg3.jpg',
            'images/screenshots/motogp23/mg4.jpg',
            'images/screenshots/motogp23/mg5.jpg',
            'images/screenshots/motogp23/mg6.jpg'
        ],
        rating: '4.2★',
        size: '40 GB',
        age: '3+',
        description: 'Live the 2023 season of MotoGP with all the official riders, tracks, and rules. Experience the thrill of being a MotoGP rider with enhanced physics and AI.',
        features: [
            { icon: 'fa-bike', title: 'Motorcycles', desc: 'Official MotoGP bikes and riders' },
            { icon: 'fa-physics', title: 'Physics', desc: 'Realistic motorcycle physics' },
            { icon: 'fa-neural', title: 'Neural AI', desc: 'Advanced neural network AI opponents' }
        ],
        download: 'https://store.steampowered.com/app/2140500/MotoGP_23/',
        badge: 'Racing'
    },

    'the-crew-motorfest': {
        title: 'THE CREW MOTORFEST',
        subtitle: 'Car Festival in Hawaii',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/thecrew/tc1.jpg',
            'images/screenshots/thecrew/tc2.jpg',
            'images/screenshots/thecrew/tc3.jpg',
            'images/screenshots/thecrew/tc4.jpg',
            'images/screenshots/thecrew/tc5.jpg',
            'images/screenshots/thecrew/tc6.jpg'
        ],
        rating: '4.3★',
        size: '45 GB',
        age: '12+',
        description: 'The Crew Motorfest takes you to the vibrant island of Oahu, Hawaii for the ultimate vehicle festival. Experience themed playlists and explore paradise.',
        features: [
            { icon: 'fa-hawaii', title: 'Hawaii', desc: 'Open world based on Oahu, Hawaii' },
            { icon: 'fa-playlists', title: 'Playlists', desc: 'Themed racing playlists' },
            { icon: 'fa-cars', title: '600+ Vehicles', desc: 'Massive collection of cars, bikes, boats' }
        ],
        download: 'https://store.ubisoft.com/us/the-crew-motorfest/',
        badge: 'Racing'
    },

    'trials-rising': {
        title: 'TRIALS RISING',
        subtitle: 'Physics-Based Stunt Racing',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/trials/tr1.jpg',
            'images/screenshots/trials/tr2.jpg',
            'images/screenshots/trials/tr3.jpg',
            'images/screenshots/trials/tr4.jpg',
            'images/screenshots/trials/tr5.jpg',
            'images/screenshots/trials/tr6.jpg'
        ],
        rating: '4.4★',
        size: '15 GB',
        age: '12+',
        description: 'Trials Rising combines the classic Trials formula with new features and locations. Master physics-based motorcycle racing across the globe.',
        features: [
            { icon: 'fa-physics', title: 'Physics', desc: 'Realistic physics-based gameplay' },
            { icon: 'fa-stunts', title: 'Stunts', desc: 'Challenging stunt tracks and obstacles' },
            { icon: 'fa-multiplayer', title: 'Multiplayer', desc: 'Online and local multiplayer' }
        ],
        download: 'https://store.steampowered.com/app/641080/Trials_Rising/',
        badge: 'Racing'
    },

    'rocket-league-sideswipe': {
        title: 'ROCKET LEAGUE SIDESWIPE',
        subtitle: '2D Rocket-Powered Soccer',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/rlsideswipe/rl1.jpg',
            'images/screenshots/rlsideswipe/rl2.jpg',
            'images/screenshots/rlsideswipe/rl3.jpg',
            'images/screenshots/rlsideswipe/rl4.jpg',
            'images/screenshots/rlsideswipe/rl5.jpg',
            'images/screenshots/rlsideswipe/rl6.jpg'
        ],
        rating: '4.7★',
        size: '1.5 GB',
        age: '4+',
        description: 'Rocket League Sideswipe is a 2D version of the hit game Rocket League. Play quick matches of rocket-powered soccer on your mobile device.',
        features: [
            { icon: 'fa-mobile', title: 'Mobile', desc: 'Optimized for mobile gameplay' },
            { icon: 'fa-soccer', title: 'Soccer', desc: 'Rocket-powered car soccer' },
            { icon: 'fa-quick', title: 'Quick Matches', desc: 'Fast-paced 2-minute matches' }
        ],
        download: 'https://play.google.com/store/apps/details?id=com.psyonix.sideswipe',
        badge: 'Sports'
    },

    'asphalt-9': {
        title: 'ASPHALT 9: LEGENDS',
        subtitle: 'Arcade Racing Masterpiece',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/asphalt9/a1.jpg',
            'images/screenshots/asphalt9/a2.jpg',
            'images/screenshots/asphalt9/a3.jpg',
            'images/screenshots/asphalt9/a4.jpg',
            'images/screenshots/asphalt9/a5.jpg',
            'images/screenshots/asphalt9/a6.jpg'
        ],
        rating: '4.4★',
        size: '3 GB',
        age: '4+',
        description: 'Asphalt 9: Legends is a stunning arcade racing game featuring a collection of hypercars from legendary manufacturers. Race across spectacular locations.',
        features: [
            { icon: 'fa-arcade', title: 'Arcade', desc: 'Fast-paced arcade racing' },
            { icon: 'fa-cars', title: 'Hypercars', desc: 'Collection of real hypercars' },
            { icon: 'fa-touch', title: 'TouchDrive', desc: 'Simplified touch controls' }
        ],
        download: 'https://play.google.com/store/apps/details?id=com.gameloft.android.ANMP.GloftA9HM',
        badge: 'Racing'
    },

    'gran-turismo-7': {
        title: 'GRAN TURISMO 7',
        subtitle: 'The Real Driving Simulator',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/granturismo/gt1.jpg',
            'images/screenshots/granturismo/gt2.jpg',
            'images/screenshots/granturismo/gt3.jpg',
            'images/screenshots/granturismo/gt4.jpg',
            'images/screenshots/granturismo/gt5.jpg',
            'images/screenshots/granturismo/gt6.jpg'
        ],
        rating: '4.7★',
        size: '130 GB',
        age: '3+',
        description: 'Gran Turismo 7 is the latest installment in the realistic racing series. Whether you\'re a competitive or casual racer, collector, or car enthusiast.',
        features: [
            { icon: 'fa-realistic', title: 'Realism', desc: 'Ultra-realistic driving physics' },
            { icon: 'fa-cars', title: '400+ Cars', desc: 'Massive collection of licensed cars' },
            { icon: 'fa-tracks', title: '90+ Tracks', desc: 'Real-world and fictional circuits' }
        ],
        download: 'https://store.playstation.com/en-us/product/UP9000-PPSA03359_00-GT7PURCHASE00000',
        badge: 'Racing'
    },

    'mx-vs-atv-legends': {
        title: 'MX VS ATV LEGENDS',
        subtitle: 'Ultimate Off-Road Racing',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/mxvsatv/mx1.jpg',
            'images/screenshots/mxvsatv/mx2.jpg',
            'images/screenshots/mxvsatv/mx3.jpg',
            'images/screenshots/mxvsatv/mx4.jpg',
            'images/screenshots/mxvsatv/mx5.jpg',
            'images/screenshots/mxvsatv/mx6.jpg'
        ],
        rating: '3.8★',
        size: '20 GB',
        age: '3+',
        description: 'MX vs ATV Legends is the ultimate off-road power sports experience. Ride iconic bikes and ATVs across massive open world environments.',
        features: [
            { icon: 'fa-offroad', title: 'Off-Road', desc: 'Authentic off-road racing' },
            { icon: 'fa-vehicles', title: 'Vehicles', desc: 'MX bikes, ATVs, and UTVs' },
            { icon: 'fa-openworld', title: 'Open World', desc: 'Large open world environments' }
        ],
        download: 'https://store.steampowered.com/app/1369320/MX_vs_ATV_Legends/',
        badge: 'Racing'
    },

    'snowrunner': {
        title: 'SNOWRUNNER',
        subtitle: 'Off-Road Truck Simulation',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/snowrunner/sr1.jpg',
            'images/screenshots/snowrunner/sr2.jpg',
            'images/screenshots/snowrunner/sr3.jpg',
            'images/screenshots/snowrunner/sr4.jpg',
            'images/screenshots/snowrunner/sr5.jpg',
            'images/screenshots/snowrunner/sr6.jpg'
        ],
        rating: '4.5★',
        size: '15 GB',
        age: '3+',
        description: 'SnowRunner puts you in the driver\'s seat of powerful vehicles as you conquer extreme open environments with the most advanced terrain simulation ever.',
        features: [
            { icon: 'fa-truck', title: 'Trucks', desc: '40+ unique trucks and vehicles' },
            { icon: 'fa-terrain', title: 'Terrain', desc: 'Advanced terrain physics simulation' },
            { icon: 'fa-missions', title: 'Missions', desc: 'Challenging delivery missions' }
        ],
        download: 'https://store.steampowered.com/app/1465360/SnowRunner/',
        badge: 'Simulation'
    },

    'art-of-rally': {
        title: 'ART OF RALLY',
        subtitle: 'Stylized Rally Racing',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/artofrally/ar1.jpg',
            'images/screenshots/artofrally/ar2.jpg',
            'images/screenshots/artofrally/ar3.jpg',
            'images/screenshots/artofrally/ar4.jpg',
            'images/screenshots/artofrally/ar5.jpg',
            'images/screenshots/artofrally/ar6.jpg'
        ],
        rating: '4.6★',
        size: '2 GB',
        age: '3+',
        description: 'Art of Rally is a stylized experience inspired by the golden era of rally from the creator of Absolute Drift. Race across the world from the driver\'s perspective.',
        features: [
            { icon: 'fa-art', title: 'Stylized', desc: 'Beautiful low-poly visual style' },
            { icon: 'fa-rally', title: 'Rally', desc: 'Authentic rally racing mechanics' },
            { icon: 'fa-topdown', title: 'Top-Down', desc: 'Unique top-down perspective' }
        ],
        download: 'https://store.steampowered.com/app/550320/art_of_rally/',
        badge: 'Racing'
    },

    'beach-buggy-racing': {
        title: 'BEACH BUGGY RACING 2',
        subtitle: 'Kart Racing Fun',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/beachbuggy/bb1.jpg',
            'images/screenshots/beachbuggy/bb2.jpg',
            'images/screenshots/beachbuggy/bb3.jpg',
            'images/screenshots/beachbuggy/bb4.jpg',
            'images/screenshots/beachbuggy/bb5.jpg',
            'images/screenshots/beachbuggy/bb6.jpg'
        ],
        rating: '4.2★',
        size: '1 GB',
        age: '4+',
        description: 'Beach Buggy Racing 2 is a crazy kart racing game with wild power-ups, dynamic tracks, and customizable cars. Race across tropical islands and mysterious temples.',
        features: [
            { icon: 'fa-kart', title: 'Kart Racing', desc: 'Fun arcade kart racing' },
            { icon: 'fa-powerups', title: 'Power-ups', desc: 'Wild and wacky power-ups' },
            { icon: 'fa-multiplayer', title: 'Multiplayer', desc: '8-player online multiplayer' }
        ],
        download: 'https://play.google.com/store/apps/details?id=com.vectorunit.gold',
        badge: 'Racing'
    },

    'nba-2k24': {
        title: 'NBA 2K24',
        subtitle: 'Basketball Simulation',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/nba2k24/nba1.jpg',
            'images/screenshots/nba2k24/nba2.jpg',
            'images/screenshots/nba2k24/nba3.jpg',
            'images/screenshots/nba2k24/nba4.jpg',
            'images/screenshots/nba2k24/nba5.jpg',
            'images/screenshots/nba2k24/nba6.jpg'
        ],
        rating: '4.3★',
        size: '110 GB',
        age: '4+',
        description: 'NBA 2K24 is the latest installment in the premier basketball simulation franchise. Experience realistic NBA gameplay with enhanced graphics and mechanics.',
        features: [
            { icon: 'fa-basketball', title: 'Basketball', desc: 'Realistic basketball simulation' },
            { icon: 'fa-players', title: 'NBA Players', desc: 'All official NBA teams and players' },
            { icon: 'fa-myleague', title: 'MyLeague', desc: 'Deep franchise management mode' }
        ],
        download: 'https://store.steampowered.com/app/2338770/NBA_2K24/',
        badge: 'Sports'
    },

    //Open World

    'uncharted-4': {
        title: 'UNCHARTED 4: A THIEF\'S END',
        subtitle: 'Epic Treasure Hunting Adventure',
        video: 'https://www.youtube.com/embed/hh5HV4iic1Y',
        images: [
            'images/screenshots/uncharted4/uc1.jpg',
            'images/screenshots/uncharted4/uc2.jpg',
            'images/screenshots/uncharted4/uc3.jpg',
            'images/screenshots/uncharted4/uc4.jpg',
            'images/screenshots/uncharted4/uc5.jpg',
            'images/screenshots/uncharted4/uc6.jpg'
        ],
        rating: '4.8★',
        size: '60 GB',
        age: '16+',
        description: 'Several years after his last adventure, retired fortune hunter Nathan Drake is forced back into the world of thieves. With the stakes much more personal, Drake embarks on a globe-trotting journey in pursuit of a historical conspiracy behind a fabled pirate treasure.',
        features: [
            { icon: 'fa-globe', title: 'Global Adventure', desc: 'Travel to multiple exotic locations worldwide' },
            { icon: 'fa-climbing', title: 'Exploration', desc: 'Scale cliffs and explore ancient ruins' },
            { icon: 'fa-story', title: 'Cinematic Story', desc: 'Epic narrative-driven adventure' }
        ],
        download: 'https://store.steampowered.com/app/1659420/UNCHARTED_Legacy_of_Thieves_Collection/',
        badge: 'Adventure'
    },

    'horizon-forbidden-west': {
        title: 'HORIZON FORBIDDEN WEST',
        subtitle: 'Futuristic Tribal Hunter',
        video: 'https://www.youtube.com/embed/Lq594XmpPBg',
        images: [
            'images/screenshots/horizonfw/hfw1.jpg',
            'images/screenshots/horizonfw/hfw2.jpg',
            'images/screenshots/horizonfw/hfw3.jpg',
            'images/screenshots/horizonfw/hfw4.jpg',
            'images/screenshots/horizonfw/hfw5.jpg',
            'images/screenshots/horizonfw/hfw6.jpg'
        ],
        rating: '4.7★',
        size: '90 GB',
        age: '16+',
        description: 'Journey to the far future, a world where majestic machines dominate the wilds and humanity clings to existence in scattered, isolated tribes. Join Aloy as she braves the Forbidden West to find the source of a mysterious plague that kills all it infects.',
        features: [
            { icon: 'fa-robot', title: 'Machine Hunting', desc: 'Hunt massive robotic creatures' },
            { icon: 'fa-bow', title: 'Combat', desc: 'Dynamic bow and spear combat' },
            { icon: 'fa-world', title: 'Vast World', desc: 'Explore diverse ecosystems and ruins' }
        ],
        download: 'https://store.steampowered.com/app/2420110/Horizon_Forbidden_West_Complete_Edition/',
        badge: 'Action RPG'
    },

    'ghost-of-tsushima': {
        title: 'GHOST OF TSUSHIMA',
        subtitle: 'Samurai Epic in Feudal Japan',
        video: 'https://www.youtube.com/embed/iqysmS4lxwQ',
        images: [
            'images/screenshots/ghost/gh1.jpg',
            'images/screenshots/ghost/gh2.jpg',
            'images/screenshots/ghost/gh3.jpg',
            'images/screenshots/ghost/gh4.jpg',
            'images/screenshots/ghost/gh5.jpg',
            'images/screenshots/ghost/gh6.jpg'
        ],
        rating: '4.9★',
        size: '50 GB',
        age: '18+',
        description: 'In the late 13th century, the Mongol empire has laid waste to entire nations along their campaign to conquer the East. Tsushima Island is all that stands between mainland Japan and a massive Mongol invasion fleet.',
        features: [
            { icon: 'fa-samurai', title: 'Samurai', desc: 'Become a legendary samurai warrior' },
            { icon: 'fa-ghost', title: 'Stealth', desc: 'Master the way of the Ghost' },
            { icon: 'fa-japan', title: 'Japan', desc: 'Explore beautiful feudal Japan' }
        ],
        download: 'https://store.steampowered.com/app/2215430/Ghost_of_Tsushima_DIRECTORS_CUT/',
        badge: 'Action'
    },

    'spider-man-remastered': {
        title: 'MARVEL\'S SPIDER-MAN REMASTERED',
        subtitle: 'Web-Swinging Through NYC',
        video: 'https://www.youtube.com/embed/3RKVlm_TtAE',
        images: [
            'images/screenshots/spidermanremastered/smr1.jpg',
            'images/screenshots/spidermanremastered/smr2.jpg',
            'images/screenshots/spidermanremastered/smr3.jpg',
            'images/screenshots/spidermanremastered/smr4.jpg',
            'images/screenshots/spidermanremastered/smr5.jpg',
            'images/screenshots/spidermanremastered/smr6.jpg'
        ],
        rating: '4.8★',
        size: '55 GB',
        age: '16+',
        description: 'After eight years behind the mask, Peter Parker is a crime-fighting master. When a new threat emerges, Spider-Man must rise up and save the city he loves.',
        features: [
            { icon: 'fa-web', title: 'Web Swinging', desc: 'Fluid web-swinging through NYC' },
            { icon: 'fa-combat', title: 'Combat', desc: 'Acrobatic combat and takedowns' },
            { icon: 'fa-city', title: 'NYC', desc: 'Explore a detailed New York City' }
        ],
        download: 'https://store.steampowered.com/app/1817070/Marvels_SpiderMan_Remastered/',
        badge: 'Action'
    },

    'god-of-war': {
        title: 'GOD OF WAR RAGNARÖK',
        subtitle: 'Norse Mythology Epic',
        video: 'https://www.youtube.com/embed/hfJ4Km46A-0',
        images: [
            'images/gamecards/godofwar/godofwar1.jpg',
            'images/gamecards/godofwar/godofwar2.jpg',
            'images/gamecards/godofwar/godofwar3.jpg',
            'images/gamecards/godofwar/godofwar4.jpg',
            'images/gamecards/godofwar/godofwar5.jpg',
            'images/gamecards/godofwar/godofwar6.jpg',
        ],
        rating: '4.9★',
        size: '85 GB',
        age: '18+',
        description: 'Join Kratos and Atreus on a mythic journey for answers before Ragnarök arrives. Together, father and son must put everything on the line as they journey to each of the Nine Realms.',
        features: [
            { icon: 'fa-axe', title: 'Combat', desc: 'Visceral combat with Leviathan Axe' },
            { icon: 'fa-realms', title: 'Nine Realms', desc: 'Explore all Norse mythology realms' },
            { icon: 'fa-story', title: 'Story', desc: 'Deep father-son narrative' }
        ],
        download: 'https://store.steampowered.com/app/2322010/God_of_War_Ragnarok/',
        badge: 'Action'
    },

    'assassins-creed-valhalla': {
        title: 'ASSASSIN\'S CREED VALHALLA',
        subtitle: 'Viking Raider Adventure',
        video: 'https://www.youtube.com/embed/ssrNcwxALS4',
        images: [
            'images/screenshots/acvalhalla/acv1.jpg',
            'images/screenshots/acvalhalla/acv2.jpg',
            'images/screenshots/acvalhalla/acv3.jpg',
            'images/screenshots/acvalhalla/acv4.jpg',
            'images/screenshots/acvalhalla/acv5.jpg',
            'images/screenshots/acvalhalla/acv6.jpg'
        ],
        rating: '4.5★',
        size: '110 GB',
        age: '18+',
        description: 'Become Eivor, a legendary Viking raider raised on tales of battle and glory. Explore England\'s Dark Ages as you raid your enemies, grow your settlement, and build your political power.',
        features: [
            { icon: 'fa-viking', title: 'Viking', desc: 'Live the Viking warrior life' },
            { icon: 'fa-settlement', title: 'Settlement', desc: 'Build and upgrade your settlement' },
            { icon: 'fa-raids', title: 'Raids', desc: 'Lead epic Viking raids' }
        ],
        download: 'https://store.steampowered.com/app/2208920/Assassins_Creed_Valhalla/',
        badge: 'Action RPG'
    },


    'the-legend-of-zelda': {
        title: 'THE LEGEND OF ZELDA: BREATH OF THE WILD',
        subtitle: 'Hyrule Exploration Adventure',
        video: 'https://www.youtube.com/embed/1rPxiXXxftE',
        images: [
            'images/screenshots/zelda/z1.jpg',
            'images/screenshots/zelda/z2.jpg',
            'images/screenshots/zelda/z3.jpg',
            'images/screenshots/zelda/z4.jpg',
            'images/screenshots/zelda/z5.jpg',
            'images/screenshots/zelda/z6.jpg'
        ],
        rating: '4.9★',
        size: '45 GB',
        age: '10+',
        description: 'Step into a world of discovery, exploration, and adventure in The Legend of Zelda: Breath of the Wild. Explore the vast kingdom of Hyrule and discover ancient shrines, solve puzzles, and defeat enemies.',
        features: [
            { icon: 'fa-exploration', title: 'Exploration', desc: 'Freedom to explore anywhere' },
            { icon: 'fa-physics', title: 'Physics', desc: 'Advanced physics and chemistry systems' },
            { icon: 'fa-puzzles', title: 'Puzzles', desc: 'Creative environmental puzzles' }
        ],
        download: 'https://www.nintendo.com/store/products/the-legend-of-zelda-breath-of-the-wild-switch/',
        badge: 'Adventure'
    },

    'days-gone': {
        title: 'DAYS GONE',
        subtitle: 'Post-Apocalyptic Survival',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/daysgone/dg1.jpg',
            'images/screenshots/daysgone/dg2.jpg',
            'images/screenshots/daysgone/dg3.jpg',
            'images/screenshots/daysgone/dg4.jpg',
            'images/screenshots/daysgone/dg5.jpg',
            'images/screenshots/daysgone/dg6.jpg'
        ],
        rating: '4.3★',
        size: '70 GB',
        age: '18+',
        description: 'Ride and fight into a deadly, post-pandemic America. Play as Deacon St. John, a bounty hunter facing a brutal struggle for survival while searching for a reason to live.',
        features: [
            { icon: 'fa-zombie', title: 'Freakers', desc: 'Fight hordes of infected creatures' },
            { icon: 'fa-motorcycle', title: 'Motorcycle', desc: 'Customizable motorcycle gameplay' },
            { icon: 'fa-survival', title: 'Survival', desc: 'Scavenge and survive in the wild' }
        ],
        download: 'https://store.steampowered.com/app/1259420/Days_Gone/',
        badge: 'Action'
    },

    'far-cry-6': {
        title: 'FAR CRY 6',
        subtitle: 'Guerrilla Warfare Revolution',
        video: 'https://www.youtube.com/embed/-IJuKT1mHO8',
        images: [
            'images/screenshots/farcry6/fc61.jpg',
            'images/screenshots/farcry6/fc62.jpg',
            'images/screenshots/farcry6/fc63.jpg',
            'images/screenshots/farcry6/fc64.jpg',
            'images/screenshots/farcry6/fc65.jpg',
            'images/screenshots/farcry6/fc66.jpg'
        ],
        rating: '4.2★',
        size: '80 GB',
        age: '18+',
        description: 'Welcome to Yara, a tropical paradise frozen in time. As dictator of Yara, Anton Castillo is intent on restoring his nation back to its former glory by any means, with his son, Diego, following in his bloody footsteps.',
        features: [
            { icon: 'fa-guerrilla', title: 'Guerrilla', desc: 'Become a guerrilla fighter' },
            { icon: 'fa-weapons', title: 'Weapons', desc: 'Craft unique resolver weapons' },
            { icon: 'fa-island', title: 'Tropical Island', desc: 'Explore vibrant Yara island' }
        ],
        download: 'https://store.steampowered.com/app/2369390/Far_Cry_6/',
        badge: 'FPS'
    },

    'death-stranding': {
        title: 'DEATH STRANDING',
        subtitle: 'Post-Apocalyptic Delivery',
        video: 'https://www.youtube.com/embed/tCI396HyhbQ',
        images: [
            'images/screenshots/deathstranding/ds1.jpg',
            'images/screenshots/deathstranding/ds2.jpg',
            'images/screenshots/deathstranding/ds3.jpg',
            'images/screenshots/deathstranding/ds4.jpg',
            'images/screenshots/deathstranding/ds5.jpg',
            'images/screenshots/deathstranding/ds6.jpg'
        ],
        rating: '4.4★',
        size: '65 GB',
        age: '18+',
        description: 'From legendary game creator Hideo Kojima comes a genre-defying experience. Sam Bridges must brave a world utterly transformed by the Death Stranding. Carry the stranded remnants of the future in his hands.',
        features: [
            { icon: 'fa-delivery', title: 'Delivery', desc: 'Strategic cargo delivery gameplay' },
            { icon: 'fa-social', title: 'Social Strand', desc: 'Asynchronous multiplayer system' },
            { icon: 'fa-world', title: 'Stunning World', desc: 'Beautiful post-apocalyptic America' }
        ],
        download: 'https://store.steampowered.com/app/1850570/DEATH_STRANDING_DIRECTORS_CUT/',
        badge: 'Action'
    },

    'watch-dogs-legion': {
        title: 'WATCH DOGS: LEGION',
        subtitle: 'Hacker Rebellion in London',
        video: 'https://www.youtube.com/embed/srXr-8w5_z0',
        images: [
            'images/screenshots/watchdogslegion/wdl1.jpg',
            'images/screenshots/watchdogslegion/wdl2.jpg',
            'images/screenshots/watchdogslegion/wdl3.jpg',
            'images/screenshots/watchdogslegion/wdl4.jpg',
            'images/screenshots/watchdogslegion/wdl5.jpg',
            'images/screenshots/watchdogslegion/wdl6.jpg'
        ],
        rating: '4.1★',
        size: '75 GB',
        age: '18+',
        description: 'Build a resistance from virtually anyone you see in a near-future, dystopian London. Hack armed drones, deploy spider-bots, and take down enemies using an augmented reality cloaking system.',
        features: [
            { icon: 'fa-recruit', title: 'Recruit Anyone', desc: 'Play as any NPC in the game' },
            { icon: 'fa-hacking', title: 'Hacking', desc: 'Advanced hacking and tech abilities' },
            { icon: 'fa-london', title: 'London', desc: 'Explore futuristic London' }
        ],
        download: 'https://store.steampowered.com/app/2239550/Watch_Dogs_Legion/',
        badge: 'Action'
    },

    'infamous-second-son': {
        title: 'INFAMOUS: SECOND SON',
        subtitle: 'Superpowered Vigilante',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/infamous/is1.jpg',
            'images/screenshots/infamous/is2.jpg',
            'images/screenshots/infamous/is3.jpg',
            'images/screenshots/infamous/is4.jpg',
            'images/screenshots/infamous/is5.jpg',
            'images/screenshots/infamous/is6.jpg'
        ],
        rating: '4.5★',
        size: '40 GB',
        age: '16+',
        description: 'Experience a power trip in a super-powered open world adventure. Delsin Rowe must master his new powers to fight for the future of Seattle against oppressive authorities.',
        features: [
            { icon: 'fa-powers', title: 'Powers', desc: 'Multiple superpower abilities' },
            { icon: 'fa-karma', title: 'Karma', desc: 'Choices affect story and powers' },
            { icon: 'fa-seattle', title: 'Seattle', desc: 'Explore detailed Seattle city' }
        ],
        download: 'https://store.playstation.com/en-us/product/UP9000-CUSA00499_00-IN FAMOUSSSONYX01',
        badge: 'Action'
    },

    'just-cause-4': {
        title: 'JUST CAUSE 4',
        subtitle: 'Chaos and Destruction',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/justcause4/jc1.jpg',
            'images/screenshots/justcause4/jc2.jpg',
            'images/screenshots/justcause4/jc3.jpg',
            'images/screenshots/justcause4/jc4.jpg',
            'images/screenshots/justcause4/jc5.jpg',
            'images/screenshots/justcause4/jc6.jpg'
        ],
        rating: '4.0★',
        size: '85 GB',
        age: '18+',
        description: 'Enter the dangerous world of Solís and take down the Black Hand, a high-tech private military organization. Use your wingsuit, grapple hook, and a wide variety of weapons and vehicles to create chaos.',
        features: [
            { icon: 'fa-grapple', title: 'Grapple Hook', desc: 'Advanced grapple hook physics' },
            { icon: 'fa-wingsuit', title: 'Wingsuit', desc: 'Fluid wingsuit flying mechanics' },
            { icon: 'fa-weather', title: 'Extreme Weather', desc: 'Dynamic extreme weather systems' }
        ],
        download: 'https://store.steampowered.com/app/517630/Just_Cause_4/',
        badge: 'Action'
    },

    'middle-earth-shadow': {
        title: 'MIDDLE-EARTH: SHADOW OF WAR',
        subtitle: 'Lord of the Rings Adventure',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/shadowofwar/sow1.jpg',
            'images/screenshots/shadowofwar/sow2.jpg',
            'images/screenshots/shadowofwar/sow3.jpg',
            'images/screenshots/shadowofwar/sow4.jpg',
            'images/screenshots/shadowofwar/sow5.jpg',
            'images/screenshots/shadowofwar/sow6.jpg'
        ],
        rating: '4.6★',
        size: '90 GB',
        age: '18+',
        description: 'Experience an epic open-world brought to life by the award-winning Nemesis System. Forge a new Ring of Power, conquer Fortresses and dominate Mordor.',
        features: [
            { icon: 'fa-nemesis', title: 'Nemesis System', desc: 'Dynamic enemy relationships' },
            { icon: 'fa-fortress', title: 'Fortress Assaults', desc: 'Large-scale fortress battles' },
            { icon: 'fa-lotr', title: 'Middle-earth', desc: 'Explore iconic Lord of the Rings locations' }
        ],
        download: 'https://store.steampowered.com/app/356190/Middleearth_Shadow_of_War/',
        badge: 'Action RPG'
    },

    'dragon-age-inquisition': {
        title: 'DRAGON AGE: INQUISITION',
        subtitle: 'Fantasy RPG Epic',
        video: 'https://www.youtube.com/embed/JN4iCTvW-1A',
        images: [
            'images/screenshots/dragonage/da1.jpg',
            'images/screenshots/dragonage/da2.jpg',
            'images/screenshots/dragonage/da3.jpg',
            'images/screenshots/dragonage/da4.jpg',
            'images/screenshots/dragonage/da5.jpg',
            'images/screenshots/dragonage/da6.jpg'
        ],
        rating: '4.7★',
        size: '45 GB',
        age: '18+',
        description: 'When the sky opens up and rains down chaos, the only hope is you. You are the Inquisitor, tasked with saving the world from itself. But the road ahead is paved with difficult decisions.',
        features: [
            { icon: 'fa-party', title: 'Party System', desc: 'Lead a party of unique characters' },
            { icon: 'fa-choices', title: 'Choices', desc: 'Meaningful story decisions' },
            { icon: 'fa-fantasy', title: 'Fantasy World', desc: 'Rich fantasy world and lore' }
        ],
        download: 'https://store.steampowered.com/app/1222690/Dragon_Age_Inquisition/',
        badge: 'RPG'
    },

    'the-witcher-3': {
        title: 'THE WITCHER 3: WILD HUNT',
        subtitle: 'Monster Hunter Fantasy',
        video: 'https://www.youtube.com/embed/c0i88t0Kacs',
        images: [
            'images/screenshots/witcher3/w1.jpg',
            'images/screenshots/witcher3/w2.jpg',
            'images/screenshots/witcher3/w3.jpg',
            'images/screenshots/witcher3/w4.jpg',
            'images/screenshots/witcher3/w5.jpg',
            'images/screenshots/witcher3/w6.jpg'
        ],
        rating: '4.9★',
        size: '50 GB',
        age: '18+',
        description: 'The Witcher 3: Wild Hunt is a story-driven open world RPG set in a visually stunning fantasy universe full of meaningful choices and impactful consequences.',
        features: [
            { icon: 'fa-monster', title: 'Monster Hunting', desc: 'Hunt dangerous mythical creatures' },
            { icon: 'fa-story', title: 'Branching Story', desc: 'Complex narrative with choices' },
            { icon: 'fa-world', title: 'Vast World', desc: 'Explore massive fantasy continents' }
        ],
        download: 'https://store.steampowered.com/app/292030/The_Witcher_3_Wild_Hunt/',
        badge: 'RPG'
    },

    'cyberpunk-2077': {
        title: 'CYBERPUNK 2077',
        subtitle: 'Futuristic Open World RPG',
        video: 'https://www.youtube.com/embed/8X2kIfS6fb8',
        images: [
            'images/screenshots/cyberpunk/Cyber1.jpeg',
            'images/screenshots/cyberpunk/Cyber11.jpg',
            'images/screenshots/cyberpunk/Cyber3.jpeg',
            'images/screenshots/cyberpunk/Cyber4.jpeg',
            'images/screenshots/cyberpunk/Cyber5.jpeg',
            'images/screenshots/cyberpunk/Cyber6.jpeg'
        ],
        rating: '4.5★',
        size: '70 GB',
        age: '18+',
        description: 'Cyberpunk 2077 is an open-world, action-adventure RPG set in the megalopolis of Night City, where you play as V, a mercenary outlaw going after a one-of-a-kind implant.',
        features: [
            { icon: 'fa-city', title: 'Night City', desc: 'Explore the massive futuristic city' },
            { icon: 'fa-cyberware', title: 'Cyberware', desc: 'Upgrade with cybernetic enhancements' },
            { icon: 'fa-rpg', title: 'RPG Systems', desc: 'Deep character customization and skills' }
        ],
        download: 'https://store.steampowered.com/app/1091500/Cyberpunk_2077/',
        badge: 'RPG'
    },

    //Stratergy and Simulation

    'civilization-vi': {
        title: 'SID MEIER\'S CIVILIZATION VI',
        subtitle: 'Build an Empire to Stand the Test of Time',
        video: 'https://www.youtube.com/embed/5KdE0p2joJw',
        images: [
            'images/screenshots/civ6/civ1.jpg',
            'images/screenshots/civ6/civ2.jpg',
            'images/screenshots/civ6/civ3.jpg',
            'images/screenshots/civ6/civ4.jpg',
            'images/screenshots/civ6/civ5.jpg',
            'images/screenshots/civ6/civ6.jpg'
        ],
        rating: '4.8★',
        size: '15 GB',
        age: '10+',
        description: 'Civilization VI offers new ways to interact with your world, expand your empire across the map, advance your culture, and compete against history\'s greatest leaders to build a civilization that will stand the test of time.',
        features: [
            { icon: 'fa-empire', title: 'Empire Building', desc: 'Build and expand your civilization' },
            { icon: 'fa-tech-tree', title: 'Tech Tree', desc: 'Research technologies through ages' },
            { icon: 'fa-diplomacy', title: 'Diplomacy', desc: 'Interact with other civilizations' }
        ],
        download: 'https://store.steampowered.com/app/289070/Sid_Meiers_Civilization_VI/',
        badge: 'Strategy'
    },

    'cities-skylines': {
        title: 'CITIES: SKYLINES',
        subtitle: 'Modern City-Building Simulation',
        video: 'https://www.youtube.com/embed/8WZWD7m7A18',
        images: [
            'images/screenshots/citiesskylines/cs1.jpg',
            'images/screenshots/citiesskylines/cs2.jpg',
            'images/screenshots/citiesskylines/cs3.jpg',
            'images/screenshots/citiesskylines/cs4.jpg',
            'images/screenshots/citiesskylines/cs5.jpg',
            'images/screenshots/citiesskylines/cs6.jpg'
        ],
        rating: '4.7★',
        size: '8 GB',
        age: '7+',
        description: 'Cities: Skylines is a modern take on the classic city simulation. The game introduces new game play elements to realize the thrill and hardships of creating and maintaining a real city.',
        features: [
            { icon: 'fa-city', title: 'City Building', desc: 'Design and build your dream city' },
            { icon: 'fa-traffic', title: 'Traffic Management', desc: 'Complex traffic simulation' },
            { icon: 'fa-policies', title: 'Policies', desc: 'Set city policies and districts' }
        ],
        download: 'https://store.steampowered.com/app/255710/Cities_Skylines/',
        badge: 'Simulation'
    },

    'total-war-warhammer': {
        title: 'TOTAL WAR: WARHAMMER III',
        subtitle: 'Epic Fantasy Strategy',
        video: 'https://www.youtube.com/embed/zZPd1q2TfV4',
        images: [
            'images/screenshots/totalwarwarhammer/tww1.jpg',
            'images/screenshots/totalwarwarhammer/tww2.jpg',
            'images/screenshots/totalwarwarhammer/tww3.jpg',
            'images/screenshots/totalwarwarhammer/tww4.jpg',
            'images/screenshots/totalwarwarhammer/tww5.jpg',
            'images/screenshots/totalwarwarhammer/tww6.jpg'
        ],
        rating: '4.6★',
        size: '120 GB',
        age: '16+',
        description: 'The cataclysmic conclusion to the Total War: WARHAMMER trilogy is here. Rally your forces and step into the Realm of Chaos, a dimension of mind-bending horror where the destiny of the world will be decided.',
        features: [
            { icon: 'fa-fantasy', title: 'Fantasy', desc: 'Warhammer fantasy universe' },
            { icon: 'fa-battles', title: 'Real-Time Battles', desc: 'Large-scale real-time battles' },
            { icon: 'fa-factions', title: 'Factions', desc: 'Multiple unique fantasy factions' }
        ],
        download: 'https://store.steampowered.com/app/1142710/Total_War_WARHAMMER_III/',
        badge: 'Strategy'
    },

    'euro-truck-simulator': {
        title: 'EURO TRUCK SIMULATOR 2',
        subtitle: 'Long-Haul Truck Driving',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/ets2/ets1.jpg',
            'images/screenshots/ets2/ets2.jpg',
            'images/screenshots/ets2/ets3.jpg',
            'images/screenshots/ets2/ets4.jpg',
            'images/screenshots/ets2/ets5.jpg',
            'images/screenshots/ets2/ets6.jpg'
        ],
        rating: '4.8★',
        size: '12 GB',
        age: '3+',
        description: 'Travel across Europe as king of the road, a trucker who delivers important cargo across impressive distances! With dozens of cities to explore, your endurance, skill and speed will all be pushed to their limits.',
        features: [
            { icon: 'fa-truck', title: 'Trucking', desc: 'Realistic truck driving simulation' },
            { icon: 'fa-europe', title: 'Europe', desc: 'Explore detailed European cities' },
            { icon: 'fa-company', title: 'Company', desc: 'Build your trucking company' }
        ],
        download: 'https://store.steampowered.com/app/227300/Euro_Truck_Simulator_2/',
        badge: 'Simulation'
    },

    'crusader-kings': {
        title: 'CRUSADER KINGS III',
        subtitle: 'Medieval Dynasty Strategy',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/crusaderkings/ck1.jpg',
            'images/screenshots/crusaderkings/ck2.jpg',
            'images/screenshots/crusaderkings/ck3.jpg',
            'images/screenshots/crusaderkings/ck4.jpg',
            'images/screenshots/crusaderkings/ck5.jpg',
            'images/screenshots/crusaderkings/ck6.jpg'
        ],
        rating: '4.7★',
        size: '8 GB',
        age: '16+',
        description: 'Love, fight, scheme, and claim greatness. Determine your noble house\'s legacy in the sprawling grand strategy of Crusader Kings III. Death is only the beginning as you guide your dynasty\'s bloodline in the rich and larger-than-life simulation of the Middle Ages.',
        features: [
            { icon: 'fa-dynasty', title: 'Dynasty', desc: 'Manage your royal dynasty' },
            { icon: 'fa-intrigue', title: 'Intrigue', desc: 'Political intrigue and schemes' },
            { icon: 'fa-medieval', title: 'Medieval', desc: 'Historical medieval setting' }
        ],
        download: 'https://store.steampowered.com/app/1158310/Crusader_Kings_III/',
        badge: 'Strategy'
    },

    'planet-zoo': {
        title: 'PLANET ZOO',
        subtitle: 'Ultimate Zoo Simulation',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/planetzoo/pz1.jpg',
            'images/screenshots/planetzoo/pz2.jpg',
            'images/screenshots/planetzoo/pz3.jpg',
            'images/screenshots/planetzoo/pz4.jpg',
            'images/screenshots/planetzoo/pz5.jpg',
            'images/screenshots/planetzoo/pz6.jpg'
        ],
        rating: '4.6★',
        size: '16 GB',
        age: '3+',
        description: 'Build a world for wildlife in Planet Zoo. From the developers of Planet Coaster and Zoo Tycoon comes the ultimate zoo sim, featuring authentic living animals who think, feel and explore the world you create around them.',
        features: [
            { icon: 'fa-animals', title: 'Animals', desc: 'Realistic animal behaviors' },
            { icon: 'fa-habitat', title: 'Habitats', desc: 'Design detailed animal habitats' },
            { icon: 'fa-management', title: 'Management', desc: 'Zoo management and economics' }
        ],
        download: 'https://store.steampowered.com/app/703080/Planet_Zoo/',
        badge: 'Simulation'
    },

    'xcom-2': {
        title: 'XCOM 2',
        subtitle: 'Tactical Alien Combat',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/xcom2/xc1.jpg',
            'images/screenshots/xcom2/xc2.jpg',
            'images/screenshots/xcom2/xc3.jpg',
            'images/screenshots/xcom2/xc4.jpg',
            'images/screenshots/xcom2/xc5.jpg',
            'images/screenshots/xcom2/xc6.jpg'
        ],
        rating: '4.7★',
        size: '45 GB',
        age: '16+',
        description: 'XCOM 2 is the sequel to XCOM: Enemy Unknown, the 2012 award-winning strategy game of the year. Earth has changed and is now under alien rule. Facing impossible odds you must rebuild XCOM, and expose the insidious truth behind the alien occupation.',
        features: [
            { icon: 'fa-tactical', title: 'Tactical', desc: 'Turn-based tactical combat' },
            { icon: 'fa-soldiers', title: 'Soldiers', desc: 'Customizable soldier classes' },
            { icon: 'fa-base', title: 'Base Building', desc: 'Manage and upgrade your base' }
        ],
        download: 'https://store.steampowered.com/app/268500/XCOM_2/',
        badge: 'Strategy'
    },

    'microsoft-flight-simulator': {
        title: 'MICROSOFT FLIGHT SIMULATOR',
        subtitle: 'Ultimate Flight Simulation',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/msfs/ms1.jpg',
            'images/screenshots/msfs/ms2.jpg',
            'images/screenshots/msfs/ms3.jpg',
            'images/screenshots/msfs/ms4.jpg',
            'images/screenshots/msfs/ms5.jpg',
            'images/screenshots/msfs/ms6.jpg'
        ],
        rating: '4.8★',
        size: '150 GB',
        age: '3+',
        description: 'Microsoft Flight Simulator is the next generation of one of the most beloved simulation franchises. From light planes to wide-body jets, fly highly detailed and stunning aircraft in an incredibly realistic world.',
        features: [
            { icon: 'fa-realistic', title: 'Realism', desc: 'Ultra-realistic flight physics' },
            { icon: 'fa-earth', title: 'Entire Earth', desc: 'Fly anywhere on planet Earth' },
            { icon: 'fa-planes', title: 'Aircraft', desc: 'Detailed licensed aircraft' }
        ],
        download: 'https://store.steampowered.com/app/1250410/Microsoft_Flight_Simulator/',
        badge: 'Simulation'
    },

    'starcraft-ii': {
        title: 'STARCRAFT II',
        subtitle: 'Epic Space Strategy',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/starcraft2/sc1.jpg',
            'images/screenshots/starcraft2/sc2.jpg',
            'images/screenshots/starcraft2/sc3.jpg',
            'images/screenshots/starcraft2/sc4.jpg',
            'images/screenshots/starcraft2/sc5.jpg',
            'images/screenshots/starcraft2/sc6.jpg'
        ],
        rating: '4.8★',
        size: '30 GB',
        age: '13+',
        description: 'StarCraft II is a real-time strategy game from Blizzard Entertainment for the PC. It is the sequel to the award-winning 1998 real-time strategy game StarCraft. The game is set in a science fiction universe and centers on a galactic struggle for dominance.',
        features: [
            { icon: 'fa-rts', title: 'RTS', desc: 'Classic real-time strategy gameplay' },
            { icon: 'fa-races', title: 'Three Races', desc: 'Terran, Zerg, and Protoss' },
            { icon: 'fa-esports', title: 'eSports', desc: 'Competitive multiplayer' }
        ],
        download: 'https://store.steampowered.com/app/212480/StarCraft_II/',
        badge: 'Strategy'
    },

    'farming-simulator': {
        title: 'FARMING SIMULATOR 22',
        subtitle: 'Modern Agriculture Simulation',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/farmingsimulator/fs1.jpg',
            'images/screenshots/farmingsimulator/fs2.jpg',
            'images/screenshots/farmingsimulator/fs3.jpg',
            'images/screenshots/farmingsimulator/fs4.jpg',
            'images/screenshots/farmingsimulator/fs5.jpg',
            'images/screenshots/farmingsimulator/fs6.jpg'
        ],
        rating: '4.4★',
        size: '35 GB',
        age: '3+',
        description: 'Create your farm and let the good times grow! Harvest crops, tend to animals, manage production, and take on seasonal challenges. Build your farm into a huge agricultural empire!',
        features: [
            { icon: 'fa-tractor', title: 'Farming', desc: 'Realistic farming operations' },
            { icon: 'fa-seasons', title: 'Seasons', desc: 'Dynamic seasonal cycles' },
            { icon: 'fa-equipment', title: 'Equipment', desc: 'Licensed farming equipment' }
        ],
        download: 'https://store.steampowered.com/app/1248130/Farming_Simulator_22/',
        badge: 'Simulation'
    },

    'age-of-empires': {
        title: 'AGE OF EMPIRES IV',
        subtitle: 'Historical Real-Time Strategy',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/ageofempires/ao1.jpg',
            'images/screenshots/ageofempires/ao2.jpg',
            'images/screenshots/ageofempires/ao3.jpg',
            'images/screenshots/ageofempires/ao4.jpg',
            'images/screenshots/ageofempires/ao5.jpg',
            'images/screenshots/ageofempires/ao6.jpg'
        ],
        rating: '4.5★',
        size: '50 GB',
        age: '12+',
        description: 'One of the most beloved real-time strategy games returns to glory with Age of Empires IV, putting you at the center of epic historical battles that shaped the world.',
        features: [
            { icon: 'fa-history', title: 'History', desc: 'Historical civilizations and events' },
            { icon: 'fa-ages', title: 'Ages', desc: 'Advance through historical ages' },
            { icon: 'fa-civilizations', title: 'Civilizations', desc: 'Multiple unique civilizations' }
        ],
        download: 'https://store.steampowered.com/app/1466860/Age_of_Empires_IV/',
        badge: 'Strategy'
    },

    'planet-coaster': {
        title: 'PLANET COASTER',
        subtitle: 'Theme Park Simulation',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/planetcoaster/pc1.jpg',
            'images/screenshots/planetcoaster/pc2.jpg',
            'images/screenshots/planetcoaster/pc3.jpg',
            'images/screenshots/planetcoaster/pc4.jpg',
            'images/screenshots/planetcoaster/pc5.jpg',
            'images/screenshots/planetcoaster/pc6.jpg'
        ],
        rating: '4.6★',
        size: '8 GB',
        age: '3+',
        description: 'Planet Coaster - the future of coaster park simulation games has arrived! Surprise, delight and thrill incredible crowds as you build your coaster park empire.',
        features: [
            { icon: 'fa-coaster', title: 'Coasters', desc: 'Build custom roller coasters' },
            { icon: 'fa-park', title: 'Park Management', desc: 'Manage park operations and guests' },
            { icon: 'fa-creativity', title: 'Creativity', desc: 'Unlimited creative possibilities' }
        ],
        download: 'https://store.steampowered.com/app/493340/Planet_Coaster/',
        badge: 'Simulation'
    },

    'hearts-of-iron': {
        title: 'HEARTS OF IRON IV',
        subtitle: 'World War II Grand Strategy',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/heartsofiron/hoi1.jpg',
            'images/screenshots/heartsofiron/hoi2.jpg',
            'images/screenshots/heartsofiron/hoi3.jpg',
            'images/screenshots/heartsofiron/hoi4.jpg',
            'images/screenshots/heartsofiron/hoi5.jpg',
            'images/screenshots/heartsofiron/hoi6.jpg'
        ],
        rating: '4.6★',
        size: '4 GB',
        age: '12+',
        description: 'Victory is at your fingertips! Your ability to lead your nation is your supreme weapon, the strategy game Hearts of Iron IV lets you take command of any nation in World War II.',
        features: [
            { icon: 'fa-ww2', title: 'World War II', desc: 'Historical WWII setting' },
            { icon: 'fa-grand', title: 'Grand Strategy', desc: 'Complex strategic gameplay' },
            { icon: 'fa-nations', title: 'Nations', desc: 'Play as any WWII nation' }
        ],
        download: 'https://store.steampowered.com/app/394360/Hearts_of_Iron_IV/',
        badge: 'Strategy'
    },

    'two-point-hospital': {
        title: 'TWO POINT HOSPITAL',
        subtitle: 'Humorous Hospital Management',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/twopointhospital/tph1.jpg',
            'images/screenshots/twopointhospital/tph2.jpg',
            'images/screenshots/twopointhospital/tph3.jpg',
            'images/screenshots/twopointhospital/tph4.jpg',
            'images/screenshots/twopointhospital/tph5.jpg',
            'images/screenshots/twopointhospital/tph6.jpg'
        ],
        rating: '4.5★',
        size: '6 GB',
        age: '7+',
        description: 'Design stunning hospitals, cure peculiar illnesses and manage troublesome staff as you spread your budding healthcare organization across Two Point County.',
        features: [
            { icon: 'fa-humor', title: 'Humor', desc: 'Wacky and humorous illnesses' },
            { icon: 'fa-management', title: 'Management', desc: 'Hospital management simulation' },
            { icon: 'fa-design', title: 'Design', desc: 'Hospital design and layout' }
        ],
        download: 'https://store.steampowered.com/app/535930/Two_Point_Hospital/',
        badge: 'Simulation'
    },

    'company-of-heroes': {
        title: 'COMPANY OF HEROES 3',
        subtitle: 'Tactical WWII Strategy',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/companyofheroes/coh1.jpg',
            'images/screenshots/companyofheroes/coh2.jpg',
            'images/screenshots/companyofheroes/coh3.jpg',
            'images/screenshots/companyofheroes/coh4.jpg',
            'images/screenshots/companyofheroes/coh5.jpg',
            'images/screenshots/companyofheroes/coh6.jpg'
        ],
        rating: '4.3★',
        size: '40 GB',
        age: '16+',
        description: 'Company of Heroes 3 is the next installment in the acclaimed Company of Heroes franchise. Experience the series\' deepest tactical gameplay yet in an incredible dynamic battlefield.',
        features: [
            { icon: 'fa-tactical', title: 'Tactical', desc: 'Squad-based tactical combat' },
            { icon: 'fa-dynamic', title: 'Dynamic', desc: 'Dynamic battlefields and terrain' },
            { icon: 'fa-ww2', title: 'WWII', desc: 'Authentic WWII setting' }
        ],
        download: 'https://store.steampowered.com/app/1677280/Company_of_Heroes_3/',
        badge: 'Strategy'
    },

    'railway-empire': {
        title: 'RAILWAY EMPIRE 2',
        subtitle: 'Railroad Tycoon Simulation',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/railwayempire/re1.jpg',
            'images/screenshots/railwayempire/re2.jpg',
            'images/screenshots/railwayempire/re3.jpg',
            'images/screenshots/railwayempire/re4.jpg',
            'images/screenshots/railwayempire/re5.jpg',
            'images/screenshots/railwayempire/re6.jpg'
        ],
        rating: '4.2★',
        size: '15 GB',
        age: '7+',
        description: 'In Railway Empire 2, you will create an elaborate and wide-ranging rail network, purchase over 60 different trains, and buy or build railway stations, maintenance buildings, and more.',
        features: [
            { icon: 'fa-trains', title: 'Trains', desc: 'Historical and modern trains' },
            { icon: 'fa-network', title: 'Networks', desc: 'Build complex rail networks' },
            { icon: 'fa-economics', title: 'Economics', desc: 'Economic simulation' }
        ],
        download: 'https://store.steampowered.com/app/1644320/Railway_Empire_2/',
        badge: 'Simulation'
    },

    'endless-legend': {
        title: 'ENDLESS LEGEND',
        subtitle: 'Fantasy 4X Strategy',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/endlesslegend/el1.jpg',
            'images/screenshots/endlesslegend/el2.jpg',
            'images/screenshots/endlesslegend/el3.jpg',
            'images/screenshots/endlesslegend/el4.jpg',
            'images/screenshots/endlesslegend/el5.jpg',
            'images/screenshots/endlesslegend/el6.jpg'
        ],
        rating: '4.6★',
        size: '4 GB',
        age: '10+',
        description: 'ENDLESS LEGEND is a 4X turn-based fantasy strategy game by Amplitude Studios. Players explore, build, and conquer the mysterious world of Auriga while leading one of the diverse factions.',
        features: [
            { icon: 'fa-4x', title: '4X Gameplay', desc: 'Explore, Expand, Exploit, Exterminate' },
            { icon: 'fa-fantasy', title: 'Fantasy', desc: 'Unique fantasy setting' },
            { icon: 'fa-factions', title: 'Factions', desc: 'Diverse asymmetric factions' }
        ],
        download: 'https://store.steampowered.com/app/289130/ENDLESS_Legend/',
        badge: 'Strategy'
    },

    'the-sims-4': {
        title: 'THE SIMS 4',
        subtitle: 'Life Simulation',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/sims4/sims1.jpg',
            'images/screenshots/sims4/sims2.jpg',
            'images/screenshots/sims4/sims3.jpg',
            'images/screenshots/sims4/sims4.jpg',
            'images/screenshots/sims4/sims5.jpg',
            'images/screenshots/sims4/sims6.jpg'
        ],
        rating: '4.3★',
        size: '25 GB',
        age: '12+',
        description: 'Play with life and discover the possibilities. Unleash your imagination and create a unique world of Sims that you can control. Explore and customize every detail from Sims to homes and much more.',
        features: [
            { icon: 'fa-life', title: 'Life Simulation', desc: 'Control virtual people\'s lives' },
            { icon: 'fa-create', title: 'Create', desc: 'Create Sims and build homes' },
            { icon: 'fa-stories', title: 'Stories', desc: 'Create unique life stories' }
        ],
        download: 'https://store.steampowered.com/app/1222670/The_Sims_4/',
        badge: 'Simulation'
    },

    'frostpunk': {
        title: 'FROSTPUNK',
        subtitle: 'Society Survival Strategy',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/frostpunk/fp1.jpg',
            'images/screenshots/frostpunk/fp2.jpg',
            'images/screenshots/frostpunk/fp3.jpg',
            'images/screenshots/frostpunk/fp4.jpg',
            'images/screenshots/frostpunk/fp5.jpg',
            'images/screenshots/frostpunk/fp6.jpg'
        ],
        rating: '4.7★',
        size: '8 GB',
        age: '16+',
        description: 'Frostpunk is the first society survival game. As the ruler of the last city on Earth, you must manage both its citizens and its infrastructure. What decisions will you make to ensure your society\'s survival?',
        features: [
            { icon: 'fa-survival', title: 'Survival', desc: 'Survive in frozen world' },
            { icon: 'fa-morality', title: 'Morality', desc: 'Difficult moral choices' },
            { icon: 'fa-city', title: 'City Building', desc: 'Build and manage your city' }
        ],
        download: 'https://store.steampowered.com/app/323190/Frostpunk/',
        badge: 'Strategy'
    },

    'workers-resources': {
        title: 'WORKERS & RESOURCES: SOVIET REPUBLIC',
        subtitle: 'Communist-Era City Building',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/workersresources/wr1.jpg',
            'images/screenshots/workersresources/wr2.jpg',
            'images/screenshots/workersresources/wr3.jpg',
            'images/screenshots/workersresources/wr4.jpg',
            'images/screenshots/workersresources/wr5.jpg',
            'images/screenshots/workersresources/wr6.jpg'
        ],
        rating: '4.5★',
        size: '6 GB',
        age: '7+',
        description: 'Workers & Resources: Soviet Republic is the ultimate real-time Soviet-themed city builder. Create your own republic and transform a poor country into a rich industrial superpower!',
        features: [
            { icon: 'fa-soviet', title: 'Soviet Theme', desc: 'Communist-era setting' },
            { icon: 'fa-industry', title: 'Industry', desc: 'Complex industrial chains' },
            { icon: 'fa-logistics', title: 'Logistics', desc: 'Detailed logistics simulation' }
        ],
        download: 'https://store.steampowered.com/app/784150/Workers_Resources_Soviet_Republic/',
        badge: 'Simulation'
    },

    //Horro and Survival

    'resident-evil-village': {
        title: 'RESIDENT EVIL VILLAGE',
        subtitle: 'Survival Horror in Mysterious Village',
        video: 'https://www.youtube.com/embed/0j2DZnsV-XE',
        images: [
            'images/screenshots/residentevil8/re1.jpg',
            'images/screenshots/residentevil8/re2.jpg',
            'images/screenshots/residentevil8/re3.jpg',
            'images/screenshots/residentevil8/re4.jpg',
            'images/screenshots/residentevil8/re5.jpg',
            'images/screenshots/residentevil8/re6.jpg'
        ],
        rating: '4.7★',
        size: '35 GB',
        age: '18+',
        description: 'Experience survival horror like never before in Resident Evil Village. Set a few years after the horrifying events in the critically acclaimed Resident Evil 7 biohazard, this new story begins with Ethan Winters and his wife Mia living peacefully in a new location.',
        features: [
            { icon: 'fa-horror', title: 'Survival Horror', desc: 'Classic Resident Evil horror gameplay' },
            { icon: 'fa-village', title: 'Mysterious Village', desc: 'Explore a creepy European village' },
            { icon: 'fa-combat', title: 'Combat', desc: 'Intense first-person combat' }
        ],
        download: 'https://store.steampowered.com/app/1196590/Resident_Evil_Village/',
        badge: 'Horror'
    },

    'the-last-of-us': {
        title: 'THE LAST OF US PART I',
        subtitle: 'Post-Apocalyptic Survival Journey',
        video: 'https://www.youtube.com/embed/W2Wnvvj33Wo',
        images: [
            'images/screenshots/thelastofus/tlou1.jpg',
            'images/screenshots/thelastofus/tlou2.jpg',
            'images/screenshots/thelastofus/tlou3.jpg',
            'images/screenshots/thelastofus/tlou4.jpg',
            'images/screenshots/thelastofus/tlou5.jpg',
            'images/screenshots/thelastofus/tlou6.jpg'
        ],
        rating: '4.9★',
        size: '75 GB',
        age: '18+',
        description: 'Experience the emotional storytelling and unforgettable characters of The Last of Us, winner of over 200 Game of the Year awards. In a ravaged civilization, where infected and hardened survivors run rampant, Joel, a weary protagonist, is hired to smuggle 14-year-old Ellie out of a military quarantine zone.',
        features: [
            { icon: 'fa-story', title: 'Emotional Story', desc: 'Deep, emotional narrative journey' },
            { icon: 'fa-survival', title: 'Survival', desc: 'Scavenge and survive in apocalypse' },
            { icon: 'fa-characters', title: 'Characters', desc: 'Memorable character development' }
        ],
        download: 'https://store.steampowered.com/app/1888930/The_Last_of_Us_Part_I/',
        badge: 'Survival'
    },

    'dead-space': {
        title: 'DEAD SPACE REMAKE',
        subtitle: 'Sci-Fi Horror on Abandoned Ship',
        video: 'https://www.youtube.com/embed/gT6zPqq0-40',
        images: [
            'images/screenshots/deadspace/ds1.jpg',
            'images/screenshots/deadspace/ds2.jpg',
            'images/screenshots/deadspace/ds3.jpg',
            'images/screenshots/deadspace/ds4.jpg',
            'images/screenshots/deadspace/ds5.jpg',
            'images/screenshots/deadspace/ds6.jpg'
        ],
        rating: '4.8★',
        size: '50 GB',
        age: '18+',
        description: 'The sci-fi survival-horror classic returns, completely rebuilt from the ground up to offer a deeper, more immersive experience. Isaac Clarke is an everyman engineer on a mission to repair a vast mining ship, only to discover something has gone horribly wrong.',
        features: [
            { icon: 'fa-space', title: 'Space Horror', desc: 'Terrifying sci-fi setting' },
            { icon: 'fa-dismember', title: 'Strategic Dismemberment', desc: 'Unique combat mechanics' },
            { icon: 'fa-atmosphere', title: 'Atmosphere', desc: 'Intense horror atmosphere' }
        ],
        download: 'https://store.steampowered.com/app/1693980/Dead_Space/',
        badge: 'Horror'
    },

    'alien-isolation': {
        title: 'ALIEN: ISOLATION',
        subtitle: 'Hide from Relentless Alien',
        video: 'https://www.youtube.com/embed/7h0cgmvIrZw',
        images: [
            'images/screenshots/alienisolation/ai1.jpg',
            'images/screenshots/alienisolation/ai2.jpg',
            'images/screenshots/alienisolation/ai3.jpg',
            'images/screenshots/alienisolation/ai4.jpg',
            'images/screenshots/alienisolation/ai5.jpg',
            'images/screenshots/alienisolation/ai6.jpg'
        ],
        rating: '4.7★',
        size: '35 GB',
        age: '18+',
        description: 'Discover the true meaning of fear in Alien: Isolation, a survival horror set in an atmosphere of constant dread and mortal danger. Fifteen years after the events of Alien, Ellen Ripley\'s daughter, Amanda, enters a desperate battle for survival.',
        features: [
            { icon: 'fa-stealth', title: 'Stealth', desc: 'Hide and evade the alien' },
            { icon: 'fa-ai', title: 'Advanced AI', desc: 'Intelligent alien hunting behavior' },
            { icon: 'fa-retro', title: 'Retro Futurism', desc: '1970s sci-fi aesthetic' }
        ],
        download: 'https://store.steampowered.com/app/214490/Alien_Isolation/',
        badge: 'Horror'
    },

    'outlast': {
        title: 'OUTLAST 2',
        subtitle: 'Psychological Horror Adventure',
        video: 'https://www.youtube.com/embed/uKA-IA4locM',
        images: [
            'images/screenshots/outlast2/ol1.jpg',
            'images/screenshots/outlast2/ol2.jpg',
            'images/screenshots/outlast2/ol3.jpg',
            'images/screenshots/outlast2/ol4.jpg',
            'images/screenshots/outlast2/ol5.jpg',
            'images/screenshots/outlast2/ol6.jpg'
        ],
        rating: '4.4★',
        size: '30 GB',
        age: '18+',
        description: 'Outlast 2 introduces you to Sullivan Knoth and his followers, who left our wicked world behind to give birth to Temple Gate, a town, deep in the wilderness and hidden from civilization. Outlast 2 is set in the same universe as the first game, but features different characters and a different setting.',
        features: [
            { icon: 'fa-camera', title: 'Camcorder', desc: 'Record horrors with night vision' },
            { icon: 'fa-psychological', title: 'Psychological', desc: 'Deep psychological horror' },
            { icon: 'fa-run', title: 'Run & Hide', desc: 'No combat, only escape' }
        ],
        download: 'https://store.steampowered.com/app/414700/Outlast_2/',
        badge: 'Horror'
    },

    'the-forest': {
        title: 'THE FOREST',
        subtitle: 'Cannibal Horror Survival',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/theforest/tf1.jpg',
            'images/screenshots/theforest/tf2.jpg',
            'images/screenshots/theforest/tf3.jpg',
            'images/screenshots/theforest/tf4.jpg',
            'images/screenshots/theforest/tf5.jpg',
            'images/screenshots/theforest/tf6.jpg'
        ],
        rating: '4.6★',
        size: '5 GB',
        age: '18+',
        description: 'As the lone survivor of a passenger jet crash, you find yourself in a mysterious forest battling to stay alive against a society of cannibalistic mutants. Build, explore, survive in this terrifying first person survival horror simulator.',
        features: [
            { icon: 'fa-crafting', title: 'Crafting', desc: 'Build shelters and weapons' },
            { icon: 'fa-cannibals', title: 'Cannibals', desc: 'Fight intelligent cannibal tribes' },
            { icon: 'fa-coop', title: 'Co-op', desc: 'Multiplayer survival experience' }
        ],
        download: 'https://store.steampowered.com/app/242760/The_Forest/',
        badge: 'Survival'
    },

    'subnautica': {
        title: 'SUBNAUTICA',
        subtitle: 'Underwater Survival Horror',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/subnautica/sn1.jpg',
            'images/screenshots/subnautica/sn2.jpg',
            'images/screenshots/subnautica/sn3.jpg',
            'images/screenshots/subnautica/sn4.jpg',
            'images/screenshots/subnautica/sn5.jpg',
            'images/screenshots/subnautica/sn6.jpg'
        ],
        rating: '4.8★',
        size: '15 GB',
        age: '10+',
        description: 'Descend into the depths of an alien underwater world filled with wonder and peril. Craft equipment, pilot submarines, and out-smart wildlife to explore lush coral reefs, volcanoes, and cave systems.',
        features: [
            { icon: 'fa-ocean', title: 'Ocean Exploration', desc: 'Vast underwater world to explore' },
            { icon: 'fa-crafting', title: 'Crafting', desc: 'Build bases and submarines' },
            { icon: 'fa-creatures', title: 'Creatures', desc: 'Dangerous alien sea life' }
        ],
        download: 'https://store.steampowered.com/app/264710/Subnautica/',
        badge: 'Survival'
    },

    'phasmophobia': {
        title: 'PHASMOPHOBIA',
        subtitle: 'Ghost Hunting Co-op Horror',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/phasmophobia/ph1.jpg',
            'images/screenshots/phasmophobia/ph2.jpg',
            'images/screenshots/phasmophobia/ph3.jpg',
            'images/screenshots/phasmophobia/ph4.jpg',
            'images/screenshots/phasmophobia/ph5.jpg',
            'images/screenshots/phasmophobia/ph6.jpg'
        ],
        rating: '4.7★',
        size: '21 GB',
        age: '16+',
        description: 'Phasmophobia is a 4-player online co-op psychological horror. Paranormal activity is on the rise and it\'s up to you and your team to use all the ghost-hunting equipment at your disposal to gather as much evidence as you can.',
        features: [
            { icon: 'fa-coop', title: 'Co-op', desc: '4-player cooperative gameplay' },
            { icon: 'fa-ghost', title: 'Ghost Hunting', desc: 'Use real ghost hunting equipment' },
            { icon: 'fa-voice', title: 'Voice Recognition', desc: 'Ghosts respond to your voice' }
        ],
        download: 'https://store.steampowered.com/app/739630/Phasmophobia/',
        badge: 'Horror'
    },

    'sons-of-the-forest': {
        title: 'SONS OF THE FOREST',
        subtitle: 'Cannibal Survival Horror Sequel',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/sonsoftheforest/sof1.jpg',
            'images/screenshots/sonsoftheforest/sof2.jpg',
            'images/screenshots/sonsoftheforest/sof3.jpg',
            'images/screenshots/sonsoftheforest/sof4.jpg',
            'images/screenshots/sonsoftheforest/sof5.jpg',
            'images/screenshots/sonsoftheforest/sof6.jpg'
        ],
        rating: '4.5★',
        size: '20 GB',
        age: '18+',
        description: 'Sent to find a missing billionaire on a remote island, you find yourself in a cannibal-infested hellscape. Craft, build, and struggle to survive, alone or with friends, in this terrifying new open-world survival horror simulator.',
        features: [
            { icon: 'fa-sequel', title: 'Sequel', desc: 'Follow-up to The Forest' },
            { icon: 'fa-ai', title: 'Advanced AI', desc: 'Smarter enemy behaviors' },
            { icon: 'fa-building', title: 'Building', desc: 'Enhanced building mechanics' }
        ],
        download: 'https://store.steampowered.com/app/1326470/Sons_Of_The_Forest/',
        badge: 'Survival'
    },

    'amnesia-the-bunker': {
        title: 'AMNESIA: THE BUNKER',
        subtitle: 'World War I Horror Survival',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/amnesiabunker/ab1.jpg',
            'images/screenshots/amnesiabunker/ab2.jpg',
            'images/screenshots/amnesiabunker/ab3.jpg',
            'images/screenshots/amnesiabunker/ab4.jpg',
            'images/screenshots/amnesiabunker/ab5.jpg',
            'images/screenshots/amnesiabunker/ab6.jpg'
        ],
        rating: '4.3★',
        size: '25 GB',
        age: '18+',
        description: 'The Bunker is a first-person horror game set in a desolate WW1 bunker. You are alone and trapped. With only one bullet remaining in your revolver, you must survive the nightmare that hunts you.',
        features: [
            { icon: 'fa-ww1', title: 'WWI Setting', desc: 'Historical World War I atmosphere' },
            { icon: 'fa-sandbox', title: 'Sandbox', desc: 'Semi-open world horror' },
            { icon: 'fa-stalker', title: 'Stalker', desc: 'Persistent creature hunting you' }
        ],
        download: 'https://store.steampowered.com/app/1944430/Amnesia_The_Bunker/',
        badge: 'Horror'
    },

    'green-hell': {
        title: 'GREEN HELL',
        subtitle: 'Amazon Rainforest Survival',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/greenhell/gh1.jpg',
            'images/screenshots/greenhell/gh2.jpg',
            'images/screenshots/greenhell/gh3.jpg',
            'images/screenshots/greenhell/gh4.jpg',
            'images/screenshots/greenhell/gh5.jpg',
            'images/screenshots/greenhell/gh6.jpg'
        ],
        rating: '4.4★',
        size: '8 GB',
        age: '16+',
        description: 'Green Hell is a challenging open world survival simulator set in the Amazonian rainforest. You are thrown into a thrilling story and your goal is to survive in the dangerous environment using real survival techniques.',
        features: [
            { icon: 'fa-realistic', title: 'Realistic Survival', desc: 'Authentic survival mechanics' },
            { icon: 'fa-amazon', title: 'Amazon', desc: 'Dangerous rainforest environment' },
            { icon: 'fa-body', title: 'Body Inspection', desc: 'Manage wounds and diseases' }
        ],
        download: 'https://store.steampowered.com/app/815370/Green_Hell/',
        badge: 'Survival'
    },

    'visage': {
        title: 'VISAGE',
        subtitle: 'Psychological Haunted House',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/visage/vs1.jpg',
            'images/screenshots/visage/vs2.jpg',
            'images/screenshots/visage/vs3.jpg',
            'images/screenshots/visage/vs4.jpg',
            'images/screenshots/visage/vs5.jpg',
            'images/screenshots/visage/vs6.jpg'
        ],
        rating: '4.5★',
        size: '20 GB',
        age: '18+',
        description: 'Visage is a first-person psychological horror game. Explore a mysterious ever-changing house in a slow-paced, atmospheric world that combines both uncanniness and dread.',
        features: [
            { icon: 'fa-psychological', title: 'Psychological', desc: 'Deep psychological horror' },
            { icon: 'fa-haunted', title: 'Haunted House', desc: 'Explore a terrifying home' },
            { icon: 'fa-atmosphere', title: 'Atmosphere', desc: 'Slow-burn horror experience' }
        ],
        download: 'https://store.steampowered.com/app/594550/Visage/',
        badge: 'Horror'
    },

    'project-zomboid': {
        title: 'PROJECT ZOMBOID',
        subtitle: 'Hardcore Zombie Survival RPG',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/projectzomboid/pz1.jpg',
            'images/screenshots/projectzomboid/pz2.jpg',
            'images/screenshots/projectzomboid/pz3.jpg',
            'images/screenshots/projectzomboid/pz4.jpg',
            'images/screenshots/projectzomboid/pz5.jpg',
            'images/screenshots/projectzomboid/pz6.jpg'
        ],
        rating: '4.8★',
        size: '5 GB',
        age: '18+',
        description: 'Project Zomboid is an open-world isometric zombie survival RPG. The game asks one simple question - how will you die? In the towns of Muldraugh and West Point, survivors must loot houses, build defences and do their utmost to delay their inevitable death day by day.',
        features: [
            { icon: 'fa-hardcore', title: 'Hardcore', desc: 'Challenging survival mechanics' },
            { icon: 'fa-zombies', title: 'Zombie Hordes', desc: 'Massive zombie populations' },
            { icon: 'fa-sandbox', title: 'Sandbox', desc: 'Deep sandbox gameplay' }
        ],
        download: 'https://store.steampowered.com/app/108600/Project_Zomboid/',
        badge: 'Survival'
    },

    'state-of-decay': {
        title: 'STATE OF DECAY 2',
        subtitle: 'Zombie Community Survival',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/stateofdecay/sod1.jpg',
            'images/screenshots/stateofdecay/sod2.jpg',
            'images/screenshots/stateofdecay/sod3.jpg',
            'images/screenshots/stateofdecay/sod4.jpg',
            'images/screenshots/stateofdecay/sod5.jpg',
            'images/screenshots/stateofdecay/sod6.jpg'
        ],
        rating: '4.3★',
        size: '30 GB',
        age: '18+',
        description: 'State of Decay 2 is an open-world survival fantasy game set just after the zombie apocalypse. Your small community of survivors seeks to rebuild a corner of civilization, and you get to make all the decisions about how that happens.',
        features: [
            { icon: 'fa-community', title: 'Community', desc: 'Manage survivor community' },
            { icon: 'fa-base', title: 'Base Building', desc: 'Build and upgrade bases' },
            { icon: 'fa-coop', title: 'Co-op', desc: '4-player cooperative gameplay' }
        ],
        download: 'https://store.steampowered.com/app/495420/State_of_Decay_2/',
        badge: 'Survival'
    },

    'the-long-dark': {
        title: 'THE LONG DARK',
        subtitle: 'Winter Survival Simulation',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/thelongdark/tld1.jpg',
            'images/screenshots/thelongdark/tld2.jpg',
            'images/screenshots/thelongdark/tld3.jpg',
            'images/screenshots/thelongdark/tld4.jpg',
            'images/screenshots/thelongdark/tld5.jpg',
            'images/screenshots/thelongdark/tld6.jpg'
        ],
        rating: '4.6★',
        size: '15 GB',
        age: '16+',
        description: 'The Long Dark is a thoughtful, exploration-survival experience that challenges solo players to think for themselves as they explore an expansive frozen wilderness in the aftermath of a geomagnetic disaster.',
        features: [
            { icon: 'fa-winter', title: 'Winter Survival', desc: 'Harsh winter environment' },
            { icon: 'fa-exploration', title: 'Exploration', desc: 'Vast wilderness to explore' },
            { icon: 'fa-realistic', title: 'Realistic', desc: 'Authentic survival mechanics' }
        ],
        download: 'https://store.steampowered.com/app/305620/The_Long_Dark/',
        badge: 'Survival'
    },

    'soma': {
        title: 'SOMA',
        subtitle: 'Deep-Sea Sci-Fi Horror',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/soma/sm1.jpg',
            'images/screenshots/soma/sm2.jpg',
            'images/screenshots/soma/sm3.jpg',
            'images/screenshots/soma/sm4.jpg',
            'images/screenshots/soma/sm5.jpg',
            'images/screenshots/soma/sm6.jpg'
        ],
        rating: '4.7★',
        size: '25 GB',
        age: '18+',
        description: 'From the creators of Amnesia: The Dark Descent comes SOMA, a sci-fi horror game set below the waves of the Atlantic Ocean. Struggle to survive a hostile world that will make you question your very existence.',
        features: [
            { icon: 'fa-philosophical', title: 'Philosophical', desc: 'Deep philosophical themes' },
            { icon: 'fa-underwater', title: 'Underwater', desc: 'Deep-sea research facility' },
            { icon: 'fa-story', title: 'Story-Driven', desc: 'Narrative-focused horror' }
        ],
        download: 'https://store.steampowered.com/app/282140/SOMA/',
        badge: 'Horror'
    },

    'dont-starve': {
        title: 'DON\'T STARVE TOGETHER',
        subtitle: 'Gothic Survival Crafting',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/dontstarve/ds1.jpg',
            'images/screenshots/dontstarve/ds2.jpg',
            'images/screenshots/dontstarve/ds3.jpg',
            'images/screenshots/dontstarve/ds4.jpg',
            'images/screenshots/dontstarve/ds5.jpg',
            'images/screenshots/dontstarve/ds6.jpg'
        ],
        rating: '4.8★',
        size: '3 GB',
        age: '13+',
        description: 'Don\'t Starve Together is the standalone multiplayer expansion of the uncompromising wilderness survival game, Don\'t Starve. Enter a strange and unexplored world full of strange creatures, dangers, and surprises.',
        features: [
            { icon: 'fa-gothic', title: 'Gothic Style', desc: 'Unique Tim Burton-esque art' },
            { icon: 'fa-crafting', title: 'Crafting', desc: 'Deep crafting and survival' },
            { icon: 'fa-multiplayer', title: 'Multiplayer', desc: 'Cooperative survival with friends' }
        ],
        download: 'https://store.steampowered.com/app/322330/Dont_Starve_Together/',
        badge: 'Survival'
    },

    'until-dawn': {
        title: 'UNTIL DAWN',
        subtitle: 'Interactive Teen Horror',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/untildawn/ud1.jpg',
            'images/screenshots/untildawn/ud2.jpg',
            'images/screenshots/untildawn/ud3.jpg',
            'images/screenshots/untildawn/ud4.jpg',
            'images/screenshots/untildawn/ud5.jpg',
            'images/screenshots/untildawn/ud6.jpg'
        ],
        rating: '4.5★',
        size: '45 GB',
        age: '18+',
        description: 'Until Dawn is a thrilling interactive horror experience. When eight friends are trapped on a remote mountain retreat, their lives depend on the choices you make. Every decision can change the story in this cinematic thriller.',
        features: [
            { icon: 'fa-choices', title: 'Butterfly Effect', desc: 'Choices affect the story' },
            { icon: 'fa-cinematic', title: 'Cinematic', desc: 'Movie-like presentation' },
            { icon: 'fa-qte', title: 'Quick Time Events', desc: 'Interactive action sequences' }
        ],
        download: 'https://store.playstation.com/en-us/product/UP9000-CUSA00775_00-UNTILDAWNTHEGAME',
        badge: 'Horror'
    },

    'the-evil-within': {
        title: 'THE EVIL WITHIN 2',
        subtitle: 'Psychological Survival Horror',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/evilwithin2/ew1.jpg',
            'images/screenshots/evilwithin2/ew2.jpg',
            'images/screenshots/evilwithin2/ew3.jpg',
            'images/screenshots/evilwithin2/ew4.jpg',
            'images/screenshots/evilwithin2/ew5.jpg',
            'images/screenshots/evilwithin2/ew6.jpg'
        ],
        rating: '4.5★',
        size: '40 GB',
        age: '18+',
        description: 'Detective Sebastian Castellanos has lost everything. But when given a chance to save his daughter, he must descend once more into the nightmarish world of STEM. Horrifying threats emerge from the shadows, and he must face them to uncover the chilling truth.',
        features: [
            { icon: 'fa-psychological', title: 'Psychological', desc: 'Mind-bending horror' },
            { icon: 'fa-openworld', title: 'Semi-Open World', desc: 'Explore nightmare landscapes' },
            { icon: 'fa-survival', title: 'Survival', desc: 'Resource management and combat' }
        ],
        download: 'https://store.steampowered.com/app/601430/The_Evil_Within_2/',
        badge: 'Horror'
    },

    'raft': {
        title: 'RAFT',
        subtitle: 'Open Ocean Survival Crafting',
        video: 'https://www.youtube.com/embed/9lVPaK3YpdY',
        images: [
            'images/screenshots/raft/rf1.jpg',
            'images/screenshots/raft/rf2.jpg',
            'images/screenshots/raft/rf3.jpg',
            'images/screenshots/raft/rf4.jpg',
            'images/screenshots/raft/rf5.jpg',
            'images/screenshots/raft/rf6.jpg'
        ],
        rating: '4.6★',
        size: '10 GB',
        age: '10+',
        description: 'Raft throws you and your friends into an epic oceanic adventure! Alone or together, players battle to survive a perilous voyage across a vast sea! Gather debris, scavenge reefs and build your own floating home, but be wary of the man-eating sharks!',
        features: [
            { icon: 'fa-ocean', title: 'Ocean Survival', desc: 'Survive on the open sea' },
            { icon: 'fa-raft', title: 'Raft Building', desc: 'Build and expand your raft' },
            { icon: 'fa-coop', title: 'Co-op', desc: 'Multiplayer survival experience' }
        ],
        download: 'https://store.steampowered.com/app/648800/Raft/',
        badge: 'Survival'
    }
};

// ========== CATEGORY GAMES DATA ==========
const categoryGames = {
    'action': [
        {
            id: 'elden-ring',
            title: 'ELDEN RING',
            description: 'Epic fantasy action RPG from FromSoftware',
            image: 'images/game-covers/eldenring.jpg',
            badge: 'ACTION RPG',
            rating: '4.9',
            size: '60 GB'
        },
        {
            id: 'god-of-war',
            title: 'GOD OF WAR RAGNARÖK',
            description: 'Norse mythology action-adventure epic',
            image: 'images/game-covers/godofwar.jpg',
            badge: 'ACTION',
            rating: '4.9',
            size: '120 GB'
        },
        {
            id: 'spider-man-2',
            title: 'MARVEL\'S SPIDER-MAN 2',
            description: 'Dual Spider-Men in expanded New York',
            image: 'images/game-covers/spiderman2.jpg',
            badge: 'ACTION',
            rating: '4.8',
            size: '98 GB'
        },
        {
            id: 'call-of-duty-mw3',
            title: 'CALL OF DUTY: MODERN WARFARE III',
            description: 'Intense military FPS campaign and multiplayer',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1938090/header.jpg',
            badge: 'FPS',
            rating: '4.5',
            size: '150 GB'
        },
        {
            id: 'hogwarts-legacy',
            title: 'HOGWARTS LEGACY',
            description: 'Open-world Harry Potter RPG adventure',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/990080/header.jpg',
            badge: 'ACTION RPG',
            rating: '4.7',
            size: '85 GB'
        },
        {
            id: 'diablo-iv',
            title: 'DIABLO IV',
            description: 'Dark fantasy action RPG loot fest',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2344520/header.jpg',
            badge: 'ACTION RPG',
            rating: '4.6',
            size: '90 GB'
        },
        {
            id: 'star-wars-jedi-survivor',
            title: 'STAR WARS JEDI: SURVIVOR',
            description: 'Lightsaber combat and Force powers',
            image: 'images/game-covers/starwars.jpg',
            badge: 'ACTION',
            rating: '4.7',
            size: '155 GB'
        },
        {
            id: 'armored-core-vi',
            title: 'ARMORED CORE VI: FIRES OF RUBICON',
            description: 'Mech combat from FromSoftware',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1888160/header.jpg',
            badge: 'MECH ACTION',
            rating: '4.8',
            size: '65 GB'
        },
        {
            id: 'final-fantasy-xvi',
            title: 'FINAL FANTASY XVI',
            description: 'Epic dark fantasy action RPG',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2167580/header.jpg',
            badge: 'ACTION RPG',
            rating: '4.8',
            size: '160 GB'
        },
        {
            id: 'lies-of-p',
            title: 'LIES OF P',
            description: 'Souls-like Pinocchio dark fantasy',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1627720/header.jpg',
            badge: 'SOULS-LIKE',
            rating: '4.7',
            size: '50 GB'
        },
        {
            id: 'remnant-ii',
            title: 'REMNANT II',
            description: 'Third-person shooter souls-like',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1282100/header.jpg',
            badge: 'ACTION SHOOTER',
            rating: '4.6',
            size: '80 GB'
        },
        {
            id: 'baldurs-gate-3',
            title: 'BALDUR\'S GATE 3',
            description: 'Dungeons & Dragons epic RPG',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg',
            badge: 'ACTION RPG',
            rating: '4.9',
            size: '150 GB'
        },
        {
            id: 'cyberpunk-phantom-liberty',
            title: 'CYBERPUNK 2077: PHANTOM LIBERTY',
            description: 'Spy-thriller expansion with Idris Elba',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2138330/header.jpg',
            badge: 'ACTION RPG',
            rating: '4.8',
            size: '70 GB'
        },
        {
            id: 'monster-hunter-rise',
            title: 'MONSTER HUNTER RISE',
            description: 'Epic monster hunting action',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1446780/header.jpg',
            badge: 'ACTION',
            rating: '4.7',
            size: '36 GB'
        },
        {
            id: 'devil-may-cry-5',
            title: 'DEVIL MAY CRY 5',
            description: 'Stylish demon-slaying action',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/601150/header.jpg',
            badge: 'HACK & SLASH',
            rating: '4.8',
            size: '40 GB'
        },
        {
            id: 'doom-eternal',
            title: 'DOOM ETERNAL',
            description: 'Fast-paced demon-slaying FPS',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/782330/header.jpg',
            badge: 'FPS',
            rating: '4.8',
            size: '80 GB'
        },
        {
            id: 'sekiro',
            title: 'SEKIRO: SHADOWS DIE TWICE',
            description: 'Feudal Japan sword combat',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/814380/header.jpg',
            badge: 'ACTION',
            rating: '4.8',
            size: '25 GB'
        },
        {
            id: 'hades',
            title: 'HADES',
            description: 'Roguelike Greek mythology action',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/header.jpg',
            badge: 'ROGUELIKE',
            rating: '4.9',
            size: '15 GB'
        },
        {
            id: 'returnal',
            title: 'RETURNAL',
            description: 'Bullet-hell roguelike third-person shooter',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1649240/header.jpg',
            badge: 'ACTION',
            rating: '4.6',
            size: '60 GB'
        },
        {
            id: 'ghost-of-tsushima',
            title: 'GHOST OF TSUSHIMA',
            description: 'Samurai open-world action',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1817060/header.jpg',
            badge: 'ACTION',
            rating: '4.9',
            size: '75 GB'
        }
    ],
    'rpg': [
        {
            id: 'cyberpunk',
            title: 'CYBERPUNK 2077',
            description: 'An open-world adventure in the dark future of Night City',
            image: 'images/game-covers/cyberpunkcover.jpeg',
            badge: 'RPG',
            rating: '4.5',
            size: '60 GB'
        },
        {
            id: 'blackmythwukong',
            title: 'BLACK MYTH: WUKONG',
            description: 'An Action RPG Rooted in Chinese Mythology',
            image: 'images/game-covers/wukongcover.jpg',
            badge: 'RPG',
            rating: '4.9',
            size: '130 GB'
        },
        {
            id: 'witcher',
            title: 'THE WITCHER 3',
            description: 'Open-world fantasy RPG masterpiece',
            image: 'images/game-covers/witchercover.jpg',
            badge: 'RPG',
            rating: '4.9',
            size: '50 GB'
        },
        {
            id: 'skyrim',
            title: 'THE ELDER SCROLLS V: SKYRIM',
            description: 'Epic fantasy open-world adventure',
            image: 'images/game-covers/skyrimcover.jpg',
            badge: 'RPG',
            rating: '4.8',
            size: '25 GB'
        },
        {
            id: 'fallout',
            title: 'FALLOUT 4',
            description: 'Post-apocalyptic open-world RPG',
            image: 'images/game-covers/falloutcover.jpg',
            badge: 'RPG',
            rating: '4.6',
            size: '35 GB'
        },
        {
            id: 'dragon-age',
            title: 'DRAGON AGE: INQUISITION',
            description: 'Epic fantasy RPG with deep storytelling',
            image: 'images/game-covers/dragonagecover.jpg',
            badge: 'RPG',
            rating: '4.7',
            size: '45 GB'
        },
        {
            id: 'mass-effect',
            title: 'MASS EFFECT LEGENDARY EDITION',
            description: 'Space opera RPG trilogy',
            image: 'images/game-covers/masseffectcover.jpg',
            badge: 'RPG',
            rating: '4.9',
            size: '120 GB'
        },
        {
            id: 'divinity',
            title: 'DIVINITY: ORIGINAL SIN 2',
            description: 'CRPG with tactical combat',
            image: 'images/game-covers/divinitycover.jpg',
            badge: 'RPG',
            rating: '4.9',
            size: '60 GB'
        },
        {
            id: 'baldurs-gate',
            title: 'BALDUR\'S GATE 3',
            description: 'Dungeons & Dragons based RPG',
            image: 'images/game-covers/baldursgatecover.jpg',
            badge: 'RPG',
            rating: '4.9',
            size: '150 GB'
        },
        {
            id: 'persona',
            title: 'PERSONA 5 ROYAL',
            description: 'Japanese RPG with social simulation',
            image: 'images/game-covers/personacover.jpg',
            badge: 'RPG',
            rating: '4.9',
            size: '40 GB'
        },
        {
            id: 'final-fantasy',
            title: 'FINAL FANTASY VII REMAKE',
            description: 'Classic JRPG reimagined',
            image: 'images/game-covers/ffviicover.jpg',
            badge: 'RPG',
            rating: '4.8',
            size: '100 GB'
        },
        {
            id: 'nier',
            title: 'NIER: AUTOMATA',
            description: 'Action RPG with philosophical themes',
            image: 'images/game-covers/niercover.jpg',
            badge: 'RPG',
            rating: '4.9',
            size: '50 GB'
        },
        {
            id: 'monster-hunter',
            title: 'MONSTER HUNTER: WORLD',
            description: 'Action RPG about hunting giant monsters',
            image: 'images/game-covers/monsterhuntercover.jpg',
            badge: 'RPG',
            rating: '4.7',
            size: '50 GB'
        },
        {
            id: 'dark-souls',
            title: 'DARK SOULS III',
            description: 'Challenging action RPG',
            image: 'images/game-covers/darksoulscover.jpg',
            badge: 'RPG',
            rating: '4.8',
            size: '25 GB'
        },
        {
            id: 'elden-ring',
            title: 'ELDEN RING',
            description: 'Open-world action RPG from FromSoftware',
            image: 'images/game-covers/eldenringcover.jpg',
            badge: 'RPG',
            rating: '4.9',
            size: '60 GB'
        },
        {
            id: 'bloodborne',
            title: 'BLOODBORNE',
            description: 'Gothic horror action RPG',
            image: 'images/game-covers/bloodbornecover.jpg',
            badge: 'RPG',
            rating: '4.9',
            size: '35 GB'
        },
        {
            id: 'sekiro',
            title: 'SEKIRO: SHADOWS DIE TWICE',
            description: 'Samurai action RPG',
            image: 'images/game-covers/sekirocover.jpg',
            badge: 'RPG',
            rating: '4.8',
            size: '25 GB'
        },
        {
            id: 'dragon-quest',
            title: 'DRAGON QUEST XI',
            description: 'Classic Japanese RPG',
            image: 'images/game-covers/dragonquestcover.jpg',
            badge: 'RPG',
            rating: '4.7',
            size: '40 GB'
        },
        {
            id: 'xenoblade',
            title: 'XENOBLADE CHRONICLES',
            description: 'Epic JRPG with massive world',
            image: 'images/game-covers/xenobladecover.jpg',
            badge: 'RPG',
            rating: '4.8',
            size: '30 GB'
        },
        {
            id: 'pillars-of-eternity',
            title: 'PILLARS OF ETERNITY II',
            description: 'Isometric CRPG with deep lore',
            image: 'images/game-covers/pillarsofeternitycover.jpg',
            badge: 'RPG',
            rating: '4.6',
            size: '35 GB'
        }
    ],
        'rpg': [
        {
            id: 'cyberpunk',
            title: 'CYBERPUNK 2077',
            description: 'An open-world adventure in the dark future of Night City',
            image: 'images/game-covers/cyberpunkcover.jpeg',
            badge: 'RPG',
            rating: '4.5',
            size: '60 GB'
        },
        {
            id: 'blackmythwukong',
            title: 'BLACK MYTH: WUKONG',
            description: 'An Action RPG Rooted in Chinese Mythology',
            image: 'images/game-covers/wukongcover.jpg',
            badge: 'RPG',
            rating: '4.9',
            size: '130 GB'
        },
        {
            id: 'witcher',
            title: 'THE WITCHER 3',
            description: 'Open-world fantasy RPG masterpiece',
            image: 'images/game-covers/witchercover.jpg',
            badge: 'RPG',
            rating: '4.9',
            size: '50 GB'
        },
        {
            id: 'skyrim',
            title: 'THE ELDER SCROLLS V: SKYRIM',
            description: 'Epic fantasy open-world adventure',
            image: 'images/game-covers/skyrimcover.jpg',
            badge: 'RPG',
            rating: '4.8',
            size: '25 GB'
        },
        {
            id: 'fallout',
            title: 'FALLOUT 4',
            description: 'Post-apocalyptic open-world RPG',
            image: 'images/game-covers/falloutcover.jpg',
            badge: 'RPG',
            rating: '4.6',
            size: '35 GB'
        },
        {
            id: 'dragon-age',
            title: 'DRAGON AGE: INQUISITION',
            description: 'Epic fantasy RPG with deep storytelling',
            image: 'images/game-covers/dragonagecover.jpg',
            badge: 'RPG',
            rating: '4.7',
            size: '45 GB'
        },
        {
            id: 'mass-effect',
            title: 'MASS EFFECT LEGENDARY EDITION',
            description: 'Space opera RPG trilogy',
            image: 'images/game-covers/masseffectcover.jpg',
            badge: 'RPG',
            rating: '4.9',
            size: '120 GB'
        },
        {
            id: 'divinity',
            title: 'DIVINITY: ORIGINAL SIN 2',
            description: 'CRPG with tactical combat',
            image: 'images/game-covers/divinitycover.jpg',
            badge: 'RPG',
            rating: '4.9',
            size: '60 GB'
        },
        {
            id: 'baldurs-gate',
            title: 'BALDUR\'S GATE 3',
            description: 'Dungeons & Dragons based RPG',
            image: 'images/game-covers/baldursgatecover.jpg',
            badge: 'RPG',
            rating: '4.9',
            size: '150 GB'
        },
        {
            id: 'persona',
            title: 'PERSONA 5 ROYAL',
            description: 'Japanese RPG with social simulation',
            image: 'images/game-covers/personacover.jpg',
            badge: 'RPG',
            rating: '4.9',
            size: '40 GB'
        },
        {
            id: 'final-fantasy',
            title: 'FINAL FANTASY VII REMAKE',
            description: 'Classic JRPG reimagined',
            image: 'images/game-covers/ffviicover.jpg',
            badge: 'RPG',
            rating: '4.8',
            size: '100 GB'
        },
        {
            id: 'nier',
            title: 'NIER: AUTOMATA',
            description: 'Action RPG with philosophical themes',
            image: 'images/game-covers/niercover.jpg',
            badge: 'RPG',
            rating: '4.9',
            size: '50 GB'
        },
        {
            id: 'monster-hunter',
            title: 'MONSTER HUNTER: WORLD',
            description: 'Action RPG about hunting giant monsters',
            image: 'images/game-covers/monsterhuntercover.jpg',
            badge: 'RPG',
            rating: '4.7',
            size: '50 GB'
        },
        {
            id: 'dark-souls',
            title: 'DARK SOULS III',
            description: 'Challenging action RPG',
            image: 'images/game-covers/darksoulscover.jpg',
            badge: 'RPG',
            rating: '4.8',
            size: '25 GB'
        },
        {
            id: 'elden-ring',
            title: 'ELDEN RING',
            description: 'Open-world action RPG from FromSoftware',
            image: 'images/game-covers/eldenringcover.jpg',
            badge: 'RPG',
            rating: '4.9',
            size: '60 GB'
        },
        {
            id: 'bloodborne',
            title: 'BLOODBORNE',
            description: 'Gothic horror action RPG',
            image: 'images/game-covers/bloodbornecover.jpg',
            badge: 'RPG',
            rating: '4.9',
            size: '35 GB'
        },
        {
            id: 'sekiro',
            title: 'SEKIRO: SHADOWS DIE TWICE',
            description: 'Samurai action RPG',
            image: 'images/game-covers/sekirocover.jpg',
            badge: 'RPG',
            rating: '4.8',
            size: '25 GB'
        },
        {
            id: 'dragon-quest',
            title: 'DRAGON QUEST XI',
            description: 'Classic Japanese RPG',
            image: 'images/game-covers/dragonquestcover.jpg',
            badge: 'RPG',
            rating: '4.7',
            size: '40 GB'
        },
        {
            id: 'xenoblade',
            title: 'XENOBLADE CHRONICLES',
            description: 'Epic JRPG with massive world',
            image: 'images/game-covers/xenobladecover.jpg',
            badge: 'RPG',
            rating: '4.8',
            size: '30 GB'
        },
        {
            id: 'pillars-of-eternity',
            title: 'PILLARS OF ETERNITY II',
            description: 'Isometric CRPG with deep lore',
            image: 'images/game-covers/pillarsofeternitycover.jpg',
            badge: 'RPG',
            rating: '4.6',
            size: '35 GB'
        }
    ],
        'sports-race': [
        {
            id: 'forza-horizon-5',
            title: 'FORZA HORIZON 5',
            description: 'Open-world racing adventure across vibrant Mexico',
            image: 'images/game-covers/forzahorizon5cover.jpg',
            badge: 'Racing',
            rating: '4.8',
            size: '110 GB'
        },
        {
            id: 'f1-23',
            title: 'F1 23',
            description: 'Official Formula One racing simulation',
            image: 'images/game-covers/f123cover.jpg',
            badge: 'Racing',
            rating: '4.5',
            size: '80 GB'
        },
        {
            id: 'need-for-speed-unbound',
            title: 'NEED FOR SPEED UNBOUND',
            description: 'Stylish street racing with cel-shaded visuals',
            image: 'images/game-covers/nfsunboundcover.jpg',
            badge: 'Racing',
            rating: '4.0',
            size: '35 GB'
        },
        {
            id: 'riders-republic',
            title: 'RIDERS REPUBLIC',
            description: 'Massively multiplayer extreme sports adventure',
            image: 'images/game-covers/ridersrepubliccover.jpg',
            badge: 'Sports',
            rating: '4.2',
            size: '50 GB'
        },
        {
            id: 'hot-wheels-unleashed',
            title: 'HOT WHEELS UNLEASHED',
            description: 'Arcade racing on insane toy tracks',
            image: 'images/game-covers/hotwheelscover.jpg',
            badge: 'Racing',
            rating: '4.3',
            size: '25 GB'
        },
        {
            id: 'wrc-generations',
            title: 'WRC GENERATIONS',
            description: 'The ultimate official rally experience',
            image: 'images/game-covers/wrccover.jpg',
            badge: 'Racing',
            rating: '4.1',
            size: '30 GB'
        },
        {
            id: 'trackmania',
            title: 'TRACKMANIA',
            description: 'Competitive arcade racer with creative tracks',
            image: 'images/game-covers/trackmaniacover.jpg',
            badge: 'Racing',
            rating: '4.6',
            size: '3 GB'
        },
        {
            id: 'dirt-5',
            title: 'DIRT 5',
            description: 'Vibrant global off-road racing adventure',
            image: 'images/game-covers/dirt5cover.jpg',
            badge: 'Racing',
            rating: '4.0',
            size: '60 GB'
        },
        {
            id: 'motogp-23',
            title: 'MOTOGP 23',
            description: 'Official motorcycle racing simulation',
            image: 'images/game-covers/motogp23cover.jpg',
            badge: 'Racing',
            rating: '4.2',
            size: '40 GB'
        },
        {
            id: 'the-crew-motorfest',
            title: 'THE CREW MOTORFEST',
            description: 'Open-world car festival in Hawaii',
            image: 'images/game-covers/thecrewcover.jpg',
            badge: 'Racing',
            rating: '4.3',
            size: '45 GB'
        },
        {
            id: 'trials-rising',
            title: 'TRIALS RISING',
            description: 'Physics-based motorcycle stunt platforming',
            image: 'images/game-covers/trialscover.jpg',
            badge: 'Racing',
            rating: '4.4',
            size: '15 GB'
        },
        {
            id: 'rocket-league-sideswipe',
            title: 'ROCKET LEAGUE SIDESWIPE',
            description: '2D mobile soccer with rocket cars',
            image: 'images/game-covers/rlsideswipecover.jpg',
            badge: 'Sports',
            rating: '4.7',
            size: '1.5 GB'
        },
        {
            id: 'asphalt-9',
            title: 'ASPHALT 9: LEGENDS',
            description: 'High-octane mobile arcade racing',
            image: 'images/game-covers/asphalt9cover.jpg',
            badge: 'Racing',
            rating: '4.4',
            size: '3 GB'
        },
        {
            id: 'gran-turismo-7',
            title: 'GRAN TURISMO 7',
            description: 'The real driving simulator experience',
            image: 'images/game-covers/granturismocover.jpg',
            badge: 'Racing',
            rating: '4.7',
            size: '130 GB'
        },
        {
            id: 'mx-vs-atv-legends',
            title: 'MX VS ATV LEGENDS',
            description: 'Ultimate off-road motocross racing',
            image: 'images/game-covers/mxvsatvcover.jpg',
            badge: 'Racing',
            rating: '3.8',
            size: '20 GB'
        },
        {
            id: 'snowrunner',
            title: 'SNOWRUNNER',
            description: 'Off-road truck simulation through mud',
            image: 'images/game-covers/snowrunnercover.jpg',
            badge: 'Simulation',
            rating: '4.5',
            size: '15 GB'
        },
        {
            id: 'art-of-rally',
            title: 'ART OF RALLY',
            description: 'Stylized top-down rally driving',
            image: 'images/game-covers/artofrallycover.jpg',
            badge: 'Racing',
            rating: '4.6',
            size: '2 GB'
        },
        {
            id: 'beach-buggy-racing',
            title: 'BEACH BUGGY RACING 2',
            description: 'Kart racing with power-ups',
            image: 'images/game-covers/beachbuggycover.jpg',
            badge: 'Racing',
            rating: '4.2',
            size: '1 GB'
        },
        {
            id: 'fc26',
            title: 'FC 26',
            description: 'Football simulation video game',
            image: 'images/game-covers/fc26cover.jpeg',
            badge: 'Sports',
            rating: '4.8',
            size: '57 GB'
        },
        {
            id: 'nba-2k24',
            title: 'NBA 2K24',
            description: 'Basketball simulation with realistic gameplay',
            image: 'images/game-covers/nba2k24cover.jpg',
            badge: 'Sports',
            rating: '4.3',
            size: '110 GB'
        }
    ],
        'open-world': [
        {
            id: 'uncharted-4',
            title: 'UNCHARTED 4: A THIEF\'S END',
            description: 'Epic treasure hunting adventure worldwide',
            image: 'https://image.api.playstation.com/vulcan/img/rnd/202010/2621/4M9lI9qWLc4kefY7THsXKLyA.png',
            badge: 'Adventure',
            rating: '4.8',
            size: '60 GB'
        },
        {
            id: 'horizon-forbidden-west',
            title: 'HORIZON FORBIDDEN WEST',
            description: 'Futuristic tribal hunter in vast wilderness',
            image: 'https://image.api.playstation.com/vulcan/img/rnd/202107/3100/1dyyZ1Ccy9eSu97L2MFpF4c8.png',
            badge: 'Action RPG',
            rating: '4.7',
            size: '90 GB'
        },
        {
            id: 'ghost-of-tsushima',
            title: 'GHOST OF TSUSHIMA',
            description: 'Samurai epic in feudal Japan',
            image: 'https://image.api.playstation.com/vulcan/img/rnd/202010/2621/4M9lI9qWLc4kefY7THsXKLyA.png',
            badge: 'Action',
            rating: '4.9',
            size: '50 GB'
        },
        {
            id: 'spider-man-remastered',
            title: 'MARVEL\'S SPIDER-MAN REMASTERED',
            description: 'Web-swinging through New York City',
            image: 'https://image.api.playstation.com/vulcan/img/rnd/202011/1021/eIOdN2FUULyWJp6w8f0c8Q9L.png',
            badge: 'Action',
            rating: '4.8',
            size: '55 GB'
        },
        {
            id: 'god-of-war-ragnarok',
            title: 'GOD OF WAR RAGNARÖK',
            description: 'Norse mythology father-son journey',
            image: 'https://image.api.playstation.com/vulcan/ap/rnd/202207/1210/4xJ8XB3bx888hPHq0WyDOIRn.png',
            badge: 'Action',
            rating: '4.9',
            size: '85 GB'
        },
        {
            id: 'red-dead-redemption-2',
            title: 'RED DEAD REDEMPTION 2',
            description: 'Western outlaw life simulation',
            image: 'https://image.api.playstation.com/cdn/UP1004/CUSA03041_00/Hpl5MtwQgOVF9vJqlfui6SDB5Dy4oBSq.png',
            badge: 'Action',
            rating: '4.9',
            size: '150 GB'
        },
        {
            id: 'assassins-creed-valhalla',
            title: 'ASSASSIN\'S CREED VALHALLA',
            description: 'Viking raider in Dark Ages England',
            image: 'https://image.api.playstation.com/vulcan/img/rnd/202010/0220/4a3M0kK2WNJmTBGYhO7U0jBp.png',
            badge: 'Action RPG',
            rating: '4.5',
            size: '110 GB'
        },
        {
            id: 'elden-ring',
            title: 'ELDEN RING',
            description: 'Dark fantasy open-world adventure',
            image: 'https://image.api.playstation.com/vulcan/ap/rnd/202107/1612/4qkX1tG6fKGBb4wH0d5qy3h5.png',
            badge: 'RPG',
            rating: '4.9',
            size: '60 GB'
        },
        {
            id: 'gtav',
            title: 'GRAND THEFT AUTO V',
            description: 'Crime drama in Los Santos',
            image: 'https://image.api.playstation.com/vulcan/img/rnd/202010/2618/w9z1W8u6f2QmLUqaLRqmfJk8.png',
            badge: 'Action',
            rating: '4.8',
            size: '95 GB'
        },
        {
            id: 'the-legend-of-zelda',
            title: 'THE LEGEND OF ZELDA: BREATH OF THE WILD',
            description: 'Hyrule exploration and puzzle solving',
            image: 'https://assets.nintendo.com/image/upload/c_fill,w_1200/q_auto:best/f_auto/dpr_2.0/ncom/software/switch/70010000000025/7137262b7a2d921d564413d3b161aec36c3c7b8b0b8a6b6d3113b6ebc8ad5c80',
            badge: 'Adventure',
            rating: '4.9',
            size: '45 GB'
        },
        {
            id: 'days-gone',
            title: 'DAYS GONE',
            description: 'Post-apocalyptic motorcycle survival',
            image: 'https://image.api.playstation.com/vulcan/img/rnd/202010/2621/4M9lI9qWLc4kefY7THsXKLyA.png',
            badge: 'Action',
            rating: '4.3',
            size: '70 GB'
        },
        {
            id: 'far-cry-6',
            title: 'FAR CRY 6',
            description: 'Guerrilla warfare on tropical island',
            image: 'https://image.api.playstation.com/vulcan/ap/rnd/202105/2817/1c4d7c6f8f4d4c6b8f4d4c6b8f4d4c6b.png',
            badge: 'FPS',
            rating: '4.2',
            size: '80 GB'
        },
        {
            id: 'death-stranding',
            title: 'DEATH STRANDING',
            description: 'Post-apocalyptic delivery simulator',
            image: 'https://image.api.playstation.com/vulcan/img/rnd/202010/2621/4M9lI9qWLc4kefY7THsXKLyA.png',
            badge: 'Action',
            rating: '4.4',
            size: '65 GB'
        },
        {
            id: 'watch-dogs-legion',
            title: 'WATCH DOGS: LEGION',
            description: 'Hackers rebellion in futuristic London',
            image: 'https://image.api.playstation.com/vulcan/ap/rnd/202010/0220/4a3M0kK2WNJmTBGYhO7U0jBp.png',
            badge: 'Action',
            rating: '4.1',
            size: '75 GB'
        },
        {
            id: 'infamous-second-son',
            title: 'INFAMOUS: SECOND SON',
            description: 'Superpowered vigilante in Seattle',
            image: 'https://image.api.playstation.com/vulcan/img/rnd/202010/2621/4M9lI9qWLc4kefY7THsXKLyA.png',
            badge: 'Action',
            rating: '4.5',
            size: '40 GB'
        },
        {
            id: 'just-cause-4',
            title: 'JUST CAUSE 4',
            description: 'Chaos and destruction simulator',
            image: 'https://image.api.playstation.com/cdn/UP4000/CUSA11875_00/8Y1f7c1q3yG2q3yG2q3yG2q3yG2q3yG2.png',
            badge: 'Action',
            rating: '4.0',
            size: '85 GB'
        },
        {
            id: 'middle-earth-shadow',
            title: 'MIDDLE-EARTH: SHADOW OF WAR',
            description: 'Lord of the Rings nemesis system',
            image: 'https://image.api.playstation.com/cdn/UP4000/CUSA05620_00/8Y1f7c1q3yG2q3yG2q3yG2q3yG2q3yG2.png',
            badge: 'Action RPG',
            rating: '4.6',
            size: '90 GB'
        },
        {
            id: 'dragon-age-inquisition',
            title: 'DRAGON AGE: INQUISITION',
            description: 'Fantasy RPG with deep storytelling',
            image: 'https://image.api.playstation.com/cdn/UP4000/CUSA01052_00/8Y1f7c1q3yG2q3yG2q3yG2q3yG2q3yG2.png',
            badge: 'RPG',
            rating: '4.7',
            size: '45 GB'
        },
        {
            id: 'the-witcher-3',
            title: 'THE WITCHER 3: WILD HUNT',
            description: 'Monster hunter in fantasy world',
            image: 'https://image.api.playstation.com/vulcan/img/rnd/202010/2621/4M9lI9qWLc4kefY7THsXKLyA.png',
            badge: 'RPG',
            rating: '4.9',
            size: '50 GB'
        },
        {
            id: 'cyberpunk-2077',
            title: 'CYBERPUNK 2077',
            description: 'Futuristic open-world RPG',
            image: 'https://image.api.playstation.com/vulcan/ap/rnd/202011/0220/5eK2b3b5b5b5b5b5b5b5b5b5b5b5b5b.png',
            badge: 'RPG',
            rating: '4.5',
            size: '70 GB'
        }
    ],
        'strategy-simulation': [
        {
            id: 'civilization-vi',
            title: 'SID MEIER\'S CIVILIZATION VI',
            description: 'Build an empire to stand the test of time',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/289070/header.jpg',
            badge: 'Strategy',
            rating: '4.8',
            size: '15 GB'
        },
        {
            id: 'cities-skylines',
            title: 'CITIES: SKYLINES',
            description: 'Modern city-building and management simulation',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/255710/header.jpg',
            badge: 'Simulation',
            rating: '4.7',
            size: '8 GB'
        },
        {
            id: 'total-war-warhammer',
            title: 'TOTAL WAR: WARHAMMER III',
            description: 'Epic fantasy strategy with real-time battles',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1142710/header.jpg',
            badge: 'Strategy',
            rating: '4.6',
            size: '120 GB'
        },
        {
            id: 'euro-truck-simulator',
            title: 'EURO TRUCK SIMULATOR 2',
            description: 'Long-haul truck driving across Europe',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/227300/header.jpg',
            badge: 'Simulation',
            rating: '4.8',
            size: '12 GB'
        },
        {
            id: 'crusader-kings',
            title: 'CRUSADER KINGS III',
            description: 'Medieval dynasty and realm management',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1158310/header.jpg',
            badge: 'Strategy',
            rating: '4.7',
            size: '8 GB'
        },
        {
            id: 'planet-zoo',
            title: 'PLANET ZOO',
            description: 'Build and manage your ultimate zoo',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/703080/header.jpg',
            badge: 'Simulation',
            rating: '4.6',
            size: '16 GB'
        },
        {
            id: 'xcom-2',
            title: 'XCOM 2',
            description: 'Tactical combat against alien invasion',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/268500/header.jpg',
            badge: 'Strategy',
            rating: '4.7',
            size: '45 GB'
        },
        {
            id: 'microsoft-flight-simulator',
            title: 'MICROSOFT FLIGHT SIMULATOR',
            description: 'Most realistic flight simulation experience',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1250410/header.jpg',
            badge: 'Simulation',
            rating: '4.8',
            size: '150 GB'
        },
        {
            id: 'starcraft-ii',
            title: 'STARCRAFT II',
            description: 'Epic real-time space strategy',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/212480/header.jpg',
            badge: 'Strategy',
            rating: '4.8',
            size: '30 GB'
        },
        {
            id: 'farming-simulator',
            title: 'FARMING SIMULATOR 22',
            description: 'Modern farming and agriculture simulation',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1248130/header.jpg',
            badge: 'Simulation',
            rating: '4.4',
            size: '35 GB'
        },
        {
            id: 'age-of-empires',
            title: 'AGE OF EMPIRES IV',
            description: 'Historical real-time strategy classic',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1466860/header.jpg',
            badge: 'Strategy',
            rating: '4.5',
            size: '50 GB'
        },
        {
            id: 'planet-coaster',
            title: 'PLANET COASTER',
            description: 'Theme park design and management simulation',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/493340/header.jpg',
            badge: 'Simulation',
            rating: '4.6',
            size: '8 GB'
        },
        {
            id: 'hearts-of-iron',
            title: 'HEARTS OF IRON IV',
            description: 'World War II grand strategy',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/394360/header.jpg',
            badge: 'Strategy',
            rating: '4.6',
            size: '4 GB'
        },
        {
            id: 'two-point-hospital',
            title: 'TWO POINT HOSPITAL',
            description: 'Humorous hospital management simulation',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/535930/header.jpg',
            badge: 'Simulation',
            rating: '4.5',
            size: '6 GB'
        },
        {
            id: 'company-of-heroes',
            title: 'COMPANY OF HEROES 3',
            description: 'Tactical WWII real-time strategy',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1677280/header.jpg',
            badge: 'Strategy',
            rating: '4.3',
            size: '40 GB'
        },
        {
            id: 'railway-empire',
            title: 'RAILWAY EMPIRE 2',
            description: 'Railroad tycoon and management simulation',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1644320/header.jpg',
            badge: 'Simulation',
            rating: '4.2',
            size: '15 GB'
        },
        {
            id: 'endless-legend',
            title: 'ENDLESS LEGEND',
            description: 'Fantasy 4X strategy with unique factions',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/289130/header.jpg',
            badge: 'Strategy',
            rating: '4.6',
            size: '4 GB'
        },
        {
            id: 'the-sims-4',
            title: 'THE SIMS 4',
            description: 'Life simulation and virtual people',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1222670/header.jpg',
            badge: 'Simulation',
            rating: '4.3',
            size: '25 GB'
        },
        {
            id: 'frostpunk',
            title: 'FROSTPUNK',
            description: 'Society survival in frozen world',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/323190/header.jpg',
            badge: 'Strategy',
            rating: '4.7',
            size: '8 GB'
        },
        {
            id: 'workers-resources',
            title: 'WORKERS & RESOURCES: SOVIET REPUBLIC',
            description: 'Communist-era city building simulation',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/784150/header.jpg',
            badge: 'Simulation',
            rating: '4.5',
            size: '6 GB'
        }
    ],
    'horror-survival': [
        {
            id: 'resident-evil-village',
            title: 'RESIDENT EVIL VILLAGE',
            description: 'Survival horror in mysterious European village',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1196590/header.jpg',
            badge: 'Horror',
            rating: '4.7',
            size: '35 GB'
        },
        {
            id: 'the-last-of-us',
            title: 'THE LAST OF US PART I',
            description: 'Post-apocalyptic survival and emotional journey',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1888930/header.jpg',
            badge: 'Survival',
            rating: '4.9',
            size: '75 GB'
        },
        {
            id: 'dead-space',
            title: 'DEAD SPACE REMAKE',
            description: 'Sci-fi horror on abandoned spaceship',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1693980/header.jpg',
            badge: 'Horror',
            rating: '4.8',
            size: '50 GB'
        },
        {
            id: 'alien-isolation',
            title: 'ALIEN: ISOLATION',
            description: 'Hide from relentless alien creature',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/214490/header.jpg',
            badge: 'Horror',
            rating: '4.7',
            size: '35 GB'
        },
        {
            id: 'outlast',
            title: 'OUTLAST 2',
            description: 'Psychological horror in Arizona desert',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/414700/header.jpg',
            badge: 'Horror',
            rating: '4.4',
            size: '30 GB'
        },
        {
            id: 'the-forest',
            title: 'THE FOREST',
            description: 'Cannibal horror survival crafting',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/242760/header.jpg',
            badge: 'Survival',
            rating: '4.6',
            size: '5 GB'
        },
        {
            id: 'subnautica',
            title: 'SUBNAUTICA',
            description: 'Underwater survival with deep-sea horrors',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/264710/header.jpg',
            badge: 'Survival',
            rating: '4.8',
            size: '15 GB'
        },
        {
            id: 'phasmophobia',
            title: 'PHASMOPHOBIA',
            description: 'Ghost hunting cooperative horror',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/739630/header.jpg',
            badge: 'Horror',
            rating: '4.7',
            size: '21 GB'
        },
        {
            id: 'sons-of-the-forest',
            title: 'SONS OF THE FOREST',
            description: 'Sequel to cannibal survival horror',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1326470/header.jpg',
            badge: 'Survival',
            rating: '4.5',
            size: '20 GB'
        },
        {
            id: 'amnesia-the-bunker',
            title: 'AMNESIA: THE BUNKER',
            description: 'World War I horror survival',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1944430/header.jpg',
            badge: 'Horror',
            rating: '4.3',
            size: '25 GB'
        },
        {
            id: 'green-hell',
            title: 'GREEN HELL',
            description: 'Amazon rainforest survival simulator',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/815370/header.jpg',
            badge: 'Survival',
            rating: '4.4',
            size: '8 GB'
        },
        {
            id: 'visage',
            title: 'VISAGE',
            description: 'Psychological horror in haunted house',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/594550/header.jpg',
            badge: 'Horror',
            rating: '4.5',
            size: '20 GB'
        },
        {
            id: 'project-zomboid',
            title: 'PROJECT ZOMBOID',
            description: 'Hardcore zombie survival RPG',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/108600/header.jpg',
            badge: 'Survival',
            rating: '4.8',
            size: '5 GB'
        },
        {
            id: 'state-of-decay',
            title: 'STATE OF DECAY 2',
            description: 'Zombie survival community management',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/495420/header.jpg',
            badge: 'Survival',
            rating: '4.3',
            size: '30 GB'
        },
        {
            id: 'the-long-dark',
            title: 'THE LONG DARK',
            description: 'First-person winter survival simulation',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/305620/header.jpg',
            badge: 'Survival',
            rating: '4.6',
            size: '15 GB'
        },
        {
            id: 'soma',
            title: 'SOMA',
            description: 'Deep-sea sci-fi horror',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/282140/header.jpg',
            badge: 'Horror',
            rating: '4.7',
            size: '25 GB'
        },
        {
            id: 'dont-starve',
            title: 'DON\'T STARVE TOGETHER',
            description: 'Gothic survival crafting adventure',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/322330/header.jpg',
            badge: 'Survival',
            rating: '4.8',
            size: '3 GB'
        },
        {
            id: 'until-dawn',
            title: 'UNTIL DAWN',
            description: 'Interactive teen horror story',
            image: 'https://image.api.playstation.com/cdn/UP9000/CUSA00775_00/yZQ5XQ5XQ5XQ5XQ5XQ5XQ5XQ5XQ5XQ5.png',
            badge: 'Horror',
            rating: '4.5',
            size: '45 GB'
        },
        {
            id: 'the-evil-within',
            title: 'THE EVIL WITHIN 2',
            description: 'Psychological survival horror nightmare',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/601430/header.jpg',
            badge: 'Horror',
            rating: '4.5',
            size: '40 GB'
        },
        {
            id: 'raft',
            title: 'RAFT',
            description: 'Open ocean survival crafting',
            image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/648800/header.jpg',
            badge: 'Survival',
            rating: '4.6',
            size: '10 GB'
        }
    ]
};

// ========== MOBILE FUNCTIONALITY ==========

// Mobile viewport helper
function setupMobileViewport() {
    // Fix for mobile viewport height
    function setVH() {
        let vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    // Initialize and update on resize/orientation change
    setVH();
    window.addEventListener('resize', setVH);
    window.addEventListener('orientationchange', setVH);
    
    // Touch device detection
    function isTouchDevice() {
        return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    }
    
    // Add touch class for CSS targeting
    if (isTouchDevice()) {
        document.body.classList.add('touch-device');
    }
}

// Mobile menu functionality
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent event bubbling
            navMenu.classList.toggle('active');
            
            // Toggle menu icon
            const icon = this.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                if (mobileMenuBtn.querySelector('i')) {
                    mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                    mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                }
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.nav-container') && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                if (mobileMenuBtn.querySelector('i')) {
                    mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                    mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                }
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                if (mobileMenuBtn.querySelector('i')) {
                    mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                    mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                }
            }
        });
    }
}

// Mobile search enhancements
function setupMobileSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchSuggestions = document.getElementById('searchSuggestions');
    
    if (!searchInput) return;
    
    // Prevent zoom on iOS when focusing search
    searchInput.addEventListener('touchstart', function() {
        this.style.fontSize = '16px';
    });
    
    // Close suggestions when tapping outside on mobile
    document.addEventListener('touchstart', function(e) {
        if (!e.target.closest('.search-wrapper') && !e.target.classList.contains('search-input')) {
            searchSuggestions.classList.remove('active');
        }
    });
    
    // Improved touch handling for search suggestions
    document.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('touchstart', function() {
            this.classList.add('active');
        });
        
        item.addEventListener('touchend', function() {
            this.classList.remove('active');
        });
    });
}

// ========== SEARCH FUNCTIONALITY ==========

// Get all games from all categories for global search
function getAllGames() {
    const allGames = [];
    
    // Add games from gameDetails (featured games)
    Object.keys(gameDetails).forEach(gameId => {
        allGames.push({
            id: gameId,
            title: gameDetails[gameId].title,
            category: 'Featured',
            badge: gameDetails[gameId].badge
        });
    });
    
    // Add games from categoryGames
    Object.keys(categoryGames).forEach(category => {
        categoryGames[category].forEach(game => {
            allGames.push({
                id: game.id,
                title: game.title,
                category: category.replace('-', ' ').toUpperCase(),
                badge: game.badge
            });
        });
    });
    
    return allGames;
}

// Smart search with fuzzy matching
function searchGames(query, games) {
    if (!query) return [];
    
    const normalizedQuery = query.toLowerCase().replace(/[^a-z0-9]/g, '');
    
    return games.filter(game => {
        const normalizedTitle = game.title.toLowerCase().replace(/[^a-z0-9]/g, '');
        
        // Exact match
        if (normalizedTitle.includes(normalizedQuery)) {
            return true;
        }
        
        // Fuzzy match for partial words
        const queryWords = normalizedQuery.split('');
        const titleWords = normalizedTitle.split('');
        
        let matchScore = 0;
        let queryIndex = 0;
        
        for (let i = 0; i < titleWords.length && queryIndex < queryWords.length; i++) {
            if (titleWords[i] === queryWords[queryIndex]) {
                matchScore++;
                queryIndex++;
            }
        }
        
        // If we matched at least 70% of query characters, consider it a match
        return matchScore >= normalizedQuery.length * 0.7;
    });
}

// Show search suggestions
function showSearchSuggestions(query) {
    const suggestionsContainer = document.getElementById('searchSuggestions');
    const allGames = getAllGames();
    
    if (suggestionsContainer) {
        suggestionsContainer.scrollTop = 0;
    }
    
    if (!query || query.length < 1) {
        suggestionsContainer.classList.remove('active');
        return;
    }
    
    const matchingGames = searchGames(query, allGames).slice(0, 8); // Limit to 8 suggestions
    
    if (matchingGames.length === 0) {
        suggestionsContainer.innerHTML = `
            <div class="suggestion-item">
                <i class="fas fa-search suggestion-icon"></i>
                <span class="suggestion-text">No games found for "${query}"</span>
            </div>
        `;
    } else {
        suggestionsContainer.innerHTML = matchingGames.map(game => `
            <div class="suggestion-item" data-game="${game.id}">
                <i class="fas fa-gamepad suggestion-icon"></i>
                <span class="suggestion-text">${game.title}</span>
                <span class="suggestion-category">${game.badge}</span>
            </div>
        `).join('');
        
        // Add "See all results" option
        if (matchingGames.length > 0) {
            suggestionsContainer.innerHTML += `
                <div class="suggestion-item suggestion-all-results" data-search="${query}">
                    <i class="fas fa-search suggestion-icon"></i>
                    <span class="suggestion-text">See all results for "${query}"</span>
                </div>
            `;
        }
    }
    
    suggestionsContainer.classList.add('active');
    
    // Add click events to suggestions
    document.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', function() {
            const gameId = this.getAttribute('data-game');
            const searchQuery = this.getAttribute('data-search');
            
            if (gameId) {
                openGameDetails(gameId);
                suggestionsContainer.classList.remove('active');
                document.getElementById('searchInput').value = '';
                
                // Close mobile menu if open
                const navMenu = document.getElementById('navMenu');
                const mobileMenuBtn = document.getElementById('mobileMenuBtn');
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    if (mobileMenuBtn && mobileMenuBtn.querySelector('i')) {
                        mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                        mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                    }
                }
            } else if (searchQuery) {
                performSearch(searchQuery);
                suggestionsContainer.classList.remove('active');
            }
        });
        
        // Add touch events for mobile
        item.addEventListener('touchstart', function() {
            this.style.background = 'rgba(255, 255, 255, 0.15)';
        });
        
        item.addEventListener('touchend', function() {
            this.style.background = '';
        });
    });
}

// Perform full search and show results in modal
function performSearch(query) {
    const allGames = getAllGames();
    const matchingGames = searchGames(query, allGames);
    
    // Use the category modal to display search results
    const modalTitle = document.getElementById('category-modal-title');
    const modalGrid = document.getElementById('category-modal-grid');
    
    modalTitle.textContent = `Search Results: "${query}" (${matchingGames.length} games found)`;
    modalGrid.innerHTML = '';
    
    if (matchingGames.length === 0) {
        modalGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--win10-text-secondary);">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                <h3>No games found for "${query}"</h3>
                <p>Try searching with different keywords</p>
            </div>
        `;
    } else {
        matchingGames.forEach(game => {
            const gameData = gameDetails[game.id] || findGameInCategories(game.id);
            
            if (gameData) {
                const gameCard = document.createElement('div');
                gameCard.className = 'category-game-card';
                gameCard.setAttribute('data-game', game.id);
                gameCard.innerHTML = `
                    <div class="category-game-image">
                        <img src="${gameData.images ? gameData.images[0] : 'https://via.placeholder.com/300x180/2d2d2d/cccccc?text=Game+Image'}" alt="${game.title}" onerror="this.src='https://via.placeholder.com/300x180/2d2d2d/cccccc?text=Game+Image'">
                        <div class="category-game-badge">${gameData.badge}</div>
                    </div>
                    <div class="category-game-info">
                        <h3 class="category-game-title">${game.title}</h3>
                        <p class="category-game-description">${gameData.description}</p>
                        <div class="category-game-meta">
                            <span class="category-game-rating">★ ${gameData.rating}</span>
                            <span class="category-game-size">${gameData.size}</span>
                        </div>
                    </div>
                `;
                
                gameCard.addEventListener('click', function() {
                    openGameDetails(game.id);
                });
                
                // Add touch events for mobile
                gameCard.addEventListener('touchstart', function() {
                    this.style.transform = 'translateY(-2px)';
                });
                
                gameCard.addEventListener('touchend', function() {
                    this.style.transform = '';
                });
                
                modalGrid.appendChild(gameCard);
            }
        });
    }
    
    // Show the modal
    document.getElementById('category-modal').style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Close mobile menu if open
    const navMenu = document.getElementById('navMenu');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    if (navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        if (mobileMenuBtn && mobileMenuBtn.querySelector('i')) {
            mobileMenuBtn.querySelector('i').classList.remove('fa-times');
            mobileMenuBtn.querySelector('i').classList.add('fa-bars');
        }
    }
}

// Helper function to find game in categories
function findGameInCategories(gameId) {
    for (const category in categoryGames) {
        const game = categoryGames[category].find(g => g.id === gameId);
        if (game) {
            return {
                title: game.title,
                description: game.description,
                badge: game.badge,
                rating: game.rating,
                size: game.size,
                images: [game.image]
            };
        }
    }
    return null;
}

// ========== EXISTING FUNCTIONS ==========

// Open game details when clicking a game card
function openGameDetails(gameId) {
    const game = gameDetails[gameId];
    if (game) {
        loadGameDetails(game);
        document.getElementById('game-details').style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Close mobile menu if open
        const navMenu = document.getElementById('navMenu');
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            if (mobileMenuBtn && mobileMenuBtn.querySelector('i')) {
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
            }
        }
    }
}

// Load game details into the popup
function loadGameDetails(game) {
    // Update YouTube iframe source instead of video element
    const video = document.querySelector('.hero-video');
    video.src = game.video;
    
    // Update images
    const gallery = document.getElementById('dynamic-gallery');
    gallery.innerHTML = game.images.map((img, index) => `
        <div class="gallery-item">
            <img src="${img}" alt="${game.title} Screenshot ${index + 1}" onclick="openImage(this.src)">
        </div>
    `).join('');
    
    // Update text content
    document.getElementById('dynamic-badge').textContent = game.badge;
    document.getElementById('dynamic-title').textContent = game.title;
    document.getElementById('dynamic-subtitle').textContent = game.subtitle;
    document.getElementById('dynamic-rating').textContent = game.rating;
    document.getElementById('dynamic-size').textContent = game.size;
    document.getElementById('dynamic-age').textContent = game.age;
    document.getElementById('dynamic-description').textContent = game.description;
    
    // Update features
    const featuresContainer = document.getElementById('dynamic-features');
    featuresContainer.innerHTML = game.features.map(feature => `
        <div class="feature">
            <i class="fas ${feature.icon}"></i>
            <h4>${feature.title}</h4>
            <p>${feature.desc}</p>
        </div>
    `).join('');
    
    // Update download link
    const downloadLink = document.querySelector('.download-btn-link');
    downloadLink.href = game.download;
}

// Close game details popup - FIXED VERSION
function closeGameDetails() {
    document.getElementById('game-details').style.display = 'none';
    
    // FIX: Only restore body overflow if category modal is NOT open
    const categoryModal = document.getElementById('category-modal');
    if (!categoryModal || categoryModal.style.display !== 'block') {
        document.body.style.overflow = 'auto';
    } else {
        // If category modal is still open, preserve its layout
        document.body.style.overflow = 'hidden';
        
        // Force the category modal grid to maintain its layout
        const modalGrid = document.getElementById('category-modal-grid');
        if (modalGrid) {
            // Trigger a reflow to fix the grid layout
            modalGrid.style.display = 'none';
            modalGrid.offsetHeight; // Force reflow
            modalGrid.style.display = 'grid';
        }
    }
    
    // Reset YouTube iframe instead of video
    const video = document.querySelector('.hero-video');
    if (video) {
        // Stop YouTube video by removing src (preserving the iframe for next use)
        video.src = '';
    }
}

// Image modal functions
function openImage(src) {
    document.getElementById('imageModal').style.display = 'flex';
    document.getElementById('modalImage').src = src;
}

function closeModal() {
    document.getElementById('imageModal').style.display = 'none';
}

// ========== NEWS SLIDER FUNCTIONALITY ==========

function setupNewsSlider() {
    let newsNext = document.querySelector('.news-next');
    let newsPrev = document.querySelector('.news-prev');

    if (newsNext && newsPrev) {
        newsNext.addEventListener('click', function(){
            let items = document.querySelectorAll('.news-item');
            document.querySelector('.news-slide').appendChild(items[0]);
            updateNewsPositions();
        });

        newsPrev.addEventListener('click', function(){
            let items = document.querySelectorAll('.news-item');
            document.querySelector('.news-slide').prepend(items[items.length - 1]);
            updateNewsPositions();
        });

        // Add touch events for mobile
        newsNext.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        newsNext.addEventListener('touchend', function() {
            this.style.transform = '';
        });
        
        newsPrev.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        newsPrev.addEventListener('touchend', function() {
            this.style.transform = '';
        });

        // Initialize the slider
        updateNewsPositions();
    }
}

function updateNewsPositions() {
    let items = document.querySelectorAll('.news-item');
    
    // Reset all content displays
    items.forEach(item => {
        const content = item.querySelector('.news-content');
        if (content) {
            content.style.display = 'none';
        }
    });
    
    // Show content for the second item (active slide)
    if(items[1]) {
        const content = items[1].querySelector('.news-content');
        if (content) {
            content.style.display = 'block';
        }
    }
}

// ========== SCROLL EFFECTS ==========
function setupScrollEffects() {
    // Scroll spy navigation
    setupScrollSpy();
    
    // Existing parallax and fade effects
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        const homeHeight = document.getElementById('home').offsetHeight;
        const videoOverlay = document.querySelector('.video-overlay');
        const homeContent = document.querySelector('.home-content');
        
        // Calculate how far we've scrolled (0 to 1)
        const scrollProgress = scrollPosition / homeHeight;
        
        // Fade out home content as we scroll
        if (homeContent) {
            homeContent.style.opacity = 1 - (scrollProgress * 1.5);
            homeContent.style.transform = `translateY(${scrollProgress * 30}px)`;
        }
        
        // Fade out video overlay
        if (videoOverlay) {
            videoOverlay.style.opacity = 1 - scrollProgress;
        }
    });
}

// ========== SCROLL SPY NAVIGATION ==========
function setupScrollSpy() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Throttle function for performance
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }
    
    function updateActiveNav() {
        let currentSection = '';
        const scrollPosition = window.scrollY + 100; // Offset for better detection
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = sectionId;
            }
        });
        
        // Update nav links
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').substring(1); // Remove #
            if (href === currentSection) {
                link.classList.add('active');
            }
        });
    }
    
    // Throttled scroll event for better performance
    window.addEventListener('scroll', throttle(updateActiveNav, 100));
    
    // Initial call to set active section on page load
    updateActiveNav();
}

// ========== NAVIGATION ==========
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
            
            // Smooth scroll to section
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
            
            // Close mobile menu if open
            const navMenu = document.getElementById('navMenu');
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                if (mobileMenuBtn && mobileMenuBtn.querySelector('i')) {
                    mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                    mobileMenuBtn.querySelector('i').classList.add('fa-bars');
                }
            }
        });
    });
}

// ========== VIDEO RESIZING ==========
function setupVideoResize() {
    const video = document.getElementById('bg-video');
    
    function resizeVideo() {
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        if (width / height > 16 / 9) {
            video.style.width = '100%';
            video.style.height = 'auto';
        } else {
            video.style.width = 'auto';
            video.style.height = '100%';
        }
    }
    
    if (video) {
        window.addEventListener('resize', resizeVideo);
        window.addEventListener('orientationchange', resizeVideo);
        resizeVideo();
    }
}

// ========== GAME CARDS CLICK ==========
function setupGameCards() {
    const gameContainers = document.querySelectorAll('.game-container');
    
    gameContainers.forEach(container => {
        container.addEventListener('click', function() {
            const gameId = this.getAttribute('data-game');
            openGameDetails(gameId);
        });
        
        // Add touch feedback for mobile
        container.addEventListener('touchstart', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        container.addEventListener('touchend', function() {
            this.style.transform = '';
        });
    });
}

// ========== CLOSE MODALS ON CLICK OUTSIDE ==========
function setupModalCloses() {
    // Close modals when clicking outside
    document.addEventListener('click', function(e) {
        if (e.target.id === 'imageModal') {
            closeModal();
        }
        if (e.target.id === 'category-modal') {
            closeCategoryModal();
        }
        if (e.target.id === 'game-details') {
            closeGameDetails();
        }
        if (!e.target.closest('.search-wrapper') && !e.target.classList.contains('search-input')) {
            document.getElementById('searchSuggestions').classList.remove('active');
        }
    });
    
    // Close modals with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
            closeGameDetails();
            closeCategoryModal();
            document.getElementById('searchSuggestions').classList.remove('active');
        }
    });
}

// ========== CATEGORY MODAL FUNCTIONS ==========
// Open category modal with games - FIXED VERSION
function openCategoryModal(category) {
    const games = categoryGames[category];
    if (!games) return;
    
    // Update modal title
    const categoryTitle = document.querySelector(`[data-category="${category}"] .category-title`).textContent;
    document.getElementById('category-modal-title').textContent = `${categoryTitle} Games`;
    
    // Load games into modal grid
    const modalGrid = document.getElementById('category-modal-grid');
    modalGrid.innerHTML = '';
    
    games.forEach(game => {
        const gameCard = document.createElement('div');
        gameCard.className = 'category-game-card';
        gameCard.setAttribute('data-game', game.id);
        gameCard.innerHTML = `
            <div class="category-game-image">
                <img src="${game.image}" alt="${game.title}" onerror="this.src='https://via.placeholder.com/300x180/2d2d2d/cccccc?text=Game+Image'">
                <div class="category-game-badge">${game.badge}</div>
            </div>
            <div class="category-game-info">
                <h3 class="category-game-title">${game.title}</h3>
                <p class="category-game-description">${game.description}</p>
                <div class="category-game-meta">
                    <span class="category-game-rating">★ ${game.rating}</span>
                    <span class="category-game-size">${game.size}</span>
                </div>
            </div>
        `;
        
        // Add click event to open game details from modal
        gameCard.addEventListener('click', function() {
            openCategoryGameDetails(game.id);
        });
        
        // Add touch feedback for mobile
        gameCard.addEventListener('touchstart', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        gameCard.addEventListener('touchend', function() {
            this.style.transform = '';
        });
        
        modalGrid.appendChild(gameCard);
    });
    
    // Show the modal
    document.getElementById('category-modal').style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // FIX: Auto-scroll to top when opening category
    const modalBody = document.querySelector('.category-modal-body');
    if (modalBody) {
        modalBody.scrollTop = 0;
    }
    
    // FIX: Ensure proper grid layout
    setTimeout(() => {
        const modalGrid = document.getElementById('category-modal-grid');
        if (modalGrid) {
            modalGrid.style.display = 'grid';
        }
    }, 10);
    
    // Close mobile menu if open
    const navMenu = document.getElementById('navMenu');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    if (navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        if (mobileMenuBtn && mobileMenuBtn.querySelector('i')) {
            mobileMenuBtn.querySelector('i').classList.remove('fa-times');
            mobileMenuBtn.querySelector('i').classList.add('fa-bars');
        }
    }
}

// Close category modal - FIXED VERSION
function closeCategoryModal() {
    document.getElementById('category-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Update category cards to open modal instead
function setupCategoryCards() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            openCategoryModal(category);
        });
        
        // Add touch feedback for mobile
        card.addEventListener('touchstart', function() {
            this.style.transform = 'translateY(-4px)';
        });
        
        card.addEventListener('touchend', function() {
            this.style.transform = '';
        });
    });
}

// Handle game details for category games
function openCategoryGameDetails(gameId) {
    // Check if the game exists in our gameDetails object
    if (gameDetails[gameId]) {
        // Use our game details system
        openGameDetails(gameId);
    } else {
        // For games that aren't in our details, show a message
        alert(`Game details for this title are coming soon!`);
    }
}

// ========== SEARCH SETUP ==========
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchSuggestions = document.getElementById('searchSuggestions');
    
    if (!searchInput) return;
    
    // Input event for real-time suggestions
    searchInput.addEventListener('input', function(e) {
        const query = e.target.value.trim();
        showSearchSuggestions(query);
    });
    
    // Enter key to perform search
    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            const query = e.target.value.trim();
            if (query) {
                performSearch(query);
                searchSuggestions.classList.remove('active');
            }
        }
    });
    
    // Keyboard navigation for suggestions
    searchInput.addEventListener('keydown', function(e) {
        const suggestions = document.querySelectorAll('.suggestion-item');
        const activeSuggestion = document.querySelector('.suggestion-item.active');
        
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (!activeSuggestion) {
                suggestions[0]?.classList.add('active');
            } else {
                const next = activeSuggestion.nextElementSibling;
                if (next) {
                    activeSuggestion.classList.remove('active');
                    next.classList.add('active');
                }
            }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (activeSuggestion) {
                const prev = activeSuggestion.previousElementSibling;
                if (prev) {
                    activeSuggestion.classList.remove('active');
                    prev.classList.add('active');
                }
            }
        } else if (e.key === 'Enter' && activeSuggestion) {
            e.preventDefault();
            activeSuggestion.click();
        }
    });
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', function() {
    // Mobile functionality first
    setupMobileViewport();
    setupMobileMenu();
    setupMobileSearch();
    
    // Existing functionality
    setupNavigation();
    setupVideoResize();
    setupGameCards();
    setupScrollEffects(); // This now includes scroll spy
    setupModalCloses();
    setupNewsSlider();
    setupCategoryCards();
    setupSearch();
    
    // Add animation on scroll for category cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe category cards for scroll animations
    document.querySelectorAll('.category-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    console.log('GameVille loaded successfully! 🎮');
});

// Scroll to category section
function scrollToCategory() {
    const categorySection = document.getElementById('category');
    if (categorySection) {
        categorySection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Email validation
document.addEventListener('DOMContentLoaded', function() {
    const subscribeForm = document.getElementById('subscribeForm');
    const validationDropdown = document.getElementById('validationDropdown');

    if (subscribeForm) {
        subscribeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('.email-input');
            const email = emailInput.value.trim();
            const hasAtSymbol = email.includes('@');
            const hasDomain = /\.(com|lk|org|net|edu|gov|io|co)/i.test(email);
            
            // Update validation items
            const validationItems = validationDropdown.querySelectorAll('.validation-item');
            validationItems[0].className = hasAtSymbol ? 'validation-item valid' : 'validation-item invalid';
            validationItems[1].className = hasDomain ? 'validation-item valid' : 'validation-item invalid';
            
            if (hasAtSymbol && hasDomain) {
                validationDropdown.classList.remove('show');
                alert('Thank you for subscribing!');
                emailInput.value = '';
            } else {
                validationDropdown.classList.add('show');
            }
        });

        // Hide dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!subscribeForm.contains(e.target)) {
                validationDropdown.classList.remove('show');
            }
        });
    }

    // Video autoplay
    const video = document.getElementById('aboutVideo');
    if (video) {
        let videoStarted = false;
        
        function checkScroll() {
            if (videoStarted) return;
            
            const rect = document.getElementById('aboutSection').getBoundingClientRect();
            if (rect.top < window.innerHeight - 100) {
                video.play().catch(e => {
                    console.log('Video play failed');
                });
                videoStarted = true;
            }
        }
        
        window.addEventListener('scroll', checkScroll);
        checkScroll();
    }
});