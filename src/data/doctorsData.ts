import { Doctor, DiseaseService, HealthTip, PackageService, PatientReview, BlogPost } from '../types';

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-rizwan-mushtaq',
    name: 'Dr. Rizwan Mushtaq',
    nameUrdu: 'ڈاکٹر رضوان مشتاق',
    title: 'Consultant Neuropsychiatrist',
    titleUrdu: 'کنسلٹنٹ نیورو سائیکاٹرسٹ',
    degrees: 'M.B.B.S, FCPS (Psychiatry)',
    degreesUrdu: 'ایم بی بی ایس، ایف سی پی ایس (سائیکاٹری)',
    hospital: 'Al-Shifa Hospital, Muzaffargarh',
    hospitalUrdu: 'الشفاء ہسپتال مظفرگڑھ',
    departmentUrdu: 'شعبہ ماہر دماغی، نفسیاتی امراض و ترک منشیات',
    image: '/images/doctor_rizwan.jpg',
    qualification: 'M.B.B.S, FCPS (Psychiatry)',
    experience: '12+ Years Clinical & Hospital Practice',
    specialization: 'Neuropsychiatry, Brain Disorders, Addiction & Rehabilitation'
  },
  {
    id: 'dr-mahar-imran-shafi-gutt',
    name: 'Dr. Mahar M. Imran Shafi Gutt',
    nameUrdu: 'ڈاکٹر مہر محمد عمران شفیع گٹ',
    title: 'Sr. Clinical Psychologist',
    titleUrdu: 'سینئر کلینیکل سائیکالوجسٹ',
    degrees: 'MS. (Psych), PHD (Psych)',
    degreesUrdu: 'ایم ایس (سائیک)، پی ایچ ڈی (سکالر) (سائیک)',
    hospital: 'DHQ Hospital M. Garh',
    hospitalUrdu: 'ڈی ایچ کیو ہسپتال مظفرگڑھ',
    departmentUrdu: 'شعبہ کلینیکل سائیکالوجی، کونسلنگ و ری ہیبلیٹیشن',
    image: '/images/doctor_imran.jpg',
    qualification: 'MS. (Psych), PHD (Psych)',
    experience: '10+ Years Specialized Clinical Practice',
    specialization: 'Psychotherapy, CBT, Child Behavioral Therapy & Family Counseling'
  },
  {
    id: 'dr-muhammad-saqib',
    name: 'Dr. Muhammad Saqib',
    nameUrdu: 'ڈاکٹر محمد ثاقب',
    title: 'MO (Medical Officer)',
    titleUrdu: 'میڈیکل آفیسر',
    degrees: 'MBBS, FCPS Pathology (R)',
    degreesUrdu: 'ایم بی بی ایس، ایف سی پی ایس پیتھالوجی (آر)',
    hospital: 'DHQ Hospital, Muzaffargarh',
    hospitalUrdu: 'ڈی ایچ کیو ہسپتال، مظفرگڑھ',
    departmentUrdu: 'شعبہ پیتھالوجی و تشخیصی لیبارٹری',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-20_at_3.59.09_PM_ad75de08.jpeg',
    qualification: 'MBBS, FCPS Pathology (R)',
    experience: 'DHQ Hospital, Muzaffargarh',
    specialization: 'Pathology & Clinical Diagnostics'
  },
  {
    id: 'dr-muhammad-sajjad-dasti',
    name: 'Dr. Muhammad Sajjad Dasti',
    nameUrdu: 'ڈاکٹر محمد سجاد دستی',
    title: 'Consultant Neurosurgeon',
    titleUrdu: 'کنسلٹنٹ نیورو سرجن',
    degrees: 'FCPS Neurosurgery',
    degreesUrdu: 'ایف سی پی ایس نیورو سرجری',
    hospital: 'Nishtar Hospital, Multan',
    hospitalUrdu: 'نشتر ہسپتال، ملتان',
    departmentUrdu: 'شعبہ نیورو سرجری (دماغ، ریڑھ کی ہڈی و اعصابی سرجری)',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-20_at_4.05.41_PM_8f94a0b1.jpeg',
    qualification: 'FCPS Neurosurgery',
    experience: 'Nishtar Hospital, Multan',
    specialization: 'Neurosurgery (Brain, Spine & Nerve Surgery)'
  }
];

