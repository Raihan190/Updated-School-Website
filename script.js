// ===== CAROUSEL =====
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let current = 0, timer;

function goTo(n) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = (n + slides.length) % slides.length;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
}

function next() { goTo(current + 1); }
function prev() { goTo(current - 1); }
function startTimer() { timer = setInterval(next, 5000); }
function resetTimer() { clearInterval(timer); startTimer(); }

document.getElementById('nextBtn').addEventListener('click', () => { next(); resetTimer(); });
document.getElementById('prevBtn').addEventListener('click', () => { prev(); resetTimer(); });
dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); resetTimer(); }));

let startX = 0;
const carousel = document.querySelector('.hero-carousel');
carousel.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, {passive:true});
carousel.addEventListener('touchend', e => {
  const diff = startX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) { diff > 0 ? next() : prev(); resetTimer(); }
});

startTimer();

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
  const sections = ['home','why','about','academics','admission','faculty','facilities','gallery','events','results','portals','contact'];
  const links = document.querySelectorAll('.nav-links a');
  let active = '';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if(el && window.scrollY >= el.offsetTop - 120) active = id;
  });
  links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#'+active));
}, {passive:true});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

// ===== SCROLL REVEAL =====
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }});
}, {threshold:0.1, rootMargin:'0px 0px -40px 0px'});

reveals.forEach(r => observer.observe(r));

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

// ===== COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('.big-num, .num').forEach(el => {
    const target = parseFloat(el.textContent);
    if(isNaN(target)) return;
    const suffix = el.textContent.replace(/[\d.]/g,'');
    let start = 0;
    const step = target / 60;
    const interval = setInterval(() => {
      start = Math.min(start + step, target);
      el.textContent = (Number.isInteger(target) ? Math.floor(start) : start.toFixed(0)) + suffix;
      if(start >= target) clearInterval(interval);
    }, 20);
  });
}
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting) { animateCounters(); counterObs.disconnect(); }});
}, {threshold:0.3});
const firstCounter = document.querySelector('.big-num');
if(firstCounter) counterObs.observe(firstCounter.closest('section') || firstCounter);

