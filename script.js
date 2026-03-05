const langData = {
    en: {
        'nav-about': 'About', 
        'nav-skills': 'Skills', 
        'nav-projects': 'Projects', 
        'nav-exp': 'Experience',
        'nav-contact': 'Contact',
        'hero-status': 'Informatics Student', 
        'btn-resume': 'Download CV',
        'hero-tagline': 'Informatics Student & Lifelong Learner. Passionate about architecting clean code and solving real-world puzzles through technology.',
        'title-skills': 'Technical Stack', 
        'title-projects': 'Featured Projects', 
        'title-exp': 'Experience & Education',
        'desc-project1': 'Created a digital scoring system for Pencak Silat competition. Optimized efficiency and saved budget by approximately IDR 10 Million.',
        'desc-project2': 'A property listing platform born from observing local needs. Designed to bridge the information gap between property owners and potential buyers.',
        'exp-nonit': 'Non-IT Professional Experience',
        'exp-it': 'IT Industry Experience',
        'exp-it-none': 'No experience yet.',
        'contact-title': 'Contact Me',
        'contact-desc': "I'm currently looking for new opportunities or collaborations. Whether you have a question or just want to say hi, my inbox is always open!"
    },
    id: {
        'nav-about': 'Tentang', 
        'nav-skills': 'Keahlian', 
        'nav-projects': 'Proyek', 
        'nav-exp': 'Pengalaman',
        'nav-contact': 'Kontak',
        'hero-status': 'Mahasiswa Informatika', 
        'btn-resume': 'Unduh CV',
        'hero-tagline': 'Mahasiswa Informatika & Pembelajar Seumur Hidup. Antusias dalam membangun kode yang bersih dan memecahkan teka-teki dunia nyata melalui teknologi.',
        'title-skills': 'Keahlian Teknis', 
        'title-projects': 'Proyek Unggulan', 
        'title-exp': 'Pengalaman & Pendidikan',
        'desc-project1': 'Membuat sistem penilaian digital untuk kejuaraan Pencak Silat. Mengoptimalkan waktu dan menghemat anggaran sekitar Rp 10 Juta.',
        'desc-project2': 'Platform pencatatan properti yang lahir dari pengamatan lingkungan sekitar. Dirancang untuk menjembatani kesenjangan informasi antara pemilik aset dan pembeli.',
        'exp-nonit': 'Pengalaman Profesional Non-IT',
        'exp-it': 'Pengalaman Industri IT',
        'exp-it-none': 'Belum ada.',
        'contact-title': 'Hubungi Saya',
        'contact-desc': "Saya sedang mencari peluang baru atau kolaborasi. Jika Anda memiliki pertanyaan atau sekadar ingin menyapa, kotak masuk saya selalu terbuka!"
    }
};

let currentLang = localStorage.getItem('lang') || 'en';
let currentTheme = localStorage.getItem('theme') || 'light';

const langToggle = document.getElementById('lang-toggle');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const html = document.documentElement;

function updateLanguage() {
    // Update Button Text
    langToggle.textContent = currentLang === 'en' ? 'EN | ID' : 'ID | EN';
    
    // Update Elements with data-key
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (langData[currentLang][key]) {
            el.textContent = langData[currentLang][key];
        }
    });

    // Update Specific IDs (Taglines & Descriptions)
    const heroTagline = document.getElementById('hero-tagline');
    const descProject1 = document.getElementById('desc-project1');
    const descProject2 = document.getElementById('desc-project2'); // Target project 2
    const contactDesc = document.querySelector('#contact p');
    const expItNone = document.querySelector('#experience .italic');

    if (heroTagline) heroTagline.textContent = langData[currentLang]['hero-tagline'];
    if (descProject1) descProject1.textContent = langData[currentLang]['desc-project1'];
    if (descProject2) descProject2.textContent = langData[currentLang]['desc-project2']; // Update project 2
    if (contactDesc) contactDesc.textContent = langData[currentLang]['contact-desc'];
    if (expItNone) expItNone.textContent = langData[currentLang]['exp-it-none'];

    localStorage.setItem('lang', currentLang);
}

function updateTheme() {
    if (currentTheme === 'dark') {
        html.classList.add('dark');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    } else {
        html.classList.remove('dark');
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    }
    localStorage.setItem('theme', currentTheme);
}

// Event Listeners
langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'id' : 'en';
    updateLanguage();
});

themeToggle.addEventListener('click', () => {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    updateTheme();
});

// Run Initial
updateLanguage();
updateTheme();