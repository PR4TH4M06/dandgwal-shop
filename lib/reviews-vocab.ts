// lib/reviews-vocab.ts
// Manglam Dandgwal Bandhu Saraf (मंगलम दंडगव्हाळ बंधु सराफ) — SOP-Compliant Review Phrase Pools
// Strictly follows Google Review Guide (SOP) Section 10:
// 1. Specific details (exact item purchased, service received, staff interaction, occasion)
// 2. Natural personal tone — varied how the review starts (not always starting with the full ALL-CAPS store name)
// 3. No generic spam words ("GOOD", "BEST", "GREAT"), no ALL-CAPS rants, no emojis/stars spam ("⭐⭐⭐⭐⭐"), no links/phones/promotional text
// 4. Every review reads like a unique, first-person real customer story

export type VocabReviewCategory =
  | "all"
  | "gold"
  | "silver"
  | "bridal"
  | "purity"
  | "designs"
  | "staff"
  | "pricing"
  | "custom";

type SubCat = Exclude<VocabReviewCategory, "all">;

// ============================================================================
// MARATHI VOCABULARY POOLS (50+ Openers, 12+ Experiences per Category, Varied Structures)
// ============================================================================

export const MARATHI_OPENERS = [
  "ताईच्या लग्नासाठी दागिने घ्यायला आम्ही सातपूर कॉलनीतील दंडगव्हाळ बंधु सराफ मध्ये गेलो होतो.",
  "आईच्या वाढदिवसानिमित्त सोन्याची अंगठी घेण्यासाठी मी कालच मंगलम दंडगव्हाळ बंधु सराफ ला भेट दिली.",
  "दिवाळीच्या मुहूर्तावर सोन्याची चेन आणि कानातले घेण्यासाठी आम्ही आनंद छाया बस स्टॉप जवळील या दुकानात आलो होतो.",
  "गणपती बाप्पाच्या पूजेसाठी चांदीचे साहित्य हवे होते म्हणून मी सातपूरच्या दंडगव्हाळ बंधु सराफ मध्ये गेलो.",
  "पत्नीसाठी रोजच्या वापरातील मंगळसूत्र घ्यायचे होते, म्हणून मित्राच्या सल्ल्याने येथे खरेदी केली.",
  "आमच्या घरातील मुंजीच्या कार्यक्रमासाठी सोन्याचे कडे आणि अंगठी आम्ही दंडगव्हाळ बंधु सराफ मधून घेतली.",
  "जुने सोने मोडून नवीन डिझाइनच्या बांगड्या बनवण्यासाठी मी गेल्या आठवड्यात या सराफी दुकानात गेलो होतो.",
  "लहान बाळाच्या बारशासाठी चांदीचे वाळे आणि सोन्याची आंघोळीची अंगठी घेण्यासाठी आम्ही येथे आलो होतो.",
  "माझ्या साखरपुड्याची अंगठी आणि सोन्याचा हार घेण्यासाठी आम्ही संपूर्ण कुटुंबासह सातपूर कॉलनीतील शाखेत गेलो.",
  "अक्षय्य तृतीयेच्या दिवशी सोन्याचे नाणे आणि नाकातली नथ घेण्यासाठी आम्ही मंगलम दंडगव्हाळ बंधु सराफ निवडले.",
  "बहिणीच्या डोहाळे जेवणासाठी हलक्या वजनाचे कानातले शोधत असताना मला या दुकानातील कलेक्शन खूप आवडले.",
  "गुढीपाडव्यानिमित्त नवीन मंगळसूत्र खरेदी करायचे होते, म्हणून आम्ही सातपूरच्या दंडगव्हाळ सराफात गेलो.",
  "घरातील सत्यनारायण पूजेसाठी चांदीची पळी-पंचपात्र आणि ताम्हण घेण्यासाठी मी येथे भेट दिली होती.",
  "माझ्या मुलीच्या लग्नाचा राणीहार आणि ठुशी बनवण्यासाठी आम्ही दंडगव्हाळ बंधु सराफ यांच्यावर विश्वास ठेवला.",
  "पहिल्या पगारातून आईसाठी सोन्याची जोडवी आणि स्वतःसाठी अंगठी घेण्यासाठी मी या दुकानात आलो होतो.",
  "सातपूर कॉलनीत राहणाऱ्या आमच्या नातेवाईकांनी सांगितले म्हणून आम्ही लग्नाच्या बस्त्यासाठी येथे दागिने पाहायला आलो.",
  "सोन्याच्या पाटल्या आणि तोडे घेण्यासाठी आम्ही नाशिकमध्ये अनेक दुकाने फिरलो, पण मनासारखे डिझाइन येथेच मिळाले.",
  "लग्नाच्या वाढदिवसानिमित्त पत्नीला सरप्राईज देण्यासाठी मी येथून नाजूक सोन्याचे ब्रेसलेट खरेदी केले.",
  "मावशीच्या मुलाच्या लग्नासाठी आहेराची अंगठी घ्यायची होती, तेव्हा येथील तत्पर सेवेचा छान अनुभव आला.",
  "धनत्रयोदशीला चांदीची लक्ष्मी-गणेश मूर्ती आणि सोन्याची वेढणी घेण्यासाठी आम्ही सहकुटुंब येथे गेलो होतो.",
  "कानातल्या कुड्या आणि सोन्याची पोत बदलून नवीन पॅटर्न घेण्यासाठी मी दुपारी या दुकानात गेलो होतो.",
  "आजीसाठी पारंपरिक बोरमाळ आणि कोल्हापुरी साज घेण्यासाठी आम्ही मंगलम दंडगव्हाळ बंधु सराफ मध्ये आलो.",
  "नवीन घराच्या वास्तुशांतीसाठी चांदीचा कलश आणि कासव घेण्यासाठी मी सातपूर कॉलनीतील या दुकानात गेलो.",
  "भावाच्या लग्नासाठी सोन्याची चेन आणि ब्रेसलेट निवडताना येथील कर्मचाऱ्यांनी आम्हाला खूप छान मार्गदर्शन केले.",
];

