export type ChatLanguage = "en" | "ur";

export type ChatTopic = {
  id: string;
  keywords: string[];
  answers: Record<ChatLanguage, string[]>;
  suggestions: Record<ChatLanguage, string[]>;
  link?: string;
  linkLabel?: Record<ChatLanguage, string>;
};

export const quickQuestions: Record<ChatLanguage, string[]> = {
  en: ["Which programs are offered?", "How do I apply?", "Campus facilities", "Contact the college"],
  ur: ["کون سے پروگرام دستیاب ہیں؟", "داخلہ کیسے لوں؟", "کالج کی سہولیات", "کالج سے رابطہ"],
};

export const chatTopics: ChatTopic[] = [
  {
    id: "admissions",
    keywords: ["admission", "admissions", "apply", "application", "enroll", "enrolment", "داخلہ", "داخلے", "اپلائی", "درخواست", "dakhla", "admission kese", "admission kaise"],
    answers: {
      en: [
        "Admissions are offered for BS Computer Science, BS Commerce, FSc Computer Science, D.Com, DIT and selected six-month skill courses. To apply, complete the college application form and submit the required academic documents before the announced deadline. Because dates and seat availability change, please confirm the current intake with the college office at 0924-290310.",
        "I’d be happy to guide you through admission. Choose your program first, then submit a completed application with the required certificates before its deadline. GCMS Ghallanai currently lists BS CS, BS Commerce, FSc CS, D.Com, DIT and short skill courses. For the latest merit, dates and available seats, call 0924-290310.",
      ],
      ur: [
        "جی سی ایم ایس غلنئی میں بی ایس کمپیوٹر سائنس، بی ایس کامرس، ایف ایس سی کمپیوٹر سائنس، ڈی کام، ڈی آئی ٹی اور منتخب چھ ماہ کے ہنر مندی کورسز میں داخلے دیے جاتے ہیں۔ درخواست فارم مطلوبہ تعلیمی اسناد کے ساتھ مقررہ تاریخ سے پہلے جمع کروائیں۔ موجودہ تاریخوں اور نشستوں کی تصدیق کے لیے کالج دفتر سے 0924-290310 پر رابطہ کریں۔",
        "داخلے کے لیے پہلے اپنا پروگرام منتخب کریں، پھر مکمل درخواست فارم اور مطلوبہ اسناد آخری تاریخ سے پہلے جمع کروائیں۔ میرٹ، تازہ تاریخوں اور دستیاب نشستوں کی درست معلومات کے لیے کالج دفتر 0924-290310 سے تصدیق کرنا بہتر ہے۔",
      ],
    },
    suggestions: { en: ["Admission requirements", "Available programs", "Contact details"], ur: ["داخلے کے تقاضے", "دستیاب پروگرام", "رابطے کی معلومات"] },
    link: "/programs",
    linkLabel: { en: "Explore programs", ur: "پروگرام دیکھیں" },
  },
  {
    id: "requirements",
    keywords: ["admission requirements", "requirement", "requirements", "eligibility", "eligible", "documents", "certificate", "qualification", "ضروری", "تقاضے", "اہلیت", "دستاویزات", "اسناد", "کاغذات", "documents chahiye"],
    answers: {
      en: ["Admission generally requires the relevant prior qualification, a completed application form, and the requested documents and certificates. The website notes intermediate or an equivalent qualification for higher-level admission. Requirements can differ by program, so please verify the exact document list and eligibility with the admissions office at 0924-290310."],
      ur: ["داخلے کے لیے عموماً متعلقہ سابقہ تعلیمی قابلیت، مکمل درخواست فارم اور مطلوبہ دستاویزات و اسناد درکار ہوتی ہیں۔ اعلیٰ سطح کے داخلے کے لیے ویب سائٹ پر انٹرمیڈیٹ یا مساوی قابلیت درج ہے۔ ہر پروگرام کی شرائط مختلف ہو سکتی ہیں، اس لیے مکمل فہرست کی تصدیق 0924-290310 پر داخلہ دفتر سے کریں۔"],
    },
    suggestions: { en: ["How to apply", "Programs and duration", "College contact"], ur: ["درخواست کا طریقہ", "پروگرام اور دورانیہ", "کالج سے رابطہ"] },
    link: "/programs",
    linkLabel: { en: "Admission information", ur: "داخلے کی معلومات" },
  },
  {
    id: "programs",
    keywords: ["program", "programs", "course", "courses", "degree", "degrees", "what do you offer", "پروگرام", "کورس", "ڈگری", "تعلیم", "کون سے پروگرام", "kon se course"],
    answers: {
      en: ["GCMS Ghallanai offers: BS Computer Science (4 years), BS Commerce (4 years), FSc Computer Science (2 years), D.Com (2 years), DIT (1 year), plus six-month short courses in Graphic Design, E-Commerce and Web Development. Ask me about any one program for more detail."],
      ur: ["جی سی ایم ایس غلنئی میں بی ایس کمپیوٹر سائنس (4 سال)، بی ایس کامرس (4 سال)، ایف ایس سی کمپیوٹر سائنس (2 سال)، ڈی کام (2 سال)، ڈی آئی ٹی (1 سال)، اور گرافک ڈیزائن، ای کامرس و ویب ڈیولپمنٹ کے چھ ماہ کے مختصر کورسز دستیاب ہیں۔ کسی بھی پروگرام کی تفصیل پوچھ سکتے ہیں۔"],
    },
    suggestions: { en: ["BS Computer Science", "BS Commerce", "Diplomas", "Short courses"], ur: ["بی ایس کمپیوٹر سائنس", "بی ایس کامرس", "ڈپلومہ پروگرام", "مختصر کورسز"] },
    link: "/programs",
    linkLabel: { en: "View all programs", ur: "تمام پروگرام دیکھیں" },
  },
  {
    id: "bscs",
    keywords: ["bs cs", "bscs", "bs computer", "computer science", "software", "بی ایس کمپیوٹر", "کمپیوٹر سائنس", "software development"],
    answers: {
      en: ["BS Computer Science is a four-year degree covering software development, algorithms, databases and system design. Students work on practical projects and research to prepare for careers in technology, software engineering and advanced study."],
      ur: ["بی ایس کمپیوٹر سائنس چار سالہ ڈگری ہے جس میں سافٹ ویئر ڈیولپمنٹ، الگورتھمز، ڈیٹا بیس اور سسٹم ڈیزائن شامل ہیں۔ عملی منصوبے اور تحقیقی کام طلبہ کو ٹیکنالوجی، سافٹ ویئر انجینئرنگ اور اعلیٰ تعلیم کے لیے تیار کرتے ہیں۔"],
    },
    suggestions: { en: ["Admission requirements", "FSc Computer Science", "Computer labs"], ur: ["داخلے کے تقاضے", "ایف ایس سی کمپیوٹر سائنس", "کمپیوٹر لیبز"] },
    link: "/programs",
    linkLabel: { en: "BS CS details", ur: "بی ایس سی ایس کی تفصیل" },
  },
  {
    id: "bscommerce",
    keywords: ["bs commerce", "commerce degree", "business degree", "بی ایس کامرس", "کامرس", "finance", "accounting"],
    answers: {
      en: ["BS Commerce is a four-year program focused on finance, management, accounting, economics, entrepreneurship and business strategy. Case studies, group projects and practical exposure prepare students for professional careers or further business studies."],
      ur: ["بی ایس کامرس چار سالہ پروگرام ہے جس میں مالیات، انتظام، اکاؤنٹنگ، معاشیات، کاروبار اور کاروباری حکمتِ عملی پر توجہ دی جاتی ہے۔ کیس اسٹڈیز، گروہی منصوبے اور عملی تربیت طلبہ کو پیشہ ورانہ کیریئر یا مزید تعلیم کے لیے تیار کرتے ہیں۔"],
    },
    suggestions: { en: ["D.Com", "Admission requirements", "Commerce faculty"], ur: ["ڈی کام", "داخلے کے تقاضے", "کامرس فیکلٹی"] },
    link: "/programs",
    linkLabel: { en: "BS Commerce details", ur: "بی ایس کامرس کی تفصیل" },
  },
  {
    id: "fsc",
    keywords: ["fsc", "f.sc", "fsc cs", "intermediate computer", "ایف ایس سی", "انٹرمیڈیٹ"],
    answers: {
      en: ["FSc Computer Science is a two-year program that builds foundations in computer science, programming and mathematics. Practical labs and projects develop problem-solving skills for higher computing studies and technology careers."],
      ur: ["ایف ایس سی کمپیوٹر سائنس دو سالہ پروگرام ہے جو کمپیوٹر سائنس، پروگرامنگ اور ریاضی کی مضبوط بنیاد فراہم کرتا ہے۔ عملی لیبز اور منصوبے طلبہ کو اعلیٰ کمپیوٹنگ تعلیم اور ٹیکنالوجی کے کیریئر کے لیے تیار کرتے ہیں۔"],
    },
    suggestions: { en: ["BS Computer Science", "How to apply", "Computer labs"], ur: ["بی ایس کمپیوٹر سائنس", "داخلہ کیسے لیں", "کمپیوٹر لیبز"] },
    link: "/programs",
    linkLabel: { en: "FSc CS details", ur: "ایف ایس سی کی تفصیل" },
  },
  {
    id: "diplomas",
    keywords: ["dcom", "d.com", "dit", "diploma", "diplomas", "ڈی کام", "ڈی آئی ٹی", "ڈپلومہ"],
    answers: {
      en: ["Two main diploma options are listed: D.Com is a two-year commerce diploma covering accounting, business studies and economics; DIT is a one-year IT diploma covering software applications, networking and programming fundamentals. Both emphasize practical skills."],
      ur: ["دو اہم ڈپلومہ پروگرام دستیاب ہیں: ڈی کام دو سالہ کامرس ڈپلومہ ہے جس میں اکاؤنٹنگ، کاروباری علوم اور معاشیات شامل ہیں؛ جبکہ ڈی آئی ٹی ایک سالہ آئی ٹی ڈپلومہ ہے جس میں سافٹ ویئر ایپلی کیشنز، نیٹ ورکنگ اور پروگرامنگ کی بنیادی تربیت دی جاتی ہے۔"],
    },
    suggestions: { en: ["Short courses", "Admission requirements", "Contact admissions"], ur: ["مختصر کورسز", "داخلے کے تقاضے", "داخلہ دفتر سے رابطہ"] },
    link: "/programs",
    linkLabel: { en: "Compare programs", ur: "پروگرام کا موازنہ" },
  },
  {
    id: "short-courses",
    keywords: ["short course", "short courses", "graphic design", "e-commerce", "ecommerce", "web development", "six month", "6 month", "مختصر کورس", "گرافک ڈیزائن", "ای کامرس", "ویب ڈیولپمنٹ", "چھ ماہ"],
    answers: {
      en: ["The college lists six-month skill courses under ST & IT in Graphic Design, E-Commerce and Web Development. They focus on practical, career-oriented work such as visual communication, digital business and modern front-end/back-end web technologies."],
      ur: ["کالج ایس ٹی اینڈ آئی ٹی کے تحت گرافک ڈیزائن، ای کامرس اور ویب ڈیولپمنٹ کے چھ ماہ کے ہنر مندی کورسز پیش کرتا ہے۔ ان میں بصری ابلاغ، ڈیجیٹل کاروبار اور جدید فرنٹ اینڈ و بیک اینڈ ویب ٹیکنالوجیز کی عملی تربیت شامل ہے۔"],
    },
    suggestions: { en: ["DIT program", "How to apply", "Course availability"], ur: ["ڈی آئی ٹی پروگرام", "درخواست کا طریقہ", "کورس کی دستیابی"] },
    link: "/programs",
    linkLabel: { en: "Explore short courses", ur: "مختصر کورسز دیکھیں" },
  },
  {
    id: "fees",
    keywords: ["fee", "fees", "cost", "tuition", "charges", "فیس", "اخراجات", "کتنی فیس", "fee kitni"],
    answers: {
      en: ["Fee amounts are not published on the current website and may vary by program and academic session. For an accurate fee structure, admission charges and payment schedule, please contact the college office at 0924-290310 or gcmsghallanai@gmail.com."],
      ur: ["موجودہ ویب سائٹ پر فیس کی رقم شائع نہیں کی گئی اور یہ پروگرام و تعلیمی سیشن کے لحاظ سے مختلف ہو سکتی ہے۔ درست فیس اسٹرکچر، داخلہ چارجز اور ادائیگی کے شیڈول کے لیے 0924-290310 یا gcmsghallanai@gmail.com پر کالج دفتر سے رابطہ کریں۔"],
    },
    suggestions: { en: ["Admission requirements", "Contact the college", "Available programs"], ur: ["داخلے کے تقاضے", "کالج سے رابطہ", "دستیاب پروگرام"] },
    link: "/contact",
    linkLabel: { en: "Contact the college", ur: "کالج سے رابطہ کریں" },
  },
  {
    id: "contact",
    keywords: ["contact", "phone", "number", "email", "call", "reach", "رابطہ", "فون", "نمبر", "ای میل", "کال", "rabta", "number kya"],
    answers: {
      en: ["You can contact GCMS Ghallanai by phone at 0924-290310 or email gcmsghallanai@gmail.com. The campus is in Ghallanai, District Mohmand, Khyber Pakhtunkhwa, Pakistan."],
      ur: ["آپ جی سی ایم ایس غلنئی سے فون نمبر 0924-290310 یا ای میل gcmsghallanai@gmail.com کے ذریعے رابطہ کر سکتے ہیں۔ کیمپس غلنئی، ضلع مہمند، خیبر پختونخوا، پاکستان میں واقع ہے۔"],
    },
    suggestions: { en: ["College location", "Admissions", "Office timings"], ur: ["کالج کا مقام", "داخلے", "دفتر کے اوقات"] },
    link: "/contact",
    linkLabel: { en: "Open contact page", ur: "رابطہ صفحہ کھولیں" },
  },
  {
    id: "location",
    keywords: ["location", "address", "where", "map", "direction", "located", "مقام", "پتہ", "کہاں", "نقشہ", "کدھر", "kahan", "kidhar"],
    answers: {
      en: ["Government College of Management Sciences is located in Ghallanai, District Mohmand, Khyber Pakhtunkhwa, Pakistan. The Contact page includes the campus map; for directions, you can also call 0924-290310."],
      ur: ["گورنمنٹ کالج آف مینجمنٹ سائنسز غلنئی، ضلع مہمند، خیبر پختونخوا، پاکستان میں واقع ہے۔ رابطہ صفحے پر کیمپس کا نقشہ موجود ہے؛ راستے کی رہنمائی کے لیے 0924-290310 پر بھی کال کر سکتے ہیں۔"],
    },
    suggestions: { en: ["Open map", "Contact number", "Campus facilities"], ur: ["نقشہ کھولیں", "رابطہ نمبر", "کیمپس کی سہولیات"] },
    link: "/contact",
    linkLabel: { en: "View location", ur: "مقام دیکھیں" },
  },
  {
    id: "facilities",
    keywords: ["facility", "facilities", "campus", "lab", "laboratory", "library", "classroom", "mosque", "solar", "playground", "سہولت", "سہولیات", "کیمپس", "لیب", "لائبریری", "مسجد", "کھیل کا میدان"],
    answers: {
      en: ["The campus includes three computer laboratories, two digital classrooms, a mosque, two green lawns, a spacious co-curricular hall and a large playground. It also has modern water filtration, functional sanitary facilities, two solar systems (9 kV and 5 kV), and an express electricity line."],
      ur: ["کیمپس میں تین کمپیوٹر لیبارٹریاں، دو ڈیجیٹل کلاس رومز، مسجد، دو سبز لان، ہم نصابی سرگرمیوں کے لیے کشادہ ہال اور بڑا کھیل کا میدان موجود ہے۔ جدید واٹر فلٹریشن، فعال سینیٹری سہولیات، دو سولر سسٹمز (9 اور 5 کلو وولٹ) اور ایکسپریس بجلی لائن بھی دستیاب ہیں۔"],
    },
    suggestions: { en: ["Hostel facility", "Sports facilities", "About the college"], ur: ["ہاسٹل کی سہولت", "کھیلوں کی سہولیات", "کالج کے بارے میں"] },
    link: "/about",
    linkLabel: { en: "Discover the campus", ur: "کیمپس کے بارے میں جانیں" },
  },
  {
    id: "hostel",
    keywords: ["hostel", "accommodation", "residence", "stay", "ہاسٹل", "رہائش", "hostel hai"],
    answers: {
      en: ["Yes. The college website states that the hostel has been made operational. For current room availability, eligibility, charges and the application process, please confirm directly with the college office at 0924-290310."],
      ur: ["جی ہاں۔ کالج ویب سائٹ کے مطابق ہاسٹل فعال کر دیا گیا ہے۔ کمروں کی موجودہ دستیابی، اہلیت، فیس اور درخواست کے طریقے کی تصدیق کے لیے کالج دفتر سے 0924-290310 پر رابطہ کریں۔"],
    },
    suggestions: { en: ["Campus facilities", "Contact office", "College location"], ur: ["کیمپس کی سہولیات", "دفتر سے رابطہ", "کالج کا مقام"] },
    link: "/about",
    linkLabel: { en: "About the campus", ur: "کیمپس کے بارے میں" },
  },
  {
    id: "faculty",
    keywords: ["faculty", "teacher", "teachers", "lecturer", "professor", "staff", "department", "فیکلٹی", "استاد", "اساتذہ", "لیکچرر", "پروفیسر", "شعبہ"],
    answers: {
      en: ["GCMS Ghallanai has experienced faculty across Computer Science, Commerce, Management Sciences, Mathematics, Urdu/Humanities and Statistics. Their profiles include qualifications, experience, biographies and academic roles. The faculty page provides the complete directory."],
      ur: ["جی سی ایم ایس غلنئی میں کمپیوٹر سائنس، کامرس، مینجمنٹ سائنسز، ریاضی، اردو و ہیومینیٹیز اور شماریات کے تجربہ کار اساتذہ موجود ہیں۔ ان کے پروفائلز میں قابلیت، تجربہ، تعارف اور تعلیمی ذمہ داریاں شامل ہیں۔ مکمل فہرست فیکلٹی صفحے پر دستیاب ہے۔"],
    },
    suggestions: { en: ["Principal information", "Faculty directory", "Academic departments"], ur: ["پرنسپل کی معلومات", "اساتذہ کی فہرست", "تعلیمی شعبے"] },
    link: "/faculty",
    linkLabel: { en: "Meet the faculty", ur: "اساتذہ سے ملیں" },
  },
  {
    id: "principal",
    keywords: ["principal", "head of college", "dr wajahat", "wajahat hussain", "پرنسپل", "ڈاکٹر وجاہت", "کالج سربراہ"],
    answers: {
      en: ["Dr. Mian Wajahat Hussain is the Principal of GCMS Ghallanai. Since taking charge in January 2025, the college reports improvements in clean water, filtration, sanitation, hostel operations and uninterrupted electricity, alongside a continued focus on discipline and academic excellence."],
      ur: ["ڈاکٹر میاں وجاہت حسین جی سی ایم ایس غلنئی کے پرنسپل ہیں۔ جنوری 2025 میں ذمہ داری سنبھالنے کے بعد کالج میں صاف پانی، فلٹریشن، سینیٹری نظام، ہاسٹل اور بلا تعطل بجلی سمیت نمایاں بہتری آئی، جبکہ نظم و ضبط اور تعلیمی معیار پر مسلسل توجہ دی جا رہی ہے۔"],
    },
    suggestions: { en: ["About GCMS", "College facilities", "Faculty directory"], ur: ["جی سی ایم ایس کے بارے میں", "کالج کی سہولیات", "اساتذہ کی فہرست"] },
    link: "/about",
    linkLabel: { en: "Read about GCMS", ur: "کالج کا تعارف پڑھیں" },
  },
  {
    id: "about",
    keywords: ["about", "history", "established", "college", "gcms", "institution", "mission", "vision", "تعارف", "تاریخ", "قیام", "کالج", "ادارہ", "مشن", "وژن"],
    answers: {
      en: ["Government College of Management Sciences Ghallanai was established in 1978 to meet the demand for commercial education and was upgraded in 2004 with BBA (Hons) and BIT (Hons). Its mission centers on quality education in management, accounting, finance and economics, while contributing to community development through education and research."],
      ur: ["گورنمنٹ کالج آف مینجمنٹ سائنسز غلنئی 1978 میں تجارتی تعلیم کی ضرورت پوری کرنے کے لیے قائم ہوا اور 2004 میں بی بی اے (آنرز) اور بی آئی ٹی (آنرز) کے ساتھ اپ گریڈ کیا گیا۔ اس کا مشن مینجمنٹ، اکاؤنٹنگ، مالیات اور معاشیات میں معیاری تعلیم و تحقیق کے ذریعے طلبہ اور معاشرے کی ترقی ہے۔"],
    },
    suggestions: { en: ["Campus facilities", "Principal", "Programs offered"], ur: ["کیمپس کی سہولیات", "پرنسپل", "دستیاب پروگرام"] },
    link: "/about",
    linkLabel: { en: "About GCMS", ur: "جی سی ایم ایس کا تعارف" },
  },
  {
    id: "sports",
    keywords: ["sport", "sports", "cricket", "football", "volleyball", "badminton", "athletics", "کھیل", "کرکٹ", "فٹ بال", "والی بال", "بیڈمنٹن", "ایتھلیٹکس"],
    answers: {
      en: ["Students can participate in cricket, football, volleyball, badminton and athletics. Facilities include a multipurpose ground, cricket pitch, football field, athletics track, indoor hall and sports equipment. Regular practice is listed from 3:00 PM to 5:00 PM on weekdays, with a different sport scheduled each day."],
      ur: ["طلبہ کرکٹ، فٹ بال، والی بال، بیڈمنٹن اور ایتھلیٹکس میں حصہ لے سکتے ہیں۔ سہولیات میں کثیر المقاصد میدان، کرکٹ پچ، فٹ بال فیلڈ، ایتھلیٹکس ٹریک، انڈور ہال اور کھیلوں کا سامان شامل ہے۔ ویب سائٹ کے مطابق ہفتے کے دنوں میں مشق کا وقت سہ پہر 3 سے 5 بجے تک ہے۔"],
    },
    suggestions: { en: ["Sports schedule", "Campus facilities", "College achievements"], ur: ["کھیلوں کا شیڈول", "کیمپس کی سہولیات", "کالج کی کامیابیاں"] },
    link: "/sports",
    linkLabel: { en: "Explore sports", ur: "کھیلوں کی تفصیل" },
  },
  {
    id: "timings",
    keywords: ["timing", "timings", "office hours", "open", "closing", "time", "اوقات", "ٹائمنگ", "کھلا", "بند", "office time"],
    answers: {
      en: ["The current website does not publish official college or admissions-office hours. To avoid an unnecessary trip, please confirm today’s timing by calling 0924-290310. Sports practice is listed separately from 3:00 PM to 5:00 PM on weekdays."],
      ur: ["موجودہ ویب سائٹ پر کالج یا داخلہ دفتر کے سرکاری اوقات درج نہیں ہیں۔ غیر ضروری سفر سے بچنے کے لیے آج کے اوقات کی تصدیق 0924-290310 پر کال کر کے کریں۔ کھیلوں کی مشق کا وقت الگ سے ہفتے کے دنوں میں سہ پہر 3 سے 5 بجے درج ہے۔"],
    },
    suggestions: { en: ["Contact number", "College location", "Admissions"], ur: ["رابطہ نمبر", "کالج کا مقام", "داخلے"] },
    link: "/contact",
    linkLabel: { en: "Contact information", ur: "رابطے کی معلومات" },
  },
  {
    id: "scholarships",
    keywords: ["scholarship", "scholarships", "financial aid", "stipend", "وظیفہ", "اسکالرشپ", "مالی امداد", "wazifa"],
    answers: {
      en: ["The website does not currently list active scholarship schemes or deadlines. Scholarship availability can change by session, so please ask the student coordinator or admissions office at 0924-290310 for current government, merit-based or need-based opportunities."],
      ur: ["ویب سائٹ پر اس وقت فعال اسکالرشپ اسکیموں یا آخری تاریخوں کی فہرست موجود نہیں۔ دستیابی ہر سیشن میں بدل سکتی ہے، اس لیے موجودہ سرکاری، میرٹ یا ضرورت کی بنیاد پر وظائف کے لیے 0924-290310 پر اسٹوڈنٹ کوآرڈینیٹر یا داخلہ دفتر سے رابطہ کریں۔"],
    },
    suggestions: { en: ["Admission requirements", "Fees", "Contact office"], ur: ["داخلے کے تقاضے", "فیس", "دفتر سے رابطہ"] },
    link: "/contact",
    linkLabel: { en: "Ask the college", ur: "کالج سے پوچھیں" },
  },
];