export const ABOUT_QUALIFICATIONS = [
  {
    icon: 'GraduationCap',
    titleEnglish: 'Education',
    titleUrdu: 'اعلیٰ تعلیم و سند',
    descriptionEnglish: 'MBBS, FCPS Psychiatry & M.Phil Clinical Psychology from top medical institutes.',
    descriptionUrdu: 'پاکستان کے اعلیٰ ترین طبی اداروں سے حاصل کردہ ایم بی بی ایس، ایف سی پی ایس اور ایم فل کلینیکل سائیکالوجی کی سند۔'
  },
  {
    icon: 'Briefcase',
    titleEnglish: 'Experience',
    titleUrdu: '10+ سالہ تجربہ',
    descriptionEnglish: 'Over a decade of extensive experience in DHQ Hospital & specialized private clinics.',
    descriptionUrdu: 'ڈی ایچ کیو ہسپتال اور پرائیویٹ کلینک میں ہزاروں مریضوں کا کامیاب اور معالجاتی علاج۔'
  },
  {
    icon: 'Stethoscope',
    titleEnglish: 'Specialization',
    titleUrdu: 'خصوصی مہارت',
    descriptionEnglish: 'Specialized in 24 major psychiatric, psychological, and neuro-behavioral conditions.',
    descriptionUrdu: 'گھبراہٹ، ڈپریشن، وسوسے، نشے کی عادت اور بچوں کے نفسیاتی مسائیل کا جامع علاج۔'
  },
  {
    icon: 'HeartHandshake',
    titleEnglish: 'Treatment Approach',
    titleUrdu: 'ہمدردانہ اندازِ علاج',
    descriptionEnglish: '100% confidential, patient-centered therapy combining medicine & CBT psychotherapy.',
    descriptionUrdu: 'مکمل راز داری کے ساتھ ادویات اور نفسیاتی کونسلنگ (CBT) کا باہم امتزاج۔'
  }
];

export const DISEASE_SERVICES: DiseaseService[] = [
  { id: 1, englishName: 'Anxiety & Restlessness', urduName: 'گھبراہٹ اور بے چینی (Ghabrahat & Bechaini)' },
  { id: 2, englishName: 'Depression & Sadness', urduName: 'افسردگی اور اداسی (Afsordagi & Udasi)' },
  { id: 3, englishName: 'Panic Attacks', urduName: 'اچانک خوف اور دھڑکن (Achanak Khauf & Dhadkan)' },
  { id: 4, englishName: 'Bipolar Disorder', urduName: 'مزاج کا تیزی سے بدلنا (Mizaj Ka Badalna)' },
  { id: 5, englishName: 'Schizophrenia & Hallucinations', urduName: 'وہم اور آوازیں سنائی دینا (Veham & Awazain)' },
  { id: 6, englishName: 'Obsessive Compulsive Disorder (OCD)', urduName: 'بار بار ایک ہی کام اور سوچ (Bar Bar Soch)' },
  { id: 7, englishName: 'Insomnia & Sleep Disorders', urduName: 'نیند کا نہ آنا یا خرابی (Neend Ki Kharabi)' },
  { id: 8, englishName: 'Stress Management', urduName: 'ذہنی دباؤ اور پریشانی (Zehni Dabao)' },
  { id: 9, englishName: 'Epilepsy & Seizures', urduName: 'مرگی اور جھٹکے (Mirgi Aur Jhatkey)' },
  { id: 10, englishName: 'Drug & Substance Addiction', urduName: 'نشہ اور عادت سے چھٹکارا (Nasha Se Chutkara)' },
  { id: 11, englishName: 'Child Behavioral Issues', urduName: 'بچوں کے ذہنی و تعلیمی مسائل (Bachon Ke Masail)' },
  { id: 12, englishName: 'Dementia & Memory Loss', urduName: 'بھولنے کی بیماری و الزیائمر (Bhoolnay Ki Bimari)' },
  { id: 13, englishName: 'Anger & Mood Swings', urduName: 'غصہ اور مزاج کی چڑچڑاہٹ (Ghussa & Chirchirahat)' },
  { id: 14, englishName: 'Phobias & Irrational Fears', urduName: 'غیر منطقی خوف اور ڈر (Khauf Aur Darr)' },
  { id: 15, englishName: 'Eating Disorders', urduName: 'کھانے پینے کے اختلالات (Khane Peene Ke Masail)' },
  { id: 16, englishName: 'Personality Disorders', urduName: 'شخصیت کی خرابیاں (Shakhsiyat Ki Kharabiyan)' },
  { id: 17, englishName: 'Post-Traumatic Stress (PTSD)', urduName: 'حادثات کے بعد کا ذہنی صدمہ (PTSD)' },
  { id: 18, englishName: 'ADHD & Lack of Focus', urduName: 'توجہ اور فوکس کی کمی (ADHD & Lack of Focus)' },
  { id: 19, englishName: 'Marital & Relationship Issues', urduName: 'شادی شدہ زندگی کے مسائل (Shadi Shuda Masail)' },
  { id: 20, englishName: 'Postpartum Depression', urduName: 'ولادت کے بعد کی شدید اداسی (Postpartum Depression)' },
  { id: 21, englishName: 'Social Anxiety', urduName: 'لوگوں میں جانے سے گھبراہٹ (Social Anxiety)' },
  { id: 22, englishName: 'Grief & Loss Counseling', urduName: 'کسی عزیز کے بچھڑنے کا غم (Grief Counseling)' },
  { id: 23, englishName: 'Self-Harm & Suicidal Thoughts', urduName: 'خود کو نقصان پہنچانے کے خیالات (Suicidal Thoughts)' },
  { id: 24, englishName: 'Psychosomatic Pain', urduName: 'ذہنی پریشانی سے جسمانی درد (Psychosomatic Pain)' }
];