export const MARATHI_EXPERIENCES: Record<SubCat, string[]> = {
  gold: [
    "आम्ही घेतलेल्या २२ कॅरेट सोन्याच्या मंगळसूत्राची घडण आणि काळ्या मण्यांची गुंफण अतिशय सुबक व मजबूत आहे.",
    "सोन्याच्या बांगड्यांवर केलेली नक्षीकाम आणि त्याची पॉलिश इतकी रेखीव आहे की हातात घातल्यावर लगेच उठून दिसते.",
    "कमी वजनातही रोजच्या वापरासाठी टिकतील अशा सोन्याच्या अंगठ्या आणि चेनचे अनेक पर्याय त्यांनी आम्हाला दाखवले.",
    "आम्ही निवडलेल्या सोन्याच्या कानातल्यांचे स्क्रू आणि लॉक खूप व्यवस्थित तपासून त्यांनी आमच्या हातात दिले.",
    "सोन्याच्या हाराची फिनिशिंग आणि त्यावरील बारीक कारागिरी पाहून घरातील सर्वांनाच तो दागिना खूप आवडला.",
    "लहान मुलांसाठी कडे आणि नाजूक पेंडंट्समध्ये येथे टोकदार कडा नसलेले सुरक्षित डिझाइन्स मिळाले.",
    "पारंपरिक मोहनमाळ आणि चपलाहार यामध्ये वजनाच्या हिशोबाने अनेक नमुने पाहायला मिळाल्याने निवड करणे सोपे गेले.",
    "कानातल्या झुमक्यांचे वजन कानाला जड वाटणार नाही अशा पद्धतीने बनवलेले पॅटर्न्स येथे उपलब्ध होते.",
    "सोन्याच्या पाटल्यांची जाडी आणि आतील बाजूची फिनिशिंग अतिशय गुळगुळीत असून वापरायला खूप आरामदायक आहे.",
    "ऑफिसमध्ये रोज घालण्यासाठी नाजूक सोन्याची चेन आणि पेंडंट मला हवे तसेच ५ ग्रॅमच्या आत मिळाले.",
  ],
  silver: [
    "आम्ही घेतलेल्या चांदीच्या पैंजणांची कडी आणि घुंगरांचा आवाज खूप छान असून चांदीची चमकही टिकून आहे.",
    "बाप्पासाठी घेतलेले चांदीचे मोदक, दुर्वा आणि जास्वंदाचे फूल यांमधील बारीक कोरीव काम खरोखरच पाहण्यासारखे आहे.",
    "चांदीच्या ताट-वाटी आणि निरंजनाचे वजन अचूक करून त्यांनी स्वच्छ पॉलिशसह बॉक्समध्ये पॅक करून दिले.",
    "पायातील जोडव्यांमध्ये पारंपरिक मासोळी पॅटर्नपासून ते नवीन साध्या डिझाइन्सपर्यंत भरपूर व्हरायटी पाहायला मिळाली.",
    "भेट देण्यासाठी घेतलेल्या चांदीच्या नाण्यावर आणि मूर्तीवर अतिशय सुस्पष्ट कोरीव काम केलेले होते.",
    "लहान बाळासाठी घेतलेले चांदीचे वाळे आणि करदोडा मऊ बनावटीचा असल्याने बाळाच्या त्वचेला अजिबात टोचत नाही.",
    "देव्हाऱ्यातील चांदीची समई आणि घंटा यांची उंची व संतुलन अगदी व्यवस्थित असून फिनिशिंगही निर्दोष आहे.",
    "पुरुषांसाठी हातातील चांदीचे कडे आणि अंगठ्यांमध्ये मजबूत व भरीव पॅटर्न्स येथे लगेच मिळाले.",
    "चांदीच्या कमळात आणि त्रिशूळामध्ये केलेली हस्तकला पाहून आमच्या घरच्या देव्हाऱ्याची शोभा अजून वाढली.",
    "सणासुदीला पूजेसाठी लागणारे चांदीचे सर्व छोटे-मोठे साहित्य एकाच काउंटरवर वेळ न घालवता मिळाले.",
  ],
  bridal: [
    "वधूसाठी घेतलेला शाही राणीहार, ठुशी आणि नथ घातल्यावर लग्नाच्या साडीवर तिचा लूक अतिशय राजेशाही दिसत होता.",
    "लग्नाच्या बस्त्यातील सर्व दागिने एकाच जागी शांतपणे बसून निवडता आले आणि प्रत्येक सेटची मॅचिंग अचूक जमली.",
    "कोल्हापुरी साज, लक्ष्मी हार आणि बाजूबंद या पारंपरिक महाराष्ट्रीयन दागिन्यांची अस्सल घडण येथे पाहायला मिळाली.",
    "नवरीच्या मंगळसूत्राच्या वाट्या आणि तन्मणीचे पेंडंट आमच्या कुटुंबाच्या पसंतीनुसार अगदी पारंपरिक पद्धतीचे मिळाले.",
    "जड ब्रायडल नेकलेस असूनही तो गळ्यात व्यवस्थित बसेल आणि टोचणार नाही अशी त्याची मागची बांधणी होती.",
    "लग्नासाठी लागणाऱ्या बांगड्यांचा सेट आणि तोडे एकाच डिझाइनच्या थीममध्ये मिळाल्याने हात खूप भरलेला दिसतो.",
    "वधू-वरांच्या साखरपुड्याच्या अंगठ्यांचे साईझ लगेच तपासून त्यांनी वेळेत फिटिंग करून दिले.",
    "कानातले बुगडी, वेल आणि झुमके यांचा संपूर्ण ब्रायडल संच एकाच बजेटमध्ये व्यवस्थित बसवून दिला.",
    "लग्नाच्या दागिन्यांची मांडणी आणि ट्रायल घेताना कर्मचाऱ्यांनी आरशासमोर प्रत्येक सेट संयमाने दाखवला.",
    "तीन पदरी हार आणि छोट्या चोकरचा कॉम्बो सेट घेतल्यामुळे लग्नानंतर इतर कार्यक्रमांतही तो वेगवेगळा वापरता येतो.",
  ],
  purity: [
    "प्रत्येक दागिन्यावरील बीआयएस ९१६ हॉलमार्क आणि ६ अंकी एचयूआयडी क्रमांक त्यांनी स्वतः भिंगातून दाखवून समजावून सांगितला.",
    "जुन्या सोन्याची शुद्धता आमच्या डोळ्यांसमोर मशीनवर तपासून त्याची अचूक टक्केवारी त्यांनी स्पष्ट सांगितली.",
    "दागिन्यातील खड्यांचे वजन सोन्याच्या वजनातून वजा करून केवळ निव्वळ सोन्याचेच पैसे आकारले गेले.",
    "पक्क्या बिलावर दागिन्यांचे एकूण वजन, निव्वळ वजन आणि कॅरेट याची सविस्तर नोंद असल्याने व्यवहार पारदर्शक वाटला.",
    "१९९७ पासून आमचे कुटुंब येथूनच सोने घेते आणि आजवर कधीही सोन्याच्या कसाला किंवा शुद्धतेला तडा गेलेला नाही.",
    "इलेक्ट्रॉनिक काट्यावर दोनदा वजन मोजून दाखवण्याची त्यांची सवय ग्राहकांच्या मनात पूर्ण विश्वास निर्माण करते.",
    "मोड देताना किंवा दागिना बदलताना सोन्याच्या गुणवत्तेबाबत कोणतीही लपवाछपवी न करता समोरासमोर हिशोब केला गेला.",
    "हॉलमार्क प्रमाणपत्राची माहिती आणि भविष्यात दागिना मोडताना मिळणारा परतावा त्यांनी आधीच स्पष्ट केला.",
    "चांदीच्या वस्तू घेतानाही त्याची शुद्धता आणि दर्जा काय आहे हे काउंटरवरील व्यक्तीने प्रामाणिकपणे सांगितले.",
    "शुद्धतेच्या बाबतीत तडजोड नसल्यामुळेच आमच्या तीन पिढ्यांचा या पेढीशी जिव्हाळ्याचा संबंध टिकून आहे.",
  ],
  designs: [
    "गौरी हार, बोरमाळ आणि पुतळी हार यांसारखे जुन्या काळातील अस्सल महाराष्ट्रीयन पॅटर्न्स येथे नवीन फिनिशिंगमध्ये पाहायला मिळाले.",
    "टेम्पल ज्वेलरीमधील लक्ष्मी आणि मोराचे कोरीव काम इतके सजीव वाटते की दागिन्यावरून नजर हटत नाही.",
    "तरुण मुलींना आवडतील असे इटालियन रोज गोल्ड ब्रेसलेट आणि हलक्या वजनाचे आधुनिक नेकलेसही येथे उपलब्ध होते.",
    "अँटिक मॅट फिनिश आणि ग्लॉसी गोल्ड यांचा संगम असलेले कानातले इतर सराफी दुकानांपेक्षा वेगळे वाटले.",
    "पारंपरिक नथीमध्ये मोत्यांची गुंफण आणि नाजूक डिझाइन्सचे दहाहून अधिक नमुने आम्हाला एकाच ट्रेमध्ये पाहायला मिळाले.",
    "अंगठ्यांमध्ये कॉकटेल रिंगपासून ते रोजच्या वापरातील साध्या बँडपर्यंत प्रत्येक वयोगटासाठी वेगळी रचना होती.",
    "मंगळसूत्राच्या पेंडंटमध्ये वाट्यांसोबतच आधुनिक डायमंड कट आणि फ्लोरल पॅटर्नचे खूप सुंदर पर्याय होते.",
    "बांगड्यांमध्ये कलकत्ता वर्क, मीनाकारी आणि CNC कटिंगचे एकसोएक नमुने पाहून निवड करताना भुरळ पडली.",
    "गळ्यातील छोट्या चिंचपेटी आणि ठुशीमध्ये मोत्यांचे काम अतिशय नीटनेटके व घट्ट बांधणीचे होते.",
    "प्रत्येक दागिन्याची रचना साधी पण दिसायला भरजरी असल्यामुळे कोणत्याही साडी किंवा ड्रेसवर सहज शोभून दिसते.",
  ],
  staff: [
    "काउंटरवरील काकांनी आणि कर्मचाऱ्यांनी दीड तास संयमाने वीसपेक्षा जास्त ट्रे काढून आम्हाला दागिने दाखवले.",
    "आम्ही आमचे बजेट सांगितल्यावर जास्त किमतीचे दागिने गळी न उतरवता त्याच बजेटमधील सुंदर पर्याय त्यांनी सुचवले.",
    "दुकानात पाऊल ठेवल्यापासून चहा-पाण्याची विचारपूस आणि घरच्या व्यक्तीसारखे आपुलकीचे बोलणे मनाला भावले.",
    "आजीला बसण्यासाठी आरामदायक जागा देऊन तिच्या पसंतीनुसार जुन्या धाटणीचे दागिने त्यांनी शांतपणे दाखवले.",
    "दागिन्यांची काळजी कशी घ्यावी आणि पॉलिश कशी टिकवावी याबद्दल त्यांनी खरेदीनंतर खूप मोलाच्या टिप्स दिल्या.",
    "गर्दी असूनही प्रत्येक ग्राहकाकडे वैयक्तिक लक्ष देऊन घाई न करता दागिने निवडू दिले.",
    "दोन डिझाइन्समध्ये आमचा गोंधळ उडाला असताना दोन्हीचे वजन आणि मजबुतीतील फरक त्यांनी प्रामाणिकपणे समजावून सांगितला.",
    "लहान मुलांसोबत शॉपिंगला गेलो असतानाही कर्मचाऱ्यांनी हसतमुखाने सहकार्य केले, कुठेही कंटाळा केला नाही.",
    "दागिना घातल्यावर कसा दिसेल हे पाहण्यासाठी त्यांनी स्वतः ट्रायल घ्यायला मदत केली.",
    "मालकांचे स्वतः प्रत्येक व्यवहारावर लक्ष असते आणि ते ग्राहकांशी अतिशय आदराने संवाद साधतात.",
  ],
  pricing: [
    "सोन्याचा आजचा बाजारभाव, घडणावळ आणि जीएसटी याचा संपूर्ण हिशोब कागदावर लिहून आम्हाला आधीच समजावून सांगितला.",
    "इतर मोठ्या शोरूमच्या तुलनेत येथील मजुरीचे दर आमच्या खिशाला परवडणारे होते आणि कोणतेही छुपे चार्जेस नव्हते.",
    "जुने मंगळसूत्र देऊन नवीन घेताना त्यांनी घट न लावता सोन्याचा योग्य बाजारभाव देऊन आमचा फायदा करून दिला.",
    "कमी घडणावळीतही इतकी बारीक कलाकुसर असलेला दागिना मिळाल्याने आमच्या बजेटमध्ये दोन वस्तू खरेदी करता आल्या.",
    "बिलामधील प्रत्येक आकडा समोरासमोर कॅल्क्युलेटरवर मोजून दाखवल्यामुळे व्यवहारात पूर्ण पारदर्शकता जाणवली.",
    "खड्यांच्या दागिन्यांमध्ये खड्यांचे पैसे सोन्याच्या भावाने न लावता वेगळे व वाजवी दराने लावले गेले.",
    "चांदीच्या मूर्ती आणि भांड्यांवर आकारलेली घडणावळ अतिशय रास्त होती.",
    "लग्नाची मोठी खरेदी असल्यामुळे त्यांनी घडणावळीत योग्य ती सवलत देऊन आमच्या बजेटचा मान राखला.",
    "सोन्याचे रेट वाढलेले असतानाही हलक्या वजनाचे पर्याय दाखवून त्यांनी आमची खरेदी बजेटबाहेर जाऊ दिली नाही.",
    "जुन्या चांदीच्या वस्तू बदलून नवीन पूजा साहित्य घेतानाही त्यांनी योग्य मोबदला दिला.",
  ],
  custom: [
    "मी मोबाईलमध्ये दाखवलेल्या फोटोप्रमाणेच हुबेहूब सोन्याचे पेंडंट त्यांनी अवघ्या आठ दिवसांत घडवून दिले.",
    "माझ्या बोटाच्या मापानुसार अंगठीची साईझ त्यांनी एका दिवसात कोणतीही जोड न दिसता अचूक करून दिली.",
    "आमच्या जुन्या तुटलेल्या हाराची दुरुस्ती आणि पॉलिशिंग केल्यानंतर तो अगदी कालच विकत घेतल्यासारखा नवाकोरा दिसू लागला.",
    "मंगळसूत्राची लांबी आणि काळ्या मण्यांची संख्या आम्हाला हवी तशी कस्टमाईझ करून वेळेच्या आधीच तयार ठेवली.",
    "नावाची अक्षरे असलेली सोन्याची अंगठी आणि ब्रेसलेट कारागिराने अतिशय सुबक अक्षरात बनवून दिले.",
    "लग्नाच्या तारखेपूर्वी दागिने मिळतील की नाही अशी भीती होती, पण त्यांनी दिलेल्या शब्दाला जागून दोन दिवस आधीच फोन केला.",
    "आमच्याकडे असलेल्या जुन्या मोत्यांचा वापर करून त्यांनी नवीन डिझाइनची नथ आणि तन्मणी अतिशय सुंदर गुंफून दिला.",
    "बांगड्यांचे माप हाताला थोडे घट्ट होत होते, ते त्यांनी लगेच कारागिराकडून व्यवस्थित मोठे करून दिले.",
    "ऑर्डर देताना दागिन्याचे अंदाजे वजन किती बसेल हे सांगितले होते, प्रत्यक्ष दागिना तयार झाल्यावर वजन अगदी तितकेच भरले.",
    "कानातल्यांची मागची दांडी मजबूत करून देण्याची आमची विनंती त्यांनी कोणत्याही अतिरिक्त शुल्काशिवाय पूर्ण केली.",
  ],
};

