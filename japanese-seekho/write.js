/* Japanese Seekho — Write section, complete alphabet, more kanji.
   Stroke-order paths are hand-drawn simplified data in a 109x109 box,
   embedded here so the app needs no outside link. */
const DAKUTEN=[
["が","ga","ग"],["ぎ","gi","गि"],["ぐ","gu","गु"],["げ","ge","गे"],["ご","go","गो"],
["ざ","za","ज़"],["じ","ji","जि"],["ず","zu","ज़ु"],["ぜ","ze","ज़े"],["ぞ","zo","ज़ो"],
["だ","da","द"],["ぢ","ji","जि"],["づ","zu","ज़ु"],["で","de","दे"],["ど","do","दो"],
["ば","ba","ब"],["び","bi","बि"],["ぶ","bu","बु"],["べ","be","बे"],["ぼ","bo","बो"],
["ぱ","pa","प"],["ぴ","pi","पि"],["ぷ","pu","पु"],["ぺ","pe","पे"],["ぽ","po","पो"],
["ガ","ga","ग"],["ギ","gi","गि"],["グ","gu","गु"],["ゲ","ge","गे"],["ゴ","go","गो"],
["ザ","za","ज़"],["ジ","ji","जि"],["ズ","zu","ज़ु"],["ゼ","ze","ज़े"],["ゾ","zo","ज़ो"],
["ダ","da","द"],["ヂ","ji","जि"],["ヅ","zu","ज़ु"],["デ","de","दे"],["ド","do","दो"],
["バ","ba","ब"],["ビ","bi","बि"],["ブ","bu","बु"],["ベ","be","बे"],["ボ","bo","बो"],
["パ","pa","प"],["ピ","pi","पि"],["プ","pu","पु"],["ペ","pe","पे"],["ポ","po","पो"]];
const YOON=[
["きゃ","kya","क्या"],["きゅ","kyu","क्यु"],["きょ","kyo","क्यो"],
["しゃ","sha","शा"],["しゅ","shu","शु"],["しょ","sho","शो"],
["ちゃ","cha","चा"],["ちゅ","chu","चु"],["ちょ","cho","चो"],
["にゃ","nya","न्या"],["にゅ","nyu","न्यु"],["にょ","nyo","न्यो"],
["ひゃ","hya","ह्या"],["ひゅ","hyu","ह्यु"],["ひょ","hyo","ह्यो"],
["みゃ","mya","म्या"],["みゅ","myu","म्यु"],["みょ","myo","म्यो"],
["りゃ","rya","र्या"],["りゅ","ryu","र्यु"],["りょ","ryo","र्यो"],
["ぎゃ","gya","ग्या"],["ぎゅ","gyu","ग्यु"],["ぎょ","gyo","ग्यो"],
["じゃ","ja","जा"],["じゅ","ju","जु"],["じょ","jo","जो"],
["びゃ","bya","ब्या"],["びゅ","byu","ब्यु"],["びょ","byo","ब्यो"],
["ぴゃ","pya","प्या"],["ぴゅ","pyu","प्यु"],["ぴょ","pyo","प्यो"],
["キャ","kya","क्या"],["キュ","kyu","क्यु"],["キョ","kyo","क्यो"],
["シャ","sha","शा"],["シュ","shu","शु"],["ショ","sho","शो"],
["チャ","cha","चा"],["チュ","chu","चु"],["チョ","cho","चो"],
["ニャ","nya","न्या"],["ニュ","nyu","न्यु"],["ニョ","nyo","न्यो"],
["ヒャ","hya","ह्या"],["ヒュ","hyu","ह्यु"],["ヒョ","hyo","ह्यो"],
["ミャ","mya","म्या"],["ミュ","myu","म्यु"],["ミョ","myo","म्यो"],
["リャ","rya","र्या"],["リュ","ryu","र्यु"],["リョ","ryo","र्यो"],
["ギャ","gya","ग्या"],["ギュ","gyu","ग्यु"],["ギョ","gyo","ग्यो"],
["ジャ","ja","जा"],["ジュ","ju","जु"],["ジョ","jo","जो"],
["ビャ","bya","ब्या"],["ビュ","byu","ब्यु"],["ビョ","byo","ब्यो"],
["ピャ","pya","प्या"],["ピュ","pyu","प्यु"],["ピョ","pyo","प्यो"]];
/* [kanji, reading, meaning] — 64 basic signs */
const KANJI_ALL=[
["一","ichi","one"],["二","ni","two"],["三","san","three"],["四","yon / shi","four"],["五","go","five"],
["六","roku","six"],["七","nana / shichi","seven"],["八","hachi","eight"],["九","kyuu","nine"],["十","juu","ten"],
["百","hyaku","hundred"],["千","sen","thousand"],["万","man","ten thousand"],["円","en","yen, circle"],
["日","hi / nichi","sun, day"],["月","tsuki / getsu","moon, month"],["山","yama","mountain"],["川","kawa","river"],
["水","mizu","water"],["火","hi / ka","fire"],["木","ki","tree"],["人","hito","person"],["大","oo / dai","big"],
["小","chii / shou","small"],["上","ue","up, above"],["下","shita","down, below"],["中","naka","middle, inside"],
["左","hidari","left"],["右","migi","right"],["口","kuchi","mouth"],["目","me","eye"],["耳","mimi","ear"],
["手","te","hand"],["足","ashi","foot, leg"],["力","chikara","power"],["男","otoko","man"],["女","onna","woman"],
["子","ko","child"],["父","chichi","father"],["母","haha","mother"],["友","tomo","friend"],["天","ten","sky, heaven"],
["雨","ame","rain"],["電","den","electricity"],["車","kuruma","car"],["馬","uma","horse"],["魚","sakana","fish"],
["鳥","tori","bird"],["花","hana","flower"],["空","sora","sky"],["海","umi","sea"],["島","shima","island"],
["森","mori","forest"],["林","hayashi","woods"],["田","ta","rice field"],["本","hon","book"],["年","toshi","year"],
["時","toki / ji","time, hour"],["今","ima","now"],["前","mae","before, front"],["後","ato / ushiro","after, behind"],
["朝","asa","morning"],["夜","yoru","night"],["食","ta(beru)","eat, food"],["見","mi(ru)","see"],["言","i(u)","say, word"],
["話","hanashi","talk, story"],["行","i(ku)","go"],["来","ku(ru)","come"],["出","de(ru)","go out"],["入","hai(ru)","enter"],
["会","a(u)","meet"],["店","mise","shop"],["駅","eki","station"],["道","michi","road, way"],["国","kuni","country"],
["学","gaku","study"],["校","kou","school"],["先","saki","ahead, first"],["生","sei / i(kiru)","life, birth"]];
const WRITE_WORDS=[
["あさ","asa","morning"],["ねこ","neko","cat"],["いぬ","inu","dog"],["はな","hana","flower"],
["みず","mizu","water"],["やま","yama","mountain"],["ほん","hon","book"],["すし","sushi","sushi"],
["かさ","kasa","umbrella"],["て","te","hand"],["そら","sora","sky"],["うみ","umi","sea"],
["さかな","sakana","fish"],["とり","tori","bird"],["でんしゃ","densha","train"],["がっこう","gakkou","school"],
["びょういん","byouin","hospital"],["ありがとう","arigatou","thank you"]];
function extraGrid(id,data){const el=document.getElementById(id);if(!el)return;
data.forEach(([k,r,h])=>{const d=document.createElement('div');d.className='kana';
d.innerHTML='<span class="k">'+k+'</span><span class="r">'+r+'</span><span class="h">'+h+'</span><span class="speak mini" role="img" aria-label="Listen">'+SPEAKER_SVG+'</span>';
d.onclick=()=>{const b=d.querySelector('.speak');b.classList.add('pressed');setTimeout(()=>b.classList.remove('pressed'),180);speak(k,r,b)};
el.appendChild(d)})}
extraGrid('dakuten',DAKUTEN);extraGrid('yoon',YOON);
/* Kanji grid: poori 80 wali list se dobara banao */
(function(){const kg=document.getElementById('kanji');if(!kg)return;kg.innerHTML='';
const head=document.getElementById('kanjiHead');if(head)head.textContent='Kanji 漢字 — '+KANJI_ALL.length+' basic signs';
KANJI_ALL.forEach(([k,r,m])=>{const d=document.createElement('div');d.className='kana';
d.innerHTML='<span class="k">'+k+'</span><span class="r">'+r+'</span><span class="h">'+m+'</span><span class="speak mini" role="img" aria-label="Listen">'+SPEAKER_SVG+'</span>';
d.onclick=()=>{const b=d.querySelector('.speak');b.classList.add('pressed');setTimeout(()=>b.classList.remove('pressed'),180);speak(k,r.split(' / ')[0].replace(/\(.*\)/,''),b)};
kg.appendChild(d)})})();
/* Stroke order paths, 109x109 box. One string per stroke, in order. */
const STROKES={
/* Hiragana */
"あ":["M22,40 L86,34","M56,16 C52,42 50,68 42,94","M72,44 C90,36 96,54 82,68 C66,84 42,82 42,64 C42,50 64,46 78,58"],
"い":["M36,24 C30,50 30,76 40,94","M74,34 C82,52 80,74 68,90"],
"う":["M52,18 C56,24 58,30 56,36","M26,48 L84,44 C84,70 76,90 52,96 C36,100 26,92 28,82"],
"え":["M52,16 L78,34 L34,40","M28,62 L82,56 C64,70 44,84 30,96 L88,92"],
"お":["M20,42 L88,38","M54,16 C52,44 52,72 50,96","M70,52 C86,44 94,58 84,72 C74,86 56,84 58,70 C60,58 76,56 84,66"],
"か":["M28,36 C48,30 72,28 90,30 C74,48 56,68 40,96","M58,16 C56,44 54,74 50,96","M74,44 C84,52 88,62 86,74"],
"き":["M24,34 L84,28","M22,58 L86,52","M56,14 C54,44 52,76 44,96","M70,66 C88,60 94,76 82,88 C70,100 48,98 46,86"],
"く":["M82,22 L34,54 L84,90"],
"け":["M34,20 C32,46 32,74 34,96","M22,48 L88,42","M70,26 C58,50 58,78 78,94"],
"こ":["M28,36 L84,32","M28,80 C50,74 74,74 86,80"],
"さ":["M24,36 L86,30","M22,60 L88,54","M56,16 C54,44 52,74 42,96"],
"し":["M44,18 C40,48 44,78 62,90 C78,100 94,88 92,70"],
"す":["M24,42 L88,36","M56,18 C54,46 52,76 42,96"],
"せ":["M24,44 L88,40","M56,20 L54,88 C54,96 62,98 72,92","M78,30 C70,52 70,74 84,90"],
"そ":["M30,28 L82,24 L36,56 L84,50 C70,68 52,86 34,96"],
"た":["M24,34 L86,30","M54,16 C52,42 50,70 42,94","M30,62 L64,58","M72,52 C84,62 88,76 82,90"],
"ち":["M26,34 L84,30","M56,16 C50,40 40,62 28,78 C44,88 72,90 86,76 C98,64 90,48 74,48 C60,48 54,62 62,74"],
"つ":["M30,34 C58,24 88,34 90,56 C92,80 68,96 42,92"],
"て":["M26,36 C52,28 82,30 88,44 C92,66 74,88 48,94"],
"と":["M50,16 C46,44 44,74 46,96","M66,44 C84,40 92,56 82,70 C72,84 54,82 54,68 C54,56 70,54 78,62"],
"な":["M24,38 L86,34","M54,16 C52,42 50,70 44,94","M32,62 C44,54 58,56 62,68 C66,82 52,92 42,84 C34,77 40,66 50,66","M76,50 C88,60 92,76 86,92"],
"に":["M34,24 C30,48 30,74 36,94","M48,44 L86,40","M46,80 L88,76"],
"ぬ":["M28,34 C48,52 70,72 88,92","M74,24 C58,48 44,76 52,90 C60,102 82,98 86,82 C90,66 74,56 62,66 C52,74 56,88 68,88"],
"ね":["M36,18 C34,46 34,76 36,96","M36,52 C54,38 80,38 88,56 C96,76 80,94 62,90 C48,87 46,72 58,66 C68,61 78,68 78,80"],
"の":["M70,30 C50,44 34,64 38,82 C42,98 66,100 80,86 C94,72 88,48 70,42 C56,37 46,50 54,60"],
"は":["M34,18 C32,46 32,76 34,96","M24,46 L88,42","M70,28 C58,52 58,80 76,94 C88,84 90,66 78,60 C66,54 56,64 62,76"],
"ひ":["M30,30 C46,52 66,66 84,62 C96,59 96,42 84,38 C70,33 58,48 66,62 C74,76 92,80 94,92"],
"ふ":["M54,16 C58,24 58,32 54,38","M30,48 C42,40 56,42 62,52","M82,44 C72,58 62,72 58,90","M40,66 C30,78 24,88 22,96"],
"へ":["M26,74 L56,34 L88,72"],
"ほ":["M32,18 C30,46 30,76 32,96","M22,40 L88,36","M22,64 L88,60","M68,24 C56,48 56,76 74,92 C86,82 88,64 76,58 C64,52 54,62 60,74"],
"ま":["M24,34 L86,30","M22,58 L88,54","M56,16 C54,42 52,70 44,92 C60,98 82,92 86,76 C90,60 74,52 62,62 C52,70 56,84 68,84"],
"み":["M30,26 C52,44 76,60 90,82","M78,24 C60,44 44,70 50,86 C56,100 78,98 84,84 C90,70 76,58 64,66 C54,72 58,86 70,86"],
"む":["M24,40 L88,36","M56,16 C54,44 52,74 44,96","M72,52 C88,46 94,62 84,74 C74,86 58,84 60,72 C62,62 76,60 82,68"],
"め":["M28,30 C48,50 72,74 90,94","M76,24 C58,48 44,76 52,90 C60,102 82,98 86,82 C90,66 74,56 62,66 C52,74 56,88 68,88"],
"も":["M24,34 L86,30","M22,58 L88,54","M56,16 C54,46 52,78 44,96"],
"や":["M24,40 L88,36","M56,16 C54,44 52,74 44,96","M74,50 C86,60 90,76 84,90"],
"ゆ":["M54,16 C52,44 50,74 46,96","M30,48 C50,38 78,40 86,56 C94,74 78,90 60,86 C46,83 42,68 54,62 C64,57 74,64 74,76"],
"よ":["M26,38 L84,34","M56,16 C54,44 52,74 46,96"],
"ら":["M52,16 C56,24 56,32 52,38","M30,52 C54,42 84,46 88,62 C92,80 72,94 48,92"],
"り":["M38,20 C36,48 36,76 40,96","M72,20 C70,48 72,78 84,94"],
"る":["M30,32 L84,28 L40,58 C58,52 82,56 86,70 C90,86 72,98 54,94 C40,91 38,78 50,74"],
"れ":["M36,18 C34,46 34,76 36,96","M36,50 C56,38 82,40 88,58 C94,76 78,92 62,88 C50,85 48,72 58,66"],
"ろ":["M30,32 L84,28 L40,58 C58,52 82,56 86,70 C90,86 72,98 54,94"],
"わ":["M34,18 C32,46 32,76 34,96","M24,44 L88,40 C84,66 72,86 52,94 C66,82 84,80 90,66"],
"を":["M24,34 L86,30","M22,58 L88,54","M56,16 C54,42 52,70 44,94"],
"ん":["M34,30 C32,56 36,82 52,90 C68,98 90,84 90,64 C90,48 76,42 66,52"],
/* Katakana */
"ア":["M24,34 L88,30 C72,50 54,72 38,94","M58,30 C56,52 52,76 44,94"],
"イ":["M62,20 C50,40 36,60 22,78","M62,20 C60,48 60,76 62,96"],
"ウ":["M54,14 L54,30","M24,44 L88,40","M56,44 C54,66 50,84 40,96"],
"エ":["M28,28 L84,28","M56,28 L56,80","M24,84 L88,84"],
"オ":["M20,42 L90,38","M54,16 C52,46 50,76 44,96","M70,52 C80,62 86,74 88,88"],
"カ":["M26,36 C48,30 72,28 90,30 C74,50 56,72 40,96","M58,16 C56,46 54,76 50,96"],
"キ":["M24,34 L86,30","M22,60 L88,56","M56,14 C54,44 52,76 44,96"],
"ク":["M78,20 C62,36 44,50 26,60","M40,44 L88,40 C84,66 72,86 52,96"],
"ケ":["M30,24 C44,40 60,54 78,64","M24,52 L88,48","M60,30 C56,54 50,78 40,96"],
"コ":["M28,32 L86,32 L86,58","M28,84 L88,84"],
"サ":["M24,36 L88,32","M22,62 L88,58","M56,16 C54,46 52,76 44,96"],
"シ":["M30,30 C36,38 40,46 42,54","M26,62 C34,68 40,76 42,84","M34,94 C56,84 78,62 90,34"],
"ス":["M24,34 L88,30 C72,52 54,74 38,96","M62,52 C74,64 84,78 90,92"],
"セ":["M24,44 L88,40","M56,20 L54,88 C54,96 64,98 76,92"],
"ソ":["M34,26 C42,34 48,42 52,50","M78,24 C66,52 50,78 32,96"],
"タ":["M30,26 C52,22 76,24 88,32 C76,48 60,64 44,80","M44,52 L84,48","M60,66 C70,76 78,86 84,96"],
"チ":["M24,34 L88,30","M56,16 C54,40 50,64 40,84","M30,66 C52,58 76,60 88,70"],
"ツ":["M28,28 C34,36 38,44 40,52","M54,24 C58,32 60,40 61,48","M82,22 C78,52 64,80 42,96"],
"テ":["M24,30 L88,26","M26,56 L86,52","M56,56 C54,72 50,86 42,96"],
"ト":["M54,16 C52,44 50,74 46,96","M54,48 L86,44"],
"ナ":["M22,44 L90,40","M56,18 C54,48 50,78 40,96"],
"ニ":["M30,36 L84,32","M26,82 L88,78"],
"ヌ":["M28,30 C50,50 72,74 90,96","M78,28 C62,52 48,78 56,90 C64,100 84,94 86,80"],
"ネ":["M54,14 L54,30","M24,46 L88,42","M44,58 C36,72 28,84 20,94","M68,58 C76,72 84,84 92,94"],
"ノ":["M78,20 C64,48 48,76 30,96"],
"ハ":["M42,24 C38,50 32,76 22,96","M70,24 C74,50 82,76 92,96"],
"ヒ":["M34,24 C32,48 32,72 36,90 L88,86","M36,56 L80,52"],
"フ":["M28,28 L86,28 C84,54 74,80 52,96"],
"ヘ":["M26,76 L56,32 L88,74"],
"ホ":["M22,42 L90,38","M56,16 C54,46 52,76 48,96","M44,62 C36,76 28,88 20,96","M68,62 C76,76 84,88 92,96"],
"マ":["M26,30 L86,30 L44,66","M44,66 L88,62"],
"ミ":["M28,32 L84,28","M26,58 L86,54","M28,84 L88,80"],
"ム":["M56,20 L28,78 L90,74","M56,48 C52,66 48,82 42,96"],
"メ":["M30,26 C50,48 72,72 90,94","M82,26 C64,50 46,76 30,94"],
"モ":["M26,30 L86,28","M24,56 L88,52","M56,56 C54,72 50,86 42,96"],
"ヤ":["M24,42 L88,38","M56,18 C54,46 52,76 44,96"],
"ユ":["M30,34 L84,34 L84,60","M26,86 L88,82"],
"ヨ":["M30,28 L84,28 L84,54 L32,58","M30,84 L88,82"],
"ラ":["M28,32 L86,28","M30,60 C54,52 80,54 88,66 C94,80 80,94 58,94"],
"リ":["M38,20 C36,48 36,76 40,96","M72,20 C70,48 72,78 84,94"],
"ル":["M40,22 C38,50 36,78 30,96","M72,22 C72,52 78,80 92,94"],
"レ":["M40,20 C38,52 44,82 66,92 C80,98 92,90 94,76"],
"ロ":["M32,30 L82,30 L82,82","M32,30 L32,84 L84,84"],
"ワ":["M28,28 L86,28 C84,56 74,82 52,96","M56,28 C54,48 50,68 42,84"],
"ヲ":["M24,32 L88,28","M22,58 L88,54","M56,58 C54,72 50,86 42,96"],
"ン":["M32,30 C38,38 42,46 44,54","M36,92 C58,80 80,56 90,28"]};
Object.assign(STROKES,{
"一":["M20,54 L90,54"],
"二":["M28,36 L84,36","M20,76 L92,76"],
"三":["M26,30 L86,30","M32,54 L80,54","M20,80 L92,80"],
"四":["M34,18 L32,88","M34,20 L82,20 L80,88","M48,44 C44,60 42,72 44,84","M66,40 C64,56 64,72 68,84","M40,70 L76,68"],
"五":["M26,28 L86,28","M56,28 L54,56","M30,56 L82,54 L80,84 L28,84"],
"六":["M54,14 L56,28","M24,44 L88,42","M50,56 C40,70 30,84 20,96","M62,56 C72,70 82,84 92,96"],
"七":["M24,36 L88,34","M60,20 C58,48 54,76 44,94"],
"八":["M48,28 C40,52 30,76 18,96","M64,28 C72,52 82,76 94,96"],
"九":["M34,36 C52,28 74,30 86,40 C70,54 52,70 38,88","M56,22 C54,50 54,80 58,94 C66,90 76,84 84,76"],
"十":["M20,48 L92,48","M56,18 L56,94"],
"百":["M24,30 L88,30","M56,30 C54,44 52,54 48,62","M36,62 L78,62 L78,90 L36,90 L36,62","M36,76 L78,76"],
"千":["M66,16 C52,30 38,42 24,52","M24,44 L88,42","M56,44 L56,94"],
"万":["M22,32 L90,32","M56,32 C54,52 50,70 42,86","M70,48 C80,60 88,72 92,86"],
"円":["M36,22 L34,90","M36,24 L78,24 L76,90","M42,56 L72,54","M28,90 L86,90"],
"日":["M36,20 L34,90","M36,22 L78,22 L76,90","M36,56 L77,54","M30,90 L84,90"],
"月":["M48,16 C40,42 36,70 38,94","M48,18 L80,24 L76,90 L38,92","M46,54 L78,52","M44,76 L77,74"],
"山":["M56,16 L56,78","M30,44 L30,86 L84,86 L84,44","M24,88 L90,88"],
"川":["M36,22 C34,48 34,74 36,94","M56,18 C55,46 55,74 56,94","M78,22 C77,48 77,74 78,94"],
"水":["M56,14 L56,94","M48,34 C38,46 28,56 18,66","M48,60 C40,74 32,86 22,96","M64,34 C74,46 84,56 94,66","M64,60 C72,74 80,86 90,96"],
"火":["M40,30 C36,40 32,48 26,56","M72,30 C76,40 80,48 86,56","M56,18 C54,44 52,70 46,94","M60,44 C72,62 84,80 94,94"],
"木":["M20,44 L92,44","M56,16 L56,94","M52,56 C42,70 30,84 18,96","M60,56 C70,70 82,84 94,96"],
"人":["M56,16 C46,44 34,72 20,94","M56,40 C68,60 82,80 94,94"],
"大":["M20,48 L92,48","M56,16 C52,46 44,74 30,94","M56,52 C68,68 82,84 94,94"],
"小":["M56,16 L56,88","M44,48 C36,60 28,72 18,84","M68,48 C76,60 84,72 94,84"],
"上":["M54,18 L54,72","M32,44 L82,42","M22,84 L90,84"],
"下":["M22,28 L90,28","M54,28 L54,84","M42,62 C36,72 30,80 24,88"],
"中":["M36,34 L78,34 L78,74 L36,74 L36,34","M56,16 L56,94"],
"左":["M66,16 C52,30 38,42 24,52","M28,46 L86,44","M54,46 L54,72","M34,72 L80,72 L80,90 L34,90 L34,72"],
"右":["M66,16 C52,30 38,42 24,52","M54,36 L54,62","M34,62 L80,62 L80,90 L34,90 L34,62"],
"口":["M36,34 L36,82","M36,36 L78,36 L78,82","M32,84 L84,84"],
"目":["M36,18 L34,92","M36,20 L78,20 L76,92","M36,44 L77,42","M36,68 L77,66","M30,92 L84,92"],
"耳":["M26,28 L86,26","M40,26 L38,88","M38,50 L76,48","M38,70 L76,68","M24,90 L90,88"],
"手":["M66,16 C52,30 38,42 24,52","M26,44 L86,42","M24,66 L88,64","M56,36 C54,58 52,80 48,94 C58,92 68,86 76,78"],
"足":["M36,20 L36,52 L78,52 L78,20","M36,36 L78,34","M56,52 C54,66 50,78 42,90","M62,64 C72,74 82,84 90,92"],
"力":["M28,36 L84,32 C80,58 70,80 52,94","M56,20 C54,48 54,78 58,94"],
"男":["M36,16 L34,54","M36,18 L78,18 L76,54","M35,36 L77,34","M30,54 L84,54","M56,54 C50,70 42,84 30,96","M56,64 C68,76 82,88 92,96"],
"女":["M56,20 C46,44 34,70 20,92","M56,44 C68,62 82,80 94,92","M22,62 L90,58"],
"子":["M56,18 C54,40 52,62 50,80","M28,52 C46,44 68,44 86,52","M24,86 L90,84"],
"父":["M56,16 C50,30 42,42 32,52","M62,22 C70,34 80,44 90,52","M48,48 C40,66 30,84 18,96","M62,48 C72,66 84,82 94,94"],
"母":["M36,24 L34,88","M36,26 L78,26 L76,88","M36,56 L77,54","M30,88 L84,88","M56,40 L58,52"],
"友":["M66,16 C52,30 38,42 24,52","M28,46 L86,44","M50,56 C40,70 30,84 20,96","M60,56 C72,70 84,84 92,96"],
"天":["M24,34 L88,32","M20,58 L92,56","M56,58 C46,72 34,86 22,96","M56,64 C68,76 82,88 92,96"],
"雨":["M22,28 L90,28","M56,28 L56,48","M34,48 L34,90","M34,50 L78,50 L78,90","M46,64 L48,74","M66,64 L68,74","M46,80 L48,88","M66,80 L68,88"],
"電":["M22,24 L90,24","M56,24 L56,40","M34,40 L34,64","M34,42 L78,42 L78,64","M46,52 L48,60","M66,52 L68,60","M34,72 L80,72 L78,90 L32,90","M32,82 L79,82"],
"車":["M24,34 L88,32","M34,52 L78,52 L78,78 L34,78 L34,52","M20,88 L92,88","M56,16 L56,94"],
"馬":["M24,28 L88,26","M40,26 L38,62","M38,44 L76,42","M38,62 L84,60","M52,62 C50,74 48,84 44,94","M66,68 L68,80","M80,68 L82,80","M24,92 L90,90"],
"魚":["M56,14 C46,28 36,40 26,50","M34,44 L80,42 L80,62 L34,62 L34,44","M34,53 L80,51","M30,74 L84,72","M44,84 L46,92","M58,84 L60,92","M72,84 L74,92"],
"鳥":["M56,14 C46,28 36,40 26,50","M38,42 L78,42 L78,62 L38,62","M38,52 L78,50","M34,74 L84,72","M46,84 L48,92","M60,84 L62,92","M74,84 L76,92"],
"花":["M24,36 L88,34","M44,20 C42,32 40,42 36,52","M68,20 C70,32 72,42 76,52","M56,48 C50,62 42,76 32,90","M56,56 C66,68 78,80 88,90"],
"空":["M56,14 L58,26","M28,40 L84,38","M44,26 C40,34 36,40 32,46","M68,26 C72,34 76,40 80,46","M34,62 L78,62 L78,88 L34,88 L34,62","M34,75 L78,73"],
"海":["M30,24 C34,32 36,40 36,48","M24,58 C34,64 42,72 48,82","M28,84 C36,90 44,94 52,96","M66,16 C54,30 44,42 36,52","M44,52 L86,50","M64,50 L62,90","M48,68 L82,66","M46,84 L84,82"],
"島":["M56,14 C46,28 36,40 26,50","M38,42 L78,42 L78,60 L38,60","M38,51 L78,49","M34,72 L84,70","M30,88 L88,86"],
"森":["M20,36 L92,36","M56,14 L56,52","M50,42 C42,50 34,58 26,64","M62,42 C70,50 78,58 86,64","M28,72 L56,72","M40,60 L40,92","M36,78 C30,84 24,90 18,94","M44,78 C50,84 56,90 62,94","M64,72 L92,72","M78,60 L78,92","M74,78 C68,84 62,90 56,94","M82,78 C88,84 94,90 98,94"],
"林":["M18,44 L52,44","M35,20 L35,92","M31,56 C25,68 18,80 10,92","M39,56 C45,68 52,80 60,92","M58,44 L96,44","M77,20 L77,92","M73,56 C67,68 60,80 52,92","M81,56 C87,68 94,80 102,92"],
"田":["M36,24 L34,88","M36,26 L78,26 L76,88","M36,56 L77,54","M56,26 L56,88","M30,88 L84,88"],
"本":["M20,44 L92,44","M56,16 L56,94","M52,56 C42,70 30,84 18,96","M60,56 C70,70 82,84 94,96","M40,76 L74,74"],
"年":["M66,14 C52,28 38,40 24,50","M26,44 L88,42","M24,66 L90,64","M56,36 C54,58 52,80 48,94"],
"時":["M34,20 L32,88","M34,22 L66,22 L64,88","M33,44 L65,42","M33,66 L65,64","M28,88 L70,88","M84,30 L84,52 L96,52","M72,66 L98,64","M85,52 L85,92"],
"今":["M56,14 C44,30 32,44 20,56","M56,22 C68,36 80,46 92,54","M36,64 L76,64 L76,88 L36,88 L36,64"],
"前":["M42,16 C40,26 38,34 34,42","M70,16 C72,26 74,34 78,42","M26,48 L86,46","M56,48 L56,64","M36,64 L76,64 L76,90 L36,90 L36,64"],
"後":["M42,18 C38,28 34,36 28,44","M36,40 C32,52 28,64 24,76","M40,64 C36,76 32,86 26,94","M66,16 C54,28 44,38 36,46","M48,52 L88,50","M64,52 C58,64 50,76 40,88","M68,64 C78,74 88,84 94,92"],
"朝":["M30,24 L30,52 L58,52 L58,24","M30,38 L58,36","M44,52 C42,66 38,78 32,90","M72,18 C64,32 58,44 54,56","M56,62 L90,60","M72,62 C70,74 66,86 60,96","M78,72 C84,80 90,88 94,94"],
"夜":["M56,12 L58,24","M26,38 L88,36","M44,24 C40,32 36,38 32,44","M70,24 C74,32 78,38 82,44","M56,44 C50,60 42,76 32,92","M60,56 C70,68 82,80 90,92"],
"食":["M56,14 C44,28 32,42 20,54","M56,22 C68,34 80,44 92,52","M34,62 L78,62 L78,88 L34,88 L34,62","M34,75 L78,73"],
"見":["M36,18 L34,58","M36,20 L76,20 L74,58","M35,38 L75,36","M30,58 L82,58","M50,58 C42,72 32,84 20,96","M62,64 C72,76 84,86 92,94"],
"言":["M54,14 L56,26","M24,40 L88,38","M34,56 L78,56 L78,86 L34,86 L34,56","M34,71 L78,69"],
"話":["M40,14 L42,26","M22,38 L62,36","M32,52 L54,52 L54,80 L32,80 L32,52","M66,30 C76,26 86,28 92,36 C82,48 72,60 64,74","M64,74 L94,72"],
"行":["M42,18 C38,30 34,40 28,50","M36,44 C32,58 28,72 24,86","M44,34 L88,32","M44,62 L90,60"],
"来":["M22,40 L90,38","M56,16 L56,94","M50,52 C40,66 30,80 18,94","M62,52 C72,66 84,80 94,94"],
"出":["M56,14 L56,52","M36,36 L76,36 L76,58 L36,58 L36,36","M28,74 L84,74 L84,92 L28,92 L28,74"],
"入":["M56,16 C46,44 34,72 20,94","M56,40 C68,60 82,80 94,94"],
"会":["M56,14 C44,30 32,44 20,56","M56,22 C68,36 80,46 92,54","M30,66 L82,64","M36,82 L78,82 L78,94 L36,94 L36,82"],
"店":["M56,12 L58,24","M24,38 L90,36","M40,38 C38,58 36,78 32,94","M50,56 L82,56 L82,84 L50,84 L50,56"],
"駅":["M28,22 L28,62 L58,62 L58,22","M28,36 L58,34","M28,50 L58,48","M22,76 L64,74","M78,24 C70,38 64,50 60,62","M64,62 L96,60","M80,62 C78,74 74,86 68,96","M84,74 C90,82 94,88 98,94"],
"道":["M56,14 L58,26","M34,40 L80,38 L78,62 L36,62 L36,40","M36,51 L79,49","M30,76 C44,70 62,72 76,80","M24,88 C48,84 74,86 92,92"],
"国":["M34,20 L32,90","M34,22 L80,22 L78,90","M48,44 L68,44 L68,68 L48,68 L48,44","M28,90 L86,90"],
"学":["M40,18 C44,26 46,34 46,42","M72,18 C68,26 66,34 66,42","M56,26 L56,44","M26,52 L86,50","M56,52 C54,68 52,82 48,94"],
"校":["M18,44 L52,44","M35,20 L35,92","M31,56 C25,68 18,80 10,92","M39,56 C45,68 52,80 60,92","M78,16 C70,30 64,42 60,54","M62,54 L96,52","M78,54 C72,68 64,82 54,94","M82,66 C88,76 94,86 98,94"],
"先":["M66,16 C52,30 38,42 24,52","M28,48 L86,46","M54,48 L54,70","M34,72 L80,72 L80,90 L34,90 L34,72"],
"生":["M66,16 C52,30 38,42 24,52","M26,48 L88,46","M24,72 L90,70","M56,36 C54,58 52,80 48,94"]});
/* Dakuten / handakuten: base letter + two small lines ya chhota gola */
const DAKU_BASE={"が":"か","ぎ":"き","ぐ":"く","げ":"け","ご":"こ","ざ":"さ","じ":"し","ず":"す","ぜ":"せ","ぞ":"そ","だ":"た","ぢ":"ち","づ":"つ","で":"て","ど":"と","ば":"は","び":"ひ","ぶ":"ふ","べ":"へ","ぼ":"ほ","ガ":"カ","ギ":"キ","グ":"ク","ゲ":"ケ","ゴ":"コ","ザ":"サ","ジ":"シ","ズ":"ス","ゼ":"セ","ゾ":"ソ","ダ":"タ","ヂ":"チ","ヅ":"ツ","デ":"テ","ド":"ト","バ":"ハ","ビ":"ヒ","ブ":"フ","ベ":"ヘ","ボ":"ホ"};
const HAN_BASE={"ぱ":"は","ぴ":"ひ","ぷ":"ふ","ぺ":"へ","ぽ":"ほ","パ":"ハ","ピ":"ヒ","プ":"フ","ペ":"ヘ","ポ":"ホ"};
Object.keys(DAKU_BASE).forEach(k=>{STROKES[k]=STROKES[DAKU_BASE[k]].concat(["M84,14 L94,24","M94,12 L104,22"])});
Object.keys(HAN_BASE).forEach(k=>{STROKES[k]=STROKES[HAN_BASE[k]].concat(["M94,10 C102,10 106,16 102,22 C98,28 90,26 90,18 C90,12 94,10 94,10"])});
/* ---------- Write section ---------- */
const WRITE_CATS=[
{id:'hiragana',label:'Hiragana',items:HIRAGANA.concat(DAKUTEN.filter(x=>/[ぁ-ん]/.test(x[0]))).concat(YOON.filter(x=>/[ぁ-ん]/.test(x[0])))},
{id:'katakana',label:'Katakana',items:KATAKANA.concat(DAKUTEN.filter(x=>/[ァ-ン]/.test(x[0]))).concat(YOON.filter(x=>/[ァ-ン]/.test(x[0])))},
{id:'kanji',label:'Kanji',items:KANJI_ALL},
{id:'words',label:'Words',items:WRITE_WORDS}];
let writeCat=WRITE_CATS[0],writeItem=HIRAGANA[5],stepShown=0,animTimers=[];
function strokesFor(text){
  const chars=[...text];const out=[];
  chars.forEach((ch,i)=>{
    const paths=STROKES[ch]||[];
    const w=109/chars.length;
    let scale=w/109,tx=i*w,ty=0;
    if('ゃゅょャュョ'.includes(ch)){scale*=.62;tx+=w*.34;ty=109*(1-.62)}
    paths.forEach(p=>out.push({d:p,transform:'translate('+tx+','+ty+') scale('+scale+')'}));
  });
  return out;
}
function renderWriteCats(){const el=document.getElementById('writeCats');el.innerHTML='';
WRITE_CATS.forEach(c=>{const b=document.createElement('button');b.className='chip'+(c===writeCat?' active':'');b.textContent=c.label;
b.onclick=()=>{writeCat=c;writeItem=c.items[0];renderWriteCats();renderWritePick();selectWrite(writeItem,false)};el.appendChild(b)})}
function renderWritePick(){const el=document.getElementById('writePick');el.innerHTML='';
writeCat.items.forEach(item=>{const d=document.createElement('div');d.className='pick'+(item===writeItem?' sel':'');
d.innerHTML='<span class="k">'+item[0]+'</span><span class="r">'+item[1]+'</span>';
d.onclick=()=>{writeItem=item;renderWritePick();showModeChoice(item)};el.appendChild(d)})}
function openWritePage(){const pg=document.getElementById('writePage');if(pg)pg.classList.add('open');
setTimeout(()=>{sizeCanvas();playStrokes()},60)}
function closeWritePage(){const pg=document.getElementById('writePage');if(pg)pg.classList.remove('open');clearAnim()}
document.getElementById('writeBack').onclick=closeWritePage;
/* Two ways to write, user chooses after tapping a letter:
   'trace' = light guide letter on the board, write over it (overlay);
   'blank' = blank board, write from memory. Switchable any time. */
