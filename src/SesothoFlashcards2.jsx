import React, { useState, useEffect } from 'react';
import { Shuffle, Check, X, RotateCcw, BookOpen, Brain, Eye, Search, XCircle } from 'lucide-react';

const SesothoFlashcards2 = () => {
  // All phrases exactly as you wrote them - with YOUR Sesotho style
  const allPhrases = [
    // From your list - exactly as you wrote them
    { number: 1, english: "Why u lying to me", sesotho: "why onyakela" },
    { number: 2, english: "U lying to me", sesotho: "Wanyakela" },
    { number: 3, english: "I still have it", sesotho: "Ki santse kiyi stwere" },
    { number: 4, english: "U look like a thief", sesotho: "U bonchala uli stotsi" },
    { number: 5, english: "Is black shoes", sesotho: "Kidi tlako tsedintsu" },
    { number: 6, english: "Follow the imam", sesotho: "Shallaa imam murawo" },
    { number: 7, english: "He hid", sesotho: "Otipitlie" },
    { number: 8, english: "But if u didn't tell anyone no one was gonna know that he took", sesotho: "Nkeba usabudza muthu bathu na bakasidzibi ghuri oisteere" },
    { number: 9, english: "Next time don't make it full", sesotho: "Oskaitlaatsa" },
    { number: 10, english: "Why u made it full", sesotho: "Why oitladitse" },
    { number: 11, english: "U arguing with me", sesotho: "wankaanyiiisa" },
    { number: 12, english: "U arguing with me", sesotho: "Onkanyiisa nna" },
    { number: 13, english: "Don't argue with me", sesotho: "Oskankanyiisa" },
    { number: 14, english: "They just poured this water now is still hot", sesotho: "Koowna ba abiya no" },
    { number: 15, english: "They just put this water now", sesotho: "Kow na baa achela nowso" },
    { number: 16, english: "The opened shop", sesotho: "Shopo yawu butswi" },
    { number: 17, english: "The opened shop", sesotho: "Shop yawubuleya" },
    { number: 18, english: "Success", sesotho: "Katlego" },
    { number: 19, english: "He's at his house", sesotho: "Uko mutsing wa hae" },
    { number: 20, english: "He's at their place", sesotho: "Ukwabo" },
    { number: 21, english: "They know u even in the darkness", sesotho: "Wena bawudziba limo lififing" },
    { number: 22, english: "U must be there", sesotho: "U stwantse uba teng" },
    { number: 23, english: "Pull me", sesotho: "nnkoye" },
    { number: 24, english: "It's not like that u lying", sesotho: "Gauwuna u bulayana goauna maaka" },
    { number: 25, english: "why u not read it like the way u sapposed to read it ", sesotho: "why usa i bala kamokho nawu u swantse ui bale " },
    { number: 26, english: "Don't regret", sesotho: "Ghawu swabi ........." },
    { number: 27, english: "I'm regretting", sesotho: "Kiya swaaba" },
    { number: 28, english: "U regretting ", sesotho: "Warameela kujifukia ,,,,,,,,,," },
    { number: 29, english: "Sickness ", sesotho: "Awu tlooli sickness .........." },
    { number: 30, english: "It's a surprise", sesotho: "Ki butlolo" },
    { number: 31, english: "It's a surprise", sesotho: "Ki mutlolo" },
    { number: 32, english: "Are u squeezing it past tense", sesotho: "Waihamuula na?" },
    { number: 33, english: "They were happy with him", sesotho: "Nabamutabeela ......." },
    { number: 34, english: "It's a miracle amazing", sesotho: "Mo ki mitlooolo" },
    { number: 35, english: "I'm scared / I fear", sesotho: "Ka boifa" },
    { number: 36, english: "To disappear past tense", sesotho: "Wanyameela" },
    { number: 37, english: "My phone disappeared", sesotho: "Phone yaka i nyameetse" },
    { number: 38, english: "U getting", sesotho: "Wakatleya" },
    { number: 39, english: "U getting happy", sesotho: "Wena awa katleya ''''''''' " },
    { number: 40, english: "To scare someone from madrassa", sesotho: "Ghu chabisha unchabisha madrassa" },
    { number: 41, english: "They will make u happy", sesotho: "Batlawu tlakisha ........ " },
    { number: 42, english: "I'm blind", sesotho: "Kisfoofu" },
    { number: 43, english: "U blind", sesotho: "Osfoofu" },
    { number: 44, english: "U have a sharp knife", sesotho: "Unalili faata buhanza" },
    { number: 45, english: "It doesn't make sense", sesotho: "Ntee adiri sense" },
    { number: 46, english: "Stick", sesotho: "Koota" },
    { number: 47, english: "Don't step on me", sesotho: "oskanghatela" },
    { number: 48, english: "They stepped on me yesterday", sesotho: "Onghattelledzi mabaane" },
    { number: 49, english: "They took someone's blood", sesotho: "Bamuchitsi maadi" },
    { number: 50, english: "They took someone's blood", sesotho: "Batsere muthu madi" },
    { number: 51, english: "U are perfect for each other", sesotho: "Lina lastwanelaana" },
    { number: 52, english: "U don't want to be cooked", sesotho: "Awunyaku u aapeiwa" },
    { number: 53, english: "U don't want to be washed", sesotho: "Awunyaku utlatswiwa" },
    { number: 54, english: "I will wash myself", sesotho: "Ke tlo itlatswa" },
    { number: 55, english: "U don't want to be told", sesotho: "Awunyaki wubustiwa" },
    { number: 56, english: "U don't want to be picked", sesotho: "Awunyaki ukukiwa" },
    { number: 57, english: "Don't drop water on me", sesotho: "Oskanchela ka medzi" },
    { number: 58, english: "The one who didn't fight", sesotho: "Mo asimo olwelang" },
    { number: 59, english: "Carry me on your back", sesotho: "Tsuleela mpakuliye" },
    { number: 60, english: "Carry me on your back", sesotho: "Nstuleela nipakuliye" },
    { number: 61, english: "He's carrying me on his back here", sesotho: "Wame pakuwa apa" },
    { number: 62, english: "They carried on their backs inside", sesotho: "Batsuledittse kamo" },
    { number: 63, english: "Carry me on your back", sesotho: "Amenipakuliya" },
    { number: 64, english: "He carried me on his back", sesotho: "Untsulutsi" },
    { number: 65, english: "Al Ghuzwa is the name of the battles that Rasulullah went through", sesotho: "Al ghuzwa ki libitso la dintwa tse Rasulula adifitileng mo tsoona" },
    { number: 66, english: "They are the battles that Rasulullah went through", sesotho: "Ki dintwa tse Rasulula adifitileng mo stoona" },
    { number: 67, english: "He had a war in Joburg", sesotho: "Onali ntwa ko joburg" },
    { number: 68, english: "I can't be scared", sesotho: "Aki tsusiwi" },
    { number: 69, english: "These are the things he fought for", sesotho: "Kidilo tse adilwileng" },
    { number: 70, english: "He had people taking care of him", sesotho: "Na analibathu bamutlokomelang" },
    { number: 71, english: "The other one of the body parts", sesotho: "Omonkwe wadistostwane" },
    { number: 72, english: "Enter inside the bucket is for water", sesotho: "Tsenang mughare a mukoodi ki ntu yadi" },
    { number: 73, english: "They are doing it in the bucket", sesotho: "Diyako mukotiini" },
    { number: 74, english: "They shouldn't step on u", sesotho: "Bakasidi haati" },
    { number: 75, english: "Birds", sesotho: "Liiba mayiiba" },
    { number: 76, english: "See the one taking care of him", sesotho: "Umuone owa mutlokomelang" },
    { number: 77, english: "There was a bird", sesotho: "Naili liiba" },
    { number: 78, english: "One day there was a bird", sesotho: "One day liba leli one nalisteng" },
    { number: 79, english: "He thanked Allah for giving him power", sesotho: "O lebohile Allah ka ho mo fa matla" },
    { number: 80, english: "They almost chased him", sesotho: "Banyakile umukuba" },
    { number: 81, english: "So they should not trap on u", sesotho: "So they should not trap on you" },
    { number: 82, english: "Lion", sesotho: "Tau" },
    { number: 83, english: "Walk nicely don't step on things", sesotho: "Dzamaya pila Oska ghata ntwe" },
    { number: 84, english: "U scare me", sesotho: "Wantsusa" },
    { number: 85, english: "U don't scare", sesotho: "Awutsusa" },
    { number: 86, english: "I'm not scared", sesotho: "Akitsusiwa" },
    { number: 87, english: "They opened walk nicely they won't step on u", sesotho: "Babutse batsamaye pila bakasiwughatteli" },
    { number: 88, english: "When u add it's 12", sesotho: "He utlakane ki 12" },
    { number: 89, english: "Where u taking me", sesotho: "Linkisha kae" },
    { number: 90, english: "U are destroying", sesotho: "Lina la sinyeletsa" },
    { number: 91, english: "I can't reach", sesotho: "aki fihleli" },
    { number: 92, english: "They look alike they are showing themselves", sesotho: "Aditswani diyabonchela" },
    { number: 93, english: "U heavy on me", sesotho: "Onkhamurutho" },
    { number: 94, english: "The bucket line u breaking it", sesotho: "Li paka line wa isinya" },
    { number: 95, english: "There's a lot of space", sesotho: "Inali space ee sesinchi" },
    { number: 96, english: "Kiss him", sesotho: "Mo aka" },
    { number: 97, english: "Where u were sitting with moullana alibhai", sesotho: "Kow nawuntsi li moullana alibhai" },
    { number: 98, english: "They increase food", sesotho: "Baoketsadijo" },
    { number: 99, english: "We would park the chairs", sesotho: "Ropaka ditiilo" },
    { number: 100, english: "Don't annoy each other", sesotho: "Okasinkankishani lina" },
    { number: 101, english: "Throw it away in the dustbin", sesotho: "Khipela onlatle mo dasbin" },
    { number: 102, english: "He raised the nail", sesotho: "Walighudisha nail" },
    { number: 103, english: "He grows the nail", sesotho: "Waghudish" },
    { number: 104, english: "He grows the nail", sesotho: "O loketsi linala" },
    { number: 105, english: "Pass it", sesotho: "Fitisha" },
    
    // From your G1 list
    { number: 106, english: "Did u put for me the food on the fridge", sesotho: "Ompiyetse dijo kamo friedge" },
    { number: 107, english: "Put for me", sesotho: "mpiyele" },
    { number: 108, english: "I put for u", sesotho: "kuwubiyetsi mo friedge" },
    { number: 109, english: "Your meat I put it on the fridge", sesotho: "Sishebo sa gago ki sibeile mo friedge" },
    { number: 110, english: "Put for me the food on the table", sesotho: "Mpeyele dijo tafoleng" },
    { number: 111, english: "I'm gonna put for u the food on the table", sesotho: "Kow u biyela dijo kamo tafoleng" },
    { number: 112, english: "He put for me", sesotho: "Ompiyetsi" },
    { number: 113, english: "He put for me the book on the table", sesotho: "Obeile booka aka motafuleng" },
    { number: 114, english: "Yesterday he put my book on the table", sesotho: "Mabane obeile booka aka motafuleng" },
    { number: 115, english: "They put for u", sesotho: "Bawu biyetsi" },
    { number: 116, english: "I put for u", sesotho: "Kiwubiyetsi" },
    { number: 117, english: "I put for him", sesotho: "Kibiyedzi yena" },
    { number: 118, english: "I put for him", sesotho: "Ki mmiyedzi" },
    
    // Cold weather
    { number: 119, english: "In this cold u want to drink cold water", sesotho: "Ka jeko otonya tata" },
    { number: 120, english: "It's so cold u want cold drink", sesotho: "O tonya so wena onyaka coldrink" },
    { number: 121, english: "These days u dress expensive and walk with ur expensive phone", sesotho: "Matsatsi a u apara kaw utura o dzamaya li phone yawu tura" },
    
    // Tomorrow
    { number: 122, english: "Tomorrow it won't be me", sesotho: "Ikisibi nna" },
    { number: 123, english: "Tomorrow it won't be me", sesotho: "Kabushing tlebe isinna" },
    
    // To plant
    { number: 124, english: "To plant", sesotho: "Ghu biyedzi" },
    { number: 125, english: "He put for who", sesotho: "Who biyedzi mang" },
    
    // Go where u were going
    { number: 126, english: "Go where u were going", sesotho: "Iya kwa nnaooya" },
    { number: 127, english: "Go where u were going", sesotho: "Dzamaya ko nnawudzamayang" },
    
    // It will switch on itself
    { number: 128, english: "It will switch on itself", sesotho: "Yo titima" },
    { number: 129, english: "It will switch on itself", sesotho: "Lo titima" },
    { number: 130, english: "It will switch on itself", sesotho: "Lo tichuma" },
    
    // Journey
    { number: 131, english: "How was ur journey", sesotho: "Otravotsi byang" },
    { number: 132, english: "I traveled well", sesotho: "Ki travotsi pila" },
    
    // Sit on chair
    { number: 133, english: "I want to sit on the chair", sesotho: "Ki nyaku ona mo stilo" },
    { number: 134, english: "He sitting on the chair", sesotho: "Ontsi mostilo" },
    
    // Still learning
    { number: 135, english: "I'm still learning", sesotho: "Ki a ithutha" },
    { number: 136, english: "I'm still learning", sesotho: "Ki santsi ki tithuta" },
    { number: 137, english: "I'm still learning to speak English", sesotho: "Ki santsti kitiruta go bolela English" },
    
    // Put me in
    { number: 138, english: "Put me in", sesotho: "ntsentse" },
    { number: 139, english: "Who put me in", sesotho: "Ki mang tsenchitsen" },
    
    // I will be in
    { number: 140, english: "I will be in joburg", sesotho: "Tlebe kili ko joburg" },
    { number: 141, english: "I will be in bela bela", sesotho: "Kabushing tlebe kilimo bela bela" },
    
    // Make it big
    { number: 142, english: "Make it big", sesotho: "Odira ghuri ibe iinchi" },
    
    // Increase
    { number: 143, english: "Increase the voice", sesotho: "Ooketsa voice" },
    { number: 144, english: "Increase the water", sesotho: "Ooketsa metsi" },
    { number: 145, english: "I increased the water", sesotho: "Ki ookeditse medzi" },
    
    // Decrease
    { number: 146, english: "U decreased the water", sesotho: "Ooo afutsi metsi" },
    { number: 147, english: "U decreased the water", sesotho: "aafula medzi" },
    { number: 148, english: "I decreased the volume", sesotho: "Ki a futsi volume" },
    
    // You said
    { number: 149, english: "U the one said we must take out our phone from here we must take somewhere else", sesotho: "U rile ori rinche phone yari na ri ebiye" },
    { number: 150, english: "Other place", sesotho: "Place yenkwe" },
    
    // If I wasn't gonna tell u
    { number: 151, english: "If I wasn't gonna tell u how were u gonna know", sesotho: "If Henkebe kisawubudza wudzina byang" },
    { number: 152, english: "If I didn't tell u how would u know", sesotho: "If nakisawu butsa nawuyo tsiba byang" },
    
    // Between u and him
    { number: 153, english: "Between u and him who's big", sesotho: "Mo wena li ola umo ghulu kimang" },
    { number: 154, english: "Between u and him who's big", sesotho: "omokima kimang" },
    { number: 155, english: "Between u and him who's big", sesotho: "muhare a awena lio kimang aling mughulu" },
    
    // Put in pockets
    { number: 156, english: "U are putting in ur pockets", sesotho: "Oi biya kamo potleye" },
    { number: 157, english: "U putting in ur pockets", sesotho: "Obiyang kamo potleya" },
    { number: 158, english: "He put in his pocket yesterday", sesotho: "Mabane oibeile kamo potleya" },
    
    // Keep quiet
    { number: 159, english: "I told him to keep quiet and he kept quiet", sesotho: "Kimmuditse ghuri adidimala mara hadidimala" },
    
    // Choosing for them
    { number: 160, english: "I'm choosing for them", sesotho: "Kiketela boona" },
    
    // Before I used to know
    { number: 161, english: "Before i used to know how", sesotho: "Na ki khonu udziba" },
    { number: 162, english: "I used to be able", sesotho: "Ne ki khona" },
    { number: 163, english: "But now i don't know", sesotho: "mara nowso i aki dzibi" },
    { number: 164, english: "Your problems increase", sesotho: "Matata awo oketse" },
    
    // U scared me
    { number: 165, english: "U scared me u made me scared", sesotho: "unchusitse" },
    
    // Take things to ur house
    { number: 166, english: "Tomorrow i will take things to ur house", sesotho: "Kabushing koyisha diaparo kwenu" },
    
    // They told them
    { number: 167, english: "They told them but they didn't know", sesotho: "Baba biditse mara aba dziba" },
    
    // Eggs are boiled
    { number: 168, english: "Those are eggs are boiled", sesotho: "Eee abustwa" },
    
    // Shouldn't have spoken
    { number: 169, english: "U shouldn't have speak about jamah", sesotho: "U shouldn't have speak about jamah" },
    
    // Disrespectful
    { number: 170, english: "He's disrespectful", sesotho: "Wa teella" },
    { number: 171, english: "He's disrespectful", sesotho: "aanamikhwa" },
    
    // Became father
    { number: 172, english: "He became a father when i was born", sesotho: "Obile papa nako ki beleghaa" },
    
    // Shirk
    { number: 173, english: "Shirk is when u worship someone else not Allah", sesotho: "Shirk he wu worshipa muthu omunkwe asink allah" },
    
    // Animals
    { number: 174, english: "Cow", sesotho: "Koomu" },
    { number: 175, english: "Chicken", sesotho: "Khuuughu" },
    
    // Fortune telling
    { number: 176, english: "Fortune telling", sesotho: "Ntwe itlo dirakhalang" },
    
    // Go sit with people
    { number: 177, english: "Go sit with people u were sitting with yesterday", sesotho: "Tsamunang libathu naunalidutsi li boona mabane" },
    
    // Smoke
    { number: 178, english: "Smoke", sesotho: "Muushi" },
    { number: 179, english: "My turn", sesotho: "Tapo yaka" },
    
    // Burned
    { number: 180, english: "It burned yesterday", sesotho: "Iswile mabane" },
    { number: 181, english: "I saw smoke coming out", sesotho: "Kibone mushi o oostswa" },
    
    // We will be 2
    { number: 182, english: "We will be 2 of us just like the way we came", sesotho: "Tomorrow tlebe rili 2 kamukho ritlileng" },
    
    // Stayed behind
    { number: 183, english: "He stayed behind", sesotho: "Ushalledzi kumurago" },
    { number: 184, english: "We left as 2", sesotho: "Ra dzamaye rili 2" },
    { number: 185, english: "He met someone and they asked him where Yusuf is he said he stayed behind", sesotho: "Hewu tlakana li muthu and bawu butsitsa ghuri Yusuf okae umutzdza uri oshaledzi" },
    
    // Left with small
    { number: 186, english: "I'm left with small rice", sesotho: "Ki shetsi ka reice i nyane" },
    { number: 187, english: "I'm left with small food", sesotho: "Ki shetsi kadijo tse di nyaane" },
    { number: 188, english: "I'm left with small stew", sesotho: "Ki shetsi ka shishebo sesi nyane" },
    
    // Shouldn't have spoken about him
    { number: 189, english: "U shouldn't have spoken about him", sesotho: "Nawutsa hatswanu obelela ka yena" },
    
    // Water boiled
    { number: 190, english: "Water is boiled", sesotho: "Medzia abidishiwa" },
    { number: 191, english: "I'm boiling the water", sesotho: "Ki bidisha medzi" },
    
    // To fill
    { number: 192, english: "To fill", sesotho: "Ghu tlatsa" },
    { number: 193, english: "I filled the form", sesotho: "Ki tladitse form" },
    { number: 194, english: "I filled the form", sesotho: "Ki nkwedzi form" },
    
    // Things look nice
    { number: 195, english: "This things are looking to be nice", sesotho: "Dilo tse dibonchala dili pila" },
    
    // Was gonna come
    { number: 196, english: "I was gonna come but i didn't get time", sesotho: "Na kitlo tla mara aka kriya naako" },
    { number: 197, english: "I was gonna come but i didn't get time", sesotho: "Na kiri katla mara aka kriya naako" },
    
    // Did u see me drinking
    { number: 198, english: "Did u see me drinking", sesotho: "Sala wa mpoona ki nwa" },
    
    // Read this
    { number: 199, english: "Read this", sesotho: "Bala mooo otle" },
    
    // Take kids at school
    { number: 200, english: "He must take kids at school", sesotho: "Swantse otsie bana ko skoloon" },
    { number: 201, english: "He must take kids to school", sesotho: "Oishe bana ko skolon" },
    
    // Mustn't sit against wall
    { number: 202, english: "He mustn't sit against the wall", sesotho: "Nkwana ola haatswane ona mo libote" },
    
    // Where's the place
    { number: 203, english: "Where's the place", sesotho: "Ke mokae" },
    
    // U embarrassed me
    { number: 204, english: "Yesterday u embarrassed me", sesotho: "Mabane untlabisitse dekaale" },
    { number: 205, english: "U embarrassed me", sesotho: "Wena untlabisitse dikaale" },
    
    // U becoming
    { number: 206, english: "U becoming thin", sesotho: "Nowsa wa ghooota" },
    { number: 207, english: "U becoming thin", sesotho: "Otoma wu ghoota" },
    { number: 208, english: "U becoming fat", sesotho: "Otoma u nooona" },
    
    // Roof leaking
    { number: 209, english: "The roof start to leak", sesotho: "Roofu ya duuuutla" },
    
    // It was written they erased
    { number: 210, english: "It was written momina they erased it", sesotho: "Nainkwedzi momina baipumudzi" },
    
    // When were u born
    { number: 211, english: "U were born on may when", sesotho: "Obelilwe ka may kadi gae" },
    
    // Certificate lying
    { number: 212, english: "Certificate is lying", sesotho: "Sertifticati sayaaka" },
    
    // Took out key
    { number: 213, english: "He took out key of the store room", sesotho: "Onchitse key yako store room" },
    
    // Are u winning
    { number: 214, english: "Are u winning", sesotho: "otla piila" },
    
    // Other shops
    { number: 215, english: "On the other shops this things are 10 rand", sesotho: "Ko shoppong tsedinkwe ntweki ki 10 rand" },
    { number: 216, english: "These things are 10 rand", sesotho: "Dilo tse kidi 10 rand" },
    
    // U played well
    { number: 217, english: "U played well", sesotho: "Ki dledzi piiila" },
    
    // Looking for something
    { number: 218, english: "Are u looking for something", sesotho: "Unyakana li iing" },
    
    // Craving
    { number: 219, english: "I'm craving for tea", sesotho: "Ki dumile tea" },
    { number: 220, english: "I'm craving for food", sesotho: "Ki dumile dijo" },
    { number: 221, english: "I'm craving to play soccer", sesotho: "Ki dumile ghu dlala bolo" },
    { number: 222, english: "I'm craving to go to madrassa", sesotho: "Ki dumile ghu ya madrassa" },
    
    // When I was small
    { number: 223, english: "When i was small", sesotho: "Nako kili nkwana" },
    { number: 224, english: "When we were small", sesotho: "Nako rili baana" },
    
    // Saw smoke
    { number: 225, english: "I saw too much smoke coming out", sesotho: "Kibone mushi utswa tata" },
    { number: 226, english: "I saw that there was too much smoke coming out", sesotho: "Kibone ghuri unali mushi umunchi ootswa" },
    
    // Don't embarrass me
    { number: 227, english: "Don't embarrass me", sesotho: "Oska ntlabitsa dikaale" },
    { number: 228, english: "They embarrass each other", sesotho: "Batlabitsana dikaale" },
    { number: 229, english: "Don't embarrass each other", sesotho: "Liska tlabitsana dikaale" },
    
    // Go sit with the one
    { number: 230, english: "Go sit with the one u were sitting with", sesotho: "Tsamunna li muthu nawu na li nnang li yena mabane" },
    { number: 231, english: "Go sit with the people u were sitting with", sesotho: "Tsamunang libathu ba nawuntsi libone li boona mabane" },
    
    // Took out whose phone
    { number: 232, english: "U took out who's phone", sesotho: "Onchitse phone ya mang" },
    
    // Left with small money
    { number: 233, english: "I'm left with small money", sesotho: "Ki shetsi ka chalete e nyana" },
    { number: 234, english: "The other money I bought chips with it", sesotho: "chelete yenkwe ki rekile tchepisi kayona" },
    { number: 235, english: "I'm left with few things", sesotho: "Ki shetsi kadilo tse dinyane" },
    { number: 236, english: "I'm left with few people", sesotho: "Ki shetsi kabathu baba nyane" },
    
    // Bread for 5 rand
    { number: 237, english: "U know those bread for 5 rands", sesotho: "Wabutsiba burutho bola bwa 5 ranta" },
    
    // U were supposed to call Adam to play
    { number: 238, english: "U were supposed to call Adam to play", sesotho: "Nawutswanedzi ubidza Adam wa dlala" },
    
    // Compulsory to return borrowed items
    { number: 239, english: "It's compulsory to return borrowed items", sesotho: "Obutlokwa ghubushetse dilo tse bawu adimileng tsoona" },
    
    // Character
    { number: 240, english: "Character", sesotho: "Miiikwa" },
    
    // Allah loves good character
    { number: 241, english: "Allah loves a person with the best character", sesotho: "Allah ari mutu amuratang ki muthu unali mikwa" },
    
    // Dunya is prison for believers
    { number: 242, english: "This world is a prison for the believers and paradise for the disbelievers", sesotho: "Dunya ke chankana ya badumedi, paradeise ya ditumedsi" },
    { number: 243, english: "They want 100 in 1", sesotho: "Banyaka badi 100 kili 1" },
    
    // U put me good
    { number: 244, english: "U put me good or u wrote good for me", sesotho: "Oommpiyetsi good" },
    
    // Don't live with shaytan
    { number: 245, english: "We don't live with satan", sesotho: "Arinni li satani" },
    
    // Something u do with mind
    { number: 246, english: "Is something that u do with ur mind", sesotho: "Ki ntwe oirang Katlaluhanyo" },
    
    // Can't see what person thinks
    { number: 247, english: "U can't see what a person thinks about", sesotho: "Okaskhonu ubona ghuri muthu onahannang" },
    
    // Quran with wudhu
    { number: 248, english: "Is haram to hold the quran with no wudhu", sesotho: "Ki siibi ghustwara Quran osna u dhu" },
    
    // Can't lean on wall
    { number: 249, english: "U can't lean on the wall", sesotho: "Awastwan una molibote he ubala Quran" },
    { number: 250, english: "U can't lean on the wall while reading Quran", sesotho: "Awastwanu utiteeka he ubala Quran" },
    
    // Don't lie down while reading Quran
    { number: 251, english: "Don't lie down while reading the quran", sesotho: "Oska patlama he ubala Quran" },
    
    // Brown grows fast
    { number: 252, english: "Brown it grows person fast", sesotho: "Bari brown ighuudisha kapiila" },
    
    // Sweet potato
    { number: 253, english: "Sweet potato", sesotho: "Potaata" },
    
    // Used to be Muslim
    { number: 254, english: "They used to be Muslim", sesotho: "They used to be Muslim" },
    
    // Long cloth
    { number: 255, english: "Were long cloth", sesotho: "Aparang diaparo tse dighuulu" },
    
    // Shouldn't wear short clothes
    { number: 256, english: "We shouldn't wear short clothes", sesotho: "Bari ara stwanu ghu apara dishorti tsenyaani" },
    { number: 257, english: "We should wear long clothes", sesotho: "Baristwantse riapare diaparo tse di telle" },
    
    // Return borrowed clothes
    { number: 258, english: "A person who borrows clothes must return them", sesotho: "Muthu awu adimila diaparo tswantse udibuushe" },
    { number: 259, english: "U must return them", sesotho: "Or stwantse udibusheetse" },
    { number: 260, english: "U must return them to the person u borrowed from", sesotho: "Stwantse udibusheetse ko muthu awu adimileng yona" },
    
    // Allah doesn't forgive those who don't forgive
    { number: 261, english: "Allah doesn't forgive people that don't forgive others", sesotho: "Mudimu hastwareli batho baba satswarweng batho babankwe" },
    { number: 262, english: "He forgives the mistakes of his Muslim friend", sesotho: "Afitla diposo tsali chomi ya gae yali Muslim" },
    
    // New teachers
    { number: 263, english: "They are new teachers", sesotho: "Onali matichera amapya" },
    { number: 264, english: "They are new teachers", sesotho: "Kima tichera amampya" },
    { number: 265, english: "They are new teachers", sesotho: "Kichera emmpya" },
    
    // Things look nice but aren't
    { number: 266, english: "This things are looking like they nice but they are not nice", sesotho: "Dilo tse dibonchala dili pila mara adi pila" },
    { number: 267, english: "This things are looking like they nice but they are not nice", sesotho: "Dilo tse dibonchala nkari dili pila mara adi pila" },
    
    // Clever girl
    { number: 268, english: "There's a clever girl", sesotho: "Clever girl ashi" },
    
    // Thigh is private part
    { number: 269, english: "Thigh is in a private party", sesotho: "siruupe simo privating" },
    
    // Their law
    { number: 270, english: "Is their law", sesotho: "Ki mullawo wa bona" },
    
    // What do u support
    { number: 271, english: "U support what", sesotho: "O Feva lang" },
    
    // His mom refused him
    { number: 272, english: "His mom refused him", sesotho: "Mmae wamuhannedza" },
    { number: 273, english: "They will refuse u", sesotho: "Batlowu hannedza" },
    { number: 274, english: "I will refuse u", sesotho: "Ki tlow uhannedza" },
    { number: 275, english: "They will refuse u", sesotho: "Or bamu hannnee" },
    
    // Big eyes
    { number: 276, english: "Big eyes", sesotho: "Mahlo a juka Arikarilubishi" },
    { number: 277, english: "Big eyes", sesotho: "Kirilubiishi" },
    { number: 278, english: "Big eyes", sesotho: "Kyaamaakiima" },
    
    // They poisoned them
    { number: 279, english: "They poisoned them", sesotho: "Baba chelledzi dijo" },
    
    // Fight for it
    { number: 280, english: "I will fight for it", sesotho: "Ki tlo i lweela" },
    
    // It breaks me
    { number: 281, english: "It breaks me", sesotho: "Yammpatluula" },
    { number: 282, english: "It breaks me", sesotho: "na aimpaatluula" },
    
    // I want to smoke, I'm breaking inside
    { number: 283, english: "I'm breaking inside", sesotho: "Kapatluwa" },
    
    // I just bathed
    { number: 284, english: "I just bath", sesotho: "Kajeko kiti tlapetsi dzi" },
    
    // Rice is getting there
    { number: 285, english: "Rice is getting there", sesotho: "Rica isantsani ibila" },
    
    // But u almost
    { number: 286, english: "But u almost", sesotho: "maraumoawufi" },
    
    // I'm near
    { number: 287, english: "I'm near", sesotho: "Uko kae kimo khaawufi" },
    { number: 288, english: "I'm near your house", sesotho: "Kimokhawufi lintlu yagago" },
    
    // U must rush
    { number: 289, english: "U must rush walk fast", sesotho: "Opakishe Dira kapila upakishe" },
    { number: 290, english: "Look how they are rushing", sesotho: "Bona bapakiishabyaang" },
    
    // They shot him
    { number: 291, english: "They shot him", sesotho: "Bamutuncha" },
    { number: 292, english: "I will shoot u", sesotho: "kow tunncha" },
    { number: 293, english: "They robbed me at the shop", sesotho: "Bantuchitse" },
    { number: 294, english: "They robbed me at the shop is fake", sesotho: "Bawutunchitse" },
    
    // Books full of phones
    { number: 295, english: "Your books are full of phones", sesotho: "Dibooker tsawo ditletsi mafeene" },
    
    // Cockroach
    { number: 296, english: "Cockroach", sesotho: "Cokroach" },
    
    // Getting tired of going up and down
    { number: 297, english: "I'm getting tired of going up and down", sesotho: "Kia trafeya" },
    
    // Grinding
    { number: 298, english: "Grinding", sesotho: "Ghunkunankuna" },
    { number: 299, english: "Grinding", sesotho: "Nkari wankuna nkuuna" },
    
    // He warned me
    { number: 300, english: "He warned me", sesotho: "Unkhaadile" },
    
    // Don't forget me
    { number: 301, english: "Don't forget me", sesotho: "Osantibaaala" },
    
    // Don't look at me
    { number: 302, english: "Don't look at me", sesotho: "Oskantibeela" },
    
    // Copying me
    { number: 303, english: "He's copying me", sesotho: "Issa wankedisheetsa" },
    
    // Breaking the law
    { number: 304, english: "I'm breaking the law", sesotho: "Ki itlula mulawo" },
    { number: 305, english: "To break the law", sesotho: "Ghutlula mulawo" },
    { number: 306, english: "These kids break the law", sesotho: "Bana aba batlula mulawo" },
    
    // Women are hot
    { number: 307, english: "Women are hot", sesotho: "Basadi bafutumedzi" },
    
    // He harvested
    { number: 308, english: "He harvested", sesotho: "O rwiile" },
    
    // Print like shoe print
    { number: 309, english: "Print like the shoe print", sesotho: "Mutlaala" },
    { number: 310, english: "I want to give one example", sesotho: "Kinyaku udira kamutlaala omonkwe" },
    
    // Not gonna wake up
    { number: 311, english: "I'm not gonna wake up at 8", sesotho: "Nkasitsughi ka 8" },
    
    // Nice food
    { number: 312, english: "Nice food", sesotho: "Minyonyo" },
    
    // Why they chasing u
    { number: 313, english: "Why u like they chasing u", sesotho: "Why o cari bawu kitiimisha" },
    
    // U are blocked
    { number: 314, english: "U are blocked", sesotho: "Bime mshiinda opaletswi" },
    
    // He scared me
    { number: 315, english: "He scared me", sesotho: "onchusiiitse" },
    
    // It's beautiful
    { number: 316, english: "The car is beautiful", sesotho: "Koloye kiya lina aa ibuutse ibuutse" },
    
    // I came but was late
    { number: 317, english: "I came but i was late", sesotho: "Ki tlile na killatestwi" },
    
    // U remind me of Issa
    { number: 318, english: "U remind me of issa", sesotho: "Onnkhuuputsa ka issa" },
    
    // U not even beautiful
    { number: 319, english: "U not even beautiful", sesotho: "Ebile awupila" },
    
    // Messenger
    { number: 320, english: "Messenger", sesotho: "wawurumiwa" },
    { number: 321, english: "He is the last prophet", sesotho: "Ki prophet wa ma fellow" },
    
    // Show people right path
    { number: 322, english: "So they can show people the right path", sesotho: "So ba khonu Go bonchaa bathu tsiila ya niti" },
    
    // Worship Allah only
    { number: 323, english: "They worship allah only", sesotho: "Barapele allah fela" },
    
    // Allah raised him
    { number: 324, english: "Allah raised him", sesotho: "Allah umuwishitse jana" },
    
    // To be born
    { number: 325, english: "To be born", sesotho: "ghubelleyaa" },
    
    // Give money to poor
    { number: 326, english: "To give money to the poor", sesotho: "Ghufa chelete mo bathu basokolang" },
    
    // Stay far from bad things
    { number: 327, english: "They stay far from bad things", sesotho: "Banna khuule modilo tsedimpi" },
    
    // From Limpopo to Tembisa
    { number: 328, english: "From Limpopo to tembisa", sesotho: "Ho tloha Limpopo ho ya Tembisa" },
    
    // Rice broke herself
    { number: 329, english: "Rice broke herself", sesotho: "Rice aka ipunyeile" },
    { number: 330, english: "She robbed herself", sesotho: "Otirobile" },
    
    // He wants to speak lies about me
    { number: 331, english: "He wanna speak lies about me", sesotho: "Onyaku uya kelledza maaka ka nna" },
    
    // U poked me
    { number: 332, english: "U poked me", sesotho: "Linkotliile" },
    
    // Where are u taking us
    { number: 333, english: "Where are u taking us", sesotho: "Oriwisha kae" },
    
    // U can't cry only
    { number: 334, english: "U can't cry only", sesotho: "Oka silli feela" },
    
    // He never arrived
    { number: 335, english: "He never arrived", sesotho: "assinki afitla" },
    { number: 336, english: "He never arrived", sesotho: "Asimo cresheng" },
    
    // It enters here must i put it
    { number: 337, english: "It enters here must i put it", sesotho: "Ya tsena mo? Ki itsentse?" },
    { number: 338, english: "I give him the last one only", sesotho: "Ki muufa mafello aakhwedi fela" },
    
    // It agreed
    { number: 339, english: "It agreed", sesotho: "idummetsi" },
    
    // Do tashahud while sitting
    { number: 340, english: "U do tashahud while sitting like this", sesotho: "Odiya tashahudi unntsi so" },
    
    // Take out let's see
    { number: 341, english: "Take out let see it", sesotho: "Ncha ri ibone" },
    
    // On the 21st time goes up
    { number: 342, english: "On the 21 ishu time goes up", sesotho: "Kadi 21 isha yanameela" },
    
    // Don't touch my hands
    { number: 343, english: "Don't touch my hands", sesotho: "Osakoma litsogho laka" },
    
    // I passed u
    { number: 344, english: "I passed u", sesotho: "Kuwu tlutse" },
    
    // He will cry then hate us
    { number: 345, english: "He will cry then he will hate us", sesotho: "Wo lla then wo retloya" },
    
    // U will stay my man
    { number: 346, english: "U will stay my man", sesotho: "Otla shala sani" },
    
    // Long time I was sent
    { number: 347, english: "Long time i was sent", sesotho: "Khale na kirumiwa" },
    
    // Why came to madrassa while sick
    { number: 348, english: "Why u came to madrassa while sick", sesotho: "Why o tlile madrassa o lwala" },
    
    // Men only
    { number: 349, english: "They say is men only", sesotho: "Bari kibanna fela" },
    
    // Step on me
    { number: 350, english: "To step on me", sesotho: "Wankhatela" },
    
    // Ground is prison of those who trust
    { number: 351, english: "The ground is the prison of those who trust", sesotho: "Li fase le ki tronko ya bathu bawutsepa" },
    
    // Paradise
    { number: 352, english: "Paradise", sesotho: "Ki paradise" },
    
    // I didn't see u
    { number: 353, english: "I didn't see u", sesotho: "Nakisa libona" },
    
    // Getting him money
    { number: 354, english: "I'm getting him the money", sesotho: "Kimu nyakila chelete" },
    { number: 355, english: "I'm getting him the money", sesotho: "Kimu kreyila chelete" },
    
    // Beard
    { number: 356, english: "Beard", sesotho: "diteetu" },
    { number: 357, english: "He has so much beard", sesotho: "Unali ditetu tsedinch" },
    { number: 358, english: "He has so much beard", sesotho: "Unali ditetu tsenchi" },
    
    // He raised his hand
    { number: 359, english: "He raised his hand", sesotho: "Naziri uyemishitse litsoho" },
    
    // Sin
    { number: 360, english: "Sin is the bad things that u do", sesotho: "Sibi kidilo tse odidiyang tse dimpa" },
    
    // If u lend me phone
    { number: 361, english: "If u lend me phone", sesotho: "If onkadima phone" },
    
    // Wipe the tears
    { number: 362, english: "Wipe the tears", sesotho: "Pumula dikeledi" },
    
    // We skipped him
    { number: 363, english: "We skipped him", sesotho: "Rimutlusi" },
    { number: 364, english: "We will skip u", sesotho: "Rowu tluula" },
    
    // Why is he sick and has money
    { number: 365, english: "Why is he sick and has money", sesotho: "Why he naki lwaala li samfa chelete" },
    
    // Can I come
    { number: 366, english: "Can i come", sesotho: "Kaana ka tla?" },
    
    // Issa doesn't want to talk
    { number: 367, english: "Issa doesn't wanna talk to you", sesotho: "Issa Asawuboledisha" },
    
    // Before u were fat now thin
    { number: 368, english: "Before u were fat now u thin", sesotho: "Before u hoota mara nowso wa noona" },
    { number: 369, english: "Before u were big now u thin", sesotho: "Before uli umukima nowso u hootile" },
    { number: 370, english: "He used to be big now thin what happened", sesotho: "Hewuli umukima lu unoona ki ntwe a one" },
    
    // Make me happy
    { number: 371, english: "To make me happy", sesotho: "ghuntabisha" },
    { number: 372, english: "Make me happy", sesotho: "Ontabishe" },
    
    // Which type of chips
    { number: 373, english: "Which type of chips", sesotho: "Chepis tse byang yenkwelenkwe" },
    
    // If u come at 3
    { number: 374, english: "If u come at 3 i won't be there but if u come at 3 i will be there", sesotho: "He wukatla ka 3 tlebe ki steng he wu katla ka 3 tlebe kili teng" },
    
    // Can u wash my clothes
    { number: 375, english: "Can u wash for me my clothes", sesotho: "Ghopela untlantswetsi diaaparo tsaaka" },
    { number: 376, english: "He washed it for me", sesotho: "Untlatseditswe" },
    
    // Making him older
    { number: 377, english: "U making him older", sesotho: "Wamutsofaadza" },
    { number: 378, english: "He's not old", sesotho: "Atsofaala" },
    { number: 379, english: "I'm not old", sesotho: "Akatsofala" },
    { number: 380, english: "I didn't make him old", sesotho: "Akamutsofaala" },
    
    // At the time u came yesterday
    { number: 381, english: "At the time u came yesterday it was still early", sesotho: "Nako utlile mabane naisali kapila" },
    
    // Something burning me
    { number: 382, english: "There's something burning me", sesotho: "Unali ntwe infishang" },
    { number: 383, english: "When u cook u find ur food burning", sesotho: "He uapeyile uka kriya dijo tsawo diswa" },
    { number: 384, english: "There's food burning", sesotho: "Unali dijo tse diswang" },
    { number: 385, english: "No one burns a person burns", sesotho: "Mutha aka si swi muthu afisha" },
    
    // Where are u from
    { number: 386, english: "Where are u from", sesotho: "otlallaa ulikae" },
    
    // If u know tomorrow u'll be sick
    { number: 387, english: "If u know tomorrow u will be sik tell us", sesotho: "If wadziba ur wena Kabushing tlebe ulwala ributse" },
    { number: 388, english: "If u know u won't be sharp tell us", sesotho: "If wadziba ukasibi sharpu ributse" },
    
    // When is it read
    { number: 389, english: "When is it read", sesotho: "Ibadiwa ning" },
    
    // No one doesn't have it
    { number: 390, english: "There's no person that doesn't have it", sesotho: "Awunamuthu asna yoona" },
    
    // Whole body except face and eyes
    { number: 391, english: "Is the whole body except of face and eyes", sesotho: "Kimmili ommotle kantleli sfatleho li mahloe" },
    
    // What number in family
    { number: 392, english: "U are the number what in ur family", sesotho: "Unkwana aa bukae" },
    
    // I had a person who wanders
    { number: 393, english: "I had a person who wanders but no one to get angry", sesotho: "Na kina muthu wawu tseyatseya na asina muthu wawu kwata" },
    
    // U spoil our jobs
    { number: 394, english: "U spoil our jobs", sesotho: "Liri sinyitsa mmereko" },
    
    // I'm painting the walls
    { number: 395, english: "I'm painting the walls", sesotho: "Kipenter maboota" },
    
    // It's like rain
    { number: 396, english: "It's like it's a rain", sesotho: "Okari ki puula" },
    
    // I will leave u with 500
    { number: 397, english: "I will leave u with 500", sesotho: "Kowu shiya li 500 hund" },
    
    // I'm in a blanket
    { number: 398, english: "I'm in a blanket", sesotho: "Ki kamo dikubo" },
    
    // I'm being called here and there
    { number: 399, english: "I'm being called here and there", sesotho: "Akiri kibidzwa kamalikamo" },
    
    // He doesn't want to come out
    { number: 400, english: "He doesn't want to come out of the way", sesotho: "Hanyaki utluwa" },
    
    // There won't be food
    { number: 401, english: "They won't be food", sesotho: "Tlebe disteng dijo" },
    { number: 402, english: "They will be food", sesotho: "tlebe unali dijo" },
    { number: 403, english: "Will they be food", sesotho: "tlebe di liteng dijo" },
    { number: 404, english: "Will they be food", sesotho: "Tlebe osnali dijo" },
    { number: 405, english: "They will be too much food", sesotho: "Tlebe onali dijo tsedinchi" },
    
    // It will wake me up
    { number: 406, english: "It will wake me up", sesotho: "Itlo ntsuusa" },
    
    // They will be there
    { number: 407, english: "They will be there", sesotho: "Tlebe bali kowe" },
    { number: 408, english: "They will be there", sesotho: "Tlebe bali teng" },
    { number: 409, english: "They won't be there", sesotho: "Tlebe basteng" },
    
    // Don't rush
    { number: 410, english: "Don't rush", sesotho: "liska jaya" },
    
    // We are only 3
    { number: 411, english: "We are only 3", sesotho: "Ri li 3" },
    
    // He makes us stand
    { number: 412, english: "He makes us stand", sesotho: "Ari e melisha" },
    
    // Mustafa's butt is fat
    { number: 413, english: "Mustafa's ass is fat my one are small", sesotho: "Marago ya mustafa ki amakima yaka kiya a manyane" },
    
    // Not by ur house
    { number: 414, english: "Is not by ur house here", sesotho: "Asmwenu mo" },
    
    // U made us stand yesterday
    { number: 415, english: "U made us stand yesterday", sesotho: "Uriemishitse mabane" },
    
    // Escort me
    { number: 416, english: "Escort me by moullana bilal", sesotho: "Ariye omfeletsese ko moullana bilal" },
    
    // Everyday in trouble
    { number: 417, english: "Everyday I'm in trouble", sesotho: "Every day kipila ki limo matateng" },
    { number: 418, english: "If u don't look nice u will be in trouble", sesotho: "He usa boncha uli pila utloba mo matateng" },
    
    // They forgot u
    { number: 419, english: "They forgot u", sesotho: "bawulibedzi" },
    { number: 420, english: "Don't forget them", sesotho: "usabalibala" },
    
    // My license is coming
    { number: 421, english: "My licence is gonna come out next month", sesotho: "Ayitli same time Yotla next month" },
    { number: 422, english: "It's gonna come out next month", sesotho: "Aya stwa yo stwa next month" },
    
    // Clap for her
    { number: 423, english: "Clap for her", sesotho: "mupapateleng matsoho" },
    
    // My friend will be there
    { number: 424, english: "My friend is gonna be there", sesotho: "Chami yaka tlebe aliteng" },
    { number: 425, english: "My friends will be there", sesotho: "Chomi tsaaka tlebe diliteng" },
    { number: 426, english: "My friends will be there", sesotho: "De chomi tsaaka tlebe disteng" },
    { number: 427, english: "My friends won't be there", sesotho: "My friends won't be there" },
    
    // If u go there won't be anyone
    { number: 428, english: "If you go there they won't be any person", sesotho: "Okasibi muthu" },
    
    // Doing himself
    { number: 429, english: "Is doing himself", sesotho: "Watiberekela" },
    { number: 430, english: "He does for himself", sesotho: "katiberekeela" },
    { number: 431, english: "He does his own work", sesotho: "Watitterela merako wagae" },
    
    // When I bring things
    { number: 432, english: "When i bring things u don't even come from ur house", sesotho: "He kitlisha dilo ibile awutswi kamo ntlong yahawo" },
    
    // Don't wear each other's clothes
    { number: 433, english: "Don't wear each other's clothes", sesotho: "Lisa aparana ditlaka" },
    
    // To faint
    { number: 434, english: "To faint", sesotho: "ghuidibaala" },
    { number: 435, english: "He fainted", sesotho: "ghui dibedzi" },
    
    // Bump
    { number: 436, english: "I bumped someone", sesotho: "Ki tutsi muthu" },
    { number: 437, english: "Car bumped", sesotho: "Koloyi intusti" },
    { number: 438, english: "They bumped him", sesotho: "Bamututsi" },
    { number: 439, english: "They bumped my car", sesotho: "Batutsi koloyi yaaka" },
    { number: 440, english: "They bumped it", sesotho: "Bayitutsi" },
    
    // Darkness
    { number: 441, english: "U are in a darkness", sesotho: "umolitsufing" },
    { number: 442, english: "U are in a darkness", sesotho: "Omolififing" },
    { number: 443, english: "It's dark", sesotho: "ulitsufi" },
    { number: 444, english: "It's dark", sesotho: "ulitchufi" },
    { number: 445, english: "It's dark", sesotho: "ulififi" },
    { number: 446, english: "I'm in darkness", sesotho: "Kimo litsufing" },
    { number: 447, english: "I'm in darkness", sesotho: "Kimo lififing" },
    { number: 448, english: "I'm in darkness", sesotho: "Kimo litchufing" },
    { number: 449, english: "I don't like walking in the dark", sesotho: "I akirati ghu dzamaya molitsufing" },
    { number: 450, english: "I don't like walking in the dark", sesotho: "I akirati ghu dzamaya molichufing" },
    { number: 451, english: "Why here is dark", sesotho: "Why mo uli fifi" },
    { number: 452, english: "Why here is dark", sesotho: "Why mo ulili fifi" },
    { number: 453, english: "Why here is dark", sesotho: "Why moki uli lichufi" },
    
    // I send it to myself
    { number: 454, english: "I send it to myself", sesotho: "ki irumelletse munna" },
    { number: 455, english: "I send the message to myself", sesotho: "kitirumetsi message" },
    { number: 456, english: "U send the message to yourself", sesotho: "otirumetsi message" },
    
    // Unpack
    { number: 457, english: "I unpack the car", sesotho: "kifulishitse Delo" },
    
    // What's the reason
    { number: 458, english: "What's the reason", sesotho: "kalibaaka" },
    { number: 459, english: "What's the reason for knowing how to read", sesotho: "Kilibaaka lang ghuri udzibe ghubaala" },
    { number: 460, english: "What's the reason for u not coming to madrassa", sesotho: "Kilabaaka laang ghuri oskatla madrassa" },
    
    // Move the desk
    { number: 461, english: "I moved the desk", sesotho: "Kishutelishitse desk" },
    { number: 462, english: "I moved it back", sesotho: "ki i shutelishitse kumurago" },
    { number: 463, english: "Move the board aside", sesotho: "Shutelisha botha kantle" },
    
    // Which carpet
    { number: 464, english: "We taking out which carpet the new one", sesotho: "Ronchaa carpet efing e mmmpyaa" },
    { number: 465, english: "Where the other pot", sesotho: "pitsa yenkwe e kae" },
    
    // Don't point at me
    { number: 466, english: "Don't point me with finger", sesotho: "Oskanshupa kamwunwana" },
    
    // It won't fall
    { number: 467, english: "It won fall", sesotho: "ikasiwi" },
    
    // Moullana will shout
    { number: 468, english: "Moullana will shout at him", sesotho: "Moullana womuhomanya" },
    
    // Don't laugh at kid
    { number: 469, english: "Don't laugh at the kid", sesotho: "Ukasitsekhi ngwan" },
    
    // He will be busy
    { number: 470, english: "He will be busy", sesotho: "O tlaba ali busy" },
    
    // Where we bought is not there
    { number: 471, english: "There where we bought those things is not there", sesotho: "Kwale rilikile dilo tse aiteng" },
    
    // Don't be scared
    { number: 472, english: "Don't be scared", sesotho: "Oska chuwa" },
    
    // Time still too much
    { number: 473, english: "Time still too much", sesotho: "Nako isali yenchi" },
    
    // Take back sweets to buy kwai
    { number: 474, english: "He want to take back the sweet and buy kwai", sesotho: "Onyaku u wishitsa ma sweet areke kwai" },
    
    // We shouldn't go back fast
    { number: 475, english: "We shouldn't go back fast", sesotho: "Re sabuela kapila" },
    { number: 476, english: "We go until we get tired", sesotho: "Ridzamae until relaapa" },
    
    // U gonna make police arrest me
    { number: 477, english: "U gonna make police arrested me", sesotho: "Utlantswarisha kamapodisa" },
    
    // I'm from home
    { number: 478, english: "I'm from home", sesotho: "Kitlakwahae" },
    
    // Play ball with hands
    { number: 479, english: "U play ball with hands", sesotho: "Udlala bolo kamatsoho" },
    
    // Pour for me
    { number: 480, english: "Pour for me", sesotho: "Nchelle" },
    
    // Tired of fighting
    { number: 481, english: "I'm tired of fighting", sesotho: "Ki lapile kawu lwa" },
    { number: 482, english: "I'm tired of fighting", sesotho: "Ki la pisitse ki dimmpya" },
    
    // Will u fit
    { number: 483, english: "Will u fit", sesotho: "Lalikaana" },
    { number: 484, english: "We will all fit", sesotho: "Rolikaana bobotle" },
    
    // I should put that side
    { number: 485, english: "I should put that side", sesotho: "Ki ishe kwa" },
    
    // What were u crying for
    { number: 486, english: "What were u crying for", sesotho: "Nawu lelaang" },
    
    // Mixing them up
    { number: 487, english: "U mixing them up and down", sesotho: "Laditlakatlakanncha" },
    
    // They are big
    { number: 488, english: "They are big", sesotho: "Ki tse kiima" },
    
    // To pack clothes
    { number: 489, english: "To pack the clothes", sesotho: "Putha diaparo" },
    
    // Throwing dust on me
    { number: 490, english: "Is throwing dust on me", sesotho: "Ulatlela marula munna" },
    
    // Did u cook for me
    { number: 491, english: "Did u cook for me", sesotho: "Oo mmppiyetsi" },
    { number: 492, english: "They cook for u", sesotho: "Bawu biyetsi" },
    { number: 493, english: "I cooked for u", sesotho: "Kiwubiyetsi" },
    
    // To dig
    { number: 494, english: "To dig", sesotho: "Ghuliima" },
    
    // I locked papers
    { number: 495, english: "I locked papers in the box", sesotho: "Ke locketsi mampiri mobothong" },
    
    // They removed them
    { number: 496, english: "They removed them", sesotho: "Baditlushitse" },
    
    // How long does it take
    { number: 497, english: "How long does it take", sesotho: "Itsia nako ikankaana" },
    
    // Close your zip
    { number: 498, english: "Close your zip", sesotho: "Stwalla ziipi" },
    { number: 499, english: "Zip your pants", sesotho: "zipela buruku" },
    
    // I don't like noise
    { number: 500, english: "I don't like noise", sesotho: "aki rati mashaata" },
    
    // Moon
    { number: 501, english: "Moon", sesotho: "nkweedi" },
    
    // I met him
    { number: 502, english: "I met him", sesotho: "Ke tlakane lyeena" },
    
    // Don't speak for her
    { number: 503, english: "Don't speak for her", sesotho: "oska mulleella" },
    { number: 504, english: "These boys want to speak for me", sesotho: "Bafana aba banyaku untella" },
    
    // What are u thinking about
    { number: 505, english: "What are u thinking about", sesotho: "Unahhaanaa kaang" },
    { number: 506, english: "What are u thinking", sesotho: "Unna neng" },
    
    // What makes u happy
    { number: 507, english: "What makes u happy", sesotho: "Odira ki ing ghuri utaabe" },
    
    // Promise me
    { number: 508, english: "Promise me", sesotho: "ntsepise" },
    
    // I thought u were in class 4
    { number: 509, english: "I was thinking u in class 4", sesotho: "Nakinahana ghuri ukamo classeni" },
    { number: 510, english: "I thought u were in class", sesotho: "Nakiri ukamo claseeni" },
    
    // Read like u talk
    { number: 511, english: "Read like the way u talk", sesotho: "Bala kamokho ubolayang" },
    
    // We have too much work
    { number: 512, english: "We got too much work", sesotho: "rinali mereko ommunchi" },
    { number: 513, english: "I had too much work", sesotho: "Kinali mmereko ommunchi" },
    
    // Yesterday I took him to hospital
    { number: 514, english: "Yesterday i took him to the hospital", sesotho: "Mabane ki mutsere kamuisha spetlele" },
    { number: 515, english: "Take him to the shop", sesotho: "Take him to the shop" },
    
    // Since I came here
    { number: 516, english: "Since i came here did u ever see me fighting", sesotho: "Sala kitla mo bela bela sala umpona kilwa limuthu umu one" },
    
    // Say it again
    { number: 517, english: "Say it again", sesotho: "i bolele hapape" },
    
    // U were falling
    { number: 518, english: "U were falling", sesotho: "Nawu wa" },
    { number: 519, english: "I was falling", sesotho: "nakiwa" },
    { number: 520, english: "U were supposed to play soccer but u were falling", sesotho: "He stwanedzi u dlala bolo wena wawa wawa" },
    { number: 521, english: "When u play soccer u fall", sesotho: "Hewudla la bolo nawuwa" },
    
    // I can open and close
    { number: 522, english: "I can open it now and if i want to close it i can anytime", sesotho: "Ki kaibula nowso he kinyaki kikaitswalla ka nako yenkwe" },
    
    // I'm talking to a wall
    { number: 523, english: "I'm talking to a wall", sesotho: "Or kibolela libota" },
    
    // Read as u speak
    { number: 524, english: "Read as u speak", sesotho: "Balang kamukho ubolelang" },
    
    // I'll do it myself
    { number: 525, english: "I'm gonna do it myself", sesotho: "kitlaidira la kabonnu" },
    
    // License application
    { number: 526, english: "I did a licence application but they said it will come out after 2 months", sesotho: "i did a licence application mara aya tswa barile yostwa after 2 months" },
    
    // Crocodile
    { number: 527, english: "Crocodile", sesotho: "kwena" },
    
    // I want to see the stars
    { number: 528, english: "I want to see the stars", sesotho: "Ke nyaku ubona dikeledi" },
    
    // I'm better than u
    { number: 529, english: "I'm better than u", sesotho: "Ki betere li wena" },
    
    // Are u healed
    { number: 530, english: "Are u healed", sesotho: "Ufodile o fodile naaa" },
    
    // They come around 9
    { number: 531, english: "They come around 9", sesotho: "Batla kamo 9" },
    
    // Till today it never came out
    { number: 532, english: "Till today is never come out", sesotho: "Lina ko e asinki itswa" },
    { number: 533, english: "He never called anyone", sesotho: "Asinki aabiza" },
    
    // They really grew up
    { number: 534, english: "They really grew up", sesotho: "Na baghuudile" },
    
    // I'll tell u in life
    { number: 535, english: "I'll tell u in life what u do", sesotho: "Tla kuwubudze mobupilong ntwe usa irang usawara kamuthu usawara ka wena" },
    
    // The other one fell down
    { number: 536, english: "The other one fell down", sesotho: "Nariki E nkwe ipatluwile i wile" },
    
    // Practice anywhere
    { number: 537, english: "Practice anywhere", sesotho: "practisa monkwe li monkwe" },
    { number: 538, english: "Read anywhere", sesotho: "Bala monkwe li monkwe" },
    
    // I will take him to the shop
    { number: 539, english: "I will take him to the shop", sesotho: "Kow muisha shopong" },
    { number: 540, english: "I will take him to the shop", sesotho: "Komutsia kamuisha shopping" },
    
    // What was making u fall
    { number: 541, english: "What was making u to fall", sesotho: "Na wu wisha king" },
    { number: 542, english: "What was making u fall when u were playing soccer", sesotho: "King ntwe naiwushang nako u dlala bolo" },
    
    // U didn't cook for me
    { number: 543, english: "U didn't cook for me", sesotho: "Awanka piyeela" },
    
    // I grew up with them
    { number: 544, english: "I grew up with them", sesotho: "Kighutsi liboona" },
    { number: 545, english: "I grew up with them", sesotho: "Kighudile liboona" },
    { number: 546, english: "Me and Moullana grew up in the same place", sesotho: "Na li moullana righutsi kamo place a one" },
    
    // If I bring the phone
    { number: 547, english: "If I bring the phone now u must see it", sesotho: "If kitlishitse phono nowso swatnse oibone" },
    
    // It used to work
    { number: 548, english: "It used to work", sesotho: "naibereka" },
    
    // They used to come
    { number: 549, english: "They used to come", sesotho: "ne banaluutla mo drasa" },
    
    // I used to eat beans
    { number: 550, english: "I used to eat beans but i don't eat it", sesotho: "Ne kina luuje di beans mara nowso akidiiji" },
    
    // I used to fight with him
    { number: 551, english: "I used to fight with him", sesotho: "ne kina lu lwa lyeena" },
    
    // He used to cook for us
    { number: 552, english: "He used to cook for us", sesotho: "ne ana lu raapiyela" },
    
    // He doesn't care
    { number: 553, english: "He doesn't care", sesotho: "kimuditse mara hana taba" },
    
    // Sometimes it happens
    { number: 554, english: "Sometimes it happens to him", sesotho: "Nakwenkwe yamudiyalla" },
    
    // He became short/tall
    { number: 555, english: "He became short", sesotho: "obile umukustwane" },
    { number: 556, english: "He became tall", sesotho: "obile umutelle" },
    
    // He's becoming dark
    { number: 557, english: "Is becoming", sesotho: "aba umuntsu" },
    
    // I'm becoming strong
    { number: 558, english: "I'm becoming strong", sesotho: "Kiba li matla" },
    { number: 559, english: "This person is becoming clever", sesotho: "mothu oki oba butlale" },
    
    // Were u gonna give them
    { number: 560, english: "Were u gonna give them", sesotho: "Newile ubafa" },
    { number: 561, english: "Were u gonna eat today if I wasn't here", sesotho: "Newile uja kajeko if naisina" },
    
    // If it wasn't for me giving gloves
    { number: 562, english: "If it wasn't for me to give the gloves were u gonna fight", sesotho: "If isikana kuwufile di gloves tsela neiwile ulwa naa" },
    
    // This bucket is leaking
    { number: 563, english: "This bucket is leaking", sesotho: "Bucket ye yadutla" },
    
    // I don't like waiting for food
    { number: 564, english: "I don't like waiting for food", sesotho: "Naa akirati uyemela dijo" },
    
    // U not eating
    { number: 565, english: "U not eating", sesotho: "Awuji" },
    
    // They are breeding him
    { number: 566, english: "They breeding him or her", sesotho: "Balluwa" },
    { number: 567, english: "They breeding", sesotho: "Walluwaaa" },
    { number: 568, english: "They breeding him", sesotho: "Bamu lluwa" },
    
    // It was fire happening
    { number: 569, english: "It was fire it was happening", sesotho: "Naishubile" },
    
    // Don't lean against the wall
    { number: 570, english: "Don't lean against the wall", sesotho: "Oskaiteeka" },
    
    // He warned him
    { number: 571, english: "He warned him", sesotho: "Umukhalimetsi" },
    
    // It can't be thrown
    { number: 572, english: "It can't be thrown", sesotho: "Aifoshiwi" },
    { number: 573, english: "I threw it", sesotho: "ki ifoshitse" },
    { number: 574, english: "U are lying", sesotho: "Wa fosha" },
    
    // Ghost
    { number: 575, english: "Is a ghost", sesotho: "Ki spuku" },
    { number: 576, english: "Is not a ghost", sesotho: "Asispuukhu" },
    
    // Frog
    { number: 577, english: "Frog", sesotho: "si wawa" },
    
    // To bump (car)
    { number: 578, english: "To bump", sesotho: "Ghuchayitsa" },
    { number: 579, english: "This car has no brakes they bumped it", sesotho: "Koloyi ye ayina li beke bayichaisitse" },
    
    // U don't have mind
    { number: 580, english: "U don't have mind", sesotho: "Gaona kelellooo" },
    
    // The one who said my phone is lost
    { number: 581, english: "Is the one that said my phone is lost", sesotho: "Ki o arileng phone aaka itimetsi" },
    
    // He likes wearing nice
    { number: 582, english: "He likes wearing nice", sesotho: "U rata buudeese" },
    
    // Shivering
    { number: 583, english: "Is shivering", sesotho: "Watata zeela" },
    
    // Quiet
    { number: 584, english: "Quiet", sesotho: "Thula" },
    
    // Person who raised u
    { number: 585, english: "Person who raised u", sesotho: "Mothu wawu ghudisha" },
    
    // When he faints
    { number: 586, english: "When he faints they take him to the hospital", sesotho: "He aidibaala bamuisha spetlele" },
    
    // Person who makes people fight
    { number: 587, english: "Is person who makes other people fight", sesotho: "Ki muthu wa lwishang bathu" },
    
    // Dirty clothes
    { number: 588, english: "Dirty clothes", sesotho: "Diaparo tsa dichila" },
    
    // When they are on the table
    { number: 589, english: "When they are on the table take clothes", sesotho: "He dili mo tafulleng utlusha diaparo" },
    
    // Wind
    { number: 590, english: "Wind", sesotho: "moya" },
    
    // Phone screen broken
    { number: 591, english: "My phone screen is broken", sesotho: "Phone aaka isinyeyile screen" },
    
    // 500 plus going back
    { number: 592, english: "500 hundred plus going back", sesotho: "500 hundred plus riya kamurago" },
    
    // To stay how long
    { number: 593, english: "To stay how long", sesotho: "Ghu nna aning" },
    
    // Not expensive
    { number: 594, english: "Is not expensive is cheap", sesotho: "Ayituri i chipile" },
    
    // I'm not like other people
    { number: 595, english: "Me im not like other people", sesotho: "Nna akitswanu libatu babankwe" },
    
    // With a new teacher
    { number: 596, english: "With a new teacher", sesotho: "Otla tichere emmpya" },
    
    // Cooking for who
    { number: 597, english: "U cooking for who", sesotho: "U apiyeela mang" },
    { number: 598, english: "I'm cooking for u", sesotho: "ki apiyeela wena" },
    
    // Why is he taking long
    { number: 599, english: "Why is he taking long", sesotho: "why otsiaya sibaaka" },
    
    // I wish to know
    { number: 600, english: "I wish to know", sesotho: "ki duma nkaarri nkadziba" },
    
    // These things are like those things
    { number: 601, english: "This things are like this things", sesotho: "Dilo tse distwana lidilo tse" },
    
    // Are u full
    { number: 602, english: "U are not full", sesotho: "Okhootsi" },
    { number: 603, english: "Are u full", sesotho: "are u full" },
    { number: 604, english: "I'm not full", sesotho: "I'm not full" },
    { number: 605, english: "I'm full", sesotho: "Ki kootsi" },
    { number: 606, english: "I'm getting full", sesotho: "Aka kuura" },
    
    // Tell him to rush
    { number: 607, english: "Tell him to rush", sesotho: "mudzi uri ajaye" },
    
    // I'm the one who bred him
    { number: 608, english: "I'm the one breded him", sesotho: "Kinna kimu lluwileng" },
    { number: 609, english: "U bred him", sesotho: "Omulwiil" },
    { number: 610, english: "Who bred u", sesotho: "Kimang awullwilleng" },
    { number: 611, english: "They breeding him", sesotho: "Bamu lluwa" },
    { number: 612, english: "They bred him", sesotho: "Bamu lluwile" },
    
    // Why are ur clothes dirty
    { number: 613, english: "Why are ur clothes dirt why don't u take them out", sesotho: "why diaparo tsaho dili dichila why usadinchi why usa ditluhubuli" },
    
    // Fight for us
    { number: 614, english: "Fight for us", sesotho: "nnlweele rilweele" },
    { number: 615, english: "Fight for me", sesotho: "fight for me" },
    
    // Read for us
    { number: 616, english: "Read for us", sesotho: "riballe" },
    { number: 617, english: "I will read for u", sesotho: "kow ballla" },
    
    // If it wasn't for me
    { number: 618, english: "If it wasn't for me", sesotho: "Naisinna naisikanna" },
    
    // U wouldn't know how to read if it wasn't for me
    { number: 619, english: "U were not gonna know how to read if it wasn't for me", sesotho: "Neiwile udziba ghubala if naisikanna" },
    
    // Car is broken
    { number: 620, english: "Car is broken", sesotho: "isinyeyile" },
    { number: 621, english: "Orange is broken", sesotho: "Namune is broken ipatluwile" },
    { number: 622, english: "Shoes is broken", sesotho: "Shoes is broken isinyeyile" },
    { number: 623, english: "Pen is broken", sesotho: "Pen is broken isinyeyile" },
    { number: 624, english: "Glass is broken", sesotho: "Glass is broken ithubeile" },
    { number: 625, english: "Chair is broken", sesotho: "Chair is broken situlo saka sirobeile" },
    { number: 626, english: "Book is broken", sesotho: "Book is broken ikeile" },
    { number: 627, english: "Door is broken", sesotho: "Door is broken orobeile" },
    { number: 628, english: "My leg is broken", sesotho: "My leg is broken orobdile" },
    
    // If it wasn't for u
    { number: 629, english: "If it wasn't for u u are now dark but before u were light", sesotho: "If kiri why nowoso wena uba umuntsu mara before obiile umuchwehu" },
    { number: 630, english: "If it wasn't for u teaching me Quran I wouldn't know how to read", sesotho: "If isikanna kuwurutile ghubala Quran neiwile ghuziba ubala na" },
    
    // If I brought it u would see it
    { number: 631, english: "If i brought it u were gonna see it", sesotho: "If ki itlishitse nawu stwantse uiboone" },
    
    // I will wait for u
    { number: 632, english: "I will wait for u", sesotho: "kow u yemela" },
    { number: 633, english: "I will be waiting for u there", sesotho: "Kabushing tlebe kuwu yemedzi" },
    
    // Lying about me
    { number: 634, english: "Is lying for me is speaking lies about me", sesotho: "Uyakeletsa mmaaka" },
    
    // Don't make it warm
    { number: 635, english: "Don't make it warm", sesotho: "Usa timuula" },
    { number: 636, english: "When u hold cold water and pour warm water u warm the water", sesotho: "Ankere he Ustwere medzi yawu fisha kiya chela yawu tonya watimuula medzi" },
    { number: 637, english: "I warmed ur bathing water", sesotho: "Ki ti mutsi medzi yagago ya hlaapa" },
    
    // I don't divorce
    { number: 638, english: "I don't divorce", sesotho: "Akimutlaali" },
    { number: 639, english: "I don't want to divorce", sesotho: "Akinyaku umutlaala" },
    
    // Your problems increased
    { number: 640, english: "Ur problems have increased", sesotho: "Increase iyoketsi" },
    { number: 641, english: "Make it big", sesotho: "Odira ghuri ibe iinchi" },
    
    // Increase voice/water
    { number: 642, english: "Increase the voice", sesotho: "Ooketsa voice" },
    { number: 643, english: "Increase water", sesotho: "Ooketsa metsi" },
    { number: 644, english: "I added more water", sesotho: "Ki ookeditse medzi" },
    { number: 645, english: "Your problems increased", sesotho: "Matata awo ketseya" },
    
    // Give back money
    { number: 646, english: "I will give u back ur money", sesotho: "Ko bushetsa chelete yagago" },
    { number: 647, english: "I returned it", sesotho: "Ki busheditse" },
    
    // Don't look at each other
    { number: 648, english: "Don't look at each other", sesotho: "Liskalebelaana" },
    
    // I was raised with Alibhai
    { number: 649, english: "I was raised with alibai", sesotho: "Kidhudishitse ki moullana alibahai" },
    
    // If I wasn't going to enter the car
    { number: 650, english: "If i wasn't gonna enter inside the car how were u gonna open", sesotho: "If aka tsena If henkebe ki satla kamu koloyini nawutlo bula byang" },
    
    // Escort to airport
    { number: 651, english: "We escorting him to the airport", sesotho: "We escorting him to there airport" },
    { number: 652, english: "I will escort him to the airport", sesotho: "Ko mufeleseta ko airport" },
    { number: 653, english: "I will escort u to the shop", sesotho: "Kow ufeleseta ko shopong" },
    { number: 654, english: "I escorted him to the shop", sesotho: "Na mufeleseditse ko shoppong" },
    { number: 655, english: "We escorted him to the shop", sesotho: "Ri mufeleseditse shopong" },
    
    // Why didn't u wear white
    { number: 656, english: "Why u didn't wear white clothes they didn't wash them", sesotho: "Why awa apara diaparo tsa di white Aba ditlatswa" },
    
    // U are blocked
    { number: 657, english: "U are blocked", sesotho: "Bimemshiinda Oppalletswi" },
    
    // I will follow u
    { number: 658, english: "I will follow u", sesotho: "Kow shala murawo" },
    
    // Holding his money already
    { number: 659, english: "I'm holding his money already", sesotho: "Kimustwarutse tchelete" },
    
    // They went with it
    { number: 660, english: "They went with it", sesotho: "Badi dzamayisitse" },
    { number: 661, english: "They started for him", sesotho: "Bamutomile yoona" },
    
    // He was making me laugh
    { number: 662, english: "He was making me laugh", sesotho: "Nantseesaa" },
    
    // Your phone was like that
    { number: 663, english: "Your phone was like that", sesotho: "Phone ya gago Nailla" },
    
    // Long time I saw it
    { number: 664, english: "Long time i saw it", sesotho: "Nak khale ki i bona" },
    
    // U wet my book
    { number: 665, english: "U wet my book with water", sesotho: "Otapisitse booka ka medzi" }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [knownCards, setKnownCards] = useState([]);
  const [unknownCards, setUnknownCards] = useState([]);
  const [shuffledPhrases, setShuffledPhrases] = useState([]);
  const [stats, setStats] = useState({ correct: 0, incorrect: 0 });
  const [showAllPhrases, setShowAllPhrases] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'number', direction: 'ascending' });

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
        phrase.sesotho.toLowerCase().includes(searchTerm.toLowerCase()) ||
        phrase.number.toString().includes(searchTerm)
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
                    {showAnswer ? 'Answer' : `Question #${currentCard.number}`}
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
                      <div className="text-sm text-gray-500 mt-2">Phrase #{currentCard.number}</div>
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
                    placeholder="Search by number, English or Sesotho phrases..."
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
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-200" onClick={() => requestSort('number')}>
                        # {sortConfig.key === 'number' && (sortConfig.direction === 'ascending' ? '↑' : '↓')}
                      </th>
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
                        <td className="px-4 py-3 text-gray-600 font-semibold">{phrase.number}</td>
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