export const MENTAL_HEALTH_TIPS: HealthTip[] = [
  {
    id: 1,
    titleEnglish: 'Practice Deep Diaphragmatic Breathing',
    titleUrdu: 'گہری سانس لینے کی مشق کریں',
    tipEnglish: 'Inhale deeply through your nose for 4 seconds, hold for 4, and exhale slowly for 6 seconds when feeling anxious.',
    tipUrdu: 'جب بھی گھبراہٹ ہو، 4 سیکنڈ ناک سے سانس اندر کھینچیں، 4 سیکنڈ روکیں اور 6 سیکنڈ میں آہستہ سے منہ سے باہر نکالیں۔'
  },
  {
    id: 2,
    titleEnglish: 'Maintain a Consistent Sleep Cycle',
    titleUrdu: 'وقت پر سونے اور جاگنے کی عادت بنائیں',
    tipEnglish: 'Go to bed and wake up at the exact same time every day to normalize sleep-inducing brain chemicals.',
    tipUrdu: 'روزانہ ایک ہی مقررہ وقت پر سوئیں اور جاگیں۔ مسلسل 7-8 گھنٹے کی نیند ذہنی تناؤ کو 50٪ تک کم کرتی ہے۔'
  },
  {
    id: 3,
    titleEnglish: 'Limit Intake of Excessive Caffeine & Tea',
    titleUrdu: 'چائے، کافی اور کولڈ ڈرنکس کا استعمال کم کریں',
    tipEnglish: 'Excessive coffee or strong tea stimulates adrenaline and triggers sudden heart palpitations & panic symptoms.',
    tipUrdu: 'زیادہ چائے اور کیفین سے دل کی دھڑکن تیز ہوتی ہے جو گھبراہٹ اور بے چینی کا احساس بڑھا دیتی ہے۔'
  },
  {
    id: 4,
    titleEnglish: '20 Minutes Daily Brisk Morning Walk',
    titleUrdu: 'روزانہ 20 منٹ صبح کی سیر کو لازمی بنائیں',
    tipEnglish: 'Physical activity triggers natural endorphins and serotonin in the brain, lifting your mood naturally.',
    tipUrdu: 'روزانہ کی ہلکی ورزش سے دماغ میں نیورو ٹرانسمیٹرز متوازن ہوتے ہیں جس سے اداسی دور ہوتی ہے۔'
  },
  {
    id: 5,
    titleEnglish: 'Reduce Screen Time & Social Media Doomscrolling',
    titleUrdu: 'موبائل اور سوشل میڈیا کا غیر ضروری استعمال گھٹائیں',
    tipEnglish: 'Avoid checking news or mobile screens 1 hour before sleep to protect your brain from blue-light strain.',
    tipUrdu: 'سوٹے وقت موبائل کی نیلی روشنی دماغ کو بیدار رکھتی ہے جس سے بے خوابی اور بے چینی پیدا ہوتی ہے۔'
  },
  {
    id: 6,
    titleEnglish: 'Express Your Feelings to Trusted Ones',
    titleUrdu: 'اپنے غم اور خیالات کو دل میں دبانے سے گریز کریں',
    tipEnglish: 'Sharing your emotional burden with a family member or empathetic therapist eases mental pressure instantly.',
    tipUrdu: 'اپنے جذبات کو کسی ہمدرد فرد یا معالج سے شیئر کرنے سے ذہن کا بوجھ فوراً ہلکا ہو جاتا ہے۔'
  },
  {
    id: 7,
    titleEnglish: 'Focus on the Present - Avoid Overthinking',
    titleUrdu: 'ماضی کے پچھتاوے اور مستقبل کی فکر میں نہ الجھیں',
    tipEnglish: 'Anxiety lives in future worries. Ground yourself by listing 5 things you can see and touch right now.',
    tipUrdu: 'گھبراہٹ اکثر ان باتوں کی ہوتی ہے جو ابھی ہوئی ہی نہیں۔ اپنے حال پر توجہ مرکوز کریں۔'
  },
  {
    id: 8,
    titleEnglish: 'Mindfulness, Prayer & Spiritual Peace',
    titleUrdu: 'عبادت، نماز اور سجدے میں سکون تلاش کریں',
    tipEnglish: 'Spiritual grounding and quiet meditation relax the central nervous system and lower cortisol levels.',
    tipUrdu: 'نماز اور ذکرِ الٰہی سے روح کو سکون ملتا ہے اور بلڈ پریشر و تناؤ کے ہارمونز کم ہوتے ہیں۔'
  },
  {
    id: 9,
    titleEnglish: 'Hydrate & Eat Balanced Whole Foods',
    titleUrdu: 'متوازن خوراک اور کثرت سے پانی کا استعمال کریں',
    tipEnglish: 'Dehydration directly impacts cognitive mood. Drink 8-10 glasses of water daily and avoid junk food.',
    tipUrdu: 'پانی کی کمی سے سستی اور موڈ خراب ہوتا ہے۔ پھل، سبزیاں اور متوازن غذائیں استعمال کریں۔'
  },
  {
    id: 10,
    titleEnglish: 'Seek Qualified Professional Therapy Early',
    titleUrdu: 'ذہنی معالج سے بروقت مشورہ کرنے میں ہچکچاہٹ نہ کریں',
    tipEnglish: 'Mental health is just like physical health. Timely medical evaluation prevents chronic psychiatric conditions.',
    tipUrdu: 'جس طرح جسمانی بیماری کے لیے ڈاکٹر ضروری ہے، اسی طرح ذہنی بیماری کے لیے سائیکیاٹرسٹ سے رابطہ کرنا دانشمندی ہے۔'
  }
];