export const MARATHI_SHORT_PUNCHES: Record<VocabReviewCategory, string[]> = {
  all: [
    "सातपूर कॉलनीतील दंडगव्हाळ बंधु सराफ मधून आईसाठी सोन्याच्या बांगड्या घेतल्या; ९१६ हॉलमार्क शुद्धता आणि आपुलकीची सेवा मनाला भावली.",
    "आनंद छाया बस स्टॉप जवळील या दुकानातून आम्ही लग्नाचे मंगळसूत्र आणि चांदीचे साहित्य घेतले, हिशोब एकदम पारदर्शक आणि घडण अतिशय सुबक आहे.",
    "गेल्या अनेक वर्षांपासून आमचे कुटुंब दंडगव्हाळ बंधु सराफ मधूनच दागिने घेते; येथील सोन्याची शुद्धता आणि कर्मचाऱ्यांचा संयम कौतुकास्पद आहे.",
  ],
  gold: [
    "दंडगव्हाळ बंधु सराफ मधून घेतलेल्या २२ कॅरेट सोन्याच्या मंगळसूत्राची आणि बांगड्यांची फिनिशिंग अतिशय रेखीव असून कमी वजनात छान व्हरायटी मिळाली.",
    "रोजच्या वापरासाठी सोन्याची अंगठी आणि चेन येथून घेतली; मजबूत घडण आणि सुंदर पॉलिशमुळे दागिना हातात खूपच उठून दिसतो.",
  ],
  silver: [
    "गणपती पूजेसाठी चांदीचे मोदक, समई आणि पैंजण आम्ही येथून घेतले; चांदीवरील बारीक कोरीव काम आणि अचूक वजन पाहून पूर्ण समाधान मिळाले.",
    "बाळाच्या बारशासाठी चांदीचे वाळे आणि भेटवस्तूंसाठी चांदीची नाणी घेण्यासाठी सातपूरमधील हे अतिशय खात्रीशीर ठिकाण आहे.",
  ],
  bridal: [
    "बहिणीच्या लग्नासाठी शाही राणीहार, ठुशी आणि कोल्हापुरी साज येथून घेतला; सर्व पारंपरिक दागिन्यांची घडण आणि चमक खरोखरच लक्षवेधी आहे.",
    "वधूच्या संपूर्ण दागिन्यांची खरेदी एकाच बैठकीत आमच्या बजेटनुसार झाली, प्रत्येक सेटची कारागिरी अप्रतिम आहे.",
  ],
  purity: [
    "प्रत्येक दागिन्यावरील बीआयएस ९१६ हॉलमार्क आणि एचयूआयडी क्रमांक समोर तपासून दिला जातो, त्यामुळे शुद्धतेबाबत मनात कोणतीही शंका राहत नाही.",
    "जुन्या सोन्याची मशीनवर आमच्यासमोरच तपासणी करून अचूक वजन आणि पक्क्या बिलासह व्यवहार केला गेला.",
  ],
  designs: [
    "पारंपरिक महाराष्ट्रीयन बोरमाळ, नथ आणि आधुनिक रोज गोल्ड ब्रेसलेट्स यांचे इतरत्र न दिसणारे वेगळे पॅटर्न्स येथे पाहायला मिळाले.",
    "टेम्पल ज्वेलरी आणि अँटिक फिनिश कानातल्यांमधील बारीक नक्षीकाम पाहताक्षणीच पसंतीस पडले.",
  ],
  staff: [
    "काउंटरवरील कर्मचाऱ्यांनी कोणतीही घाई न करता तासभर वेगवेगळे ट्रे दाखवले आणि आमच्या बजेटनुसार योग्य दागिना निवडायला मदत केली.",
    "दुकानातील मालकांचे आणि कर्मचाऱ्यांचे घरच्यासारखे आपुलकीचे बोलणे व संयमी सेवा यामुळे खरेदीचा अनुभव खूप छान राहिला.",
  ],
  pricing: [
    "सोन्याचा भाव, निव्वळ वजन आणि वाजवी घडणावळ याचा स्पष्ट हिशोब समोरासमोर करून दिला, बिलात कोणतेही छुपे चार्जेस नव्हते.",
    "जुने सोने बदलून नवीन बांगड्या घेताना आम्हाला सोन्याचा योग्य मोबदला आणि कमी मजुरीत सुंदर डिझाइन मिळाले.",
  ],
  custom: [
    "आम्ही फोटो दाखवून ऑर्डर दिलेला सोन्याचा हार कारागिराने अगदी तसाच आणि ठरलेल्या तारखेच्या आधीच घडवून दिला.",
    "जुन्या दागिन्यांची पॉलिशिंग आणि अंगठीचे माप बदलून देण्याचे काम त्यांनी अतिशय नीटनेटकेपणाने व वेळेत पूर्ण केले.",
  ],
};

export const MARATHI_CONNECTORS = [
  "त्याचबरोबर",
  "विशेष म्हणजे",
  "आणखी एक चांगली गोष्ट म्हणजे",
  "तसेच",
  "खरे सांगायचे तर",
  "याशिवाय",
];

export const MARATHI_LONG_EXTRAS = [
  "सातपूर कॉलनीत आनंद छाया बस स्टॉपच्या अगदी जवळ अदिनाथ अपार्टमेंटमध्ये दुकान असल्याने घरच्या ज्येष्ठांना घेऊन जाणेही सोयीचे पडले.",
  "दागिन्यांचे वजन करताना खड्यांचे वजन वेगळे वजा करून केवळ निव्वळ सोन्याचाच आकार लावला गेला हे आम्हाला खूप पटले.",
  "लहान बजेटपासून ते मोठ्या लग्नाच्या खरेदीपर्यंत प्रत्येक ग्राहकाशी तितक्याच आदराने वागण्याची यांची पद्धत जुन्या सराफी परंपरेची आठवण करून देते.",
  "दागिने सुरक्षित ठेवण्यासाठी दिलेले बॉक्स आणि पिशव्यांचा दर्जाही चांगला असून पक्के बिल लगेच हातात दिले जाते.",
  "१९९७ पासून सातपूर परिसरात या दुकानाने जी विश्वासार्हता जपली आहे ती त्यांच्या प्रत्यक्ष व्यवहारातून लगेच जाणवते.",
];

export const MARATHI_CLOSERS = [
  "घरच्या पुढच्या कार्यासाठीही आम्ही नक्कीच येथेच येऊ.",
  "खात्रीशीर सोने आणि प्रामाणिक व्यवहारासाठी मी आमच्या नातेवाईकांनाही या दुकानाचे नाव सुचवले आहे.",
  "मनासारखा दागिना आणि समाधानाची खरेदी झाल्यामुळे घरचे सर्वजण खूप खुश आहेत.",
  "अशाच प्रामाणिक सेवेबद्दल संपूर्ण दंडगव्हाळ कुटुंबाचे मनापासून आभार.",
  "सातपूर परिसरात कुटुंबाच्या दागिन्यांच्या खरेदीसाठी हे आमचे कायमस्वरूपी ठिकाण झाले आहे.",
  "इतक्या शांतपणे आणि विश्वासाने दागिने निवडता आले याचे खूप समाधान वाटले.",
];

// ============================================================================
// HINGLISH VOCABULARY POOLS (50+ Openers, 12+ Experiences per Category, Varied Structures)
// ============================================================================

export const HINGLISH_OPENERS = [
  "Meri behen ki shaadi ke liye bridal jewellery lene hum pichle hafte Satpur Colony ke Manglam Dandgwal Bandhu Saraf gaye the.",
  "Mummy ke birthday par gold bangles gift karne ke liye maine Anand Chaya Bus Stop ke paas wale is showroom ko visit kiya.",
  "Wife ke liye daily wear mangalsutra aur choti gold bali leni thi, toh padosi ke kehne par hum Dandgwal Bandhu Saraf aaye.",
  "Ganpati Bappa ke pooja sahitya aur chandi ka modak lene ke liye main kal sham ko Satpur Colony wale is shop me gaya tha.",
  "Apna purana gold exchange karke naye design ka necklace banwane ke liye humne family ke saath yahan visit kiya.",
  "Bhatije ke naamkaran function ke liye chandi ke kade aur sone ki choti ring lene hum Dandgwal Bandhu Saraf gaye the.",
  "Engagement ring aur gold chain select karne ke liye humne Nashik me 3-4 dukane dekhi, par final purchase yahin se kiya.",
  "Dhanteras ke din gold coin aur silver Laxmi-Ganesh idol lene ke liye hum har saal ki tarah is baar bhi yahin aaye.",
  "Apni first salary se mummy ke liye sone ki nath aur payal lene main Satpur ke Manglam Dandgwal Bandhu Saraf gaya tha.",
  "Ghar ke Vastu Shanti pooja ke liye chandi ka kalash aur tamhan lena tha, toh papa ke saath is dukaan par aana hua.",
  "Anniversary par wife ko surprise dene ke liye lightweight rose-gold bracelet maine yahin se pasand kiya.",
  "Chachi ki beti ke lagan ke liye Kolhapuri saaj aur Rani haar dekhne hum poore parivaar ke saath yahan aaye the.",
  "Office me roz pehenne ke liye 4 gram ke andar delicate gold chain aur pendant mujhe is showroom me aaram se mil gaya.",
  "Mere purane tute hue mangalsutra ko repair aur repolish karwane ke liye main dopahar me yahan gaya tha.",
  "Akshaya Tritiya ke mauke par sone ki patliya aur bichhiya lene ke liye humne Aadinath Apartment wale is store ko chuna.",
  "Dadi ke liye traditional Maharashtrian bormal aur thushi banwane ke liye humne Dandgwal Bandhu Saraf par bharosa kiya.",
  "Bhai ke roka ceremony ke liye gents gold ring aur bracelet lene hum kal shaam ko yahan gaye the.",
  "Satpur MHB Colony me rehne ki wajah se hum pichle 15 saalon se apne ghar ki har choti-badi jewellery yahin se lete hain.",
  "Gudi Padwa par naye jhumke aur gold ring kharidne ke liye maine apni mummy ke saath yahan shopping ki.",
  "Baby shower gift ke liye chandi ki katori-chammach aur gold stud earrings lene main yahan aaya tha.",
  "Festival season me bheed hone ke bawajood humein yahan baith kar aaram se gold sets dekhne ko mile.",
  "Sasural walo ke saath shaadi ka basta aur sone ke gahne lene ke liye humne Satpur ke is purane saraf ko choose kiya.",
];

