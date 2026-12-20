// Rock Werchter Quiz 1995 – nu. Het juiste antwoord staat telkens EERST in "o"; de quiz schudt de volgorde zelf.
// Soorten media: sp = Spotify-nummer (verborgen speler), yt = YouTube-clip, img = afbeelding (fx: blur of pix), txt = enkel tekst.
const SC = h => 'https://i.scdn.co/image/' + h;
const COVER = h => ({ src: SC('ab67616d0000b273' + h), alt: SC('ab67616d00001e02' + h) });
const ARTIST = h => ({ src: SC('ab6761610000e5eb' + h), alt: SC('ab67616100005174' + h) });

const ROUNDS = [
  {
    name: 'Intro’s', sub: 'Herken de band na een paar seconden intro.', time: 30,
    trial: [
      { m: { k: 'sp', id: '3dPQuX8Gs42Y7b454ybpMR' }, q: 'Welke band hoor je?', o: ['The White Stripes', 'The Black Keys', 'Royal Blood', 'Queens of the Stone Age'], info: 'Seven Nation Army. The White Stripes stonden op Werchter in 2002 en 2007.' },
      { m: { k: 'sp', id: '0ntQJM78wzOLVeCUAW7Y45' }, q: 'Welke band hoor je?', o: ['Kings of Leon', 'The Killers', 'Snow Patrol', 'Kaiser Chiefs'], info: 'Sex on Fire. Kings of Leon werden vaste gasten: 2009, 2011, 2013, 2014 en 2017.' },
    ],
    qs: [
      { m: { k: 'sp', id: '20I8RduZC2PWMWTDCZuuAN' }, q: 'Welke band hoor je?', o: ['Franz Ferdinand', 'Kaiser Chiefs', 'Bloc Party', 'The Strokes'], info: 'Take Me Out. Franz Ferdinand stond op Werchter in 2006 en 2009.' },
      { m: { k: 'sp', id: '0KzAbK6nItSqNh8q70tb0K' }, q: 'Welke band hoor je?', o: ['Pixies', 'Sonic Youth', 'The Breeders', 'Pavement'], info: 'Where Is My Mind?. Pixies speelden op Werchter in 2004 en 2014.' },
      { m: { k: 'sp', id: '3XTefle3zvDkjgS1Fiq14A' }, q: 'Welke act hoor je?', o: ['Faithless', 'The Chemical Brothers', 'Moby', 'Massive Attack'], info: 'Insomnia. Faithless stond liefst zes keer op Werchter tussen 1999 en 2010.' },
      { m: { k: 'sp', id: '2UKARCqDrhkYDoVR4FN5Wi' }, q: 'Welke band hoor je?', o: ['Muse', 'Placebo', 'Editors', 'Thirty Seconds to Mars'], info: 'Plug In Baby. Muse debuteerde op Werchter in 2001.' },
      { m: { k: 'sp', id: '2Srd8Jgif3kc6ou6Z4pSYJ' }, q: 'Welke band hoor je?', o: ['Placebo', 'Muse', 'Garbage', 'Bush'], info: 'Every You Every Me. Placebo speelde onder meer in 1999, 2001, 2004, 2006, 2009 en 2014.' },
      { m: { k: 'sp', id: '48UPSzbZjgc449aqz8bxox' }, q: 'Welke band hoor je?', o: ['Red Hot Chili Peppers', 'Incubus', 'Foo Fighters', 'Live'], info: 'Californication. De Chili Peppers headlineden onder meer in 2002, 2006, 2012 en 2023.' },
      { m: { k: 'sp', id: '3AJwUDP919kvQ9QcozQPxg' }, q: 'Welke band hoor je?', o: ['Coldplay', 'Snow Patrol', 'Travis', 'Keane'], info: 'Yellow. Coldplay stond er in 2002, 2003, 2009 en 2011.' },
      { m: { k: 'sp', id: '3DQVgcqaP3iSMbaKsd57l5' }, q: 'Welke band hoor je?', o: ['Arctic Monkeys', 'Franz Ferdinand', 'Kaiser Chiefs', 'Bloc Party'], info: 'I Bet You Look Good on the Dancefloor. Arctic Monkeys speelden in 2007, 2011, 2014, 2018 en 2023.' },
    ]
  },
  {
    name: 'Albumhoes', sub: 'De hoes wordt langzaam scherper. Hoe sneller je antwoordt, hoe meer punten.', time: 30,
    trial: [
      { m: { k: 'img', fx: 'blur', ...COVER('c8b444df094279e70d0ed856') }, q: 'Van welke band is deze hoes?', o: ['Radiohead', 'Muse', 'Sigur Rós', 'Coldplay'], info: 'OK Computer (1997). Radiohead speelde dat jaar ook op Werchter.' },
      { m: { k: 'img', fx: 'blur', ...COVER('4ae1c4c5c45aabe565499163') }, q: 'Van welke band is deze hoes?', o: ['Arctic Monkeys', 'The Black Keys', 'Queens of the Stone Age', 'Kings of Leon'], info: 'AM (2013).' },
    ],
    qs: [
      { m: { k: 'img', fx: 'blur', ...COVER('2519d01c0cca06f134eeadd8') }, q: 'Van welke band is deze hoes?', o: ['Kings of Leon', 'The Killers', 'Snow Patrol', 'Editors'], info: 'Only by the Night (2008). Een jaar later speelden ze op Werchter.' },
      { m: { k: 'img', fx: 'blur', ...COVER('f05be6e0f6c59b1563b4e35e') }, q: 'Van welke band is deze hoes?', o: ['Placebo', 'Garbage', 'Bush', 'Muse'], info: 'Without You I’m Nothing (1998). Placebo stond er een jaar later.' },
      { m: { k: 'img', fx: 'blur', ...COVER('08a1b1e0674086d3f1995e1b') }, q: 'Van welke band is deze hoes?', o: ['Green Day', 'The Offspring', 'Blink-182', 'Sum 41'], info: 'American Idiot (2004). Een jaar later stond Green Day op Werchter.' },
      { m: { k: 'img', fx: 'blur', ...COVER('2cd7568f8895a3c031c2e2fb') }, q: 'Van welke band is deze hoes?', o: ['Linkin Park', 'Limp Bizkit', 'KoЯn', 'Deftones'], info: 'Hybrid Theory (2000).' },
      { m: { k: 'img', fx: 'blur', ...COVER('2d0e5ab5bd2e234fbcffa3e0') }, q: 'Van welke band is deze hoes?', o: ['Pearl Jam', 'Foo Fighters', 'Live', 'Counting Crows'], info: 'Ten (1991). Pearl Jam haalde Werchter pas in 2007, na twee afzeggingen.' },
      { m: { k: 'img', fx: 'blur', ...COVER('28933b808bfb4cbbd0385400') }, q: 'Van welke band is deze hoes?', o: ['Muse', 'Placebo', 'Editors', 'Thirty Seconds to Mars'], info: 'Black Holes and Revelations (2006).' },
      { m: { k: 'img', fx: 'blur', ...COVER('4bc9bcdbdc9ac34e37d8b6bb') }, q: 'Van welke band is deze hoes?', o: ['Foo Fighters', 'Queens of the Stone Age', 'Pearl Jam', 'Eels'], info: 'The Colour and the Shape (1997).' },
      { m: { k: 'img', fx: 'blur', ...COVER('de09e02aa7febf30b7c02d82') }, q: 'Van welke band is deze hoes?', o: ['Coldplay', 'Editors', 'Snow Patrol', 'Keane'], info: 'A Rush of Blood to the Head (2002).' },
    ]
  },
  {
    name: 'Live op Werchter', sub: 'Een stukje optreden op Rock Werchter. Welke band is het?', time: 40,
    trial: [
      { m: { k: 'yt', id: 'dLi6DNu2MPE', start: 30 }, q: 'Wie staat hier op het podium?', o: ['Arctic Monkeys', 'The Black Keys', 'Royal Blood', 'Kasabian'], info: 'Arctic Monkeys, 505, Rock Werchter 2023.' },
      { m: { k: 'yt', id: 'hc446aJ0Qdg', start: 20 }, q: 'Wie staat hier op het podium?', o: ['Metallica', 'Iron Maiden', 'Volbeat', 'Rammstein'], info: 'Metallica, Seek & Destroy, Rock Werchter 2022. Hun negende keer op Werchter.' },
    ],
    qs: [
      { m: { k: 'yt', id: '36Vkv_eCirw', start: 20 }, q: 'Wie staat hier op het podium?', o: ['Pearl Jam', 'Foo Fighters', 'Queens of the Stone Age', 'Kings of Leon'], info: 'Pearl Jam, Rearviewmirror, Rock Werchter 2018.' },
      { m: { k: 'yt', id: '-yN4WTGU_eQ', start: 30 }, q: 'Wie staat hier op het podium?', o: ['Foo Fighters', 'Green Day', 'Pearl Jam', 'Red Hot Chili Peppers'], info: 'Foo Fighters, Everlong, het slot van Rock Werchter 2024.' },
      { m: { k: 'yt', id: '2jeJohmL-0U', start: 40 }, q: 'Wie staat hier op het podium?', o: ['Mumford & Sons', 'The Lumineers', 'Noah Kahan', 'Kings of Leon'], info: 'Mumford & Sons, Hurt (cover van Nine Inch Nails), Rock Werchter 2019.' },
      { m: { k: 'yt', id: 'tv8ysJVOmMA', start: 20 }, q: 'Wie staat hier op het podium?', o: ['Radiohead', 'Sigur Rós', 'Arcade Fire', 'The National'], info: 'Radiohead, No Surprises, Rock Werchter 2017.' },
      { m: { k: 'yt', id: 'JzExV7x0pQs', start: 300 }, q: 'Wie staat hier op het podium?', o: ['Royal Blood', 'The Black Keys', 'Greta Van Fleet', 'Queens of the Stone Age'], info: 'Royal Blood, Rock Werchter 2022.' },
      { m: { k: 'yt', id: 'EJknB6fxpwU', start: 600 }, q: 'Wie staat hier op het podium?', o: ['Twenty One Pilots', 'Imagine Dragons', 'Thirty Seconds to Mars', 'Panic! at the Disco'], info: 'Twenty One Pilots, Rock Werchter 2022.' },
      { m: { k: 'yt', id: '94oEew1kiqA', start: 900 }, q: 'Wie staat hier op het podium?', o: ['Gorillaz', 'Massive Attack', 'The Chemical Brothers', 'Fred again..'], info: 'Gorillaz, Rock Werchter 2026.' },
      { m: { k: 'yt', id: 'gnTj-E282fc', start: 60 }, q: 'Wie staat hier op het podium?', o: ['Archive', 'Hooverphonic', 'Massive Attack', 'Editors'], info: 'Archive, Again, Rock Werchter 2024.' },
    ]
  },
  {
    name: 'Raad het jaar', sub: 'Drie acts uit dezelfde editie. Juist jaar = 1000 punten, elk jaar ernaast kost 150.', time: 35,
    trial: [
      { m: { k: 'txt', big: 'R.E.M. · The Cure · The Cranberries' }, q: 'In welk jaar stonden deze drie op Rock Werchter?', y: 1995, info: '1995, met ook Jeff Buckley, PJ Harvey en The Offspring.' },
      { m: { k: 'txt', big: 'David Bowie · Pulp · Neil Young & Crazy Horse' }, q: 'In welk jaar stonden deze drie op Rock Werchter?', y: 1996, info: '1996, het eerste tweedaagse festival. Ook Radiohead, Björk en Foo Fighters.' },
    ],
    qs: [
      { m: { k: 'txt', big: 'Nine Inch Nails · A Perfect Circle · Counting Crows' }, q: 'In welk jaar stonden deze drie op Rock Werchter?', y: 2000, info: '2000, met ook Oasis, The Cure en Hooverphonic.' },
      { m: { k: 'txt', big: 'Sting · Incubus · Fun Lovin’ Criminals' }, q: 'In welk jaar stonden deze drie op Rock Werchter?', y: 2001, info: '2001, met ook PJ Harvey, Muse en Sigur Rós.' },
      { m: { k: 'txt', big: 'Daft Punk · Jamiroquai · The Smashing Pumpkins' }, q: 'In welk jaar stonden deze drie op Rock Werchter?', y: 1997, info: '1997, met ook Radiohead, Beck en dEUS.' },
      { m: { k: 'txt', big: 'Blur · Marilyn Manson · Robbie Williams' }, q: 'In welk jaar stonden deze drie op Rock Werchter?', y: 1999, info: '1999, het eerste jaar enkel in Werchter.' },
      { m: { k: 'txt', big: 'Radiohead · Massive Attack · Coldplay' }, q: 'In welk jaar stonden deze drie op Rock Werchter?', y: 2003, info: '2003, de eerste vierdaagse editie.' },
      { m: { k: 'txt', big: 'Pearl Jam · The White Stripes · Arctic Monkeys' }, q: 'In welk jaar stonden deze drie op Rock Werchter?', y: 2007, info: '2007, met ook Muse en Metallica.' },
      { m: { k: 'txt', big: 'Foo Fighters · System of a Down · Blink-182' }, q: 'In welk jaar stonden deze drie op Rock Werchter?', y: 2017, info: '2017, met ook Radiohead en Linkin Park.' },
      { m: { k: 'txt', big: 'Linkin Park · Olivia Rodrigo · Deftones' }, q: 'In welk jaar stonden deze drie op Rock Werchter?', y: 2025, info: '2025, met ook Green Day en Sam Fender.' },
    ]
  },
  {
    name: 'Bandfoto', sub: 'Een foto die langzaam minder korrelig wordt. Wie is het?', time: 30,
    trial: [
      { m: { k: 'img', fx: 'pix', ...ARTIST('8885fa2ceadc7658d65e1121') }, q: 'Wie zie je hier?', o: ['Björk', 'PJ Harvey', 'Kelis', 'Robyn'], info: 'Björk: op Werchter in 1996, 1998 en 2003.' },
      { m: { k: 'img', fx: 'pix', ...ARTIST('f25f67b576294b05a9e4faa7') }, q: 'Wie zie je hier?', o: ['Nick Cave & The Bad Seeds', 'Iggy Pop', 'Jack White', 'Damon Albarn'], info: 'Nick Cave & The Bad Seeds: onder meer 1998, 2013 en 2018.' },
    ],
    qs: [
      { m: { k: 'img', fx: 'pix', ...ARTIST('719889798a431c8dc1dacbec') }, q: 'Wie zie je hier?', o: ['Jack White', 'Dan Auerbach', 'Josh Homme', 'Alex Turner'], info: 'Jack White: solo op Werchter in 2018, eerder met The White Stripes.' },
      { m: { k: 'img', fx: 'pix', ...ARTIST('000116231b02dee17059e358') }, q: 'Wie zie je hier?', o: ['Damon Albarn', 'Liam Gallagher', 'Thom Yorke', 'Jarvis Cocker'], info: 'Damon Albarn: solo in 2014, ook met Blur en Gorillaz.' },
      { m: { k: 'img', fx: 'pix', ...ARTIST('e0cf058473839f1c9f49937e') }, q: 'Wie zie je hier?', o: ['Lenny Kravitz', 'Pharrell Williams', 'Snoop Dogg', 'Jack White'], info: 'Lenny Kravitz: 1999, 2004, 2015 en 2024.' },
      { m: { k: 'img', fx: 'pix', ...ARTIST('21e6d14c3d8aab9887380d00') }, q: 'Wie zie je hier?', o: ['Iggy Pop', 'Nick Cave', 'Liam Gallagher', 'Damon Albarn'], info: 'Iggy Pop: 2016 en 2023.' },
      { m: { k: 'img', fx: 'pix', ...ARTIST('836eb0a7a82eb8f4133ee04d') }, q: 'Wie zie je hier?', o: ['Florence + The Machine', 'AURORA', 'Ellie Goulding', 'Björk'], info: 'Florence + The Machine: 2016 en 2019.' },
      { m: { k: 'img', fx: 'pix', ...ARTIST('aadc18cac8d48124357c38e6') }, q: 'Wie zie je hier?', o: ['Lady Gaga', 'Kylie Minogue', 'Pink', 'Dua Lipa'], info: 'Lady Gaga: Rock Werchter 2009.' },
      { m: { k: 'img', fx: 'pix', ...ARTIST('0c68f6c95232e716f0abee8d') }, q: 'Wie zie je hier?', o: ['Dua Lipa', 'Olivia Rodrigo', 'Ellie Goulding', 'Lady Gaga'], info: 'Dua Lipa: Rock Werchter 2024.' },
      { m: { k: 'img', fx: 'pix', ...ARTIST('1decc66f892626a9c14fb95d') }, q: 'Wie zie je hier?', o: ['PJ Harvey', 'Suzanne Vega', 'Björk', 'Florence + The Machine'], info: 'PJ Harvey: 1995 en 2001.' },
    ]
  },
  {
    name: 'Belgian pride', sub: 'Enkel Belgische acts. Wie hoor je?', time: 30,
    trial: [
      { m: { k: 'sp', id: '1pB3Ev17XfALe8GEDvv4nq' }, q: 'Welke Belgische band hoor je?', o: ['dEUS', 'Evil Superstars', 'Zita Swoon', 'Soulwax'], info: 'Suds & Soda. dEUS stond er onder meer in 1997, 2006 en 2008.' },
      { m: { k: 'sp', id: '5drK2kTE2mrUdV33iHWyrx' }, q: 'Welke Belgische band hoor je?', o: ['Hooverphonic', 'K’s Choice', 'Axelle Red', 'Sioen'], info: 'Mad About You. Hooverphonic speelde op Werchter in 2000.' },
    ],
    qs: [
      { m: { k: 'sp', id: '5nMaCWssqWOTZeBSCUOKk5' }, q: 'Welke Belgische band hoor je?', o: ['Soulwax', 'Goose', 'Vive la Fête', 'Das Pop'], info: 'NY Excuse. Soulwax zijn de broers Dewaele, ook bekend als 2 Many DJs.' },
      { m: { k: 'sp', id: '4VswyxPutcmt8Kk4Yhpvid' }, q: 'Welke Belgische band hoor je?', o: ['Arsenal', 'Gabriel Ríos', 'Hooverphonic', 'Novastar'], info: 'Lotuk.' },
      { m: { k: 'sp', id: '28PA3gq6AeM1JqgNKRqZRf' }, q: 'Welke Belgische band hoor je?', o: ['K’s Choice', 'Hooverphonic', 'Novastar', 'Admiral Freebee'], info: 'Not an Addict.' },
      { m: { k: 'sp', id: '38QT6vz5ZnWPSc10rFduZ0' }, q: 'Welke Belgische band hoor je?', o: ['Triggerfinger', 'The Black Box Revelation', 'School is Cool', 'Goose'], info: 'I Follow Rivers, hun cover van Lykke Li.' },
      { m: { k: 'sp', id: '7gQn565GPnnoKUcKQ2FSxB' }, q: 'Welke Belgische artiest hoor je?', o: ['Selah Sue', 'Angèle', 'Lady Linn', 'Ozark Henry'], info: 'Raggamuffin.' },
      { m: { k: 'sp', id: '4OTHQsOxitVClR8GqtwFFl' }, q: 'Welke Belgische act hoor je?', o: ['Oscar and the Wolf', 'Warhaus', 'Tourist LeMC', 'Bazart'], info: 'Princes.' },
      { m: { k: 'sp', id: '4dbc47eDkRtaddUuS3CInF' }, q: 'Welke Belgische band hoor je?', o: ['Balthazar', 'Warhaus', 'dEUS', 'Intergalactic Lovers'], info: 'Fever. Balthazar speelde ook het voorprogramma van Muse op Werchter Boutique 2013.' },
      { m: { k: 'sp', id: '5xhOwMiSMsFNJyjO1hxYxO' }, q: 'Welke Belgische act hoor je?', o: ['Netsky', 'Lost Frequencies', 'Dimitri Vegas & Like Mike', 'Stromae'], info: 'Rio. Netsky stond op Werchter in 2013.' },
    ]
  },
  {
    name: 'Vind de vreemde eend', sub: 'Drie van de vier stonden op Rock Werchter sinds 1995. Wie niet?', time: 30,
    trial: [
      { m: { k: 'txt' }, q: 'Wie speelde NIET op Rock Werchter?', o: ['Spice Girls', 'Oasis', 'Blur', 'Pulp'], info: 'Oasis (2000, 2009), Blur (1999, 2013) en Pulp (1996) wel. De Spice Girls nooit.' },
      { m: { k: 'txt' }, q: 'Wie speelde NIET op Rock Werchter?', o: ['Nirvana', 'Metallica', 'Iron Maiden', 'Rammstein'], info: 'Nirvana bestond in 1995 al niet meer.' },
    ],
    qs: [
      { m: { k: 'txt' }, q: 'Wie speelde NIET op Rock Werchter?', o: ['Whitney Houston', 'Björk', 'Massive Attack', 'Moby'], info: 'Björk, Massive Attack en Moby stonden er allemaal in 2003.' },
      { m: { k: 'txt' }, q: 'Wie speelde NIET op Rock Werchter?', o: ['Michael Jackson', 'Lenny Kravitz', 'Pharrell Williams', 'Snoop Dogg'], info: 'Snoop Dogg (2005) en Pharrell (2015) wel, Michael Jackson nooit.' },
      { m: { k: 'txt' }, q: 'Wie speelde NIET op Rock Werchter?', o: ['Taylor Swift', 'Coldplay', 'Muse', 'Kings of Leon'], info: 'Taylor Swift kwam nooit naar Werchter.' },
      { m: { k: 'txt' }, q: 'Wie speelde NIET op Rock Werchter?', o: ['Beyoncé', 'Lady Gaga', 'Pink', 'Kylie Minogue'], info: 'Lady Gaga (2009), Pink (2010, 2019) en Kylie (2019) wel.' },
      { m: { k: 'txt' }, q: 'Wie speelde NIET op Rock Werchter?', o: ['The Smiths', 'The Cure', 'Depeche Mode', 'New Order'], info: 'The Smiths stopten al in 1987. New Order speelde in 2005.' },
      { m: { k: 'txt' }, q: 'Wie speelde NIET op Rock Werchter?', o: ['Backstreet Boys', 'Daft Punk', 'The Chemical Brothers', 'Faithless'], info: 'Daft Punk speelde er in 1997.' },
      { m: { k: 'txt' }, q: 'Wie speelde NIET op Rock Werchter?', o: ['The Doors', 'Pearl Jam', 'Foo Fighters', 'Queens of the Stone Age'], info: 'The Doors: een beetje te vroeg.' },
      { m: { k: 'txt' }, q: 'Wie speelde NIET op Rock Werchter?', o: ['Joy Division', 'Radiohead', 'R.E.M.', 'Placebo'], info: 'Joy Division hield op in 1980.' },
    ]
  },
  {
    name: 'Raad de titel', sub: 'De band ken je wel. Maar hoe heet dit nummer?', time: 30,
    trial: [
      { m: { k: 'sp', id: '63OQupATfueTdZMWTxW03A', seek: 0 }, q: 'Radiohead. Welk nummer hoor je?', o: ['Karma Police', 'No Surprises', 'Paranoid Android', 'Street Spirit'], info: 'Karma Police, van OK Computer.' },
      { m: { k: 'sp', id: '1qPbGZqppFwLwcBC1JQ6Vr', seek: 0 }, q: 'Oasis. Welk nummer hoor je?', o: ['Wonderwall', 'Don’t Look Back in Anger', 'Champagne Supernova', 'Some Might Say'], info: 'Wonderwall.' },
    ],
    qs: [
      { m: { k: 'sp', id: '5FZxsHWIvUsmSK1IAvm2pp' }, q: 'Foo Fighters. Welk nummer hoor je?', o: ['Best of You', 'Everlong', 'The Pretender', 'Learn to Fly'], info: 'Best of You, van In Your Honor.' },
      { m: { k: 'sp', id: '1TF8mSG5YHyaS4o3NeBSAo' }, q: 'Editors. Welk nummer hoor je?', o: ['Munich', 'Smokers Outside the Hospital Doors', 'An End Has a Start', 'Blood'], info: 'Munich, van The Back Room.' },
      { m: { k: 'sp', id: '60a0Rd6pjrkxjPbaKzXjfq', seek: 0 }, q: 'Linkin Park. Welk nummer hoor je?', o: ['In the End', 'Numb', 'Crawling', 'Papercut'], info: 'In the End, van Hybrid Theory.' },
      { m: { k: 'sp', id: '6L89mwZXSOwYl76YXfX13s', seek: 0 }, q: 'Green Day. Welk nummer hoor je?', o: ['Basket Case', 'Longview', 'When I Come Around', 'Welcome to Paradise'], info: 'Basket Case, van Dookie.' },
      { m: { k: 'sp', id: '3skn2lauGk7Dx6bVIt5DVj', seek: 0 }, q: 'Muse. Welk nummer hoor je?', o: ['Starlight', 'Supermassive Black Hole', 'Knights of Cydonia', 'Map of the Problematique'], info: 'Starlight, van Black Holes and Revelations.' },
      { m: { k: 'sp', id: '5VGlqQANWDKJFl0MBG3sg2', seek: 0 }, q: 'Kings of Leon. Welk nummer hoor je?', o: ['Use Somebody', 'Closer', 'Revelry', 'Notion'], info: 'Use Somebody, van Only by the Night.' },
      { m: { k: 'sp', id: '3GfOAdcoc3X5GPiiXmpBjK', seek: 0 }, q: 'Blur. Welk nummer hoor je?', o: ['Song 2', 'Parklife', 'Girls & Boys', 'Coffee & TV'], info: 'Song 2. Blur stond op Werchter in 1999 en 2013.' },
      { m: { k: 'sp', id: '5FVd6KXrgO9B3JPmC8OPst', seek: 0 }, q: 'Arctic Monkeys. Welk nummer hoor je?', o: ['Do I Wanna Know?', 'R U Mine?', 'Why’d You Only Call Me When You’re High?', 'Arabella'], info: 'Do I Wanna Know?, van AM.' },
    ]
  },
  {
    name: 'Tijdlijn', sub: 'Zet de vier momenten in de juiste volgorde, oudste eerst.', time: 40,
    trial: [
      { t: [['Jeff Buckley', 1995], ['Beastie Boys', 1998], ['Kelis', 2000], ['Moloko', 2004]] },
      { t: [['Daft Punk', 1997], ['Snoop Dogg', 2005], ['Lady Gaga', 2009], ['Dua Lipa', 2024]] },
    ],
    qs: [
      { t: [['Pavement', 1999], ['Them Crooked Vultures', 2010], ['Macklemore & Ryan Lewis', 2016], ['Måneskin', 2024]] },
      { t: [['Paul Weller', 2000], ['Deadmau5', 2012], ['Stormzy', 2023], ['Lewis Capaldi', 2026]] },
      { t: [['Marilyn Manson', 1999], ['Kraftwerk', 2005], ['Robyn', 2011], ['Lil Nas X', 2023]] },
      { t: [['Robbie Williams', 1999], ['The Who', 2006], ['Paul McCartney', 2016], ['Fleetwood Mac', 2019]] },
      { t: [['Eagle Eye Cherry', 1998], ['Iron Maiden', 2011], ['System of a Down', 2017], ['Olivia Rodrigo', 2025]] },
      { t: [['Het festival vindt voor het eerst enkel in Werchter plaats', 1999], ['De eerste editie van vier dagen', 2003], ['Er komt een derde podium bij', 2012], ['Voor het eerst vier podia', 2018]] },
      { t: [['Manu Chao', 2000], ['Pharrell Williams', 2015], ['Jack White', 2018], ['Kylie Minogue', 2019]] },
      { t: [['David Bowie zegt af door een schouderblessure', 2004], ['Pearl Jam speelt eindelijk op Werchter', 2007], ['Madonna op Werchter Boutique', 2009], ['Stromae moet afzeggen', 2023]] },
    ]
  },
  {
    name: 'Finale: dubbele punten', sub: 'Alles door elkaar, en elke vraag telt dubbel. Het klassement kan nog helemaal kantelen!', time: 35, x: 2,
    trial: [
      { m: { k: 'sp', id: '7hYiX6LMP8w8d0kEc4KWuW' }, q: 'Welke band hoor je?', o: ['Editors', 'Interpol', 'White Lies', 'The National'], info: 'Papillon. Editors stonden er in 2010, 2012, 2013 en 2016.' },
      { m: { k: 'txt', big: 'Tool · Bring Me The Horizon · Florence + The Machine' }, q: 'In welk jaar stonden deze drie op Rock Werchter?', y: 2019, info: '2019, met ook Fleetwood Mac en The Cure.' },
    ],
    qs: [
      { m: { k: 'txt', big: 'Arcade Fire · Rammstein · Pink' }, q: 'In welk jaar stonden deze drie op Rock Werchter?', y: 2010, info: '2010, met ook Pearl Jam, Muse en Green Day.' },
      { m: { k: 'txt' }, q: 'Hoeveel bezoekers kan Rock Werchter per dag ontvangen?', o: ['Ongeveer 88.000', 'Ongeveer 45.000', 'Ongeveer 120.000', 'Ongeveer 65.000'], info: 'Ongeveer 88.000 per dag, vier dagen lang.' },
      { m: { k: 'txt' }, q: 'Wie verving David Bowie als headliner in 2004?', o: ['2 Many DJs', 'dEUS', 'Faithless', 'Moby'], info: 'De broers Dewaele werden teruggevlogen van de EK-finale in Lissabon.' },
      { m: { k: 'img', fx: 'blur', ...COVER('bf6b30f88589aa7de0e528ba') }, q: 'Van wie is deze hoes?', o: ['Björk', 'Massive Attack', 'Portishead', 'Moloko'], info: 'Björk, Homogenic (1997).' },
      { m: { k: 'txt' }, q: 'Welke prijs won Rock Werchter in 2003, 2004, 2006 en 2007?', o: ['Arthur Award voor beste festival ter wereld', 'Grammy voor beste live-event', 'Gouden Plaat', 'European Border Breakers Award'], info: 'De Arthur Award, uitgereikt door de ILMC.' },
      { m: { k: 'txt' }, q: 'In welke jaren was er geen Rock Werchter door corona?', o: ['2020 en 2021', 'Enkel 2020', '2021 en 2022', '2019 en 2020'], info: 'Na twee jaar stilte was het terug in 2022.' },
      { m: { k: 'txt', big: 'Coldplay · Kings of Leon · Limp Bizkit' }, q: 'In welk jaar stonden deze drie op Rock Werchter?', y: 2009, info: '2009, met ook The Killers, Lady Gaga en Oasis.' },
      { m: { k: 'txt' }, q: 'Wie richtte Rock Werchter op?', o: ['Herman Schueremans', 'Chokri Mahassine', 'Jan Leyers', 'Stijn Meuris'], info: 'Herman Schueremans. Chokri Mahassine is de man achter Pukkelpop.' },
    ]
  },
];