// ===== LANGUAGE TOGGLE =====
const translations = {
  en: {
    'topbar-phone': '01300-000000',
    'topbar-email': 'info@newlighths.edu.bd',
    'topbar-location': 'Joar Shahara, Dhaka',
    'topbar-hours': 'Sun–Thu: 8AM – 2PM',
    'nav-home': 'Home', 'nav-about': 'About', 'nav-academics': 'Academics',
    'nav-admission': 'Admission', 'nav-faculty': 'Faculty', 'nav-facilities': 'Facilities',
    'nav-gallery': 'Gallery', 'nav-events': 'Events', 'nav-results': 'Results',
    'nav-contact': 'Contact', 'nav-portals': 'Portals', 'nav-apply': 'Apply Now',
    'nav-school-tag': 'Est. 1983 · Joar Shahara, Dhaka',
    'badge-1': '⭐ Admission Open 2025–26', 'headline-1': 'Where Every Child Finds Their Light',
    'sub-1': 'Over 40 years of nurturing young minds with quality education, strong values, and a caring environment that prepares students for tomorrow\'s world.',
    'cta-apply-1': 'Apply for Admission', 'cta-learn': 'Learn More',
    'badge-2': '🏆 Excellence in Education', 'headline-2': 'Smart Classrooms, Brilliant Futures',
    'sub-2': 'Our digital-enabled classrooms blend modern technology with experienced teaching to create an inspiring learning experience every single day.',
    'cta-academics': 'Explore Academics', 'cta-facilities': 'Our Facilities',
    'badge-3': '👥 700+ Happy Students', 'headline-3': 'A Safe Place to Grow & Thrive',
    'sub-3': 'A warm, secure campus where children develop confidence, discipline, and a lifelong love of learning — guided by our dedicated teachers every step of the way.',
    'cta-apply-2': 'Secure Your Seat', 'cta-faculty': 'Meet Our Faculty',
    'trust-est': 'Est. 1983', 'trust-est-sub': '40+ Years of Trust',
    'trust-students': '700+', 'trust-students-sub': 'Happy Students',
    'trust-teachers': '50+', 'trust-teachers-sub': 'Expert Teachers',
    'trust-pass': '95%', 'trust-pass-sub': 'Pass Rate',
    'trust-loc': 'Joar Shahara', 'trust-loc-sub': 'Dhaka, Bangladesh',
    'ticker-label': '📢 Notice',
    'ticker-1': 'Admission Open for Class 1–9 for Session 2025–26',
    'ticker-2': 'Annual Sports Day – June 15, 2025',
    'ticker-3': 'Half-Yearly Exam Schedule Published – See Notice Board',
    'ticker-4': 'Parent-Teacher Meeting – Every Last Saturday',
    'ticker-5': 'Science Fair Registration Open Until June 20',
    'ticker-6': 'New Computer Lab Inaugurated – Fully Digital Learning',
    'why-label': 'Why Parents Choose Us', 'why-title': 'The New Light Advantage',
    'why-sub': 'Compare us with any school in Dhaka — here\'s what makes us the right choice for your child\'s future.',
    'why-1-h': 'Smart Classrooms', 'why-1-p': 'Interactive boards and digital tools make every lesson engaging and modern.',
    'why-2-h': 'Experienced Teachers', 'why-2-p': 'Our educators average 15+ years of teaching experience with subject-matter expertise.',
    'why-3-h': 'Low Student-Teacher Ratio', 'why-3-p': 'Every student gets personal attention — small classes mean better results.',
    'why-4-h': 'Digital Learning', 'why-4-p': 'Blended learning with e-resources, online homework, and digital assessments.',
    'why-5-h': 'Islamic & Moral Values', 'why-5-p': 'Character-building rooted in Islamic values and ethical education alongside academics.',
    'why-6-h': 'Safe & Secure Campus', 'why-6-p': 'CCTV surveillance, trained security staff, and a fully gated safe environment.',
    'why-7-h': 'Science Laboratories', 'why-7-p': 'Fully-equipped Physics, Chemistry and Biology labs for hands-on science learning.',
    'why-8-h': 'Robotics & Coding Club', 'why-8-p': 'Future-ready STEM programs including robotics kits and basic programming for all grades.',
    'why-9-h': 'Sports Facilities', 'why-9-p': 'Cricket, football, indoor games and annual sports events for holistic development.',
    'why-10-h': 'Transport Service', 'why-10-p': 'Safe, GPS-tracked school buses covering major areas of Dhaka city.',
    'why-11-h': 'Rich Library', 'why-11-p': 'Thousands of books, educational magazines, and a quiet study environment for all students.',
    'why-12-h': 'Health & Wellness', 'why-12-p': 'On-campus first aid, regular health check-ups and a clean, hygienic canteen.',
    'about-label': 'About Our School', 'about-title': 'Building Tomorrow\'s Leaders Since 1983',
    'about-sub': 'New Light High School has been a cornerstone of quality primary and elementary education in Joar Shahara, Dhaka for over four decades. We believe every child deserves a bright start — and we deliver it every day.',
    'about-li-1': 'Established in 1983 — one of the most trusted schools in the area',
    'about-li-2': 'Over 700 students currently enrolled across all grades',
    'about-li-3': 'Recognized by the Bangladesh Education Board',
    'about-li-4': 'Both Bangla and English medium instruction available',
    'about-li-5': 'Co-curricular programs: arts, sports, debate, and tech clubs',
    'about-lbl-students': 'Students', 'about-lbl-teachers': 'Teachers',
    'about-lbl-years': 'Years', 'about-lbl-pass': 'Pass Rate',
    'about-badge-label': 'Years of Excellence',
    'about-btn-enroll': 'Enroll Your Child', 'about-btn-contact': 'Contact Us',
    'acad-label': 'Academics', 'acad-title': 'A Curriculum Built for Excellence',
    'acad-sub': 'From foundational literacy to advanced science — we prepare every student to excel in board exams and beyond.',
    'acad-1-h': 'Pre-Primary (KG)', 'acad-1-p': 'Play-based learning with a focus on language, numbers, and social skills. A joyful foundation for lifelong curiosity.',
    'acad-2-h': 'Primary (Class 1–5)', 'acad-2-p': 'Strong focus on Bangla, English, Mathematics, Science, and Islamic Studies aligned with the national curriculum.',
    'acad-3-h': 'Junior Secondary (6–8)', 'acad-3-p': 'Expanding into General Science, Social Studies, and ICT. Students prepare for board-level examinations.',
    'acad-4-h': 'Secondary (9–10)', 'acad-4-p': 'SSC preparation with Science, Business Studies & Humanities streams. Experienced teachers, model tests, and extra coaching.',
    'acad-5-h': 'ICT & Technology', 'acad-5-p': 'Computer basics, MS Office, internet safety, and introductory coding for all classes from Grade 3 onwards.',
    'acad-6-h': 'Islamic & Moral Education', 'acad-6-p': 'Daily Quran recitation, Islamic studies, and character-building programs integrated throughout the school week.',
    'adm-label': 'Admissions 2025–26', 'adm-title': 'Simple Steps to Join Our Family',
    'adm-sub': 'Seats are limited. Secure your child\'s future today.',
    'adm-process-title': 'Admission Process',
    'adm-step-1-h': 'Collect Application Form', 'adm-step-1-p': 'Visit the school office or download the form below. No fee for collecting the form.',
    'adm-step-2-h': 'Submit Documents', 'adm-step-2-p': 'Birth certificate, previous report card, 2 passport photos, and parent\'s NID copy.',
    'adm-step-3-h': 'Admission Test', 'adm-step-3-p': 'A short written assessment in Bangla, English & Math (Class 2 and above). Results same day.',
    'adm-step-4-h': 'Pay Fees & Confirm Seat', 'adm-step-4-p': 'Confirm your child\'s seat by paying the admission fee at the school office.',
    'adm-dates-title': 'Important Dates',
    'adm-dates-body': 'Application Deadline: <strong>July 31, 2025</strong><br>Admission Tests: <strong>Every Saturday, 9AM–11AM</strong><br>Class Begins: <strong>August 15, 2025</strong>',
    'adm-form-title': 'Enquiry Form', 'adm-form-sub': 'Fill in your details and we\'ll contact you within 24 hours.',
    'adm-lbl-parent': 'Parent\'s Name', 'adm-lbl-phone': 'Phone Number',
    'adm-lbl-student': 'Student\'s Name', 'adm-lbl-class': 'Applying for Class',
    'adm-lbl-dob': 'Date of Birth', 'adm-lbl-email': 'Email Address',
    'adm-btn-submit': 'Submit Enquiry', 'adm-privacy': 'Your information is safe and will not be shared.',
    'adm-ph-parent': 'Your full name', 'adm-ph-phone': '01XXXXXXXXX', 'adm-ph-student': "Child's full name",
    'fac-label': 'Our Faculty', 'fac-title': 'Meet Our Dedicated Teachers',
    'fac-sub': 'Experienced, qualified and passionate — our teachers are the heart of New Light High School.',
    'fac-view-all': 'View All Faculty',
    'fac-1-name': 'Md. Rafiqul Islam', 'fac-1-role': 'Headmaster', 'fac-1-exp': '25 Years Experience',
    'fac-2-name': 'Shamima Akter', 'fac-2-role': 'Senior Teacher – Bangla', 'fac-2-exp': '18 Years Experience',
    'fac-3-name': 'Abu Hasan', 'fac-3-role': 'Mathematics Head', 'fac-3-exp': '20 Years Experience',
    'fac-4-name': 'Nusrat Jahan', 'fac-4-role': 'Science Teacher', 'fac-4-exp': '12 Years Experience',
    'fac-5-name': 'Kamal Hossain', 'fac-5-role': 'English Teacher', 'fac-5-exp': '15 Years Experience',
    'fac-6-name': 'Roksana Begum', 'fac-6-role': 'ICT & Computer', 'fac-6-exp': '8 Years Experience',
    'facil-label': 'School Facilities', 'facil-title': 'Everything Your Child Needs to Thrive',
    'facil-sub': 'Modern facilities designed to support both academic excellence and personal growth.',
    'facil-1-h': 'Smart Classrooms', 'facil-1-p': 'Interactive projectors, digital boards, and e-learning content in every classroom.',
    'facil-2-h': 'Science Laboratory', 'facil-2-p': 'Well-equipped Physics, Chemistry and Biology labs for practical experiments from Class 6.',
    'facil-3-h': 'Computer Lab', 'facil-3-p': '30+ computers with high-speed internet access for ICT classes and self-study.',
    'facil-4-h': 'Library', 'facil-4-p': 'A rich collection of textbooks, story books, encyclopedias and educational magazines.',
    'facil-5-h': 'Sports Ground', 'facil-5-p': 'Cricket pitch, football field, and indoor games room. Annual sports day held every year.',
    'facil-6-h': 'School Transport', 'facil-6-p': 'GPS-tracked buses covering Joar Shahara, Uttara, Mirpur, and surrounding areas of Dhaka.',
    'facil-7-h': 'Hygienic Canteen', 'facil-7-p': 'Clean, affordable meals and snacks. No junk food policy. Nutritious options for all students.',
    'facil-8-h': 'CCTV & Security', 'facil-8-p': '24/7 CCTV coverage, gated campus, and trained security personnel for complete peace of mind.',
    'facil-9-h': 'Activity Room', 'facil-9-p': 'Dedicated space for arts, crafts, debate practice, drama and cultural activities.',
    'gal-label': 'Gallery', 'gal-title': 'Life at New Light', 'gal-sub': 'A glimpse into the vibrant, joyful school life we offer every day.',
    'evt-label': 'Events', 'evt-title': 'Upcoming Events & Activities', 'evt-sub': 'Stay updated with what\'s happening at New Light High School.',
    'evt-1-title': 'Annual Sports Day 2025', 'evt-1-cat': 'Athletics & Team Events',
    'evt-1-p': 'A full day of athletics, team sports, races and fun activities. All students participate. Parents warmly invited to cheer!',
    'evt-1-time': '8:00 AM – 4:00 PM', 'evt-1-loc': 'School Ground',
    'evt-2-title': 'Science Fair 2025', 'evt-2-cat': 'Student Projects & Exhibits',
    'evt-2-p': 'Students from Class 5–10 present their science projects. Judged by external experts. Winners receive merit certificates.',
    'evt-2-time': '9:00 AM – 2:00 PM', 'evt-2-loc': 'Main Hall',
    'evt-3-title': 'Parent-Teacher Meeting', 'evt-3-cat': 'Half-Yearly Progress Review',
    'evt-3-p': 'Half-yearly PT meeting for all classes. Parents collect progress reports and discuss their child\'s performance with subject teachers.',
    'evt-3-time': '9:30 AM – 1:00 PM', 'evt-3-loc': 'Classrooms',
    'res-label': 'Academic Results', 'res-title': 'Our Students Achieve Excellence',
    'res-sub': 'Consistent board exam results that speak for themselves — year after year.',
    'res-1-lbl': 'Overall Pass Rate', 'res-1-yr': 'SSC 2024',
    'res-2-lbl': 'A+ Students', 'res-2-yr': 'SSC 2024',
    'res-3-lbl': 'Pass in Math', 'res-3-yr': 'Class 5 Board',
    'res-4-lbl': 'Pass in English', 'res-4-yr': 'Class 8 Board',
    'res-5-lbl': 'Students Enrolled', 'res-5-yr': 'Session 2024–25',
    'res-cta-h': 'Want to see our full result history?', 'res-cta-p': 'Download our year-wise result summary and board rank list.',
    'res-cta-btn': 'Download Results',
    'por-label': 'Online Portals', 'por-title': 'Stay Connected, Anytime',
    'por-sub': 'Access your child\'s progress, attendance, homework and notices — all in one place.',
    'por-1-title': 'Parent Portal', 'por-1-p': 'Stay informed about your child\'s academic journey. Access everything from your phone or computer, anytime.',
    'por-1-f1': 'Real-time attendance tracking', 'por-1-f2': 'Exam results & grade cards',
    'por-1-f3': 'Fee payment history', 'por-1-f4': 'School notices & circulars', 'por-1-f5': 'Teacher communication',
    'por-1-btn': 'Parent Login',
    'por-2-title': 'Student Portal', 'por-2-p': 'Students can access their homework, class notes, exam schedule and results — from anywhere, on any device.',
    'por-2-f1': 'Homework & assignments', 'por-2-f2': 'Class notes & resources',
    'por-2-f3': 'Exam timetable', 'por-2-f4': 'Online quiz & practice tests', 'por-2-f5': 'Library e-books access',
    'por-2-btn': 'Student Login',
    'con-label': 'Contact Us', 'con-title': 'We\'d Love to Hear From You',
    'con-sub': 'Visit us, call us, or fill in the form — we\'ll get back to you within one business day.',
    'con-addr-h': 'School Address', 'con-phone-h': 'Phone', 'con-email-h': 'Email', 'con-hours-h': 'Office Hours',
    'con-hours-body': 'Sunday – Thursday: 8:00 AM – 3:00 PM<br>Friday – Saturday: Closed',
    'con-map': 'Joar Shahara, Dhaka — Embed Google Map here',
    'con-form-title': 'Send a Message',
    'con-lbl-name': 'Your Name', 'con-lbl-phone': 'Phone', 'con-lbl-email': 'Email Address',
    'con-lbl-subject': 'Subject', 'con-lbl-msg': 'Message',
    'con-ph-name': 'Full name', 'con-ph-msg': 'Your message here...',
    'con-btn-send': 'Send Message',
    'con-sub-opt-1': 'Select Subject', 'con-sub-opt-2': 'Admission Enquiry', 'con-sub-opt-3': 'Fee Information',
    'con-sub-opt-4': 'Academic Query', 'con-sub-opt-5': 'Transport Info', 'con-sub-opt-6': 'Other',
    'footer-school-name': 'New Light High School',
    'footer-about': 'Nurturing bright futures in Joar Shahara, Dhaka since 1983. Quality education, strong values, caring community.',
    'footer-quick-title': 'Quick Links',
    'footer-q1': 'Home', 'footer-q2': 'About School', 'footer-q3': 'Academics',
    'footer-q4': 'Admissions', 'footer-q5': 'Results', 'footer-q6': 'Contact Us',
    'footer-school-title': 'School',
    'footer-s1': 'Faculty', 'footer-s2': 'Facilities', 'footer-s3': 'Gallery',
    'footer-s4': 'Events', 'footer-s5': 'Portals', 'footer-s6': 'Why Choose Us',
    'footer-con-title': 'Contact',
    'footer-office-label': 'Office Hours', 'footer-office-body': 'Sun – Thu<br>8:00 AM – 3:00 PM',
    'footer-copy': '© 2025 New Light High School, Joar Shahara, Dhaka. All rights reserved.',
    'toast-enquiry': "✅ Enquiry submitted! We'll contact you within 24 hours.",
    'toast-contact': '✅ Message sent! Thank you for reaching out.',
    'toast-parent-portal': 'Parent Portal coming soon! Contact school for login credentials.',
    'toast-student-portal': 'Student Portal coming soon! Ask your class teacher for login details.',
  },
  bn: {
    'topbar-phone': '০১৩০০-০০০০০০',
    'topbar-email': 'info@newlighths.edu.bd',
    'topbar-location': 'জোয়ার সাহারা, ঢাকা',
    'topbar-hours': 'রবি–বৃহস্পতি: সকাল ৮টা – দুপুর ২টা',
    'nav-home': 'হোম', 'nav-about': 'পরিচিতি', 'nav-academics': 'একাডেমিক',
    'nav-admission': 'ভর্তি', 'nav-faculty': 'শিক্ষকমণ্ডলী', 'nav-facilities': 'সুযোগ-সুবিধা',
    'nav-gallery': 'গ্যালারি', 'nav-events': 'ইভেন্ট', 'nav-results': 'ফলাফল',
    'nav-contact': 'যোগাযোগ', 'nav-portals': 'পোর্টাল', 'nav-apply': 'আবেদন করুন',
    'nav-school-tag': 'প্রতিষ্ঠা ১৯৮৩ · জোয়ার সাহারা, ঢাকা',
    'badge-1': '⭐ ভর্তি চলছে ২০২৫–২৬', 'headline-1': 'প্রতিটি শিশু খুঁজে পাক তার আলো',
    'sub-1': '৪০ বছরেরও বেশি সময় ধরে মানসম্পন্ন শিক্ষা, সুদৃঢ় মূল্যবোধ এবং যত্নশীল পরিবেশে শিক্ষার্থীদের ভবিষ্যৎ গড়ে তুলছি আমরা।',
    'cta-apply-1': 'ভর্তির আবেদন করুন', 'cta-learn': 'আরো জানুন',
    'badge-2': '🏆 শিক্ষায় শ্রেষ্ঠত্ব', 'headline-2': 'স্মার্ট ক্লাসরুম, উজ্জ্বল ভবিষ্যৎ',
    'sub-2': 'আমাদের ডিজিটাল ক্লাসরুম আধুনিক প্রযুক্তি ও অভিজ্ঞ শিক্ষণের সমন্বয়ে প্রতিদিন এক অনুপ্রেরণামূলক শিক্ষা অভিজ্ঞতা তৈরি করে।',
    'cta-academics': 'একাডেমিক দেখুন', 'cta-facilities': 'আমাদের সুবিধা',
    'badge-3': '👥 ৭০০+ সুখী শিক্ষার্থী', 'headline-3': 'বেড়ে ওঠার নিরাপদ আশ্রয়',
    'sub-3': 'আমাদের উষ্ণ ও নিরাপদ ক্যাম্পাসে শিশুরা আত্মবিশ্বাস, শৃঙ্খলা এবং শেখার আগ্রহ নিয়ে বড় হয় — আমাদের নিবেদিতপ্রাণ শিক্ষকদের সার্বক্ষণিক তত্ত্বাবধানে।',
    'cta-apply-2': 'আসন নিশ্চিত করুন', 'cta-faculty': 'শিক্ষকমণ্ডলী দেখুন',
    'trust-est': 'প্রতিষ্ঠা ১৯৮৩', 'trust-est-sub': '৪০+ বছরের বিশ্বাস',
    'trust-students': '৭০০+', 'trust-students-sub': 'সুখী শিক্ষার্থী',
    'trust-teachers': '৫০+', 'trust-teachers-sub': 'দক্ষ শিক্ষক',
    'trust-pass': '৯৫%', 'trust-pass-sub': 'পাসের হার',
    'trust-loc': 'জোয়ার সাহারা', 'trust-loc-sub': 'ঢাকা, বাংলাদেশ',
    'ticker-label': '📢 নোটিশ',
    'ticker-1': 'সেশন ২০২৫–২৬ এর জন্য ১ম থেকে ৯ম শ্রেণিতে ভর্তি চলছে',
    'ticker-2': 'বার্ষিক ক্রীড়া দিবস – ১৫ জুন ২০২৫',
    'ticker-3': 'অর্ধবার্ষিক পরীক্ষার সূচি প্রকাশিত – নোটিশ বোর্ড দেখুন',
    'ticker-4': 'অভিভাবক-শিক্ষক সভা – প্রতি মাসের শেষ শনিবার',
    'ticker-5': 'বিজ্ঞান মেলায় নিবন্ধন ২০ জুন পর্যন্ত খোলা',
    'ticker-6': 'নতুন কম্পিউটার ল্যাব উদ্বোধন – পূর্ণাঙ্গ ডিজিটাল শিক্ষা',
    'why-label': 'কেন অভিভাবকরা আমাদের বেছে নেন', 'why-title': 'নিউ লাইটের বিশেষত্ব',
    'why-sub': 'ঢাকার যেকোনো স্কুলের সাথে তুলনা করুন — জানুন কেন আমরা আপনার সন্তানের জন্য সঠিক পছন্দ।',
    'why-1-h': 'স্মার্ট ক্লাসরুম', 'why-1-p': 'ইন্টারেক্টিভ বোর্ড ও ডিজিটাল টুলস প্রতিটি পাঠকে আকর্ষণীয় করে তোলে।',
    'why-2-h': 'অভিজ্ঞ শিক্ষকমণ্ডলী', 'why-2-p': 'আমাদের শিক্ষকদের গড় অভিজ্ঞতা ১৫ বছরেরও বেশি।',
    'why-3-h': 'কম ছাত্র-শিক্ষক অনুপাত', 'why-3-p': 'প্রতিটি শিক্ষার্থী ব্যক্তিগত মনোযোগ পায় — ছোট ক্লাস মানে ভালো ফলাফল।',
    'why-4-h': 'ডিজিটাল শিক্ষা', 'why-4-p': 'ই-রিসোর্স, অনলাইন হোমওয়ার্ক ও ডিজিটাল মূল্যায়নসহ মিশ্র শিক্ষা পদ্ধতি।',
    'why-5-h': 'ইসলামিক ও নৈতিক মূল্যবোধ', 'why-5-p': 'ইসলামিক মূল্যবোধ ও নৈতিক শিক্ষার ভিত্তিতে চরিত্র গঠন।',
    'why-6-h': 'নিরাপদ ক্যাম্পাস', 'why-6-p': 'সিসিটিভি, প্রশিক্ষিত নিরাপত্তা কর্মী এবং সম্পূর্ণ গেটেড নিরাপদ পরিবেশ।',
    'why-7-h': 'বিজ্ঞান গবেষণাগার', 'why-7-p': 'পদার্থ, রসায়ন ও জীববিজ্ঞান ল্যাব সম্পূর্ণ সজ্জিত।',
    'why-8-h': 'রোবোটিক্স ও কোডিং ক্লাব', 'why-8-p': 'রোবোটিক্স কিট ও প্রোগ্রামিং সহ ভবিষ্যৎমুখী STEM প্রোগ্রাম।',
    'why-9-h': 'খেলাধুলার সুবিধা', 'why-9-p': 'ক্রিকেট, ফুটবল, ইনডোর গেমস এবং বার্ষিক ক্রীড়া প্রতিযোগিতা।',
    'why-10-h': 'পরিবহন সেবা', 'why-10-p': 'জিপিএস-ট্র্যাকড স্কুল বাস ঢাকার প্রধান এলাকাগুলো কভার করে।',
    'why-11-h': 'সমৃদ্ধ পাঠাগার', 'why-11-p': 'হাজারো বই, শিক্ষামূলক ম্যাগাজিন এবং শান্ত পাঠের পরিবেশ।',
    'why-12-h': 'স্বাস্থ্য ও সুস্থতা', 'why-12-p': 'ক্যাম্পাসে প্রাথমিক চিকিৎসা, নিয়মিত স্বাস্থ্য পরীক্ষা এবং পরিষ্কার ক্যান্টিন।',
    'about-label': 'আমাদের বিদ্যালয়', 'about-title': '১৯৮৩ সাল থেকে ভবিষ্যতের নেতৃত্ব গড়ছি',
    'about-sub': 'নিউ লাইট হাই স্কুল জোয়ার সাহারা, ঢাকায় চার দশকেরও বেশি সময় ধরে প্রাথমিক শিক্ষার মানদণ্ড নির্ধারণ করে আসছে। আমরা বিশ্বাস করি প্রতিটি শিশু একটি উজ্জ্বল সূচনার যোগ্য।',
    'about-li-1': '১৯৮৩ সালে প্রতিষ্ঠিত — এলাকার সবচেয়ে বিশ্বস্ত স্কুলগুলোর একটি',
    'about-li-2': 'বর্তমানে সকল শ্রেণিতে ৭০০+ শিক্ষার্থী ভর্তি',
    'about-li-3': 'বাংলাদেশ শিক্ষা বোর্ড কর্তৃক স্বীকৃত',
    'about-li-4': 'বাংলা ও ইংরেজি উভয় মাধ্যমে পাঠদান',
    'about-li-5': 'শিল্পকলা, ক্রীড়া, বিতর্ক ও প্রযুক্তি ক্লাব সহ সহশিক্ষা কার্যক্রম',
    'about-lbl-students': 'শিক্ষার্থী', 'about-lbl-teachers': 'শিক্ষক',
    'about-lbl-years': 'বছর', 'about-lbl-pass': 'পাসের হার',
    'about-badge-label': 'বছরের শ্রেষ্ঠত্ব', 'about-btn-enroll': 'সন্তানকে ভর্তি করুন', 'about-btn-contact': 'যোগাযোগ করুন',
    'acad-label': 'একাডেমিক', 'acad-title': 'শ্রেষ্ঠত্বের জন্য পাঠ্যক্রম',
    'acad-sub': 'মৌলিক সাক্ষরতা থেকে উন্নত বিজ্ঞান পর্যন্ত — আমরা প্রতিটি শিক্ষার্থীকে বোর্ড পরীক্ষায় সেরা ফলাফলের জন্য প্রস্তুত করি।',
    'acad-1-h': 'প্রি-প্রাইমারি (KG)', 'acad-1-p': 'ভাষা, সংখ্যা ও সামাজিক দক্ষতার উপর দৃষ্টি নিবদ্ধ করে খেলার ছলে শেখানো।',
    'acad-2-h': 'প্রাথমিক (শ্রেণি ১–৫)', 'acad-2-p': 'জাতীয় পাঠ্যক্রম অনুযায়ী বাংলা, ইংরেজি, গণিত, বিজ্ঞান ও ইসলাম শিক্ষায় জোর দেওয়া হয়।',
    'acad-3-h': 'নিম্ন মাধ্যমিক (৬–৮)', 'acad-3-p': 'সাধারণ বিজ্ঞান, সমাজবিজ্ঞান ও তথ্যপ্রযুক্তি বিষয়ে বিস্তার। বোর্ড পরীক্ষার প্রস্তুতি।',
    'acad-4-h': 'মাধ্যমিক (৯–১০)', 'acad-4-p': 'বিজ্ঞান, ব্যবসায় শিক্ষা ও মানবিক শাখায় SSC প্রস্তুতি। মডেল টেস্ট ও বিশেষ কোচিং।',
    'acad-5-h': 'তথ্যপ্রযুক্তি ও কম্পিউটার', 'acad-5-p': 'কম্পিউটার বেসিক, MS অফিস, ইন্টারনেট নিরাপত্তা ও প্রোগ্রামিং — তৃতীয় শ্রেণি থেকে।',
    'acad-6-h': 'ইসলামিক ও নৈতিক শিক্ষা', 'acad-6-p': 'দৈনিক কুরআন তিলাওয়াত, ইসলামিক শিক্ষা ও চরিত্র গঠন কার্যক্রম।',
    'adm-label': 'ভর্তি ২০২৫–২৬', 'adm-title': 'আমাদের পরিবারে যোগ দেওয়ার সহজ পদক্ষেপ',
    'adm-sub': 'আসন সীমিত। আজই আপনার সন্তানের ভবিষ্যৎ নিশ্চিত করুন।',
    'adm-process-title': 'ভর্তি প্রক্রিয়া',
    'adm-step-1-h': 'আবেদন ফর্ম সংগ্রহ', 'adm-step-1-p': 'স্কুল অফিস পরিদর্শন করুন বা ফর্ম ডাউনলোড করুন। ফর্ম সংগ্রহে কোনো ফি নেই।',
    'adm-step-2-h': 'কাগজপত্র জমা দিন', 'adm-step-2-p': 'জন্ম সনদ, পূর্ববর্তী রিপোর্ট কার্ড, ২টি পাসপোর্ট ছবি ও অভিভাবকের NID।',
    'adm-step-3-h': 'ভর্তি পরীক্ষা', 'adm-step-3-p': 'বাংলা, ইংরেজি ও গণিতে সংক্ষিপ্ত লিখিত পরীক্ষা (দ্বিতীয় শ্রেণি ও উপরে)। একই দিনে ফলাফল।',
    'adm-step-4-h': 'ফি পরিশোধ ও আসন নিশ্চিত', 'adm-step-4-p': 'স্কুল অফিসে ভর্তি ফি পরিশোধ করে আপনার সন্তানের আসন নিশ্চিত করুন।',
    'adm-dates-title': 'গুরুত্বপূর্ণ তারিখসমূহ', 'adm-dates-body': 'আবেদনের শেষ তারিখ: <strong>৩১ জুলাই ২০২৫</strong><br>ভর্তি পরীক্ষা: <strong>প্রতি শনিবার, সকাল ৯টা–১১টা</strong><br>ক্লাস শুরু: <strong>১৫ আগস্ট ২০২৫</strong>',
    'adm-form-title': 'তথ্য জিজ্ঞাসা ফর্ম', 'adm-form-sub': 'আপনার তথ্য দিন, আমরা ২৪ ঘণ্টার মধ্যে যোগাযোগ করব।',
    'adm-lbl-parent': 'অভিভাবকের নাম', 'adm-lbl-phone': 'ফোন নম্বর',
    'adm-lbl-student': 'শিক্ষার্থীর নাম', 'adm-lbl-class': 'কোন শ্রেণিতে আবেদন',
    'adm-lbl-dob': 'জন্ম তারিখ', 'adm-lbl-email': 'ইমেইল ঠিকানা',
    'adm-btn-submit': 'জমা দিন', 'adm-privacy': 'আপনার তথ্য সম্পূর্ণ নিরাপদ এবং শেয়ার করা হবে না।',
    'adm-ph-parent': 'আপনার পুরো নাম', 'adm-ph-phone': '০১XXXXXXXXX', 'adm-ph-student': 'সন্তানের পুরো নাম',
    'fac-label': 'শিক্ষকমণ্ডলী', 'fac-title': 'আমাদের নিবেদিতপ্রাণ শিক্ষকদের সাথে পরিচিত হন',
    'fac-sub': 'অভিজ্ঞ, যোগ্য ও উৎসাহী — আমাদের শিক্ষকরা নিউ লাইট হাই স্কুলের প্রাণ।',
    'fac-view-all': 'সকল শিক্ষক দেখুন',
    'fac-1-name': 'মো. রফিকুল ইসলাম', 'fac-1-role': 'প্রধান শিক্ষক', 'fac-1-exp': '২৫ বছরের অভিজ্ঞতা',
    'fac-2-name': 'শামিমা আক্তার', 'fac-2-role': 'সিনিয়র শিক্ষক – বাংলা', 'fac-2-exp': '১৮ বছরের অভিজ্ঞতা',
    'fac-3-name': 'আবু হাসান', 'fac-3-role': 'গণিত বিভাগ প্রধান', 'fac-3-exp': '২০ বছরের অভিজ্ঞতা',
    'fac-4-name': 'নুসরাত জাহান', 'fac-4-role': 'বিজ্ঞান শিক্ষক', 'fac-4-exp': '১২ বছরের অভিজ্ঞতা',
    'fac-5-name': 'কামাল হোসেন', 'fac-5-role': 'ইংরেজি শিক্ষক', 'fac-5-exp': '১৫ বছরের অভিজ্ঞতা',
    'fac-6-name': 'রোকসানা বেগম', 'fac-6-role': 'তথ্যপ্রযুক্তি ও কম্পিউটার', 'fac-6-exp': '৮ বছরের অভিজ্ঞতা',
    'facil-label': 'বিদ্যালয়ের সুযোগ-সুবিধা', 'facil-title': 'আপনার সন্তানের সর্বাঙ্গীণ বিকাশের সব কিছু',
    'facil-sub': 'একাডেমিক শ্রেষ্ঠত্ব ও ব্যক্তিগত বিকাশ উভয়ই সহায়ক আধুনিক সুবিধাসমূহ।',
    'facil-1-h': 'স্মার্ট ক্লাসরুম', 'facil-1-p': 'প্রতিটি শ্রেণিকক্ষে ইন্টারেক্টিভ প্রজেক্টর, ডিজিটাল বোর্ড ও ই-লার্নিং কন্টেন্ট।',
    'facil-2-h': 'বিজ্ঞান গবেষণাগার', 'facil-2-p': '৬ষ্ঠ শ্রেণি থেকে ব্যবহারিক পরীক্ষার জন্য সম্পূর্ণ সজ্জিত পদার্থ, রসায়ন ও জীববিজ্ঞান ল্যাব।',
    'facil-3-h': 'কম্পিউটার ল্যাব', 'facil-3-p': 'ICT ক্লাস ও স্বাধ্যায়ের জন্য হাই-স্পিড ইন্টারনেটসহ ৩০+ কম্পিউটার।',
    'facil-4-h': 'পাঠাগার', 'facil-4-p': 'পাঠ্যবই, গল্পের বই, বিশ্বকোষ ও শিক্ষামূলক ম্যাগাজিনের সমৃদ্ধ সংগ্রহ।',
    'facil-5-h': 'খেলার মাঠ', 'facil-5-p': 'ক্রিকেট পিচ, ফুটবল মাঠ ও ইনডোর গেমস রুম। প্রতি বছর বার্ষিক ক্রীড়া দিবস।',
    'facil-6-h': 'স্কুল পরিবহন', 'facil-6-p': 'জিপিএস-ট্র্যাকড বাস জোয়ার সাহারা, উত্তরা, মিরপুরসহ ঢাকার বিভিন্ন এলাকা কভার করে।',
    'facil-7-h': 'স্বাস্থ্যকর ক্যান্টিন', 'facil-7-p': 'পরিষ্কার, সাশ্রয়ী খাবার। জাঙ্ক ফুড নেই। সকল শিক্ষার্থীর জন্য পুষ্টিকর খাবার।',
    'facil-8-h': 'সিসিটিভি ও নিরাপত্তা', 'facil-8-p': '২৪/৭ সিসিটিভি, গেটেড ক্যাম্পাস ও প্রশিক্ষিত নিরাপত্তা কর্মী।',
    'facil-9-h': 'কার্যকলাপ কক্ষ', 'facil-9-p': 'শিল্পকলা, কারুকাজ, বিতর্ক অনুশীলন, নাটক ও সাংস্কৃতিক কার্যক্রমের জন্য নিবেদিত কক্ষ।',
    'gal-label': 'গ্যালারি', 'gal-title': 'নিউ লাইটে জীবন', 'gal-sub': 'আমরা প্রতিদিন যে প্রাণবন্ত, আনন্দময় স্কুল জীবন দিই তার একটি ঝলক।',
    'evt-label': 'ইভেন্ট', 'evt-title': 'আসন্ন অনুষ্ঠান ও কার্যক্রম', 'evt-sub': 'নিউ লাইট হাই স্কুলের সর্বশেষ খবর সম্পর্কে আপডেট থাকুন।',
    'evt-1-title': 'বার্ষিক ক্রীড়া দিবস ২০২৫', 'evt-1-cat': 'অ্যাথলেটিক্স ও দলীয় ইভেন্ট',
    'evt-1-p': 'সারাদিনের অ্যাথলেটিক্স, দলীয় খেলা, দৌড় ও আনন্দ কার্যক্রম। সকল শিক্ষার্থী অংশগ্রহণ করবে। অভিভাবকদের উৎসাহভরে আমন্ত্রণ জানানো হচ্ছে!',
    'evt-1-time': 'সকাল ৮টা – বিকাল ৪টা', 'evt-1-loc': 'স্কুল মাঠ',
    'evt-2-title': 'বিজ্ঞান মেলা ২০২৫', 'evt-2-cat': 'শিক্ষার্থী প্রকল্প ও প্রদর্শনী',
    'evt-2-p': '৫ম–১০ম শ্রেণির শিক্ষার্থীরা তাদের বিজ্ঞান প্রকল্প উপস্থাপন করবে। বাহ্যিক বিশেষজ্ঞরা বিচার করবেন। বিজয়ীরা যোগ্যতার সনদ পাবেন।',
    'evt-2-time': 'সকাল ৯টা – দুপুর ২টা', 'evt-2-loc': 'মূল হল',
    'evt-3-title': 'অভিভাবক-শিক্ষক সভা', 'evt-3-cat': 'অর্ধবার্ষিক অগ্রগতি পর্যালোচনা',
    'evt-3-p': 'সকল শ্রেণির জন্য অর্ধবার্ষিক PT সভা। অভিভাবকরা প্রগতি রিপোর্ট সংগ্রহ করবেন ও বিষয়ভিত্তিক শিক্ষকের সাথে আলোচনা করবেন।',
    'evt-3-time': 'সকাল ৯:৩০টা – দুপুর ১টা', 'evt-3-loc': 'শ্রেণিকক্ষ',
    'res-label': 'পরীক্ষার ফলাফল', 'res-title': 'আমাদের শিক্ষার্থীরা অর্জন করে শ্রেষ্ঠত্ব',
    'res-sub': 'ধারাবাহিক বোর্ড পরীক্ষার ফলাফল যা নিজেই কথা বলে — বছরের পর বছর।',
    'res-1-lbl': 'সামগ্রিক পাসের হার', 'res-1-yr': 'SSC ২০২৪',
    'res-2-lbl': 'A+ শিক্ষার্থী', 'res-2-yr': 'SSC ২০২৪',
    'res-3-lbl': 'গণিতে পাস', 'res-3-yr': '৫ম শ্রেণি বোর্ড',
    'res-4-lbl': 'ইংরেজিতে পাস', 'res-4-yr': '৮ম শ্রেণি বোর্ড',
    'res-5-lbl': 'ভর্তিকৃত শিক্ষার্থী', 'res-5-yr': 'সেশন ২০২৪–২৫',
    'res-cta-h': 'পূর্ণ ফলাফল ইতিহাস দেখতে চান?', 'res-cta-p': 'বছরভিত্তিক ফলাফল সারসংক্ষেপ ও বোর্ড র‍্যাংক তালিকা ডাউনলোড করুন।',
    'res-cta-btn': 'ফলাফল ডাউনলোড',
    'por-label': 'অনলাইন পোর্টাল', 'por-title': 'যেকোনো সময় সংযুক্ত থাকুন',
    'por-sub': 'আপনার সন্তানের অগ্রগতি, উপস্থিতি, হোমওয়ার্ক ও নোটিশ — সব এক জায়গায়।',
    'por-1-title': 'অভিভাবক পোর্টাল', 'por-1-p': 'আপনার সন্তানের একাডেমিক যাত্রা সম্পর্কে সচেতন থাকুন। ফোন বা কম্পিউটার থেকে যেকোনো সময় প্রবেশ করুন।',
    'por-1-f1': 'রিয়েল-টাইম উপস্থিতি ট্র্যাকিং', 'por-1-f2': 'পরীক্ষার ফলাফল ও গ্রেড কার্ড',
    'por-1-f3': 'ফি পরিশোধের ইতিহাস', 'por-1-f4': 'স্কুল নোটিশ ও সার্কুলার', 'por-1-f5': 'শিক্ষকের সাথে যোগাযোগ',
    'por-1-btn': 'অভিভাবক লগইন', 'por-2-title': 'শিক্ষার্থী পোর্টাল',
    'por-2-p': 'শিক্ষার্থীরা যেকোনো ডিভাইস থেকে হোমওয়ার্ক, ক্লাস নোট, পরীক্ষার সূচি ও ফলাফল দেখতে পারবে।',
    'por-2-f1': 'হোমওয়ার্ক ও অ্যাসাইনমেন্ট', 'por-2-f2': 'ক্লাস নোট ও রিসোর্স',
    'por-2-f3': 'পরীক্ষার সময়সূচি', 'por-2-f4': 'অনলাইন কুইজ ও অনুশীলন পরীক্ষা', 'por-2-f5': 'পাঠাগারের ই-বুক অ্যাক্সেস',
    'por-2-btn': 'শিক্ষার্থী লগইন', 'con-label': 'যোগাযোগ', 'con-title': 'আমরা আপনার কথা শুনতে চাই',
    'con-sub': 'আমাদের পরিদর্শন করুন, কল করুন বা ফর্ম পূরণ করুন — আমরা একটি কার্যদিবসের মধ্যে সাড়া দেব।',
    'con-addr-h': 'বিদ্যালয়ের ঠিকানা', 'con-phone-h': 'ফোন', 'con-email-h': 'ইমেইল', 'con-hours-h': 'অফিস সময়',
    'con-hours-body': 'রবিবার – বৃহস্পতিবার: সকাল ৮টা – বিকাল ৩টা<br>শুক্র – শনিবার: বন্ধ',
    'con-map': 'জোয়ার সাহারা, ঢাকা — এখানে গুগল ম্যাপ যুক্ত করুন',
    'con-form-title': 'বার্তা পাঠান', 'con-lbl-name': 'আপনার নাম', 'con-lbl-phone': 'ফোন',
    'con-lbl-email': 'ইমেইল ঠিকানা', 'con-lbl-subject': 'বিষয়', 'con-lbl-msg': 'বার্তা',
    'con-ph-name': 'পুরো নাম', 'con-ph-msg': 'আপনার বার্তা এখানে লিখুন...',
    'con-btn-send': 'বার্তা পাঠান',
    'con-sub-opt-1': 'বিষয় নির্বাচন করুন', 'con-sub-opt-2': 'ভর্তি সম্পর্কিত', 'con-sub-opt-3': 'ফি তথ্য',
    'con-sub-opt-4': 'একাডেমিক প্রশ্ন', 'con-sub-opt-5': 'পরিবহন তথ্য', 'con-sub-opt-6': 'অন্যান্য',
    'footer-school-name': 'নিউ লাইট হাই স্কুল',
    'footer-about': '১৯৮৩ সাল থেকে জোয়ার সাহারা, ঢাকায় উজ্জ্বল ভবিষ্যৎ গড়ছি। মানসম্পন্ন শিক্ষা, সুদৃঢ় মূল্যবোধ, যত্নশীল সমাজ।',
    'footer-quick-title': 'দ্রুত লিঙ্ক',
    'footer-q1': 'হোম', 'footer-q2': 'বিদ্যালয় পরিচিতি', 'footer-q3': 'একাডেমিক',
    'footer-q4': 'ভর্তি', 'footer-q5': 'ফলাফল', 'footer-q6': 'যোগাযোগ',
    'footer-school-title': 'বিদ্যালয়', 'footer-s1': 'শিক্ষকমণ্ডলী', 'footer-s2': 'সুযোগ-সুবিধা', 'footer-s3': 'গ্যালারি',
    'footer-s4': 'ইভেন্ট', 'footer-s5': 'পোর্টাল', 'footer-s6': 'কেন আমাদের বেছে নেবেন',
    'footer-con-title': 'যোগাযোগ', 'footer-office-label': 'অফিস সময়',
    'footer-office-body': 'রবি – বৃহস্পতি<br>সকাল ৮টা – বিকাল ৩টা',
    'footer-copy': '© ২০২৫ নিউ লাইট হাই স্কুল, জোয়ার সাহারা, ঢাকা। সর্বস্বত্ব সংরক্ষিত।',
    'toast-enquiry': '✅ আবেদন জমা হয়েছে! আমরা ২৪ ঘণ্টার মধ্যে যোগাযোগ করব।',
    'toast-contact': '✅ বার্তা পাঠানো হয়েছে! যোগাযোগ করার জন্য ধন্যবাদ।',
    'toast-parent-portal': 'অভিভাবক পোর্টাল শীঘ্রই আসছে! লগইন তথ্যের জন্য স্কুলে যোগাযোগ করুন।',
    'toast-student-portal': 'শিক্ষার্থী পোর্টাল শীঘ্রই আসছে! আপনার শ্রেণি শিক্ষককে জিজ্ঞাসা করুন।',
  }
};