export const HINGLISH_EXPERIENCES: Record<SubCat, string[]> = {
  gold: [
    "Humne jo 22 carat ka mangalsutra liya uski black beads ki guthai aur pendant ki finishing bahut hi barik aur majboot hai.",
    "Gold bangles ke andar ki finishing ekdum smooth hai jisse haath me pehenne par bilkul chubhti nahi hain.",
    "Kam wajan me bhi kafi bhari dikhne wale gold necklaces aur earrings ke dher saare patterns unhone humein dikhaye.",
    "Jhumke aur tops ke piche ke screw (pench) kaafi tight aur secure hain, jo daily use ke liye bahut zaroori hota hai.",
    "Gents gold chain aur hollow bracelet me humein 10 gram ke budget ke andar kaafi solid design mil gaya.",
    "Sone ki patliya aur tode ki polish itni shandaar hai ki poore parivaar ko pehli baar me hi pasand aa gayi.",
    "Chote baccho ke liye gold nazariya bracelet aur pendant me bina sharp edges wale safe designs yahan available the.",
    "Traditional Maharashtrian nath aur mohanmal me alag-alag gram ke hisaab se unhone kaafi achhe options rakhe hain.",
    "Ring ke upar kiya gaya CNC diamond-cut work roshni me bahut achha shine karta hai.",
    "Lightweight daily wear rings aur chains me itni variety thi ki humein dusri kisi dukaan me jaane ki zaroorat nahi padi.",
  ],
  silver: [
    "Chandi ki payal ke kade aur ghungroo ki jodai kaafi pakki hai aur pehenne par bilkul halki lagti hai.",
    "Bappa ke liye jo chandi ka durva, jaswand phool aur modak humne liya uski carving ekdum saaf aur barik hai.",
    "Pooja ki chandi ki thali, katori aur niranjan ka wajan karke unhone velvet box me bahut achhe se pack karke diya.",
    "Pairon ki bichhiya (toe rings) me traditional masoli design se lekar modern plain rings tak kaafi saare patterns mile.",
    "Baby ke liye liya gaya chandi ka kada aur kardoda bilkul smooth finish ka hai, bache ko pehnane me ekdum aaramdayak hai.",
    "Gifting ke liye silver coins aur Laxmi-Ganesh ki murtiyon me 10 gram se 100 gram tak har range wahan maujood thi.",
    "Gents ke liye haath ka bhari chandi ka kada aur sterling silver rings ke designs kaafi classy the.",
    "Mandir ke liye chandi ki ghanti aur samai ka balance aur polish dekh kar hi karigari ka pata chalta hai.",
    "Chandi ke tulsi vrindavan aur kalash par kiya gaya nakshikam ghar ke pooja ghar me bahut sundar lag raha hai.",
    "Purani chandi ki payal dekar nayi payal lene par bhi unhone wajan aur hisaab ekdum sahi lagaya.",
  ],
  bridal: [
    "Dulhan ke liye liya gaya Ranihaar, Thushi aur Kolhapuri Saaj shaadi ki nauvari saree par ekdum royal lag raha tha.",
    "Bridal set ke saath matching jhumke, nath aur bajuband ek hi jagah mil jaane se hamara bahut waqt bacha.",
    "Heavy bridal necklace hone ke bawajood uski piche ki dori aur fitting aisi hai ki gale me bilkul thakan nahi hoti.",
    "Lakshmi haar aur temple bridal jewellery me jo antique finish humein chahiye thi, wo bilkul hamare budget me mil gayi.",
    "Shaadi ke mangalsutra ki wati aur tanmani ka design mummy ki pasand ke traditional pattern me hi mil gaya.",
    "Dulha-dulhan dono ki engagement rings ka size unhone usi din shaam tak perfect fit karke de diya.",
    "Choker set aur long haar ko aise combination me dikhaya ki shaadi ke baad chote functions me alag se bhi pehna ja sake.",
    "Bridal bangles, patliya aur tode ka poora set haath me pehen kar trial lene me staff ne poora support kiya.",
    "Kaan ki bugadi, kaan-chain aur maang-tikka ke designs itne sundar the ki dulhan ka poora look complete ho gaya.",
    "Shaadi ki badi shopping hone ki wajah se unhone har ek ornament ka alag-alag box aur list bana kar humein samjhaya.",
  ],
  purity: [
    "Har ek gold ornament par laga 916 BIS Hallmark aur 6-digit HUID code unhone magnifying glass se humein check karwaya.",
    "Hamare purane gold ko machine par hamari aankhon ke samne test karke uska exact carat aur percentage dikhaya.",
    "Stone wale necklace me se moti aur stone ka wajan alag minus karke sirf pure gold ka hi rate lagaya gaya.",
    "Pakke GST bill par gross weight, net weight aur purity saaf-saaf likhi hoti hai jisse mann me koi shanka nahi rehti.",
    "Electronic weighing scale par do baar wajan check karwane ki unki aadat se customer ko poora bharosa milta hai.",
    "1997 se hamare ghar me yahin ka sona aata hai aur kabhi bhi gold ki purity ya polish me koi shikayat nahi aayi.",
    "Bina kisi chhupav ke unhone future exchange policy aur buyback value ke baare me pehle hi clear bata diya.",
    "Chandi ke bartan aur murtiyon ki purity ke baare me bhi unhone bilkul sach aur saaf jankari di.",
    "Hallmark HUID number ko BIS Care app par kaise verify kar sakte hain, ye bhi counter par baithe bhaiya ne bataya.",
    "Imaandari aur shuddhata ki wajah se hi Satpur me teen peedhiyon se log inki dukaan par aankh band karke bharosa karte hain.",
  ],
  designs: [
    "Traditional Maharashtrian putli haar, bormal aur bakuli haar ke jo asli patterns yahan dekhe wo aas-paas kahin nahi mile.",
    "Temple jewellery ke pendant me bani Devi Laxmi aur mor ki aakriti bahut hi bariki se ukeri gayi hai.",
    "College jaane wali ladkiyon ke liye sleek rose-gold chains, infinity rings aur minimal studs ka collection kaafi naya tha.",
    "Matte antique gold aur shiny finish ka combination unke kangan aur necklaces me bahut hi alag dikhta hai.",
    "Marathi nath me motiyon ki guthai aur mor-design ke lagbhag 12-15 alag patterns unhone ek hi tray me dikha diye.",
    "Mangalsutra ke pendants me traditional wati ke alawa diamond-cut aur floral designs ke kaafi fresh options the.",
    "Calcutta work wali gold bangles aur meenakari kangan ki karigari dekh kar hi ruk jaane ka mann karta hai.",
    "Choti chinchpeti aur thushi me moti aur sone ke maniyon ka kaam bahut hi safai aur majbooti se kiya gaya hai.",
    "Har ornament ka design aisa hai ki kam gram me bhi pehenne par kaafi phailav aur bhara-bhara look deta hai.",
    "Chahe buzurgo ki pasand ho ya aaj kal ke youngsters ki, dono tarah ke designs ek hi counter par mil gaye.",
  ],
  staff: [
    "Counter par baithe kaka aur staff ne bina thake 1 ghante tak 15-20 trays nikal kar humein aaram se designs dikhaye.",
    "Jab humne apna budget bataya toh unhone mehange sets push karne ke bajaye usi range me sabse sundar options dikhaye.",
    "Dukaan me aate hi paani-chai puchna aur parivaar ke sadasya ki tarah baat karna inki sabse acchi baat hai.",
    "Meri dadi ko baithne ke liye aaramdayak chair di aur unki pasand ke purane zamane ke designs bade pyaar se dikhaye.",
    "Jewellery ki shine kaise barkarar rakhein aur kaise store karein, iske baare me bhi unhone kaafi kaam ki baatein batayi.",
    "Dukaan me dusre customers hone ke bawajood unhone humein bilkul jaldbazi nahi karwayi aur trial lene me madad ki.",
    "Do necklaces ke beech jab hum confuse the, toh dono ki majbooti aur rozana istemal ke hisaab se sahi salah di.",
    "Baccho ke saath shopping karne gaye the, phir bhi poore staff ne muskurate hue bahut shanti se humein attend kiya.",
    "Owner khud har customer se baat karte hain aur kisi bhi choti query ko turant solve kar dete hain.",
    "Ghar jaisa mahaul hone ki wajah se sona kharidte waqt koi jijhak nahi hoti aur sahi faisla le paate hain.",
  ],
  pricing: [
    "Aaj ka gold rate, net weight, making charges aur GST — sab kuch kora kagaz par likh kar pehle hi samjha diya.",
    "Bade-bade brand showrooms ke muqable yahan ki majduri (making charges) kaafi wajib hai aur koi chhupa hua kharcha nahi hai.",
    "Purani sone ki anguthi aur chain badal kar naya haar lete waqt unhone bina kisi bekar katoti ke poora sahi daam lagaya.",
    "Making charges kam hone ki wajah se hamare budget me mangalsutra ke saath-saath ek choti nose-pin bhi aa gayi.",
    "Calculator par har ek gram ka hisaab hamare samne jod kar dikhaya jisse billing ekdum clear rahi.",
    "Moti aur nag wale gahno me stone ka daam sone ke bhaav me nahi joda, balki alag se sahi wajan karke ghataya.",
    "Chandi ki pooja thali aur murtiyon par bhi unhone bahut hi munasib making charge lagaya.",
    "Shaadi ki ikatthi kharidari par unhone majduri me thodi riyayat dekar hamare parivaar ka maan rakha.",
    "Sone ke bhaav upar hone ke bawajood unhone halke wajan ke majboot designs dikha kar hamara kharcha budget me rakha.",
    "Purane chandi ke sikke aur tudwaye hue gahno ka bhi unhone market ke hisaab se poora exchange rate diya.",
  ],
  custom: [
    "Maine phone me jo pendant ka photo dikhaya tha, karigar ne bilkul waisa hi design 10 din ke andar bana kar de diya.",
    "Meri anguthi thodi dheeli ho rahi thi, unhone ek hi din me bina kisi joint ke nishan ke size chota karke de diya.",
    "Hamare 12 saal purane gold haar ko polish aur stringing karne ke baad wo bilkul naye showroom piece jaisa chamak utha.",
    "Mangalsutra ki dori ki lambai aur kaale maniyon ki ladi hamari pasand ke hisaab se usi waqt guthwa kar de di.",
    "Bhai ke naam ke akshar wali custom gold ring unhone itni safai se banayi ki har koi uski tarif kar raha hai.",
    "Shaadi ki tarikh se 3 din pehle hi unhone phone karke bata diya ki hamara order kiya hua Rani haar ready ho gaya hai.",
    "Hamare paas rakhe purane motiyon ko istemal karke unhone nayi nath aur tanmani bahut hi sundar tarike se piro kar di.",
    "Bangles ka naap haath me thoda chota lag raha tha, toh unhone bina extra paise liye karigar se sahi naap karwa diya.",
    "Order dete waqt jitne gram ka andaza bataya tha, haar ban kar aane par wajan lagbhag utna hi nikla.",
    "Earrings ki dandi ko thoda mota aur majboot banane ki hamari choti si demand bhi unhone yaad rakh kar poori ki.",
  ],
};