export const PACKAGES: PackageService[] = [
  {
    id: 'initial-counseling',
    title: 'Initial Consultation',
    price: 'Rs. 1500 / Session',
    descriptionUrdu: 'ابتدائی ذہنی معائنہ، تسلی بخش کونسلنگ اور بیماری کی درست تشخیص۔',
    descriptionEnglish: 'Initial mental health assessment, empathetic checkup and treatment roadmap.',
    features: ['Detailed Symptom Diagnosis', 'Empathy & Patient Care', 'Mental Health Guidance', 'Direct Doctor Assessment']
  },
  {
    id: 'cbt-therapy',
    title: 'CBT & Depression Therapy',
    price: 'Rs. 2500 / Session',
    descriptionUrdu: 'گھبراہٹ، وسوسوں اور منفی سوچوں کو سائنسی طریقہ (CBT) سے تبدیل کرنے کا علاج۔',
    descriptionEnglish: 'Cognitive Behavioral Therapy session for anxiety, negative thoughts and OCD relief.',
    features: ['1-on-1 Confidential Counseling', 'Negative Thought Restructuring', 'Anxiety Relief Protocol', 'Home Behavioral Exercises']
  },
  {
    id: 'child-counseling',
    title: 'Child Behavioral & ADHD',
    price: 'Rs. 3000 / Session',
    descriptionUrdu: 'بچوں کی ضد، غصہ، پڑھائی میں توجہ کی کمی اور نفسیاتی مسائل کا علاج۔',
    descriptionEnglish: 'Child psychology consultation focusing on behavioral correction, school focus & ADHD.',
    features: ['Parenting Strategy Guidance', 'Behavioral Adjustment Therapy', 'ADHD & Focus Correction', 'Child Friendly Environment']
  },
  {
    id: 'family-therapy',
    title: 'Family & Addiction Therapy',
    price: 'Rs. 4000 / Session',
    descriptionUrdu: 'ازدواجی مسائل، گھریلو ناچاقی اور ہر قسم کے نشے سے 100٪ رازدارانہ چھٹکارا۔',
    descriptionEnglish: 'Comprehensive family relationship repair and confidential substance rehab therapy.',
    features: ['Couples Communication Repair', 'Conflict Resolution Framework', '100% Confidential Detox Support', 'Relapse Prevention Guidance']
  }
];