let currentLang = 'en';

const pageBanglaTranslations = {
  'New Light High School': 'নিউ লাইট হাই স্কুল',
  'Est. 1983 · Joar Shahara, Dhaka': 'প্রতিষ্ঠিত ১৯৮৩ · জোয়ার সাহারা, ঢাকা',
  'Joar Shahara, Dhaka': 'জোয়ার সাহারা, ঢাকা',
  'Sun–Thu: 8AM – 2PM': 'রবি–বৃহস্পতি: সকাল ৮টা – দুপুর ২টা',
  'Home': 'হোম',
  'About': 'পরিচিতি',
  'Academics': 'শিক্ষা কার্যক্রম',
  'Admission': 'ভর্তি',
  'Faculty': 'শিক্ষকবৃন্দ',
  'Facilities': 'সুবিধাসমূহ',
  'Gallery': 'গ্যালারি',
  'Events': 'ইভেন্ট',
  'Results': 'ফলাফল',
  'Contact': 'যোগাযোগ',
  'Portals': 'পোর্টাল',
  'Apply Now': 'এখনই আবেদন করুন',
  'Admission Open 2025–26': '২০২৫–২৬ সেশনে ভর্তি চলছে',
  'Where Every Child': 'যেখানে প্রতিটি শিশু',
  'Finds Their Light': 'নিজের আলো খুঁজে পায়',
  'Over 40 years of nurturing young minds with quality education, strong values, and a caring environment that prepares students for tomorrow\'s world.': '৪০ বছরেরও বেশি সময় ধরে মানসম্মত শিক্ষা, দৃঢ় মূল্যবোধ এবং যত্নশীল পরিবেশের মাধ্যমে শিক্ষার্থীদের আগামীর জন্য প্রস্তুত করছি।',
  'Apply for Admission': 'ভর্তির জন্য আবেদন করুন',
  'Learn More': 'আরও জানুন',
  'Excellence in Education': 'শিক্ষায় উৎকর্ষ',
  'Smart Classrooms,': 'স্মার্ট ক্লাসরুম,',
  'Brilliant Futures': 'উজ্জ্বল ভবিষ্যৎ',
  'Our digital-enabled classrooms blend modern technology with experienced teaching to create an inspiring learning experience every single day.': 'আমাদের ডিজিটাল ক্লাসরুম আধুনিক প্রযুক্তি ও অভিজ্ঞ শিক্ষাদানকে একত্র করে প্রতিদিন অনুপ্রেরণামূলক শেখার অভিজ্ঞতা তৈরি করে।',
  'Explore Academics': 'শিক্ষা কার্যক্রম দেখুন',
  'Our Facilities': 'আমাদের সুবিধাসমূহ',
  '700+ Happy Students': '৭০০+ আনন্দিত শিক্ষার্থী',
  'A Safe Place': 'নিরাপদ পরিবেশ',
  'to Grow & Thrive': 'বড় হওয়া ও বিকাশের জন্য',
  'A warm, secure campus where children develop confidence, discipline, and a lifelong love of learning — guided by our dedicated teachers every step of the way.': 'আমাদের নিবেদিত শিক্ষকদের সহায়তায় একটি উষ্ণ ও নিরাপদ ক্যাম্পাসে শিশুরা আত্মবিশ্বাস, শৃঙ্খলা এবং শেখার প্রতি ভালোবাসা গড়ে তোলে।',
  'Secure Your Seat': 'আপনার আসন নিশ্চিত করুন',
  'Meet Our Faculty': 'আমাদের শিক্ষকবৃন্দ',
  'Est. 1983': 'প্রতিষ্ঠিত ১৯৮৩',
  '40+ Years of Trust': '৪০+ বছরের আস্থা',
  '700+': '৭০০+',
  'Happy Students': 'আনন্দিত শিক্ষার্থী',
  '50+': '৫০+',
  'Expert Teachers': 'অভিজ্ঞ শিক্ষক',
  '95%': '৯৫%',
  'Pass Rate': 'পাসের হার',
  'Dhaka, Bangladesh': 'ঢাকা, বাংলাদেশ',
  'Notice': 'নোটিশ',
  'Admission Open for Class 1–9 for Session 2025–26': '২০২৫–২৬ সেশনে ১ম–৯ম শ্রেণিতে ভর্তি চলছে',
  'Annual Sports Day – June 15, 2025': 'বার্ষিক ক্রীড়া দিবস – ১৫ জুন, ২০২৫',
  'Half-Yearly Exam Schedule Published – See Notice Board': 'অর্ধবার্ষিক পরীক্ষার সময়সূচি প্রকাশিত – নোটিশ বোর্ড দেখুন',
  'Parent-Teacher Meeting – Every Last Saturday': 'অভিভাবক-শিক্ষক সভা – প্রতি মাসের শেষ শনিবার',
  'Science Fair Registration Open Until June 20': 'বিজ্ঞান মেলার নিবন্ধন ২০ জুন পর্যন্ত খোলা',
  'New Computer Lab Inaugurated – Fully Digital Learning': 'নতুন কম্পিউটার ল্যাব উদ্বোধন – সম্পূর্ণ ডিজিটাল শিক্ষা',
  'Why Parents Choose Us': 'অভিভাবকরা কেন আমাদের বেছে নেন',
  'The New Light Advantage': 'নিউ লাইটের বিশেষত্ব',
  'Compare us with any school in Dhaka — here\'s what makes us the right choice for your child\'s future.': 'ঢাকার যেকোনো স্কুলের সঙ্গে তুলনা করুন — আপনার সন্তানের ভবিষ্যতের জন্য আমাদের বিশেষ দিকগুলো দেখুন।',
  'Smart Classrooms': 'স্মার্ট ক্লাসরুম',
  'Interactive boards and digital tools make every lesson engaging and modern.': 'ইন্টারঅ্যাকটিভ বোর্ড ও ডিজিটাল টুল প্রতিটি পাঠকে আকর্ষণীয় ও আধুনিক করে।',
  'Experienced Teachers': 'অভিজ্ঞ শিক্ষক',
  'Our educators average 15+ years of teaching experience with subject-matter expertise.': 'আমাদের শিক্ষকদের গড়ে ১৫+ বছরের অভিজ্ঞতা এবং বিষয়ভিত্তিক দক্ষতা রয়েছে।',
  'Low Student-Teacher Ratio': 'কম শিক্ষার্থী-শিক্ষক অনুপাত',
  'Every student gets personal attention — small classes mean better results.': 'প্রতিটি শিক্ষার্থী ব্যক্তিগত মনোযোগ পায় — ছোট ক্লাস মানে ভালো ফলাফল।',
  'Digital Learning': 'ডিজিটাল শিক্ষা',
  'Blended learning with e-resources, online homework, and digital assessments.': 'ই-রিসোর্স, অনলাইন হোমওয়ার্ক ও ডিজিটাল মূল্যায়নের মাধ্যমে সমন্বিত শিক্ষা।',
  'Islamic & Moral Values': 'ইসলামিক ও নৈতিক মূল্যবোধ',
  'Character-building rooted in Islamic values and ethical education alongside academics.': 'শিক্ষার পাশাপাশি ইসলামিক মূল্যবোধ ও নৈতিক শিক্ষার মাধ্যমে চরিত্র গঠন।',
  'Safe & Secure Campus': 'নিরাপদ ক্যাম্পাস',
  'CCTV surveillance, trained security staff, and a fully gated safe environment.': 'সিসিটিভি, প্রশিক্ষিত নিরাপত্তাকর্মী এবং সম্পূর্ণ গেটেড নিরাপদ পরিবেশ।',
  'Science Laboratories': 'বিজ্ঞান ল্যাবরেটরি',
  'Fully-equipped Physics, Chemistry and Biology labs for hands-on science learning.': 'ব্যবহারিক বিজ্ঞান শিক্ষার জন্য পূর্ণাঙ্গ পদার্থ, রসায়ন ও জীববিজ্ঞান ল্যাব।',
  'Robotics & Coding Club': 'রোবটিক্স ও কোডিং ক্লাব',
  'Future-ready STEM programs including robotics kits and basic programming for all grades.': 'সব শ্রেণির জন্য রোবটিক্স কিট ও প্রাথমিক প্রোগ্রামিংসহ ভবিষ্যতমুখী STEM প্রোগ্রাম।',
  'Sports Facilities': 'ক্রীড়া সুবিধা',
  'Cricket, football, indoor games and annual sports events for holistic development.': 'সামগ্রিক বিকাশের জন্য ক্রিকেট, ফুটবল, ইনডোর গেমস ও বার্ষিক ক্রীড়া আয়োজন।',
  'Transport Service': 'পরিবহন সেবা',
  'Safe, GPS-tracked school buses covering major areas of Dhaka city.': 'ঢাকা শহরের প্রধান এলাকায় নিরাপদ GPS-ট্র্যাকড স্কুল বাস।',
  'Rich Library': 'সমৃদ্ধ লাইব্রেরি',
  'Thousands of books, educational magazines, and a quiet study environment for all students.': 'হাজারো বই, শিক্ষামূলক ম্যাগাজিন এবং শান্ত পড়াশোনার পরিবেশ।',
  'Health & Wellness': 'স্বাস্থ্য ও সুস্থতা',
  'On-campus first aid, regular health check-ups and a clean, hygienic canteen.': 'ক্যাম্পাসে প্রাথমিক চিকিৎসা, নিয়মিত স্বাস্থ্য পরীক্ষা এবং পরিষ্কার ক্যান্টিন।',
  'About Our School': 'আমাদের স্কুল সম্পর্কে',
  'Building Tomorrow\'s Leaders Since 1983': '১৯৮৩ সাল থেকে আগামীর নেতা তৈরি করছি',
  'New Light High School has been a cornerstone of quality primary and elementary education in Joar Shahara, Dhaka for over four decades. We believe every child deserves a bright start — and we deliver it every day.': 'চার দশকেরও বেশি সময় ধরে নিউ লাইট হাই স্কুল জোয়ার সাহারা, ঢাকায় মানসম্মত প্রাথমিক ও মাধ্যমিক শিক্ষার নির্ভরযোগ্য প্রতিষ্ঠান। আমরা বিশ্বাস করি প্রতিটি শিশুর উজ্জ্বল শুরু প্রাপ্য।',
  'School Campus Photo': 'স্কুল ক্যাম্পাসের ছবি',
  'Replace with actual image': 'আসল ছবি দিয়ে পরিবর্তন করুন',
  'Years of': 'বছরের',
  'Excellence': 'উৎকর্ষ',
  'Students': 'শিক্ষার্থী',
  'Teachers': 'শিক্ষক',
  'Years': 'বছর',
  'Enroll Your Child': 'আপনার সন্তানকে ভর্তি করুন',
  'Contact Us': 'যোগাযোগ করুন',
  'A Curriculum Built for Excellence': 'উৎকর্ষের জন্য তৈরি পাঠ্যক্রম',
  'From foundational literacy to advanced science — we prepare every student to excel in board exams and beyond.': 'প্রাথমিক দক্ষতা থেকে উন্নত বিজ্ঞান পর্যন্ত — আমরা প্রতিটি শিক্ষার্থীকে বোর্ড পরীক্ষা ও ভবিষ্যতের জন্য প্রস্তুত করি।',
  'Pre-Primary (KG)': 'প্রাক-প্রাথমিক (কেজি)',
  'Primary (Class 1–5)': 'প্রাথমিক (১ম–৫ম)',
  'Junior Secondary (6–8)': 'জুনিয়র মাধ্যমিক (৬ষ্ঠ–৮ম)',
  'Secondary (9–10)': 'মাধ্যমিক (৯ম–১০ম)',
  'ICT & Technology': 'আইসিটি ও প্রযুক্তি',
  'Islamic & Moral Education': 'ইসলামিক ও নৈতিক শিক্ষা',
  'Admissions 2025–26': 'ভর্তি ২০২৫–২৬',
  'Simple Steps to Join Our Family': 'আমাদের পরিবারে যোগ দেওয়ার সহজ ধাপ',
  'Seats are limited. Secure your child\'s future today.': 'আসন সীমিত। আজই আপনার সন্তানের ভবিষ্যৎ নিশ্চিত করুন।',
  'Admission Process': 'ভর্তি প্রক্রিয়া',
  'Collect Application Form': 'আবেদন ফর্ম সংগ্রহ',
  'Submit Documents': 'ডকুমেন্ট জমা দিন',
  'Admission Test': 'ভর্তি পরীক্ষা',
  'Pay Fees & Confirm Seat': 'ফি দিয়ে আসন নিশ্চিত করুন',
  'Important Dates': 'গুরুত্বপূর্ণ তারিখ',
  'Enquiry Form': 'অনুসন্ধান ফর্ম',
  'Fill in your details and we\'ll contact you within 24 hours.': 'আপনার তথ্য দিন, আমরা ২৪ ঘণ্টার মধ্যে যোগাযোগ করব।',
  'Parent\'s Name': 'অভিভাবকের নাম',
  'Phone Number': 'ফোন নম্বর',
  'Student\'s Name': 'শিক্ষার্থীর নাম',
  'Applying for Class': 'যে শ্রেণিতে ভর্তি হতে চান',
  'Date of Birth': 'জন্ম তারিখ',
  'Email Address': 'ইমেইল ঠিকানা',
  'Submit Enquiry': 'অনুসন্ধান জমা দিন',
  'Your information is safe and will not be shared.': 'আপনার তথ্য নিরাপদ এবং শেয়ার করা হবে না।',
  'Our Faculty': 'আমাদের শিক্ষকবৃন্দ',
  'Meet Our Dedicated Teachers': 'আমাদের নিবেদিত শিক্ষকদের সঙ্গে পরিচিত হোন',
  'Experienced, qualified and passionate — our teachers are the heart of New Light High School.': 'অভিজ্ঞ, যোগ্য ও আন্তরিক — আমাদের শিক্ষকরাই নিউ লাইট হাই স্কুলের প্রাণ।',
  'View All Faculty': 'সব শিক্ষক দেখুন',
  'School Facilities': 'স্কুলের সুবিধাসমূহ',
  'Everything Your Child Needs to Thrive': 'আপনার সন্তানের বিকাশের জন্য প্রয়োজনীয় সবকিছু',
  'Modern facilities designed to support both academic excellence and personal growth.': 'শিক্ষাগত উৎকর্ষ ও ব্যক্তিগত বিকাশের সহায়ক আধুনিক সুবিধা।',
  'Life at New Light': 'নিউ লাইটের জীবন',
  'A glimpse into the vibrant, joyful school life we offer every day.': 'আমাদের প্রাণবন্ত ও আনন্দময় স্কুল জীবনের এক ঝলক।',
  'Upcoming Events & Activities': 'আসন্ন ইভেন্ট ও কার্যক্রম',
  'Stay updated with what\'s happening at New Light High School.': 'নিউ লাইট হাই স্কুলের সব খবর জানুন।',
  'Academic Results': 'একাডেমিক ফলাফল',
  'Our Students Achieve Excellence': 'আমাদের শিক্ষার্থীরা উৎকর্ষ অর্জন করে',
  'Consistent board exam results that speak for themselves — year after year.': 'বছরের পর বছর ধারাবাহিক বোর্ড পরীক্ষার ফলাফল আমাদের সাফল্যের প্রমাণ।',
  'Online Portals': 'অনলাইন পোর্টাল',
  'Stay Connected, Anytime': 'যেকোনো সময় সংযুক্ত থাকুন',
  'Access your child\'s progress, attendance, homework and notices — all in one place.': 'আপনার সন্তানের অগ্রগতি, উপস্থিতি, হোমওয়ার্ক ও নোটিশ — সব এক জায়গায় দেখুন।',
  'Parent Portal': 'অভিভাবক পোর্টাল',
  'Student Portal': 'শিক্ষার্থী পোর্টাল',
  'Parent Login': 'অভিভাবক লগইন',
  'Student Login': 'শিক্ষার্থী লগইন',
  'Send a Message': 'বার্তা পাঠান',
  'Your Name': 'আপনার নাম',
  'Phone': 'ফোন',
  'Subject': 'বিষয়',
  'Message': 'বার্তা',
  'Send Message': 'বার্তা পাঠান',
  'Quick Links': 'দ্রুত লিংক',
  'School': 'স্কুল',
  'Office Hours': 'অফিস সময়',
  'All rights reserved.': 'সর্বস্বত্ব সংরক্ষিত।',
  'Select Class': 'শ্রেণি নির্বাচন করুন',
  'Select Subject': 'বিষয় নির্বাচন করুন',
  'Admission Enquiry': 'ভর্তি সংক্রান্ত',
  'Fee Information': 'ফি তথ্য',
  'Academic Query': 'একাডেমিক প্রশ্ন',
  'Transport Info': 'পরিবহন তথ্য',
  'Other': 'অন্যান্য',
  'Your full name': 'আপনার পূর্ণ নাম',
  'Child\'s full name': 'শিশুর পূর্ণ নাম',
  'your@email.com': 'your@email.com',
  'Full name': 'পূর্ণ নাম',
  'Your message here...': 'আপনার বার্তা লিখুন...'
};

