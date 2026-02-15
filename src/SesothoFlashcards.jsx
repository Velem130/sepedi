import React, { useState, useEffect } from 'react';
import { Shuffle, Check, X, RotateCcw, BookOpen, Brain, Eye, Search, XCircle } from 'lucide-react';

const SesothoFlashcards = () => {
  // Comprehensive vocabulary data extracted and deduplicated
  const allPhrases = [
    { number: 1, english: "I was sitting here yesterday", sesotho: "Nnakintsi more mabaane" },
    { number: 2, english: "Yesterday you sat here", sesotho: "Mabane nontsi mola" },
    { number: 3, english: "He doesn't know where he sat yesterday", sesotho: "Azibi mo nnantsi mabane" },
    { number: 4, english: "Is he back? (The person went to the toilet)", sesotho: "Oboile onnali ko toilet" },
    { number: 5, english: "These things are mine", sesotho: "Delo tse ke tsaaka" },
    { number: 6, english: "Is for doing what?", sesotho: "Ke tsa o dira ing?" },
    { number: 7, english: "What should I do with it?", sesotho: "Ki direng ka yona?" },
    { number: 8, english: "What should I do with them?", sesotho: "Ki direng ka tsoona?" },
    { number: 9, english: "I closed your door", sesotho: "Ke cholleze munyako wahaawo" },
    { number: 10, english: "Where are you now?", sesotho: "Limokae now?" },
    { number: 11, english: "I'm getting the phones", sesotho: "Ki tsia de phone" },
    { number: 12, english: "I remember", sesotho: "Khia i ghoopala" },
    { number: 13, english: "We are working", sesotho: "Ra bereka" },
    { number: 14, english: "Don't cry", sesotho: "Usalla" },
    { number: 15, english: "They're friends", sesotho: "Ke di chomi" },
    { number: 16, english: "I'm not crying", sesotho: "Akiili" },
    { number: 17, english: "Teach them", sesotho: "Baba dishe" },
    { number: 18, english: "Water is finished", sesotho: "Meezi afedile" },
    { number: 19, english: "I didn't understand", sesotho: "Akatlalughaana" },
    { number: 20, english: "Who's switching off the light?", sesotho: "Kimang ati mileng maboone?" },
    { number: 21, english: "Don't sit on my bed", sesotho: "Usanna mudimu ampeto waka" },
    { number: 22, english: "Don't sit on the books", sesotho: "Usanna mudi bookeng" },
    { number: 23, english: "They will bump you with the car", sesotho: "Batlawu tula ka koloyi" },
    { number: 24, english: "I want to see you, it's been a long time", sesotho: "Ke nyaka wu bona ki khaale ki sa bonna" },
    { number: 25, english: "Tell mum to come", sesotho: "Butsa bomma batle" },
    { number: 26, english: "They will finish the food", sesotho: "Batlo feza dijo" },
    { number: 27, english: "Is it open? Are you opening today?", sesotho: "Ka jeko libuutse?" },
    { number: 28, english: "He was here, he went home", sesotho: "Nnaa aliimo oile haae" },
    { number: 29, english: "They didn't get me", sesotho: "Abankriiya" },
    { number: 30, english: "He didn't come yesterday", sesotho: "Nna satla mabaane" },
    { number: 31, english: "They didn't get it", sesotho: "Batlaitsi" },
    { number: 32, english: "I didn't get", sesotho: "Nna ki tlaitsi" },
    { number: 33, english: "They are playing outside", sesotho: "Badlala kontle" },
    { number: 34, english: "They swiped", sesotho: "Bafiyezi" },
    { number: 35, english: "I'm swiping", sesotho: "Ka fiyeela" },
    { number: 36, english: "Yesterday you were not here", sesotho: "Mabane Nnaw usteng" },
    { number: 37, english: "Tomorrow I'm not gonna be here", sesotho: "Kabushing nna akiteng" },
    { number: 38, english: "We wore nice yesterday", sesotho: "Mabane nna ki aparetsi munnaate" },
    { number: 39, english: "You wore like madrassa kids", sesotho: "Mabane nawu tswana li bana ba madrassa" },
    { number: 40, english: "He wore like a pastor", sesotho: "Uapara nkari ki muruuti" },
    { number: 41, english: "What do you want to do there?", sesotho: "Linyako udiyang?" },
    { number: 42, english: "They are beating us with it", sesotho: "Bari beta katsoona" },
    { number: 43, english: "I saw him yesterday", sesotho: "Ki mmone mabane" },
    { number: 44, english: "You must stop calling me by my name", sesotho: "U tlogele umpitsa ka libitso la ka" },
    { number: 45, english: "I spent 100 to come here", sesotho: "Ke spendila 100 hutla mo" },
    { number: 46, english: "What you saying, you are nothing", sesotho: "U ring wena wena awusilo" },
    { number: 47, english: "I'm not refusing", sesotho: "Aki haana" },
    { number: 48, english: "He is stealing", sesotho: "Wawuuu tswa" },
    { number: 49, english: "Start from the beginning", sesotho: "Toma ka matomo" },
    { number: 50, english: "They took my book", sesotho: "Batsere book aka" },
    { number: 51, english: "We are scared of him", sesotho: "Ra mmutchaba" },
    { number: 52, english: "Come and see", sesotho: "Tlaw ubone" },
    { number: 53, english: "They didn't call it", sesotho: "Abaibiza" },
    { number: 54, english: "What are you doing?", sesotho: "Wadiyang?" },
    { number: 55, english: "I will beat him", sesotho: "Ke tlo mmeta" },
    { number: 56, english: "I'm not eating", sesotho: "Akiiji" },
    { number: 57, english: "There's money for cold drink", sesotho: "Chelete ya coldrink iteng" },
    { number: 58, english: "Go backwards", sesotho: "Buellang murrawo" },
    { number: 59, english: "Hold the ears", sesotho: "Stwara ditseebe" },
    { number: 60, english: "They want key of the house", sesotho: "Banyaka key yako ntlu" },
    { number: 61, english: "It's smelling nice", sesotho: "Inkha munate" },
    { number: 62, english: "He knows them", sesotho: "Wa dikhona" },
    { number: 63, english: "These ones?", sesotho: "Tse?" },
    { number: 64, english: "I'm getting married", sesotho: "Kia nyala" },
    { number: 65, english: "I heard", sesotho: "Ke wutwile" },
    { number: 66, english: "It's for kids", sesotho: "Kia bana" },
    { number: 67, english: "The door is closed", sesotho: "Uttswaalezi mu nyako" },
    { number: 68, english: "We are not changing", sesotho: "Arri chanchi" },
    { number: 69, english: "What did you eat?", sesotho: "Ojileng?" },
    { number: 70, english: "There's nothing for free", sesotho: "Awuna ntwe ya mahala" },
    { number: 71, english: "I don't refuse", sesotho: "Aki hanni" },
    { number: 72, english: "I'm going to wash hands", sesotho: "Ko hlapa matsoho" },
    { number: 73, english: "Leave it", sesotho: "Ltlweele" },
    { number: 74, english: "Where do you get data?", sesotho: "Ukriya kae data wena?" },
    { number: 75, english: "I'm not swearing you", sesotho: "Nna akiw urruwi" },
    { number: 76, english: "Should I fly?", sesotho: "Ke fuufe?" },
    { number: 77, english: "Fly", sesotho: "Fuufa" },
    { number: 78, english: "They gave azaan", sesotho: "Baidirili azaan" },
    { number: 79, english: "They're going to town", sesotho: "Baya town" },
    { number: 80, english: "Take another one", sesotho: "Tsia annkwe" },
    { number: 81, english: "Take the last one", sesotho: "Tswara ya ma fello" },
    { number: 82, english: "Don't be shy, I don't bite", sesotho: "Uska ba shy baby girl akiluumi" },
    { number: 83, english: "I didn't see him", sesotho: "Aka mona nna" },
    { number: 84, english: "My topi is lost", sesotho: "Topi aka itimeezw" },
    { number: 85, english: "It's not here", sesotho: "Ai kamo" },
    { number: 86, english: "He just went upstairs now", sesotho: "Kow na anamela" },
    { number: 87, english: "Why water is not coming out?", sesotho: "Why mezzi assa tswa?" },
    { number: 88, english: "Go home, don't wait here", sesotho: "Yang hae lisa ema mo" },
    { number: 89, english: "Where are we eating?", sesotho: "Rojeela kae?" },
    { number: 90, english: "Today we are not eating", sesotho: "Kajeko ariji" },
    { number: 91, english: "Don't forget that thing", sesotho: "Oska libala ntwe la" },
    { number: 92, english: "I'm coming now", sesotho: "Kiatla nowso" },
    { number: 93, english: "He doesn't listen", sesotho: "Haa wutli" },
    { number: 94, english: "They took it", sesotho: "Baitsere" },
    { number: 95, english: "It's for us", sesotho: "Ki tsa rina" },
    { number: 96, english: "He doesn't have", sesotho: "Haaitswara" },
    { number: 97, english: "I'm smelling food", sesotho: "Ki nkhela dijo" },
    { number: 98, english: "Should I return it?", sesotho: "Kii i bushetse murawo?" },
    { number: 99, english: "He tore the book", sesotho: "Asintse booker" },
    { number: 100, english: "This thing is making noise", sesotho: "Ntwe ya raasa" },
    { number: 101, english: "I spoke to his parents", sesotho: "Ke boleze li batswadi bahae" },
    { number: 102, english: "They are fighting", sesotho: "Balwa" },
    { number: 103, english: "Where did they go?", sesotho: "Baile kae?" },
    { number: 104, english: "God doesn't give us the same", sesotho: "Modimo harefe kao tshwana" },
    { number: 105, english: "Are you eating?", sesotho: "Wa jja?" },
    { number: 106, english: "At home I didn't eat", sesotho: "Ko hae aka ja" },
    { number: 107, english: "I saw her playing with boys", sesotho: "Kimmone adlala li bashimane" },
    { number: 108, english: "I don't know it", sesotho: "Aki khoni" },
    { number: 109, english: "I will tell her", sesotho: "Ketla muuza" },
    { number: 110, english: "I love you so much", sesotho: "Ke li rata thata" },
    { number: 111, english: "I want pipe", sesotho: "Ki nyaka litommpo" },
    { number: 112, english: "It's the one", sesotho: "Kyoona" },
    { number: 113, english: "I wrote it right", sesotho: "Kinkwezi yona" },
    { number: 114, english: "Leave them", sesotho: "Batloeele" },
    { number: 115, english: "That guy killed me", sesotho: "Daiman umpulayiile" },
    { number: 116, english: "He didn't finish", sesotho: "Haafeza" },
    { number: 117, english: "They're laughing at me", sesotho: "Banntsekha" },
    { number: 118, english: "I was eating", sesotho: "Nakiija" },
    { number: 119, english: "They're calling us", sesotho: "Bari biza" },
    { number: 120, english: "I want to apply lotion", sesotho: "Ke nyaka uchacha" },
    { number: 121, english: "I paid", sesotho: "Ki patetse" },
    { number: 122, english: "Did you count them?", sesotho: "Udibadile?" },
    { number: 123, english: "I don't trust it", sesotho: "Aki iitsepi" },
    { number: 124, english: "You didn't switch on", sesotho: "Awwa chuuma" },
    { number: 125, english: "Water is coming out", sesotho: "Mezi aaswa" },
    { number: 126, english: "You killed me", sesotho: "Umpulayile" },
    { number: 127, english: "Is it possible?", sesotho: "Yakhona hana?" },
    { number: 128, english: "Don't play like that", sesotho: "Liska dlala so" },
    { number: 129, english: "Let me take the last one", sesotho: "Ari ki tsie ya mafello" },
    { number: 130, english: "It's hard in this life", sesotho: "O bwiima mo lifaseng" },
    { number: 131, english: "I'm not staying", sesotho: "Aki shaali" },
    { number: 132, english: "I will buy for Jay sweet", sesotho: "Ko rekela jay sweet" },
    { number: 133, english: "How much did you give him?", sesotho: "Umufa bukae?" },
    { number: 134, english: "I'm handsome", sesotho: "Ki piila ki muhle" },
    { number: 135, english: "Did you open the door?", sesotho: "U butse libaati?" },
    { number: 136, english: "Who's cleaning here?", sesotho: "Kimang akulmaa kamo?" },
    { number: 137, english: "Where are the brooms?", sesotho: "Mafiyeela aakae?" },
    { number: 138, english: "People are busy cleaning", sesotho: "Batho basy bakulmaaka" },
    { number: 139, english: "They cleaned", sesotho: "Bakulmakiila" },
    { number: 140, english: "They're not allowed to come", sesotho: "Abastwannu ghuutla" },
    { number: 141, english: "He heard it", sesotho: "Owutwile" },
    { number: 142, english: "Did you call him?", sesotho: "Umuphonnedzi?" },
    { number: 143, english: "Who erased the board?", sesotho: "Kimang apumutseng booto?" },
    { number: 144, english: "Rice is finished", sesotho: "Rice i fedile" },
    { number: 145, english: "How many times did you teach?", sesotho: "Uruta akae?" },
    { number: 146, english: "I don't have visitors", sesotho: "Akina bayyeemi" },
    { number: 147, english: "You are my visitor", sesotho: "Wena umuyyemi waka" },
    { number: 148, english: "We will visit you", sesotho: "Ritlowuyeteela" },
    { number: 149, english: "He's working for me", sesotho: "Wampereka" },
    { number: 150, english: "I will try", sesotho: "Ke tlo liika" },
    { number: 151, english: "I stayed in Limpopo", sesotho: "Ki dutsi Limpopo" },
    { number: 152, english: "I moved", sesotho: "Ki tuuutile" },
    { number: 153, english: "Where did you move to?", sesotho: "Uttuutetse kae?" },
    { number: 154, english: "I'm not gonna come back", sesotho: "Nkasitlo kibuwa" },
    { number: 155, english: "I won't do it again", sesotho: "Nkasitlo kibuwella" },
    { number: 156, english: "It stays far", sesotho: "Idula khuule" },
    { number: 157, english: "Don't wake me up", sesotho: "Oskanchusha" },
    { number: 158, english: "When was it?", sesotho: "Naili ning?" },
    { number: 159, english: "We were supposed to eat", sesotho: "Swantse riije" },
    { number: 160, english: "Behavior", sesotho: "Maistwaro" },
    { number: 161, english: "What are you thinking about?", sesotho: "Unahana ing?" },
    { number: 162, english: "I love him", sesotho: "Kimuratiile" },
    { number: 163, english: "I'm going to play", sesotho: "Kow dlaala" },
    { number: 164, english: "They are coming here", sesotho: "Batla kwano" },
    { number: 165, english: "He is passing", sesotho: "Wafiita" },
    { number: 166, english: "They passed", sesotho: "Bafitiile" },
    { number: 167, english: "Must I die?", sesotho: "Ki khwee?" },
    { number: 168, english: "Die", sesotho: "Ikhkwa" },
    { number: 169, english: "I have never been here before", sesotho: "Azanka kaa tla mo" },
    { number: 170, english: "I bought it when I was in Joburg", sesotho: "Ki irekile na ko kili ko joburg" },
    { number: 171, english: "Who entered?", sesotho: "Ki mang atsenig?" },
    { number: 172, english: "Yesterday he was not here", sesotho: "Mabane nnastengi" },
    { number: 173, english: "Where were you?", sesotho: "Nna wille kae?" },
    { number: 174, english: "I was at home", sesotho: "Nnakilli kwa hae" },
    { number: 175, english: "You are short", sesotho: "Wena Omukutswane" },
    { number: 176, english: "I'm short", sesotho: "Ko mukutswane" },
    { number: 177, english: "Wait for Issa", sesotho: "Emela issa" },
    { number: 178, english: "They are making me angry", sesotho: "Bankwatisha bafana aba" },
    { number: 179, english: "I hold them", sesotho: "Nna kibatswarelleze" },
    { number: 180, english: "I have never seen a Zulu speaking Sepedi", sesotho: "Azanka ka bonna mu zulu waw ubolela sepedi" },
    { number: 181, english: "Where's my wiping cloth?", sesotho: "Lishiila laka likae?" },
    { number: 182, english: "We are not far from here", sesotho: "Arikhule from here" },
    { number: 183, english: "Water is full", sesotho: "Mezzi atletsee" },
    { number: 184, english: "I'm full", sesotho: "Ki khootsi" },
    { number: 185, english: "My stomach is full", sesotho: "Maala ka atletsi" },
    { number: 186, english: "I'm not happy", sesotho: "Aka taba" },
    { number: 187, english: "Today I'm happy", sesotho: "Ka jeka nna Ki tabile" },
    { number: 188, english: "Come here", sesotho: "Etlakwaano" },
    { number: 189, english: "Call mum", sesotho: "Bitsa bo mma" },
    { number: 190, english: "You are smelling like fish", sesotho: "Unkha nkari hlaphi" },
    { number: 191, english: "They are smelling the same", sesotho: "Bankha wu tswaana" },
    { number: 192, english: "I'm smelling good", sesotho: "Ki nkha monaante" },
    { number: 193, english: "I can smell food", sesotho: "Ki nkheela ki diijo" },
    { number: 194, english: "I can't smell anything, I'm sick", sesotho: "Aki nkheli ki silo ka lwala" },
    { number: 195, english: "I have a cold", sesotho: "Ki stwere dinnko" },
    { number: 196, english: "I have flu", sesotho: "Ki stwere flu" },
    { number: 197, english: "Who farted?", sesotho: "Ki mang apsisenyi?" },
    { number: 198, english: "I'm holding the nose", sesotho: "Ki stwere dinnko" },
    { number: 199, english: "I'm touching my nose", sesotho: "Ki stwara dinko" },
    { number: 200, english: "I'm getting full", sesotho: "Kia kuura" },
    { number: 201, english: "You guys go sit there", sesotho: "Lina zamaya llona mola" },
    { number: 202, english: "Come sit here", sesotho: "Etlang li tlo nna mo" },
    { number: 203, english: "I'm going to pray", sesotho: "Kia kow rapula" },
    { number: 204, english: "I'm going to bath", sesotho: "Ko hlapa" },
    { number: 205, english: "I'm going home", sesotho: "Kia hae" },
    { number: 206, english: "I'm going inside", sesotho: "Kia kamuhare" },
    { number: 207, english: "Throw it", sesotho: "Latla" },
    { number: 208, english: "I'm not gonna come", sesotho: "Nnka sii tli" },
    { number: 209, english: "You can make noise", sesotho: "Likaana larasa" },
    { number: 210, english: "Put them back", sesotho: "Dibushetse murawo" },
    { number: 211, english: "I'm bored", sesotho: "Ki boreile" },
    { number: 212, english: "I'm ready", sesotho: "Ki ready" },
    { number: 213, english: "Why do you hate me?", sesotho: "Why untloile?" },
    { number: 214, english: "You are my enemy", sesotho: "Wena o anemy yaka" },
    { number: 215, english: "I can cry there", sesotho: "Nna nka lla kwa" },
    { number: 216, english: "I just entered now", sesotho: "Koo na kitsena" },
    { number: 217, english: "Don't sit on the wall", sesotho: "Usatiteka kaliboota" },
    { number: 218, english: "The bread is not mine", sesotho: "Buroto asibaka" },
    { number: 219, english: "They put them in", sesotho: "Baba tsenntsa" },
    { number: 220, english: "Me, I'm not scared", sesotho: "Nna aki chabi" },
    { number: 221, english: "He ran away from me", sesotho: "Unchabeezi" },
    { number: 222, english: "They stole", sesotho: "Bawutswitse" },
    { number: 223, english: "Is this one?", sesotho: "Ky e?" },
    { number: 224, english: "Take it back", sesotho: "Itsie ui bushetse murawo" },
    { number: 225, english: "We ate yesterday", sesotho: "Rijile mabane" },
    { number: 226, english: "We are eating pizza", sesotho: "Rija pizza" },
    { number: 227, english: "We will eat meat", sesotho: "Roja naama" },
    { number: 228, english: "Lemon", sesotho: "Di suuuru" },
    { number: 229, english: "Orange", sesotho: "Dinamune" },
    { number: 230, english: "Who's cooking?", sesotho: "Kimang aapiyang?" },
    { number: 231, english: "I'm helping moullana", sesotho: "Ka mutuusha moullana" },
    { number: 232, english: "Don't spoil the line", sesotho: "Lisa tlatla mulla line" },
    { number: 233, english: "There's no broom", sesotho: "Lifiyelo aliteng" },
    { number: 234, english: "Are you leaving anytime soon?", sesotho: "Utlo zamaya kapila?" },
    { number: 235, english: "I will be going soon", sesotho: "Ki tlo zzamya soon" },
    { number: 236, english: "They hurt me", sesotho: "Bankobaditse" },
    { number: 237, english: "It's too much", sesotho: "Ki tsedinchi" },
    { number: 238, english: "Go make tea", sesotho: "Zamu u diya tea" },
    { number: 239, english: "Switch on", sesotho: "Chuma mabone" },
    { number: 240, english: "Don't switch off the light", sesotho: "Lisa tima ma bone" },
    { number: 241, english: "Don't accept him", sesotho: "Usa mudumela" },
    { number: 242, english: "Don't agree with him", sesotho: "Usa dumela lyena" },
    { number: 243, english: "Food is finished", sesotho: "Dijo di fe dile" },
    { number: 244, english: "I'm done", sesotho: "Ke ferize" },
    { number: 245, english: "They're done", sesotho: "Ba feditse" },
    { number: 246, english: "I'm not done", sesotho: "Aka feza" },
    { number: 247, english: "We finished", sesotho: "Re feditse" },
    { number: 248, english: "Petrol is finished", sesotho: "Petrol i fedile" },
    { number: 249, english: "Money is finished", sesotho: "Chelete i fedile" },
    { number: 250, english: "Are you finishing?", sesotho: "Wa fezza?" },
    { number: 251, english: "He's standing up", sesotho: "Oo yemeledzi" },
    { number: 252, english: "He's waiting for you", sesotho: "Uuu yemedzi" },
    { number: 253, english: "I'm still cooking", sesotho: "Kisaya piya" },
    { number: 254, english: "I'm still eating", sesotho: "Ki santse ki ja" },
    { number: 255, english: "There's no one that beat him", sesotho: "Awuna motho amubetileng" },
    { number: 256, english: "I will escort you", sesotho: "Kow kapa" },
    { number: 257, english: "They ran away", sesotho: "Bachabile" },
    { number: 258, english: "There's space inside", sesotho: "Unali space kamu khare" },
    { number: 259, english: "He doesn't attend madrassa", sesotho: "Aasa tsena madrassa" },
    { number: 260, english: "I was sick", sesotho: "Nna Ki lwala" },
    { number: 261, english: "They are kicking us", sesotho: "Barraa ya" },
    { number: 262, english: "Bring it back", sesotho: "Ui bushe" },
    { number: 263, english: "Wiping cloth", sesotho: "Liisila" },
    { number: 264, english: "I will beat you", sesotho: "Kow beta" },
    { number: 265, english: "Should I go?", sesotho: "Kiie?" },
    { number: 266, english: "I'm not going", sesotho: "Na akiyi" },
    { number: 267, english: "Sit nice", sesotho: "Nnampila" },
    { number: 268, english: "They don't trouble", sesotho: "Abasokodishi" },
    { number: 269, english: "He just left", sesotho: "Ootswile" },
    { number: 270, english: "Yesterday I was late", sesotho: "Mabanre Ki llaatetswi" },
    { number: 271, english: "I lost the shoes", sesotho: "Ki timetse detlako" },
    { number: 272, english: "They borrowed me", sesotho: "Bankadimile yona" },
    { number: 273, english: "Why are you swearing him?", sesotho: "Why umuruwa?" },
    { number: 274, english: "He's swearing me", sesotho: "Wanruwa" },
    { number: 275, english: "I'm washing blankets", sesotho: "Kitlatswa de kuubo" },
    { number: 276, english: "Door", sesotho: "Libati munyako" },
    { number: 277, english: "I didn't hear you", sesotho: "Akaw wutlwa" },
    { number: 278, english: "Make it tight", sesotho: "Inkankee" },
    { number: 279, english: "Where are you coming from?", sesotho: "Litla kae?" },
    { number: 280, english: "What are you scared of?", sesotho: "Lichabang?" },
    { number: 281, english: "They are waiting for you", sesotho: "Bawu yemezzi" },
    { number: 282, english: "Go in front", sesotho: "Iyang kupili" },
    { number: 283, english: "They beat a girl", sesotho: "Babetile kwanyana" },
    { number: 284, english: "I was in hospital", sesotho: "Nakili spetlele" },
    { number: 285, english: "They are poking", sesotho: "Bankhotla" },
    { number: 286, english: "Don't poke me", sesotho: "Usan khotla" },
    { number: 287, english: "This thing is black", sesotho: "Ntwe ki yenntsu" },
    { number: 288, english: "I told you", sesotho: "Kiwu buditse" },
    { number: 289, english: "I don't have cold water", sesotho: "Akina mmezi yawutonya" },
    { number: 290, english: "I won't tell him", sesotho: "Nkasimmudzi" },
    { number: 291, english: "This table will fall on my leg", sesotho: "Tafuulo ye itloweela mawutu waaka" },
    { number: 292, english: "You have grown, last year you were small", sesotho: "Ughuudiile ngwaha wawufiita nawusali munyaana" },
    { number: 293, english: "I was small", sesotho: "Nakili munyaana" },
    { number: 294, english: "I'm growing fast", sesotho: "Ki ghuula ka piila" },
    { number: 295, english: "This tree is growing fast", sesotho: "Stlare se sighuudiile" },
    { number: 296, english: "The sun is burning me", sesotho: "Litsaatsi le lamfiisha" },
    { number: 297, english: "My nose is blocked", sesotho: "Dinko tsaka diblokile" },
    { number: 298, english: "Who has the key?", sesotho: "Kimang atswering ki?" },
    { number: 299, english: "Don't hide, I'm not gonna beat you", sesotho: "Usatipitla nkasiwubeti" },
    { number: 300, english: "It fell on him", sesotho: "Iwwetsi mo yena" },
    { number: 301, english: "They were sending me", sesotho: "Nna banrumiile" },
    { number: 302, english: "He was lost", sesotho: "Nna attimetsi" },
    { number: 303, english: "They found it in the house", sesotho: "Bakreile kontloong" },
    { number: 304, english: "I'm not allowed to fight", sesotho: "Aki dumeliwi dintwa" },
    { number: 305, english: "I'm allowed", sesotho: "Kia dummellegha" },
    { number: 306, english: "Maybe it's me", sesotho: "Khaana kinna" },
    { number: 307, english: "I will pay for you", sesotho: "Ki tlow u patella" },
    { number: 308, english: "I'm paying for 2 people", sesotho: "Ki patella bathu baba beedi" },
    { number: 309, english: "You are taking my things", sesotho: "Wa ditsia utsia dilo tsaaka" },
    { number: 310, english: "They were speaking isiZulu", sesotho: "Nababooleela isizuulu" },
    { number: 311, english: "How many are they?", sesotho: "Kibaba kae?" },
    { number: 312, english: "He's the neighbor", sesotho: "Ki maaki" },
    { number: 313, english: "My neighbor was swearing me", sesotho: "Maaki waaka na nrruwa" },
    { number: 314, english: "We knocked off", sesotho: "Richaissiize" },
    { number: 315, english: "My book is finished", sesotho: "Booker aka ifediile" },
    { number: 316, english: "Pocket", sesotho: "Pottla" },
    { number: 317, english: "Don't drink too much", sesotho: "Usanwa yennchi" },
    { number: 318, english: "Don't trust him", sesotho: "Oska mutseepa" },
    { number: 319, english: "I'm dizzy", sesotho: "Ka dronkeela" },
    { number: 320, english: "There", sesotho: "Ko teng" },
    { number: 321, english: "I attend there", sesotho: "Nnakitseena koteeng" },
    { number: 322, english: "He doesn't stay here", sesotho: "Hannii mo" },
    { number: 323, english: "I'm coming from town", sesotho: "Ki tla tropong" },
    { number: 324, english: "He didn't come yesterday", sesotho: "Mabane naasaatla" },
    { number: 325, english: "I got shocked", sesotho: "Kimmakeetsi" },
    { number: 326, english: "I sleep by my friend's house", sesotho: "Ki robala kontoen ya chomi yaaka" },
    { number: 327, english: "Who raised you?", sesotho: "Kimang awughudishitseng?" },
    { number: 328, english: "I raised him", sesotho: "Kimughudishitse" },
    { number: 329, english: "I asked him", sesotho: "Kibutsisidze yena" },
    { number: 330, english: "Don't ask me", sesotho: "Usamputsisa" },
    { number: 331, english: "Don't ask", sesotho: "Usabutsisa" },
    { number: 332, english: "They left us", sesotho: "Barishiile" },
    { number: 333, english: "I don't listen to Quran", sesotho: "Akiwutwelli quran" },
    { number: 334, english: "We didn't do anything", sesotho: "Aradiya silo" },
    { number: 335, english: "Are you a big man?", sesotho: "Wazaama u pooghooo wena?" },
    { number: 336, english: "You're trying", sesotho: "Wazaama" },
    { number: 337, english: "Don't go desperately", sesotho: "Lisankaaala" },
    { number: 338, english: "They won't come", sesotho: "Bakasiitli" },
    { number: 339, english: "It's a mistake", sesotho: "Ki phooso" },
    { number: 340, english: "I beat him by mistake", sesotho: "Kimmetile kaphooso" },
    { number: 341, english: "They were here", sesotho: "Nna balikamo" },
    { number: 342, english: "Cup", sesotho: "Copi" },
    { number: 343, english: "Beans", sesotho: "Dinawa" },
    { number: 344, english: "Don't leave me", sesotho: "Usanshiya" },
    { number: 345, english: "They are hot", sesotho: "Diya fisha" },
    { number: 346, english: "It's inside", sesotho: "I kamo" },
    { number: 347, english: "They were not here", sesotho: "Basteng" },
    { number: 348, english: "It's perfect", sesotho: "Ublayina" },
    { number: 349, english: "I wish to see him", sesotho: "Ki duma ummoona" },
    { number: 350, english: "I wish Ramadan starts early", sesotho: "Ke duma uri ramadhan itome kapili" },
    { number: 351, english: "They say you're gonna break it", sesotho: "Bari loyi sinya" },
    { number: 352, english: "You will break it", sesotho: "Wa isinya" },
    { number: 353, english: "Ask me", sesotho: "Mpuutchiishe" },
    { number: 354, english: "Without looking", sesotho: "Usadiboone" },
    { number: 355, english: "Read for me here", sesotho: "Mbaaale mo" },
    { number: 356, english: "When was he born?", sesotho: "Ubeleilwe ka dikae?" },
    { number: 357, english: "It was hot now", sesotho: "Ufiisha" },
    { number: 358, english: "You're still a kid", sesotho: "Usa li nkwana" },
    { number: 359, english: "It's Thursday", sesotho: "Ki llaabuune" },
    { number: 360, english: "Things are outside", sesotho: "Dilo dimmontle" },
    { number: 361, english: "He ran away", sesotho: "Uchabiile" },
    { number: 362, english: "Pour small", sesotho: "U chelle bichaaane" },
    { number: 363, english: "Come close", sesotho: "Shutelleng kwenu" },
    { number: 364, english: "I'm warning you", sesotho: "Kaw ukhaala" },
    { number: 365, english: "I want to live in peace", sesotho: "Ki nyaka uku pila ka khootso" },
    { number: 366, english: "I didn't take them from you", sesotho: "Aka ditsia mo weena" },
    { number: 367, english: "I didn't get it from you", sesotho: "Aka dikriya mo wena" },
    { number: 368, english: "He was eating", sesotho: "Nnaa aja" },
    { number: 369, english: "We won't arrive", sesotho: "Rikasfitli" },
    { number: 370, english: "We will arrive", sesotho: "Rofitla" },
    { number: 371, english: "Yesterday it was cold", sesotho: "Mabane nawu tonya" },
    { number: 372, english: "It will rain", sesotho: "Pula yoona" },
    { number: 373, english: "It won't rain", sesotho: "Ika sini" },
    { number: 374, english: "Should I go borrow a pen?", sesotho: "Kow adiima pen?" },
    { number: 375, english: "I'm looking for wood to make fire for cooking", sesotho: "Ki nyaka dikunyi tsawudiya mullo" },
    { number: 376, english: "What's your tribe?", sesotho: "Uela umuraafi umufing?" },
    { number: 377, english: "My tribe is Sotho", sesotho: "Nna kimurafi wa musotho" },
    { number: 378, english: "I can't live nice", sesotho: "Akikhonu upila pila" },
    { number: 379, english: "Why are they falling?", sesotho: "Why diiwa?" },
    { number: 380, english: "Wood", sesotho: "Liplanka" },
    { number: 381, english: "I will remove them", sesotho: "Ki tlo ditlusha" },
    { number: 382, english: "Words", sesotho: "Mantswi" },
    { number: 383, english: "Issa is hurt", sesotho: "Issa ughoobhedzi" },
    { number: 384, english: "You're stopping at the end", sesotho: "U fellaa mo mafello" },
    { number: 385, english: "Water is still inside", sesotho: "Medzi asaliteng kamughaare" },
    { number: 386, english: "I washed it", sesotho: "Ki di tlastwitse" },
    { number: 387, english: "They opened the hall", sesotho: "Ba butse paatla" },
    { number: 388, english: "I woke him up", sesotho: "Kimutsu sitse" },
    { number: 389, english: "Give me small rice", sesotho: "Mpe rice emyaane" },
    { number: 390, english: "Don't lose it", sesotho: "Oska itimedza" },
    { number: 391, english: "I'm going now to climb the road", sesotho: "Noowso konamela tsiila" },
    { number: 392, english: "It's hunger only", sesotho: "Ki tlaala fela" },
    { number: 393, english: "I hurt you", sesotho: "Kiwu ghobbedzi" },
    { number: 394, english: "I'm feeling pain", sesotho: "Kiwutlwa butluku" },
    { number: 395, english: "There's a box on the wall", sesotho: "Unali box moliboote" },
    { number: 396, english: "Wall", sesotho: "Liboota" },
    { number: 397, english: "I was thinking you're inside", sesotho: "Nakinahana uri uka muhare" },
    { number: 398, english: "You're refusing me", sesotho: "Wanghaaana" },
    { number: 399, english: "Anytime he can die", sesotho: "Any time aka khwa" },
    { number: 400, english: "I see you're weak", sesotho: "Kibonu u panya panya" },
    { number: 401, english: "It was not me", sesotho: "Naisinna" },
    { number: 402, english: "You have too much furniture", sesotho: "Unali dituutu tse dinchi" },
    { number: 403, english: "I removed it", sesotho: "Ki tlushitse" },
    { number: 404, english: "They were sitting here", sesotho: "Nabantsi mo" },
    { number: 405, english: "He became black", sesotho: "Uneli umutsu" },
    { number: 406, english: "I'm pouring for myself", sesotho: "Katicheeeela" },
    { number: 407, english: "They leave you alone", sesotho: "Bawushiya ulione" },
    { number: 408, english: "How's life?", sesotho: "Bupiilo bu byaang?" },
    { number: 409, english: "I wanna sit outside", sesotho: "Ke nyaku una montle" },
    { number: 410, english: "The door is not opening", sesotho: "Libati Alibulele" },
    { number: 411, english: "You refused", sesotho: "U hannnnneee" },
    { number: 412, english: "They refused", sesotho: "Ba hannnneee" },
    { number: 413, english: "I don't refuse food", sesotho: "Akihani dijo" },
    { number: 414, english: "I broke the pipe", sesotho: "Kisintse pipe" },
    { number: 415, english: "He broke it", sesotho: "Oisintse" },
    { number: 416, english: "I'm outside", sesotho: "Ki montle" },
    { number: 417, english: "I'm making you hold it for me", sesotho: "Kawutswarisha" },
    { number: 418, english: "I'm fitting", sesotho: "Kalikaana" },
    { number: 419, english: "It times up at 8", sesotho: "Icha ka 8" },
    { number: 420, english: "I'm here", sesotho: "Ki kaamo" },
    { number: 421, english: "I'm moving out", sesotho: "Ka tuuuta" },
    { number: 422, english: "Furniture", sesotho: "Ki di tuutu" },
    { number: 423, english: "They finished", sesotho: "Bafelledzi" },
    { number: 424, english: "Others are still coming", sesotho: "Bathu babankwe basantse batla" },
    { number: 425, english: "I'm still learning how to drive", sesotho: "Ki satiruta ghu reila" },
    { number: 426, english: "It hurt me", sesotho: "Inghobaditse" },
    { number: 427, english: "I was looking for him", sesotho: "Nakimunyaaka" },
    { number: 428, english: "I'm not dumb", sesotho: "Nasina dome" },
    { number: 429, english: "He scratched me", sesotho: "Unkapiile" },
    { number: 430, english: "Come with the black one", sesotho: "Etla li yenntsu" },
    { number: 431, english: "You're chasing me", sesotho: "Wankuuuba" },
    { number: 432, english: "They chased me", sesotho: "Bankubiile" },
    { number: 433, english: "Your shirt has a hole", sesotho: "Skisawo sinali mboosho" },
    { number: 434, english: "Pay me", sesotho: "Mpateeele" },
    { number: 435, english: "I want something to apply", sesotho: "Khopela ntwe yawu chacha" },
    { number: 436, english: "I will open at home", sesotho: "Kow bula kwahae" },
    { number: 437, english: "Who teaches you?", sesotho: "Ke mang awu teaching?" },
    { number: 438, english: "I'm rushing", sesotho: "Ki jjayiile" },
    { number: 439, english: "The girl is hot", sesotho: "Mara wababa" },
    { number: 440, english: "I can't find it", sesotho: "Akiyi ikriiyi" },
    { number: 441, english: "Look after your things", sesotho: "Tlokemmelang dilo tsawo" },
    { number: 442, english: "They borrowed it for me", sesotho: "Bankadimetsi yona" },
    { number: 443, english: "We are chasing you", sesotho: "Rawakuuba" },
    { number: 444, english: "Don't hurt yourself", sesotho: "Usa tti khoobaaza" },
    { number: 445, english: "By your house is not far", sesotho: "Kwenu asiko khuule" }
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
    
    // Apply search filter
    if (searchTerm) {
      sortablePhrases = sortablePhrases.filter(phrase => 
        phrase.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
        phrase.sesotho.toLowerCase().includes(searchTerm.toLowerCase()) ||
        phrase.number.toString().includes(searchTerm)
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
                    placeholder="Search by number, English or Sesotho phrases..."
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
                      <tr key={index} className="border-b border-gray-200 hover:bg-orange-50 transition-colors">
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

export default SesothoFlashcards;