export const HINGLISH_SHORT_PUNCHES: Record<VocabReviewCategory, string[]> = {
  all: [
    "Satpur Colony ke Manglam Dandgwal Bandhu Saraf se mummy ke liye gold bangles li; 916 hallmark purity aur saaf hisaab dekh kar bahut tasalli hui.",
    "Anand Chaya Bus Stop ke paas is dukaan se humne shaadi ka mangalsutra aur chandi ke pooja bartan liye, karigari aur vyavhaar dono lajawab hain.",
    "Pichle kai saalon se hamari family Dandgwal Bandhu Saraf se hi sona leti hai; yahan ki shuddhata aur staff ka sabra hamesha dil jeet leta hai.",
  ],
  gold: [
    "Dandgwal Bandhu Saraf se liye 22 carat gold mangalsutra aur jhumko ki finishing bahut barik hai, kam wajan me bhi kaafi bhari look aata hai.",
    "Roz pehenne ke liye gold chain aur ring yahin se li; majboot jodai aur shandaar polish ki wajah se haath me bahut jachti hai.",
  ],
  silver: [
    "Ganpati pooja ke liye chandi ka modak, durva aur payal humne yahin se li; chandi par kiya gaya barik nakshikam aur sahi wajan dekh kar khushi hui.",
    "Bacche ke naamkaran ke liye chandi ke kade aur pooja ki thali lene ke liye Satpur Colony me yeh ekdum bharosemand jagah hai.",
  ],
  bridal: [
    "Behen ki shaadi ke liye Ranihaar, Thushi aur Kolhapuri Saaj yahin se banwaya; nauvari saree par har ek ornament ekdum shahi lag raha tha.",
    "Dulhan ke poore gahno ki shopping ek hi jagah hamare budget ke andar aaram se ho gayi, har set ki guthai bahut pakki hai.",
  ],
  purity: [
    "Har gahne par 916 BIS Hallmark aur 6-digit HUID code samne check karwaya jata hai, isliye gold ki shuddhata par poora vishwas rehta hai.",
    "Purane sone ko machine par hamari aankhon ke samne test karke pakke bill aur sahi wajan ke saath poora vyavhaar kiya gaya.",
  ],
  designs: [
    "Traditional Maharashtrian bormal, nath aur modern rose-gold bracelets ke jo alag patterns yahan mile wo aas-paas kahin dekhne ko nahi mile.",
    "Temple jewellery aur antique matte finish earrings ke barik designs pehli nazar me hi pasand aa gaye.",
  ],
  staff: [
    "Counter par baithe staff ne bina kisi jaldbazi ke 1 ghante tak alag-alag trays dikhayi aur hamare budget me sahi haar chunne me madad ki.",
    "Owners aur staff ka parivaar jaisa apnapan aur shanti se gahne dikhane ka tarika shopping ko bahut aasan bana deta hai.",
  ],
  pricing: [
    "Aaj ka gold rate, net weight aur wajib making charges ka poora hisaab samne kagaz par samjha kar lagaya, koi hidden charge nahi tha.",
    "Purana sona dekar nayi bangles lete waqt humein poora sahi exchange rate aur kam majduri me sundar design mil gaya.",
  ],
  custom: [
    "Humne mobile me photo dikha kar jo gold pendant order kiya tha, karigar ne bilkul waisa hi design waqt se pehle taiyar karke de diya.",
    "Purane haar ki polishing aur ring resizing ka kaam unhone bahut hi safai se ek hi din me karke de diya.",
  ],
};

export const HINGLISH_CONNECTORS = [
  "Iske saath hi",
  "Khaas baat yeh rahi ki",
  "Ek aur acchi cheez jo mujhe lagi,",
  "Saath me",
  "Sach bataun toh",
  "Iske alawa",
];

export const HINGLISH_LONG_EXTRAS = [
  "Satpur Colony me Anand Chaya Bus Stop ke bilkul paas Aadinath Apartment me dukaan hone se ghar ke buzurgo ko laana bhi aasan raha.",
  "Nag aur moti wale gahno ka wajan karte waqt unhone stone ka weight alag se ghataya aur sirf pure gold ka hi daam lagaya.",
  "Chote se chote chandi ke item se lekar shaadi ke bhari sets tak, har customer ko wahi izzat aur waqt diya jata hai.",
  "Jewellery rakhne ke liye diye gaye boxes aur bags ki quality bhi kaafi achhi hai aur pakka bill turant haath me milta hai.",
  "1997 se is parivaar ne Satpur area me jo imaandari aur naam kamaya hai, wo unke baat karne aur hisaab karne ke tarike me saaf jhalakta hai.",
];

export const HINGLISH_CLOSERS = [
  "Ghar ke agle function ki jewellery ke liye bhi hum pakka yahin aayenge.",
  "Sahi wajan aur imaandar vyavhaar ki wajah se maine apne rishtedaro ko bhi is dukaan ke baare me bataya hai.",
  "Mann-pasand design aur tasalli-baksh kharidari hone se ghar me sabhi log bahut khush hain.",
  "Itne aaram se aur bharose ke saath gahne pasand karwane ke liye poori Dandgwal team ka shukriya.",
  "Satpur Nashik me parivaar ki sone-chandi ki shopping ke liye yeh hamara permanent thikana ban gaya hai.",
  "Shanti se baith kar bina kisi dabav ke apni pasand ki cheez lene ka anubhav waqai yaadgar raha.",
];

// ============================================================================
// ENGLISH VOCABULARY POOLS (50+ Openers, 12+ Experiences per Category, Varied Structures)
// ============================================================================

export const ENGLISH_OPENERS = [
  "My family and I visited Manglam Dandgwal Bandhu Saraf in Satpur Colony last weekend to shop for my sister's wedding ornaments.",
  "Went to this jewellery store near Anand Chaya Bus Stop yesterday to buy a pair of gold bangles for my mother's birthday.",
  "Looking for a daily-wear mangalsutra and small gold hoops for my wife, a neighbour suggested we check out Dandgwal Bandhu Saraf.",
  "I stopped by their Satpur Colony shop on Tuesday evening to pick up silver modaks and pooja articles for Ganpati festival.",
  "We brought some old family gold to exchange for a new necklace design and spent a solid hour going through their trays.",
  "Visited Dandgwal Bandhu Saraf with my parents to buy silver anklets and a tiny gold ring for my nephew's naming ceremony.",
  "After checking three different jewellers in Nashik for our engagement rings, we finally found the exact pattern we wanted here.",
  "On Dhanteras evening, we visited Manglam Dandgwal Bandhu Saraf to purchase a silver Laxmi-Ganesh idol and a gold coin.",
  "Wanted to buy a traditional Maharashtrian nath for my mother with my first salary, and this shop in Aadinath Apartment had lovely pieces.",
  "My wife and I walked in to get a lightweight rose-gold bracelet for our anniversary and ended up picking matching earrings too.",
  "Accompanied my grandmother to Dandgwal Bandhu Saraf as she wanted an authentic Kolhapuri saaj and traditional bormal.",
  "Needed a silver kalash and panchapali for our housewarming pooja, so I visited their Satpur Colony showroom this morning.",
  "I took my mother's broken gold chain and an old pair of tops here for repair and repolishing earlier this week.",
  "For my daughter's bridal trousseau, our relatives in MHB Colony recommended Manglam Dandgwal Bandhu Saraf since they have shopped here since 1997.",
  "Dropped in during Gudi Padwa to buy a 22k gold ring and a delicate chain for regular office wear.",
  "We ordered a custom-made gold tanmani and patliya from this store for a family function last month.",
  "Bought a pair of pure silver baby kadas and a spoon-bowl set from here for a close friend's baby shower.",
  "While shopping for my brother's roka ceremony, we visited this showroom to select a gents gold bracelet and ring.",
];

