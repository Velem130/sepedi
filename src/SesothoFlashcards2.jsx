import React, { useState, useEffect } from 'react';
import { Shuffle, Check, X, RotateCcw, BookOpen, Brain, Eye, Search, XCircle } from 'lucide-react';

const SesothoFlashcards2 = () => {
  // All phrases exactly as you wrote them - with YOUR Sesotho style
  const allPhrases = [
    // From your list - exactly as you wrote them
    { english: "Why u lying to me", sesotho: "why onyakela" },
    { english: "U lying to me", sesotho: "Wanyakela" },
    { english: "I still have it", sesotho: "Ki santse kiyi stwere" },
    { english: "U look like a thief", sesotho: "U bonchala uli stotsi" },
    { english: "Is black shoes", sesotho: "Kidi tlako tsedintsu" },
    { english: "Follow the imam", sesotho: "Shallaa imam murawo" },
    { english: "He hid", sesotho: "Otipitlie" },
    { english: "But if u didn't tell anyone no one was gonna know that he took", sesotho: "Nkeba usabudza muthu bathu na bakasidzibi ghuri oisteere" },
    { english: "Next time don't make it full", sesotho: "Oskaitlaatsa" },
    { english: "Why u made it full", sesotho: "Why oitladitse" },
    { english: "U arguing with me", sesotho: "wankaanyiiisa" },
    { english: "U arguing with me", sesotho: "Onkanyiisa nna" },
    { english: "Don't argue with me", sesotho: "Oskankanyiisa" },
    { english: "They just poured this water now is still hot", sesotho: "Koowna ba abiya no" },
    { english: "They just put this water now", sesotho: "Kow na baa achela nowso" },
    { english: "The opened shop", sesotho: "Shopo yawu butswi" },
    { english: "The opened shop", sesotho: "Shop yawubuleya" },
    { english: "Success", sesotho: "Katlego" },
    { english: "He's at his house", sesotho: "Uko mutsing wa hae" },
    { english: "He's at their place", sesotho: "Ukwabo" },
    { english: "They know u in the darkness", sesotho: "Wena bawudziba limo lififing" },
    { english: "U must be there", sesotho: "U stwantse uba teng" },
    { english: "Pull me", sesotho: "nnkoye" },
    { english: "It's not like that u lying", sesotho: "Gauwuna u bulayana goauna maaka" },
    { english: "He's waiting they opened sit down", sesotho: "U uemedzi bawu butse unne fasi" },
    { english: "Don't regret", sesotho: "Ghawu swabi" },
    { english: "I'm regretting", sesotho: "Kiya swaaba" },
    { english: "U regretting past tense", sesotho: "Warameela kujifukia" },
    { english: "Sickness doesn't pass", sesotho: "Awu tlooli sickness" },
    { english: "It's a surprise", sesotho: "Ki butlolo" },
    { english: "It's a surprise", sesotho: "Ki mutlolo" },
    { english: "Are u squeezing it past tense", sesotho: "Waihamuula na?" },
    { english: "They were happy with him", sesotho: "Nabamutabeela" },
    { english: "It's a miracle amazing", sesotho: "Mo ki mitlooolo" },
    { english: "I'm scared / I fear", sesotho: "Ka boifa" },
    { english: "To disappear past tense", sesotho: "Wanyameela" },
    { english: "My phone disappeared", sesotho: "Phone yaka i nyameetse" },
    { english: "U getting", sesotho: "Wakatleya" },
    { english: "U getting happy", sesotho: "Wena awa katleya" },
    { english: "To scare someone from madrassa", sesotho: "Ghu chabisha unchabisha madrassa" },
    { english: "They will make u happy", sesotho: "Batlawu tlakisha" },
    { english: "I'm blind", sesotho: "Kisfoofu" },
    { english: "U blind", sesotho: "Osfoofu" },
    { english: "U have a sharp knife", sesotho: "Unalili faata buhanza" },
    { english: "It doesn't make sense", sesotho: "Ntee adiri sense" },
    { english: "Stick", sesotho: "Koota" },
    { english: "Don't step on me", sesotho: "oskanghatela" },
    { english: "They stepped on me yesterday", sesotho: "Onghattelledzi mabaane" },
    { english: "They took someone's blood", sesotho: "Bamuchitsi maadi" },
    { english: "They took someone's blood", sesotho: "Batsere muthu madi" },
    { english: "U are perfect for each other", sesotho: "Lina lastwanelaana" },
    { english: "U don't want to be cooked", sesotho: "Awunyaku u aapeiwa" },
    { english: "U don't want to be washed", sesotho: "Awunyaku utlatswiwa" },
    { english: "I will wash myself", sesotho: "Ke tlo itlatswa" },
    { english: "U don't want to be told", sesotho: "Awunyaki wubustiwa" },
    { english: "U don't want to be picked", sesotho: "Awunyaki ukukiwa" },
    { english: "Don't drop water on me", sesotho: "Oskanchela ka medzi" },
    { english: "The one who didn't fight", sesotho: "Mo asimo olwelang" },
    { english: "Carry me on your back", sesotho: "Tsuleela mpakuliye" },
    { english: "Carry me on your back", sesotho: "Nstuleela nipakuliye" },
    { english: "He's carrying me on his back here", sesotho: "Wame pakuwa apa" },
    { english: "They carried on their backs inside", sesotho: "Batsuledittse kamo" },
    { english: "Carry me on your back", sesotho: "Amenipakuliya" },
    { english: "He carried me on his back", sesotho: "Untsulutsi" },
    { english: "Al Ghuzwa is the name of the battles that Rasulullah went through", sesotho: "Al ghuzwa ki libitso la dintwa tse Rasulula adifitileng mo tsoona" },
    { english: "They are the battles that Rasulullah went through", sesotho: "Ki dintwa tse Rasulula adifitileng mo stoona" },
    { english: "He had a war in Joburg", sesotho: "Onali ntwa ko joburg" },
    { english: "I can't be scared", sesotho: "Aki tsusiwi" },
    { english: "These are the things he fought for", sesotho: "Kidilo tse adilwileng" },
    { english: "He had people taking care of him", sesotho: "Na analibathu bamutlokomelang" },
    { english: "The other one of the body parts", sesotho: "Omonkwe wadistostwane" },
    { english: "Enter inside the bucket is for water", sesotho: "Tsenang mughare a mukoodi ki ntu yadi" },
    { english: "They are doing it in the bucket", sesotho: "Diyako mukotiini" },
    { english: "They shouldn't step on u", sesotho: "Bakasidi haati" },
    { english: "Birds", sesotho: "Liiba mayiiba" },
    { english: "See the one taking care of him", sesotho: "Umuone owa mutlokomelang" },
    { english: "There was a bird", sesotho: "Naili liiba" },
    { english: "One day there was a bird", sesotho: "One day liba leli one nalisteng" },
    { english: "He thanked Allah for giving him power", sesotho: "O lebohile Allah ka ho mo fa matla" },
    { english: "They almost chased him", sesotho: "Banyakile umukuba" },
    { english: "So they should not trap on u", sesotho: "So they should not trap on you" },
    { english: "Lion", sesotho: "Tau" },
    { english: "Walk nicely don't step on things", sesotho: "Dzamaya pila Oska ghata ntwe" },
    { english: "U scare me", sesotho: "Wantsusa" },
    { english: "U don't scare", sesotho: "Awutsusa" },
    { english: "I'm not scared", sesotho: "Akitsusiwa" },
    { english: "They opened walk nicely they won't step on u", sesotho: "Babutse batsamaye pila bakasiwughatteli" },
    { english: "When u add it's 12", sesotho: "He utlakane ki 12" },
    { english: "Where u taking me", sesotho: "Linkisha kae" },
    { english: "U are destroying", sesotho: "Lina la sinyeletsa" },
    { english: "I can't reach", sesotho: "aki fihleli" },
    { english: "They look alike they are showing themselves", sesotho: "Aditswani diyabonchela" },
    { english: "U heavy on me", sesotho: "Onkhamurutho" },
    { english: "The bucket line u breaking it", sesotho: "Li paka line wa isinya" },
    { english: "There's a lot of space", sesotho: "Inali space ee sesinchi" },
    { english: "Kiss him", sesotho: "Mo aka" },
    { english: "Where u were sitting with moullana alibhai", sesotho: "Kow nawuntsi li moullana alibhai" },
    { english: "They increase food", sesotho: "Baoketsadijo" },
    { english: "We would park the chairs", sesotho: "Ropaka ditiilo" },
    { english: "Don't annoy each other", sesotho: "Okasinkankishani lina" },
    { english: "Throw it away in the dustbin", sesotho: "Khipela onlatle mo dasbin" },
    { english: "He raised the nail", sesotho: "Walighudisha nail" },
    { english: "He grows the nail", sesotho: "Waghudish" },
    { english: "He grows the nail", sesotho: "O loketsi linala" },
    { english: "Pass it", sesotho: "Fitisha" },
    
    // From your G1 list
    { english: "Did u put for me the food on the fridge", sesotho: "Ompiyetse dijo kamo friedge" },
    { english: "Put for me", sesotho: "mpiyele" },
    { english: "I put for u", sesotho: "kuwubiyetsi mo friedge" },
    { english: "Your meat I put it on the fridge", sesotho: "Sishebo sa gago ki sibeile mo friedge" },
    { english: "Put for me the food on the table", sesotho: "Mpeyele dijo tafoleng" },
    { english: "I'm gonna put for u the food on the table", sesotho: "Kow u biyela dijo kamo tafoleng" },
    { english: "He put for me", sesotho: "Ompiyetsi" },
    { english: "He put for me the book on the table", sesotho: "Obeile booka aka motafuleng" },
    { english: "Yesterday he put my book on the table", sesotho: "Mabane obeile booka aka motafuleng" },
    { english: "They put for u", sesotho: "Bawu biyetsi" },
    { english: "I put for u", sesotho: "Kiwubiyetsi" },
    { english: "I put for him", sesotho: "Kibiyedzi yena" },
    { english: "I put for him", sesotho: "Ki mmiyedzi" },
    
    // Cold weather
    { english: "In this cold u want to drink cold water", sesotho: "Ka jeko otonya tata" },
    { english: "It's so cold u want cold drink", sesotho: "O tonya so wena onyaka coldrink" },
    { english: "These days u dress expensive and walk with ur expensive phone", sesotho: "Matsatsi a u apara kaw utura o dzamaya li phone yawu tura" },
    
    // Tomorrow
    { english: "Tomorrow it won't be me", sesotho: "Ikisibi nna" },
    { english: "Tomorrow it won't be me", sesotho: "Kabushing tlebe isinna" },
    
    // To plant
    { english: "To plant", sesotho: "Ghu biyedzi" },
    { english: "He put for who", sesotho: "Who biyedzi mang" },
    
    // Go where u were going
    { english: "Go where u were going", sesotho: "Iya kwa nnaooya" },
    { english: "Go where u were going", sesotho: "Dzamaya ko nnawudzamayang" },
    
    // It will switch on itself
    { english: "It will switch on itself", sesotho: "Yo titima" },
    { english: "It will switch on itself", sesotho: "Lo titima" },
    { english: "It will switch on itself", sesotho: "Lo tichuma" },
    
    // Journey
    { english: "How was ur journey", sesotho: "Otravotsi byang" },
    { english: "I traveled well", sesotho: "Ki travotsi pila" },
    
    // Sit on chair
    { english: "I want to sit on the chair", sesotho: "Ki nyaku ona mo stilo" },
    { english: "He sitting on the chair", sesotho: "Ontsi mostilo" },
    
    // Still learning
    { english: "I'm still learning", sesotho: "Ki a ithutha" },
    { english: "I'm still learning", sesotho: "Ki santsi ki tithuta" },
    { english: "I'm still learning to speak English", sesotho: "Ki santsti kitiruta go bolela English" },
    
    // Put me in
    { english: "Put me in", sesotho: "ntsentse" },
    { english: "Who put me in", sesotho: "Ki mang tsenchitsen" },
    
    // I will be in
    { english: "I will be in joburg", sesotho: "Tlebe kili ko joburg" },
    { english: "I will be in bela bela", sesotho: "Kabushing tlebe kilimo bela bela" },
    
    // Make it big
    { english: "Make it big", sesotho: "Odira ghuri ibe iinchi" },
    
    // Increase
    { english: "Increase the voice", sesotho: "Ooketsa voice" },
    { english: "Increase the water", sesotho: "Ooketsa metsi" },
    { english: "I increased the water", sesotho: "Ki ookeditse medzi" },
    
    // Decrease
    { english: "U decreased the water", sesotho: "Ooo afutsi metsi" },
    { english: "U decreased the water", sesotho: "aafula medzi" },
    { english: "I decreased the volume", sesotho: "Ki a futsi volume" },
    
    // You said
    { english: "U the one said we must take out our phone from here we must take somewhere else", sesotho: "U rile ori rinche phone yari na ri ebiye" },
    { english: "Other place", sesotho: "Place yenkwe" },
    
    // If I wasn't gonna tell u
    { english: "If I wasn't gonna tell u how were u gonna know", sesotho: "If Henkebe kisawubudza wudzina byang" },
    { english: "If I didn't tell u how would u know", sesotho: "If nakisawu butsa nawuyo tsiba byang" },
    
    // Between u and him
    { english: "Between u and him who's big", sesotho: "Mo wena li ola umo ghulu kimang" },
    { english: "Between u and him who's big", sesotho: "omokima kimang" },
    { english: "Between u and him who's big", sesotho: "muhare a awena lio kimang aling mughulu" },
    
    // Put in pockets
    { english: "U are putting in ur pockets", sesotho: "Oi biya kamo potleye" },
    { english: "U putting in ur pockets", sesotho: "Obiyang kamo potleya" },
    { english: "He put in his pocket yesterday", sesotho: "Mabane oibeile kamo potleya" },
    
    // Keep quiet
    { english: "I told him to keep quiet and he kept quiet", sesotho: "Kimmuditse ghuri adidimala mara hadidimala" },
    
    // Choosing for them
    { english: "I'm choosing for them", sesotho: "Kiketela boona" },
    
    // Before I used to know
    { english: "Before i used to know how", sesotho: "Na ki khonu udziba" },
    { english: "I used to be able", sesotho: "Ne ki khona" },
    { english: "But now i don't know", sesotho: "mara nowso i aki dzibi" },
    { english: "Your problems increase", sesotho: "Matata awo oketse" },
    
    // U scared me
    { english: "U scared me u made me scared", sesotho: "unchusitse" },
    
    // Take things to ur house
    { english: "Tomorrow i will take things to ur house", sesotho: "Kabushing koyisha diaparo kwenu" },
    
    // They told them
    { english: "They told them but they didn't know", sesotho: "Baba biditse mara aba dziba" },
    
    // Eggs are boiled
    { english: "Those are eggs are boiled", sesotho: "Eee abustwa" },
    
    // Shouldn't have spoken
    { english: "U shouldn't have speak about jamah", sesotho: "U shouldn't have speak about jamah" },
    
    // Disrespectful
    { english: "He's disrespectful", sesotho: "Wa teella" },
    { english: "He's disrespectful", sesotho: "aanamikhwa" },
    
    // Became father
    { english: "He became a father when i was born", sesotho: "Obile papa nako ki beleghaa" },
    
    // Shirk
    { english: "Shirk is when u worship someone else not Allah", sesotho: "Shirk he wu worshipa muthu omunkwe asink allah" },
    
    // Animals
    { english: "Cow", sesotho: "Koomu" },
    { english: "Chicken", sesotho: "Khuuughu" },
    
    // Fortune telling
    { english: "Fortune telling", sesotho: "Ntwe itlo dirakhalang" },
    
    // Go sit with people
    { english: "Go sit with people u were sitting with yesterday", sesotho: "Tsamunang libathu naunalidutsi li boona mabane" },
    
    // Smoke
    { english: "Smoke", sesotho: "Muushi" },
    { english: "My turn", sesotho: "Tapo yaka" },
    
    // Burned
    { english: "It burned yesterday", sesotho: "Iswile mabane" },
    { english: "I saw smoke coming out", sesotho: "Kibone mushi o oostswa" },
    
    // We will be 2
    { english: "We will be 2 of us just like the way we came", sesotho: "Tomorrow tlebe rili 2 kamukho ritlileng" },
    
    // Stayed behind
    { english: "He stayed behind", sesotho: "Ushalledzi kumurago" },
    { english: "We left as 2", sesotho: "Ra dzamaye rili 2" },
    { english: "He met someone and they asked him where Yusuf is he said he stayed behind", sesotho: "Hewu tlakana li muthu and bawu butsitsa ghuri Yusuf okae umutzdza uri oshaledzi" },
    
    // Left with small
    { english: "I'm left with small rice", sesotho: "Ki shetsi ka reice i nyane" },
    { english: "I'm left with small food", sesotho: "Ki shetsi kadijo tse di nyaane" },
    { english: "I'm left with small stew", sesotho: "Ki shetsi ka shishebo sesi nyane" },
    
    // Shouldn't have spoken about him
    { english: "U shouldn't have spoken about him", sesotho: "Nawutsa hatswanu obelela ka yena" },
    
    // Water boiled
    { english: "Water is boiled", sesotho: "Medzia abidishiwa" },
    { english: "I'm boiling the water", sesotho: "Ki bidisha medzi" },
    
    // To fill
    { english: "To fill", sesotho: "Ghu tlatsa" },
    { english: "I filled the form", sesotho: "Ki tladitse form" },
    { english: "I filled the form", sesotho: "Ki nkwedzi form" },
    
    // Things look nice
    { english: "This things are looking to be nice", sesotho: "Dilo tse dibonchala dili pila" },
    
    // Was gonna come
    { english: "I was gonna come but i didn't get time", sesotho: "Na kitlo tla mara aka kriya naako" },
    { english: "I was gonna come but i didn't get time", sesotho: "Na kiri katla mara aka kriya naako" },
    
    // Did u see me drinking
    { english: "Did u see me drinking", sesotho: "Sala wa mpoona ki nwa" },
    
    // Read this
    { english: "Read this", sesotho: "Bala mooo otle" },
    
    // Take kids at school
    { english: "He must take kids at school", sesotho: "Swantse otsie bana ko skoloon" },
    { english: "He must take kids to school", sesotho: "Oishe bana ko skolon" },
    
    // Mustn't sit against wall
    { english: "He mustn't sit against the wall", sesotho: "Nkwana ola haatswane ona mo libote" },
    
    // Where's the place
    { english: "Where's the place", sesotho: "Ke mokae" },
    
    // U embarrassed me
    { english: "Yesterday u embarrassed me", sesotho: "Mabane untlabisitse dekaale" },
    { english: "U embarrassed me", sesotho: "Wena untlabisitse dikaale" },
    
    // U becoming
    { english: "U becoming thin", sesotho: "Nowsa wa ghooota" },
    { english: "U becoming thin", sesotho: "Otoma wu ghoota" },
    { english: "U becoming fat", sesotho: "Otoma u nooona" },
    
    // Roof leaking
    { english: "The roof start to leak", sesotho: "Roofu ya duuuutla" },
    
    // It was written they erased
    { english: "It was written momina they erased it", sesotho: "Nainkwedzi momina baipumudzi" },
    
    // When were u born
    { english: "U were born on may when", sesotho: "Obelilwe ka may kadi gae" },
    
    // Certificate lying
    { english: "Certificate is lying", sesotho: "Sertifticati sayaaka" },
    
    // Took out key
    { english: "He took out key of the store room", sesotho: "Onchitse key yako store room" },
    
    // Are u winning
    { english: "Are u winning", sesotho: "otla piila" },
    
    // Other shops
    { english: "On the other shops this things are 10 rand", sesotho: "Ko shoppong tsedinkwe ntweki ki 10 rand" },
    { english: "These things are 10 rand", sesotho: "Dilo tse kidi 10 rand" },
    
    // U played well
    { english: "U played well", sesotho: "Ki dledzi piiila" },
    
    // Looking for something
    { english: "Are u looking for something", sesotho: "Unyakana li iing" },
    
    // Craving
    { english: "I'm craving for tea", sesotho: "Ki dumile tea" },
    { english: "I'm craving for food", sesotho: "Ki dumile dijo" },
    { english: "I'm craving to play soccer", sesotho: "Ki dumile ghu dlala bolo" },
    { english: "I'm craving to go to madrassa", sesotho: "Ki dumile ghu ya madrassa" },
    
    // When I was small
    { english: "When i was small", sesotho: "Nako kili nkwana" },
    { english: "When we were small", sesotho: "Nako rili baana" },
    
    // Saw smoke
    { english: "I saw too much smoke coming out", sesotho: "Kibone mushi utswa tata" },
    { english: "I saw that there was too much smoke coming out", sesotho: "Kibone ghuri unali mushi umunchi ootswa" },
    
    // Don't embarrass me
    { english: "Don't embarrass me", sesotho: "Oska ntlabitsa dikaale" },
    { english: "They embarrass each other", sesotho: "Batlabitsana dikaale" },
    { english: "Don't embarrass each other", sesotho: "Liska tlabitsana dikaale" },
    
    // Go sit with the one
    { english: "Go sit with the one u were sitting with", sesotho: "Tsamunna li muthu nawu na li nnang li yena mabane" },
    { english: "Go sit with the people u were sitting with", sesotho: "Tsamunang libathu ba nawuntsi libone li boona mabane" },
    
    // Took out whose phone
    { english: "U took out who's phone", sesotho: "Onchitse phone ya mang" },
    
    // Left with small money
    { english: "I'm left with small money", sesotho: "Ki shetsi ka chalete e nyana" },
    { english: "The other money I bought chips with it", sesotho: "chelete yenkwe ki rekile tchepisi kayona" },
    { english: "I'm left with few things", sesotho: "Ki shetsi kadilo tse dinyane" },
    { english: "I'm left with few people", sesotho: "Ki shetsi kabathu baba nyane" },
    
    // Bread for 5 rand
    { english: "U know those bread for 5 rands", sesotho: "Wabutsiba burutho bola bwa 5 ranta" },
    
    // U were supposed to call Adam to play
    { english: "U were supposed to call Adam to play", sesotho: "Nawutswanedzi ubidza Adam wa dlala" },
    
    // Compulsory to return borrowed items
    { english: "It's compulsory to return borrowed items", sesotho: "Obutlokwa ghubushetse dilo tse bawu adimileng tsoona" },
    
    // Character
    { english: "Character", sesotho: "Miiikwa" },
    
    // Allah loves good character
    { english: "Allah loves a person with the best character", sesotho: "Allah ari mutu amuratang ki muthu unali mikwa" },
    
    // Dunya is prison for believers
    { english: "This world is a prison for the believers and paradise for the disbelievers", sesotho: "Dunya ke chankana ya badumedi, paradeise ya ditumedsi" },
    { english: "They want 100 in 1", sesotho: "Banyaka badi 100 kili 1" },
    
    // U put me good
    { english: "U put me good or u wrote good for me", sesotho: "Oommpiyetsi good" },
    
    // Don't live with shaytan
    { english: "We don't live with satan", sesotho: "Arinni li satani" },
    
    // Something u do with mind
    { english: "Is something that u do with ur mind", sesotho: "Ki ntwe oirang Katlaluhanyo" },
    
    // Can't see what person thinks
    { english: "U can't see what a person thinks about", sesotho: "Okaskhonu ubona ghuri muthu onahannang" },
    
    // Quran with wudhu
    { english: "Is haram to hold the quran with no wudhu", sesotho: "Ki siibi ghustwara Quran osna u dhu" },
    
    // Can't lean on wall
    { english: "U can't lean on the wall", sesotho: "Awastwan una molibote he ubala Quran" },
    { english: "U can't lean on the wall while reading Quran", sesotho: "Awastwanu utiteeka he ubala Quran" },
    
    // Don't lie down while reading Quran
    { english: "Don't lie down while reading the quran", sesotho: "Oska patlama he ubala Quran" },
    
    // Brown grows fast
    { english: "Brown it grows person fast", sesotho: "Bari brown ighuudisha kapiila" },
    
    // Sweet potato
    { english: "Sweet potato", sesotho: "Potaata" },
    
    // Used to be Muslim
    { english: "They used to be Muslim", sesotho: "They used to be Muslim" },
    
    // Long cloth
    { english: "Were long cloth", sesotho: "Aparang diaparo tse dighuulu" },
    
    // Shouldn't wear short clothes
    { english: "We shouldn't wear short clothes", sesotho: "Bari ara stwanu ghu apara dishorti tsenyaani" },
    { english: "We should wear long clothes", sesotho: "Baristwantse riapare diaparo tse di telle" },
    
    // Return borrowed clothes
    { english: "A person who borrows clothes must return them", sesotho: "Muthu awu adimila diaparo tswantse udibuushe" },
    { english: "U must return them", sesotho: "Or stwantse udibusheetse" },
    { english: "U must return them to the person u borrowed from", sesotho: "Stwantse udibusheetse ko muthu awu adimileng yona" },
    
    // Allah doesn't forgive those who don't forgive
    { english: "Allah doesn't forgive people that don't forgive others", sesotho: "Mudimu hastwareli batho baba satswarweng batho babankwe" },
    { english: "He forgives the mistakes of his Muslim friend", sesotho: "Afitla diposo tsali chomi ya gae yali Muslim" },
    
    // New teachers
    { english: "They are new teachers", sesotho: "Onali matichera amapya" },
    { english: "They are new teachers", sesotho: "Kima tichera amampya" },
    { english: "They are new teachers", sesotho: "Kichera emmpya" },
    
    // Things look nice but aren't
    { english: "This things are looking like they nice but they are not nice", sesotho: "Dilo tse dibonchala dili pila mara adi pila" },
    { english: "This things are looking like they nice but they are not nice", sesotho: "Dilo tse dibonchala nkari dili pila mara adi pila" },
    
    // Clever girl
    { english: "There's a clever girl", sesotho: "Clever girl ashi" },
    
    // Thigh is private part
    { english: "Thigh is in a private party", sesotho: "siruupe simo privating" },
    
    // Their law
    { english: "Is their law", sesotho: "Ki mullawo wa bona" },
    
    // What do u support
    { english: "U support what", sesotho: "O Feva lang" },
    
    // His mom refused him
    { english: "His mom refused him", sesotho: "Mmae wamuhannedza" },
    { english: "They will refuse u", sesotho: "Batlowu hannedza" },
    { english: "I will refuse u", sesotho: "Ki tlow uhannedza" },
    { english: "They will refuse u", sesotho: "Or bamu hannnee" },
    
    // Big eyes
    { english: "Big eyes", sesotho: "Mahlo a juka Arikarilubishi" },
    { english: "Big eyes", sesotho: "Kirilubiishi" },
    { english: "Big eyes", sesotho: "Kyaamaakiima" },
    
    // They poisoned them
    { english: "They poisoned them", sesotho: "Baba chelledzi dijo" },
    
    // Fight for it
    { english: "I will fight for it", sesotho: "Ki tlo i lweela" },
    
    // It breaks me
    { english: "It breaks me", sesotho: "Yammpatluula" },
    { english: "It breaks me", sesotho: "na aimpaatluula" },
    
    // I want to smoke, I'm breaking inside
    { english: "I'm breaking inside", sesotho: "Kapatluwa" },
    
    // I just bathed
    { english: "I just bath", sesotho: "Kajeko kiti tlapetsi dzi" },
    
    // Rice is getting there
    { english: "Rice is getting there", sesotho: "Rica isantsani ibila" },
    
    // But u almost
    { english: "But u almost", sesotho: "maraumoawufi" },
    
    // I'm near
    { english: "I'm near", sesotho: "Uko kae kimo khaawufi" },
    { english: "I'm near your house", sesotho: "Kimokhawufi lintlu yagago" },
    
    // U must rush
    { english: "U must rush walk fast", sesotho: "Opakishe Dira kapila upakishe" },
    { english: "Look how they are rushing", sesotho: "Bona bapakiishabyaang" },
    
    // They shot him
    { english: "They shot him", sesotho: "Bamutuncha" },
    { english: "I will shoot u", sesotho: "kow tunncha" },
    { english: "They robbed me at the shop", sesotho: "Bantuchitse" },
    { english: "They robbed me at the shop is fake", sesotho: "Bawutunchitse" },
    
    // Books full of phones
    { english: "Your books are full of phones", sesotho: "Dibooker tsawo ditletsi mafeene" },
    
    // Cockroach
    { english: "Cockroach", sesotho: "Cokroach" },
    
    // Getting tired of going up and down
    { english: "I'm getting tired of going up and down", sesotho: "Kia trafeya" },
    
    // Grinding
    { english: "Grinding", sesotho: "Ghunkunankuna" },
    { english: "Grinding", sesotho: "Nkari wankuna nkuuna" },
    
    // He warned me
    { english: "He warned me", sesotho: "Unkhaadile" },
    
    // Don't forget me
    { english: "Don't forget me", sesotho: "Osantibaaala" },
    
    // Don't look at me
    { english: "Don't look at me", sesotho: "Oskantibeela" },
    
    // Copying me
    { english: "He's copying me", sesotho: "Issa wankedisheetsa" },
    
    // Breaking the law
    { english: "I'm breaking the law", sesotho: "Ki itlula mulawo" },
    { english: "To break the law", sesotho: "Ghutlula mulawo" },
    { english: "These kids break the law", sesotho: "Bana aba batlula mulawo" },
    
    // Women are hot
    { english: "Women are hot", sesotho: "Basadi bafutumedzi" },
    
    // He harvested
    { english: "He harvested", sesotho: "O rwiile" },
    
    // Print like shoe print
    { english: "Print like the shoe print", sesotho: "Mutlaala" },
    { english: "I want to give one example", sesotho: "Kinyaku udira kamutlaala omonkwe" },
    
    // Not gonna wake up
    { english: "I'm not gonna wake up at 8", sesotho: "Nkasitsughi ka 8" },
    
    // Nice food
    { english: "Nice food", sesotho: "Minyonyo" },
    
    // Why they chasing u
    { english: "Why u like they chasing u", sesotho: "Why o cari bawu kitiimisha" },
    
    // U are blocked
    { english: "U are blocked", sesotho: "Bime mshiinda opaletswi" },
    
    // He scared me
    { english: "He scared me", sesotho: "onchusiiitse" },
    
    // It's beautiful
    { english: "The car is beautiful", sesotho: "Koloye kiya lina aa ibuutse ibuutse" },
    
    // I came but was late
    { english: "I came but i was late", sesotho: "Ki tlile na killatestwi" },
    
    // U remind me of Issa
    { english: "U remind me of issa", sesotho: "Onnkhuuputsa ka issa" },
    
    // U not even beautiful
    { english: "U not even beautiful", sesotho: "Ebile awupila" },
    
    // Messenger
    { english: "Messenger", sesotho: "wawurumiwa" },
    { english: "He is the last prophet", sesotho: "Ki prophet wa ma fellow" },
    
    // Show people right path
    { english: "So they can show people the right path", sesotho: "So ba khonu Go bonchaa bathu tsiila ya niti" },
    
    // Worship Allah only
    { english: "They worship allah only", sesotho: "Barapele allah fela" },
    
    // Allah raised him
    { english: "Allah raised him", sesotho: "Allah umuwishitse jana" },
    
    // To be born
    { english: "To be born", sesotho: "ghubelleyaa" },
    
    // Give money to poor
    { english: "To give money to the poor", sesotho: "Ghufa chelete mo bathu basokolang" },
    
    // Stay far from bad things
    { english: "They stay far from bad things", sesotho: "Banna khuule modilo tsedimpi" },
    
    // From Limpopo to Tembisa
    { english: "From Limpopo to tembisa", sesotho: "Ho tloha Limpopo ho ya Tembisa" },
    
    // Rice broke herself
    { english: "Rice broke herself", sesotho: "Rice aka ipunyeile" },
    { english: "She robbed herself", sesotho: "Otirobile" },
    
    // He wants to speak lies about me
    { english: "He wanna speak lies about me", sesotho: "Onyaku uya kelledza maaka ka nna" },
    
    // U poked me
    { english: "U poked me", sesotho: "Linkotliile" },
    
    // Where are u taking us
    { english: "Where are u taking us", sesotho: "Oriwisha kae" },
    
    // U can't cry only
    { english: "U can't cry only", sesotho: "Oka silli feela" },
    
    // He never arrived
    { english: "He never arrived", sesotho: "assinki afitla" },
    { english: "He never arrived", sesotho: "Asimo cresheng" },
    
    // It enters here must i put it
    { english: "It enters here must i put it", sesotho: "Ya tsena mo? Ki itsentse?" },
    { english: "I give him the last one only", sesotho: "Ki muufa mafello aakhwedi fela" },
    
    // It agreed
    { english: "It agreed", sesotho: "idummetsi" },
    
    // Do tashahud while sitting
    { english: "U do tashahud while sitting like this", sesotho: "Odiya tashahudi unntsi so" },
    
    // Take out let's see
    { english: "Take out let see it", sesotho: "Ncha ri ibone" },
    
    // On the 21st time goes up
    { english: "On the 21 ishu time goes up", sesotho: "Kadi 21 isha yanameela" },
    
    // Don't touch my hands
    { english: "Don't touch my hands", sesotho: "Osakoma litsogho laka" },
    
    // I passed u
    { english: "I passed u", sesotho: "Kuwu tlutse" },
    
    // He will cry then hate us
    { english: "He will cry then he will hate us", sesotho: "Wo lla then wo retloya" },
    
    // U will stay my man
    { english: "U will stay my man", sesotho: "Otla shala sani" },
    
    // Long time I was sent
    { english: "Long time i was sent", sesotho: "Khale na kirumiwa" },
    
    // Why came to madrassa while sick
    { english: "Why u came to madrassa while sick", sesotho: "Why o tlile madrassa o lwala" },
    
    // Men only
    { english: "They say is men only", sesotho: "Bari kibanna fela" },
    
    // Step on me
    { english: "To step on me", sesotho: "Wankhatela" },
    
    // Ground is prison of those who trust
    { english: "The ground is the prison of those who trust", sesotho: "Li fase le ki tronko ya bathu bawutsepa" },
    
    // Paradise
    { english: "Paradise", sesotho: "Ki paradise" },
    
    // I didn't see u
    { english: "I didn't see u", sesotho: "Nakisa libona" },
    
    // Getting him money
    { english: "I'm getting him the money", sesotho: "Kimu nyakila chelete" },
    { english: "I'm getting him the money", sesotho: "Kimu kreyila chelete" },
    
    // Beard
    { english: "Beard", sesotho: "diteetu" },
    { english: "He has so much beard", sesotho: "Unali ditetu tsedinch" },
    { english: "He has so much beard", sesotho: "Unali ditetu tsenchi" },
    
    // He raised his hand
    { english: "He raised his hand", sesotho: "Naziri uyemishitse litsoho" },
    
    // Sin
    { english: "Sin is the bad things that u do", sesotho: "Sibi kidilo tse odidiyang tse dimpa" },
    
    // If u lend me phone
    { english: "If u lend me phone", sesotho: "If onkadima phone" },
    
    // Wipe the tears
    { english: "Wipe the tears", sesotho: "Pumula dikeledi" },
    
    // We skipped him
    { english: "We skipped him", sesotho: "Rimutlusi" },
    { english: "We will skip u", sesotho: "Rowu tluula" },
    
    // Why is he sick and has money
    { english: "Why is he sick and has money", sesotho: "Why he naki lwaala li samfa chelete" },
    
    // Can I come
    { english: "Can i come", sesotho: "Kaana ka tla?" },
    
    // Issa doesn't want to talk
    { english: "Issa doesn't wanna talk to you", sesotho: "Issa Asawuboledisha" },
    
    // Before u were fat now thin
    { english: "Before u were fat now u thin", sesotho: "Before u hoota mara nowso wa noona" },
    { english: "Before u were big now u thin", sesotho: "Before uli umukima nowso u hootile" },
    { english: "He used to be big now thin what happened", sesotho: "Hewuli umukima lu unoona ki ntwe a one" },
    
    // Make me happy
    { english: "To make me happy", sesotho: "ghuntabisha" },
    { english: "Make me happy", sesotho: "Ontabishe" },
    
    // Which type of chips
    { english: "Which type of chips", sesotho: "Chepis tse byang yenkwelenkwe" },
    
    // If u come at 3
    { english: "If u come at 3 i won't be there but if u come at 3 i will be there", sesotho: "He wukatla ka 3 tlebe ki steng he wu katla ka 3 tlebe kili teng" },
    
    // Can u wash my clothes
    { english: "Can u wash for me my clothes", sesotho: "Ghopela untlantswetsi diaaparo tsaaka" },
    { english: "He washed it for me", sesotho: "Untlatseditswe" },
    
    // Making him older
    { english: "U making him older", sesotho: "Wamutsofaadza" },
    { english: "He's not old", sesotho: "Atsofaala" },
    { english: "I'm not old", sesotho: "Akatsofala" },
    { english: "I didn't make him old", sesotho: "Akamutsofaala" },
    
    // At the time u came yesterday
    { english: "At the time u came yesterday it was still early", sesotho: "Nako utlile mabane naisali kapila" },
    
    // Something burning me
    { english: "There's something burning me", sesotho: "Unali ntwe infishang" },
    { english: "When u cook u find ur food burning", sesotho: "He uapeyile uka kriya dijo tsawo diswa" },
    { english: "There's food burning", sesotho: "Unali dijo tse diswang" },
    { english: "No one burns a person burns", sesotho: "Mutha aka si swi muthu afisha" },
    
    // Where are u from
    { english: "Where are u from", sesotho: "otlallaa ulikae" },
    
    // If u know tomorrow u'll be sick
    { english: "If u know tomorrow u will be sik tell us", sesotho: "If wadziba ur wena Kabushing tlebe ulwala ributse" },
    { english: "If u know u won't be sharp tell us", sesotho: "If wadziba ukasibi sharpu ributse" },
    
    // When is it read
    { english: "When is it read", sesotho: "Ibadiwa ning" },
    
    // No one doesn't have it
    { english: "There's no person that doesn't have it", sesotho: "Awunamuthu asna yoona" },
    
    // Whole body except face and eyes
    { english: "Is the whole body except of face and eyes", sesotho: "Kimmili ommotle kantleli sfatleho li mahloe" },
    
    // What number in family
    { english: "U are the number what in ur family", sesotho: "Unkwana aa bukae" },
    
    // I had a person who wanders
    { english: "I had a person who wanders but no one to get angry", sesotho: "Na kina muthu wawu tseyatseya na asina muthu wawu kwata" },
    
    // U spoil our jobs
    { english: "U spoil our jobs", sesotho: "Liri sinyitsa mmereko" },
    
    // I'm painting the walls
    { english: "I'm painting the walls", sesotho: "Kipenter maboota" },
    
    // It's like rain
    { english: "It's like it's a rain", sesotho: "Okari ki puula" },
    
    // I will leave u with 500
    { english: "I will leave u with 500", sesotho: "Kowu shiya li 500 hund" },
    
    // I'm in a blanket
    { english: "I'm in a blanket", sesotho: "Ki kamo dikubo" },
    
    // I'm being called here and there
    { english: "I'm being called here and there", sesotho: "Akiri kibidzwa kamalikamo" },
    
    // He doesn't want to come out
    { english: "He doesn't want to come out of the way", sesotho: "Hanyaki utluwa" },
    
    // There won't be food
    { english: "They won't be food", sesotho: "Tlebe disteng dijo" },
    { english: "They will be food", sesotho: "tlebe unali dijo" },
    { english: "Will they be food", sesotho: "tlebe di liteng dijo" },
    { english: "Will they be food", sesotho: "Tlebe osnali dijo" },
    { english: "They will be too much food", sesotho: "Tlebe onali dijo tsedinchi" },
    
    // It will wake me up
    { english: "It will wake me up", sesotho: "Itlo ntsuusa" },
    
    // They will be there
    { english: "They will be there", sesotho: "Tlebe bali kowe" },
    { english: "They will be there", sesotho: "Tlebe bali teng" },
    { english: "They won't be there", sesotho: "Tlebe basteng" },
    
    // Don't rush
    { english: "Don't rush", sesotho: "liska jaya" },
    
    // We are only 3
    { english: "We are only 3", sesotho: "Ri li 3" },
    
    // He makes us stand
    { english: "He makes us stand", sesotho: "Ari e melisha" },
    
    // Mustafa's butt is fat
    { english: "Mustafa's ass is fat my one are small", sesotho: "Marago ya mustafa ki amakima yaka kiya a manyane" },
    
    // Not by ur house
    { english: "Is not by ur house here", sesotho: "Asmwenu mo" },
    
    // U made us stand yesterday
    { english: "U made us stand yesterday", sesotho: "Uriemishitse mabane" },
    
    // Escort me
    { english: "Escort me by moullana bilal", sesotho: "Ariye omfeletsese ko moullana bilal" },
    
    // Everyday in trouble
    { english: "Everyday I'm in trouble", sesotho: "Every day kipila ki limo matateng" },
    { english: "If u don't look nice u will be in trouble", sesotho: "He usa boncha uli pila utloba mo matateng" },
    
    // They forgot u
    { english: "They forgot u", sesotho: "bawulibedzi" },
    { english: "Don't forget them", sesotho: "usabalibala" },
    
    // My license is coming
    { english: "My licence is gonna come out next month", sesotho: "Ayitli same time Yotla next month" },
    { english: "It's gonna come out next month", sesotho: "Aya stwa yo stwa next month" },
    
    // Clap for her
    { english: "Clap for her", sesotho: "mupapateleng matsoho" },
    
    // My friend will be there
    { english: "My friend is gonna be there", sesotho: "Chami yaka tlebe aliteng" },
    { english: "My friends will be there", sesotho: "Chomi tsaaka tlebe diliteng" },
    { english: "My friends will be there", sesotho: "De chomi tsaaka tlebe disteng" },
    { english: "My friends won't be there", sesotho: "My friends won't be there" },
    
    // If u go there won't be anyone
    { english: "If you go there they won't be any person", sesotho: "Okasibi muthu" },
    
    // Doing himself
    { english: "Is doing himself", sesotho: "Watiberekela" },
    { english: "He does for himself", sesotho: "katiberekeela" },
    { english: "He does his own work", sesotho: "Watitterela merako wagae" },
    
    // When I bring things
    { english: "When i bring things u don't even come from ur house", sesotho: "He kitlisha dilo ibile awutswi kamo ntlong yahawo" },
    
    // Don't wear each other's clothes
    { english: "Don't wear each other's clothes", sesotho: "Lisa aparana ditlaka" },
    
    // To faint
    { english: "To faint", sesotho: "ghuidibaala" },
    { english: "He fainted", sesotho: "ghui dibedzi" },
    
    // Bump
    { english: "I bumped someone", sesotho: "Ki tutsi muthu" },
    { english: "Car bumped", sesotho: "Koloyi intusti" },
    { english: "They bumped him", sesotho: "Bamututsi" },
    { english: "They bumped my car", sesotho: "Batutsi koloyi yaaka" },
    { english: "They bumped it", sesotho: "Bayitutsi" },
    
    // Darkness
    { english: "U are in a darkness", sesotho: "umolitsufing" },
    { english: "U are in a darkness", sesotho: "Omolififing" },
    { english: "It's dark", sesotho: "ulitsufi" },
    { english: "It's dark", sesotho: "ulitchufi" },
    { english: "It's dark", sesotho: "ulififi" },
    { english: "I'm in darkness", sesotho: "Kimo litsufing" },
    { english: "I'm in darkness", sesotho: "Kimo lififing" },
    { english: "I'm in darkness", sesotho: "Kimo litchufing" },
    { english: "I don't like walking in the dark", sesotho: "I akirati ghu dzamaya molitsufing" },
    { english: "I don't like walking in the dark", sesotho: "I akirati ghu dzamaya molichufing" },
    { english: "Why here is dark", sesotho: "Why mo uli fifi" },
    { english: "Why here is dark", sesotho: "Why mo ulili fifi" },
    { english: "Why here is dark", sesotho: "Why moki uli lichufi" },
    
    // I send it to myself
    { english: "I send it to myself", sesotho: "ki irumelletse munna" },
    { english: "I send the message to myself", sesotho: "kitirumetsi message" },
    { english: "U send the message to yourself", sesotho: "otirumetsi message" },
    
    // Unpack
    { english: "I unpack the car", sesotho: "kifulishitse Delo" },
    
    // What's the reason
    { english: "What's the reason", sesotho: "kalibaaka" },
    { english: "What's the reason for knowing how to read", sesotho: "Kilibaaka lang ghuri udzibe ghubaala" },
    { english: "What's the reason for u not coming to madrassa", sesotho: "Kilabaaka laang ghuri oskatla madrassa" },
    
    // Move the desk
    { english: "I moved the desk", sesotho: "Kishutelishitse desk" },
    { english: "I moved it back", sesotho: "ki i shutelishitse kumurago" },
    { english: "Move the board aside", sesotho: "Shutelisha botha kantle" },
    
    // Which carpet
    { english: "We taking out which carpet the new one", sesotho: "Ronchaa carpet efing e mmmpyaa" },
    { english: "Where the other pot", sesotho: "pitsa yenkwe e kae" },
    
    // Don't point at me
    { english: "Don't point me with finger", sesotho: "Oskanshupa kamwunwana" },
    
    // It won't fall
    { english: "It won fall", sesotho: "ikasiwi" },
    
    // Moullana will shout
    { english: "Moullana will shout at him", sesotho: "Moullana womuhomanya" },
    
    // Don't laugh at kid
    { english: "Don't laugh at the kid", sesotho: "Ukasitsekhi ngwan" },
    
    // He will be busy
    { english: "He will be busy", sesotho: "O tlaba ali busy" },
    
    // Where we bought is not there
    { english: "There where we bought those things is not there", sesotho: "Kwale rilikile dilo tse aiteng" },
    
    // Don't be scared
    { english: "Don't be scared", sesotho: "Oska chuwa" },
    
    // Time still too much
    { english: "Time still too much", sesotho: "Nako isali yenchi" },
    
    // Take back sweets to buy kwai
    { english: "He want to take back the sweet and buy kwai", sesotho: "Onyaku u wishitsa ma sweet areke kwai" },
    
    // We shouldn't go back fast
    { english: "We shouldn't go back fast", sesotho: "Re sabuela kapila" },
    { english: "We go until we get tired", sesotho: "Ridzamae until relaapa" },
    
    // U gonna make police arrest me
    { english: "U gonna make police arrested me", sesotho: "Utlantswarisha kamapodisa" },
    
    // I'm from home
    { english: "I'm from home", sesotho: "Kitlakwahae" },
    
    // Play ball with hands
    { english: "U play ball with hands", sesotho: "Udlala bolo kamatsoho" },
    
    // Pour for me
    { english: "Pour for me", sesotho: "Nchelle" },
    
    // Tired of fighting
    { english: "I'm tired of fighting", sesotho: "Ki lapile kawu lwa" },
    { english: "I'm tired of fighting", sesotho: "Ki la pisitse ki dimmpya" },
    
    // Will u fit
    { english: "Will u fit", sesotho: "Lalikaana" },
    { english: "We will all fit", sesotho: "Rolikaana bobotle" },
    
    // I should put that side
    { english: "I should put that side", sesotho: "Ki ishe kwa" },
    
    // What were u crying for
    { english: "What were u crying for", sesotho: "Nawu lelaang" },
    
    // Mixing them up
    { english: "U mixing them up and down", sesotho: "Laditlakatlakanncha" },
    
    // They are big
    { english: "They are big", sesotho: "Ki tse kiima" },
    
    // To pack clothes
    { english: "To pack the clothes", sesotho: "Putha diaparo" },
    
    // Throwing dust on me
    { english: "Is throwing dust on me", sesotho: "Ulatlela marula munna" },
    
    // Did u cook for me
    { english: "Did u cook for me", sesotho: "Oo mmppiyetsi" },
    { english: "They cook for u", sesotho: "Bawu biyetsi" },
    { english: "I cooked for u", sesotho: "Kiwubiyetsi" },
    
    // To dig
    { english: "To dig", sesotho: "Ghuliima" },
    
    // I locked papers
    { english: "I locked papers in the box", sesotho: "Ke locketsi mampiri mobothong" },
    
    // They removed them
    { english: "They removed them", sesotho: "Baditlushitse" },
    
    // How long does it take
    { english: "How long does it take", sesotho: "Itsia nako ikankaana" },
    
    // Close your zip
    { english: "Close your zip", sesotho: "Stwalla ziipi" },
    { english: "Zip your pants", sesotho: "zipela buruku" },
    
    // I don't like noise
    { english: "I don't like noise", sesotho: "aki rati mashaata" },
    
    // Moon
    { english: "Moon", sesotho: "nkweedi" },
    
    // I met him
    { english: "I met him", sesotho: "Ke tlakane lyeena" },
    
    // Don't speak for her
    { english: "Don't speak for her", sesotho: "oska mulleella" },
    { english: "These boys want to speak for me", sesotho: "Bafana aba banyaku untella" },
    
    // What are u thinking about
    { english: "What are u thinking about", sesotho: "Unahhaanaa kaang" },
    { english: "What are u thinking", sesotho: "Unna neng" },
    
    // What makes u happy
    { english: "What makes u happy", sesotho: "Odira ki ing ghuri utaabe" },
    
    // Promise me
    { english: "Promise me", sesotho: "ntsepise" },
    
    // I thought u were in class 4
    { english: "I was thinking u in class 4", sesotho: "Nakinahana ghuri ukamo classeni" },
    { english: "I thought u were in class", sesotho: "Nakiri ukamo claseeni" },
    
    // Read like u talk
    { english: "Read like the way u talk", sesotho: "Bala kamokho ubolayang" },
    
    // We have too much work
    { english: "We got too much work", sesotho: "rinali mereko ommunchi" },
    { english: "I had too much work", sesotho: "Kinali mmereko ommunchi" },
    
    // Yesterday I took him to hospital
    { english: "Yesterday i took him to the hospital", sesotho: "Mabane ki mutsere kamuisha spetlele" },
    { english: "Take him to the shop", sesotho: "Take him to the shop" },
    
    // Since I came here
    { english: "Since i came here did u ever see me fighting", sesotho: "Sala kitla mo bela bela sala umpona kilwa limuthu umu one" },
    
    // Say it again
    { english: "Say it again", sesotho: "i bolele hapape" },
    
    // U were falling
    { english: "U were falling", sesotho: "Nawu wa" },
    { english: "I was falling", sesotho: "nakiwa" },
    { english: "U were supposed to play soccer but u were falling", sesotho: "He stwanedzi u dlala bolo wena wawa wawa" },
    { english: "When u play soccer u fall", sesotho: "Hewudla la bolo nawuwa" },
    
    // I can open and close
    { english: "I can open it now and if i want to close it i can anytime", sesotho: "Ki kaibula nowso he kinyaki kikaitswalla ka nako yenkwe" },
    
    // I'm talking to a wall
    { english: "I'm talking to a wall", sesotho: "Or kibolela libota" },
    
    // Read as u speak
    { english: "Read as u speak", sesotho: "Balang kamukho ubolelang" },
    
    // I'll do it myself
    { english: "I'm gonna do it myself", sesotho: "kitlaidira la kabonnu" },
    
    // License application
    { english: "I did a licence application but they said it will come out after 2 months", sesotho: "i did a licence application mara aya tswa barile yostwa after 2 months" },
    
    // Crocodile
    { english: "Crocodile", sesotho: "kwena" },
    
    // I want to see the stars
    { english: "I want to see the stars", sesotho: "Ke nyaku ubona dikeledi" },
    
    // I'm better than u
    { english: "I'm better than u", sesotho: "Ki betere li wena" },
    
    // Are u healed
    { english: "Are u healed", sesotho: "Ufodile o fodile naaa" },
    
    // They come around 9
    { english: "They come around 9", sesotho: "Batla kamo 9" },
    
    // Till today it never came out
    { english: "Till today is never come out", sesotho: "Lina ko e asinki itswa" },
    { english: "He never called anyone", sesotho: "Asinki aabiza" },
    
    // They really grew up
    { english: "They really grew up", sesotho: "Na baghuudile" },
    
    // I'll tell u in life
    { english: "I'll tell u in life what u do", sesotho: "Tla kuwubudze mobupilong ntwe usa irang usawara kamuthu usawara ka wena" },
    
    // The other one fell down
    { english: "The other one fell down", sesotho: "Nariki E nkwe ipatluwile i wile" },
    
    // Practice anywhere
    { english: "Practice anywhere", sesotho: "practisa monkwe li monkwe" },
    { english: "Read anywhere", sesotho: "Bala monkwe li monkwe" },
    
    // I will take him to the shop
    { english: "I will take him to the shop", sesotho: "Kow muisha shopong" },
    { english: "I will take him to the shop", sesotho: "Komutsia kamuisha shopping" },
    
    // What was making u fall
    { english: "What was making u to fall", sesotho: "Na wu wisha king" },
    { english: "What was making u fall when u were playing soccer", sesotho: "King ntwe naiwushang nako u dlala bolo" },
    
    // U didn't cook for me
    { english: "U didn't cook for me", sesotho: "Awanka piyeela" },
    
    // I grew up with them
    { english: "I grew up with them", sesotho: "Kighutsi liboona" },
    { english: "I grew up with them", sesotho: "Kighudile liboona" },
    { english: "Me and Moullana grew up in the same place", sesotho: "Na li moullana righutsi kamo place a one" },
    
    // If I bring the phone
    { english: "If I bring the phone now u must see it", sesotho: "If kitlishitse phono nowso swatnse oibone" },
    
    // It used to work
    { english: "It used to work", sesotho: "naibereka" },
    
    // They used to come
    { english: "They used to come", sesotho: "ne banaluutla mo drasa" },
    
    // I used to eat beans
    { english: "I used to eat beans but i don't eat it", sesotho: "Ne kina luuje di beans mara nowso akidiiji" },
    
    // I used to fight with him
    { english: "I used to fight with him", sesotho: "ne kina lu lwa lyeena" },
    
    // He used to cook for us
    { english: "He used to cook for us", sesotho: "ne ana lu raapiyela" },
    
    // He doesn't care
    { english: "He doesn't care", sesotho: "kimuditse mara hana taba" },
    
    // Sometimes it happens
    { english: "Sometimes it happens to him", sesotho: "Nakwenkwe yamudiyalla" },
    
    // He became short/tall
    { english: "He became short", sesotho: "obile umukustwane" },
    { english: "He became tall", sesotho: "obile umutelle" },
    
    // He's becoming dark
    { english: "Is becoming", sesotho: "aba umuntsu" },
    
    // I'm becoming strong
    { english: "I'm becoming strong", sesotho: "Kiba li matla" },
    { english: "This person is becoming clever", sesotho: "mothu oki oba butlale" },
    
    // Were u gonna give them
    { english: "Were u gonna give them", sesotho: "Newile ubafa" },
    { english: "Were u gonna eat today if I wasn't here", sesotho: "Newile uja kajeko if naisina" },
    
    // If it wasn't for me giving gloves
    { english: "If it wasn't for me to give the gloves were u gonna fight", sesotho: "If isikana kuwufile di gloves tsela neiwile ulwa naa" },
    
    // This bucket is leaking
    { english: "This bucket is leaking", sesotho: "Bucket ye yadutla" },
    
    // I don't like waiting for food
    { english: "I don't like waiting for food", sesotho: "Naa akirati uyemela dijo" },
    
    // U not eating
    { english: "U not eating", sesotho: "Awuji" },
    
    // They are breeding him
    { english: "They breeding him or her", sesotho: "Balluwa" },
    { english: "They breeding", sesotho: "Walluwaaa" },
    { english: "They breeding him", sesotho: "Bamu lluwa" },
    
    // It was fire happening
    { english: "It was fire it was happening", sesotho: "Naishubile" },
    
    // Don't lean against the wall
    { english: "Don't lean against the wall", sesotho: "Oskaiteeka" },
    
    // He warned him
    { english: "He warned him", sesotho: "Umukhalimetsi" },
    
    // It can't be thrown
    { english: "It can't be thrown", sesotho: "Aifoshiwi" },
    { english: "I threw it", sesotho: "ki ifoshitse" },
    { english: "U are lying", sesotho: "Wa fosha" },
    
    // Ghost
    { english: "Is a ghost", sesotho: "Ki spuku" },
    { english: "Is not a ghost", sesotho: "Asispuukhu" },
    
    // Frog
    { english: "Frog", sesotho: "si wawa" },
    
    // To bump (car)
    { english: "To bump", sesotho: "Ghuchayitsa" },
    { english: "This car has no brakes they bumped it", sesotho: "Koloyi ye ayina li beke bayichaisitse" },
    
    // U don't have mind
    { english: "U don't have mind", sesotho: "Gaona kelellooo" },
    
    // The one who said my phone is lost
    { english: "Is the one that said my phone is lost", sesotho: "Ki o arileng phone aaka itimetsi" },
    
    // He likes wearing nice
    { english: "He likes wearing nice", sesotho: "U rata buudeese" },
    
    // Shivering
    { english: "Is shivering", sesotho: "Watata zeela" },
    
    // Quiet
    { english: "Quiet", sesotho: "Thula" },
    
    // Person who raised u
    { english: "Person who raised u", sesotho: "Mothu wawu ghudisha" },
    
    // When he faints
    { english: "When he faints they take him to the hospital", sesotho: "He aidibaala bamuisha spetlele" },
    
    // Person who makes people fight
    { english: "Is person who makes other people fight", sesotho: "Ki muthu wa lwishang bathu" },
    
    // Dirty clothes
    { english: "Dirty clothes", sesotho: "Diaparo tsa dichila" },
    
    // When they are on the table
    { english: "When they are on the table take clothes", sesotho: "He dili mo tafulleng utlusha diaparo" },
    
    // Wind
    { english: "Wind", sesotho: "moya" },
    
    // Phone screen broken
    { english: "My phone screen is broken", sesotho: "Phone aaka isinyeyile screen" },
    
    // 500 plus going back
    { english: "500 hundred plus going back", sesotho: "500 hundred plus riya kamurago" },
    
    // To stay how long
    { english: "To stay how long", sesotho: "Ghu nna aning" },
    
    // Not expensive
    { english: "Is not expensive is cheap", sesotho: "Ayituri i chipile" },
    
    // I'm not like other people
    { english: "Me im not like other people", sesotho: "Nna akitswanu libatu babankwe" },
    
    // With a new teacher
    { english: "With a new teacher", sesotho: "Otla tichere emmpya" },
    
    // Cooking for who
    { english: "U cooking for who", sesotho: "U apiyeela mang" },
    { english: "I'm cooking for u", sesotho: "ki apiyeela wena" },
    
    // Why is he taking long
    { english: "Why is he taking long", sesotho: "why otsiaya sibaaka" },
    
    // I wish to know
    { english: "I wish to know", sesotho: "ki duma nkaarri nkadziba" },
    
    // These things are like those things
    { english: "This things are like this things", sesotho: "Dilo tse distwana lidilo tse" },
    
    // Are u full
    { english: "U are not full", sesotho: "Okhootsi" },
    { english: "Are u full", sesotho: "are u full" },
    { english: "I'm not full", sesotho: "I'm not full" },
    { english: "I'm full", sesotho: "Ki kootsi" },
    { english: "I'm getting full", sesotho: "Aka kuura" },
    
    // Tell him to rush
    { english: "Tell him to rush", sesotho: "mudzi uri ajaye" },
    
    // I'm the one who bred him
    { english: "I'm the one breded him", sesotho: "Kinna kimu lluwileng" },
    { english: "U bred him", sesotho: "Omulwiil" },
    { english: "Who bred u", sesotho: "Kimang awullwilleng" },
    { english: "They breeding him", sesotho: "Bamu lluwa" },
    { english: "They bred him", sesotho: "Bamu lluwile" },
    
    // Why are ur clothes dirty
    { english: "Why are ur clothes dirt why don't u take them out", sesotho: "why diaparo tsaho dili dichila why usadinchi why usa ditluhubuli" },
    
    // Fight for us
    { english: "Fight for us", sesotho: "nnlweele rilweele" },
    { english: "Fight for me", sesotho: "fight for me" },
    
    // Read for us
    { english: "Read for us", sesotho: "riballe" },
    { english: "I will read for u", sesotho: "kow ballla" },
    
    // If it wasn't for me
    { english: "If it wasn't for me", sesotho: "Naisinna naisikanna" },
    
    // U wouldn't know how to read if it wasn't for me
    { english: "U were not gonna know how to read if it wasn't for me", sesotho: "Neiwile udziba ghubala if naisikanna" },
    
    // Car is broken
    { english: "Car is broken", sesotho: "isinyeyile" },
    { english: "Orange is broken", sesotho: "Namune is broken ipatluwile" },
    { english: "Shoes is broken", sesotho: "Shoes is broken isinyeyile" },
    { english: "Pen is broken", sesotho: "Pen is broken isinyeyile" },
    { english: "Glass is broken", sesotho: "Glass is broken ithubeile" },
    { english: "Chair is broken", sesotho: "Chair is broken situlo saka sirobeile" },
    { english: "Book is broken", sesotho: "Book is broken ikeile" },
    { english: "Door is broken", sesotho: "Door is broken orobeile" },
    { english: "My leg is broken", sesotho: "My leg is broken orobdile" },
    
    // If it wasn't for u
    { english: "If it wasn't for u u are now dark but before u were light", sesotho: "If kiri why nowoso wena uba umuntsu mara before obiile umuchwehu" },
    { english: "If it wasn't for u teaching me Quran I wouldn't know how to read", sesotho: "If isikanna kuwurutile ghubala Quran neiwile ghuziba ubala na" },
    
    // If I brought it u would see it
    { english: "If i brought it u were gonna see it", sesotho: "If ki itlishitse nawu stwantse uiboone" },
    
    // I will wait for u
    { english: "I will wait for u", sesotho: "kow u yemela" },
    { english: "I will be waiting for u there", sesotho: "Kabushing tlebe kuwu yemedzi" },
    
    // Lying about me
    { english: "Is lying for me is speaking lies about me", sesotho: "Uyakeletsa mmaaka" },
    
    // Don't make it warm
    { english: "Don't make it warm", sesotho: "Usa timuula" },
    { english: "When u hold cold water and pour warm water u warm the water", sesotho: "Ankere he Ustwere medzi yawu fisha kiya chela yawu tonya watimuula medzi" },
    { english: "I warmed ur bathing water", sesotho: "Ki ti mutsi medzi yagago ya hlaapa" },
    
    // I don't divorce
    { english: "I don't divorce", sesotho: "Akimutlaali" },
    { english: "I don't want to divorce", sesotho: "Akinyaku umutlaala" },
    
    // Your problems increased
    { english: "Ur problems have increased", sesotho: "Increase iyoketsi" },
    { english: "Make it big", sesotho: "Odira ghuri ibe iinchi" },
    
    // Increase voice/water
    { english: "Increase the voice", sesotho: "Ooketsa voice" },
    { english: "Increase water", sesotho: "Ooketsa metsi" },
    { english: "I added more water", sesotho: "Ki ookeditse medzi" },
    { english: "Your problems increased", sesotho: "Matata awo ketseya" },
    
    // Give back money
    { english: "I will give u back ur money", sesotho: "Ko bushetsa chelete yagago" },
    { english: "I returned it", sesotho: "Ki busheditse" },
    
    // Don't look at each other
    { english: "Don't look at each other", sesotho: "Liskalebelaana" },
    
    // I was raised with Alibhai
    { english: "I was raised with alibai", sesotho: "Kidhudishitse ki moullana alibahai" },
    
    // If I wasn't going to enter the car
    { english: "If i wasn't gonna enter inside the car how were u gonna open", sesotho: "If aka tsena If henkebe ki satla kamu koloyini nawutlo bula byang" },
    
    // Escort to airport
    { english: "We escorting him to the airport", sesotho: "We escorting him to there airport" },
    { english: "I will escort him to the airport", sesotho: "Ko mufeleseta ko airport" },
    { english: "I will escort u to the shop", sesotho: "Kow ufeleseta ko shopong" },
    { english: "I escorted him to the shop", sesotho: "Na mufeleseditse ko shoppong" },
    { english: "We escorted him to the shop", sesotho: "Ri mufeleseditse shopong" },
    
    // Why didn't u wear white
    { english: "Why u didn't wear white clothes they didn't wash them", sesotho: "Why awa apara diaparo tsa di white Aba ditlatswa" },
    
    // U are blocked
    { english: "U are blocked", sesotho: "Bimemshiinda Oppalletswi" },
    
    // I will follow u
    { english: "I will follow u", sesotho: "Kow shala murawo" },
    
    // Holding his money already
    { english: "I'm holding his money already", sesotho: "Kimustwarutse tchelete" },
    
    // They went with it
    { english: "They went with it", sesotho: "Badi dzamayisitse" },
    { english: "They started for him", sesotho: "Bamutomile yoona" },
    
    // He was making me laugh
    { english: "He was making me laugh", sesotho: "Nantseesaa" },
    
    // Your phone was like that
    { english: "Your phone was like that", sesotho: "Phone ya gago Nailla" },
    
    // Long time I saw it
    { english: "Long time i saw it", sesotho: "Nak khale ki i bona" },
    
    // U wet my book
    { english: "U wet my book with water", sesotho: "Otapisitse booka ka medzi" }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [knownCards, setKnownCards] = useState([]);
  const [unknownCards, setUnknownCards] = useState([]);
  const [shuffledPhrases, setShuffledPhrases] = useState([]);
  const [stats, setStats] = useState({ correct: 0, incorrect: 0 });
  const [showAllPhrases, setShowAllPhrases] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'english', direction: 'ascending' });

  useEffect(() => {
    shuffleCards();
  }, []);

  const shuffleCards = () => {
    const shuffled = [...allPhrases].sort(() => Math.random() - 0.5);
    setShuffledPhrases(shuffled);
    setCurrentIndex(0);
    setShowAnswer(false);
    setKnownCards([]);
    setUnknownCards([]);
    setStats({ correct: 0, incorrect: 0 });
  };

  const handleNext = () => {
    if (currentIndex < shuffledPhrases.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowAnswer(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowAnswer(false);
    }
  };

  const handleKnow = () => {
    if (!knownCards.includes(currentIndex) && !unknownCards.includes(currentIndex)) {
      setKnownCards([...knownCards, currentIndex]);
      setStats(prev => ({ ...prev, correct: prev.correct + 1 }));
    }
    handleNext();
  };

  const handleDontKnow = () => {
    if (!knownCards.includes(currentIndex) && !unknownCards.includes(currentIndex)) {
      setUnknownCards([...unknownCards, currentIndex]);
      setStats(prev => ({ ...prev, incorrect: prev.incorrect + 1 }));
    }
    handleNext();
  };

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getSortedPhrases = () => {
    let sortablePhrases = [...allPhrases];
    
    if (searchTerm) {
      sortablePhrases = sortablePhrases.filter(phrase => 
        phrase.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
        phrase.sesotho.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (sortConfig.key) {
      sortablePhrases.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    
    return sortablePhrases;
  };

  const currentCard = shuffledPhrases[currentIndex];
  const progress = ((currentIndex + 1) / shuffledPhrases.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <BookOpen className="w-10 h-10 text-indigo-600" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>
              Sesotho Learning 2
            </h1>
          </div>
          <p className="text-lg text-gray-600">Your phrases - the way you speak them</p>
          <p className="text-sm text-gray-500 mt-2">{allPhrases.length} phrases in your own words</p>
          
          <button
            onClick={() => setShowAllPhrases(true)}
            className="mt-4 inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg"
          >
            <Eye className="w-5 h-5" />
            View All Phrases
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600">{currentIndex + 1}</div>
              <div className="text-sm text-gray-600">Current</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{stats.correct}</div>
              <div className="text-sm text-gray-600">Known</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{stats.incorrect}</div>
              <div className="text-sm text-gray-600">Learning</div>
            </div>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-indigo-500 to-blue-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="text-center mt-2 text-sm text-gray-600">
            {Math.round(progress)}% Complete
          </div>
        </div>

        {currentCard && (
          <div className="mb-6">
            <div 
              className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 min-h-[400px] flex flex-col justify-center cursor-pointer transform transition-all duration-300 hover:shadow-3xl"
              onClick={() => setShowAnswer(!showAnswer)}
            >
              <div className="text-center">
                <div className="mb-8">
                  <div className="inline-block px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold mb-4">
                    {showAnswer ? 'Answer' : 'Question'}
                  </div>
                  
                  <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>
                    {showAnswer ? currentCard.sesotho : currentCard.english}
                  </div>
                  
                  {!showAnswer && (
                    <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
                      <Brain className="w-4 h-4" />
                      <span>Click to reveal Sesotho translation</span>
                    </div>
                  )}
                  
                  {showAnswer && (
                    <div className="mt-6 pt-6 border-t-2 border-gray-200">
                      <div className="text-lg text-gray-600 mb-2">English:</div>
                      <div className="text-2xl text-gray-800">{currentCard.english}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 mb-6">
          <button
            onClick={handleDontKnow}
            disabled={currentIndex >= shuffledPhrases.length - 1}
            className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 disabled:bg-gray-300 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:transform-none disabled:cursor-not-allowed"
          >
            <X className="w-5 h-5" />
            Still Learning
          </button>
          
          <button
            onClick={handleKnow}
            disabled={currentIndex >= shuffledPhrases.length - 1}
            className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:transform-none disabled:cursor-not-allowed"
          >
            <Check className="w-5 h-5" />
            I Know This
          </button>
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 text-gray-700 font-semibold py-3 px-8 rounded-xl transition-all duration-200 disabled:cursor-not-allowed"
          >
            ← Previous
          </button>
          
          <button
            onClick={shuffleCards}
            className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <RotateCcw className="w-5 h-5" />
            Restart
          </button>
          
          <button
            onClick={handleNext}
            disabled={currentIndex >= shuffledPhrases.length - 1}
            className="bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 text-gray-700 font-semibold py-3 px-8 rounded-xl transition-all duration-200 disabled:cursor-not-allowed"
          >
            Next →
          </button>
        </div>

        {currentIndex >= shuffledPhrases.length - 1 && (
          <div className="mt-8 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl shadow-xl p-8 text-center">
            <h2 className="text-3xl font-bold mb-4">🎉 Well Done!</h2>
            <p className="text-xl mb-4">You've completed all your phrases!</p>
            <p className="text-lg">
              Known: <span className="font-bold">{stats.correct}</span> | 
              Learning: <span className="font-bold">{stats.incorrect}</span>
            </p>
          </div>
        )}

        {/* All Phrases Modal */}
        {showAllPhrases && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[90vh] flex flex-col">
              <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gradient-to-r from-indigo-500 to-blue-500 text-white rounded-t-2xl">
                <div>
                  <h2 className="text-2xl font-bold">All Your Phrases</h2>
                  <p className="text-sm opacity-90">Total: {allPhrases.length} phrases in your own words</p>
                </div>
                <button
                  onClick={() => setShowAllPhrases(false)}
                  className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-all"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
              
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search English or Sesotho phrases..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div className="flex-1 overflow-auto p-4">
                <table className="w-full border-collapse">
                  <thead className="bg-gray-100 sticky top-0">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-200" onClick={() => requestSort('english')}>
                        English {sortConfig.key === 'english' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-200" onClick={() => requestSort('sesotho')}>
                        Sesotho {sortConfig.key === 'sesotho' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {getSortedPhrases().map((phrase, index) => (
                      <tr key={index} className="border-b border-gray-200 hover:bg-indigo-50 transition-colors">
                        <td className="px-4 py-3 text-gray-800">{phrase.english}</td>
                        <td className="px-4 py-3 text-gray-800 font-medium">{phrase.sesotho}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                
                {getSortedPhrases().length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">No phrases found matching your search.</p>
                  </div>
                )}
              </div>
              
              <div className="p-4 border-t border-gray-200 bg-gray-50 text-gray-600 text-sm rounded-b-2xl">
                Showing {getSortedPhrases().length} of {allPhrases.length} phrases
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SesothoFlashcards2;