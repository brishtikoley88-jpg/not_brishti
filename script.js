(() => {
  "use strict";

  /* ---------------------------------------------------------
     1. Translations (English default, Hindi, Bengali)
     --------------------------------------------------------- */
  const TRANSLATIONS = {
    en: {
      "brand.name": "Brishti Koley",
      "nav.about": "About",
      "nav.education": "Education",
      "nav.skills": "Skills",
      "nav.projects": "Projects",
      "nav.profiles": "Profiles",
      "nav.contact": "Contact",

      "hero.status": "Building from Day 1 • Open to Mentors & Coders",
      "hero.greeting": "Hello, World! I am",
      "hero.name": "Brishti Koley",
      "hero.subtitle":
        "1st Year BCA Student at Midnapore College, originally from Dubrajpur, Bankura (West Bengal). Mastering C & Java fundamentals on the road to ACM ICPC and the modern era of AI Agents.",
      "hero.location": "Dubrajpur, Bankura • Medinipur, WB",
      "hero.college": "BCA 1st Year • Midnapore College",
      "hero.ctaConnect": "Let’s Connect",
      "hero.ctaProfiles": "Coding Profiles",
      "hero.stat1": "Science • Lego R.B.R.K",
      "hero.stat2Val": "1st Year",
      "hero.stat2": "BCA at Midnapore College",
      "hero.stat3": "Core Tech Stack",
      "hero.photoBadge": "CS Enthusiast • Future AI Builder",
      "hero.badgeTop": "ACM ICPC Goal",
      "hero.badgeBottom": "Women in Tech",

      "about.tag": "01 // About Me",
      "about.title": "Mastering the Machine, Eyeing the Future",
      "about.codeNote": "Status: Learning fast & building from the ground up",
      "about.p1":
        "Hi, I’m Brishti Koley, a first-year Computer Science enthusiast based in Medinipur, building my tech journey from the ground up. Right now, I’m focused on mastering the fundamentals by diving deep into Low-Level Programming and Competitive Programming. Proficient in C and expanding my skills in Java, I’m sharpening my algorithmic thinking with my sights set on competing in prestigious contests like the ACM ICPC.",
      "about.p2":
        "While I love understanding how machines work under the hood, I’m equally excited about where tech is headed. Alongside my core studies, I’m eager to explore Software Development, AI & Machine Learning, and the rapidly evolving world of AI Agents.",
      "about.p3":
        "As a young woman in tech, I’m driven to learn fast, break barriers, and make my mark in the modern era of AI. Always open to connecting with fellow coders, seniors, and mentors — let’s build and grow together!",
      "about.int1": "Low-Level Programming",
      "about.int2": "Competitive Programming",
      "about.int3": "ACM ICPC Aspirant",
      "about.int4": "Software Development",
      "about.int5": "AI & Machine Learning",
      "about.int6": "AI Agents",

      "edu.tag": "02 // Education & Roots",
      "edu.title": "Academic Foundation",
      "edu.currentBadge": "Currently Studying",
      "edu.collegeName": "Midnapore College",
      "edu.collegeDegree": "Bachelor of Computer Applications (BCA) — 1st Year",
      "edu.collegeLoc": "Medinipur, West Bengal, India",
      "edu.collegeDesc":
        "Diving deep into Computer Science fundamentals, C & Java programming, data structures, and algorithmic problem solving.",
      "edu.schoolBadge": "Grade A+ • 83%",
      "edu.schoolName": "Lego R.B.R.K Vidyapith",
      "edu.schoolDegree": "Early & Higher Secondary Education — Science Stream",
      "edu.schoolLoc": "Bankura District, West Bengal",
      "edu.schoolDesc":
        "Built a disciplined academic foundation in Science & Mathematics, achieving Grade A+ (83%).",
      "edu.originBadge": "Hometown",
      "edu.originName": "Dubrajpur, Bankura",
      "edu.originDegree": "West Bengal, India",
      "edu.originLoc": "Roots & Inspiration",
      "edu.originDesc":
        "Proudly representing my hometown in Bankura as I grow as a young woman in technology and connect across India and beyond.",

      "skills.tag": "03 // Skills & Strengths",
      "skills.title": "Core Languages & Leadership",
      "skills.techTitle": "Programming Stack",
      "skills.techSub": "Current Languages",
      "skills.cName": "C (Programming Language)",
      "skills.cTag": "Core Foundation",
      "skills.cDesc":
        "Memory-level understanding, pointers, structured logic, and low-level problem solving.",
      "skills.javaName": "Java",
      "skills.javaTag": "Expanding Stack",
      "skills.javaDesc":
        "Object-oriented programming, clean design patterns, and competitive coding practice.",
      "skills.leadTitle": "Leadership & Collaboration",
      "skills.leadSub": "Human-Centered Strengths",
      "skills.s1": "Leadership",
      "skills.s1Desc": "Taking initiative and guiding peers with clarity and energy.",
      "skills.s2": "Collaborative Leadership",
      "skills.s2Desc": "Empowering teams through shared ownership and open dialogue.",
      "skills.s3": "Teamwork",
      "skills.s3Desc": "Working cohesively with fellow coders, classmates, and mentors.",
      "skills.s4": "Management",
      "skills.s4Desc": "Organizing study goals, time, and collaborative activities effectively.",
      "skills.s5": "Community Outreach",
      "skills.s5Desc": "Connecting communities, encouraging learners, and growing together in tech.",

      "projects.tag": "04 // Projects & Future Builds",
      "projects.title": "Production Lab",
      "projects.badge": "In Progress • Day 1 Energy",
      "projects.headline": "Stay tuned for my growth and production-ready applications!",
      "projects.desc":
        "I have just begun my hands-on coding journey. Right now, I am locking down core algorithms and low-level CS fundamentals so that every upcoming project I ship here is clean, reliable, and production-ready.",
      "projects.r1Title": "Low-Level & C/Java Utilities",
      "projects.r1Desc": "CLI tools, memory-aware data structures, and foundational systems exercises.",
      "projects.r2Title": "DSA & ACM ICPC Vault",
      "projects.r2Desc": "Curated competitive programming solutions and algorithmic benchmarks.",
      "projects.r3Title": "AI, ML & AI Agents",
      "projects.r3Desc":
        "Intelligent, real-world web apps powered by modern machine learning and agentic workflows.",
      "projects.soon": "Coming Soon",

      "profiles.tag": "05 // Coding Profiles",
      "profiles.title": "Follow My Journey Live",
      "profiles.note":
        "I started my coding journey yesterday — these profiles are brand new with zero submissions yet, so keep an eye on them for my upcoming commits, problem streaks, and contest updates!",
      "profiles.watch": "Watch for Updates",
      "profiles.githubDesc": "Repositories, code experiments & future production builds.",
      "profiles.leetcodeDesc": "Data structures, algorithms & daily problem-solving track.",
      "profiles.codechefDesc": "Starters contests, C/Java speed coding & rating growth.",
      "profiles.codeforcesDesc": "Competitive programming rounds & ACM ICPC preparation.",
      "profiles.visit": "Visit Profile →",

      "contact.tag": "06 // Let’s Connect",
      "contact.title": "Build & Grow Together",
      "contact.lead":
        "Always open to connecting with fellow coders, seniors, and mentors. Reach out directly via phone, email, or LinkedIn!",
      "contact.phoneLabel": "Phone (Mobile)",
      "contact.emailLabel": "Email",
      "contact.copy": "Copy",
      "contact.locLabel": "Location",
      "contact.locValue": "Dubrajpur, Bankura • Medinipur, West Bengal",
      "contact.formTitle": "Send a Quick Note",
      "contact.formSub": "Opens your email client pre-addressed to brishtikoley88@gmail.com.",
      "contact.nameField": "Your Name",
      "contact.msgField": "Message",
      "contact.sendBtn": "Send Email",

      "footer.copy": "© 2026 Brishti Koley • Dubrajpur, Bankura & Medinipur, West Bengal",
      "footer.note": "Crafted with C, Java & AI curiosity",

      _typing: [
        "Low-Level Programming & C",
        "Java & Competitive Programming",
        "ACM ICPC Aspirant",
        "Exploring AI & AI Agents"
      ],
      _placeholders: {
        name: "e.g. Ananya Sen",
        msg: "Hi Brishti, let's connect and build together!"
      },
      _toast: {
        copied: "Copied to clipboard!",
        day: "Day mode activated",
        night: "Night mode activated",
        mail: "Opening your email app..."
      }
    },

    hi: {
      "brand.name": "बृष्टि कोले",
      "nav.about": "परिचय",
      "nav.education": "शिक्षा",
      "nav.skills": "कौशल",
      "nav.projects": "प्रोजेक्ट्स",
      "nav.profiles": "कोडिंग प्रोफाइल",
      "nav.contact": "संपर्क",

      "hero.status": "शुरुआती दिन से निर्माण • मेंटर्स और कोडर्स से जुड़ने के लिए तैयार",
      "hero.greeting": "नमस्ते दुनिया! मैं हूँ",
      "hero.name": "बृष्टि कोले",
      "hero.subtitle":
        "मिदनापुर कॉलेज में प्रथम वर्ष की BCA छात्रा, मूल रूप से दुबराजपुर, बांकुड़ा (पश्चिम बंगाल) से। ACM ICPC और AI एजेंट्स के आधुनिक युग की ओर कदम बढ़ाते हुए C और Java की नींव मजबूत कर रही हूँ।",
      "hero.location": "दुबराजपुर, बांकुड़ा • मेदिनीपुर, प. बंगाल",
      "hero.college": "BCA प्रथम वर्ष • मिदनापुर कॉलेज",
      "hero.ctaConnect": "संपर्क करें",
      "hero.ctaProfiles": "कोडिंग प्रोफाइल",
      "hero.stat1": "विज्ञान • लेगो R.B.R.K",
      "hero.stat2Val": "प्रथम वर्ष",
      "hero.stat2": "BCA, मिदनापुर कॉलेज",
      "hero.stat3": "मुख्य तकनीकी कौशल",
      "hero.photoBadge": "CS उत्साही • भावी AI बिल्डर",
      "hero.badgeTop": "ACM ICPC लक्ष्य",
      "hero.badgeBottom": "टेक में महिलाएँ",

      "about.tag": "01 // मेरा परिचय",
      "about.title": "मशीन को समझना, भविष्य की ओर देखना",
      "about.codeNote": "स्थिति: तेज़ी से सीख रही हूँ और ज़मीन से शुरुआत कर रही हूँ",
      "about.p1":
        "नमस्ते, मैं बृष्टि कोले हूँ — मेदिनीपुर में स्थित प्रथम वर्ष की कंप्यूटर साइंस उत्साही छात्रा, जो अपनी टेक यात्रा बिल्कुल शुरुआत से बना रही हूँ। अभी मेरा ध्यान लो-लेवल प्रोग्रामिंग और कॉम्पिटिटिव प्रोग्रामिंग के माध्यम से बुनियादी सिद्धांतों में महारत हासिल करने पर है। C में दक्ष और Java में अपने कौशल को बढ़ाते हुए, मैं ACM ICPC जैसी प्रतिष्ठित प्रतियोगिताओं में भाग लेने के लक्ष्य के साथ अपनी एल्गोरिदमिक सोच को निखार रही हूँ।",
      "about.p2":
        "जहाँ मुझे यह समझना पसंद है कि मशीनें भीतर से कैसे काम करती हैं, वहीं मैं तकनीक के भविष्य को लेकर भी उतनी ही उत्साहित हूँ। अपनी मुख्य पढ़ाई के साथ-साथ, मैं सॉफ्टवेयर डेवलपमेंट, AI और मशीन लर्निंग, तथा तेज़ी से विकसित हो रही AI एजेंट्स की दुनिया को एक्सप्लोर करने के लिए उत्सुक हूँ।",
      "about.p3":
        "टेक क्षेत्र में एक युवा महिला के रूप में, मैं तेज़ी से सीखने, बाधाओं को तोड़ने और AI के आधुनिक युग में अपनी पहचान बनाने के लिए प्रेरित हूँ। साथी कोडर्स, सीनियर्स और मेंटर्स से जुड़ने के लिए हमेशा तैयार — आइए मिलकर सीखें और आगे बढ़ें!",
      "about.int1": "लो-लेवल प्रोग्रामिंग",
      "about.int2": "कॉम्पिटिटिव प्रोग्रामिंग",
      "about.int3": "ACM ICPC लक्ष्य",
      "about.int4": "सॉफ्टवेयर डेवलपमेंट",
      "about.int5": "AI और मशीन लर्निंग",
      "about.int6": "AI एजेंट्स",

      "edu.tag": "02 // शिक्षा और जड़ें",
      "edu.title": "शैक्षणिक आधार",
      "edu.currentBadge": "वर्तमान अध्ययन",
      "edu.collegeName": "मिदनापुर कॉलेज",
      "edu.collegeDegree": "बैचलर ऑफ कंप्यूटर एप्लीकेशंस (BCA) — प्रथम वर्ष",
      "edu.collegeLoc": "मेदिनीपुर, पश्चिम बंगाल, भारत",
      "edu.collegeDesc":
        "कंप्यूटर साइंस के मूल सिद्धांतों, C व Java प्रोग्रामिंग, डेटा स्ट्रक्चर्स और एल्गोरिदमिक प्रॉब्लम सॉल्विंग का गहन अध्ययन।",
      "edu.schoolBadge": "ग्रेड A+ • 83%",
      "edu.schoolName": "लेगो R.B.R.K विद्यापीठ",
      "edu.schoolDegree": "प्रारंभिक एवं उच्च माध्यमिक शिक्षा — विज्ञान संकाय",
      "edu.schoolLoc": "बांकुड़ा जिला, पश्चिम बंगाल",
      "edu.schoolDesc":
        "विज्ञान और गणित में अनुशासित शैक्षणिक आधार तैयार किया और ग्रेड A+ (83%) प्राप्त किया।",
      "edu.originBadge": "गृह नगर",
      "edu.originName": "दुबराजपुर, बांकुड़ा",
      "edu.originDegree": "पश्चिम बंगाल, भारत",
      "edu.originLoc": "जड़ें और प्रेरणा",
      "edu.originDesc":
        "तकनीक के क्षेत्र में आगे बढ़ते हुए गर्व के साथ अपने गृह नगर बांकुड़ा का प्रतिनिधित्व कर रही हूँ।",

      "skills.tag": "03 // कौशल और क्षमताएँ",
      "skills.title": "मुख्य भाषाएँ और नेतृत्व",
      "skills.techTitle": "प्रोग्रामिंग स्टैक",
      "skills.techSub": "वर्तमान भाषाएँ",
      "skills.cName": "C (प्रोग्रामिंग भाषा)",
      "skills.cTag": "मुख्य आधार",
      "skills.cDesc": "मेमोरी-स्तरीय समझ, पॉइंटर्स, संरचित तर्क और लो-लेवल समस्या समाधान।",
      "skills.javaName": "Java",
      "skills.javaTag": "बढ़ता कौशल",
      "skills.javaDesc": "ऑब्जेक्ट-ओरिएंटेड प्रोग्रामिंग, स्वच्छ डिज़ाइन और कॉम्पिटिटिव कोडिंग अभ्यास।",
      "skills.leadTitle": "नेतृत्व और सहयोग",
      "skills.leadSub": "मानवीय और टीम कौशल",
      "skills.s1": "नेतृत्व (Leadership)",
      "skills.s1Desc": "पहल करना और स्पष्टता व ऊर्जा के साथ साथियों का मार्गदर्शन करना।",
      "skills.s2": "सहयोगी नेतृत्व",
      "skills.s2Desc": "साझा जिम्मेदारी और खुले संवाद के साथ टीमों को सशक्त बनाना।",
      "skills.s3": "टीमवर्क",
      "skills.s3Desc": "साथी कोडर्स, सहपाठियों और मेंटर्स के साथ तालमेल से काम करना।",
      "skills.s4": "प्रबंधन (Management)",
      "skills.s4Desc": "अध्ययन लक्ष्यों, समय और सामूहिक गतिविधियों को प्रभावी ढंग से व्यवस्थित करना।",
      "skills.s5": "सामुदायिक संपर्क",
      "skills.s5Desc": "टेक समुदाय को जोड़ना, सीखने वालों को प्रोत्साहित करना और साथ बढ़ना।",

      "projects.tag": "04 // प्रोजेक्ट्स और भावी निर्माण",
      "projects.title": "प्रोडक्शन लैब",
      "projects.badge": "प्रगति पर • पहला दिन",
      "projects.headline": "मेरी प्रगति और प्रोडक्शन-रेडी एप्लिकेशंस के लिए जुड़े रहें!",
      "projects.desc":
        "मैंने अभी-अभी अपनी प्रैक्टिकल कोडिंग यात्रा शुरू की है। इस समय मैं कोर एल्गोरिदम और लो-लेवल CS फंडामेंटल्स को मजबूत कर रही हूँ ताकि यहाँ आने वाला हर प्रोजेक्ट स्वच्छ, विश्वसनीय और प्रोडक्शन-रेडी हो।",
      "projects.r1Title": "लो-लेवल व C/Java यूटिलिटीज़",
      "projects.r1Desc": "CLI टूल्स, मेमोरी-जागरूक डेटा स्ट्रक्चर्स और सिस्टम अभ्यास।",
      "projects.r2Title": "DSA और ACM ICPC वॉल्ट",
      "projects.r2Desc": "चयनित कॉम्पिटिटिव प्रोग्रामिंग समाधान और एल्गोरिदमिक बेंचमार्क।",
      "projects.r3Title": "AI, ML और AI एजेंट्स",
      "projects.r3Desc": "आधुनिक मशीन लर्निंग और एजेंटिक वर्कफ़्लो पर आधारित स्मार्ट वेब ऐप्स।",
      "projects.soon": "जल्द आ रहा है",

      "profiles.tag": "05 // कोडिंग प्रोफाइल",
      "profiles.title": "मेरी यात्रा लाइव देखें",
      "profiles.note":
        "मैंने कल ही कोडिंग शुरू की है — ये प्रोफाइल अभी बिल्कुल नए हैं, लेकिन मेरे आगामी कमिट्स, प्रॉब्लम स्ट्रीक्स और कॉन्टेस्ट अपडेट्स के लिए इन पर नज़र बनाए रखें!",
      "profiles.watch": "अपडेट्स के लिए देखें",
      "profiles.githubDesc": "रिपॉजिटरी, कोड प्रयोग और भावी प्रोडक्शन प्रोजेक्ट्स।",
      "profiles.leetcodeDesc": "डेटा स्ट्रक्चर्स, एल्गोरिदम और दैनिक अभ्यास ट्रैक।",
      "profiles.codechefDesc": "स्टार्टर्स प्रतियोगिताएँ, C/Java स्पीड कोडिंग और रेटिंग।",
      "profiles.codeforcesDesc": "कॉम्पिटिटिव प्रोग्रामिंग राउंड्स और ACM ICPC तैयारी।",
      "profiles.visit": "प्रोफाइल देखें →",

      "contact.tag": "06 // आइए जुड़ें",
      "contact.title": "साथ मिलकर निर्माण और विकास करें",
      "contact.lead":
        "साथी कोडर्स, सीनियर्स और मेंटर्स से जुड़ने के लिए हमेशा उत्सुक। फ़ोन, ईमेल या लिंक्डइन के माध्यम से सीधे संपर्क करें!",
      "contact.phoneLabel": "फ़ोन (मोबाइल)",
      "contact.emailLabel": "ईमेल",
      "contact.copy": "कॉपी",
      "contact.locLabel": "स्थान",
      "contact.locValue": "दुबराजपुर, बांकुड़ा • मेदिनीपुर, पश्चिम बंगाल",
      "contact.formTitle": "त्वरित संदेश भेजें",
      "contact.formSub": "brishtikoley88@gmail.com के पते के साथ आपका ईमेल ऐप खुलेगा।",
      "contact.nameField": "आपका नाम",
      "contact.msgField": "संदेश",
      "contact.sendBtn": "ईमेल भेजें",

      "footer.copy": "© 2026 बृष्टि कोले • दुबराजपुर, बांकुड़ा और मेदिनीपुर, पश्चिम बंगाल",
      "footer.note": "C, Java और AI जिज्ञासा के साथ निर्मित",

      _typing: [
        "लो-लेवल प्रोग्रामिंग और C",
        "Java और कॉम्पिटिटिव कोडिंग",
        "ACM ICPC आकांक्षी",
        "AI और AI एजेंट्स की खोज"
      ],
      _placeholders: {
        name: "उदा. अनन्या सेन",
        msg: "नमस्ते बृष्टि, आइए जुड़ें और साथ मिलकर कुछ नया बनाएँ!"
      },
      _toast: {
        copied: "क्लिपबोर्ड पर कॉपी हो गया!",
        day: "डे मोड सक्रिय",
        night: "नाइट मोड सक्रिय",
        mail: "आपका ईमेल ऐप खुल रहा है..."
      }
    },

    bn: {
      "brand.name": "বৃষ্টি কোলে",
      "nav.about": "পরিচিতি",
      "nav.education": "শিক্ষা",
      "nav.skills": "দক্ষতা",
      "nav.projects": "প্রজেক্টস",
      "nav.profiles": "কোডিং প্রোফাইল",
      "nav.contact": "যোগাযোগ",

      "hero.status": "প্রথম দিন থেকেই শুরু • মেন্টর ও কোডারদের সাথে যুক্ত হতে প্রস্তুত",
      "hero.greeting": "হ্যালো ওয়ার্ল্ড! আমি",
      "hero.name": "বৃষ্টি কোলে",
      "hero.subtitle":
        "মেদিনীপুর কলেজের BCA ১ম বর্ষের ছাত্রী, মূলত দুবরাজপুর, বাঁকুড়া (পশ্চিমবঙ্গ) থেকে। ACM ICPC এবং আধুনিক AI এজেন্টের যুগের দিকে এগিয়ে চলতে C ও Java-এর ভিত্তি মজবুত করছি।",
      "hero.location": "দুবরাজপুর, বাঁকুড়া • মেদিনীপুর, পশ্চিমবঙ্গ",
      "hero.college": "BCA ১ম বর্ষ • মেদিনীপুর কলেজ",
      "hero.ctaConnect": "যোগাযোগ করুন",
      "hero.ctaProfiles": "কোডিং প্রোফাইল",
      "hero.stat1": "বিজ্ঞান • লেগো R.B.R.K",
      "hero.stat2Val": "১ম বর্ষ",
      "hero.stat2": "BCA, মেদিনীপুর কলেজ",
      "hero.stat3": "মূল টেক স্ট্যাক",
      "hero.photoBadge": "CS অনুরাগী • ভবিষ্যতের AI নির্মাতা",
      "hero.badgeTop": "ACM ICPC লক্ষ্য",
      "hero.badgeBottom": "প্রযুক্তিতে নারী",

      "about.tag": "01 // আমার সম্পর্কে",
      "about.title": "মেশিনের গভীরতা বোঝা, ভবিষ্যতের দিকে দৃষ্টি",
      "about.codeNote": "অবস্থা: দ্রুত শিখছি এবং একদম গোড়া থেকে গড়ে তুলছি",
      "about.p1":
        "হ্যালো, আমি বৃষ্টি কোলে — মেদিনীপুরে অবস্থিত কম্পিউটার সায়েন্সের ১ম বর্ষের একজন অনুরাগী ছাত্রী, যে একদম গোড়া থেকে নিজের টেক যাত্রা শুরু করেছে। এই মুহূর্তে লো-লেভেল প্রোগ্রামিং এবং কম্পিটিটিভ প্রোগ্রামিং-এর মাধ্যমে মূল ভিত্তি মজবুত করার দিকেই আমার সম্পূর্ণ মনোযোগ। C ভাষায় দক্ষ এবং Java-তে নিজের দক্ষতা বাড়াতে বাড়াতে আমি ACM ICPC-এর মতো মর্যাদাপূর্ণ প্রতিযোগিতায় অংশ নেওয়ার লক্ষ্যে অ্যালগরিদমিক চিন্তাভাবনা শানিয়ে তুলছি।",
      "about.p2":
        "যন্ত্র ভেতর থেকে কীভাবে কাজ করে তা বুঝতে যেমন আমার দারুণ লাগে, তেমনই প্রযুক্তি ভবিষ্যতে কোন দিকে এগোচ্ছে তা নিয়েও আমি সমানভাবে উৎসাহী। আমার মূল পড়াশোনার পাশাপাশি সফটওয়্যার ডেভেলপমেন্ট, AI ও মেশিন লার্নিং এবং দ্রুত বিকশিত হওয়া AI এজেন্টের জগৎ অন্বেষণ করতে আমি আগ্রহী।",
      "about.p3":
        "প্রযুক্তি জগতের একজন তরুণী হিসেবে আমি দ্রুত শিখতে, সব বাধা পেরোতে এবং আধুনিক AI-এর যুগে নিজের ছাপ রাখতে দৃঢ়প্রতিজ্ঞ। সহকর্মী কোডার, সিনিয়র এবং মেন্টরদের সাথে যুক্ত হতে আমি সবসময় উন্মুক্ত — চলুন একসাথে শিখি এবং বেড়ে উঠি!",
      "about.int1": "লো-লেভেল প্রোগ্রামিং",
      "about.int2": "কম্পিটিটিভ প্রোগ্রামিং",
      "about.int3": "ACM ICPC লক্ষ্য",
      "about.int4": "সফটওয়্যার ডেভেলপমেন্ট",
      "about.int5": "AI ও মেশিন লার্নিং",
      "about.int6": "AI এজেন্টস",

      "edu.tag": "02 // শিক্ষা ও শিকড়",
      "edu.title": "শিক্ষাগত ভিত্তি",
      "edu.currentBadge": "বর্তমান অধ্যয়ন",
      "edu.collegeName": "মেদিনীপুর কলেজ",
      "edu.collegeDegree": "ব্যাচেলর অফ কম্পিউটার অ্যাপ্লিকেশনস (BCA) — ১ম বর্ষ",
      "edu.collegeLoc": "মেদিনীপুর, পশ্চিমবঙ্গ, ভারত",
      "edu.collegeDesc":
        "কম্পিউটার সায়েন্সের মূল তত্ত্ব, C ও Java প্রোগ্রামিং, ডেটা স্ট্রাকচার এবং অ্যালগরিদমিক সমস্যা সমাধানের গভীর অনুশীলন।",
      "edu.schoolBadge": "গ্রেড A+ • ৮৩%",
      "edu.schoolName": "লেগো R.B.R.K বিদ্যাপীঠ",
      "edu.schoolDegree": "প্রাথমিক ও উচ্চ মাধ্যমিক শিক্ষা — বিজ্ঞান বিভাগ",
      "edu.schoolLoc": "বাঁকুড়া জেলা, পশ্চিমবঙ্গ",
      "edu.schoolDesc":
        "বিজ্ঞান ও গণিতে একটি সুশৃঙ্খল একাডেমিক ভিত্তি গড়ে তুলেছি এবং গ্রেড A+ (৮৩%) অর্জন করেছি।",
      "edu.originBadge": "নিজ শহর",
      "edu.originName": "দুবরাজপুর, বাঁকুড়া",
      "edu.originDegree": "পশ্চিমবঙ্গ, ভারত",
      "edu.originLoc": "শিকড় ও অনুপ্রেরণা",
      "edu.originDesc":
        "প্রযুক্তি জগতে একজন তরুণী হিসেবে এগিয়ে চলার সাথে সাথে গর্বের সাথে আমার বাঁকুড়ার নিজ শহরকে প্রতিনিধিত্ব করছি।",

      "skills.tag": "03 // দক্ষতা ও শক্তি",
      "skills.title": "মূল ভাষা ও নেতৃত্ব",
      "skills.techTitle": "প্রোগ্রামিং স্ট্যাক",
      "skills.techSub": "বর্তমান ভাষাসমূহ",
      "skills.cName": "C (প্রোগ্রামিং ভাষা)",
      "skills.cTag": "মূল ভিত্তি",
      "skills.cDesc": "মেমরি-স্তরের ধারণা, পয়েন্টার, সুসংগঠিত যুক্তি ও লো-লেভেল সমস্যা সমাধান।",
      "skills.javaName": "Java",
      "skills.javaTag": "বর্ধনশীল দক্ষতা",
      "skills.javaDesc": "অবজেক্ট-ওরিয়েন্টেড প্রোগ্রামিং, পরিচ্ছন্ন ডিজাইন ও কম্পিটিটিভ কোডিং অনুশীলন।",
      "skills.leadTitle": "নেতৃত্ব ও সহযোগিতা",
      "skills.leadSub": "মানবিক ও দলগত দক্ষতা",
      "skills.s1": "নেতৃত্ব (Leadership)",
      "skills.s1Desc": "উদ্যোগ নেওয়া এবং স্পষ্টতা ও উৎসাহের সাথে সহপাঠীদের পথ দেখানো।",
      "skills.s2": "সহযোগিতামূলক নেতৃত্ব",
      "skills.s2Desc": "যৌথ দায়িত্ব ও খোলামেলা আলোচনার মাধ্যমে দলকে শক্তিশালী করা।",
      "skills.s3": "দলগত কাজ (Teamwork)",
      "skills.s3Desc": "সহকর্মী কোডার, সহপাঠী এবং মেন্টরদের সাথে সমন্বয় রেখে কাজ করা।",
      "skills.s4": "ব্যবস্থাপনা (Management)",
      "skills.s4Desc": "পড়াশোনার লক্ষ্য, সময় এবং দলগত কার্যক্রম সুন্দরভাবে পরিচালনা করা।",
      "skills.s5": "কমিউনিটি আউটরিচ",
      "skills.s5Desc": "টেক কমিউনিটিকে যুক্ত করা, শিক্ষার্থীদের উৎসাহিত করা ও একসাথে এগিয়ে চলা।",

      "projects.tag": "04 // প্রজেক্টস ও ভবিষ্যৎ নির্মাণ",
      "projects.title": "প্রোডাকশন ল্যাব",
      "projects.badge": "চলমান • প্রথম দিনের উদ্যম",
      "projects.headline": "আমার বিকাশ এবং প্রোডাকশন-রেডি অ্যাপ্লিকেশনগুলোর জন্য চোখ রাখুন!",
      "projects.desc":
        "আমি সবেমাত্র হাতে-কলমে কোডিং যাত্রা শুরু করেছি। এখন মূল অ্যালগরিদম এবং লো-লেভেল CS ফান্ডামেন্টালস আয়ত্ত করছি যাতে এখানে প্রকাশিত প্রতিটি প্রজেক্ট পরিচ্ছন্ন, নির্ভরযোগ্য এবং প্রোডাকশন-রেডি হয়।",
      "projects.r1Title": "লো-লেভেল ও C/Java ইউটিলিটি",
      "projects.r1Desc": "CLI টুলস, মেমরি-সচেতন ডেটা স্ট্রাকচার এবং সিস্টেম অনুশীলন।",
      "projects.r2Title": "DSA ও ACM ICPC ভল্ট",
      "projects.r2Desc": "বাছাই করা কম্পিটিটিভ প্রোগ্রামিং সমাধান এবং অ্যালগরিদম বেঞ্চমার্ক।",
      "projects.r3Title": "AI, ML ও AI এজেন্টস",
      "projects.r3Desc": "আধুনিক মেশিন লার্নিং এবং এজেন্টিক ওয়ার্কফ্লো-চালিত স্মার্ট ওয়েব অ্যাপ।",
      "projects.soon": "শীঘ্রই আসছে",

      "profiles.tag": "05 // কোডিং প্রোফাইল",
      "profiles.title": "আমার যাত্রা লাইভ অনুসরণ করুন",
      "profiles.note":
        "আমি গতকালই কোডিং শুরু করেছি — এই প্রোফাইলগুলো একদম নতুন, এখনও কোনো সাবমিশন নেই, তাই আমার আগামী কমিট, প্রবলেম স্ট্রিক এবং কনটেস্ট আপডেটের জন্য নজর রাখুন!",
      "profiles.watch": "আপডেটের জন্য নজর রাখুন",
      "profiles.githubDesc": "রিপোজিটরি, কোড পরীক্ষা এবং ভবিষ্যতের প্রোডাকশন প্রজেক্ট।",
      "profiles.leetcodeDesc": "ডেটা স্ট্রাকচার, অ্যালগরিদম ও দৈনন্দিন সমস্যা সমাধান।",
      "profiles.codechefDesc": "স্টার্টার্স কনটেস্ট, C/Java স্পিড কোডিং এবং রেটিং বৃদ্ধি।",
      "profiles.codeforcesDesc": "কম্পিটিটিভ প্রোগ্রামিং রাউন্ড ও ACM ICPC প্রস্তুতি।",
      "profiles.visit": "প্রোফাইল দেখুন →",

      "contact.tag": "06 // যোগাযোগ করুন",
      "contact.title": "একসাথে গড়ি ও বেড়ে উঠি",
      "contact.lead":
        "সহকর্মী কোডার, সিনিয়র এবং মেন্টরদের সাথে যুক্ত হতে সবসময় আগ্রহী। ফোন, ইমেইল বা লিংকডইনের মাধ্যমে সরাসরি যোগাযোগ করুন!",
      "contact.phoneLabel": "ফোন (মোবাইল)",
      "contact.emailLabel": "ইমেইল",
      "contact.copy": "কপি",
      "contact.locLabel": "অবস্থান",
      "contact.locValue": "দুবরাজপুর, বাঁকুড়া • মেদিনীপুর, পশ্চিমবঙ্গ",
      "contact.formTitle": "দ্রুত বার্তা পাঠান",
      "contact.formSub": "brishtikoley88@gmail.com ঠিকানাসহ আপনার ইমেইল অ্যাপ খুলবে।",
      "contact.nameField": "আপনার নাম",
      "contact.msgField": "বার্তা",
      "contact.sendBtn": "ইমেইল পাঠান",

      "footer.copy": "© ২০২৬ বৃষ্টি কোলে • দুবরাজপুর, বাঁকুড়া ও মেদিনীপুর, পশ্চিমবঙ্গ",
      "footer.note": "C, Java এবং AI কৌতূহল দিয়ে তৈরি",

      _typing: [
        "লো-লেভেল প্রোগ্রামিং ও C",
        "Java ও কম্পিটিটিভ কোডিং",
        "ACM ICPC প্রত্যাশী",
        "AI ও AI এজেন্ট অন্বেষণ"
      ],
      _placeholders: {
        name: "যেমন: অনন্যা সেন",
        msg: "হ্যালো বৃষ্টি, চলো একসাথে যুক্ত হই ও নতুন কিছু তৈরি করি!"
      },
      _toast: {
        copied: "ক্লিপবোর্ডে কপি হয়েছে!",
        day: "ডে মোড চালু হয়েছে",
        night: "নাইট মোড চালু হয়েছে",
        mail: "আপনার ইমেইল অ্যাপ খোলা হচ্ছে..."
      }
    }
  };

  /* ---------------------------------------------------------
     2. State & DOM References
     --------------------------------------------------------- */
  let currentLang = localStorage.getItem("brishti_lang") || "en";
  if (!TRANSLATIONS[currentLang]) currentLang = "en";

  let currentTheme = localStorage.getItem("brishti_theme") || "night";
  if (currentTheme !== "day" && currentTheme !== "night") currentTheme = "night";

  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const langButtons = document.querySelectorAll(".lang-btn");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const siteHeader = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const typingEl = document.getElementById("typingText");
  const toastEl = document.getElementById("toast");
  const senderNameInput = document.getElementById("senderName");
  const senderMsgInput = document.getElementById("senderMsg");
  const contactForm = document.getElementById("contactForm");

  /* ---------------------------------------------------------
     3. Toast Notification Helper
     --------------------------------------------------------- */
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2400);
  }

  /* ---------------------------------------------------------
     4. Theme Switcher (Day / Night)
     --------------------------------------------------------- */
  function applyTheme(theme, announce = false) {
    currentTheme = theme;
    root.setAttribute("data-theme", theme);
    localStorage.setItem("brishti_theme", theme);
    if (announce) {
      const t = TRANSLATIONS[currentLang]._toast;
      showToast(theme === "day" ? t.day : t.night);
    }
  }

  applyTheme(currentTheme, false);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(currentTheme === "night" ? "day" : "night", true);
    });
  }

  /* ---------------------------------------------------------
     5. Language Switcher (English default / Hindi / Bengali)
     --------------------------------------------------------- */
  let typingPhraseIdx = 0;
  let typingCharIdx = 0;
  let typingDeleting = false;
  let typingTimeout = null;

  function applyLanguage(lang, persist = true) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    if (persist) {
      localStorage.setItem("brishti_lang", lang);
    }
    root.setAttribute("lang", lang);

    const dict = TRANSLATIONS[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    if (senderNameInput && dict._placeholders) {
      senderNameInput.placeholder = dict._placeholders.name;
    }
    if (senderMsgInput && dict._placeholders) {
      senderMsgInput.placeholder = dict._placeholders.msg;
    }

    langButtons.forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    // Reset typing cycle smoothly to reflect new language
    typingPhraseIdx = 0;
    typingCharIdx = 0;
    typingDeleting = false;
    clearTimeout(typingTimeout);
    runTypingEffect();
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang && lang !== currentLang) {
        applyLanguage(lang, true);
        hideWbPrompt("manual");
      }
    });
  });

  /* ---------------------------------------------------------
     6. Typing Effect
     --------------------------------------------------------- */
  function runTypingEffect() {
    if (!typingEl) return;
    const phrases = TRANSLATIONS[currentLang]._typing;
    const phrase = phrases[typingPhraseIdx % phrases.length];

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      typingEl.textContent = phrase;
      return;
    }

    if (!typingDeleting) {
      typingCharIdx += 1;
      typingEl.textContent = phrase.slice(0, typingCharIdx);
      if (typingCharIdx >= phrase.length) {
        typingDeleting = true;
        typingTimeout = setTimeout(runTypingEffect, 1750);
        return;
      }
      typingTimeout = setTimeout(runTypingEffect, 58);
    } else {
      typingCharIdx -= 1;
      typingEl.textContent = phrase.slice(0, Math.max(0, typingCharIdx));
      if (typingCharIdx <= 0) {
        typingDeleting = false;
        typingPhraseIdx = (typingPhraseIdx + 1) % phrases.length;
        typingTimeout = setTimeout(runTypingEffect, 320);
        return;
      }
      typingTimeout = setTimeout(runTypingEffect, 30);
    }
  }

  applyLanguage(currentLang, false);

  /* ---------------------------------------------------------
     6b. West Bengal Location Detection -> Bengali Prompt
     --------------------------------------------------------- */
  const wbPrompt = document.getElementById("wbPrompt");
  const wbAccept = document.getElementById("wbAccept");
  const wbDecline = document.getElementById("wbDecline");
  const wbClose = document.getElementById("wbClose");

  function showWbPrompt() {
    if (!wbPrompt) return;
    wbPrompt.classList.add("show");
    wbPrompt.setAttribute("aria-hidden", "false");
  }

  function hideWbPrompt(reason) {
    if (!wbPrompt) return;
    wbPrompt.classList.remove("show");
    wbPrompt.setAttribute("aria-hidden", "true");
    if (reason) {
      localStorage.setItem("brishti_wb_prompt", reason);
    }
  }

  if (wbAccept) {
    wbAccept.addEventListener("click", () => {
      applyLanguage("bn", true);
      hideWbPrompt("accepted");
      showToast("বাংলা ভাষা চালু হয়েছে!");
    });
  }

  if (wbDecline) {
    wbDecline.addEventListener("click", () => {
      hideWbPrompt("dismissed");
    });
  }

  if (wbClose) {
    wbClose.addEventListener("click", () => {
      hideWbPrompt("dismissed");
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && wbPrompt && wbPrompt.classList.contains("show")) {
      hideWbPrompt("dismissed");
    }
  });

  async function fetchGeoWithTimeout(url, timeoutMs = 2800) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  function isWestBengalGeo(data) {
    if (!data || data.success === false) return false;
    const region = String(data.region || data.regionName || "");
    const city = String(data.city || "");
    const regionCode = String(data.region_code || "").toUpperCase();
    const country = String(data.country_code || data.countryCode || data.country || "").toUpperCase();
    if (country && country !== "IN" && country !== "INDIA") return false;
    return (
      regionCode === "WB" ||
      /west\s*bengal|bangla/i.test(region) ||
      /kolkata|calcutta|howrah|siliguri|durgapur|asansol|medinipur|midnapore|bankura|bardhaman|burdwan|kharagpur|haldia|dubrajpur|birbhum|purulia|malda/i.test(city)
    );
  }

  async function checkWestBengalVisitor() {
    const forcePreview = new URLSearchParams(window.location.search).get("wb") === "1";
    if (forcePreview) {
      setTimeout(showWbPrompt, 450);
      return;
    }

    const promptState = localStorage.getItem("brishti_wb_prompt");
    if (promptState || currentLang !== "en") return;

    const browserLangs = navigator.languages || [navigator.language || ""];
    if (browserLangs.some((l) => /^bn\b/i.test(String(l)))) {
      setTimeout(showWbPrompt, 600);
      return;
    }

    const endpoints = [
      "https://get.geojs.io/v1/ip/geo.json",
      "https://ipwho.is/",
      "https://ipapi.co/json/"
    ];

    let matched = false;
    for (const url of endpoints) {
      const geo = await fetchGeoWithTimeout(url, 3200);
      if (isWestBengalGeo(geo)) {
        matched = true;
        break;
      }
    }

    // Re-check in case visitor manually switched language while fetch was running
    if (!localStorage.getItem("brishti_wb_prompt") && currentLang === "en" && matched) {
      showWbPrompt();
    }
  }

  checkWestBengalVisitor();

  /* ---------------------------------------------------------
     7. Mobile Drawer & Scroll Progress / Active Nav
     --------------------------------------------------------- */
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const open = !mobileDrawer.classList.contains("open");
      mobileDrawer.classList.toggle("open", open);
      menuToggle.classList.toggle("open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      mobileDrawer.setAttribute("aria-hidden", String(!open));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.setAttribute("aria-hidden", "true");
      });
    });
  }

  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("main .section");

  function onScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (scrollProgress) scrollProgress.style.width = `${progress}%`;
    if (siteHeader) siteHeader.classList.toggle("scrolled", scrollTop > 20);

    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 150;
      if (scrollTop >= top) currentId = sec.id;
    });

    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------
     8. Scroll Reveal Animation (IntersectionObserver)
     --------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---------------------------------------------------------
     9. Interactive 3D Tilt Cards & Portrait
     --------------------------------------------------------- */
  const supportsHover = window.matchMedia("(pointer: fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (supportsHover && !reducedMotion) {
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      const maxTilt = parseFloat(card.getAttribute("data-tilt-max") || "8");

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = x / rect.width;
        const py = y / rect.height;

        const rx = (0.5 - py) * (maxTilt * 2);
        const ry = (px - 0.5) * (maxTilt * 2);

        card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(6px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ---------------------------------------------------------
     10. Copy to Clipboard & Contact Form
     --------------------------------------------------------- */
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(TRANSLATIONS[currentLang]._toast.copied);
      } catch {
        // Fallback for restricted contexts
        const tmp = document.createElement("textarea");
        tmp.value = value;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        tmp.remove();
        showToast(TRANSLATIONS[currentLang]._toast.copied);
      }
    });
  });

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (senderNameInput?.value || "").trim();
      const msg = (senderMsgInput?.value || "").trim();
      const subject = encodeURIComponent(`Portfolio Connect from ${name || "Visitor"}`);
      const body = encodeURIComponent(`${msg}\n\n— Sent via Brishti Koley Portfolio`);
      showToast(TRANSLATIONS[currentLang]._toast.mail);
      window.location.href = `mailto:brishtikoley88@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  /* ---------------------------------------------------------
     11. Lightweight 3D Perspective Constellation Canvas
     --------------------------------------------------------- */
  const canvas = document.getElementById("bgCanvas");
  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext("2d");
    const palette = ["#f72585", "#b5179e", "#7209b7", "#4361ee", "#4895ef", "#4cc9f0"];
    let width = 0;
    let height = 0;
    let nodes = [];
    let pointerX = 0;
    let pointerY = 0;
    let rafId = null;

    function initCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 28 : 54;
      nodes = Array.from({ length: count }, (_, i) => ({
        x: (Math.random() - 0.5) * width * 1.4,
        y: (Math.random() - 0.5) * height * 1.4,
        z: Math.random() * 600 + 120,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        vz: (Math.random() - 0.5) * 0.65,
        color: palette[i % palette.length],
        size: Math.random() * 2 + 1.4
      }));
    }

    window.addEventListener(
      "mousemove",
      (e) => {
        pointerX = (e.clientX / window.innerWidth - 0.5) * 70;
        pointerY = (e.clientY / window.innerHeight - 0.5) * 70;
      },
      { passive: true }
    );

    function render() {
      if (document.hidden) {
        rafId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const fov = 360;
      const cx = width / 2 - pointerX;
      const cy = height / 2 - pointerY;
      const isDay = currentTheme === "day";

      const projected = nodes.map((n) => {
        n.x += n.vx;
        n.y += n.vy;
        n.z += n.vz;

        if (n.z < 90 || n.z > 760) n.vz *= -1;
        if (Math.abs(n.x) > width * 0.8) n.vx *= -1;
        if (Math.abs(n.y) > height * 0.8) n.vy *= -1;

        const scale = fov / (fov + n.z);
        return {
          sx: cx + n.x * scale,
          sy: cy + n.y * scale,
          r: Math.max(0.8, n.size * scale * 1.6),
          alpha: Math.min(0.85, scale * (isDay ? 0.55 : 0.9)),
          color: n.color
        };
      });

      // Draw subtle 3D connections
      const maxDist = width < 768 ? 115 : 145;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].sx - projected[j].sx;
          const dy = projected[i].sy - projected[j].sy;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * (isDay ? 0.16 : 0.24);
            ctx.strokeStyle = isDay
              ? `rgba(67, 97, 238, ${lineAlpha.toFixed(3)})`
              : `rgba(76, 201, 240, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(projected[i].sx, projected[i].sy);
            ctx.lineTo(projected[j].sx, projected[j].sy);
            ctx.stroke();
          }
        }
      }

      // Draw glowing 3D particles
      for (const p of projected) {
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(render);
    }

    initCanvas();
    render();

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initCanvas, 180);
    });

    window.addEventListener("beforeunload", () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  }
})();