function rememberOriginalText(node, key, value) {
  if (!node.dataset[key]) node.dataset[key] = value;
}

function translateElementText(element, lang) {
  if (['SCRIPT', 'STYLE', 'NOSCRIPT'].includes(element.tagName)) return;

  element.childNodes.forEach(node => {
    if (node.nodeType !== Node.TEXT_NODE) return;

    const originalText = node._originalText || node.textContent;
    node._originalText = originalText;
    const cleanText = originalText.trim();

    if (!cleanText) return;

    if (lang === 'en') {
      node.textContent = originalText;
      return;
    }

    const translatedText = pageBanglaTranslations[cleanText];
    if (!translatedText) return;

    node.textContent = originalText.replace(cleanText, translatedText);
  });
}

function translateInputsAndOptions(lang) {
  document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(input => {
    rememberOriginalText(input, 'originalPlaceholder', input.placeholder);
    input.placeholder = lang === 'bn'
      ? pageBanglaTranslations[input.dataset.originalPlaceholder] || input.dataset.originalPlaceholder
      : input.dataset.originalPlaceholder;
  });

  document.querySelectorAll('option').forEach(option => {
    rememberOriginalText(option, 'originalText', option.textContent);
    option.textContent = lang === 'bn'
      ? pageBanglaTranslations[option.dataset.originalText] || option.dataset.originalText
      : option.dataset.originalText;
  });
}

