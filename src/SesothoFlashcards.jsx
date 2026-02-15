import React, { useState, useEffect } from 'react';
import { Shuffle, Check, X, RotateCcw, BookOpen, Brain, Eye, Search, XCircle } from 'lucide-react';

const SesothoFlashcards = () => {
  // Comprehensive vocabulary data extracted and deduplicated
  const allPhrases = [
    { english: "I was sitting here yesterday", sesotho: "Nnakintsi more mabaane" },
    { english: "Yesterday you sat here", sesotho: "Mabane nontsi mola" },
    { english: "He doesn't know where he sat yesterday", sesotho: "Azibi mo nnantsi mabane" },
    { english: "Is he back? (The person went to the toilet)", sesotho: "Oboile onnali ko toilet" },
    { english: "These things are mine", sesotho: "Delo tse ke tsaaka" },
    { english: "Is for doing what?", sesotho: "Ke tsa o dira ing?" },
    { english: "What should I do with it?", sesotho: "Ki direng ka yona?" },
    { english: "What should I do with them?", sesotho: "Ki direng ka tsoona?" },
    { english: "I closed your door", sesotho: "Ke cholleze munyako wahaawo" },
    { english: "Where are you now?", sesotho: "Limokae now?" },
    { english: "I'm getting the phones", sesotho: "Ki tsia de phone" },
    { english: "I remember", sesotho: "Khia i ghoopala" },
    { english: "We are working", sesotho: "Ra bereka" },
    { english: "Don't cry", sesotho: "Usalla" },
    { english: "They're friends", sesotho: "Ke di chomi" },
    { english: "I'm not crying", sesotho: "Akiili" },
    { english: "Teach them", sesotho: "Baba dishe" },
    { english: "Water is finished", sesotho: "Meezi afedile" },
    { english: "I didn't understand", sesotho: "Akatlalughaana" },
    { english: "Who's switching off the light?", sesotho: "Kimang ati mileng maboone?" },
    { english: "Don't sit on my bed", sesotho: "Usanna mudimu ampeto waka" },
    { english: "Don't sit on the books", sesotho: "Usanna mudi bookeng" },
    { english: "They will bump you with the car", sesotho: "Batlawu tula ka koloyi" },
    { english: "I want to see you, it's been a long time", sesotho: "Ke nyaka wu bona ki khaale ki sa bonna" },
    { english: "Tell mum to come", sesotho: "Butsa bomma batle" },
    { english: "They will finish the food", sesotho: "Batlo feza dijo" },
    { english: "Is it open? Are you opening today?", sesotho: "Ka jeko libuutse?" },
    { english: "He was here, he went home", sesotho: "Nnaa aliimo oile haae" },
    { english: "They didn't get me", sesotho: "Abankriiya" },
    { english: "He didn't come yesterday", sesotho: "Nna satla mabaane" },
    { english: "They didn't get it", sesotho: "Batlaitsi" },
    { english: "I didn't get", sesotho: "Nna ki tlaitsi" },
    { english: "They are playing outside", sesotho: "Badlala kontle" },
    { english: "They swiped", sesotho: "Bafiyezi" },
    { english: "I'm swiping", sesotho: "Ka fiyeela" },
    { english: "Yesterday you were not here", sesotho: "Mabane Nnaw usteng" },
    { english: "Tomorrow I'm not gonna be here", sesotho: "Kabushing nna akiteng" },
    { english: "We wore nice yesterday", sesotho: "Mabane nna ki aparetsi munnaate" },
    { english: "You wore like madrassa kids", sesotho: "Mabane nawu tswana li bana ba madrassa" },
    { english: "He wore like a pastor", sesotho: "Uapara nkari ki muruuti" },
    { english: "What do you want to do there?", sesotho: "Linyako udiyang?" },
    { english: "They are beating us with it", sesotho: "Bari beta katsoona" },
    { english: "I saw him yesterday", sesotho: "Ki mmone mabane" },
    { english: "You must stop calling me by my name", sesotho: "U tlogele umpitsa ka libitso la ka" },
    { english: "I spent 100 to come here", sesotho: "Ke spendila 100 hutla mo" },
    { english: "What you saying, you are nothing", sesotho: "U ring wena wena awusilo" },
    { english: "I'm not refusing", sesotho: "Aki haana" },
    { english: "He is stealing", sesotho: "Wawuuu tswa" },
    { english: "Start from the beginning", sesotho: "Toma ka matomo" },
    { english: "They took my book", sesotho: "Batsere book aka" },
    { english: "We are scared of him", sesotho: "Ra mmutchaba" },
    { english: "Come and see", sesotho: "Tlaw ubone" },
    { english: "They didn't call it", sesotho: "Abaibiza" },
    { english: "What are you doing?", sesotho: "Wadiyang?" },
    { english: "I will beat him", sesotho: "Ke tlo mmeta" },
    { english: "I'm not eating", sesotho: "Akiiji" },
    { english: "There's money for cold drink", sesotho: "Chelete ya coldrink iteng" },
    { english: "Go backwards", sesotho: "Buellang murrawo" },
    { english: "Hold the ears", sesotho: "Stwara ditseebe" },
    { english: "They want key of the house", sesotho: "Banyaka key yako ntlu" },
    { english: "It's smelling nice", sesotho: "Inkha munate" },
    { english: "He knows them", sesotho: "Wa dikhona" },
    { english: "These ones?", sesotho: "Tse?" },
    { english: "I'm getting married", sesotho: "Kia nyala" },
    { english: "I heard", sesotho: "Ke wutwile" },
    { english: "It's for kids", sesotho: "Kia bana" },
    { english: "The door is closed", sesotho: "Uttswaalezi mu nyako" },
    { english: "We are not changing", sesotho: "Arri chanchi" },
    { english: "What did you eat?", sesotho: "Ojileng?" },
    { english: "There's nothing for free", sesotho: "Awuna ntwe ya mahala" },
    { english: "I don't refuse", sesotho: "Aki hanni" },
    { english: "I'm going to wash hands", sesotho: "Ko hlapa matsoho" },
    { english: "Leave it", sesotho: "Ltlweele" },
    { english: "Where do you get data?", sesotho: "Ukriya kae data wena?" },
    { english: "I'm not swearing you", sesotho: "Nna akiw urruwi" },
    { english: "Should I fly?", sesotho: "Ke fuufe?" },
    { english: "Fly", sesotho: "Fuufa" },
    { english: "They gave azaan", sesotho: "Baidirili azaan" },
    { english: "They're going to town", sesotho: "Baya town" },
    { english: "Take another one", sesotho: "Tsia annkwe" },
    { english: "Take the last one", sesotho: "Tswara ya ma fello" },
    { english: "Don't be shy, I don't bite", sesotho: "Uska ba shy baby girl akiluumi" },
    { english: "I didn't see him", sesotho: "Aka mona nna" },
    { english: "My topi is lost", sesotho: "Topi aka itimeezw" },
    { english: "It's not here", sesotho: "Ai kamo" },
    { english: "He just went upstairs now", sesotho: "Kow na anamela" },
    { english: "Why water is not coming out?", sesotho: "Why mezzi assa tswa?" },
    { english: "Go home, don't wait here", sesotho: "Yang hae lisa ema mo" },
    { english: "Where are we eating?", sesotho: "Rojeela kae?" },
    { english: "Today we are not eating", sesotho: "Kajeko ariji" },
    { english: "Don't forget that thing", sesotho: "Oska libala ntwe la" },
    { english: "I'm coming now", sesotho: "Kiatla nowso" },
    { english: "He doesn't listen", sesotho: "Haa wutli" },
    { english: "They took it", sesotho: "Baitsere" },
    { english: "It's for us", sesotho: "Ki tsa rina" },
    { english: "He doesn't have", sesotho: "Haaitswara" },
    { english: "I'm smelling food", sesotho: "Ki nkhela dijo" },
    { english: "Should I return it?", sesotho: "Kii i bushetse murawo?" },
    { english: "He tore the book", sesotho: "Asintse booker" },
    { english: "This thing is making noise", sesotho: "Ntwe ya raasa" },
    { english: "I spoke to his parents", sesotho: "Ke boleze li batswadi bahae" },
    { english: "They are fighting", sesotho: "Balwa" },
    { english: "Where did they go?", sesotho: "Baile kae?" },
    { english: "God doesn't give us the same", sesotho: "Modimo harefe kao tshwana" },
    { english: "Are you eating?", sesotho: "Wa jja?" },
    { english: "At home I didn't eat", sesotho: "Ko hae aka ja" },
    { english: "I saw her playing with boys", sesotho: "Kimmone adlala li bashimane" },
    { english: "I don't know it", sesotho: "Aki khoni" },
    { english: "I will tell her", sesotho: "Ketla muuza" },
    { english: "I love you so much", sesotho: "Ke li rata thata" },
    { english: "I want pipe", sesotho: "Ki nyaka litommpo" },
    { english: "It's the one", sesotho: "Kyoona" },
    { english: "I wrote it right", sesotho: "Kinkwezi yona" },
    { english: "Leave them", sesotho: "Batloeele" },
    { english: "That guy killed me", sesotho: "Daiman umpulayiile" },
    { english: "He didn't finish", sesotho: "Haafeza" },
    { english: "They're laughing at me", sesotho: "Banntsekha" },
    { english: "I was eating", sesotho: "Nakiija" },
    { english: "They're calling us", sesotho: "Bari biza" },
    { english: "I want to apply lotion", sesotho: "Ke nyaka uchacha" },
    { english: "I paid", sesotho: "Ki patetse" },
    { english: "Did you count them?", sesotho: "Udibadile?" },
    { english: "I don't trust it", sesotho: "Aki iitsepi" },
    { english: "You didn't switch on", sesotho: "Awwa chuuma" },
    { english: "Water is coming out", sesotho: "Mezi aaswa" },
    { english: "You killed me", sesotho: "Umpulayile" },
    { english: "Is it possible?", sesotho: "Yakhona hana?" },
    { english: "Don't play like that", sesotho: "Liska dlala so" },
    { english: "Let me take the last one", sesotho: "Ari ki tsie ya mafello" },
    { english: "It's hard in this life", sesotho: "O bwiima mo lifaseng" },
    { english: "I'm not staying", sesotho: "Aki shaali" },
    { english: "I will buy for Jay sweet", sesotho: "Ko rekela jay sweet" },
    { english: "How much did you give him?", sesotho: "Umufa bukae?" },
    { english: "I'm handsome", sesotho: "Ki piila ki muhle" },
    { english: "Did you open the door?", sesotho: "U butse libaati?" },
    { english: "Who's cleaning here?", sesotho: "Kimang akulmaa kamo?" },
    { english: "Where are the brooms?", sesotho: "Mafiyeela aakae?" },
    { english: "People are busy cleaning", sesotho: "Batho basy bakulmaaka" },
    { english: "They cleaned", sesotho: "Bakulmakiila" },
    { english: "They're not allowed to come", sesotho: "Abastwannu ghuutla" },
    { english: "He heard it", sesotho: "Owutwile" },
    { english: "Did you call him?", sesotho: "Umuphonnedzi?" },
    { english: "Who erased the board?", sesotho: "Kimang apumutseng booto?" },
    { english: "Rice is finished", sesotho: "Rice i fedile" },
    { english: "How many times did you teach?", sesotho: "Uruta akae?" },
    { english: "I don't have visitors", sesotho: "Akina bayyeemi" },
    { english: "You are my visitor", sesotho: "Wena umuyyemi waka" },
    { english: "We will visit you", sesotho: "Ritlowuyeteela" },
    { english: "He's working for me", sesotho: "Wampereka" },
    { english: "I will try", sesotho: "Ke tlo liika" },
    { english: "I stayed in Limpopo", sesotho: "Ki dutsi Limpopo" },
    { english: "I moved", sesotho: "Ki tuuutile" },
    { english: "Where did you move to?", sesotho: "Uttuutetse kae?" },
    { english: "I'm not gonna come back", sesotho: "Nkasitlo kibuwa" },
    { english: "I won't do it again", sesotho: "Nkasitlo kibuwella" },
    { english: "It stays far", sesotho: "Idula khuule" },
    { english: "Don't wake me up", sesotho: "Oskanchusha" },
    { english: "When was it?", sesotho: "Naili ning?" },
    { english: "We were supposed to eat", sesotho: "Swantse riije" },
    { english: "Behavior", sesotho: "Maistwaro" },
    { english: "What are you thinking about?", sesotho: "Unahana ing?" },
    { english: "I love him", sesotho: "Kimuratiile" },
    { english: "I'm going to play", sesotho: "Kow dlaala" },
    { english: "They are coming here", sesotho: "Batla kwano" },
    { english: "He is passing", sesotho: "Wafiita" },
    { english: "They passed", sesotho: "Bafitiile" },
    { english: "Must I die?", sesotho: "Ki khwee?" },
    { english: "Die", sesotho: "Ikhkwa" },
    { english: "I have never been here before", sesotho: "Azanka kaa tla mo" },
    { english: "I bought it when I was in Joburg", sesotho: "Ki irekile na ko kili ko joburg" },
    { english: "Who entered?", sesotho: "Ki mang atsenig?" },
    { english: "Yesterday he was not here", sesotho: "Mabane nnastengi" },
    { english: "Where were you?", sesotho: "Nna wille kae?" },
    { english: "I was at home", sesotho: "Nnakilli kwa hae" },
    { english: "You are short", sesotho: "Wena Omukutswane" },
    { english: "I'm short", sesotho: "Ko mukutswane" },
    { english: "Wait for Issa", sesotho: "Emela issa" },
    { english: "They are making me angry", sesotho: "Bankwatisha bafana aba" },
    { english: "I hold them", sesotho: "Nna kibatswarelleze" },
    { english: "I have never seen a Zulu speaking Sepedi", sesotho: "Azanka ka bonna mu zulu waw ubolela sepedi" },
    { english: "Where's my wiping cloth?", sesotho: "Lishiila laka likae?" },
    { english: "We are not far from here", sesotho: "Arikhule from here" },
    { english: "Water is full", sesotho: "Mezzi atletsee" },
    { english: "I'm full", sesotho: "Ki khootsi" },
    { english: "My stomach is full", sesotho: "Maala ka atletsi" },
    { english: "I'm not happy", sesotho: "Aka taba" },
    { english: "Today I'm happy", sesotho: "Ka jeka nna Ki tabile" },
    { english: "Come here", sesotho: "Etlakwaano" },
    { english: "Call mum", sesotho: "Bitsa bo mma" },
    { english: "You are smelling like fish", sesotho: "Unkha nkari hlaphi" },
    { english: "They are smelling the same", sesotho: "Bankha wu tswaana" },
    { english: "I'm smelling good", sesotho: "Ki nkha monaante" },
    { english: "I can smell food", sesotho: "Ki nkheela ki diijo" },
    { english: "I can't smell anything, I'm sick", sesotho: "Aki nkheli ki silo ka lwala" },
    { english: "I have a cold", sesotho: "Ki stwere dinnko" },
    { english: "I have flu", sesotho: "Ki stwere flu" },
    { english: "Who farted?", sesotho: "Ki mang apsisenyi?" },
    { english: "I'm holding the nose", sesotho: "Ki stwere dinnko" },
    { english: "I'm touching my nose", sesotho: "Ki stwara dinko" },
    { english: "I'm getting full", sesotho: "Kia kuura" },
    { english: "You guys go sit there", sesotho: "Lina zamaya llona mola" },
    { english: "Come sit here", sesotho: "Etlang li tlo nna mo" },
    { english: "I'm going to pray", sesotho: "Kia kow rapula" },
    { english: "I'm going to bath", sesotho: "Ko hlapa" },
    { english: "I'm going home", sesotho: "Kia hae" },
    { english: "I'm going inside", sesotho: "Kia kamuhare" },
    { english: "Throw it", sesotho: "Latla" },
    { english: "I'm not gonna come", sesotho: "Nnka sii tli" },
    { english: "You can make noise", sesotho: "Likaana larasa" },
    { english: "Put them back", sesotho: "Dibushetse murawo" },
    { english: "I'm bored", sesotho: "Ki boreile" },
    { english: "I'm ready", sesotho: "Ki ready" },
    { english: "Why do you hate me?", sesotho: "Why untloile?" },
    { english: "You are my enemy", sesotho: "Wena o anemy yaka" },
    { english: "I can cry there", sesotho: "Nna nka lla kwa" },
    { english: "I just entered now", sesotho: "Koo na kitsena" },
    { english: "Don't sit on the wall", sesotho: "Usatiteka kaliboota" },
    { english: "The bread is not mine", sesotho: "Buroto asibaka" },
    { english: "They put them in", sesotho: "Baba tsenntsa" },
    { english: "Me, I'm not scared", sesotho: "Nna aki chabi" },
    { english: "He ran away from me", sesotho: "Unchabeezi" },
    { english: "They stole", sesotho: "Bawutswitse" },
    { english: "Is this one?", sesotho: "Ky e?" },
    { english: "Take it back", sesotho: "Itsie ui bushetse murawo" },
    { english: "We ate yesterday", sesotho: "Rijile mabane" },
    { english: "We are eating pizza", sesotho: "Rija pizza" },
    { english: "We will eat meat", sesotho: "Roja naama" },
    { english: "Lemon", sesotho: "Di suuuru" },
    { english: "Orange", sesotho: "Dinamune" },
    { english: "Who's cooking?", sesotho: "Kimang aapiyang?" },
    { english: "I'm helping moullana", sesotho: "Ka mutuusha moullana" },
    { english: "Don't spoil the line", sesotho: "Lisa tlatla mulla line" },
    { english: "There's no broom", sesotho: "Lifiyelo aliteng" },
    { english: "Are you leaving anytime soon?", sesotho: "Utlo zamaya kapila?" },
    { english: "I will be going soon", sesotho: "Ki tlo zzamya soon" },
    { english: "They hurt me", sesotho: "Bankobaditse" },
    { english: "It's too much", sesotho: "Ki tsedinchi" },
    { english: "Go make tea", sesotho: "Zamu u diya tea" },
    { english: "Switch on", sesotho: "Chuma mabone" },
    { english: "Don't switch off the light", sesotho: "Lisa tima ma bone" },
    { english: "Don't accept him", sesotho: "Usa mudumela" },
    { english: "Don't agree with him", sesotho: "Usa dumela lyena" },
    { english: "Food is finished", sesotho: "Dijo di fe dile" },
    { english: "I'm done", sesotho: "Ke ferize" },
    { english: "They're done", sesotho: "Ba feditse" },
    { english: "I'm not done", sesotho: "Aka feza" },
    { english: "We finished", sesotho: "Re feditse" },
    { english: "Petrol is finished", sesotho: "Petrol i fedile" },
    { english: "Money is finished", sesotho: "Chelete i fedile" },
    { english: "Are you finishing?", sesotho: "Wa fezza?" },
    { english: "He's standing up", sesotho: "Oo yemeledzi" },
    { english: "He's waiting for you", sesotho: "Uuu yemedzi" },
    { english: "I'm still cooking", sesotho: "Kisaya piya" },
    { english: "I'm still eating", sesotho: "Ki santse ki ja" },
    { english: "There's no one that beat him", sesotho: "Awuna motho amubetileng" },
    { english: "I will escort you", sesotho: "Kow kapa" },
    { english: "They ran away", sesotho: "Bachabile" },
    { english: "There's space inside", sesotho: "Unali space kamu khare" },
    { english: "He doesn't attend madrassa", sesotho: "Aasa tsena madrassa" },
    { english: "I was sick", sesotho: "Nna Ki lwala" },
    { english: "They are kicking us", sesotho: "Barraa ya" },
    { english: "Bring it back", sesotho: "Ui bushe" },
    { english: "Wiping cloth", sesotho: "Liisila" },
    { english: "I will beat you", sesotho: "Kow beta" },
    { english: "Should I go?", sesotho: "Kiie?" },
    { english: "I'm not going", sesotho: "Na akiyi" },
    { english: "Sit nice", sesotho: "Nnampila" },
    { english: "They don't trouble", sesotho: "Abasokodishi" },
    { english: "He just left", sesotho: "Ootswile" },
    { english: "Yesterday I was late", sesotho: "Mabanre Ki llaatetswi" },
    { english: "I lost the shoes", sesotho: "Ki timetse detlako" },
    { english: "They borrowed me", sesotho: "Bankadimile yona" },
    { english: "Why are you swearing him?", sesotho: "Why umuruwa?" },
    { english: "He's swearing me", sesotho: "Wanruwa" },
    { english: "I'm washing blankets", sesotho: "Kitlatswa de kuubo" },
    { english: "Door", sesotho: "Libati munyako" },
    { english: "I didn't hear you", sesotho: "Akaw wutlwa" },
    { english: "Make it tight", sesotho: "Inkankee" },
    { english: "Where are you coming from?", sesotho: "Litla kae?" },
    { english: "What are you scared of?", sesotho: "Lichabang?" },
    { english: "They are waiting for you", sesotho: "Bawu yemezzi" },
    { english: "Go in front", sesotho: "Iyang kupili" },
    { english: "They beat a girl", sesotho: "Babetile kwanyana" },
    { english: "I was in hospital", sesotho: "Nakili spetlele" },
    { english: "They are poking", sesotho: "Bankhotla" },
    { english: "Don't poke me", sesotho: "Usan khotla" },
    { english: "This thing is black", sesotho: "Ntwe ki yenntsu" },
    { english: "I told you", sesotho: "Kiwu buditse" },
    { english: "I don't have cold water", sesotho: "Akina mmezi yawutonya" },
    { english: "I won't tell him", sesotho: "Nkasimmudzi" },
    { english: "This table will fall on my leg", sesotho: "Tafuulo ye itloweela mawutu waaka" },
    { english: "You have grown, last year you were small", sesotho: "Ughuudiile ngwaha wawufiita nawusali munyaana" },
    { english: "I was small", sesotho: "Nakili munyaana" },
    { english: "I'm growing fast", sesotho: "Ki ghuula ka piila" },
    { english: "This tree is growing fast", sesotho: "Stlare se sighuudiile" },
    { english: "The sun is burning me", sesotho: "Litsaatsi le lamfiisha" },
    { english: "My nose is blocked", sesotho: "Dinko tsaka diblokile" },
    { english: "Who has the key?", sesotho: "Kimang atswering ki?" },
    { english: "Don't hide, I'm not gonna beat you", sesotho: "Usatipitla nkasiwubeti" },
    { english: "It fell on him", sesotho: "Iwwetsi mo yena" },
    { english: "They were sending me", sesotho: "Nna banrumiile" },
    { english: "He was lost", sesotho: "Nna attimetsi" },
    { english: "They found it in the house", sesotho: "Bakreile kontloong" },
    { english: "I'm not allowed to fight", sesotho: "Aki dumeliwi dintwa" },
    { english: "I'm allowed", sesotho: "Kia dummellegha" },
    { english: "Maybe it's me", sesotho: "Khaana kinna" },
    { english: "I will pay for you", sesotho: "Ki tlow u patella" },
    { english: "I'm paying for 2 people", sesotho: "Ki patella bathu baba beedi" },
    { english: "You are taking my things", sesotho: "Wa ditsia utsia dilo tsaaka" },
    { english: "They were speaking isiZulu", sesotho: "Nababooleela isizuulu" },
    { english: "How many are they?", sesotho: "Kibaba kae?" },
    { english: "He's the neighbor", sesotho: "Ki maaki" },
    { english: "My neighbor was swearing me", sesotho: "Maaki waaka na nrruwa" },
    { english: "We knocked off", sesotho: "Richaissiize" },
    { english: "My book is finished", sesotho: "Booker aka ifediile" },
    { english: "Pocket", sesotho: "Pottla" },
    { english: "Don't drink too much", sesotho: "Usanwa yennchi" },
    { english: "Don't trust him", sesotho: "Oska mutseepa" },
    { english: "I'm dizzy", sesotho: "Ka dronkeela" },
    { english: "There", sesotho: "Ko teng" },
    { english: "I attend there", sesotho: "Nnakitseena koteeng" },
    { english: "He doesn't stay here", sesotho: "Hannii mo" },
    { english: "I'm coming from town", sesotho: "Ki tla tropong" },
    { english: "He didn't come yesterday", sesotho: "Mabane naasaatla" },
    { english: "I got shocked", sesotho: "Kimmakeetsi" },
    { english: "I sleep by my friend's house", sesotho: "Ki robala kontoen ya chomi yaaka" },
    { english: "Who raised you?", sesotho: "Kimang awughudishitseng?" },
    { english: "I raised him", sesotho: "Kimughudishitse" },
    { english: "I asked him", sesotho: "Kibutsisidze yena" },
    { english: "Don't ask me", sesotho: "Usamputsisa" },
    { english: "Don't ask", sesotho: "Usabutsisa" },
    { english: "They left us", sesotho: "Barishiile" },
    { english: "I don't listen to Quran", sesotho: "Akiwutwelli quran" },
    { english: "We didn't do anything", sesotho: "Aradiya silo" },
    { english: "Are you a big man?", sesotho: "Wazaama u pooghooo wena?" },
    { english: "You're trying", sesotho: "Wazaama" },
    { english: "Don't go desperately", sesotho: "Lisankaaala" },
    { english: "They won't come", sesotho: "Bakasiitli" },
    { english: "It's a mistake", sesotho: "Ki phooso" },
    { english: "I beat him by mistake", sesotho: "Kimmetile kaphooso" },
    { english: "They were here", sesotho: "Nna balikamo" },
    { english: "Cup", sesotho: "Copi" },
    { english: "Beans", sesotho: "Dinawa" },
    { english: "Don't leave me", sesotho: "Usanshiya" },
    { english: "They are hot", sesotho: "Diya fisha" },
    { english: "It's inside", sesotho: "I kamo" },
    { english: "They were not here", sesotho: "Basteng" },
    { english: "It's perfect", sesotho: "Ublayina" },
    { english: "I wish to see him", sesotho: "Ki duma ummoona" },
    { english: "I wish Ramadan starts early", sesotho: "Ke duma uri ramadhan itome kapili" },
    { english: "They say you're gonna break it", sesotho: "Bari loyi sinya" },
    { english: "You will break it", sesotho: "Wa isinya" },
    { english: "Ask me", sesotho: "Mpuutchiishe" },
    { english: "Without looking", sesotho: "Usadiboone" },
    { english: "Read for me here", sesotho: "Mbaaale mo" },
    { english: "When was he born?", sesotho: "Ubeleilwe ka dikae?" },
    { english: "It was hot now", sesotho: "Ufiisha" },
    { english: "You're still a kid", sesotho: "Usa li nkwana" },
    { english: "It's Thursday", sesotho: "Ki llaabuune" },
    { english: "Things are outside", sesotho: "Dilo dimmontle" },
    { english: "He ran away", sesotho: "Uchabiile" },
    { english: "Pour small", sesotho: "U chelle bichaaane" },
    { english: "Come close", sesotho: "Shutelleng kwenu" },
    { english: "I'm warning you", sesotho: "Kaw ukhaala" },
    { english: "I want to live in peace", sesotho: "Ki nyaka uku pila ka khootso" },
    { english: "I didn't take them from you", sesotho: "Aka ditsia mo weena" },
    { english: "I didn't get it from you", sesotho: "Aka dikriya mo wena" },
    { english: "He was eating", sesotho: "Nnaa aja" },
    { english: "We won't arrive", sesotho: "Rikasfitli" },
    { english: "We will arrive", sesotho: "Rofitla" },
    { english: "Yesterday it was cold", sesotho: "Mabane nawu tonya" },
    { english: "It will rain", sesotho: "Pula yoona" },
    { english: "It won't rain", sesotho: "Ika sini" },
    { english: "Should I go borrow a pen?", sesotho: "Kow adiima pen?" },
    { english: "I'm looking for wood to make fire for cooking", sesotho: "Ki nyaka dikunyi tsawudiya mullo" },
    { english: "What's your tribe?", sesotho: "Uela umuraafi umufing?" },
    { english: "My tribe is Sotho", sesotho: "Nna kimurafi wa musotho" },
    { english: "I can't live nice", sesotho: "Akikhonu upila pila" },
    { english: "Why are they falling?", sesotho: "Why diiwa?" },
    { english: "Wood", sesotho: "Liplanka" },
    { english: "I will remove them", sesotho: "Ki tlo ditlusha" },
    { english: "Words", sesotho: "Mantswi" },
    { english: "Issa is hurt", sesotho: "Issa ughoobhedzi" },
    { english: "You're stopping at the end", sesotho: "U fellaa mo mafello" },
    { english: "Water is still inside", sesotho: "Medzi asaliteng kamughaare" },
    { english: "I washed it", sesotho: "Ki di tlastwitse" },
    { english: "They opened the hall", sesotho: "Ba butse paatla" },
    { english: "I woke him up", sesotho: "Kimutsu sitse" },
    { english: "Give me small rice", sesotho: "Mpe rice emyaane" },
    { english: "Don't lose it", sesotho: "Oska itimedza" },
    { english: "I'm going now to climb the road", sesotho: "Noowso konamela tsiila" },
    { english: "It's hunger only", sesotho: "Ki tlaala fela" },
    { english: "I hurt you", sesotho: "Kiwu ghobbedzi" },
    { english: "I'm feeling pain", sesotho: "Kiwutlwa butluku" },
    { english: "There's a box on the wall", sesotho: "Unali box moliboote" },
    { english: "Wall", sesotho: "Liboota" },
    { english: "I was thinking you're inside", sesotho: "Nakinahana uri uka muhare" },
    { english: "You're refusing me", sesotho: "Wanghaaana" },
    { english: "Anytime he can die", sesotho: "Any time aka khwa" },
    { english: "I see you're weak", sesotho: "Kibonu u panya panya" },
    { english: "It was not me", sesotho: "Naisinna" },
    { english: "You have too much furniture", sesotho: "Unali dituutu tse dinchi" },
    { english: "I removed it", sesotho: "Ki tlushitse" },
    { english: "They were sitting here", sesotho: "Nabantsi mo" },
    { english: "He became black", sesotho: "Uneli umutsu" },
    { english: "I'm pouring for myself", sesotho: "Katicheeeela" },
    { english: "They leave you alone", sesotho: "Bawushiya ulione" },
    { english: "How's life?", sesotho: "Bupiilo bu byaang?" },
    { english: "I wanna sit outside", sesotho: "Ke nyaku una montle" },
    { english: "The door is not opening", sesotho: "Libati Alibulele" },
    { english: "You refused", sesotho: "U hannnnneee" },
    { english: "They refused", sesotho: "Ba hannnneee" },
    { english: "I don't refuse food", sesotho: "Akihani dijo" },
    { english: "I broke the pipe", sesotho: "Kisintse pipe" },
    { english: "He broke it", sesotho: "Oisintse" },
    { english: "I'm outside", sesotho: "Ki montle" },
    { english: "I'm making you hold it for me", sesotho: "Kawutswarisha" },
    { english: "I'm fitting", sesotho: "Kalikaana" },
    { english: "It times up at 8", sesotho: "Icha ka 8" },
    { english: "I'm here", sesotho: "Ki kaamo" },
    { english: "I'm moving out", sesotho: "Ka tuuuta" },
    { english: "Furniture", sesotho: "Ki di tuutu" },
    { english: "They finished", sesotho: "Bafelledzi" },
    { english: "Others are still coming", sesotho: "Bathu babankwe basantse batla" },
    { english: "I'm still learning how to drive", sesotho: "Ki satiruta ghu reila" },
    { english: "It hurt me", sesotho: "Inghobaditse" },
    { english: "I was looking for him", sesotho: "Nakimunyaaka" },
    { english: "I'm not dumb", sesotho: "Nasina dome" },
    { english: "He scratched me", sesotho: "Unkapiile" },
    { english: "Come with the black one", sesotho: "Etla li yenntsu" },
    { english: "You're chasing me", sesotho: "Wankuuuba" },
    { english: "They chased me", sesotho: "Bankubiile" },
    { english: "Your shirt has a hole", sesotho: "Skisawo sinali mboosho" },
    { english: "Pay me", sesotho: "Mpateeele" },
    { english: "I want something to apply", sesotho: "Khopela ntwe yawu chacha" },
    { english: "I will open at home", sesotho: "Kow bula kwahae" },
    { english: "Who teaches you?", sesotho: "Ke mang awu teaching?" },
    { english: "I'm rushing", sesotho: "Ki jjayiile" },
    { english: "The girl is hot", sesotho: "Mara wababa" },
    { english: "I can't find it", sesotho: "Akiyi ikriiyi" },
    { english: "Look after your things", sesotho: "Tlokemmelang dilo tsawo" },
    { english: "They borrowed it for me", sesotho: "Bankadimetsi yona" },
    { english: "We are chasing you", sesotho: "Rawakuuba" },
    { english: "Don't hurt yourself", sesotho: "Usa tti khoobaaza" },
    { english: "By your house is not far", sesotho: "Kwenu asiko khuule" }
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
    
    // Apply search filter
    if (searchTerm) {
      sortablePhrases = sortablePhrases.filter(phrase => 
        phrase.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
        phrase.sesotho.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply sorting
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
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <BookOpen className="w-10 h-10 text-orange-600" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>
              Sesotho Learning
            </h1>
          </div>
          <p className="text-lg text-gray-600">Master Northern Sotho vocabulary with interactive flashcards</p>
          <p className="text-sm text-gray-500 mt-2">{allPhrases.length} phrases to learn</p>
          
          {/* View All Phrases Button */}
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
              <div className="text-2xl font-bold text-orange-600">{currentIndex + 1}</div>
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
              className="bg-gradient-to-r from-orange-500 to-red-500 h-3 rounded-full transition-all duration-300"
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
                  <div className="inline-block px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold mb-4">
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
            className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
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
            <p className="text-xl mb-4">You've completed all the flashcards!</p>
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
              <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-t-2xl">
                <div>
                  <h2 className="text-2xl font-bold">All Phrases</h2>
                  <p className="text-sm opacity-90">Total: {allPhrases.length} phrases</p>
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
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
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
                      <tr key={index} className="border-b border-gray-200 hover:bg-orange-50 transition-colors">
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

export default SesothoFlashcards;