const urduScript = /[\u0600-\u06FF]/;
const romanUrduWords = ["kya", "kaise", "kese", "kahan", "kitni", "hai", "hain", "chahiye", "batao", "bataen", "mujhe", "dakhla", "rabta", "wazifa", "kidhar", "kon sa", "fees kitni"];

export function detectChatLanguage(input: string, _fallback: ChatLanguage = "en"): ChatLanguage {
  const value = input.toLowerCase();
  if (urduScript.test(value)) return "ur";
  const romanScore = romanUrduWords.reduce((score, word) => score + (value.includes(word) ? 1 : 0), 0);
  return romanScore >= 1 ? "ur" : "en";
}

function normalize(value: string) {
  return value.toLowerCase().replace(/[؟?.,!']/g, " ").replace(/\s+/g, " ").trim();
}

export function findChatTopic(input: string, previousTopic?: string): ChatTopic | undefined {
  const value = normalize(input);
  const facultyMember = facultyMembers.find((member) => value.includes(normalize(member.name)));
  if (facultyMember) {
    const department = facultyMember.department || "GCMS Ghallanai";
    return {
      id: `faculty-${facultyMember.slug}`,
      keywords: [facultyMember.name],
      answers: {
        en: [`${facultyMember.name} is ${facultyMember.position} at ${department}. Their qualification is ${facultyMember.qualification}, with ${facultyMember.experience} of experience. ${facultyMember.bio}`],
        ur: [`${facultyMember.name}، ${department} میں ${facultyMember.position} ہیں۔ ان کی تعلیمی قابلیت ${facultyMember.qualification} ہے اور ان کے پاس ${facultyMember.experience} کا تجربہ ہے۔ مکمل تعارف اور تعلیمی معلومات ان کے فیکلٹی پروفائل پر دستیاب ہیں۔`],
      },
      suggestions: {
        en: ["Faculty directory", "Academic programs", "Contact the college"],
        ur: ["اساتذہ کی فہرست", "تعلیمی پروگرام", "کالج سے رابطہ"],
      },
      link: facultyMember.profileUrl,
      linkLabel: { en: "View faculty profile", ur: "فیکلٹی پروفائل دیکھیں" },
    };
  }
  let best: { topic: ChatTopic; score: number } | undefined;
  for (const topic of chatTopics) {
    let score = 0;
    for (const keyword of topic.keywords) {
      const key = normalize(keyword);
      if (value === key) score += 12;
      else if (value.includes(key)) score += key.includes(" ") ? 7 : 3;
    }
    if (topic.id === previousTopic && /^(more|detail|details|duration|how long|مزید|تفصیل|دورانیہ)/i.test(value)) score += 8;
    if (!best || score > best.score) best = { topic, score };
  }
  return best && best.score >= 3 ? best.topic : undefined;
}

export function conversationalReply(input: string, language: ChatLanguage) {
  const value = normalize(input);
  const greeting = /^(hi|hello|hey|salam|assalam|aoa|اسلام|السلام|سلام)/i.test(value);
  const thanks = /(thank|thanks|شکریہ|مہربانی|jazak)/i.test(value);
  const goodbye = /(bye|goodbye|اللہ حافظ|خدا حافظ)/i.test(value);
  if (greeting) return language === "ur"
    ? "وعلیکم السلام! جی سی ایم ایس غلنئی کے بارے میں آپ کی رہنمائی کر کے خوشی ہوگی۔ آپ داخلوں، پروگرامز، فیس، فیکلٹی، سہولیات یا رابطے کے بارے میں پوچھ سکتے ہیں۔"
    : "Hello! Welcome to GCMS Ghallanai. I can help with admissions, programs, fees, faculty, campus facilities, sports and contact information. What would you like to know?";
  if (thanks) return language === "ur" ? "خوشی ہوئی! اگر آپ کو داخلے یا کسی پروگرام کے بارے میں مزید رہنمائی چاہیے تو ضرور پوچھیں۔" : "You’re very welcome. If you’d like, I can also help you compare programs or guide you through admission.";
  if (goodbye) return language === "ur" ? "اللہ حافظ! جی سی ایم ایس غلنئی کے بارے میں مزید مدد کے لیے دوبارہ ضرور آئیے۔" : "Goodbye! Come back anytime you need help with GCMS Ghallanai.";
  return undefined;
}

export function fallbackReply(language: ChatLanguage) {
  return language === "ur"
    ? "میں آپ کی بات کو مکمل طور پر سمجھ نہیں سکا۔ میں داخلوں، پروگرامز، فیس، فیکلٹی، ہاسٹل، کھیلوں، سہولیات اور رابطے کے بارے میں مدد کر سکتا ہوں۔ براہِ کرم سوال مختصر الفاظ میں دوبارہ لکھیں، یا نیچے دیے گئے موضوعات میں سے ایک منتخب کریں۔"
    : "I’m not fully certain what you mean. I can reliably help with admissions, programs, fees, faculty, hostel, sports, campus facilities and contact details. Please rephrase your question briefly, or choose one of the suggested topics below.";
}
import { facultyMembers } from "@/lib/faculty-data";

