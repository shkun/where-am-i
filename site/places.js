// The 50 questions, ten per level, easiest first.
// id = drawing in landmarks.js, region = used to pick similar wrong answers at higher levels.
// sky, ground and back choose the surroundings in travel.js; props are the moving things in front.
const P=(id,place,land,region,see,clue,fact,sky,ground,back,props)=>({id,place,land,region,see,clue,fact,sky,ground,back,props});
const LEVELS=[
{name:'Sightseer',points:10,places:[
P('paris','Paris','France','eu','the Eiffel Tower','This tall iron tower is in a city famous for croissants.','The Eiffel Tower grows a little on hot days, because metal stretches when it warms up.','dawn','plaza','houses',['tree','person','person']),
P('newyork','New York','USA','na','the Statue of Liberty','The green lady with a torch lives here.','The Statue of Liberty was once shiny brown, like a penny. It slowly turned green.','day','water','none',['boat','gull','sail']),
P('giza','Giza','Egypt','af','the Pyramids of Giza','Pharaohs were buried in these giant stone triangles.','The Great Pyramid is about 4,500 years old.','sunset','sand','dunes',['camel','camel','palm']),
P('london','London','England','eu','Big Ben','Look for red buses with an upstairs.','Big Ben is really the nickname of the big bell inside the clock tower.','day','plaza','houses',['bus','person','tree']),
P('sanfrancisco','San Francisco','USA','na','the Golden Gate Bridge','This foggy city in California has a long orange bridge.','The bridge colour is called International Orange. It helps ships see it in fog.','day','water','hills',['sail','gull','boat']),
P('greatwall','The Great Wall','China','as','the Great Wall','Wild pandas live only in this country.','All the parts of the Great Wall together are thousands of miles long.','day','grass','hills',['panda','bamboo','bamboo']),
P('tajmahal','Agra','India','as','the Taj Mahal','An emperor built this white palace-like tomb for his wife.','The white marble of the Taj Mahal can look pink at sunrise.','dawn','grass','none',['elephant','cypress','cypress']),
P('sydney','Sydney','Australia','oc','the Sydney Opera House','Kangaroos live in this country.','The Opera House roof is covered in more than one million tiles.','day','water','skyline',['kangaroo','gull','boat']),
P('pisa','Pisa','Italy','eu','the Leaning Tower','Oops! This tower is tipping over.','The tower began to lean while it was still being built, because the ground was too soft.','day','grass','hills',['cypress','person','tree']),
P('fuji','Mount Fuji','Japan','as','Mount Fuji','Sushi comes from this country.','Mount Fuji is a volcano, and the tallest mountain in Japan.','dawn','grass','none',['blossom','person','blossom'])]},
{name:'Traveller',points:20,places:[
P('rome','Rome','Italy','eu','the Colosseum','Gladiators once fought in this round stadium.','The Colosseum could hold about 50,000 people.','sunset','plaza','hills',['cypress','person','tree']),
P('rio','Rio de Janeiro','Brazil','sa','Sugarloaf Mountain','A cable car climbs this mountain in the land of carnival.','Two cable car rides take you to the top of Sugarloaf Mountain.','sunset','water','hills',['toucan','palm','boat']),
P('stonehenge','Stonehenge','England','eu','Stonehenge','Nobody knows for sure why people stood these stones in a circle.','Some of the smaller stones came from Wales, about 150 miles away.','day','grass','hills',['sheep','sheep','tree']),
P('kilimanjaro','Mount Kilimanjaro','Tanzania','af','Mount Kilimanjaro','This is the tallest mountain in Africa.','Kilimanjaro has ice on top, even though it is close to the equator.','sunset','dry','none',['giraffe','elephant','elephant']),
P('niagara','Niagara Falls','Canada and USA','na','Niagara Falls','These falls sit between two countries.','Boats carry visitors close to the bottom of the falls. Everyone gets a raincoat!','day','water','pines',['boat','gull','boat']),
P('grandcanyon','Grand Canyon','USA','na','the Grand Canyon','A river carved this giant gap in Arizona.','The Grand Canyon is about a mile deep.','sunset','dry','none',['cactus','cactus','balloon']),
P('venice','Venice','Italy','eu','the canals of Venice','This city has canals where you would expect streets.','Venice is built on more than 100 small islands.','dawn','water','none',['gondola','gull','gondola']),
P('moscow','Moscow','Russia','eu',"Saint Basil's Cathedral",'These colourful domes are in the biggest country in the world.','The bright colours were added about 100 years after the cathedral was built.','cold','snow','houses',['snowpine','person','snowpine']),
P('athens','Athens','Greece','eu','the Parthenon','This temple was built for the goddess Athena.','The Parthenon is more than 2,400 years old.','day','dry','hills',['cypress','person','tree']),
P('windmills','Kinderdijk','Netherlands','eu','the windmills of Kinderdijk','This flat country is famous for tulips and bicycles.','These windmills pumped water away to keep the land dry.','day','grass','none',['tulips','cow','tulips'])]},
{name:'Explorer',points:30,places:[
P('machupicchu','Machu Picchu','Peru','sa','Machu Picchu','The Inca people built this city high in the Andes.','The walls fit together so well that the Inca needed no cement for the finest ones.','cold','grass','peaks',['llama','llama','tree']),
P('easterisland','Easter Island','Chile','sa','the moai statues','These stone heads stand on a lonely island in the Pacific.','The heads have bodies too. Many are buried under the ground.','sunset','grass','sea',['palm','gull','person']),
P('petra','Petra','Jordan','as','Petra','This rose-coloured city in the desert was carved out of rock.','You reach Petra by walking through a narrow canyon called the Siq.','sunset','sand','none',['camel','person','camel']),
P('chichen','Chichen Itza','Mexico','na','the pyramid of Chichen Itza','The Maya people built this pyramid.','The pyramid has 365 steps, one for each day of the year.','day','grass','jungle',['palm','person','toucan']),
P('angkor','Angkor Wat','Cambodia','as','Angkor Wat','This huge temple is on its country\'s flag.','Angkor Wat is the largest religious monument in the world.','dawn','water','jungle',['palm','person','palm']),
P('reef','Great Barrier Reef','Australia','oc','the Great Barrier Reef','Hold your breath! This is the biggest coral reef on Earth.','Coral looks like a plant, but it is made by tiny animals.','sea','seabed','none',['fish','turtle','fish','fish']),
P('antarctica','Antarctica','the South Pole','an','Antarctica','It is so cold here that no country owns it and nobody lives here for good.','Penguins live here, but polar bears do not. They live at the other end of the world.','cold','snow','none',['penguin','penguin','penguin']),
P('hawaii','Hawaii','USA','oc','a Hawaiian volcano','These volcano islands in the Pacific are famous for surfing.','Lava that reaches the sea cools down and makes the island bigger.','sunset','water','none',['palm','gull','sail']),
P('neuschwanstein','Neuschwanstein','Germany','eu','Neuschwanstein Castle','A king built this fairy-tale castle in Bavaria.','The king who built it lived there for less than six months.','day','grass','peaks',['pine','cow','pine']),
P('istanbul','Istanbul','Turkey','eu','the domes of Istanbul','This city sits on two continents at once.','You can take a ferry from Europe to Asia here in about 20 minutes.','dawn','water','houses',['boat','gull','tram'])]},
{name:'Adventurer',points:40,places:[
P('santorini','Santorini','Greece','eu','the blue domes of Santorini','White houses and blue domes sit on the edge of an old volcano.','The curved shape of the island is the rim of a giant volcano.','day','water','sea',['sail','gull','boat']),
P('montsaintmichel','Mont Saint-Michel','France','eu','Mont Saint-Michel','At high tide, the sea surrounds this rocky town in Normandy.','The sea here can rise and fall by more than 40 feet.','cold','sand','sea',['sheep','gull','sheep']),
P('edinburgh','Edinburgh','Scotland','eu','Edinburgh Castle','Bagpipes and kilts come from here.','Edinburgh Castle sits on top of an old volcano.','cold','grass','houses',['sheep','person','tree']),
P('barcelona','Barcelona','Spain','eu','the Sagrada Familia','Antoni Gaudí designed this church. He used shapes from nature.','Building started in 1882 and went on for more than 140 years.','day','plaza','houses',['palm','person','tram']),
P('monumentvalley','Monument Valley','USA','na','Monument Valley','Cowboy films made these red rocks famous.','Monument Valley is on Navajo Nation land.','sunset','dry','none',['cactus','taxi','cactus']),
P('matterhorn','The Matterhorn','Switzerland and Italy','eu','the Matterhorn','This pointy peak is in the Alps, near lots of chocolate.','The top of the Matterhorn is on the border between two countries.','cold','snow','none',['cow','snowpine','snowpine']),
P('halong','Ha Long Bay','Vietnam','as','Ha Long Bay','Its name means "descending dragon".','Ha Long Bay has more than 1,600 islands and islets.','dawn','water','none',['junk','gull','junk']),
P('yellowstone','Yellowstone','USA','na','Old Faithful','Hot water shoots out of the ground in the first national park.','Old Faithful erupts many times every day.','day','dry','pines',['bison','pine','bison']),
P('galapagos','Galápagos Islands','Ecuador','sa','the Galápagos Islands','Giant tortoises live on these islands.','Giant tortoises can live for more than 100 years.','day','sand','sea',['tortoise','gull','cactus']),
P('cappadocia','Cappadocia','Turkey','as','the fairy chimneys of Cappadocia','Hot-air balloons float over these pointy rocks.','People carved homes, and even whole towns, inside the soft rock.','dawn','sand','hills',['balloon','person','balloon'])]},
{name:'Globe master',points:50,places:[
P('bagan','Bagan','Myanmar','as','the temples of Bagan','Thousands of brick temples stand on this plain by the Irrawaddy River.','More than 2,000 temples and pagodas still stand in Bagan.','dawn','grass','jungle',['balloon','palm','cow']),
P('baobabs','Avenue of the Baobabs','Madagascar','af','the baobab trees','Lemurs live in the wild only in this country.','Baobabs store water in their fat trunks for the dry season.','sunset','dry','none',['lemur','person','lemur']),
P('causeway',"Giant's Causeway",'Northern Ireland','eu',"the Giant's Causeway",'In the legend, a giant called Finn built this path of stones.','The stones are cooled lava. Most of them have six sides.','cold','water','sea',['gull','sheep','gull']),
P('tablemountain','Cape Town','South Africa','af','Table Mountain','The flat mountain here often wears a cloud called the tablecloth.','Wild penguins live on a beach near Cape Town.','day','water','none',['penguin','sail','gull']),
P('socotra','Socotra','Yemen','as',"the dragon's blood trees",'These umbrella-shaped trees grow on an island in the Arabian Sea.',"The tree is called the dragon's blood tree because its sap is dark red.",'day','dry','hills',['camel','person','camel']),
P('uyuni','Uyuni','Bolivia','sa','the salt flats of Uyuni','This is the biggest salt flat in the world, high in the Andes.','After rain, the salt flat turns into a giant mirror.','dawn','salt','none',['flamingo','llama','flamingo']),
P('lapland','Lapland','Finland','eu','the northern lights','Reindeer pull sleighs here, and green lights dance in the winter sky.','In the far north of Lapland, the sun does not rise for weeks in midwinter.','night','snow','none',['reindeer','snowpine','reindeer']),
P('tigersnest',"Tiger's Nest",'Bhutan','as',"the Tiger's Nest monastery",'This monastery clings to a cliff in the Himalayas.','A legend says a teacher flew here on the back of a tiger.','cold','grass','peaks',['pine','person','pine']),
P('zhangjiajie','Zhangjiajie','China','as','the Zhangjiajie stone pillars','Mist drifts between thousands of tall stone pillars here.','One of the tallest outdoor elevators in the world carries visitors up a cliff here.','cold','grass','jungle',['bamboo','person','pine']),
P('bled','Lake Bled','Slovenia','eu','Lake Bled','A tiny church stands on an island in this lake.','Visitors climb 99 steps to the island church and ring its bell for luck.','day','water','none',['boat','gull','sail'])]}
];
