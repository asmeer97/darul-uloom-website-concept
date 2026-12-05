const $ = id => document.getElementById(id);

/* ================= Translations ================= */
const I18N = {
  home:{en:"Home",ur:"صفحۂ اول",ar:"الرئيسية",hi:"मुख्य पृष्ठ"},
  skip:{en:"Skip to content",ur:"مواد پر جائیں",ar:"انتقل إلى المحتوى",hi:"सामग्री पर जाएँ"},
  place:{en:"Deoband, Saharanpur, Uttar Pradesh, India",ur:"دیوبند، سہارنپور، اتر پردیش، ہندوستان",ar:"ديوبند، سهارنفور، أتر برديش، الهند",hi:"देवबंद, सहारनपुर, उत्तर प्रदेश, भारत"},
  nav_about:{en:"About",ur:"تعارف",ar:"عن الجامعة",hi:"परिचय"},
  nav_news:{en:"News",ur:"خبریں",ar:"الأخبار",hi:"समाचार"},
  nav_academics:{en:"Admission",ur:"داخلہ",ar:"القبول",hi:"दाख़िला"},
  nav_library:{en:"Library",ur:"کتب خانہ",ar:"المكتبة",hi:"पुस्तकालय"},
  nav_magazines:{en:"Magazines",ur:"رسائل",ar:"المجلات",hi:"पत्रिकाएँ"},
  nav_fatwa:{en:"Fatwa",ur:"دارالافتاء",ar:"دار الإفتاء",hi:"फ़तवा"},
  nav_media:{en:"Media",ur:"میڈیا",ar:"الوسائط",hi:"मीडिया"},
  nav_safeers:{en:"Safeers",ur:"سفراء",ar:"السفراء",hi:"सफ़ीर"},
  donate:{en:"Donate",ur:"تعاون کریں",ar:"تبرّع",hi:"दान करें"},
  hero_kicker:{en:"Al-Jamiah al-Islamiyah · Est. 1866 / 1283 AH",ur:"الجامعۃ الاسلامیہ · قیام ۱۲۸۳ھ / ۱۸۶۶ء",ar:"الجامعة الإسلامية · تأسست ١٢٨٣هـ / ١٨٦٦م",hi:"अल-जामिआ अल-इस्लामिया · स्थापना 1866"},
  search_ph:{en:"Search articles, books, fatawa, news…",ur:"مضامین، کتب، فتاویٰ اور خبریں تلاش کریں…",ar:"ابحث في المقالات والكتب والفتاوى والأخبار…",hi:"लेख, किताबें, फ़तवे, ख़बरें खोजें…"},
  search_btn:{en:"Search",ur:"تلاش",ar:"بحث",hi:"खोजें"},
  s_all:{en:"Everything",ur:"سب میں",ar:"الكل",hi:"सब में"},
  s_articles:{en:"Articles",ur:"مضامین",ar:"المقالات",hi:"लेख"},
  s_books:{en:"Books",ur:"کتب",ar:"الكتب",hi:"किताबें"},
  s_fatawa:{en:"Fatawa",ur:"فتاویٰ",ar:"الفتاوى",hi:"फ़तवे"},
  s_mags:{en:"Magazines",ur:"رسائل",ar:"المجلات",hi:"पत्रिकाएँ"},
  popular:{en:"Popular:",ur:"مقبول:",ar:"الأكثر طلبًا:",hi:"लोकप्रिय:"},
  tarikh:{en:"Tarikh Darul Uloom",ur:"تاریخ دارالعلوم",ar:"تاريخ دار العلوم",hi:"तारीख़ दारुल उलूम"},
  q_admission:{en:"Admission",ur:"داخلہ",ar:"القبول",hi:"दाख़िला"},
  q_results:{en:"Results",ur:"نتائج امتحانات",ar:"النتائج",hi:"परिणाम"},
  q_fatwa:{en:"Ask a question",ur:"سوال پوچھیں",ar:"اسأل سؤالاً",hi:"प्रश्न पूछें"},
  q_library:{en:"Digital library",ur:"ڈیجیٹل کتب خانہ",ar:"المكتبة الرقمية",hi:"डिजिटल पुस्तकालय"},
  q_magazines:{en:"Magazines",ur:"رسائل و جرائد",ar:"المجلات",hi:"पत्रिकाएँ"},
  q_donate:{en:"Online donation",ur:"آن لائن تعاون",ar:"التبرع الإلكتروني",hi:"ऑनलाइन दान"},
  q_safeers:{en:"Safeers",ur:"سفرائے دارالعلوم",ar:"السفراء",hi:"सफ़ीर"},
  q_rabta:{en:"Rabta Madaris",ur:"رابطہ مدارس",ar:"رابطة المدارس",hi:"राब्ता मदारिस"},
  about_eyebrow:{en:"Since 1866",ur:"۱۸۶۶ء سے",ar:"منذ ١٨٦٦م",hi:"1866 से"},
  about_title:{en:"About Darul Uloom Deoband",ur:"تعارف دارالعلوم دیوبند",ar:"نبذة عن دار العلوم ديوبند",hi:"दारुल उलूम देवबंद का परिचय"},
  about_p1:{en:"Founded in 1866 in the town of Deoband, Darul Uloom began its teaching in the courtyard of the Chhatta Masjid, beneath a pomegranate tree. From those humble beginnings it has grown into one of the most influential centres of Islamic learning in the Indian subcontinent and far beyond.",
    ur:"۱۸۶۶ء میں قصبہ دیوبند میں قائم ہونے والے دارالعلوم کی تعلیم کا آغاز چھتہ مسجد کے صحن میں انار کے ایک درخت کے سائے میں ہوا۔ اسی سادہ آغاز سے یہ برصغیر اور اس سے باہر علومِ اسلامیہ کے سب سے مؤثر مراکز میں سے ایک بن گیا۔",
    ar:"تأسست دار العلوم في بلدة ديوبند عام ١٨٦٦م، وبدأت دروسها في فناء مسجد «چھتہ» تحت شجرة رمان. ومن تلك البداية المتواضعة غدت من أعظم مراكز العلوم الإسلامية تأثيرًا في شبه القارة الهندية وخارجها.",
    hi:"1866 में देवबंद क़स्बे में स्थापित दारुल उलूम की पढ़ाई छत्ता मस्जिद के आँगन में अनार के एक पेड़ के नीचे शुरू हुई। इसी सादा शुरुआत से यह भारतीय उपमहाद्वीप और उससे बाहर इस्लामी इल्म के सबसे प्रभावशाली केंद्रों में से एक बन गया।"},
  f1:{en:"Founded",ur:"سنِ قیام",ar:"سنة التأسيس",hi:"स्थापना"},
  f2:{en:"Hijri year",ur:"ہجری",ar:"هجري",hi:"हिजरी वर्ष"},
  f3:{en:"Website languages",ur:"زبانیں",ar:"لغات الموقع",hi:"भाषाएँ"},
  about_read:{en:"Read the introduction in your language:",ur:"اپنی زبان میں تعارف پڑھیں:",ar:"اقرأ التعريف بلغتك:",hi:"अपनी भाषा में परिचय पढ़ें:"},
  news_eyebrow:{en:"Latest from the campus",ur:"تازہ ترین",ar:"آخر المستجدات",hi:"ताज़ा ख़बरें"},
  news_title:{en:"News & announcements",ur:"خبریں اور اعلانات",ar:"الأخبار والإعلانات",hi:"समाचार और घोषणाएँ"},
  all_news:{en:"All news",ur:"تمام خبریں",ar:"كل الأخبار",hi:"सभी समाचार"},
  tag_announce:{en:"Announcement",ur:"اعلان",ar:"إعلان",hi:"घोषणा"},
  mag_eyebrow:{en:"Periodicals",ur:"رسائل و جرائد",ar:"الدوريات",hi:"पत्रिकाएँ"},
  mag_title:{en:"Magazines",ur:"رسائل",ar:"المجلات",hi:"पत्रिकाएँ"},
  mag_sub:{en:"Every issue, fully archived and searchable — read online or download.",ur:"ہر شمارہ محفوظ اور قابلِ تلاش — آن لائن پڑھیں یا ڈاؤن لوڈ کریں۔",ar:"جميع الأعداد مؤرشفة وقابلة للبحث — اقرأ عبر الإنترنت أو حمّلها.",hi:"हर अंक संग्रहीत और खोजने योग्य — ऑनलाइन पढ़ें या डाउनलोड करें।"},
  mag1:{en:"Monthly Darul Uloom",ur:"ماہنامہ دارالعلوم",ar:"مجلة دار العلوم الشهرية",hi:"माहनामा दारुल उलूम"},
  mag1_d:{en:"The Urdu monthly journal of Darul Uloom Deoband.",ur:"دارالعلوم دیوبند کا اردو ماہنامہ۔",ar:"المجلة الشهرية الأردية لدار العلوم ديوبند.",hi:"दारुल उलूम देवबंद की उर्दू मासिक पत्रिका।"},
  mag2:{en:"Al-Da'i",ur:"الداعی",ar:"الداعي",hi:"अद-दाई"},
  mag2_d:{en:"The Arabic monthly magazine of Darul Uloom.",ur:"دارالعلوم کا عربی ماہنامہ۔",ar:"المجلة العربية الشهرية لدار العلوم.",hi:"दारुल उलूम की अरबी मासिक पत्रिका।"},
  mag3:{en:"Al-Nahdah al-Adabiyyah",ur:"النہضۃ الادبیہ",ar:"النهضة الأدبية",hi:"अन-नहज़ा अल-अदबिय्या"},
  mag3_d:{en:"Arabic literary magazine.",ur:"عربی ادبی مجلہ۔",ar:"مجلة أدبية عربية.",hi:"अरबी साहित्यिक पत्रिका।"},
  read_issue:{en:"Latest issue",ur:"تازہ شمارہ",ar:"العدد الأخير",hi:"नया अंक"},
  archive:{en:"Archive",ur:"آرکائیو",ar:"الأرشيف",hi:"संग्रह"},
  search_archive:{en:"Search the archive",ur:"آرکائیو میں تلاش",ar:"ابحث في الأرشيف",hi:"संग्रह में खोजें"},
  mag_ph:{en:"Title, author or topic",ur:"عنوان، مصنف یا موضوع",ar:"العنوان أو الكاتب أو الموضوع",hi:"शीर्षक, लेखक या विषय"},
  all_mags:{en:"All magazines",ur:"تمام رسائل",ar:"كل المجلات",hi:"सभी पत्रिकाएँ"},
  any_year:{en:"Any year",ur:"کوئی بھی سال",ar:"أي سنة",hi:"कोई भी वर्ष"},
  lib_eyebrow:{en:"Books & treatises",ur:"کتب و رسائل",ar:"الكتب والرسائل",hi:"किताबें और रिसाले"},
  lib_title:{en:"Digital library",ur:"ڈیجیٹل کتب خانہ",ar:"المكتبة الرقمية",hi:"डिजिटल पुस्तकालय"},
  lib_sub:{en:"Browse PDF books by language and subject. Try the filters — this part already works.",ur:"زبان اور موضوع کے لحاظ سے پی ڈی ایف کتب دیکھیں۔",ar:"تصفح كتب PDF حسب اللغة والموضوع.",hi:"भाषा और विषय के अनुसार PDF किताबें देखें।"},
  browse_all:{en:"Browse all books",ur:"تمام کتب",ar:"كل الكتب",hi:"सभी किताबें"},
  lib_ph:{en:"Search by title or author…",ur:"عنوان یا مصنف سے تلاش کریں…",ar:"ابحث بالعنوان أو المؤلف…",hi:"शीर्षक या लेखक से खोजें…"},
  all:{en:"All",ur:"سب",ar:"الكل",hi:"सभी"},
  all_subjects:{en:"All subjects",ur:"تمام موضوعات",ar:"كل الموضوعات",hi:"सभी विषय"},
  c_history:{en:"History",ur:"تاریخ",ar:"التاريخ",hi:"इतिहास"},
  c_hadith:{en:"Hadith",ur:"حدیث",ar:"الحديث",hi:"हदीस"},
  c_fiqh:{en:"Fiqh",ur:"فقہ",ar:"الفقه",hi:"फ़िक़्ह"},
  c_tafsir:{en:"Tafsir",ur:"تفسیر",ar:"التفسير",hi:"तफ़सीर"},
  c_seerah:{en:"Seerah",ur:"سیرت",ar:"السيرة",hi:"सीरत"},
  no_books:{en:"No books match these filters.",ur:"ان فلٹرز کے مطابق کوئی کتاب نہیں ملی۔",ar:"لا توجد كتب مطابقة.",hi:"इन फ़िल्टरों से कोई किताब नहीं मिली।"},
  fatwa_eyebrow:{en:"Dar al-Ifta",ur:"دارالافتاء",ar:"دار الإفتاء",hi:"दारुल इफ़्ता"},
  fatwa_title:{en:"Ask a question",ur:"سوال بھیجیں",ar:"أرسل سؤالك",hi:"प्रश्न भेजें"},
  fatwa_sub:{en:"Submit your question online, get a reference number, and follow it until the answer is published.",ur:"اپنا سوال آن لائن بھیجیں، حوالہ نمبر حاصل کریں اور جواب تک اس کی کیفیت معلوم کریں۔",ar:"أرسل سؤالك عبر الإنترنت، واحصل على رقم مرجعي، وتابع حالته حتى نشر الجواب.",hi:"अपना प्रश्न ऑनलाइन भेजें, संदर्भ संख्या पाएँ और जवाब आने तक उसकी स्थिति देखें।"},
  f_name:{en:"Name",ur:"نام",ar:"الاسم",hi:"नाम"},
  f_country:{en:"City / Country",ur:"شہر / ملک",ar:"المدينة / الدولة",hi:"शहर / देश"},
  f_lang:{en:"Language",ur:"زبان",ar:"اللغة",hi:"भाषा"},
  f_cat:{en:"Subject",ur:"موضوع",ar:"الموضوع",hi:"विषय"},
  c_ibadat:{en:"Worship",ur:"عبادات",ar:"العبادات",hi:"इबादात"},
  c_muamalat:{en:"Transactions",ur:"معاملات",ar:"المعاملات",hi:"मुआमलात"},
  c_nikah:{en:"Marriage & family",ur:"نکاح و طلاق",ar:"النكاح والأسرة",hi:"निकाह और परिवार"},
  c_other:{en:"Other",ur:"دیگر",ar:"أخرى",hi:"अन्य"},
  f_q:{en:"Your question",ur:"آپ کا سوال",ar:"سؤالك",hi:"आपका प्रश्न"},
  f_submit:{en:"Submit question",ur:"سوال بھیجیں",ar:"أرسل السؤال",hi:"प्रश्न भेजें"},
  f_track:{en:"Track a question",ur:"سوال کی کیفیت",ar:"تتبع سؤالاً",hi:"प्रश्न की स्थिति"},
  acad_eyebrow:{en:"Academics",ur:"تعلیمات",ar:"الشؤون التعليمية",hi:"तालीम"},
  acad_title:{en:"Admission & results",ur:"داخلہ و نتائج امتحانات",ar:"القبول والنتائج",hi:"दाख़िला और परिणाम"},
  acad_sub:{en:"The whole admission process online — from registration to your result.",ur:"داخلے کا مکمل عمل آن لائن — اندراج سے نتیجے تک۔",ar:"إجراءات القبول كاملةً عبر الإنترنت — من التسجيل إلى النتيجة.",hi:"दाख़िले की पूरी प्रक्रिया ऑनलाइन — पंजीकरण से नतीजे तक।"},
  st1:{en:"Register online",ur:"آن لائن اندراج",ar:"التسجيل",hi:"ऑनलाइन पंजीकरण"},
  st2:{en:"Upload documents",ur:"دستاویزات",ar:"رفع الوثائق",hi:"दस्तावेज़"},
  st3:{en:"Entrance test",ur:"داخلہ امتحان",ar:"اختبار القبول",hi:"प्रवेश परीक्षा"},
  st4:{en:"Result & enrolment",ur:"نتیجہ و داخلہ",ar:"النتيجة والالتحاق",hi:"नतीजा और दाख़िला"},
  apply:{en:"Apply for admission",ur:"داخلہ فارم",ar:"قدّم طلب القبول",hi:"दाख़िला फ़ॉर्म"},
  prospectus:{en:"Admission guide (PDF)",ur:"رہنمائے داخلہ (PDF)",ar:"دليل القبول (PDF)",hi:"दाख़िला गाइड (PDF)"},
  check_result:{en:"Check your result",ur:"اپنا نتیجہ دیکھیں",ar:"اطّلع على نتيجتك",hi:"अपना परिणाम देखें"},
  roll_ph:{en:"Enter roll number",ur:"رول نمبر درج کریں",ar:"أدخل رقم الجلوس",hi:"रोल नंबर डालें"},
  view:{en:"View",ur:"دیکھیں",ar:"عرض",hi:"देखें"},
  saf_eyebrow:{en:"Official representatives",ur:"مستند نمائندے",ar:"الممثلون المعتمدون",hi:"आधिकारिक प्रतिनिधि"},
  saf_title:{en:"Safeers directory",ur:"سفرائے دارالعلوم",ar:"دليل السفراء",hi:"सफ़ीर निर्देशिका"},
  saf_sub:{en:"Check that a representative is authorised before you give. Search by state or district.",ur:"تعاون سے پہلے سفیر کی تصدیق کریں۔ ریاست یا ضلع سے تلاش کریں۔",ar:"تحقّق من اعتماد السفير قبل التبرع. ابحث حسب الولاية أو المديرية.",hi:"दान से पहले सफ़ीर की पुष्टि करें। राज्य या ज़िले से खोजें।"},
  find_safeer:{en:"Find a Safeer",ur:"سفیر تلاش کریں",ar:"ابحث عن سفير",hi:"सफ़ीर खोजें"},
  all_states:{en:"All states",ur:"تمام ریاستیں",ar:"كل الولايات",hi:"सभी राज्य"},
  saf_ph:{en:"District or name",ur:"ضلع یا نام",ar:"المديرية أو الاسم",hi:"ज़िला या नाम"},
  saf_note:{en:"Names and phone numbers here are placeholders. The live directory will come from the CMS.",ur:"یہ نام اور نمبر صرف نمونہ ہیں؛ اصل فہرست CMS سے آئے گی۔",ar:"الأسماء والأرقام هنا للعرض فقط؛ وستأتي القائمة الفعلية من نظام إدارة المحتوى.",hi:"ये नाम और नंबर केवल नमूना हैं; असली सूची CMS से आएगी।"},
  verified:{en:"Verified",ur:"مصدقہ",ar:"معتمد",hi:"सत्यापित"},
  media_eyebrow:{en:"Gallery",ur:"گیلری",ar:"المعرض",hi:"गैलरी"},
  media_title:{en:"Photos, audio & video",ur:"تصاویر، آڈیو اور ویڈیو",ar:"الصور والصوتيات والمرئيات",hi:"फ़ोटो, ऑडियो और वीडियो"},
  full_gallery:{en:"Full gallery",ur:"مکمل گیلری",ar:"المعرض كاملاً",hi:"पूरी गैलरी"},
  video_title:{en:"Video library",ur:"ویڈیو لائبریری",ar:"مكتبة المرئيات",hi:"वीडियो लाइब्रेरी"},
  video_sub:{en:"Lectures and events, organised by speaker and topic",ur:"خطابات و تقاریب، مقرر اور موضوع کے لحاظ سے",ar:"المحاضرات والفعاليات مصنفة حسب المتحدث والموضوع",hi:"वक्ता और विषय के अनुसार बयान और कार्यक्रम"},
  sup_eyebrow:{en:"Support",ur:"تعاون",ar:"الدعم",hi:"सहयोग"},
  sup_title:{en:"Support Darul Uloom",ur:"دارالعلوم کا تعاون کیجیے",ar:"ادعم دار العلوم",hi:"दारुल उलूम का सहयोग करें"},
  sup_p:{en:"Online donation, bank account details and budget.",ur:"آن لائن ڈونیشن، بینک اکاؤنٹس اور بجٹ۔",ar:"التبرع الإلكتروني والحسابات البنكية والميزانية.",hi:"ऑनलाइन दान, बैंक खाते और बजट।"},
  give_online:{en:"Give online",ur:"آن لائن تعاون",ar:"تبرّع إلكترونيًا",hi:"ऑनलाइन दान"},
  view_budget:{en:"Accounts & budget",ur:"بینک اکاؤنٹس و بجٹ",ar:"الحسابات والميزانية",hi:"खाते और बजट"},
  quick_give:{en:"Quick donation",ur:"فوری تعاون",ar:"تبرّع سريع",hi:"त्वरित दान"},
  other:{en:"Other",ur:"دیگر",ar:"مبلغ آخر",hi:"अन्य"},
  bank_details:{en:"Bank transfer",ur:"بینک ٹرانسفر",ar:"التحويل البنكي",hi:"बैंक ट्रांसफ़र"},
  b_name:{en:"Account name",ur:"اکاؤنٹ کا نام",ar:"اسم الحساب",hi:"खाते का नाम"},
  b_bank:{en:"Bank",ur:"بینک",ar:"البنك",hi:"बैंक"},
  b_acc:{en:"Account no.",ur:"اکاؤنٹ نمبر",ar:"رقم الحساب",hi:"खाता संख्या"},
  continue:{en:"Continue to secure payment",ur:"محفوظ ادائیگی کی طرف",ar:"متابعة الدفع الآمن",hi:"सुरक्षित भुगतान पर जाएँ"},
  pub_eyebrow:{en:"Maktaba",ur:"مکتبہ",ar:"المكتبة",hi:"मकतबा"},
  pub_title:{en:"Publications",ur:"مطبوعات",ar:"المطبوعات",hi:"प्रकाशन"},
  pub_sub:{en:"Books published by Darul Uloom. Send an order enquiry online.",ur:"دارالعلوم کی شائع کردہ کتب — آن لائن آرڈر کی درخواست بھیجیں۔",ar:"إصدارات دار العلوم — أرسل طلب شراء عبر الإنترنت.",hi:"दारुल उलूम के प्रकाशन — ऑनलाइन ऑर्डर पूछताछ भेजें।"},
  all_pubs:{en:"All publications",ur:"تمام مطبوعات",ar:"كل المطبوعات",hi:"सभी प्रकाशन"},
  enquire:{en:"Enquire",ur:"معلومات",ar:"استفسار",hi:"पूछताछ"},
  rabta_title:{en:"Rabita-e-Madaris-e-Islamia",ur:"رابطۂ مدارسِ اسلامیہ",ar:"رابطة المدارس الإسلامية",hi:"राबिता-ए-मदारिस-ए-इस्लामिया"},
  rabta_sub:{en:"The network of affiliated madrasas: notices, member directory and registration.",ur:"ملحقہ مدارس کا نیٹ ورک: اعلانات، فہرستِ اراکین اور رجسٹریشن۔",ar:"شبكة المدارس المنتسبة: الإعلانات ودليل الأعضاء والتسجيل.",hi:"संबद्ध मदरसों का नेटवर्क: सूचनाएँ, सदस्य सूची और पंजीकरण।"},
  visit:{en:"Visit Rabta",ur:"رابطہ دیکھیں",ar:"زيارة الرابطة",hi:"राब्ता देखें"},
  foot_p:{en:"Al-Jamiah al-Islamiyah Darul Uloom Deoband, established 1866 (1283 AH).",ur:"الجامعۃ الاسلامیہ دارالعلوم دیوبند، قیام ۱۲۸۳ھ (۱۸۶۶ء)۔",ar:"الجامعة الإسلامية دار العلوم ديوبند، تأسست عام ١٢٨٣هـ (١٨٦٦م).",hi:"अल-जामिआ अल-इस्लामिया दारुल उलूम देवबंद, स्थापना 1866 (1283 हिजरी)।"},
  ft_inst:{en:"Institution",ur:"ادارہ",ar:"المؤسسة",hi:"संस्था"},
  ft_know:{en:"Knowledge",ur:"علمی ذخیرہ",ar:"المعرفة",hi:"इल्म"},
  ft_students:{en:"Students",ur:"طلبہ",ar:"الطلاب",hi:"छात्र"},
  ur_articles:{en:"Urdu articles",ur:"اردو مضامین",ar:"المقالات الأردية",hi:"उर्दू लेख"},
  ar_articles:{en:"Arabic articles",ur:"عربی مضامین",ar:"المقالات العربية",hi:"अरबी लेख"},
  rights:{en:"All rights reserved.",ur:"جملہ حقوق محفوظ ہیں۔",ar:"جميع الحقوق محفوظة.",hi:"सर्वाधिकार सुरक्षित।"},
  toast_search:{en:"Demo: in the live site this searches every article, book, fatwa and magazine.",ur:"نمونہ: اصل ویب سائٹ میں یہاں تمام مواد میں تلاش ہوگی۔",ar:"عرض توضيحي: في الموقع الفعلي يتم البحث في جميع المحتويات.",hi:"डेमो: असली साइट में यहाँ सारी सामग्री में खोज होगी।"},
  toast_fatwa:{en:"Question received. Your reference number is ",ur:"سوال موصول ہوگیا۔ آپ کا حوالہ نمبر: ",ar:"تم استلام السؤال. رقمك المرجعي: ",hi:"प्रश्न प्राप्त हुआ। आपकी संदर्भ संख्या: "},
  toast_track:{en:"Demo: enter a reference number to see the status of a question.",ur:"نمونہ: حوالہ نمبر درج کر کے سوال کی کیفیت دیکھیں۔",ar:"عرض توضيحي: أدخل الرقم المرجعي لمعرفة حالة السؤال.",hi:"डेमो: संदर्भ संख्या डालकर प्रश्न की स्थिति देखें।"},
  toast_donate:{en:"Demo: this would open the secure payment gateway.",ur:"نمونہ: یہاں محفوظ پیمنٹ گیٹ وے کھلے گا۔",ar:"عرض توضيحي: هنا تُفتح بوابة الدفع الآمنة.",hi:"डेमो: यहाँ सुरक्षित पेमेंट गेटवे खुलेगा।"},
  toast_video:{en:"Demo: videos will play here from the media library.",ur:"نمونہ: یہاں میڈیا لائبریری سے ویڈیو چلیں گی۔",ar:"عرض توضيحي: ستُعرض المرئيات هنا.",hi:"डेमो: यहाँ मीडिया लाइब्रेरी से वीडियो चलेंगे।"},
  toast_enquire:{en:"Demo: an order enquiry form opens here.",ur:"نمونہ: یہاں آرڈر فارم کھلے گا۔",ar:"عرض توضيحي: يُفتح هنا نموذج الطلب.",hi:"डेमो: यहाँ ऑर्डर फ़ॉर्म खुलेगा।"},
  res_title:{en:"Sample result — roll no. ",ur:"نمونہ نتیجہ — رول نمبر ",ar:"نتيجة تجريبية — رقم الجلوس ",hi:"नमूना परिणाम — रोल नंबर "},
  res_pass:{en:"Passed",ur:"کامیاب",ar:"ناجح",hi:"उत्तीर्ण"},
  res_total:{en:"Result",ur:"نتیجہ",ar:"النتيجة",hi:"परिणाम"}
};
let LANG = "en";
const T = k => (I18N[k] && (I18N[k][LANG] || I18N[k].en)) || k;

