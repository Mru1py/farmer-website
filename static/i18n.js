// English: [Hindi, Marathi]
const WORDS = {
"Farmer help desk":["किसान सहायता केंद्र","शेतकरी मदत केंद्र"],
"Check crop health, choose a crop, find schemes.":["फसल की सेहत जाँचें, फसल चुनें, योजनाएँ खोजें।","पिकाचे आरोग्य तपासा, पीक निवडा, योजना शोधा."],
"Crop health":["फसल की सेहत","पिकाचे आरोग्य"],
"Choose leaf photo":["पत्ते की फोटो चुनें","पानाचा फोटो निवडा"],
"Works only for potato and bell pepper leaves.":["केवल आलू और शिमला मिर्च के पत्तों के लिए।","फक्त बटाटा आणि ढोबळी मिरचीच्या पानांसाठी."],
"Crop recommendation":["फसल सुझाव","पीक शिफारस"],
"Nitrogen (N)":["नाइट्रोजन (N)","नत्र (N)"],"Phosphorus (P)":["फास्फोरस (P)","स्फुरद (P)"],"Potassium (K)":["पोटाश (K)","पालाश (K)"],
"Soil pH":["मिट्टी का pH","मातीचा pH"],"Temperature (°C)":["तापमान (°C)","तापमान (°C)"],"Humidity (%)":["नमी (%)","आर्द्रता (%)"],"Rainfall (mm)":["वर्षा (mm)","पाऊस (mm)"],
"Recommend crops":["फसल सुझाएँ","पीक सुचवा"],"model score":["मॉडल स्कोर","मॉडेल गुण"],"Checking…":["जाँच हो रही है…","तपासत आहे…"],
"Welfare schemes":["कल्याणकारी योजनाएँ","कल्याणकारी योजना"],"State":["राज्य","राज्य"],"Maharashtra":["महाराष्ट्र","महाराष्ट्र"],"Other state":["अन्य राज्य","इतर राज्य"],
"Crop":["फसल","पीक"],"Land (hectares; 1 ha = 2.47 acres)":["ज़मीन (हेक्टेयर; 1 हेक्टेयर = 2.47 एकड़)","जमीन (हेक्टर; 1 हेक्टर = 2.47 एकर)"],
"Check eligibility on the official site before applying.":["आवेदन से पहले आधिकारिक साइट पर पात्रता जाँचें।","अर्ज करण्यापूर्वी अधिकृत संकेतस्थळावर पात्रता तपासा."],
"Conclusion:":["निष्कर्ष:","निष्कर्ष:"],"Treatment:":["उपचार:","उपचार:"],"Water:":["पानी:","पाणी:"],"Nutrients:":["पोषण:","पोषण:"],
"Healthy":["स्वस्थ","निरोगी"],"Not healthy. Act quickly":["स्वस्थ नहीं। जल्दी कदम उठाएँ","निरोगी नाही. त्वरित कृती करा"],"Not healthy":["स्वस्थ नहीं","निरोगी नाही"],"Not sure":["पक्का नहीं","खात्री नाही"],
"Take a clearer photo or ask your local KVK.":["साफ़ फोटो लें या अपने KVK से पूछें।","स्पष्ट फोटो काढा किंवा जवळच्या KVK ला विचारा."],
"No treatment needed. Check the plants again in a few days.":["उपचार की ज़रूरत नहीं। कुछ दिन बाद पौधे फिर देखें।","उपचाराची गरज नाही. काही दिवसांनी झाडे पुन्हा तपासा."],
"Water when the topsoil feels dry. Avoid waterlogging.":["ऊपरी मिट्टी सूखी लगे तो पानी दें। पानी जमा न होने दें।","वरची माती कोरडी वाटल्यास पाणी द्या. पाणी साचू देऊ नका."],
"Follow your Soil Health Card. No extra fertiliser is needed for this result.":["मृदा स्वास्थ्य कार्ड के अनुसार चलें। इस नतीजे के लिए अतिरिक्त खाद की ज़रूरत नहीं।","मृदा आरोग्य पत्रिकेनुसार खते द्या. या निकालासाठी जादा खताची गरज नाही."],
"Remove badly affected leaves. Ask your KVK about a suitable spray.":["ज़्यादा रोगी पत्ते हटाएँ। सही छिड़काव के लिए KVK से पूछें।","जास्त रोगट पाने काढा. योग्य फवारणीसाठी KVK ला विचारा."],
"Water at the base and keep leaves dry.":["जड़ के पास पानी दें और पत्ते सूखे रखें।","बुंध्याजवळ पाणी द्या आणि पाने कोरडी ठेवा."],
"Give balanced fertiliser as per soil test. Avoid extra nitrogen.":["मिट्टी जाँच के अनुसार संतुलित खाद दें। अतिरिक्त नाइट्रोजन न दें।","माती परीक्षणानुसार संतुलित खत द्या. जादा नत्र टाळा."],
"Remove affected lower leaves. Ask your KVK about a suitable fungicide.":["रोगी निचले पत्ते हटाएँ। सही फफूंदनाशक के लिए KVK से पूछें।","रोगट खालची पाने काढा. योग्य बुरशीनाशकासाठी KVK ला विचारा."],
"Keep soil evenly moist and water at the base.":["मिट्टी में एक-सी नमी रखें और जड़ के पास पानी दें।","मातीत एकसारखा ओलावा ठेवा आणि बुंध्याजवळ पाणी द्या."],
"Correct any shortage shown in your soil test, as weak plants suffer more.":["मिट्टी जाँच में दिखी कमी पूरी करें, कमज़ोर पौधों को ज़्यादा नुकसान होता है।","माती परीक्षणातील कमतरता भरून काढा, कमकुवत झाडांचे जास्त नुकसान होते."],
"Contact your KVK or agriculture officer today.":["आज ही KVK या कृषि अधिकारी से संपर्क करें।","आजच KVK किंवा कृषी अधिकाऱ्यांशी संपर्क साधा."],
"Stop overhead watering and drain standing water.":["ऊपर से पानी देना बंद करें और जमा पानी निकालें।","वरून पाणी देणे थांबवा आणि साचलेले पाणी काढा."],
"Avoid extra nitrogen until the disease is controlled.":["रोग काबू होने तक अतिरिक्त नाइट्रोजन न दें।","रोग आटोक्यात येईपर्यंत जादा नत्र टाळा."],
"Income support for eligible landholding farmer families. Exclusions apply.":["पात्र भूमिधारक किसान परिवारों को आय सहायता। कुछ लोग अपात्र हैं।","पात्र जमीनधारक शेतकरी कुटुंबांना उत्पन्न साहाय्य. काही जण अपात्र आहेत."],
"Voluntary pension with monthly contributions: Rs 3,000 a month after age 60. Join between ages 18 and 40.":["मासिक अंशदान वाली स्वैच्छिक पेंशन: 60 वर्ष के बाद हर महीने ₹3,000। 18 से 40 वर्ष की उम्र में जुड़ें।","मासिक हप्त्याची ऐच्छिक पेन्शन: 60 वर्षांनंतर दरमहा ₹3,000. वय 18 ते 40 दरम्यान नोंदणी करा."],
"Insurance for notified crops in notified areas. Enrolment has a deadline each season.":["अधिसूचित क्षेत्रों की अधिसूचित फसलों का बीमा। हर मौसम में नामांकन की अंतिम तारीख होती है।","अधिसूचित क्षेत्रातील अधिसूचित पिकांचा विमा. प्रत्येक हंगामात नोंदणीची अंतिम तारीख असते."],
"Soil test results with nutrient advice.":["मिट्टी जाँच के नतीजे और पोषण सलाह।","माती परीक्षणाचे निकाल आणि पोषण सल्ला."],
"Apply for Maharashtra agriculture benefits. Rules differ by scheme.":["महाराष्ट्र के कृषि लाभों के लिए आवेदन करें। हर योजना के नियम अलग हैं।","महाराष्ट्राच्या कृषी लाभांसाठी अर्ज करा. प्रत्येक योजनेचे नियम वेगळे आहेत."],
"For land up to":["अधिकतम ज़मीन:","कमाल जमीन:"],"ha.":["हेक्टेयर।","हेक्टर."],
"Check that your crop (":["जाँचें कि आपकी फसल (","तुमचे पीक ("],") is notified in your district this season.":[") इस मौसम में आपके ज़िले में अधिसूचित है।",") या हंगामात तुमच्या जिल्ह्यात अधिसूचित आहे का ते तपासा."],
"Usually needed:":["आमतौर पर ज़रूरी:","सहसा लागणारी कागदपत्रे:"],
"Aadhaar, land record or tenancy proof, bank details, sowing details":["आधार, भूमि रिकॉर्ड या किरायेदारी प्रमाण, बैंक विवरण, बुवाई विवरण","आधार, ७/१२ किंवा भाडेपट्टा पुरावा, बँक तपशील, पेरणी तपशील"],
"Aadhaar, land record, bank details":["आधार, भूमि रिकॉर्ड, बैंक विवरण","आधार, ७/१२ उतारा, बँक तपशील"],
"Aadhaar, bank details":["आधार, बैंक विवरण","आधार, बँक तपशील"],
"Land details and a soil sample":["ज़मीन का विवरण और मिट्टी का नमूना","जमिनीचा तपशील आणि मातीचा नमुना"],
"Could not get crops.":["फसल सुझाव नहीं मिल सका।","पीक सुचवता आले नाही."],"Could not check the leaf.":["पत्ते की जाँच नहीं हो सकी।","पान तपासता आले नाही."],
"Could not load schemes. Start the server and reload.":["योजनाएँ लोड नहीं हुईं। सर्वर चलाकर पेज दोबारा खोलें।","योजना लोड झाल्या नाहीत. सर्व्हर सुरू करून पान पुन्हा उघडा."],
"Check the values you entered.":["भरे गए मान जाँचें।","भरलेली माहिती तपासा."],
"About this project":["इस परियोजना के बारे में","या प्रकल्पाविषयी"],
"This website helps farmers check leaf health, choose a suitable crop and find government schemes. Select an option to begin.":["यह वेबसाइट किसानों को पत्ते की सेहत जाँचने, सही फसल चुनने और सरकारी योजनाएँ खोजने में मदद करती है। शुरू करने के लिए एक विकल्प चुनें।","हे संकेतस्थळ शेतकऱ्यांना पानाचे आरोग्य तपासणे, योग्य पीक निवडणे आणि सरकारी योजना शोधण्यात मदत करते. सुरू करण्यासाठी एक पर्याय निवडा."],
"Upload a potato or bell pepper leaf photo and get advice.":["आलू या शिमला मिर्च के पत्ते की फोटो डालें और सलाह पाएँ।","बटाटा किंवा ढोबळी मिरचीच्या पानाचा फोटो टाका आणि सल्ला मिळवा."],
"Enter soil and weather details to see suitable crops.":["सही फसलें देखने के लिए मिट्टी और मौसम की जानकारी भरें।","योग्य पिके पाहण्यासाठी माती आणि हवामानाची माहिती भरा."],
"Find schemes by state, crop and land size.":["राज्य, फसल और ज़मीन के आकार के अनुसार योजनाएँ खोजें।","राज्य, पीक आणि जमिनीच्या आकारानुसार योजना शोधा."],
"Back to home":["मुख्य पृष्ठ पर लौटें","मुख्य पानावर परत"],
"Better farming decisions, in one place":["खेती के बेहतर फ़ैसले, एक ही जगह","शेतीचे चांगले निर्णय, एकाच ठिकाणी"],
"Advice on this site is for guidance only. Confirm with your local KVK or agriculture officer.":["इस साइट की सलाह केवल मार्गदर्शन के लिए है। अपने KVK या कृषि अधिकारी से पुष्टि करें।","या संकेतस्थळावरील सल्ला फक्त मार्गदर्शनासाठी आहे. जवळच्या KVK किंवा कृषी अधिकाऱ्यांकडून खात्री करा."],
"Upload a clear photo of one leaf. The result can be wrong, so confirm serious problems with your KVK.":["एक पत्ते की साफ़ फोटो डालें। नतीजा गलत हो सकता है, इसलिए गंभीर समस्या की पुष्टि KVK से करें।","एका पानाचा स्पष्ट फोटो टाका. निकाल चुकू शकतो, म्हणून गंभीर समस्येची KVK कडून खात्री करा."],
"Upload a leaf photo to see if it looks healthy.":["पत्ता स्वस्थ है या नहीं, जानने के लिए फोटो डालें।","पान निरोगी आहे का ते पाहण्यासाठी फोटो टाका."],
"Remove badly affected leaves and show one to your KVK before spraying.":["ज़्यादा रोगी पत्ते हटाएँ और छिड़काव से पहले एक पत्ता KVK को दिखाएँ।","जास्त रोगट पाने काढा आणि फवारणीपूर्वी एक पान KVK ला दाखवा."],
"Use one leaf, good light and a plain background.":["एक पत्ता, अच्छी रोशनी और सादी पृष्ठभूमि रखें।","एक पान, चांगला प्रकाश आणि साधी पार्श्वभूमी ठेवा."],
"Your result will appear here.":["आपका नतीजा यहाँ दिखेगा।","तुमचा निकाल येथे दिसेल."],
"Checked by online AI (Gemini).":["ऑनलाइन AI (Gemini) से जाँचा गया।","ऑनलाइन AI (Gemini) द्वारे तपासले."],
"Checked by the offline model, which knows few crops.":["ऑफ़लाइन मॉडल से जाँचा गया, जो कम फसलें जानता है।","ऑफलाइन मॉडेलने तपासले, त्याला मोजकीच पिके माहीत आहेत."],
"No leaf was found. Upload a photo of one leaf.":["पत्ता नहीं मिला। एक पत्ते की फोटो डालें।","पान आढळले नाही. एका पानाचा फोटो टाका."],
"Soil test values":["मिट्टी जाँच के मान","माती परीक्षणाची मूल्ये"],
"Weather":["मौसम","हवामान"],
"Take N, P, K and pH from your soil test report.":["N, P, K और pH अपनी मिट्टी जाँच रिपोर्ट से लें।","N, P, K आणि pH तुमच्या माती परीक्षण अहवालातून घ्या."],
"Fill example values":["उदाहरण के मान भरें","उदाहरणाची मूल्ये भरा"],
"Suitable crops will appear here.":["उपयुक्त फसलें यहाँ दिखेंगी।","योग्य पिके येथे दिसतील."],
"Best match":["सबसे उपयुक्त","सर्वाधिक योग्य"],
"The score shows how strongly the model matches your values. It does not predict yield or profit.":["स्कोर बताता है कि आपके मान मॉडल से कितना मेल खाते हैं। यह उपज या मुनाफ़े का अनुमान नहीं है।","गुण तुमची मूल्ये मॉडेलशी किती जुळतात ते दाखवतात. हा उत्पादन किंवा नफ्याचा अंदाज नाही."],
"(optional)":["(वैकल्पिक)","(ऐच्छिक)"],
"N, P, K and pH are optional. Without them the result is less reliable.":["N, P, K और pH वैकल्पिक हैं। इनके बिना नतीजा कम भरोसेमंद होता है।","N, P, K आणि pH ऐच्छिक आहेत. त्यांशिवाय निकाल कमी विश्वासार्ह असतो."],
"lower than typical":["सामान्य से कम","नेहमीपेक्षा कमी"],
"higher than typical":["सामान्य से अधिक","नेहमीपेक्षा जास्त"],
"about typical":["लगभग सामान्य","साधारण नेहमीइतके"],
"Soil levels are compared with the training data. This is not a fertiliser dose. Ask your KVK for the dose.":["मिट्टी के स्तर की तुलना प्रशिक्षण डेटा से की गई है। यह खाद की मात्रा नहीं है। मात्रा के लिए KVK से पूछें।","मातीच्या पातळीची तुलना प्रशिक्षण डेटाशी केली आहे. ही खताची मात्रा नाही. मात्रेसाठी KVK ला विचारा."],
"Read aloud":["पढ़कर सुनाएँ","वाचून दाखवा"],
"No voice for this language is installed on this device.":["इस भाषा की आवाज़ इस डिवाइस पर नहीं है।","या भाषेचा आवाज या उपकरणावर नाही."],
"Your details":["आपकी जानकारी","तुमची माहिती"],
"Schemes found:":["मिली योजनाएँ:","सापडलेल्या योजना:"],
"Visit official site":["आधिकारिक साइट खोलें","अधिकृत संकेतस्थळ पहा"],
"The server is waking up. Please try again in a minute.":["सर्वर चालू हो रहा है। कृपया एक मिनट बाद फिर कोशिश करें।","सर्व्हर सुरू होत आहे. कृपया एका मिनिटाने पुन्हा प्रयत्न करा."]
};
const CROPS = "Cotton:कपास:कापूस,Soybean:सोयाबीन:सोयाबीन,Rice:धान:भात,Maize:मक्का:मका,Potato:आलू:बटाटा,Bell pepper:शिमला मिर्च:ढोबळी मिरची,Other crop:अन्य फसल:इतर पीक,rice:धान:भात,maize:मक्का:मका,chickpea:चना:हरभरा,kidneybeans:राजमा:राजमा,pigeonpeas:अरहर:तूर,mothbeans:मोठ:मटकी,mungbean:मूँग:मूग,blackgram:उड़द:उडीद,lentil:मसूर:मसूर,pomegranate:अनार:डाळिंब,banana:केला:केळी,mango:आम:आंबा,grapes:अंगूर:द्राक्षे,watermelon:तरबूज:कलिंगड,muskmelon:खरबूजा:खरबूज,apple:सेब:सफरचंद,orange:संतरा:संत्रे,papaya:पपीता:पपई,coconut:नारियल:नारळ,cotton:कपास:कापूस,jute:जूट:ताग,coffee:कॉफ़ी:कॉफी";
CROPS.split(',').forEach(c => { const [en, hi, mr] = c.split(':'); WORDS[en] = [hi, mr]; });

