// UI chrome text (not content data) in Telugu, English, and Kannada. Content
// itself (data/questions.json vs data/en/questions.json, data/kn/..., etc.)
// is loaded per language separately by data.js - this file only covers
// screen labels, buttons, and messages that app.js renders around that content.

export const LANGUAGES = ['te', 'en', 'kn'];
export const DEFAULT_LANGUAGE = 'te';

const STRINGS = {
  back: { te: '← వెనుకకు', en: '← Back', kn: '← ಹಿಂದೆ' },
  changeName: { te: 'మార్చు', en: 'Change', kn: 'ಬದಲಿಸಿ' },

  introTitle: { te: 'నామ నిధి కి స్వాగతం', en: 'Welcome to Nāma Nidhi', kn: 'ನಾಮ ನಿಧಿಗೆ ಸ್ವಾಗತ' },
  introBody1: {
    te: "ఇది ఒక ఆటవిడుపు లాంటి సాధన. మీరు రెండు మార్గాలు ఎంచుకోవచ్చు. మొదటిది ఇచ్చిన అక్షరాల సమూహంలో భగవంతుని లేదా ఆ సంబంధించిన వ్యక్తుల లేదా వస్తువుల పేర్లను గుర్తించడం ('ఈనాడు' పదవినోదం లాగా ).",
    en: "Think of this as a little daily break, more play than practice. There are two ways to spend a few minutes here. One is searching for names of the divine - or people and things connected to them - hidden inside a grid of letters, much like the word-search in the newspaper.",
    kn: 'ಇದನ್ನು ಒಂದು ಸಣ್ಣ ದೈನಂದಿನ ವಿರಾಮ ಎಂದು ಭಾವಿಸಿ, ಸಾಧನೆಗಿಂತ ಹೆಚ್ಚು ಆಟ. ಇಲ್ಲಿ ಕೆಲವು ನಿಮಿಷಗಳನ್ನು ಕಳೆಯಲು ಎರಡು ಮಾರ್ಗಗಳಿವೆ. ಒಂದು, ಪತ್ರಿಕೆಯ ಪದ ಶೋಧ ಆಟದಂತೆ, ಅಕ್ಷರಗಳ ಗ್ರಿಡ್‌ನಲ್ಲಿ ಅಡಗಿರುವ ದೇವರ ಅಥವಾ ಅವರಿಗೆ ಸಂಬಂಧಿಸಿದ ವ್ಯಕ್ತಿಗಳ/ವಸ್ತುಗಳ ಹೆಸರುಗಳನ್ನು ಹುಡುಕುವುದು.',
  },
  introBody2: {
    te: 'రెండవది, తెల్సిన నామాన్ని ప్రశాంతంగా పెన్ తో పేపర్ మీద రాస్తున్నట్లు గా స్క్రీన్ మీద వ్రాయడం. దీన్ని లిఖిత జపం అంటారు. మీకు నచ్చిన పేర్లను కూడా మీరు వ్రాయవచ్చు.',
    en: 'The other is writing out a name you already know, slowly and calmly, as if pen were touching paper - except it\'s your finger on the screen. This is Likhita Japam, "written chanting." Write whatever name you like, not just the ones suggested.',
    kn: 'ಇನ್ನೊಂದು, ನಿಮಗೆ ಈಗಾಗಲೇ ತಿಳಿದಿರುವ ಹೆಸರನ್ನು ನಿಧಾನವಾಗಿ, ಶಾಂತವಾಗಿ ಬರೆಯುವುದು - ಪೆನ್ನು ಕಾಗದದ ಮೇಲೆ ಇರುವಂತೆ, ಆದರೆ ಇಲ್ಲಿ ನಿಮ್ಮ ಬೆರಳು ಪರದೆಯ ಮೇಲೆ ಇರುತ್ತದೆ. ಇದನ್ನು ಲಿಖಿತ ಜಪ ಎಂದು ಕರೆಯುತ್ತಾರೆ. ಸೂಚಿಸಿದ ಹೆಸರುಗಳು ಮಾತ್ರವಲ್ಲದೆ ನಿಮಗೆ ಇಷ್ಟವಾದ ಯಾವುದೇ ಹೆಸರನ್ನು ಬರೆಯಬಹುದು.',
  },
  introBody3: {
    te: 'స్కోర్ బోర్డు లో మీ ప్రగతి ని చూడగలరు. మన బృందంలోని మిగతా వారి ప్రగతి కూడా అక్కడ ఉంటుంది.',
    en: "You'll find your own progress on the Scoreboard, right alongside everyone else in our little network.",
    kn: 'ಸ್ಕೋರ್ ಬೋರ್ಡ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಗತಿಯನ್ನು ನೋಡಬಹುದು. ನಮ್ಮ ಬಳಗದ ಇತರರ ಪ್ರಗತಿ ಕೂಡ ಅಲ್ಲಿ ಇರುತ್ತದೆ.',
  },
  introBody4: {
    te: 'ఇది చెయ్యటానికి ముఖ్య కారణం, మన phone ద్వారా మనం చాల సేపు మనం సమాచార సేకరణ యంత్రాలుగా ఉంటున్నాం. కొంచెం సేపు దానికి విరామం అవసరం అనిపించి వేరే ఎదో పని బదులు ఇది పురుషార్థం గా కూడా పనికి వస్తుంది అన్న భావం తో దీనికి పూనుకున్నా.',
    en: "Why I made this: our phones keep us glued to them, endlessly gathering information we don't really need. It felt like this could be a nice little break from that - a few minutes spent on something worthwhile instead.",
    kn: 'ಇದನ್ನು ಏಕೆ ಮಾಡಿದೆ ಎಂದರೆ: ನಮ್ಮ ಫೋನ್‌ಗಳು ನಮ್ಮನ್ನು ಸದಾ ಹಿಡಿದಿಟ್ಟುಕೊಂಡು, ನಮಗೆ ನಿಜವಾಗಿಯೂ ಅಗತ್ಯವಿಲ್ಲದ ಮಾಹಿತಿಯನ್ನು ಸಂಗ್ರಹಿಸುತ್ತಲೇ ಇರುತ್ತವೆ. ಅದಕ್ಕೊಂದು ಸಣ್ಣ ವಿರಾಮ - ಬದಲಿಗೆ ಒಳ್ಳೆಯದೇನಾದರೂ ಮಾಡಲು ಕೆಲವು ನಿಮಿಷ ಕಳೆಯುವುದು - ಚೆನ್ನಾಗಿರಬಹುದು ಎಂದೆನಿಸಿತು.',
  },
  introPrivacyNote: {
    te: 'మీ భద్రత గురించి: ఇది కేవలం ఒక వ్యక్తిగత సాధన కోసం రూపొందించిన యాప్ - యాడ్‌లు గానీ, ట్రాకింగ్ గానీ ఉండవు. మీరిచ్చే పేరు (అసలు పేరు కానక్కర్లేదు, ముద్దుపేరు చాలు) మరియు మీ ఆట పురోగతి తప్ప వేరే ఏ వ్యక్తిగత సమాచారం సేకరించబడదు. ఇది మన బృందం లోపలే ఉంటుంది - ఎక్కడికీ అమ్మబడదు, ఎవరికీ ఇవ్వబడదు. మీ విలువైన అభిప్రాయం, సలహా లేదా సూచనలను దయచేసి <a href="mailto:namanidhi07@gmail.com">namanidhi07@gmail.com</a>కి తెలియజేయండి.',
    en: 'On your safety: This is purely a personal sadhana app - no ads, no tracking. Beyond the name you enter (a nickname is completely fine, it doesn\'t need to be your real name) and your own play progress, nothing else about you is collected. Everything stays within our own network - never sold, never handed to anyone outside it. Please share your valuable feedback, advice, or suggestions at <a href="mailto:namanidhi07@gmail.com">namanidhi07@gmail.com</a>.',
    kn: 'ನಿಮ್ಮ ಸುರಕ್ಷತೆಯ ಬಗ್ಗೆ: ಇದು ಸಂಪೂರ್ಣವಾಗಿ ವೈಯಕ್ತಿಕ ಸಾಧನಾ ಆ್ಯಪ್ - ಜಾಹೀರಾತುಗಳಿಲ್ಲ, ಟ್ರ್ಯಾಕಿಂಗ್ ಇಲ್ಲ. ನೀವು ನೀಡುವ ಹೆಸರು (ಅಡ್ಡಹೆಸರಾದರೂ ಸಾಕು, ನಿಜವಾದ ಹೆಸರೇ ಬೇಕಿಲ್ಲ) ಮತ್ತು ನಿಮ್ಮ ಆಟದ ಪ್ರಗತಿ ಹೊರತು ಬೇರೆ ಯಾವುದೇ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ. ಇದು ನಮ್ಮ ಬಳಗದ ಒಳಗೇ ಇರುತ್ತದೆ - ಎಲ್ಲಿಯೂ ಮಾರಾಟವಾಗುವುದಿಲ್ಲ, ಯಾರಿಗೂ ಕೊಡುವುದಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಅಮೂಲ್ಯ ಅಭಿಪ್ರಾಯ, ಸಲಹೆ ಅಥವಾ ಸೂಚನೆಗಳನ್ನು <a href="mailto:namanidhi07@gmail.com">namanidhi07@gmail.com</a> ಗೆ ತಿಳಿಸಿ.',
  },
  introContentCredits: {
    te: 'కొన్ని స్తోత్రాల నామాలు, అర్థాలు <a href="https://www.hindupedia.com" target="_blank" rel="noopener">Hindupedia</a> నుండి, వారి అనుమతితో తీసుకోబడ్డాయి.',
    en: 'Word meanings for some stotrams are adapted from <a href="https://www.hindupedia.com" target="_blank" rel="noopener">Hindupedia</a>, used with their permission.',
    kn: 'ಕೆಲವು ಸ್ತೋತ್ರಗಳ ಹೆಸರುಗಳ ಅರ್ಥಗಳನ್ನು <a href="https://www.hindupedia.com" target="_blank" rel="noopener">Hindupedia</a> ನಿಂದ, ಅವರ ಅನುಮತಿಯೊಂದಿಗೆ ಪಡೆಯಲಾಗಿದೆ.',
  },
  feedbackNote: {
    te: 'మీ విలువైన అభిప్రాయం, సలహా లేదా సూచనలను దయచేసి <a href="mailto:namanidhi07@gmail.com">namanidhi07@gmail.com</a>కి తెలియజేయండి.',
    en: 'Please share your valuable feedback, advice, or suggestions at <a href="mailto:namanidhi07@gmail.com">namanidhi07@gmail.com</a>.',
    kn: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಅಮೂಲ್ಯ ಅಭಿಪ್ರಾಯ, ಸಲಹೆ ಅಥವಾ ಸೂಚನೆಗಳನ್ನು <a href="mailto:namanidhi07@gmail.com">namanidhi07@gmail.com</a> ಗೆ ತಿಳಿಸಿ.',
  },
  shareBtnLabel: {
    te: '↗ మిత్రులతో పంచుకోండి',
    en: '↗ Share with friends',
    kn: '↗ ಸ್ನೇಹಿತರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ',
  },
  shareMessage: {
    te: 'నామ నిధి - నామాల్లో దాగిన రత్నాలను వెతికే ఒక భక్తి పద పజిల్ ఆట. మీరు కూడా ప్రయత్నించండి!',
    en: 'Nāma Nidhi - a devotional word-search game for finding hidden names. Try it out!',
    kn: 'ನಾಮ ನಿಧಿ - ಅಡಗಿರುವ ಹೆಸರುಗಳನ್ನು ಹುಡುಕುವ ಭಕ್ತಿಪೂರ್ವಕ ಪದ ಶೋಧ ಆಟ. ನೀವೂ ಪ್ರಯತ್ನಿಸಿ!',
  },
  installGuideLink: {
    te: 'యాప్‌గా ఇన్‌స్టాల్ చేసుకోవడం ఎలా? →',
    en: 'How to install this as an app →',
    kn: 'ಇದನ್ನು ಆ್ಯಪ್ ಆಗಿ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುವುದು ಹೇಗೆ? →',
  },
  introSignature: {
    te: 'Just a random thought in action....but once started, it was absorbing for me. Hope you too enjoy it.',
    en: 'Just a random thought in action....but once started, it was absorbing for me. Hope you too enjoy it.',
    kn: 'Just a random thought in action....but once started, it was absorbing for me. Hope you too enjoy it.',
  },
  continueBtn: { te: 'ప్రారంభించండి', en: 'Continue', kn: 'ಮುಂದುವರಿಸಿ' },

  appTitle: { te: 'నామ నిధి', en: 'Nāma Nidhi', kn: 'ನಾಮ ನಿಧಿ' },
  dedication: {
    te: 'భగవాన్ శ్రీ సత్యసాయి బాబా వారి పాదపద్మములకు ప్రేమపూర్వకంగా సమర్పితం',
    en: 'Lovingly dedicated to the lotus feet of Bhagawan Sri Sathya Sai Baba',
    kn: 'ಭಗವಾನ್ ಶ್ರೀ ಸತ್ಯಸಾಯಿ ಬಾಬಾ ಅವರ ಪಾದಕಮಲಗಳಿಗೆ ಪ್ರೀತಿಯಿಂದ ಸಮರ್ಪಿತ',
  },
  appTagline: { te: 'నామాల్లో దాగిన రత్నాలు', en: 'Gems hidden in names', kn: 'ಹೆಸರುಗಳಲ್ಲಿ ಅಡಗಿರುವ ರತ್ನಗಳು' },
  nameGatePrompt: { te: 'ఆడటానికి మీ పేరు లేదా ముద్దుపేరు రాయండి', en: 'Enter your name or nickname to play', kn: 'ಆಡಲು ನಿಮ್ಮ ಹೆಸರು ಅಥವಾ ಅಡ್ಡಹೆಸರನ್ನು ಬರೆಯಿರಿ' },
  namePlaceholder: { te: 'మీ పేరు', en: 'Your name', kn: 'ನಿಮ್ಮ ಹೆಸರು' },
  beginBtn: { te: 'ప్రారంభించండి', en: 'Start', kn: 'ಪ್ರಾರಂಭಿಸಿ' },
  resumeNoticeText: {
    te: (name) => `"${name}" పేరుతో ఇప్పటికే ఆట చరిత్ర ఉంది. ఇది మీరే గతంలో వాడిన పేరైతే పర్వాలేదు — కానీ వేరే వ్యక్తి వాడిన పేరైతే, మీ స్కోర్లు వారి స్కోర్లతో కలిసిపోతాయి.`,
    en: (name) => `"${name}" already has play history. If this is your own name from before, that's fine - but if it belongs to someone else, your scores will merge with theirs.`,
    kn: (name) => `"${name}" ಎಂಬ ಹೆಸರಿಗೆ ಈಗಾಗಲೇ ಆಟದ ಇತಿಹಾಸ ಇದೆ. ಇದು ಹಿಂದೆ ನೀವೇ ಬಳಸಿದ ಹೆಸರಾಗಿದ್ದರೆ ಪರವಾಗಿಲ್ಲ — ಆದರೆ ಇದು ಬೇರೊಬ್ಬರ ಹೆಸರಾಗಿದ್ದರೆ, ನಿಮ್ಮ ಸ್ಕೋರ್‌ಗಳು ಅವರ ಸ್ಕೋರ್‌ಗಳೊಂದಿಗೆ ಸೇರಿಕೊಳ್ಳುತ್ತವೆ.`,
  },
  resumeConfirmBtn: { te: 'ఇది నేనే, కొనసాగించు', en: "It's me, continue", kn: 'ಇದು ನಾನೇ, ಮುಂದುವರಿಸಿ' },
  resumeCancelBtn: { te: 'వెనక్కి, పేరు మార్చాలి', en: 'Go back, change name', kn: 'ಹಿಂದಕ್ಕೆ, ಹೆಸರು ಬದಲಿಸಿ' },

  languageLabel: { te: 'భాష', en: 'Language', kn: 'ಭಾಷೆ' },
  languageTelugu: { te: 'తెలుగు', en: 'తెలుగు', kn: 'తెలుగు' },
  languageEnglish: { te: 'English', en: 'English', kn: 'English' },
  languageKannada: { te: 'ಕನ್ನಡ', en: 'ಕನ್ನಡ', kn: 'ಕನ್ನಡ' },
  languageNote: {
    te: 'ఆంగ్ల విధానంలో స్కోర్లు ఈ పరికరంలో మాత్రమే విడిగా భద్రపరచబడతాయి.',
    en: 'Scores in English mode are kept separately, only on this device.',
    kn: 'ಕನ್ನಡ ವಿಧಾನದಲ್ಲಿ ಸ್ಕೋರ್‌ಗಳು ಈ ಸಾಧನದಲ್ಲಿ ಮಾತ್ರ ಪ್ರತ್ಯೇಕವಾಗಿ ಉಳಿಸಲ್ಪಡುತ್ತವೆ.',
  },

  chooseModePrompt: { te: 'మీకు నచ్చిన విధానాన్ని ఎంచుకోండి', en: 'Choose how you would like to play', kn: 'ನಿಮಗೆ ಇಷ್ಟವಾದ ವಿಧಾನವನ್ನು ಆಯ್ಕೆಮಾಡಿ' },
  homeStatMembersLabel: { te: 'బృందంలో సభ్యులు', en: 'Members in our network', kn: 'ಬಳಗದಲ್ಲಿ ಸದಸ್ಯರು' },
  homeStatJapamLabel: { te: 'అందరూ కలిసి రాసిన నామాలు', en: 'Names written together', kn: 'ಎಲ್ಲರೂ ಸೇರಿ ಬರೆದ ಹೆಸರುಗಳು' },
  homeStatsAllLanguagesNote: {
    te: 'అన్ని భాషల్లో అందరూ కలిపి',
    en: 'Across all languages combined',
    kn: 'ಎಲ್ಲಾ ಭಾಷೆಗಳ ಸಂಯೋಜಿತ',
  },
  namaGuptaNidhiTitle: { te: 'నామ గుప్త నిధి', en: 'Nāma Gupta Nidhi', kn: 'ನಾಮ ಗುಪ್ತ ನಿಧಿ' },
  namaGuptaNidhiSub: { te: 'పజిల్ ఆడండి, స్తోత్రాలను పరీక్షించుకోండి', en: 'Play word puzzles, test your stotram recall', kn: 'ಪದ ಪಜಲ್ ಆಡಿ, ಸ್ತೋತ್ರಗಳ ನೆನಪನ್ನು ಪರೀಕ್ಷಿಸಿಕೊಳ್ಳಿ' },
  likhitaJapamTitle: { te: 'లిఖిత జపం', en: 'Likhita Japam', kn: 'ಲಿಖಿತ ಜಪ' },
  likhitaJapamSub: { te: 'నామాన్ని ప్రశాంతంగా రాయండి', en: 'Write a name calmly, one letter at a time', kn: 'ಹೆಸರನ್ನು ಶಾಂತವಾಗಿ, ಒಂದೊಂದೇ ಅಕ್ಷರ ಬರೆಯಿರಿ' },
  chooseSubModePrompt: { te: 'ఏ పజిల్ ఆడాలనుకుంటున్నారు?', en: 'Which puzzle would you like to play?', kn: 'ಯಾವ ಪಜಲ್ ಆಡಬಯಸುತ್ತೀರಿ?' },
  generalModeTitle: { te: 'పురాణాలు', en: 'Puranas', kn: 'ಪುರಾಣಗಳು' },
  generalModeSub: { te: 'అన్ని నామాల నుండి కలగలిపిన పజిల్', en: 'A mixed puzzle drawn from all names', kn: 'ಎಲ್ಲಾ ಹೆಸರುಗಳಿಂದ ಆಯ್ದ ಮಿಶ್ರ ಪಜಲ್' },
  generalDifficultyLabel: { te: 'స్థాయి:', en: 'Level:', kn: 'ಹಂತ:' },
  stotraParikshaTitle: { te: 'స్తోత్ర పరీక్ష', en: 'Stotra Pariksha', kn: 'ಸ್ತೋತ್ರ ಪರೀಕ್ಷೆ' },
  stotraParikshaSub: { te: 'మీ అవగాహనను పరీక్షించుకోండి', en: 'Test how well you know a stotram', kn: 'ಒಂದು ಸ್ತೋತ್ರ ನಿಮಗೆ ಎಷ್ಟು ಗೊತ್ತಿದೆ ಎಂದು ಪರೀಕ್ಷಿಸಿಕೊಳ್ಳಿ' },
  saiSatcharitraTitle: { te: 'శ్రీ సాయి సచ్చరిత్ర', en: 'Sri Sai Satcharitra', kn: 'ಶ್ರೀ ಸಾಯಿ ಸಚ್ಚರಿತ್ರೆ' },
  saiSatcharitraSub: {
    te: 'సాయి సచ్చరిత్రలోని పేర్లు, స్థలాలు, లీలలను పరీక్షించుకోండి',
    en: 'Test the names, places, and miracles from Sai Satcharitra',
    kn: 'ಸಾಯಿ ಸಚ್ಚರಿತ್ರೆಯ ಹೆಸರುಗಳು, ಸ್ಥಳಗಳು, ಲೀಲೆಗಳನ್ನು ಪರೀಕ್ಷಿಸಿಕೊಳ್ಳಿ',
  },
  scoreboardBtn: { te: 'స్కోరు బోర్డు', en: 'Scoreboard', kn: 'ಸ್ಕೋರ್ ಬೋರ್ಡ್' },
  aboutBtn: { te: 'ఈ యాప్ గురించి', en: 'About this app', kn: 'ಈ ಆ್ಯಪ್ ಬಗ್ಗೆ' },

  newBadge: { te: 'కొత్తది', en: 'New', kn: 'ಹೊಸದು' },
  todaysPuzzleTitle: { te: 'నేటి పజిల్', en: "Today's Puzzle", kn: 'ಇಂದಿನ ಪಜಲ್' },
  todaysPuzzleSub: {
    te: 'చిన్న పజిల్ - ప్రతిరోజూ కొత్తది, ఫలితాన్ని పంచుకోండి',
    en: 'A quick one, fresh every day - share your result',
    kn: 'ಚಿಕ್ಕ ಪಜಲ್ - ಪ್ರತಿದಿನ ಹೊಸದು, ನಿಮ್ಮ ಫಲಿತಾಂಶ ಹಂಚಿಕೊಳ್ಳಿ',
  },
  todaysPuzzleResultTitle: { te: 'నేటి ఫలితం', en: "Today's result", kn: 'ಇಂದಿನ ಫಲಿತಾಂಶ' },
  todaysPuzzleAlreadyPlayedNote: {
    te: 'మీరు ఈరోజు నేటి పజిల్ ఇప్పటికే ఆడారు - మీ ఫలితం ఇది. రేపు మళ్ళీ రండి!',
    en: "You've already played today's puzzle - here's your result. Come back tomorrow!",
    kn: 'ನೀವು ಇಂದಿನ ಪಜಲ್ ಈಗಾಗಲೇ ಆಡಿದ್ದೀರಿ - ಇದು ನಿಮ್ಮ ಫಲಿತಾಂಶ. ನಾಳೆ ಮತ್ತೆ ಬನ್ನಿ!',
  },
  todaysPuzzleFoundLine: {
    te: (found, total) => `${total}లో ${found} పేర్లు కనుగొన్నారు`,
    en: (found, total) => `You found ${found} of ${total} names`,
    kn: (found, total) => `${total} ರಲ್ಲಿ ${found} ಹೆಸರುಗಳನ್ನು ಕಂಡುಹಿಡಿದಿದ್ದೀರಿ`,
  },
  todaysPuzzleElapsedLabel: {
    te: (time) => `సమయం: ${time}`,
    en: (time) => `Time: ${time}`,
    kn: (time) => `ಸಮಯ: ${time}`,
  },
  todaysPuzzleShareBtn: { te: 'ఫలితాన్ని పంచుకోండి', en: 'Share my result', kn: 'ನನ್ನ ಫಲಿತಾಂಶ ಹಂಚಿಕೊಳ್ಳಿ' },
  todaysPuzzleShareIntro: {
    te: (found, total) => `నేటి నామ నిధి పజిల్‌లో ${total}లో ${found} పేర్లు కనుగొన్నాను!`,
    en: (found, total) => `I found ${found} of ${total} names in today's Nāma Nidhi puzzle!`,
    kn: (found, total) => `ಇಂದಿನ ನಾಮ ನಿಧಿ ಪಜಲ್‌ನಲ್ಲಿ ${total} ರಲ್ಲಿ ${found} ಹೆಸರುಗಳನ್ನು ಕಂಡುಹಿಡಿದೆ!`,
  },
  todaysPuzzleShareCta: { te: 'మీరూ ప్రయత్నించండి:', en: 'Try it yourself:', kn: 'ನೀವೂ ಪ್ರಯತ್ನಿಸಿ:' },
  todaysPuzzleSaveBtn: { te: 'స్కోరు బోర్డులో నిల్వ చేయండి', en: 'Save to Scoreboard', kn: 'ಸ್ಕೋರ್ ಬೋರ್ಡ್‌ನಲ್ಲಿ ಉಳಿಸಿ' },
  todaysPuzzleSavePrompt: {
    te: 'స్కోరు బోర్డులో చేర్చడానికి మీ పేరు రాయండి',
    en: 'Enter your name to save this to the scoreboard',
    kn: 'ಸ್ಕೋರ್ ಬೋರ್ಡ್‌ಗೆ ಸೇರಿಸಲು ನಿಮ್ಮ ಹೆಸರು ಬರೆಯಿರಿ',
  },
  todaysPuzzleSavedConfirm: { te: 'నిల్వ చేయబడింది!', en: 'Saved!', kn: 'ಉಳಿಸಲಾಗಿದೆ!' },
  todaysPuzzleBackHome: { te: 'హోమ్‌కి వెళ్ళండి', en: 'Back to Home', kn: 'ಹೋಮ್‌ಗೆ ಹೋಗಿ' },

  puzzleInstructions: {
    te: 'కింద సూచనల్లో ఉన్న నామాలను అక్షరాల్లో వేలితో గీసి కనుగొనండి',
    en: 'Find the names listed below by tracing them in the grid with your finger',
    kn: 'ಕೆಳಗೆ ಪಟ್ಟಿ ಮಾಡಿರುವ ಹೆಸರುಗಳನ್ನು ಗ್ರಿಡ್‌ನಲ್ಲಿ ಬೆರಳಿನಿಂದ ಗುರುತಿಸಿ ಹುಡುಕಿ',
  },
  newPuzzleBtn: { te: 'కొత్త పజిల్', en: 'New puzzle', kn: 'ಹೊಸ ಪಜಲ್' },
  showAnswerBtn: { te: 'సమాధానం చూపు', en: 'Show answer', kn: 'ಉತ್ತರ ತೋರಿಸಿ' },
  hintsTitle: { te: 'సూచనలు', en: 'Hints', kn: 'ಸೂಚನೆಗಳು' },
  continueLevelBtn: { te: 'కొనసాగించు', en: 'Continue', kn: 'ಮುಂದುವರಿಸಿ' },

  flagHintExplainer: {
    te: '🚩 ఏదైనా పదం లేదా దాని అర్థం సందేహాస్పదంగా అనిపిస్తే, పక్కన ఉన్న జెండా గుర్తును నొక్కి మాకు తెలియజేయండి.',
    en: '🚩 If a word or its meaning looks off, tap the flag next to it to let us know.',
    kn: '🚩 ಒಂದು ಪದ ಅಥವಾ ಅದರ ಅರ್ಥ ಸಂಶಯಾಸ್ಪದ ಎನಿಸಿದರೆ, ಪಕ್ಕದಲ್ಲಿರುವ ಧ್ವಜ ಚಿಹ್ನೆಯನ್ನು ಒತ್ತಿ ನಮಗೆ ತಿಳಿಸಿ.',
  },
  flagBtnTitle: { te: 'ఈ పదం/అర్థం సందేహాస్పదంగా అనిపిస్తే గుర్తు పెట్టండి', en: 'Flag this word/meaning as doubtful', kn: 'ಈ ಪದ/ಅರ್ಥ ಸಂಶಯಾಸ್ಪದವಾಗಿದ್ದರೆ ಗುರುತಿಸಿ' },
  flaggedConfirm: { te: 'గుర్తు పెట్టబడింది', en: 'Flagged', kn: 'ಗುರುತಿಸಲಾಗಿದೆ' },
  dismissFlagBtn: { te: 'పరిష్కరించబడింది', en: 'Resolved', kn: 'ಪರಿಹರಿಸಲಾಗಿದೆ' },
  flaggedQuestionsTitle: { te: 'సందేహాస్పదమైన ప్రశ్నలు', en: 'Questionable questions', kn: 'ಸಂಶಯಾಸ್ಪದ ಪ್ರಶ್ನೆಗಳು' },
  noFlaggedEntries: { te: 'ఇంకా ఏవీ గుర్తు పెట్టలేదు.', en: 'Nothing flagged yet.', kn: 'ಇನ್ನೂ ಏನನ್ನೂ ಗುರುತಿಸಿಲ್ಲ.' },
  colWord: { te: 'పదం', en: 'Word', kn: 'ಪದ' },
  colMeaning: { te: 'అర్థం', en: 'Meaning', kn: 'ಅರ್ಥ' },
  colSource: { te: 'ఎక్కడ నుండి', en: 'From', kn: 'ಎಲ್ಲಿಂದ' },
  colFlaggedBy: { te: 'ఎవరు గుర్తించారు', en: 'Flagged by', kn: 'ಯಾರು ಗುರುತಿಸಿದರು' },
  colFlaggedAt: { te: 'ఎప్పుడు', en: 'When', kn: 'ಯಾವಾಗ' },
  sourceGeneral: { te: 'పురాణాలు', en: 'Puranas', kn: 'ಪುರಾಣಗಳು' },

  congratulations: { te: 'అభినందనలు!', en: 'Well done!', kn: 'ಅಭಿನಂದನೆಗಳು!' },
  allFoundLevel: { te: 'అన్ని నామాలు దొరికాయి.', en: 'You found every name.', kn: 'ಎಲ್ಲಾ ಹೆಸರುಗಳನ್ನೂ ಕಂಡುಹಿಡಿದಿದ್ದೀರಿ.' },

  poolExhaustedTitle: { te: 'అన్ని నామాలు చాలాసార్లు వచ్చాయి!', en: "You've seen every name here!", kn: 'ಇಲ್ಲಿನ ಎಲ್ಲಾ ಹೆಸರುಗಳನ್ನೂ ಹಲವು ಬಾರಿ ನೋಡಿದ್ದೀರಿ!' },
  poolExhaustedGeneralMessage: {
    te: 'ఈ విభాగంలోని అన్ని నామాలు ఇప్పటికే చాలాసార్లు కనిపించాయి. కొంచెం విరామం తర్వాత మళ్ళీ రండి, లేదా స్తోత్ర పరీక్ష ప్రయత్నించండి.',
    en: "You've already been asked every name in this pool many times over. Take a little break and come back later, or try Stotra Pariksha for now.",
    kn: 'ಈ ವಿಭಾಗದಲ್ಲಿನ ಎಲ್ಲಾ ಹೆಸರುಗಳನ್ನೂ ನಿಮಗೆ ಈಗಾಗಲೇ ಹಲವು ಬಾರಿ ಕೇಳಲಾಗಿದೆ. ಸ್ವಲ್ಪ ವಿರಾಮ ತೆಗೆದುಕೊಂಡು ನಂತರ ಬನ್ನಿ, ಅಥವಾ ಸದ್ಯಕ್ಕೆ ಸ್ತೋತ್ರ ಪರೀಕ್ಷೆ ಪ್ರಯತ್ನಿಸಿ.',
  },
  poolExhaustedStotramMessage: {
    te: 'ఈ స్తోత్రంలోని అన్ని నామాలు ఇప్పటికే చాలాసార్లు కనిపించాయి. వేరే స్తోత్రం ఎంచుకోండి, లేదా పురాణాలు ప్రయత్నించండి.',
    en: "You've already been asked every name in this stotram many times over. Choose a different stotram, or try Puranas for now.",
    kn: 'ಈ ಸ್ತೋತ್ರದಲ್ಲಿನ ಎಲ್ಲಾ ಹೆಸರುಗಳನ್ನೂ ನಿಮಗೆ ಈಗಾಗಲೇ ಹಲವು ಬಾರಿ ಕೇಳಲಾಗಿದೆ. ಬೇರೆ ಸ್ತೋತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ, ಅಥವಾ ಸದ್ಯಕ್ಕೆ ಪುರಾಣಗಳು ಪ್ರಯತ್ನಿಸಿ.',
  },
  poolExhaustedSwitchToStotra: { te: 'స్తోత్ర పరీక్షకు వెళ్ళండి', en: 'Go to Stotra Pariksha', kn: 'ಸ್ತೋತ್ರ ಪರೀಕ್ಷೆಗೆ ಹೋಗಿ' },
  poolExhaustedSwitchToPuranas: { te: 'పురాణాలకు వెళ్ళండి', en: 'Go to Puranas', kn: 'ಪುರಾಣಗಳಿಗೆ ಹೋಗಿ' },
  poolExhaustedSaiSatcharitraMessage: {
    te: 'ఈ విభాగంలోని అన్ని నామాలు ఇప్పటికే చాలాసార్లు కనిపించాయి. వేరే విభాగం ఎంచుకోండి, లేదా పురాణాలు ప్రయత్నించండి.',
    en: "You've already been asked every name in this section many times over. Choose a different section, or try Puranas for now.",
    kn: 'ಈ ವಿಭಾಗದಲ್ಲಿನ ಎಲ್ಲಾ ಹೆಸರುಗಳನ್ನೂ ನಿಮಗೆ ಈಗಾಗಲೇ ಹಲವು ಬಾರಿ ಕೇಳಲಾಗಿದೆ. ಬೇರೆ ವಿಭಾಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ, ಅಥವಾ ಸದ್ಯಕ್ಕೆ ಪುರಾಣಗಳು ಪ್ರಯತ್ನಿಸಿ.',
  },

  soonBadge: { te: 'త్వరలో', en: 'Soon', kn: 'ಶೀಘ್ರದಲ್ಲಿ' },
  soonSub: { te: 'త్వరలో వస్తుంది', en: 'Coming soon', kn: 'ಶೀಘ್ರದಲ್ಲಿ ಬರಲಿದೆ' },
  playableBadge: { te: 'ఆడవచ్చు', en: 'Play', kn: 'ಆಡಿ' },
  stotramCardSub: {
    te: 'గ్రిడ్ సైజు, ప్రశ్నల సంఖ్య ప్రతిసారి మారుతుంది',
    en: 'Grid size and question count change every round',
    kn: 'ಗ್ರಿಡ್ ಗಾತ್ರ ಮತ್ತು ಪ್ರಶ್ನೆಗಳ ಸಂಖ್ಯೆ ಪ್ರತಿ ಸುತ್ತಿನಲ್ಲಿ ಬದಲಾಗುತ್ತದೆ',
  },
  stotramFoundAll: {
    te: (title) => `${title}లోని అన్ని నామాలను మీరు కనుగొన్నారు.`,
    en: (title) => `You found every name in ${title}.`,
    kn: (title) => `${title}ನಲ್ಲಿನ ಎಲ್ಲಾ ಹೆಸರುಗಳನ್ನೂ ನೀವು ಕಂಡುಹಿಡಿದಿದ್ದೀರಿ.`,
  },
  stotramAboutLabel: {
    te: (title) => `${title} గురించి:`,
    en: (title) => `About ${title}:`,
    kn: (title) => `${title} ಬಗ್ಗೆ:`,
  },
  stotramSourceCreditHindupedia: {
    te: (title, url) =>
      `${title} నామాలు, అర్థాలు <a href="${url}" target="_blank" rel="noopener">Hindupedia</a> నుండి, వారి అనుమతితో తీసుకోబడ్డాయి.`,
    en: (title, url) =>
      `Word meanings for ${title} are adapted from <a href="${url}" target="_blank" rel="noopener">Hindupedia</a>, used with their permission.`,
    kn: (title, url) =>
      `${title} ಹೆಸರುಗಳ ಅರ್ಥಗಳನ್ನು <a href="${url}" target="_blank" rel="noopener">Hindupedia</a> ನಿಂದ, ಅವರ ಅನುಮತಿಯೊಂದಿಗೆ ಪಡೆಯಲಾಗಿದೆ.`,
  },
  playAgainBtn: { te: 'మళ్ళీ ఆడండి', en: 'Play again', kn: 'ಮತ್ತೆ ಆಡಿ' },
  finishBtn: { te: 'ముగించు', en: 'Finish', kn: 'ಮುಗಿಸಿ' },

  recordHintExplainer: {
    te: '🎙 ఏదైనా పేరు పక్కన ఉన్న మైక్ గుర్తును నొక్కి, మీ స్వరంలో రికార్డు చేయండి - అది మీ ఫోన్‌లోనే ఉంటుంది, రాయడం పూర్తయినప్పుడు వినిపిస్తుంది.',
    en: '🎙 Tap the mic next to any name to record it in your own voice - it stays on your device, and plays back when you finish tracing.',
    kn: '🎙 ಯಾವುದೇ ಹೆಸರಿನ ಪಕ್ಕದ ಮೈಕ್ ಒತ್ತಿ ನಿಮ್ಮ ಧ್ವನಿಯಲ್ಲಿ ರೆಕಾರ್ಡ್ ಮಾಡಿ - ಅದು ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲೇ ಇರುತ್ತದೆ, ಬರೆದು ಮುಗಿಸಿದಾಗ ಪ್ಲೇ ಆಗುತ್ತದೆ.',
  },
  recordBtnTitle: { te: 'మీ స్వరాన్ని రికార్డు చేయండి', en: 'Record your voice for this name', kn: 'ಈ ಹೆಸರಿಗಾಗಿ ನಿಮ್ಮ ಧ್ವನಿ ರೆಕಾರ್ಡ್ ಮಾಡಿ' },
  stopRecordingTitle: { te: 'ఆపడానికి నొక్కండి', en: 'Tap to stop', kn: 'ನಿಲ್ಲಿಸಲು ಒತ್ತಿ' },
  playRecordingTitle: { te: 'మీ రికార్డింగ్ వినండి', en: 'Play your recording', kn: 'ನಿಮ್ಮ ರೆಕಾರ್ಡಿಂಗ್ ಕೇಳಿ' },
  deleteRecordingTitle: { te: 'తొలగించి మళ్ళీ రికార్డు చేయండి', en: 'Delete and re-record', kn: 'ಅಳಿಸಿ ಮತ್ತೆ ರೆಕಾರ್ಡ್ ಮಾಡಿ' },

  japamPickerTitle: { te: 'ఏ నామాన్ని రాద్దాం?', en: 'Which name shall we write?', kn: 'ಯಾವ ಹೆಸರನ್ನು ಬರೆಯೋಣ?' },
  japamCustomPrompt: { te: 'లేదా మీకు నచ్చిన నామాన్ని రాయండి', en: 'Or write any name you like', kn: 'ಅಥವಾ ನಿಮಗೆ ಇಷ್ಟವಾದ ಹೆಸರನ್ನು ಬರೆಯಿರಿ' },
  japamCustomPlaceholder: { te: 'రాయాలనుకున్న నామాన్ని టైప్ చేయండి', en: 'Type the name you want to trace', kn: 'ಬರೆಯಬೇಕಾದ ಹೆಸರನ್ನು ಟೈಪ್ ಮಾಡಿ' },
  suggestedBadge: { te: 'సూచించినది', en: 'Suggested', kn: 'ಸೂಚಿಸಿದ್ದು' },

  likhitaJapamHeading: { te: 'లిఖిత జపం', en: 'Likhita Japam', kn: 'ಲಿಖಿತ ಜಪ' },
  japamTraceInstructions: {
    te: 'చుక్కలను అనుసరిస్తూ వేలితో గీయండి',
    en: 'Trace the dots with your finger',
    kn: 'ಚುಕ್ಕೆಗಳನ್ನು ಅನುಸರಿಸುತ್ತಾ ಬೆರಳಿನಿಂದ ಬರೆಯಿರಿ',
  },
  japamTraceLoadError: {
    te: 'ఇది సిద్ధం చేయడంలో సమస్య వచ్చింది. మళ్ళీ ప్రయత్నించండి.',
    en: "Couldn't get this ready to write. Please try again.",
    kn: 'ಇದನ್ನು ಸಿದ್ಧಪಡಿಸುವಲ್ಲಿ ಸಮಸ್ಯೆ ಆಯಿತು. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
  },
  japamTraceRetryBtn: { te: 'మళ్ళీ ప్రయత్నించండి', en: 'Try again', kn: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ' },
  japamLandscapeHint: {
    te: '📱 ఫోన్‌ను అడ్డంగా (ల్యాండ్‌స్కేప్) తిప్పితే రాయడం మరింత సులభంగా ఉంటుంది',
    en: '📱 Turning your phone sideways (landscape) makes writing easier',
    kn: '📱 ಫೋನ್ ಅಡ್ಡವಾಗಿ (ಲ್ಯಾಂಡ್‌ಸ್ಕೇಪ್) ತಿರುಗಿಸಿದರೆ ಬರೆಯುವುದು ಇನ್ನಷ್ಟು ಸುಲಭ',
  },
  japamSessionCount: { te: (n) => `ఈ సెషన్‌లో: ${n} సార్లు`, en: (n) => `This session: ${n} times`, kn: (n) => `ಈ ಸೆಷನ್‌ನಲ್ಲಿ: ${n} ಬಾರಿ` },
  japamThisSession: { te: 'ఈ సెషన్‌లో', en: 'This session', kn: 'ಈ ಸೆಷನ್‌ನಲ್ಲಿ' },
  japamTimes: { te: (n) => `${n} సార్లు`, en: (n) => `${n} times`, kn: (n) => `${n} ಬಾರಿ` },
  goHomeBtn: { te: 'హోమ్‌కు వెళ్ళండి', en: 'Go to Home', kn: 'ಹೋಮ್‌ಗೆ ಹೋಗಿ' },
  japamComplete: { te: 'లిఖిత జపం పూర్తయింది.', en: 'Likhita Japam complete.', kn: 'ಲಿಖಿತ ಜಪ ಪೂರ್ಣಗೊಂಡಿದೆ.' },

  scoreboardTitle: { te: 'స్కోరు బోర్డు', en: 'Scoreboard', kn: 'ಸ್ಕೋರ್ ಬೋರ್ಡ್' },
  scoreboardTagline: { te: 'మన బృందం సాధించిన ప్రగతి', en: "Our network's progress", kn: 'ನಮ್ಮ ಬಳಗದ ಪ್ರಗತಿ' },
  scoreboardMemberCount: {
    te: (n) => `మన బృందంలో సభ్యులు: ${n}`,
    en: (n) => `Members in our network: ${n}`,
    kn: (n) => `ನಮ್ಮ ಬಳಗದಲ್ಲಿ ಸದಸ್ಯರು: ${n}`,
  },
  puzzleBoardTitle: { te: 'నామ గుప్త నిధి స్కోరు బోర్డు', en: 'Nāma Gupta Nidhi scoreboard', kn: 'ನಾಮ ಗುಪ್ತ ನಿಧಿ ಸ್ಕೋರ್ ಬೋರ್ಡ್' },
  gemLegend: {
    te: (pearl, gem, diamond) => `${pearl} ముత్యం = సులభం, ${gem} రత్నం = మధ్యమం, ${diamond} వజ్రం = కష్టం — మీరే స్వయంగా కనుగొన్న పదాలకు మాత్రమే లభిస్తాయి, "సమాధానం చూపు" వాడితే రావు.`,
    en: (pearl, gem, diamond) => `${pearl} Pearl = easy, ${gem} Gem = medium, ${diamond} Diamond = difficult — earned only for words you find yourself, not ones revealed with "Show answer."`,
    kn: (pearl, gem, diamond) => `${pearl} ಮುತ್ತು = ಸುಲಭ, ${gem} ರತ್ನ = ಮಧ್ಯಮ, ${diamond} ವಜ್ರ = ಕಷ್ಟ — ನೀವೇ ಸ್ವತಃ ಕಂಡುಹಿಡಿದ ಪದಗಳಿಗೆ ಮಾತ್ರ ಸಿಗುತ್ತವೆ, "ಉತ್ತರ ತೋರಿಸಿ" ಬಳಸಿದರೆ ಸಿಗುವುದಿಲ್ಲ.`,
  },
  japamBoardTitle: { te: 'లిఖిత జప స్కోరు బోర్డు', en: 'Likhita Japam scoreboard', kn: 'ಲಿಖಿತ ಜಪ ಸ್ಕೋರ್ ಬೋರ್ಡ್' },
  japamNetworkTotal: {
    te: (n) => `ఇప్పటివరకు మనం అందరం కలిసి రాసిన నామాలు: ${n}`,
    en: (n) => `Names we've all written together so far: ${n}`,
    kn: (n) => `ಇಲ್ಲಿಯವರೆಗೆ ನಾವೆಲ್ಲರೂ ಒಟ್ಟಿಗೆ ಬರೆದ ಹೆಸರುಗಳು: ${n}`,
  },
  loading: { te: 'లోడ్ అవుతోంది...', en: 'Loading...', kn: 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...' },
  colName: { te: 'పేరు', en: 'Name', kn: 'ಹೆಸರು' },
  colPearls: { te: 'ముత్యాలు', en: 'Pearls', kn: 'ಮುತ್ತುಗಳು' },
  colGems: { te: 'రత్నాలు', en: 'Gems', kn: 'ರತ್ನಗಳು' },
  colDiamonds: { te: 'వజ్రాలు', en: 'Diamonds', kn: 'ವಜ್ರಗಳು' },
  colPuzzlesCompleted: { te: 'పూర్తయిన పజిల్స్', en: 'Puzzles completed', kn: 'ಪೂರ್ಣಗೊಂಡ ಪಜಲ್‌ಗಳು' },
  colTotalJapamCount: { te: 'మొత్తం జపసంఖ్య', en: 'Total japam count', kn: 'ಒಟ್ಟು ಜಪ ಸಂಖ್ಯೆ' },
  colDailyAverage: { te: 'రోజువారీ సగటు', en: 'Daily average', kn: 'ದೈನಂದಿನ ಸರಾಸರಿ' },
  noScoresYet: { te: 'ఇంకా స్కోర్లు లేవు.', en: 'No scores yet.', kn: 'ಇನ್ನೂ ಸ್ಕೋರ್‌ಗಳಿಲ್ಲ.' },
  showMoreLink: { te: 'మరిన్ని చూపు →', en: 'Show more →', kn: 'ಇನ್ನಷ್ಟು ತೋರಿಸಿ →' },
  showLessLink: { te: '← తక్కువగా చూపు', en: 'Show less ←', kn: '← ಕಡಿಮೆ ತೋರಿಸಿ' },
  localOnlyNote: {
    te: 'ఇది ఈ పరికరంలో మాత్రమే భద్రపరచబడింది.',
    en: 'This is saved only on this device.',
    kn: 'ಇದು ಈ ಸಾಧನದಲ್ಲಿ ಮಾತ್ರ ಉಳಿಸಲ್ಪಟ್ಟಿದೆ.',
  },
  localPuzzlesCompleted: { te: (n) => `పూర్తయిన పజిల్స్: ${n}`, en: (n) => `Puzzles completed: ${n}`, kn: (n) => `ಪೂರ್ಣಗೊಂಡ ಪಜಲ್‌ಗಳು: ${n}` },
  localTotalJapam: { te: (n) => `మొత్తం జపసంఖ్య: ${n}`, en: (n) => `Total japam count: ${n}`, kn: (n) => `ಒಟ್ಟು ಜಪ ಸಂಖ್ಯೆ: ${n}` },
  localTodayJapam: { te: (n) => `ఈ రోజు: ${n}`, en: (n) => `Today: ${n}`, kn: (n) => `ಇಂದು: ${n}` },
  localAverageJapam: { te: (n) => `రోజువారీ సగటు: ${n}`, en: (n) => `Daily average: ${n}`, kn: (n) => `ದೈನಂದಿನ ಸರಾಸರಿ: ${n}` },

  gemEasy: { te: 'ముత్యం', en: 'Pearl', kn: 'ಮುತ್ತು' },
  gemMedium: { te: 'రత్నం', en: 'Gem', kn: 'ರತ್ನ' },
  gemDifficult: { te: 'వజ్రం', en: 'Diamond', kn: 'ವಜ್ರ' },

  laddersTitle: { te: 'మోక్ష పటం', en: 'Moksha Patam', kn: 'ಮೋಕ್ಷ ಪಟ' },
  laddersAlso: { te: 'పరమపద సోపానం', en: 'Paramapada Sopanam', kn: 'ಪರಮಪದ ಸೋಪಾನ' },
  laddersZoomIn: { te: 'పెద్దది చేయండి', en: 'Zoom in', kn: 'ದೊಡ್ಡದು ಮಾಡಿ' },
  laddersZoomOut: { te: 'చిన్నది చేయండి', en: 'Zoom out', kn: 'ಚಿಕ್ಕದು ಮಾಡಿ' },
  laddersZoomFind: { te: 'నా గడిని చూపించు', en: 'Show my square', kn: 'ನನ್ನ ಮನೆಯನ್ನು ತೋರಿಸಿ' },
  laddersSub: {
    te: 'పాచిక వేయండి, సద్గుణాలతో పైకి ఎక్కండి, దుర్గుణాల పాముల నుండి తప్పించుకోండి',
    en: 'Roll the dice, climb with virtues, escape the snakes of vices',
    kn: 'ಪಾಸೆ ಹಾಕಿ, ಸದ್ಗುಣಗಳಿಂದ ಮೇಲೇರಿ, ದುರ್ಗುಣಗಳ ಹಾವುಗಳಿಂದ ಪಾರಾಗಿ',
  },
  laddersHowTo: {
    te: 'పాచిక వేసి ముందుకు సాగండి. నిచ్చెన అడుగున ఆగితే సద్గుణం మిమ్మల్ని పైకి ఎత్తుతుంది. పాము తలపై ఆగితే, ఒక ప్రశ్నకు సరైన జవాబు చెప్పి కాటు నుండి తప్పించుకోవచ్చు. తామర గుర్తు ఉన్న గడిలో ఆగితే, ప్రశ్నకు సరైన జవాబు చెప్పి మళ్ళీ పాచిక వేయవచ్చు. సరిగ్గా 108 చేరిన మొదటివారు గెలుస్తారు; పాచిక ఎక్కువ వస్తే మీరు ఉన్నచోటే ఉంటారు.',
    en: "Roll the dice and move ahead. Stop at the foot of a ladder and the virtue lifts you up. Stop on a snake's head and you can escape the bite by answering a question correctly. Stop on a square with a lotus and a correct answer earns another roll. The first to land exactly on 108 wins; if the roll is too big, you stay where you are.",
    kn: 'ಪಾಸೆ ಹಾಕಿ ಮುಂದೆ ಸಾಗಿ. ಏಣಿಯ ಬುಡದಲ್ಲಿ ನಿಂತರೆ ಸದ್ಗುಣ ನಿಮ್ಮನ್ನು ಮೇಲಕ್ಕೆ ಎತ್ತುತ್ತದೆ. ಹಾವಿನ ತಲೆಯ ಮೇಲೆ ನಿಂತರೆ, ಒಂದು ಪ್ರಶ್ನೆಗೆ ಸರಿಯಾದ ಉತ್ತರ ಹೇಳಿ ಕಡಿತದಿಂದ ಪಾರಾಗಬಹುದು. ತಾವರೆ ಗುರುತಿನ ಮನೆಯಲ್ಲಿ ನಿಂತರೆ, ಪ್ರಶ್ನೆಗೆ ಸರಿಯಾದ ಉತ್ತರ ಹೇಳಿ ಮತ್ತೆ ಪಾಸೆ ಹಾಕಬಹುದು. ಸರಿಯಾಗಿ 108 ತಲುಪಿದ ಮೊದಲಿಗರು ಗೆಲ್ಲುತ್ತಾರೆ; ಪಾಸೆ ಹೆಚ್ಚು ಬಂದರೆ ನೀವು ಇದ್ದಲ್ಲೇ ಇರುತ್ತೀರಿ.',
  },
  laddersVsComputer: { te: 'నామితో ఆడండి', en: 'Play with Naami', kn: 'ನಾಮಿ ಜೊತೆ ಆಡಿ' },
  laddersPlayersBtn: {
    te: (n) => `${n} ఆటగాళ్ళు (ఒకే ఫోన్‌లో)`,
    en: (n) => `${n} players (pass the device)`,
    kn: (n) => `${n} ಆಟಗಾರರು (ಒಂದೇ ಫೋನ್‌ನಲ್ಲಿ)`,
  },
  laddersBoardKey: { te: 'సద్గుణాలు, దుర్గుణాలు', en: 'Virtues and vices', kn: 'ಸದ್ಗುಣ, ದುರ್ಗುಣಗಳು' },
  laddersVirtues: { te: 'సద్గుణాలు (నిచ్చెనలు)', en: 'Virtues (ladders)', kn: 'ಸದ್ಗುಣಗಳು (ಏಣಿಗಳು)' },
  laddersVices: { te: 'దుర్గుణాలు (పాములు)', en: 'Vices (snakes)', kn: 'ದುರ್ಗುಣಗಳು (ಹಾವುಗಳು)' },
  laddersClose: { te: 'మూసివేయి', en: 'Close', kn: 'ಮುಚ್ಚಿ' },
  laddersComputerName: { te: 'నామి', en: 'Naami', kn: 'ನಾಮಿ' },
  laddersPlayerN: { te: (n) => `ఆటగాడు ${n}`, en: (n) => `Player ${n}`, kn: (n) => `ಆಟಗಾರ ${n}` },
  laddersYourTurn: { te: (name) => `${name} వంతు`, en: (name) => `${name}'s turn`, kn: (name) => `${name} ಅವರ ಸರದಿ` },
  laddersRoll: { te: 'పాచిక వేయండి', en: 'Roll the dice', kn: 'ಪಾಸೆ ಹಾಕಿ' },
  laddersRolling: { te: 'పాచిక దొర్లుతోంది...', en: 'Rolling...', kn: 'ಪಾಸೆ ಉರುಳುತ್ತಿದೆ...' },
  laddersRolled: { te: (name, n) => `${name}: ${n} వచ్చింది`, en: (name, n) => `${name} rolled ${n}`, kn: (name, n) => `${name}: ${n} ಬಂತು` },
  laddersLadderMsg: {
    te: (name, virtue, from, to) => `${name}: ${virtue}! ${from} నుండి ${to} కి ఎక్కారు`,
    en: (name, virtue, from, to) => `${name}: ${virtue}! Climbed from ${from} to ${to}`,
    kn: (name, virtue, from, to) => `${name}: ${virtue}! ${from} ರಿಂದ ${to} ಕ್ಕೆ ಏರಿದರು`,
  },
  laddersSnakeMsg: {
    te: (name, vice, from, to) => `${name}: ${vice} పాము! ${from} నుండి ${to} కి జారారు`,
    en: (name, vice, from, to) => `${name}: the snake of ${vice}! Slid from ${from} to ${to}`,
    kn: (name, vice, from, to) => `${name}: ${vice} ಹಾವು! ${from} ರಿಂದ ${to} ಕ್ಕೆ ಜಾರಿದರು`,
  },
  laddersZoomFit: { te: 'అందరు ఆటగాళ్ళను చూపించు / పూర్తి బోర్డు', en: 'Show all players close up / full board', kn: 'ಎಲ್ಲ ಆಟಗಾರರನ್ನು ಹತ್ತಿರದಿಂದ ತೋರಿಸಿ / ಪೂರ್ಣ ಬೋರ್ಡ್' },
  laddersDeserve: {
    te: (name, virtue) => `${name}: ${virtue} నిచ్చెన ఎక్కాలంటే అర్హత కావాలి. సరైన జవాబు చెప్పండి.`,
    en: (name, virtue) => `${name}: the ladder of ${virtue} is climbed only by those who deserve it. Answer correctly.`,
    kn: (name, virtue) => `${name}: ${virtue} ಏಣಿಯನ್ನು ಅರ್ಹರು ಮಾತ್ರ ಏರಬಹುದು. ಸರಿಯಾದ ಉತ್ತರ ಹೇಳಿ.`,
  },
  laddersNotYet: {
    te: (name, virtue) => `${name}: ఇంకా అర్హత రాలేదు. ${virtue} నిచ్చెన ఎక్కలేదు.`,
    en: (name, virtue) => `${name}: not yet deserved. The ladder of ${virtue} stays below you.`,
    kn: (name, virtue) => `${name}: ಇನ್ನೂ ಅರ್ಹತೆ ಬಂದಿಲ್ಲ. ${virtue} ಏಣಿ ಏರಲಾಗಲಿಲ್ಲ.`,
  },
  laddersAvoidBite: {
    te: (vice) => `${vice} పాము తలపై ఆగారు. సరైన జవాబు చెప్తే కాటు నుండి తప్పించుకోవచ్చు.`,
    en: (vice) => `You stopped on the snake of ${vice}. Answer correctly to escape the bite.`,
    kn: (vice) => `${vice} ಹಾವಿನ ತಲೆಯ ಮೇಲೆ ನಿಂತಿದ್ದೀರಿ. ಸರಿಯಾದ ಉತ್ತರ ಹೇಳಿದರೆ ಕಡಿತದಿಂದ ಪಾರಾಗಬಹುದು.`,
  },
  laddersNamaSquare: {
    te: 'నామ గడి! సరైన జవాబు చెప్తే మళ్ళీ పాచిక వేయవచ్చు.',
    en: 'A Nama square! Answer correctly to roll again.',
    kn: 'ನಾಮ ಮನೆ! ಸರಿಯಾದ ಉತ್ತರ ಹೇಳಿದರೆ ಮತ್ತೆ ಪಾಸೆ ಹಾಕಬಹುದು.',
  },
  laddersWhichName: { te: 'ఈ అర్థానికి సరైన నామం ఏది?', en: 'Which name matches this meaning?', kn: 'ಈ ಅರ್ಥಕ್ಕೆ ಸರಿಯಾದ ನಾಮ ಯಾವುದು?' },
  laddersCorrect: { te: 'సరైన జవాబు!', en: 'Correct!', kn: 'ಸರಿಯಾದ ಉತ್ತರ!' },
  laddersWrong: { te: (a) => `కాదు. సరైన జవాబు: ${a}`, en: (a) => `Not quite. The answer is: ${a}`, kn: (a) => `ಅಲ್ಲ. ಸರಿಯಾದ ಉತ್ತರ: ${a}` },
  laddersEscaped: { te: 'పాము కాటు నుండి తప్పించుకున్నారు!', en: 'You escaped the snake!', kn: 'ಹಾವಿನ ಕಡಿತದಿಂದ ಪಾರಾದಿರಿ!' },
  laddersComputerEscaped: { te: (name) => `${name} పాము కాటు నుండి తప్పించుకుంది`, en: (name) => `${name} escaped the snake`, kn: (name) => `${name} ಹಾವಿನ ಕಡಿತದಿಂದ ಪಾರಾಯಿತು` },
  laddersComputerBitten: { te: (name) => `${name} జవాబు తప్పు, పాము కాటు వేసింది`, en: (name) => `${name} answered wrongly and the snake bit`, kn: (name) => `${name} ಉತ್ತರ ತಪ್ಪು, ಹಾವು ಕಚ್ಚಿತು` },
  laddersComputerNamaRight: { te: (name) => `${name} సరైన జవాబు చెప్పింది, మళ్ళీ పాచిక వేస్తుంది`, en: (name) => `${name} answered correctly and rolls again`, kn: (name) => `${name} ಸರಿಯಾದ ಉತ್ತರ ಹೇಳಿತು, ಮತ್ತೆ ಪಾಸೆ ಹಾಕುತ್ತದೆ` },
  laddersComputerNamaWrong: { te: (name) => `${name} జవాబు తప్పు`, en: (name) => `${name} did not get it this time`, kn: (name) => `${name} ಉತ್ತರ ತಪ್ಪು` },
  laddersFade: {
    te: 'ఎక్కేసిన వరుసలు మాయమవ్వాలి',
    en: 'Fade the rows already climbed',
    kn: 'ಹತ್ತಿದ ಸಾಲುಗಳು ಮಾಯವಾಗಲಿ',
  },
  laddersChakra: {
    te: (name, chakra) => `${name} ${chakra} చక్రంలోకి ప్రవేశించారు`,
    en: (name, chakra) => `${name} enters the ${chakra} chakra`,
    kn: (name, chakra) => `${name} ${chakra} ಚಕ್ರವನ್ನು ಪ್ರವೇಶಿಸಿದರು`,
  },
  laddersSahasrara: {
    te: 'సహస్రదళ పద్మం వికసించింది',
    en: 'The thousand-petalled lotus has blossomed',
    kn: 'ಸಹಸ್ರದಳ ಕಮಲ ಅರಳಿತು',
  },
  laddersHowMany: { te: 'ఎంతమంది ఆడుతున్నారు?', en: 'How many people are playing?', kn: 'ಎಷ್ಟು ಜನ ಆಡುತ್ತಿದ್ದಾರೆ?' },
  laddersNameFor: { te: (n) => `ఆటగాడు ${n} పేరు`, en: (n) => `Name of player ${n}`, kn: (n) => `ಆಟಗಾರ ${n} ಹೆಸರು` },
  laddersNaamiJoins: { te: 'నామి కూడా ఆడుతుంది', en: 'Naami joins the game', kn: 'ನಾಮಿ ಕೂಡ ಆಡುತ್ತದೆ' },
  laddersBegin: { te: 'ఆట ప్రారంభించండి', en: 'Begin the game', kn: 'ಆಟ ಆರಂಭಿಸಿ' },
  laddersMaxPlayers: { te: (n) => `గరిష్ఠంగా ${n} మంది ఆడవచ్చు`, en: (n) => `Up to ${n} can play`, kn: (n) => `ಗರಿಷ್ಠ ${n} ಜನ ಆಡಬಹುದು` },
  laddersNeedExact: {
    te: (name, need) => `${name} వంతు. పరమపదం చేరడానికి సరిగ్గా ${need} రావాలి`,
    en: (name, need) => `${name}'s turn. You need exactly ${need} to reach the summit`,
    kn: (name, need) => `${name} ಅವರ ಸರದಿ. ಪರಮಪದ ತಲುಪಲು ಸರಿಯಾಗಿ ${need} ಬರಬೇಕು`,
  },
  laddersTooFar: {
    te: (name, roll, need) => `${name}: ${roll} వచ్చింది, కానీ సరిగ్గా ${need} కావాలి. ఉన్నచోటే ఉంటారు`,
    en: (name, roll, need) => `${name} rolled ${roll}, but exactly ${need} is needed. Staying put`,
    kn: (name, roll, need) => `${name}: ${roll} ಬಂತು, ಆದರೆ ಸರಿಯಾಗಿ ${need} ಬೇಕು. ಇದ್ದಲ್ಲೇ ಇರುತ್ತಾರೆ`,
  },
  laddersRollAgain: { te: 'మళ్ళీ పాచిక వేయండి!', en: 'Roll again!', kn: 'ಮತ್ತೆ ಪಾಸೆ ಹಾಕಿ!' },
  laddersContinue: { te: 'కొనసాగించండి', en: 'Continue', kn: 'ಮುಂದುವರಿಸಿ' },
  laddersLeave: { te: 'ఆట వదిలి వెళ్ళు', en: 'Leave the game', kn: 'ಆಟ ಬಿಟ್ಟು ಹೊರಡಿ' },
  laddersLeaveConfirm: { te: 'మళ్ళీ నొక్కితే ఆట ముగుస్తుంది', en: 'Tap again to leave', kn: 'ಮತ್ತೆ ಒತ್ತಿದರೆ ಆಟ ಮುಗಿಯುತ್ತದೆ' },
  laddersWinTitle: { te: (name) => `${name} పరమపదం చేరారు!`, en: (name) => `${name} has reached Paramapadam!`, kn: (name) => `${name} ಪರಮಪದ ತಲುಪಿದರು!` },
  laddersWinBlessing: {
    te: 'అందరికీ శుభం. సద్గుణాలే నిజమైన నిచ్చెన.',
    en: 'May all be blessed. Virtues are the true ladder.',
    kn: 'ಎಲ್ಲರಿಗೂ ಶುಭ. ಸದ್ಗುಣಗಳೇ ನಿಜವಾದ ಏಣಿ.',
  },
  laddersPlayAgain: { te: 'మళ్ళీ ఆడండి', en: 'Play again', kn: 'ಮತ್ತೆ ಆಡಿ' },
  laddersStats: {
    te: (p, w, c, a) => `ఆడినవి: ${p}, గెలిచినవి: ${w}, సరైన జవాబులు: ${c}/${a}`,
    en: (p, w, c, a) => `Played: ${p}, won: ${w}, correct answers: ${c}/${a}`,
    kn: (p, w, c, a) => `ಆಡಿದ್ದು: ${p}, ಗೆದ್ದದ್ದು: ${w}, ಸರಿಯಾದ ಉತ್ತರಗಳು: ${c}/${a}`,
  },
  laddersLoadError: { te: 'ఆట లోడ్ కాలేదు. మళ్ళీ ప్రయత్నించండి.', en: 'The game could not load. Please try again.', kn: 'ಆಟ ಲೋಡ್ ಆಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' },
  laddersStartSquare: { te: 'ప్రారంభం', en: 'Start', kn: 'ಆರಂಭ' },

  syllableCount: { te: (n) => `(${n})`, en: (n) => `(${n})`, kn: (n) => `(${n})` },
};

let currentLang = DEFAULT_LANGUAGE;

export function setLang(lang) {
  currentLang = LANGUAGES.includes(lang) ? lang : DEFAULT_LANGUAGE;
}

export function getLang() {
  return currentLang;
}

// t('key') for plain strings, t('key', arg) for the function-valued ones
// above (counts, titles interpolated into a sentence).
export function t(key, ...args) {
  const entry = STRINGS[key];
  if (!entry) return key;
  const value = entry[currentLang] ?? entry[DEFAULT_LANGUAGE];
  return typeof value === 'function' ? value(...args) : value;
}