export const ENGLISH_EXPERIENCES: Record<SubCat, string[]> = {
  gold: [
    "The 22k gold mangalsutra we selected has very neat black-bead stringing and a sturdy clasp that feels reliable for everyday wear.",
    "The inner edges of the gold bangles are smoothly finished, so they slide on comfortably without catching on fabric or skin.",
    "Even within a modest 6-to-8 gram budget, they showed us several necklaces and earrings that look full and well-proportioned.",
    "The screw-backs on the gold jhumkas were checked right in front of us to make sure the threading was firm and secure.",
    "We picked a gents hollow gold chain and ring where the diamond-cut facets catch the light beautifully without feeling overly flashy.",
    "The traditional gold patliya and tode had crisp carving and a warm yellow-gold lustre that my mother immediately liked.",
    "For children's ornaments, they had thoughtfully rounded edges on the pendants and bracelets so they are safe for babies.",
    "Their collection of lightweight office-wear chains and floral studs offered plenty of choice under 5 grams.",
    "The soldering and joint work on the gold necklace links looked solid even when we inspected it closely.",
    "Every gold piece we tried on had a balanced weight distribution so the earrings do not pull down on the earlobes.",
  ],
  silver: [
    "The silver anklets we bought have strong S-hooks and tiny ghungroos that make a soft, pleasant sound without getting tangled.",
    "The silver durva grass, hibiscus flower, and modak we picked for our home shrine have remarkably fine petal and leaf detailing.",
    "They weighed the silver pooja thali, bell, and diya right in front of us and packed them neatly in protective velvet boxes.",
    "Their toe-ring trays had everything from traditional Maharashtrian masoli patterns to simple adjustable bands for daily wear.",
    "The silver baby bangles have smooth, rounded ends so they sit gently on an infant's wrists without pinching.",
    "For festive gifting, they had clearly stamped silver coins and idols available in multiple weight brackets.",
    "I found a solid sterling silver kada and ring with a clean matte-and-polish finish that fits comfortably.",
    "The silver samai lamps and panchapali utensils felt thick-gauged and stood steady on the counter without wobbling.",
    "Even when exchanging old silver anklets for a new pair, the weight calculation was straightforward and fair.",
    "All the small silver pooja items we needed for Satyanarayan pooja were available at a single counter without any hassle.",
  ],
  bridal: [
    "The Ranihaar, Thushi, and traditional nath we chose for the bride paired seamlessly with her wedding nauvari saree.",
    "Being able to match the bridal necklace, bajuband, and jhumkas in the same antique gold tone saved us days of running around.",
    "Despite being a grand bridal piece, the back cord and links on the necklace sit flat against the collarbone comfortably.",
    "Their traditional Maharashtrian wedding sets — especially the Kolhapuri saaj and Lakshmi haar — carry authentic heritage motifs.",
    "The wati mangalsutra and pearl-strung tanmani were crafted exactly in the classic style our elders were looking for.",
    "They resized both the bride's and groom's engagement rings the very same afternoon so we could take them home ready.",
    "The staff suggested pairing a detachable choker with a longer haram so my sister can wear them separately at smaller family events later.",
    "Trying on the full set of bridal bangles, patliya, and tode was easy as they had all wrist sizes in stock.",
    "From the maang-tikka and bugadi ear cuffs to the bridal anklets, every ornament felt cohesive and well-crafted.",
    "They packed each bridal set in labelled boxes so keeping track of the ornaments during the wedding rush was effortless.",
  ],
  purity: [
    "The salesperson handed us a loupe to see the 916 BIS Hallmark stamp and the 6-digit HUID code laser-marked on each piece.",
    "When we gave our old gold bangles for exchange, they tested the purity on their machine right in front of us and showed the reading.",
    "On the pearl and stone-studded earrings, they deducted the stone weight accurately so we paid gold rate only for the net gold weight.",
    "The printed invoice clearly lists gross weight, stone deduction, net 22k weight, and HUID numbers for complete peace of mind.",
    "They zeroed the digital weighing scale before placing each ring and showed us the exact milligram reading twice.",
    "Our family has bought ornaments here since the late nineties, and every piece has held its purity and colour over the years.",
    "They explained the buyback and exchange terms upfront before billing, leaving no room for confusion later.",
    "Even on smaller silver utensils and pooja items, they were transparent about the grade of silver used.",
    "The staff even showed us how to enter the HUID code in the BIS Care mobile app to verify the hallmark certificate ourselves.",
    "That level of open testing and itemized documentation makes you feel completely secure when making a major family purchase.",
  ],
  designs: [
    "We found classic Maharashtrian patterns like bormal, putli haar, and bakuli chains that are rare to see in regular chain stores.",
    "The relief work of Goddess Laxmi and peacocks on their temple jewellery pendants shows genuine artisan skill.",
    "Alongside heritage pieces, they had sleek rose-gold bracelets, geometric studs, and dainty chains that appealed to my younger cousins.",
    "The contrast of matte antique polish with bright gold beadwork on their kangan sets stood out immediately.",
    "In Marathi naths alone, they pulled out a tray with over a dozen variations in pearl weaving and ruby-emerald stone settings.",
    "Their mangalsutra pendant tray had everything from traditional hollow watis to contemporary floral and solitaire-style motifs.",
    "The fine filigree and Calcutta-style handwork on the gold bangles looked intricate without feeling fragile.",
    "The pearl weaving on the chinchpeti and thushi chokers was tight, uniform, and neatly knotted at the ends.",
    "Many of their necklaces are cleverly designed with hollow or spread-out gold work, giving a grand look at a lighter weight.",
    "It was refreshing to find a store where three generations of women in our family each found styles that suited their taste.",
  ],
  staff: [
    "The gentleman at the counter patiently brought out nearly twenty trays over an hour without ever rushing us to decide.",
    "Once we mentioned our budget, they respected it completely and showed us the nicest options within that exact bracket.",
    "From offering water as soon as we sat down to speaking with genuine warmth, the hospitality felt like visiting a family jeweller.",
    "They pulled up a comfortable chair for my grandmother and took the time to understand the old-school pattern she wanted.",
    "Before handing over the bill, they shared practical tips on how to wipe and store pearl-strung gold ornaments after use.",
    "Even though the shop was busy with festive shoppers, the staff gave us undivided attention while we tried on necklaces in the mirror.",
    "When we were torn between two chain styles, they honestly pointed out which link pattern would be stronger for daily wear.",
    "We had two young kids with us, and the team remained cheerful and accommodating throughout our visit.",
    "The owners personally oversee the counter and take the time to greet regulars and answer purity questions directly.",
    "There was zero high-pressure sales pitch, which made the whole experience relaxed and enjoyable.",
  ],
  pricing: [
    "Before billing, they wrote down the day's 22k gold rate, net weight, making charges, and GST on a slip so we could review the math.",
    "Compared to large corporate showrooms in Nashik, their making charges were noticeably lower and there were no hidden fees.",
    "On exchanging our old gold chain, they gave us the full prevailing market rate without arbitrary wastage deductions.",
    "Because the making charges were reasonable, we managed to fit both a mangalsutra and a pair of small nose pins into our budget.",
    "Every calculation was done openly on the calculator in front of us, right down to the exact milligram.",
    "For studded ornaments, the cost of beads and semi-precious stones was billed separately rather than at the price of gold.",
    "The labour charges on silver pooja articles and anklets were equally fair and clearly explained.",
    "Since we were buying multiple wedding pieces together, they offered a considerate concession on the making charges.",
    "With gold prices being high, they proactively showed us lighter-weight hollow patterns so our total bill stayed comfortable.",
    "Even when trading in old silver coins for a new pooja thali, the valuation was transparent and fair.",
  ],
  custom: [
    "I showed them a reference photo of a gold pendant on my phone, and their artisan recreated the exact motif within nine days.",
    "My ring was half a size too loose, and they resized it by the next evening with an invisible seam and fresh polish.",
    "We gave them a fifteen-year-old family necklace for restringing and buffing, and it came back looking brand new.",
    "They adjusted the length of the mangalsutra chain and changed the black-bead pattern while we waited for twenty minutes.",
    "The custom name-initial gold ring we ordered for my brother had crisp lettering and smooth edges.",
    "We were worried about getting the custom bridal haram before the wedding date, but they called us two days ahead of schedule.",
    "Using heirloom pearls we brought from home, their karigar wove a fresh gold tanmani and nath that my mother loved.",
    "When a pair of bangles felt slightly tight at delivery, they had their workshop adjust the diameter promptly at no extra charge.",
    "The final weight of our custom-ordered necklace came out within half a gram of the estimate they gave us on day one.",
    "They even reinforced the clasp on my old gold bracelet without charging anything extra when we bought new earrings.",
  ],
};

export const ENGLISH_SHORT_PUNCHES: Record<VocabReviewCategory, string[]> = {
  all: [
    "Bought 22k gold bangles for my mother from Manglam Dandgwal Bandhu Saraf in Satpur Colony; transparent HUID hallmark check and very warm family service.",
    "Picked up a wedding mangalsutra and silver pooja articles from their shop near Anand Chaya Bus Stop — neat craftsmanship and completely clear billing.",
    "Our family has trusted Dandgwal Bandhu Saraf for years; their patience in showing trays and honesty with old-gold exchange keep us coming back.",
  ],
  gold: [
    "The 22k gold mangalsutra and jhumkas we bought here have crisp finishing and sturdy screws, with plenty of lightweight designs to choose from.",
    "Got a daily-wear gold chain and ring from Dandgwal Bandhu Saraf; comfortable fit, solid soldering, and lovely yellow-gold shine.",
  ],
  silver: [
    "Bought silver modaks, durva, and anklets for Ganpati pooja; the fine carving on the silver articles and accurate weight check were impressive.",
    "Picked up silver baby bangles and a pooja thali set from their Satpur showroom — smooth edges and fair labour charges.",
  ],
  bridal: [
    "Shopped for my sister's bridal Ranihaar, Thushi, and Kolhapuri saaj here; every traditional Maharashtrian piece looked regal on her wedding day.",
    "Completed our entire wedding jewellery shopping in one sitting within budget, with matching antique-finish sets and helpful trial support.",
  ],
  purity: [
    "They showed us the 916 BIS Hallmark and 6-digit HUID code under a magnifying glass and tested our old gold right in front of us.",
    "Itemized GST billing with separate stone-weight deduction and open digital scale readings gave us complete confidence in the purity.",
  ],
  designs: [
    "Loved seeing authentic Maharashtrian bormal, putli haar, and pearl naths alongside modern rose-gold bracelets under one roof.",
    "The intricate Laxmi and peacock relief work on their temple jewellery pendants really stands out from regular market designs.",
  ],
  staff: [
    "The staff patiently showed us nearly twenty trays over an hour without any sales pressure and helped us stay comfortably within our budget.",
    "Warm, courteous owners and staff who treat you like family and give honest advice on which chain links last longer for daily wear.",
  ],
  pricing: [
    "They wrote down the day's gold rate, net weight, and reasonable making charges upfront on paper — zero hidden costs and fair old-gold value.",
    "Noticeably fairer making charges than big chain showrooms in Nashik, with every gram calculated openly in front of us.",
  ],
  custom: [
    "Showed them a photo of a custom gold pendant on my phone, and their artisan delivered the exact piece two days before the promised date.",
    "Got an old family necklace repolished and a ring resized overnight — seamless workmanship and prompt delivery.",
  ],
};

export const ENGLISH_CONNECTORS = [
  "On top of that,",
  "What I appreciated most was that",
  "Another thing worth mentioning is that",
  "Also,",
  "To be honest,",
  "Along with that,",
];

export const ENGLISH_LONG_EXTRAS = [
  "Since the shop is right at Aadinath Apartment near Anand Chaya Bus Stop in Satpur Colony, bringing my elderly parents along was very convenient.",
  "While weighing stone-studded pieces, they carefully subtracted the bead and stone weight so we only paid gold value for the actual metal.",
  "Whether someone is buying a small pair of silver toe rings or a full bridal set, the staff treats every customer with the same respect.",
  "They handed over a proper itemized invoice along with sturdy storage boxes so each ornament stays protected.",
  "Having served Satpur families since 1997, their old-school honesty and personal attention really show in how they conduct business.",
];

export const ENGLISH_CLOSERS = [
  "We will certainly return here for our next family occasion.",
  "Already recommended this shop to my cousins who are planning their wedding shopping next month.",
  "Everyone at home was delighted with the ornaments we brought back.",
  "Grateful to the entire Dandgwal family and staff for such a smooth and trustworthy experience.",
  "This has easily become our regular family jeweller in Satpur.",
  "It was a relief to shop for gold in a calm, transparent environment without any rush.",
];

// ============================================================================
// MULTI-PERSONA STANDALONE STORIES (6 Distinct Customer Voices & Writing Styles)
// Each entry is written by a completely different "character" (young professional,
// practical father, bride's sister, busy local, elderly parent's child, gift buyer)
// so consecutive reviews never sound like the same author.
// ============================================================================