const RULES = Object.keys(WORDS).sort((a, b) => b.length - a.length).map(k => {
  const safe = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const start = /^[A-Za-z]/.test(k) ? '(?<![A-Za-z])' : '';
  const end = /[A-Za-z]$/.test(k) ? '(?![A-Za-z])' : '';
  return [new RegExp(start + safe + end, 'g'), WORDS[k]];
});
function translate(text, lang) {
  if (lang === 'en') return text;
  return RULES.reduce((s, [re, v]) => s.replace(re, () => v[lang === 'hi' ? 0 : 1]), text);
}

if (typeof document !== 'undefined') {
  const picker = document.getElementById('lang');
  const seen = new WeakMap();
  const apply = () => {
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode());) {
      if (n.parentElement.closest('script, #lang')) continue;
      let item = seen.get(n);
      if (!item || item.out !== n.nodeValue) item = { en: n.nodeValue };
      item.out = translate(item.en, picker.value);
      seen.set(n, item);
      if (n.nodeValue !== item.out) n.nodeValue = item.out;
    }
    document.documentElement.lang = picker.value;
  };
  try { picker.value = localStorage.getItem('lang') || 'en'; } catch {}
  picker.onchange = () => { try { localStorage.setItem('lang', picker.value); } catch {} apply(); };
  new MutationObserver(apply).observe(document.body, { childList: true, subtree: true, characterData: true });
  apply();
}
if (typeof module !== 'undefined') module.exports = { translate };