function translateWholePage(lang) {
  document.querySelectorAll('body *').forEach(element => translateElementText(element, lang));
  translateInputsAndOptions(lang);
}

function applyTranslations(lang) {
  const t = translations[lang];
  currentLang = lang;

  document.getElementById('btnEn').classList.toggle('active', lang === 'en');
  document.getElementById('btnBn').classList.toggle('active', lang === 'bn');

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (!t[key]) return;
    const prop = el.getAttribute('data-i18n-prop') || 'textContent';
    if (prop === 'innerHTML') el.innerHTML = t[key];
    else if (prop === 'placeholder') el.placeholder = t[key];
    else if (prop === 'value') el.value = t[key];
    else el.textContent = t[key];
  });

  document.body.style.fontFamily = lang === 'bn'
    ? "'Hind Siliguri', 'SolaimanLipi', Arial, sans-serif"
    : "var(--font-body)";

  translateWholePage(lang);
  localStorage.setItem('siteLanguage', lang);

  document.querySelectorAll('[data-toast-key]').forEach(el => {
    const key = el.getAttribute('data-toast-key');
    if (t[key]) el.setAttribute('onclick', `showToast(${JSON.stringify(t[key])})`);
  });

  window._toastEnquiry = t['toast-enquiry'];
  window._toastContact = t['toast-contact'];
}