function applyLang(l){
  LANG = l;
  const html = document.documentElement;
  html.lang = l; html.dir = (l==="ur"||l==="ar") ? "rtl" : "ltr";
  document.querySelectorAll("[data-i]").forEach(el => { const v = T(el.dataset.i); if (v) el.textContent = v; });
  document.querySelectorAll("[data-iph]").forEach(el => el.placeholder = T(el.dataset.iph));
  document.querySelectorAll(".langs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang===l));
  if ($("books")) renderBooks(); if ($("safList")) renderSafeers(); if ($("pubs")) renderPubs(); if ($("audio")) renderAudio(); renderHijri();
  try { localStorage.setItem("du-lang", l); } catch(e){}
}
document.querySelectorAll(".langs button").forEach(b => b.addEventListener("click", () => applyLang(b.dataset.lang)));

/* ================= Hijri date ================= */
function renderHijri(){
  const el = document.getElementById("hijri");
  try {
    const loc = {en:"en-u-ca-islamic-umalqura",ur:"ur-u-ca-islamic-umalqura",ar:"ar-u-ca-islamic-umalqura",hi:"hi-u-ca-islamic-umalqura"}[LANG];
    el.textContent = new Intl.DateTimeFormat(loc,{day:"numeric",month:"long",year:"numeric"}).format(new Date());
  } catch(e){ el.textContent = ""; }
}

/* ================= Library ================= */
const BOOKS = [
  {t:"تاریخ دارالعلوم دیوبند", a:"Sayyid Mahboob Rizvi", l:"ur", c:"history", p:"2 vols", col:"#7d2e25"},
  {t:"The History of the Dar al-Ulum Deoband", a:"Sayyid Mahboob Rizvi", l:"en", c:"history", p:"2 vols", col:"#0c3a2c"},
  {t:"Dar al-'Ulum Deoband: A Brief Account", a:"Mufti Muhammad Zafiruddin Miftahi", l:"en", c:"history", p:"PDF", col:"#1d3557"},
  {t:"صحيح البخاري", a:"Imam al-Bukhari", l:"ar", c:"hadith", p:"PDF", col:"#12503c"},
  {t:"الهداية", a:"Burhan al-Din al-Marghinani", l:"ar", c:"fiqh", p:"PDF", col:"#5b3a1e"},
  {t:"سیرت النبی ﷺ", a:"Shibli Nomani", l:"ur", c:"seerah", p:"PDF", col:"#0b4f6c"},
  {t:"تفسیر عثمانی", a:"Shabbir Ahmad Usmani", l:"ur", c:"tafsir", p:"PDF", col:"#3d2b56"},
  {t:"दारुल उलूम देवबंद: एक परिचय", a:"Darul Uloom", l:"hi", c:"history", p:"PDF", col:"#9a3b30"},
  {t:"مشكاة المصابيح", a:"al-Khatib al-Tabrizi", l:"ar", c:"hadith", p:"PDF", col:"#2f4f3f"},
  {t:"Islamic Rulings on Prayer", a:"Dar al-Ifta (sample)", l:"en", c:"fiqh", p:"PDF", col:"#6b4423"}
];
let libLang = "all";
const LNAME = {ur:"اردو",ar:"العربية",hi:"हिन्दी",en:"English"};
function renderBooks(){
  const q = document.getElementById("libq").value.trim().toLowerCase();
  const cat = document.getElementById("libcat").value;
  const list = BOOKS.filter(b => (libLang==="all"||b.l===libLang) && (cat==="all"||b.c===cat) && (!q || (b.t+" "+b.a).toLowerCase().includes(q)));
  const el = document.getElementById("books");
  el.innerHTML = list.length ? list.map(b => `
    <a class="book" href="https://darululoom-deoband.com/books" title="${b.t}">
      <div class="spine" style="background:${b.col}">
        <span class="ba">${LNAME[b.l]}</span>
        <span class="bt ${b.l==="ar"?"ar":b.l==="ur"?"ur":""}" dir="auto">${b.t}</span>
        <span class="ba">${b.a}</span>
      </div>
      <div class="meta"><span>${T("c_"+b.c)}</span><b>${b.p} ↓</b></div>
    </a>`).join("") : `<div class="empty">${T("no_books")}</div>`;
}
if ($("libq")) { $("libq").addEventListener("input", renderBooks); $("libcat").addEventListener("change", renderBooks); }
document.querySelectorAll("#langChips .chip").forEach(c => c.addEventListener("click", () => {
  libLang = c.dataset.l;
  document.querySelectorAll("#langChips .chip").forEach(x => x.setAttribute("aria-pressed", x===c));
  renderBooks();
}));

/* ================= Safeers (placeholder data) ================= */
const SAF = [
  ["Uttar Pradesh","Saharanpur"],["Uttar Pradesh","Muzaffarnagar"],["Uttar Pradesh","Lucknow"],["Bihar","Darbhanga"],
  ["Gujarat","Surat"],["Maharashtra","Mumbai"],["West Bengal","Kolkata"],["Assam","Hojai"],["Telangana","Hyderabad"],["Kerala","Malappuram"]
];
const stateSel = $("safState");
if (stateSel) [...new Set(SAF.map(s=>s[0]))].forEach(s => { const o=document.createElement("option"); o.value=s; o.textContent=s; stateSel.appendChild(o); });
function renderSafeers(){
  const st = stateSel.value, q = document.getElementById("safQ").value.trim().toLowerCase();
  const list = SAF.map((s,i)=>({state:s[0],dist:s[1],name:"Safeer "+(i+1)})).filter(s => (st==="all"||s.state===st) && (!q||(s.dist+" "+s.name).toLowerCase().includes(q)));
  document.getElementById("safList").innerHTML = list.length ? list.map(s=>`
    <div class="saf">
      <div class="av">${s.dist[0]}</div>
      <div>
        <h4>${s.name} <span class="sample">Sample</span></h4>
        <p>${s.dist}, ${s.state}</p>
        <span class="verified"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m5 12 5 5 9-10"/></svg>${T("verified")} · ID DU-${String(1000+SAF.findIndex(x=>x[1]===s.dist)*7).padStart(4,"0")}</span>
        <div class="acts"><a href="#safeers" onclick="return false">☎ +91 ••••• •••••</a></div>
      </div>
    </div>`).join("") : `<div class="empty" style="color:var(--muted);border-color:var(--line)">—</div>`;
}
if (stateSel) { stateSel.addEventListener("change", renderSafeers); $("safQ").addEventListener("input", renderSafeers); }

/* ================= Publications ================= */
const PUBS = [
  {t:"Tarikh Darul Uloom Deoband", s:"Urdu · History", p:"₹ —", col:"#7d2e25", ar:"تاریخ دارالعلوم"},
  {t:"Monthly Darul Uloom — bound volume", s:"Urdu · Magazine", p:"₹ —", col:"#0c3a2c", ar:"ماہنامہ"},
  {t:"Al-Da'i — annual collection", s:"Arabic · Magazine", p:"₹ —", col:"#1d3557", ar:"الداعي"},
  {t:"Admission guide & syllabus", s:"Urdu · Academic", p:"₹ —", col:"#9a3b30", ar:"نصاب"}
];
function renderPubs(){
  document.getElementById("pubs").innerHTML = PUBS.map(p=>`
    <div class="pub reveal in">
      <div class="spine book" style="display:block"><div class="spine" style="background:${p.col};aspect-ratio:4/5;justify-content:center;align-items:center"><span class="bt ar" style="font-family:'Noto Nastaliq Urdu',Scheherazade New;font-size:22px;line-height:2">${p.ar}</span></div></div>
      <h4>${p.t} <span class="sample">Sample</span></h4>
      <small>${p.s}</small>
      <div class="row"><span class="price">${p.p}</span><button onclick="toast(T('toast_enquire'))">${T("enquire")}</button></div>
    </div>`).join("");
}

/* ================= Audio ================= */
const AUDIO = [
  {t:"Dars-e-Bukhari — session recording", s:"Audio lecture · Urdu", d:"48:12"},
  {t:"Annual Jalsa — opening address", s:"Event · Urdu", d:"32:40"},
  {t:"Muhadarah fi al-Adab al-Arabi", s:"Lecture · Arabic", d:"26:05"},
  {t:"Friday khutbah", s:"Masjid Rashid · Arabic/Urdu", d:"19:30"}
];
function renderAudio(){
  document.getElementById("audio").innerHTML = AUDIO.map((a,i)=>`
    <div class="track" id="tr${i}">
      <button class="play" aria-pressed="false" aria-label="Play ${a.t}" data-t="${i}"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg></button>
      <div><b>${a.t} <span class="sample">Sample</span></b><small>${a.s}</small><span class="bars"><i></i><i></i><i></i></span></div>
      <span class="dur">${a.d}</span>
    </div>`).join("");
  document.querySelectorAll(".play").forEach(b => b.addEventListener("click", () => {
    const on = b.getAttribute("aria-pressed")!=="true";
    document.querySelectorAll(".play").forEach(x=>{x.setAttribute("aria-pressed","false");x.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>';x.closest(".track").classList.remove("on")});
    if(on){b.setAttribute("aria-pressed","true");b.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';b.closest(".track").classList.add("on")}
  }));
}

/* ================= Forms & small interactions ================= */
let toastT;
function toast(msg){ const t=document.getElementById("toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove("show"),3800); }
$("siteSearch") && $("siteSearch").addEventListener("submit", e => { e.preventDefault(); toast(T("toast_search")); });
$("fatwaForm") && $("fatwaForm").addEventListener("submit", e => {
  e.preventDefault(); const ref = "DI-" + new Date().getFullYear() + "-" + Math.floor(10000+Math.random()*89999);
  toast(T("toast_fatwa") + ref); e.target.reset();
});
$("resultForm") && $("resultForm").addEventListener("submit", e => {
  e.preventDefault(); const roll = e.target.querySelector("input").value.trim();
  const box = document.getElementById("resultBox");
  const subj = [["Tafsir",88],["Hadith",91],["Fiqh",84],["Arabic literature",79]];
  box.innerHTML = `<b>${T("res_title")}${roll.replace(/[<>&"]/g,"")}</b> <span class="sample">Demo</span><table>${subj.map(s=>`<tr><td>${s[0]}</td><td>${s[1]}</td></tr>`).join("")}<tr><td>${T("res_total")}</td><td style="color:var(--seal)">${T("res_pass")}</td></tr></table>`;
  box.classList.remove("show"); void box.offsetWidth; box.classList.add("show");
});
document.querySelectorAll("#amounts button").forEach(b=>b.addEventListener("click",()=>document.querySelectorAll("#amounts button").forEach(x=>x.setAttribute("aria-pressed",x===b))));

// current page in nav
const here = (location.pathname.split("/").pop() || "index.html");
document.querySelectorAll("nav.main a").forEach(a => { if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page"); });

// header shadow + mobile menu
const hdr = document.querySelector("header.site");
addEventListener("scroll", () => hdr.classList.toggle("scrolled", scrollY > 10), {passive:true});
const nav = document.getElementById("nav"), mb = document.getElementById("menuBtn");
mb.addEventListener("click", () => { const o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); mb.setAttribute("aria-expanded", false); }));

// lightbox
const lb = document.getElementById("lightbox");
document.querySelectorAll("#gallery figure").forEach(f => {
  const open = () => { lb.querySelector("img").src = f.querySelector("img").src; document.getElementById("lbcap").textContent = f.querySelector("figcaption").textContent; lb.classList.add("open"); };
  f.addEventListener("click", open); f.addEventListener("keydown", e => { if (e.key==="Enter") open(); });
});
lb.addEventListener("click", e => { if (e.target !== lb.querySelector("img")) lb.classList.remove("open"); });

// concept drawer
const MAP = [
  ["home","Homepage","پہلا صفحہ"],["ur","About — Urdu","اردو تعارف"],["arb","About — Arabic","عربی تعارف"],["hi","About — Hindi","ہندی تعارف"],["en","About — English","انگریزی تعارف"],
  ["news","News & announcements","خبریں"],["urdumagazine","Magazines › Monthly Darul Uloom","ماہنامہ دارالعلوم"],["arabicmagazine","Magazines › Al-Da'i","مجلہ الداعی"],["arabicmagazine2","Magazines › Al-Nahdah al-Adabiyyah","مجلہ النہضۃ الادبیہ"],
  ["books","Digital library","کتب و رسائل"],["urduarticles","Articles (Urdu)","اردو مضامین"],["arabicarticles","Articles (Arabic)","عربی مضامین"],["photogallery","Media › Photos, audio & video","فوٹو گیلری و آڈیو"],
  ["donations/Index.html","Support › Online donation","آن لائن ڈونیشن"],["bank-budget","Support › Bank accounts & budget","بینک اکاؤنٹس"],["safeers","Safeers directory","سفرائے دارالعلوم"],
  ["admission","Academics › Admission & results","داخلہ و نتائج امتحانات"],["publications","Publications + order enquiry","مطبوعات"],["rabta/","Rabita-e-Madaris-e-Islamia","رابطہ مدارس اسلامیہ"]
];
document.querySelector("#mapTable tbody").innerHTML = MAP.map(m=>`<tr><td><a href="https://darululoom-deoband.com/${m[0]}">/${m[0]}</a></td><td>${m[1]}<span class="ur">${m[2]}</span></td></tr>`).join("");
const drawer = document.getElementById("drawer");
document.getElementById("conceptBtn").addEventListener("click", () => { drawer.classList.add("open"); drawer.querySelector(".close").focus(); });
drawer.querySelectorAll("[data-close]").forEach(x => x.addEventListener("click", () => drawer.classList.remove("open")));
addEventListener("keydown", e => { if (e.key==="Escape"){ drawer.classList.remove("open"); lb.classList.remove("open"); } });

// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold:.12});
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

document.getElementById("yr").textContent = new Date().getFullYear();
let saved = "en"; try { saved = localStorage.getItem("du-lang") || "en"; } catch(e){}
applyLang(saved);