let writeMode='blank';
function setWriteMode(mode){
  writeMode=mode;
  document.getElementById('writePage').classList.toggle('trace',mode==='trace');
  document.getElementById('modeTrace').classList.toggle('active',mode==='trace');
  document.getElementById('modeBlank').classList.toggle('active',mode==='blank');
}
function buildGuide(){
  const g=document.getElementById('guideSvg');if(!g)return;
  g.innerHTML=strokesFor(writeItem[0]).map(s=>'<path d="'+s.d+'" transform="'+s.transform+'"/>').join('');
}
let pendingItem=null;
function showModeChoice(item){
  pendingItem=item;
  document.getElementById('modeChar').textContent=item[0];
  document.getElementById('modeTitle').textContent='How do you want to write '+item[1]+'?';
  document.getElementById('modeSheet').classList.add('open');
}
function chooseMode(mode){
  document.getElementById('modeSheet').classList.remove('open');
  setWriteMode(mode);
  if(pendingItem)selectWrite(pendingItem,true);
  pendingItem=null;
}
document.getElementById('optTrace').onclick=()=>chooseMode('trace');
document.getElementById('optBlank').onclick=()=>chooseMode('blank');
document.getElementById('optCancel').onclick=()=>{document.getElementById('modeSheet').classList.remove('open');pendingItem=null};
document.getElementById('modeSheet').addEventListener('click',e=>{if(e.target.id==='modeSheet'){e.target.classList.remove('open');pendingItem=null}});
document.getElementById('modeTrace').onclick=()=>setWriteMode('trace');
document.getElementById('modeBlank').onclick=()=>setWriteMode('blank');
function selectWrite(item,open){
  document.getElementById('writeChar').textContent=item[0];
  document.getElementById('writeRomaji').textContent=item[1];
  document.getElementById('writeMeaning').textContent=
    writeCat.id==='kanji' ? 'Meaning: '+item[2] :
    writeCat.id==='words' ? 'Meaning: '+item[2] :
    'Hindi sound: '+item[2];
  document.getElementById('writeSpeak').innerHTML=speakBtn(item[0],item[1].split(' / ')[0].replace(/\(.*\)/,''));
  resetCheck();buildGuide();
  if(open){if(canvasReady){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);ctx.restore()}undoStack.length=0;openWritePage()}
  const n=strokesFor(item[0]).length;
  document.getElementById('strokeCount').textContent=n+' strokes — watch line by line';
  playStrokes();
}
function buildStrokeSvg(){
  const svg=document.getElementById('strokeSvg');const strokes=strokesFor(writeItem[0]);
  let html='';
  strokes.forEach(s=>{html+='<path class="ghost" d="'+s.d+'" transform="'+s.transform+'"/>'});
  strokes.forEach((s,i)=>{html+='<path class="ink" data-i="'+i+'" d="'+s.d+'" transform="'+s.transform+'" style="visibility:hidden"/>'});
  svg.innerHTML=html;
  const inks=[...svg.querySelectorAll('.ink')];
  inks.forEach((p,i)=>{const pt=p.getPointAtLength(0);const t=document.createElementNS('http://www.w3.org/2000/svg','text');
    const m=/translate\(([\d.]+),([\d.]+)\) scale\(([\d.]+)\)/.exec(strokes[i].transform)||[0,0,0,1];
    const nx=+m[1]+pt.x*(+m[3]),ny=+m[2]+pt.y*(+m[3]);
    t.setAttribute('x',Math.max(2,Math.min(100,nx+3)));t.setAttribute('y',Math.max(10,Math.min(106,ny-3)));t.textContent=i+1;
    t.style.visibility='hidden';t.dataset.i=i;svg.appendChild(t)});
  return inks;
}
function clearAnim(){animTimers.forEach(clearTimeout);animTimers=[]}
function playStrokes(){
  clearAnim();stepShown=0;
  const svg=document.getElementById('strokeSvg');const inks=buildStrokeSvg();
  const nums=[...svg.querySelectorAll('text')];
  let delay=250;
  inks.forEach((p,i)=>{
    const len=p.getTotalLength();
    animTimers.push(setTimeout(()=>{
      p.style.visibility='visible';if(nums[i])nums[i].style.visibility='visible';
      p.style.strokeDasharray=len;p.style.strokeDashoffset=len;
      p.animate([{strokeDashoffset:len},{strokeDashoffset:0}],{duration:Math.max(350,len*4),easing:'ease-in-out',fill:'forwards'});
    },delay));
    delay+=Math.max(350,len*4)+260;
  });
  stepShown=inks.length;
}
function stepStroke(){
  const svg=document.getElementById('strokeSvg');
  let inks=[...svg.querySelectorAll('.ink')];
  if(stepShown>=inks.length){inks=buildStrokeSvg();stepShown=0}
  const nums=[...svg.querySelectorAll('text')];
  const p=inks[stepShown];if(!p)return;
  const len=p.getTotalLength();
  p.style.visibility='visible';if(nums[stepShown])nums[stepShown].style.visibility='visible';
  p.style.strokeDasharray=len;p.style.strokeDashoffset=len;
  p.animate([{strokeDashoffset:len},{strokeDashoffset:0}],{duration:Math.max(350,len*4),easing:'ease-in-out',fill:'forwards'});
  stepShown++;
}
document.getElementById('replayBtn').onclick=playStrokes;
document.getElementById('stepBtn').onclick=()=>{clearAnim();stepStroke()};
/* Drawing board */
const canvas=document.getElementById('drawCanvas'),ctx=canvas.getContext('2d');
let tool='pen',brushColor='#222222',drawing=false,lastPt=null,canvasReady=false;const undoStack=[];
function sizeCanvas(){
  const wrap=document.getElementById('canvasWrap');const r=wrap.getBoundingClientRect();
  if(r.width<10)return;
  const dpr=window.devicePixelRatio||1;
  const keep=canvasReady?canvas.toDataURL():null;
  canvas.width=r.width*dpr;canvas.height=r.height*dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.lineCap='round';ctx.lineJoin='round';
  if(keep){const img=new Image();img.onload=()=>ctx.drawImage(img,0,0,r.width,r.height);img.src=keep}
  canvasReady=true;
}
function ptOf(e){const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
canvas.addEventListener('pointerdown',e=>{e.preventDefault();canvas.setPointerCapture(e.pointerId);
undoStack.push(canvas.toDataURL());if(undoStack.length>25)undoStack.shift();resetCheck();
drawing=true;lastPt=ptOf(e);drawTo(lastPt)});
canvas.addEventListener('pointermove',e=>{if(!drawing)return;e.preventDefault();const p=ptOf(e);drawTo(p);lastPt=p});
['pointerup','pointercancel'].forEach(ev=>canvas.addEventListener(ev,()=>{drawing=false;lastPt=null}));
function drawTo(p){
  const size=+document.getElementById('brush').value;
  ctx.globalCompositeOperation=tool==='eraser'?'destination-out':'source-over';
  ctx.strokeStyle=brushColor;
  ctx.globalAlpha=tool==='pencil'?.45:1;
  ctx.lineWidth=tool==='eraser'?size*2.2:size;
  ctx.beginPath();ctx.moveTo(lastPt.x,lastPt.y);ctx.lineTo(p.x,p.y);ctx.stroke();
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}
document.querySelectorAll('[data-tool]').forEach(b=>{b.onclick=()=>{tool=b.dataset.tool;
document.querySelectorAll('[data-tool]').forEach(x=>x.classList.toggle('active',x===b))}});
const COLORS=['#222222','#e63946','#1cb0f6','#58cc02','#ffc800','#ff9600','#ce82ff','#ff6b9d'];
const colorRow=document.getElementById('colors');
COLORS.forEach((c,i)=>{const b=document.createElement('button');b.className='swatch'+(i===0?' active':'');
b.style.background=c;b.setAttribute('aria-label','Colour '+c);
b.onclick=()=>{brushColor=c;if(tool==='eraser'){tool='pen';document.querySelectorAll('[data-tool]').forEach(x=>x.classList.toggle('active',x.dataset.tool==='pen'))}
colorRow.querySelectorAll('.swatch').forEach(x=>x.classList.remove('active'));b.classList.add('active')};
colorRow.appendChild(b)});
document.getElementById('clearBtn').onclick=()=>{undoStack.push(canvas.toDataURL());ctx.clearRect(0,0,canvas.width,canvas.height);resetCheck()};
document.getElementById('undoBtn').onclick=()=>{const prev=undoStack.pop();if(!prev)return;const r=canvas.getBoundingClientRect();
const img=new Image();img.onload=()=>{ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);ctx.restore();ctx.drawImage(img,0,0,r.width,r.height)};img.src=prev;resetCheck()};
document.querySelector('nav button[data-tab="write"]').addEventListener('click',()=>{closeWritePage()});
window.addEventListener('resize',()=>{if(document.getElementById('writePage').classList.contains('open'))sizeCanvas()});