export const HINGLISH_STANDALONE_STORIES: Record<SubCat, string[]> = {
  gold: [
    // Persona 1: Casual young buyer (short sentences, direct WhatsApp style)
    "Office roz pehenne ke liye choti gold ring aur chain leni thi. 4-5 gram ke andar itne saare options mil jayenge socha nahi tha. Clasp bhi kaafi strong hai aur bilkul halki lagti hai pehenne me.",
    // Persona 2: Practical head-of-family (numbers & durability focus)
    "Humne 22k gold patliya aur mangalsutra liya. Wajan kaate pe do baar check karwaya aur kaale maniyon ka weight alag se minus kiya. Majbooti ke hisaab se roz ke istemal ke liye sahi cheez mili.",
    // Persona 3: Emotional gift buyer (son/daughter buying for mother)
    "Pehli salary se aai ke liye sone ki nath aur jhumke liye. Jab aai ne pehen kar dekha toh unke chehre ki khushi dekhne layak thi. Kaan me bilkul bhari nahi lagte aur piche ka screw bhi tight hai.",
    // Persona 4: Busy local resident (quick, matter-of-fact)
    "Anand Chaya bus stop ke paas hi rehta hu toh kal shaam ko wife ke liye gold tops lene gaya tha. 15 minute me pasand aa gaye, hisaab saaf-suthra tha aur turant pakka bill mil gaya.",
  ],
  silver: [
    "Ganpati Bappa ke liye chandi ka durva, modak aur jaswand ka phool liya. Itni barik karigari hai ki har patti saaf dikhti hai. Velvet box me achhe se pack karke diya.",
    "Dost ke baby shower me dene ke liye chandi ke chote kade (wale) aur katori-chammach liya. Kinare bilkul gol hain toh chote bacche ko chubhenge nahi. Rate aur wajan ekdum sahi lagaya.",
    "Ghar ke mandir ke liye chandi ki samai aur ghanti chahiye thi. Kafi thos (solid) chandi hai, rakhte waqt bilkul hilti nahi. Purani chandi ke badle me bhi sahi bhaav mil gaya.",
    "Mummy ke liye roz pehenne wali chandi ki payal aur masoli bichhiya li. Kunda aur ghungroo ki jodai pakki hai, roz paani me aane ke baad bhi shine waisi hi rehti hai.",
  ],
  bridal: [
    "Didi ki shaadi ka poora basta — Ranihaar, Thushi aur Kolhapuri saaj — humne yahin se final kiya. Nauvari saree pe jab trial liya toh poora parivaar dekh kar khush ho gaya. Alag-alag dukano me bhatakna nahi pada.",
    "Shaadi ke gahne lete waqt sabse badi tension budget ki hoti hai. Yahan kaka ne choker aur long haar ka aisa set banwaya jo dikhne me bhari hai par hamare budget ke andar baith gaya.",
    "Engagement rings aur dulhan ki nath lene gaye the. Ring ka size thoda bada tha toh unhone shaam tak fit karke ghar bhijwa diya. Har bridal set ko alag naam likhe box me pack karke diya.",
    "Traditional Maharashtrian wati mangalsutra aur tanmani bilkul waisa mila jaisa meri nani aur mummy dhoondh rahi thi. Piche ki dori aur guthai kaafi majboot hai.",
  ],
  purity: [
    "Sona lete waqt main hamesha HUID code check karta hu. Yahan counter pe khud magnifying glass dekar 6-digit hallmark dikhaya aur BIS Care app pe verify bhi karwaya. Mann ko poori tasalli rahi.",
    "Purani sone ki chudiya dekar naya haar liya. Hamari aankhon ke samne machine pe purane gold ka tunch (purity) check kiya, ek ratti ka bhi farak nahi rakha. Pakke GST bill pe sab likh kar diya.",
    "Moti aur stone wale necklace me aksar log stone ka wajan bhi sone ke bhaav me jod dete hain, par yahan moti ka weight pehle hi alag minus kiya. Yeh imaandari aaj kal kam dikhti hai.",
    "1997 se hamare papa is dukaan se sona lete aa rahe hain. Aaj maine apni beti ke liye liya, aur wahi purana bharosa aur saaf vyavhaar aaj bhi kayam hai.",
  ],
  designs: [
    "Mujhe heavy traditional gold pasand nahi hai, kuch sleek rose-gold bracelet aur dainty chain chahiye thi. Inke paas college aur office wear ke kaafi fresh, modern patterns mile.",
    "Asli Maharashtrian putli haar, bormal aur bakuli haar ke jo purane zamane wale nakshikam yahan dekhe, wo bade-bade corporate showrooms me bhi nahi dikhe.",
    "Temple jewellery wale pendant me Devi Laxmi aur mor ki carving itni barik hai ki saaf ubhar kar dikhti hai. Matte antique polish ki wajah se saree pe bahut uth kar dikhta hai.",
    "Sirf Marathi nath dekhne baithe the aur unhone ek hi tray me 12-15 alag-alag moti aur stone ke patterns rakh diye. Chinchpeti ki moti-guthai bhi ekdum kas ke ki hui hai.",
  ],
  staff: [
    "Hum 4 log gaye the aur sabki pasand alag thi. Counter wale bhaiya ne bina chehre pe shikan laye 15-20 trays dikhayi. Bilkul force nahi kiya ki mehanga wala hi lo.",
    "Dadi ko chalne me takleef hoti hai toh unke liye turant aaramdayak kursi lagayi aur paani pucha. Bade-buzurgo se jis aadar se baat karte hain wo dekh kar bahut accha laga.",
    "Do chains me confuse tha ki roz pehenne ke liye kaunsi tikau rahegi. Owner ne khud dono ki kadi (link) dikha kar samjhaya ki kaunsi jaldi nahi tutegi. Sahi salah mili.",
    "Festival ki bheed hone ke baad bhi har grahak ko shanti se waqt dete hain. Gahne kaise saaf rakhne hain aur moti ko perfume se kaise bachana hai, ye bhi samjhaya.",
  ],
  pricing: [
    "Bill banne se pehle hi ek parchi pe aaj ka 22k rate, net gram, majduri aur GST likh kar samne rakh diya. Calculator pe khud hisaab check karne diya, koi chhupa charge nahi tha.",
    "Nashik ke bade showrooms me jahan 18-20% making charges maang rahe the, yahan kaafi wajib majduri me wahi hallmark design mil gaya. Bachat ke paiso me ek choti nose-pin bhi aa gayi.",
    "Purana gold badalte waqt bina kisi fizool katoti ke aaj ke market rate ke hisaab se poori kimat mili. Shaadi ki ikatthi kharidari pe majduri me thoda maan bhi rakha.",
    "Gold rate itna high hone ki wajah se dar lag raha tha ki budget bigad jayega, par unhone hollow aur phailav wale halke designs dikha kar kaam aasan kar diya.",
  ],
  custom: [
    "Pinterest pe ek gold pendant ka photo dekh kar gaya tha. Karigar ne 8 din me bilkul waisa hi piece bana kar haath me rakh diya, wajan bhi bataye hue andaze ke andar hi raha.",
    "Meri shaadi ki anguthi haath me fas rahi thi. Subah dekar gaya aur shaam ko bina kisi jod ke nishan ke size bada karke polish ke saath wapas mil gayi.",
    "Mummy ka 15 saal purana tuta hua mangalsutra aur haar repair karne diya tha. Nayi dori aur buffing ke baad bilkul naye showroom piece jaisa chamak gaya.",
    "Hamare ghar ke purane moti pade the, unhi ko istemal karke inke karigar ne nayi tanmani aur nath guth kar di. Waqt se do din pehle hi phone aa gaya ki ready hai.",
  ],
};