export const REVIEWS: PatientReview[] = [
  {
    id: 1,
    patientName: 'Muhammad Tariq',
    location: 'Muzaffargarh',
    rating: 5,
    reviewEnglish: 'Alshifa Barain Idara transformed my life! I was suffering from severe panic attacks and insomnia for 2 years. After CBT therapy, I am completely panic-free.',
    reviewUrdu: 'الشفاء برین ادارہ کی بدولت مجھے شدید گھبراہٹ اور بے خوابی سے مکمل نجات ملی۔ ڈاکٹر صاحب کا رویہ نہایت ہی شفیق اور پروفیشنل ہے۔',
    date: '2 weeks ago'
  },
  {
    id: 2,
    patientName: 'Saima Parveen',
    location: 'Multan / Muzaffargarh',
    rating: 5,
    reviewEnglish: 'Dr. Rizwan Mushtaq listened to our concerns with immense patience. His medical guidance brought real peace to our family.',
    reviewUrdu: 'ڈاکٹر رضوان مشتاق صاحب نے ہمارے مسئلے کو بہت توجہ اور شفقت سے سنا۔ ان کے طریقہ علاج سے مریض کو شفا ملی۔',
    date: '1 month ago'
  },
  {
    id: 3,
    patientName: 'Usman Ali Shah',
    location: 'Kot Addu',
    rating: 5,
    reviewEnglish: 'The best psychiatric clinic in Southern Punjab. Very affordable packages and genuine medical guidance. Highly recommended!',
    reviewUrdu: 'جنوبی پنجاب میں ذہنی امراض کا سب سے بہترین ادارہ۔ علاج میں مکمل راز داری اور جدید ترین طریقہ کار استعمال کیا جاتا ہے۔',
    date: '3 weeks ago'
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: 1,
    title: 'How to Control Anxiety & Sudden Panic Attacks Naturally',
    urduTitle: 'گھبراہٹ اور ہچکچاہٹ پر قابو پانے کے سائنسی طریقے',
    image: '/images/blog_anxiety_mind_1785342655497.jpg',
    shortDescriptionUrdu: 'گھبراہٹ اور یکایک دل کی دھڑکن تیز ہونے کی صورت میں 5-4-3-2-1 فارمولا استعمال کریں جو فوراً ذہنی سکون فراہم کرتا ہے۔',
    fullArticleEnglish: `Anxiety and sudden panic attacks affect millions of people worldwide. When a panic attack strikes, your fight-or-flight nervous system goes into overload, causing racing heart, chest tightness, and shortness of breath.

Key steps to stop a panic attack:
1. Grounding Technique (5-4-3-2-1 method): Look for 5 things you can see, 4 things you can touch, 3 things you can hear, 2 things you can smell, and 1 thing you can taste.
2. Controlled Slow Exhalation: Inhale through nose for 4 seconds, hold for 4, exhale for 6 seconds.
3. Remind Yourself: "This feeling is uncomfortable, but it is not dangerous, and it will pass within 10 minutes."

When to consult a doctor: If anxiety persists for more than two weeks or disrupts daily routine work, professional psychiatric consultation is strongly recommended.`,
    fullArticleUrdu: `گھبراہٹ اور اینگزائٹی کا حملہ (Panic Attack) ایک ایسی حالت ہے جس میں انسان کا دل اچانک تیز دھڑکنے لگتا ہے، ہاتھ پاؤں ٹھنڈے ہو جاتے ہیں اور دم گھٹنے کا احساس ہوتا ہے۔

اس کا فوری اور آسان علاج:
1۔ گراؤنڈنگ فارمولا (5-4-3-2-1): اپنے ارد گرد 5 چیزیں دیکھیں، 4 چیزوں کو چھوئین، 3 آوازیں سنیں، 2 خوشبوئیں محسوس کریں اور 1 چیز کا ذائقہ لیں۔ یہ عمل دماغ کو فوراً ہنگامی حالت سے باہر نکالتا ہے۔
2۔ سانس کی آہستہ مشق: 4 سیکنڈ سانس اندر کھینچیں اور 6 سیکنڈ میں باہر نکالیں۔
3۔ ذہن کو یاد دلائیں: "یہ گھبراہٹ عارضی ہے اور اگلے چند منٹوں میں ختم ہو جائے گی۔"

اگر یہ مسئلہ مسلسل رہے تو الشفاء برین ادارہ بائے ذہنی صحت سے رابطہ کر کے فوری رہنمائی حاصل کریں۔`,
    author: 'Alshifa Barain Idara Editorial',
    readTime: '4 min read',
    date: 'July 2026'
  },
  {
    id: 2,
    title: 'The Hidden Danger of Sleep Deprivation on Mental Health',
    urduTitle: 'نیند کی کمی اور اس کے معاشی و نفسیاتی اثرات',
    image: '/images/blog_sleep_health_1785342675091.jpg',
    shortDescriptionUrdu: 'مسلسل نیند کا نہ آنا (Insomnia) دماغی کیمیکلز مثلاً سیروٹونن اور ڈوپامائن کے توازن کو بگاڑ کر اداسی پیدا کرتا ہے۔',
    fullArticleEnglish: `Quality sleep is the primary medicine for brain health. Chronic insomnia starves brain cells of essential recovery time, leading to severe irritability, depression, memory weakness, and hypertension.

Tips for Natural Sleep Restoration:
1. Keep the bedroom dark, quiet, and cool.
2. Turn off mobile, laptop, and television screens 60 minutes before going to bed.
3. Avoid taking heavy meals late at night.
4. If sleep does not arrive within 20 minutes, get up and read a calming book in dim light.

Never take sleeping pills without a certified doctor's prescription, as improper usage leads to dependency and chemical imbalance.`,
    fullArticleUrdu: `نیند کی کمی انسانی دماغ اور جسمانی صحت پر تباہ کن اثرات مرتب کرتی ہے۔ مسلسل نیند نہ آنے کی وجہ سے دماغی کیمیکلز (Serotonin & Dopamine) کا توازن بگڑ جاتا ہے جس سے شدید چڑچڑاہٹ اور اداسی جنم لیتی ہے۔

پرپرسکون نیند کے بنیادی اصول:
1۔ سونے کا کمرہ اندھیرا اور خاموش رکھیں۔
2۔ سونے سے 1 گھنٹہ پہلے تمام موبائل اور ٹی وی اسکرینیں بند کر دیں۔
3۔ رات دیر گئے بھاری غذاؤں سے پرہیز کریں۔
4۔ بغیر ڈاکٹر کے مشورے کے کبھی بھی نیند کی گولیاں نہ کھائیں کیونکہ یہ دماغی اعصاب کو مفلوج کر سکتی ہیں۔`,
    author: 'Dr. Rizwan Ahmad Mushtaq Bhuta',
    readTime: '5 min read',
    date: 'July 2026'
  },
  {
    id: 3,
    title: 'Child Psychology: Understanding Teen Anger & ADHD',
    urduTitle: 'بچوں اور نوجوانوں کی ضدی طبیعت اور غصے کا حل',
    image: '/images/blog_family_care_1785342695341.jpg',
    shortDescriptionUrdu: 'بچوں کی ضدی اور چڑچڑی طبیعت اکثر اندرونی بے چینی، تعلیمی دباؤ یا والدین کے باہمی اختلافات کا نتیجہ ہوتی ہے۔',
    fullArticleEnglish: `Children often express emotional distress through behavioral issues like extreme tantrums, aggression, or inability to focus in school (ADHD). Punishing or beating the child worsens their trauma.

Healthy Parenting Solutions:
1. Active Listening: Give undivided attention when your child speaks.
2. Positive Reinforcement: Reward good behavior instead of exclusively criticizing mistakes.
3. Structured Routine: Maintain fixed schedules for homework, outdoor play, and rest.
4. Professional Evaluation: If the child shows extreme hyperactivity or learning difficulties, consult a child psychologist for early intervention.`,
    fullArticleUrdu: `بچوں اور نوجوانوں میں غصہ، ضد اور پڑھائی پر دھیان نہ دینا ایک عام مسئلہ ہے جس کے پیچھے اکثر نفسیاتی بے چینی، بلنگ (Bullying) یا توجہ کی کمی (ADHD) ہوتی ہے۔

والدین کے لیے چند اہم ہدایات:
1۔ بچے پر مار پیٹ یا شدید سختی کرنے سے پرہیز کریں۔
2۔ بچے کے اچھے کاموں پر اس کی حوصلہ افزائی کریں۔
3۔ بچے کے لیے روزمرہ کھیل کود اور پڑھائی کا ایک مقررہ ٹائم ٹیبل بنائیں۔
4۔ اگر بچہ زیادہ چڑچڑا ہو تو الشفاء برین ادارہ کے چائلڈ سائیکالوجسٹ سے رابطہ کریں۔`,
    author: 'Dr. Rizwan Ahmad Mushtaq Bhuta',
    readTime: '4 min read',
    date: 'June 2026'
  }
];