function setLang(lang) {
  applyTranslations(lang);
}

async function sendToBackend(url, data) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  const result = await response.json();

  if (!response.ok || !result.ok) {
    throw new Error(result.message || 'The server could not save this form.');
  }

  return result;
}

async function submitEnquiry() {
  const form = document.getElementById('admissionForm');
  const inputs = form.querySelectorAll('input');
  const classSelect = form.querySelector('select');

  try {
    await sendToBackend('/api/admission-enquiries', {
      parentName: inputs[0].value,
      phone: inputs[1].value,
      studentName: inputs[2].value,
      className: classSelect.value,
      dateOfBirth: inputs[3].value,
      email: inputs[4].value
    });

    inputs.forEach(input => input.value = '');
    classSelect.selectedIndex = 0;
    showToast(window._toastEnquiry || translations.en['toast-enquiry']);
  } catch (error) {
    showToast(error.message);
  }
}

async function submitContact() {
  const form = document.getElementById('contactForm');
  const inputs = form.querySelectorAll('input');
  const subjectSelect = form.querySelector('select');
  const messageBox = form.querySelector('textarea');

  try {
    await sendToBackend('/api/contact-messages', {
      name: inputs[0].value,
      phone: inputs[1].value,
      email: inputs[2].value,
      subject: subjectSelect.value,
      message: messageBox.value
    });

    inputs.forEach(input => input.value = '');
    subjectSelect.selectedIndex = 0;
    messageBox.value = '';
    showToast(window._toastContact || translations.en['toast-contact']);
  } catch (error) {
    showToast(error.message);
  }
}

const banglaFont = document.createElement('link');
banglaFont.rel = 'stylesheet';
banglaFont.href = 'https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap';
document.head.appendChild(banglaFont);

window._toastEnquiry = translations.en['toast-enquiry'];
window._toastContact = translations.en['toast-contact'];

applyTranslations(localStorage.getItem('siteLanguage') || 'en');