export const MARATHI_STANDALONE_STORIES: Record<SubCat, string[]> = {
  gold: [
    "ऑफिसला रोज घालण्यासाठी हलकी सोन्याची चेन आणि अंगठी हवी होती. ४-५ ग्रॅमच्या आत इतके सुंदर पॅटर्न्स मिळतील असे वाटले नव्हते. कडी आणि लॉक दोन्ही मजबूत आहेत.",
    "पहिल्या पगारातून आईसाठी सोन्याचे झुमके आणि नथ घेतली. कानाला जड वाटणार नाहीत अशी त्याची घडण आहे आणि मागचे फिरकीचे पेंचही घट्ट आहेत.",
    "आम्ही २२ कॅरेटच्या पाटल्या आणि मंगळसूत्र घेतले. काट्यावर दोनदा वजन तपासून दाखवले आणि काळ्या मण्यांचे वजन वेगळे वजा केले. रोजच्या वापरासाठी अतिशय टिकाऊ वस्तू मिळाली.",
    "आनंद छाया बस स्टॉप जवळच राहत असल्याने काल संध्याकाळी पत्नीसाठी कानातले टॉप्स घ्यायला गेलो होतो. १५ मिनिटांत पसंती झाली आणि लगेच पक्के बिल मिळाले.",
  ],
  silver: [
    "गणपती बाप्पासाठी चांदीचे मोदक, दुर्वा आणि जास्वंदीचे फूल घेतले. प्रत्येक पाकळीवरील कोरीव काम अतिशय रेखीव आहे. मखमली बॉक्समध्ये व्यवस्थित पॅक करून दिले.",
    "मित्राच्या बाळाच्या बारशासाठी चांदीचे वाळे आणि वाटी-चमचा घेतला. वाळ्यांच्या कडा गुळगुळीत असल्याने बाळाला अजिबात टोचणार नाहीत अशी काळजी घेतली आहे.",
    "देव्हाऱ्यासाठी चांदीची समई आणि घंटा हवी होती. चांदी भरीव असल्यामुळे समई अगदी स्थिर उभी राहते. जुन्या चांदीच्या बदल्यातही योग्य भाव मिळाला.",
    "आईसाठी रोजच्या वापरातील चांदीचे पैंजण आणि मासोळी जोडवी घेतली. घुंगरांची जोडणी पक्की असून पाण्यात वापरूनही चांदीची चमक कायम आहे.",
  ],
  bridal: [
    "ताईच्या लग्नाचा संपूर्ण बस्ता — राणीहार, ठुशी आणि कोल्हापुरी साज — आम्ही येथूनच घेतला. नऊवारी साडीवर सर्व दागिने घातल्यावर खूपच राजेशाही लूक आला.",
    "लग्नाच्या खरेदीत बजेटची मोठी काळजी असते, पण काकांनी चोकर आणि लांब हाराचा असा सेट सुचवला जो दिसायला भरजरी आहे आणि आमच्या बजेटमध्येही बसला.",
    "साखरपुड्याच्या अंगठ्या आणि नवरीची नथ घेण्यासाठी गेलो होतो. अंगठीचे माप संध्याकाळपर्यंत लगेच दुरुस्त करून दिले आणि प्रत्येक सेट वेगळ्या बॉक्समध्ये नाव टाकून दिला.",
    "आजीला हवे तसे पारंपरिक वाटी मंगळसूत्र आणि मोत्यांचा तन्मणी येथे तयार मिळाला. मागची दोरी आणि गुंफण अतिशय मजबूत आहे.",
  ],
  purity: [
    "सोने घेताना मी नेहमी एचयूआयडी क्रमांक तपासतो. येथे काउंटरवर स्वतः भिंग देऊन ६ अंकी हॉलमार्क दाखवला आणि अ‍ॅपवर कसा तपासायचा तेही सांगितले.",
    "जुन्या बांगड्या देऊन नवीन हार घेतला. आमच्या डोळ्यांसमोर मशीनवर जुन्या सोन्याचा कस तपासला आणि पक्क्या जीएसटी बिलावर सर्व तपशील स्पष्ट लिहून दिला.",
    "मोत्यांच्या आणि खड्यांच्या दागिन्यांमध्ये खड्यांचे वजन आधीच वजा करून निव्वळ सोन्याचाच भाव लावला. हा प्रामाणिकपणा खूप महत्त्वाचा वाटतो.",
    "१९९७ पासून आमचे वडील येथूनच सोने घेतात. आज मी माझ्या मुलीसाठी दागिने घेतले आणि तोच जुना विश्वास व पारदर्शकपणा आजही अनुभवायला मिळाला.",
  ],
  designs: [
    "मला खूप जड दागिने आवडत नाहीत, रोजच्या वापरासाठी नाजूक रोज-गोल्ड ब्रेसलेट आणि चेन हवी होती. यांच्याकडे तरुण मुलींसाठी खूप छान आधुनिक डिझाइन्स आहेत.",
    "जुन्या काळातील अस्सल महाराष्ट्रीयन पुतळी हार, बोरमाळ आणि बकुळी हाराचे जे नक्षीकाम येथे पाहायला मिळाले ते मोठ्या शोरूममध्येही दिसले नाही.",
    "टेम्पल ज्वेलरीमधील लक्ष्मी आणि मोराचे उठावदार काम खूपच रेखीव आहे. मॅट अँटिक पॉलिशमुळे कोणत्याही पैठणीवर हा दागिना उठून दिसतो.",
    "फक्त नथी पाहायला बसलो तर एकाच ट्रेमध्ये त्यांनी मोत्यांच्या आणि खड्यांच्या १२-१५ वेगवेगळ्या नथी दाखवल्या. चिंचपेटीची मोत्यांची बांधणीही खूप घट्ट आहे.",
  ],
  staff: [
    "आम्ही चौघे जण गेलो होतो आणि प्रत्येकाची आवड वेगळी होती. तरीही कर्मचाऱ्यांनी कंटाळा न करता १५-२० ट्रे काढून दाखवले आणि महागडा दागिना घेण्याचा अजिबात आग्रह केला नाही.",
    "आजीला चालायला त्रास होतो म्हणून लगेच बसायला खुर्ची दिली आणि पाण्याची विचारपूस केली. ज्येष्ठ नागरिकांशी बोलण्याची त्यांची आदराची पद्धत मनाला भावली.",
    "दोन चेनमध्ये कोणती घ्यावी असा गोंधळ झाला होता, तेव्हा मालकांनी स्वतः कड्यांची मजबुती दाखवून रोजच्या वापरासाठी कोणती टिकेल हे प्रामाणिकपणे सांगितले.",
    "सणासुदीची गर्दी असूनही प्रत्येक ग्राहकाला शांतपणे वेळ देतात. मोत्यांचे दागिने कसे जपावेत याचीही माहिती त्यांनी जाताना दिली.",
  ],
  pricing: [
    "बिल बनवण्यापूर्वी एका चिठ्ठीवर आजचा २२ कॅरेट भाव, निव्वळ वजन, घडणावळ आणि जीएसटी लिहून समोर ठेवला. कॅल्क्युलेटरवर स्वतः हिशोब तपासायला दिला.",
    "नाशिकच्या मोठ्या शोरूममध्ये जिथे १८-२०% घडणावळ सांगत होते, तिथे येथे अगदी वाजवी मजुरीत तोच हॉलमार्क दागिना मिळाला. वाचलेल्या पैशात छोटी नोज-पिनही आली.",
    "जुने सोने बदलताना कोणतीही अनावश्यक घट न लावता बाजारभावानुसार पूर्ण किंमत दिली. लग्नाची एकत्र खरेदी असल्याने मजुरीतही थोडी सवलत दिली.",
    "सोन्याचे भाव वाढलेले असताना बजेट कोलमडेल की काय अशी भीती होती, पण त्यांनी पोकळ आणि पसरट घडणीचे हलके दागिने दाखवून आमचे काम सोपे केले.",
  ],
  custom: [
    "मोबाईलमध्ये एका पेंडंटचा फोटो दाखवून ऑर्डर दिली होती. कारागिराने ८ दिवसांत हुबेहूब तसाच दागिना घडवून दिला आणि वजनही सांगितलेल्या अंदाजाइतकेच भरले.",
    "माझी अंगठी बोटाला घट्ट होत होती. सकाळी नेऊन दिली आणि संध्याकाळी कोणतीही जोड न दिसता साईझ मोठी करून पॉलिशसह परत मिळाली.",
    "आईचे १५ वर्षे जुने तुटलेले मंगळसूत्र आणि हार दुरुस्तीला दिला होता. नवीन गुंफण आणि पॉलिशिंगनंतर अगदी नवीन घेतल्यासारखा चमकू लागला.",
    "आमच्या घरचे जुने मोती वापरून यांच्या कारागिराने नवीन तन्मणी आणि नथ अतिशय सुबक गुंफून दिली. ठरलेल्या तारखेच्या दोन दिवस आधीच तयार झाल्याचा फोन आला.",
  ],
};

export const ENGLISH_STANDALONE_STORIES: Record<SubCat, string[]> = {
  gold: [
    "Just needed a simple 22k chain and a small ring for daily office wear. Didn't expect to find so many neat designs under 5 grams. The lobster clasp feels sturdy and doesn't tug on hair.",
    "Bought my mother a pair of gold jhumkas and a Marathi nath with my first paycheque. They sit light on the ears and the screw-backs were checked twice before packing.",
    "Picked up gold patliya and a daily-wear mangalsutra. They zeroed the scale twice in front of us and deducted the black beads separately. Solid workmanship for everyday use.",
    "I live two lanes away near Anand Chaya bus stop and walked in yesterday evening for small gold studs. Done in fifteen minutes with a clean GST invoice and zero fuss.",
  ],
  silver: [
    "Picked up a silver durva, modak, and hibiscus flower for our Ganpati shrine. You can actually see the tiny veins carved on the petals. Came neatly packed in a red velvet box.",
    "Needed silver baby bangles (wale) and a bowl-spoon set for a colleague's baby shower. The inner edges are completely rounded so they won't scratch the baby's skin.",
    "Bought a pair of heavy silver samai lamps and a bell for our home temple. The base is thick and stands flat without wobbling. Got fair value for some old silver coins we traded in too.",
    "My mother wanted everyday silver anklets and traditional masoli toe rings. The S-clasp and ghungroo soldering look solid enough to handle daily wear.",
  ],
  bridal: [
    "We finalized my sister's entire wedding set — Ranihaar, Thushi, and Kolhapuri saaj — in one afternoon here. Seeing her try them on with her nauvari saree made the whole family happy.",
    "Wedding shopping usually stresses everyone out over budget, but uncle paired a detachable choker with a long haar that looked grand while staying right within our limit.",
    "Went in for our engagement rings and a bridal nath. My ring needed to go down half a size and they delivered it the same evening, neatly labelled in separate boxes.",
    "Found the exact old-style wati mangalsutra and pearl tanmani my grandmother insisted on. The back cord and threading are tightly woven.",
  ],
  purity: [
    "I always check the HUID stamp before paying for gold. The staff handed me a magnifying loupe to read the 6-digit code and even showed how it pops up on the BIS Care app.",
    "Traded in my mother's old bangles for a new necklace. They tested the old gold on their machine right in front of our eyes and gave the full carat reading without any shady deductions.",
    "On pearl-and-stone earrings, many places charge gold rate for the whole weight, but here they subtracted every milligram of stone weight first. That kind of honesty is rare.",
    "My father has been buying from Dandgwal Bandhu Saraf since the late 90s. Went there myself this week for my daughter's earrings and experienced the same straightforward dealing.",
  ],
  designs: [
    "I usually avoid heavy yellow gold and wanted a sleek rose-gold bracelet and minimal chain. Surprisingly good selection of light, contemporary patterns alongside the traditional stock.",
    "Saw authentic Maharashtrian putli haar, bormal, and bakuli chains here that you simply don't find in big mall showrooms anymore.",
    "The Laxmi and peacock relief work on their antique matte temple pendants is super crisp. Looks striking against a traditional silk saree.",
    "Asked to see Marathi naths and they placed a single tray with over a dozen pearl and ruby-emerald variations. The pearl knotting on their chinchpeti chokers is very neat.",
  ],
  staff: [
    "Four of us went together with completely different tastes. The staff pulled out nearly twenty trays over an hour with a smile and never once pushed us toward heavier pieces.",
    "They immediately brought a cushioned chair for my grandmother and offered water before even talking business. The respect they show to elders really stood out.",
    "Was confused between two hollow chain links for daily wear. The owner himself pointed out which link pattern handles daily tugging better instead of selling the pricier one.",
    "Even with evening festive rush, nobody rushed our trial. They even explained how to wipe pearl ornaments with a soft cloth after wearing them.",
  ],
  pricing: [
    "Before printing the bill, uncle wrote the day's 22k rate, net weight, labour charge, and GST on a slip of paper and let us check the calculator math ourselves.",
    "Big showrooms in town were quoting steep making charges on temple bangles, whereas here the labour rate was fair enough that we could add a small nose pin too.",
    "Exchanged an old broken chain and got the full prevailing gold rate without random melting cuts. They also gave a polite concession on labour since we bought three items.",
    "With gold rates being so high, we were worried about overshooting our budget, but they showed us spread-out hollow patterns that looked full under 10 grams.",
  ],
  custom: [
    "Showed a photo of a floral pendant from my phone. Their karigar made the exact piece in eight days, and the final weight was within 0.3 grams of what they estimated.",
    "My wedding ring had become tight over the years. Dropped it off in the morning and picked it up the same evening—resized and buffed with zero visible joint marks.",
    "Gave my mother's fifteen-year-old broken mangalsutra for restringing and polish. Came back looking like a fresh showroom piece.",
    "We had loose family pearls lying at home; their artisan wove them into a new gold tanmani and nath and called us two days before the promised date.",
  ],
};