export const CLINIC_LOCATIONS = {
  whatsapp: '+92 309 4091930',
  whatsappLink: 'https://wa.me/923094091930',
  location1: {
    title: 'Location 1 - DHQ Hospital (Govt)',
    titleUrdu: 'مقام 1 - ڈی ایچ کیو ہسپتال',
    name: 'DHQ Hospital, Muzaffargarh',
    nameUrdu: 'ڈی ایچ کیو ہسپتال، مظفرگڑھ',
    timing: '8:00 AM se 2:00 PM (صبح 8 سے 2 بجے تک)',
    note: 'صبح 8:00 سے 2:00 بجے تک ڈی ایچ کیو ہسپتال میں',
    address: 'DHQ Hospital Road, Muzaffargarh, Punjab, Pakistan'
  },
  location2: {
    title: 'Location 2 - Private Clinic (Main Clinic)',
    titleUrdu: 'مقام 2 - پرائیویٹ کلینک',
    name: 'DHQ Hospital ke Gate ke samne, Muzaffargarh',
    nameUrdu: 'ڈی ایچ کیو ہسپتال گیٹ کے سامنے، پرائیویٹ کلینک',
    timing: '2:00 PM se 5:00 PM (دوپہر 2 سے شام 5 بجے تک)',
    note: 'ایک ہی کلینک میں دونوں ڈاکٹرز تشریف رکھتے ہیں (2 سے 5 بجے)',
    address: 'Opposite Main Gate DHQ Hospital, Muzaffargarh, Punjab, Pakistan'
  },
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13813.528448842491!2d71.18424683015694!3d30.068888289457632!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x393b42a3bdc41fd5%3A0x6b9d62888cf3e271!2sDistrict%20Headquarter%20Hospital%20Muzaffargarh!5e0!3m2!1sen!2spk!4v1700000000000!5m2!1sen!2spk'
};