/* ---------- Check: shape matching with percentage ---------- */
function resetCheck(){
  const w=document.getElementById('canvasWrap');if(w)w.classList.remove('good','bad');
  const r=document.getElementById('checkResult');if(r)r.className='check-result';
}
function maskFromCanvas(srcCanvas){
  const N=72,c=document.createElement('canvas');c.width=N;c.height=N;
  const x=c.getContext('2d');
  const sc=Math.min(N/srcCanvas.width,N/srcCanvas.height);
  const w=srcCanvas.width*sc,h=srcCanvas.height*sc;
  x.drawImage(srcCanvas,(N-w)/2,(N-h)/2,w,h);
  const d=x.getImageData(0,0,N,N).data;let m=new Uint8Array(N*N);
  for(let i=0;i<N*N;i++)m[i]=d[i*4+3]>28?1:0;
  return normalizeMask(m,N);
}
function targetMask(){
  const N=72,c=document.createElement('canvas');c.width=436;c.height=436;
  const x=c.getContext('2d');x.lineCap='round';x.lineJoin='round';x.strokeStyle='#000';x.lineWidth=14;
  x.scale(4,4);
  strokesFor(writeItem[0]).forEach(s=>{
    const m=/translate\(([\d.]+),([\d.]+)\) scale\(([\d.]+)\)/.exec(s.transform)||[0,0,0,1];
    x.save();x.translate(+m[1],+m[2]);x.scale(+m[3],+m[3]);x.lineWidth=14/(+m[3]);
    x.stroke(new Path2D(s.d));x.restore();
  });
  return maskFromCanvas(c);
}
function normalizeMask(m,N){
  let minX=N,minY=N,maxX=-1,maxY=-1;
  for(let y=0;y<N;y++)for(let xx=0;xx<N;xx++)if(m[y*N+xx]){
    if(xx<minX)minX=xx;if(xx>maxX)maxX=xx;if(y<minY)minY=y;if(y>maxY)maxY=y;}
  if(maxX<0)return null;
  const out=new Uint8Array(N*N),pad=6,box=N-pad*2;
  const w=maxX-minX+1,h=maxY-minY+1,sc=Math.min(box/w,box/h);
  const ox=pad+(box-w*sc)/2,oy=pad+(box-h*sc)/2;
  for(let y=0;y<N;y++)for(let xx=0;xx<N;xx++)if(m[y*N+xx]){
    const nx=Math.round(ox+(xx-minX)*sc),ny=Math.round(oy+(y-minY)*sc);
    if(nx>=0&&nx<N&&ny>=0&&ny<N)out[ny*N+nx]=1;
  }
  return out;
}
function distField(m,N){
  const d=new Float32Array(N*N).fill(1e9),q=[];
  for(let i=0;i<N*N;i++)if(m[i]){d[i]=0;q.push(i)}
  for(let h=0;h<q.length;h++){const i=q[h],x=i%N,y=(i/N)|0;
    for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){
      const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=N||ny>=N)continue;
      const j=ny*N+nx;if(d[j]>d[i]+1){d[j]=d[i]+1;q.push(j)}}}
  return d;
}
function dilateMask(m,N){
  const out=new Uint8Array(m);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(m[y*N+x]){
    if(x>0)out[y*N+x-1]=1;if(x<N-1)out[y*N+x+1]=1;
    if(y>0)out[(y-1)*N+x]=1;if(y<N-1)out[(y+1)*N+x]=1;
  }
  return out;
}
function shapeScore(user0,target){
  /* Human-friendly scoring: real handwriting is never perfect — even native
     writers wobble, tilt, write small or off-centre. Size and position are
     normalised first, thin pen lines are thickened a little, and we try a
     few small shifts so a slightly misplaced letter still matches. A stroke
     counts as matching if it lands within a few pixels of the target
     (tolerance F1), blended with overall shape distance. A wobbly letter
     scores high; a completely different shape (circle for square) is red. */
  const N=72,user=dilateMask(user0,N);
  const dt=distField(target,N),du=distField(user,N);
  let ct=0;for(let i=0;i<N*N;i++)if(target[i])ct++;
  let cu0=0;for(let i=0;i<N*N;i++)if(user[i])cu0++;
  if(!cu0||!ct)return 0;
  const TOL=2.4;
  let best=0;
  for(let dy=-4;dy<=4;dy+=2)for(let dx=-4;dx<=4;dx+=2){
    let su=0,cu=0,hitU=0;
    for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(user[y*N+x]){
      const nx=x+dx,ny=y+dy;
      const d=(nx<0||ny<0||nx>=N||ny>=N)?9:dt[ny*N+nx];
      su+=d;cu++;if(d<=TOL)hitU++;
    }
    let st=0,hitT=0,farT=0;
    for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(target[y*N+x]){
      const nx=x-dx,ny=y-dy;
      const d=(nx<0||ny<0||nx>=N||ny>=N)?9:du[ny*N+nx];
      st+=d;if(d<=TOL)hitT++;if(d>8)farT++;
    }
    const precision=hitU/cu,recall=hitT/ct;
    const f1=(precision+recall)?2*precision*recall/(precision+recall):0;
    const avg=(su/cu+st/ct)/2;
    const distScore=Math.exp(-avg/4.2);
    /* Missing whole parts (e.g. square corners when a circle is drawn)
       must pull the score down, even if the rest overlaps well. */
    const raw=(0.58*f1+0.42*distScore)*(1-1.1*(farT/ct));
    if(raw>best)best=raw;
  }
  /* Ink amount sanity, kept gentle: writing thinner/smaller is not wrong */
  const ratio=Math.min(cu0,ct)/Math.max(cu0,ct);
  const inkScore=0.72+0.28*ratio;
  let pct=Math.round(100*best*inkScore);
  /* Encouragement curve: lift mid scores, never punish wobble */
  if(pct>=34&&pct<92)pct=Math.min(96,Math.round(pct+(pct-34)*0.08));
  return Math.max(0,Math.min(98,pct));
}
document.getElementById('checkBtn').onclick=()=>{
  const wrap=document.getElementById('canvasWrap');
  const res=document.getElementById('checkResult'),txt=document.getElementById('checkText'),bar=document.getElementById('checkBar');
  const user=maskFromCanvas(canvas);
  if(!user){res.className='check-result bad';txt.textContent='Write the letter on the board first, then press Check.';
    bar.style.width='0';wrap.classList.remove('good');wrap.classList.add('bad');return}
  const pct=shapeScore(user,targetMask());
  const good=pct>=60;
  wrap.classList.toggle('good',good);wrap.classList.toggle('bad',!good);
  res.className='check-result '+(good?'good':'bad');
  const msg=pct>=85?'Excellent! Beautiful writing.':
    pct>=70?'Great job! That looks right.':
    pct>=60?'Good! Close enough — real handwriting is never perfect.':
    pct>=45?'Almost there! Watch the pattern once more and try again.':
    'That shape is quite different. Watch the strokes slowly, then try again.';
  txt.textContent=(good?'✅ ':'💪 ')+pct+'% correct — '+msg;
  if(typeof window.recordWriteCheck==='function')window.recordWriteCheck(pct);
  bar.style.background=good?'#58cc02':'#e63946';bar.style.width=pct+'%';
  if(good&&typeof tone==='function')tone([784,988,1175],.16);
};

renderWriteCats();renderWritePick();selectWrite(writeItem,false);
