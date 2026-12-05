/* =========================
   TOAST NOTIFICATIONS
========================= */

function showToast(message, icon = "fa-solid fa-circle-check") {

    const stack = document.getElementById("toastStack");
    if (!stack) return;

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<i class="${icon}"></i><span>${message}</span>`;

    stack.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add("toast-show");
    });

    setTimeout(() => {
        toast.classList.remove("toast-show");
        toast.addEventListener("transitionend", () => toast.remove(), { once: true });
    }, 2800);

}


/* =========================
   I18N — TRANSLASI ID / ENGLISH
========================= */

const translations = {
    nav: {
        home: { id: "Beranda", en: "Home" },
        about: { id: "Tentang", en: "About" },
        skills: { id: "Keahlian", en: "Skills" },
        services: { id: "Jasa", en: "Services" },
        portfolio: { id: "Portofolio", en: "Portfolio" },
        contact: { id: "Kontak", en: "Contact" }
    },
    services: {
        eyebrow: { id: "JASA PEMBUATAN WEBSITE", en: "WEB DEVELOPMENT SERVICES" },
        heading: { id: "Wujudkan Website Impianmu", en: "Bring Your Dream Website to Life" },
        intro: {
            id: "Butuh website untuk usaha, acara, atau portofolio? Saya bantu dari ide, desain, sampai website siap online: rapi, responsif, dan nyaman dilihat di semua layar.",
            en: "Need a website for your business, event, or portfolio? I help from idea and design all the way to a live website: clean, responsive, and comfortable on every screen."
        },
        popular: { id: "TERPOPULER", en: "MOST POPULAR" },
        priceLabel: { id: "HARGA", en: "PRICE" },
        priceVal: { id: "Diskusi dulu", en: "Let's discuss" },
        order: { id: "Pesan", en: "Order" },
        c1Title: { id: "Landing Page", en: "Landing Page" },
        c1Desc: { id: "Satu halaman yang fokus menyampaikan satu tujuan: promosi produk, acara, atau jasa.", en: "A single page focused on one goal: promoting a product, an event, or a service." },
        c1F1: { id: "Desain responsif di semua layar", en: "Responsive design on every screen" },
        c1F2: { id: "Animasi halus & tombol aksi yang jelas", en: "Smooth animation & clear call-to-action" },
        c1F3: { id: "Terhubung langsung ke WhatsApp", en: "Connected straight to WhatsApp" },
        c2Title: { id: "Website Bisnis", en: "Business Website" },
        c2Desc: { id: "Website beberapa halaman untuk memperkenalkan usaha, layanan, dan kontak dengan tampilan profesional.", en: "A multi-page website that introduces your business, services, and contact with a professional look." },
        c2F1: { id: "Beranda, tentang, layanan, dan kontak", en: "Home, about, services, and contact" },
        c2F2: { id: "Galeri produk atau hasil kerja", en: "Gallery of products or work" },
        c2F3: { id: "Pengaturan dasar agar mudah ditemukan", en: "Basic setup so it is easy to find" },
        c3Title: { id: "Portofolio & Personal Brand", en: "Portfolio & Personal Brand" },
        c3Desc: { id: "Tampilkan karya dan profilmu dengan gaya yang unik, seperti website yang sedang kamu lihat ini.", en: "Showcase your work and profile with a unique style, just like the website you are viewing now." },
        c3F1: { id: "Desain khas sesuai karaktermu", en: "A distinct design that fits you" },
        c3F2: { id: "Galeri karya dengan tampilan layar penuh", en: "Work gallery with a full-screen viewer" },
        c3F3: { id: "Dua bahasa: Indonesia & Inggris", en: "Two languages: Indonesian & English" },
        c4Title: { id: "Redesign & Perbaikan", en: "Redesign & Fixes" },
        c4Desc: { id: "Website lama terasa kaku atau bermasalah? Saya rapikan tampilannya, perbaiki error, dan buat lebih cepat.", en: "Is your old website stiff or broken? I tidy up the look, fix errors, and make it faster." },
        c4F1: { id: "Tampilan baru yang lebih modern", en: "A fresher, more modern look" },
        c4F2: { id: "Perbaikan error & kecepatan akses", en: "Error fixes & faster loading" },
        c4F3: { id: "Tambahan fitur sesuai kebutuhan", en: "Extra features as you need them" },
        p1Title: { id: "Responsif", en: "Responsive" },
        p1Desc: { id: "Rapi di HP, tablet, dan laptop", en: "Neat on phone, tablet, and laptop" },
        p2Title: { id: "Cepat & ringan", en: "Fast & light" },
        p2Desc: { id: "Kode bersih supaya cepat dibuka", en: "Clean code so it opens quickly" },
        p3Title: { id: "Desain modern", en: "Modern design" },
        p3Desc: { id: "Tampilan segar dengan animasi halus", en: "Fresh look with smooth animation" },
        p4Title: { id: "Komunikatif", en: "Communicative" },
        p4Desc: { id: "Kamu selalu tahu progres pengerjaan", en: "You always know the progress" },
        ctaTitle: { id: "Punya ide website? Ayo diskusi dulu.", en: "Got a website idea? Let's talk first." },
        ctaText: { id: "Ceritakan kebutuhanmu, nanti saya bantu pilih solusi yang paling pas.", en: "Tell me what you need and I will help pick the best fit." },
        ctaBtn: { id: "Chat via WhatsApp", en: "Chat on WhatsApp" },
        ctaBtn2: { id: "Lihat portofolio", en: "View portfolio" }
    },
    hero: {
        bgText: { id: "Portofolio Saya", en: "MY PORTFOLIO" },
        greeting: { id: "Halo, saya", en: "Hello, I'm" },
        eyebrowLeft: { id: "SELAMAT DATANG", en: "WELCOME" },
        bioLeft: {
            id: "Halo semuanya, selamat datang di portofolio saya. Di sini Anda dapat melihat hasil karya dan proyek yang telah saya buat.",
            en: "Hello everyone, welcome to my portfolio. Here you can see the works and projects I have created."
        },
        eyebrowRight: { id: "PERKENALAN", en: "INTRODUCTION" },
        bioRight: {
            id: "Perkenalkan, nama saya Hutama Bagas Aldhisa, siswa SMK jurusan Teknik Komputer Jaringan. Saya berharap bidang yang saya tekuni dapat terus berkembang dan bermanfaat.",
            en: "My name is Hutama Bagas Aldhisa, a vocational high school student majoring in Computer and Network Engineering. I hope the field I pursue continues to grow and proves useful."
        },
        scrollDown: { id: "GULIR KE BAWAH", en: "SCROLL DOWN" }
    },
    about: {
        label: { id: "TENTANG SAYA", en: "ABOUT ME" },
        heading: { id: "TENTANG SAYA", en: "ABOUT ME" },
        description: {
            id: "Saya adalah pribadi yang ingin terus belajar hal-hal berguna dan bermanfaat bagi banyak orang. Saya juga memiliki kemampuan dasar dalam menggambar (masih sebatas menggambar ulang) dan coding. Saya berharap dapat lebih disiplin, meskipun terkadang masih suka menunda.",
            en: "I am someone who wants to keep learning things that are useful and beneficial to many people. I also have basic skills in drawing (still limited to redrawing) and coding. I hope to become more disciplined, although I sometimes still procrastinate."
        },
        button: { id: "HUBUNGI SAYA", en: "CONTACT ME" },
        stat1: { id: "Teknologi Web", en: "Web Technologies" },
        stat2: { id: "Karya Gambar", en: "Drawings" }
    },
    skills: {
        eyebrow: { id: "KEAHLIAN & PROSES", en: "SKILLS & PROCESS" },
        heading: { id: "Dari Ide hingga Hasil", en: "From Idea to Result" },
        intro: {
            id: "Setiap proyek dikerjakan secara bertahap, mulai dari memahami kebutuhan hingga menghasilkan karya yang dapat digunakan.",
            en: "Every project is built step by step, from understanding the requirements to delivering something usable."
        },
        toolsLabel: { id: "KEAHLIAN YANG SAYA KUASAI", en: "SKILLS I HAVE" },
        tool1: { id: "HTML", en: "HTML" },
        tool2: { id: "CSS", en: "CSS" },
        tool3: { id: "JavaScript", en: "JavaScript" },
        tool4: { id: "PHP", en: "PHP" },
        tool5: { id: "Menggambar", en: "Drawing" },
        process1Title: { id: "Analisis Kebutuhan", en: "Requirements" },
        process1Desc: { id: "Memahami tujuan dan kebutuhan proyek sebelum mulai mengerjakan.", en: "Understanding the project's goals and needs before starting." },
        process2Title: { id: "Perancangan", en: "Design" },
        process2Desc: { id: "Menyusun struktur, tampilan, dan alur kerja secara terencana.", en: "Planning the structure, layout, and workflow." },
        process3Title: { id: "Pengembangan", en: "Development" },
        process3Desc: { id: "Menuliskan kode menggunakan HTML, CSS, JavaScript, dan PHP.", en: "Writing the code with HTML, CSS, JavaScript, and PHP." },
        process4Title: { id: "Pengujian", en: "Testing" },
        process4Desc: { id: "Memeriksa dan memperbaiki hasil agar berfungsi dengan baik.", en: "Checking and fixing the result so it works properly." }
    },
    portfolio: {
        eyebrow: { id: "PROYEK & KARYA", en: "PROJECTS & WORKS" },
        heading: { id: "Portofolio", en: "Portfolio" },
        smallText: { id: "Pilih karya lalu klik gambar untuk melihat detailnya.", en: "Pick a work and click the image to see its details." },
        clickExplore: { id: "Lihat detail", en: "View details" },
        viewSlider: { id: "Slider", en: "Slider" },
        viewGrid: { id: "Grid", en: "Grid" }
    },
    detail: {
        backBtn: { id: "Kembali ke Portofolio", en: "Back to Portfolio" },
        eyebrow: { id: "DETAIL KARYA", en: "WORK DETAIL" },
        messageFromArtTitle: { id: "CATATAN KARYA", en: "WORK NOTES" },
        ratingBoxTitle: { id: "BERI PENILAIAN", en: "RATE THIS WORK" },
        noRating: { id: "Belum ada penilaian", en: "No rating yet" },
        portfolioMessageLabel: { id: "Komentar atau masukan", en: "Comments or feedback" },
        commentPlaceholder: { id: "Tulis komentar atau masukan Anda...", en: "Write your comments or feedback..." },
        sendWhatsapp: { id: "Kirim via WhatsApp", en: "Send via WhatsApp" },
        sendEmail: { id: "Kirim via Gmail", en: "Send via Gmail" }
    },
    float: {
        whatsapp: { id: "Hubungi via WhatsApp", en: "Chat on WhatsApp" },
        top: { id: "Kembali ke atas", en: "Back to top" }
    },
    contactHeading: {
        part1: { id: "Mari berdiskusi", en: "Let's talk" },
        part2: { id: "dan bekerja sama.", en: "and collaborate." }
    },
    contact: {
        smallText1: { id: "KONTAK", en: "CONTACT" },
        smallText2: { id: "TERBUKA UNTUK KOLABORASI", en: "OPEN TO COLLABORATION" },
        label: { id: "PUNYA PERTANYAAN ATAU PROYEK?", en: "HAVE A QUESTION OR A PROJECT?" },
        description: { id: "Silakan isi formulir di bawah ini atau hubungi saya langsung melalui email.", en: "Please fill in the form below or contact me directly by email." },
        nameLabel: { id: "NAMA", en: "NAME" },
        emailLabel: { id: "EMAIL", en: "EMAIL" },
        messageLabel: { id: "PESAN", en: "MESSAGE" },
        namePlaceholder: { id: "Nama lengkap Anda", en: "Your full name" },
        emailPlaceholder: { id: "anda@email.com", en: "you@email.com" },
        messagePlaceholder: { id: "Tuliskan pesan atau kebutuhan proyek Anda...", en: "Write your message or project needs..." },
        sendButton: { id: "KIRIM PESAN", en: "SEND MESSAGE" }
    },
    footerHeading: {
        part1: { id: "Terima kasih", en: "Thank you" },
        part2: { id: "telah berkunjung.", en: "for visiting." }
    },
    footer: {
        brandLabel: { id: "PORTOFOLIO HUTAMA BAGAS", en: "HUTAMA BAGAS PORTFOLIO" },
        findMeOnline: { id: "TEMUKAN SAYA DI", en: "FIND ME ONLINE" },
        backToTop: { id: "KEMBALI KE ATAS ↑", en: "BACK TO TOP ↑" }
    },
    rating: {
        r1: { id: "1 / 5 — Perlu ditingkatkan", en: "1 / 5 — Needs improvement" },
        r2: { id: "2 / 5 — Cukup", en: "2 / 5 — Fair" },
        r3: { id: "3 / 5 — Baik", en: "3 / 5 — Good" },
        r4: { id: "4 / 5 — Sangat baik", en: "4 / 5 — Very good" },
        r5: { id: "5 / 5 — Istimewa", en: "5 / 5 — Excellent" }
    },
    alert: { pickRating: { id: "Pilih penilaian terlebih dahulu", en: "Please pick a rating first" } },
    toast: {
        whatsappOpened: { id: "Membuka WhatsApp…", en: "Opening WhatsApp…" },
        emailOpened: { id: "Membuka Gmail…", en: "Opening Gmail…" },
        formOpened: { id: "Membuka Gmail — periksa tab baru.", en: "Opening Gmail — check the new tab." }
    },
    whatsapp: {
        greeting: { id: "Halo Bagas,", en: "Hello Bagas," },
        sawArt: { id: "Saya telah melihat karya:", en: "I have viewed the work:" },
        myRating: { id: "Penilaian saya:", en: "My rating:" },
        message: { id: "Komentar:", en: "Comments:" }
    },
    email: {
        greeting: { id: "Halo Bagas,", en: "Hello Bagas," },
        gaveRating: { id: "Saya memberikan penilaian untuk karya:", en: "I am giving a rating for the work:" },
        ratingLabel: { id: "Penilaian:", en: "Rating:" },
        message: { id: "Komentar:", en: "Comments:" },
        sentFrom: { id: "Dikirim dari website portofolio.", en: "Sent from the portfolio website." },
        subjectPrefix: { id: "Penilaian Portofolio -", en: "Portfolio Rating -" }
    }
};

let currentLang = localStorage.getItem("site-lang") === "en" ? "en" : "id";

function t(key) {

    const parts = key.split(".");

    let node = translations;

    for (const part of parts) {

        if (!node) return "";

        node = node[part];

    }

    return node ? node[currentLang] : "";

}

function applyStaticTranslations() {

    document.querySelectorAll("[data-i18n]").forEach((el) => {

        el.textContent = t(el.getAttribute("data-i18n"));

    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {

        el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));

    });

    const contactHeading = document.querySelector(".contact-content h2");

    if (contactHeading) {

        contactHeading.innerHTML =
            `${t("contactHeading.part1")}\n            <span>${t("contactHeading.part2")}</span>`;

    }

    renderMarqueeText();

    document.documentElement.lang = currentLang;

}

/* wide sideways-scrolling banner text behind the hero photo —
   just needs every duplicated item updated to the current language */
function renderMarqueeText() {

    const phrase = t("hero.bgText");

    document.querySelectorAll("[data-marquee-text]").forEach((el) => {

        el.textContent = phrase;

    });

}

function setLanguage(lang) {

    currentLang = lang;

    localStorage.setItem("site-lang", lang);

    applyStaticTranslations();

    renderFooterHeading();

    refreshProjectTexts();

    refreshDetailIfOpen();

    document.querySelectorAll(".lang-btn").forEach((btn) => {

        btn.classList.toggle("active", btn.dataset.lang === lang);

    });

    const langSwitch = document.getElementById("langSwitch");

    if (langSwitch) langSwitch.setAttribute("data-active", lang);

}

document.querySelectorAll(".lang-btn").forEach((btn) => {

    btn.addEventListener("click", () => {

        if (btn.dataset.lang !== currentLang) switchLanguageAnimated(btn.dataset.lang);

    });

});

/* =========================
   ABOUT ICON SCROLL ANIMATION
========================= */

const aboutSection = document.querySelector(".about-section");

const aboutObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show-icons");

            }

        });
    },
    {
        threshold: 0.35
    }
);

aboutObserver.observe(aboutSection);
/* =========================
   FOOTER "THANKS FOR SCROLLING" LETTER ANIMATION
   (renderFooterHeading dipanggil ulang tiap ganti bahasa)
========================= */

function renderFooterHeading() {

    const heading = document.querySelector(".footer-brand h2");

    if (!heading) return;

    heading.innerHTML =
        `${t("footerHeading.part1")}<span>${t("footerHeading.part2")}<svg class="footer-squiggle" viewBox="0 0 240 24" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 16 Q 20 4, 38 16 T 74 16 T 110 16 T 146 16 T 182 16 T 218 16" /></svg></span>`;

    // Pecah teks bagian pertama jadi huruf per huruf (tidak menyentuh <span>...</span>)
    const nodesToWrap = Array.from(heading.childNodes).filter(
        (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim().length
    );

    let letterIndex = 0;

    nodesToWrap.forEach((textNode) => {

        const fragment = document.createDocumentFragment();

        const cleanText = textNode.textContent.trim().replace(/\s+/g, " ");

        [...cleanText].forEach((char) => {

            const letterSpan = document.createElement("span");

            letterSpan.className = "ltr";
            letterSpan.style.setProperty("--i", letterIndex);
            letterSpan.textContent = char === " " ? "\u00A0" : char;

            fragment.appendChild(letterSpan);

            letterIndex++;

        });

        textNode.parentNode.replaceChild(fragment, textNode);

    });

}

renderFooterHeading();

const footerHeadingEl = document.querySelector(".footer-brand h2");

if (footerHeadingEl) {

    const footerTextObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("thanks-animate");

                    footerTextObserver.unobserve(entry.target);

                }

            });
        },
        {
            threshold: 0.4
        }
    );

    footerTextObserver.observe(footerHeadingEl);

}
/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const revealElements = document.querySelectorAll(
    ".section-header, .portfolio-item, .projects-intro, .project-item, .contact-content, .footer-brand, .footer-social, .tools-block, .process-step, .about-center, .testimonial-card"
);

const revealObserver = new IntersectionObserver(
    (entries) => {

        // urutkan dulu berdasarkan posisi di layar biar cascade-nya
        // selalu jalan dari atas ke bawah, bukan acak sesuai urutan observer
        const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        visible.forEach((entry, i) => {

            entry.target.style.setProperty("--reveal-i", i);
            entry.target.classList.add("show");

            revealObserver.unobserve(entry.target);

        });
    },
    {
        threshold: 0.15,
        rootMargin: "0px 0px -8% 0px"
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});
/* =========================
   CONTACT FORM -> MAILTO
========================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const name = document.getElementById("cf-name").value.trim();
        const email = document.getElementById("cf-email").value.trim();
        const message = document.getElementById("cf-message").value.trim();

        const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);

        const body = encodeURIComponent(
            `${message}\n\n— ${name} (${email})`
        );

        window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=tamawkwk22@gmail.com&su=${subject}&body=${body}`, "_blank");

        showToast(t("toast.formOpened"), "fa-solid fa-paper-plane");

        contactForm.reset();

    });

}
/* ======================
   KATEGORI MENU PORTOFOLIO
====================== */

const categories = [
    { key: "all",      icon: "fa-border-all", id: "Semua",          en: "All" },
    { key: "manga",    icon: "fa-pen-nib",    id: "Sketsa & Manga", en: "Sketch & Manga" },
    { key: "portrait", icon: "fa-user-pen",   id: "Potret",         en: "Portraits" },
    { key: "horror",   icon: "fa-skull",      id: "Badut & Horor",  en: "Clowns & Horror" },
    { key: "poster",   icon: "fa-palette",    id: "Desain Poster",  en: "Poster Design" },
    { key: "web",      icon: "fa-code",       id: "Proyek Web",     en: "Web Projects" },
    { key: "cert",     icon: "fa-award",      id: "Sertifikat",     en: "Certificates" }
];

/* semua karya (master list). `projects` di bawah = hasil filter kategori yang sedang aktif */
const allProjects = [

    /* ---------- SKETSA & MANGA ---------- */
    { category: "manga", image: "gambar2.jpg",
      id: { name: "Halaman Manga Tinta", description: "Halaman komik hitam-putih dengan pena tinta: tokoh berponi tebal di panel besar, gadis menangis dengan jepit kelinci, dan balon dialog tentang kata-kata \"hidup dengan baik\". Difoto di atas tumpukan panel tinta lainnya.", message: "Cerita disampaikan lewat tatapan mata dan arsiran tinta, bukan penjelasan panjang." },
      en: { name: "Ink Manga Page", description: "A black-and-white ink comic page: a character with heavy bangs in the large panel, a crying girl with a bunny hair clip, and speech bubbles about the words \"live properly\". Photographed on top of a pile of other ink panels.", message: "The story is told through gazes and ink hatching, not long explanations." } },
    { category: "manga", image: "gbr6.jpeg",
      id: { name: "Karakter Rambut Runcing", description: "Ilustrasi karakter bergaya anime dengan rambut runcing tegak, alis tebal, tatapan tajam, serta tetesan keringat dan cipratan tinta, digambar dengan pulpen biru di buku sketsa spiral.", message: "Pulpen biasa pun bisa menghasilkan kesan tegang kalau tekanan garis dan arsirannya diatur." },
      en: { name: "Spiky-Haired Character", description: "An anime-style character illustration with upright spiky hair, thick brows, a sharp stare, sweat drops, and ink splatters, drawn with a blue ballpoint pen in a spiral sketchbook.", message: "Even an ordinary pen can create tension when line pressure and hatching are controlled." } },

    /* ---------- POTRET ---------- */
    { category: "portrait", image: "GBR2.jpeg",
      id: { name: "Potret Pulpen Biru", description: "Potret seorang pria berkumis panjang melengkung dengan mata melebar dan setelan gelap, dikerjakan sepenuhnya dengan pulpen biru lewat arsiran silang yang rapat.", message: "Arsiran berlapis membuat satu warna tinta bisa menghasilkan gelap, terang, dan volume wajah." },
      en: { name: "Blue Ballpoint Portrait", description: "A portrait of a man with a long curled mustache, wide eyes, and a dark suit, drawn entirely in blue ballpoint pen with dense cross-hatching.", message: "Layered hatching lets a single ink color produce dark, light, and facial volume." } },
    { category: "portrait", image: "GBR3.jpeg",
      id: { name: "Potret Gaya Scribble", description: "Potret pria yang mendongak dengan mata terpejam dan mulut sedikit terbuka. Tekstur kulit dibangun dari garis kusut berlapis, sedangkan rambut dan jasnya diisi hitam pekat.", message: "Garis kusut yang ditumpuk bisa menggantikan arsiran biasa dan memberi tekstur yang hidup." },
      en: { name: "Scribble-Style Portrait", description: "A portrait of a man tilting his head back with closed eyes and a slightly open mouth. The skin texture is built from layered tangled lines, while the hair and suit are filled in solid black.", message: "Stacked tangled lines can replace regular hatching and give a lively texture." } },
    { category: "portrait", image: "gbr4.jpeg",
      id: { name: "Potret Tinta Kontras Tinggi", description: "Potret hitam-putih seorang pria dengan mata terbelalak dan mulut terbuka lebar, dibuat dengan tinta kontras tinggi dan bintik-bintik pena untuk tekstur kulit.", message: "Hanya hitam dan putih, jadi tiap bentuk bayangan harus dipilih dengan hati-hati." },
      en: { name: "High-Contrast Ink Portrait", description: "A black-and-white portrait of a man with wide eyes and a wide-open mouth, made with high-contrast ink and pen stippling for skin texture.", message: "With only black and white, every shadow shape has to be chosen carefully." } },

    /* ---------- BADUT & HOROR ---------- */
    { category: "horror", image: "gbr5.jpeg",
      id: { name: "Badut Pensil Warna", description: "Gambar close-up badut menyeramkan dengan hidung merah besar, gigi taring tajam, dan wajah putih bergradasi biru. Dibuat dengan pensil warna dan bertanda tanggal 31 Oktober 2026 (Halloween).", message: "Merah, biru, dan hitam yang saling berlawanan dipakai supaya wajah terlihat mengancam." },
      en: { name: "Colored Pencil Clown", description: "A close-up drawing of a menacing clown with a big red nose, sharp fangs, and a white face shaded with blue. Made with colored pencils and dated 31 October 2026 (Halloween).", message: "Contrasting reds, blues, and blacks are used to make the face look threatening." } },
    { category: "horror", image: "GBR1.jpeg",
      id: { name: "Badut Murung", description: "Sketsa badut bertopi runcing tampak samping dengan hidung bulat, mata cekung, dan ekspresi sedih, dikerjakan dengan Snowman Drawing Pen 0.4 memakai titik-titik dan arsiran. Bertanggal Sabtu, 14 November 2026.", message: "Teknik titik (stippling) membuat bayangan terasa halus tanpa perlu menghitamkan seluruh area." },
      en: { name: "Sorrowful Clown", description: "A side-view sketch of a clown in a pointed cap with a round nose, hollow eyes, and a sad expression, made with a Snowman Drawing Pen 0.4 using stippling and hatching. Dated Saturday, 14 November 2026.", message: "Stippling makes shadows feel soft without blackening the whole area." } },

    /* ---------- DESAIN POSTER ---------- */
    { category: "poster", image: "DESIGN.jpeg",
      id: { name: "Poster Hari Guru", description: "Poster ucapan \"Happy Teachers Day\" 25 November 2026 dengan bingkai emas berornamen, foto polaroid kegiatan bersama, dan latar rak buku buram dengan kertas beterbangan.", message: "Bingkai emas dan foto polaroid yang bertumpuk memberi kesan kenangan yang dipajang." },
      en: { name: "Teachers Day Poster", description: "A \"Happy Teachers Day\" greeting poster for 25 November 2026 with an ornate golden frame, a polaroid photo of a group event, and a blurred bookshelf background with flying papers.", message: "The overlapping golden frame and polaroid photo give the feel of a displayed memory." } },
    { category: "poster", image: "design5.jpg",
      id: { name: "Poster Porsche 718 Cayman", description: "Desain poster mobil dengan teks besar \"PORSCHE CAYMAN\" yang menumpuk di belakang mobil biru, lengkap dengan efek blur gerak pada latar.", message: "Teks besar di belakang objek memberi kesan kedalaman pada desain." },
      en: { name: "Porsche 718 Cayman Poster", description: "A car poster design with large \"PORSCHE CAYMAN\" text layered behind a blue car, with a motion-blur background.", message: "Large text behind the subject adds a sense of depth to the design." } },
    { category: "poster", image: "designbagas2.jpeg",
      id: { name: "Poster Islami \"Ingatlah\"", description: "Poster bertema Islami dengan nuansa hijau, menampilkan menara masjid, kaligrafi, dan kutipan QS. Al-Anfal ayat 30 beserta terjemahannya.", message: "Pemilihan warna hijau dan tipografi tebal dipakai agar pesan ayat mudah terbaca." },
      en: { name: "Islamic Poster \"Remember\"", description: "A green-toned Islamic poster featuring mosque minarets, calligraphy, and a quote of QS. Al-Anfal verse 30 with its translation.", message: "Green tones and bold typography keep the message of the verse easy to read." } },
    { category: "poster", image: "designbagas3.jpeg",
      id: { name: "Poster Idul Adha", description: "Poster ucapan \"Happy Eid al Adha Mubarak 1447H / 2026M\" dengan siluet masjid dan ilustrasi sapi serta kambing bergaya pixel art di atas padang rumput.", message: "Gaya pixel art dipadukan dengan latar hangat agar poster terasa ceria." },
      en: { name: "Eid al-Adha Poster", description: "A \"Happy Eid al Adha Mubarak 1447H / 2026M\" greeting poster with mosque silhouettes and pixel-art cow and goat illustrations on a grassy field.", message: "Pixel art paired with a warm backdrop makes the poster feel cheerful." } },

    /* ---------- PROYEK WEB ---------- */
    { category: "web", image: "web5.png",
      id: { name: "Game Kucing Pelari", description: "Game 2D berbasis web: kucing berlari, melompat dua kali, dan meluncur menghindari rintangan sambil mengumpulkan koin, lengkap dengan cuaca, nyawa, dan skor terbaik.", message: "Membuat game sederhana melatih logika JavaScript, mulai dari gerak hingga deteksi tabrakan." },
      en: { name: "Cat Runner Game", description: "A 2D web game: a cat runs, double-jumps, and slides past obstacles while collecting coins, with weather, lives, and a best score.", message: "Building a simple game trains JavaScript logic, from movement to collision detection." } },
    { category: "web", image: "web4.png",
      id: { name: "Website Portofolio Seni", description: "Website portofolio bertema gelap \"Sketch & Soul Art\" dengan latar bintang, tipografi serif elegan, menu galeri, proses, skill, dan kontak.", message: "Tema gelap dengan aksen biru dipilih agar karya gambar terasa lebih menonjol." },
      en: { name: "Art Portfolio Website", description: "A dark-themed \"Sketch & Soul Art\" portfolio website with a starry background, elegant serif typography, and gallery, process, skills, and contact menus.", message: "A dark theme with blue accents makes the artworks stand out more." } },
    { category: "web", image: "web3.png",
      id: { name: "Website Fan Page JKT48", description: "Halaman penggemar JKT48 dengan menu Main, Discography, Videos, dan Follow, menampilkan logo grup, cover diskografi, dan video.", message: "Proyek ini melatih penataan konten dan navigasi halaman dengan HTML dan CSS." },
      en: { name: "JKT48 Fan Page Website", description: "A JKT48 fan page with Main, Discography, Videos, and Follow menus, showing the group logo, discography covers, and videos.", message: "This project trains content layout and page navigation with HTML and CSS." } },

    /* ---------- SERTIFIKAT ---------- */
    { category: "cert", image: "sesrti1.jpeg",
      id: { name: "Pelatihan Korps Kadet RI 2025", description: "Sertifikat dari Kementerian Pertahanan RI (BPSDM Pertahanan) atas keikutsertaan dalam Pelatihan Korps Kadet Republik Indonesia di Gn. Salak Kopassus, 19–21 September 2025.", message: "Pengalaman yang melatih kedisiplinan dan kerja sama." },
      en: { name: "Indonesian Cadet Corps Training 2025", description: "A certificate from the Indonesian Ministry of Defense (Defense HR Development Agency) for taking part in the Indonesian Cadet Corps Training at Gn. Salak Kopassus, 19–21 September 2025.", message: "An experience that trained discipline and teamwork." } },
    { category: "cert", image: "serti.jpeg",
      id: { name: "Jaringan Komputer Dasar", description: "Sertifikat kelulusan kursus online \"Jaringan Komputer Dasar\" dari ID-Networkers (IDN.ID), dapat diverifikasi melalui lms.idn.id.", message: "Dasar jaringan penting untuk jurusan Teknik Komputer Jaringan." },
      en: { name: "Basic Computer Networking", description: "A certificate of completion for the online course \"Basic Computer Networking\" from ID-Networkers (IDN.ID), verifiable via lms.idn.id.", message: "Networking fundamentals matter for a Computer & Network Engineering major." } },
    { category: "cert", image: "serti2.jpeg",
      id: { name: "Junior Business Competition", description: "Sertifikat penghargaan sebagai peserta Junior Business Competition (Business Plan Competition) yang diselenggarakan oleh SMK Fornus.", message: "Belajar menyusun rencana bisnis dan mempresentasikan ide." },
      en: { name: "Junior Business Competition", description: "A certificate of appreciation as a participant in the Junior Business Competition (Business Plan Competition) organized by SMK Fornus.", message: "Learning to build a business plan and present an idea." } },
    { category: "cert", image: "sertizoom.jpeg",
      id: { name: "Webinar Nasional: Dari Riset ke Realita", description: "Sertifikat sebagai partisipan Webinar Nasional 2JP \"Dari Riset ke Realita: Mengubah Skill Menjadi Cuan\" yang diselenggarakan oleh Penerbit CV. Nulis Hemat Indonesia pada Jumat, 09 Oktober 2026.", message: "Belajar bagaimana keterampilan bisa diubah menjadi peluang penghasilan yang nyata." },
      en: { name: "National Webinar: From Research to Reality", description: "A certificate of participation in the 2JP National Webinar \"From Research to Reality: Turning Skills into Income\", organized by CV. Nulis Hemat Indonesia Publisher on Friday, 9 October 2026.", message: "Learning how skills can be turned into real income opportunities." } },
    { category: "cert", image: "sertiart.jpeg",
      id: { name: "Halloween Art Event \u2014 Nexus Art", description: "Sertifikat partisipasi atas keikutsertaan dalam Halloween Art Event di Nexus Art, dihiasi ilustrasi labu, jaring laba-laba, dan permen bergaya sketsa arang.", message: "Ikut event seni komunitas melatih keberanian untuk membagikan karya." },
      en: { name: "Halloween Art Event \u2014 Nexus Art", description: "A certificate of participation for taking part in the Halloween Art Event at Nexus Art, decorated with charcoal-style sketches of pumpkins, spider webs, and candies.", message: "Joining a community art event builds the courage to share your work." } }
];

/* daftar yang sedang tampil (diisi ulang oleh applyCategory) */
const projects = allProjects.slice();

let activeCategory = "all";

function projectText(project, field) {

    return project[currentLang][field];

}



/* ======================
   SLIDER
====================== */

let currentProject = 0;


const currentImage =
document.getElementById("currentImage");

const artImageBox =
document.getElementById("artImage");

const artInfo =
document.querySelector(".art-info");

const projectName =
document.getElementById("projectName");

const projectDescription =
document.getElementById("projectDescription");

const projectNumber =
document.getElementById("projectNumber");

const charStrip =
document.getElementById("charStrip");

const ghostLeftImg =
document.getElementById("ghostLeftImg");

const ghostRightImg =
document.getElementById("ghostRightImg");


/* ======================
   BUILD CHARACTER SELECT ROSTER
====================== */

function buildRoster() {

    charStrip.innerHTML = "";

    projects.forEach((project, index) => {

        const thumb =
        document.createElement("div");

        thumb.className = "char-thumb";

        thumb.dataset.index = index;


        thumb.innerHTML = `
            <span class="thumb-index">${String(index + 1).padStart(2, "0")}</span>
            <img src="${project.image}" alt="${projectText(project, "name")}" loading="lazy">
        `;


        thumb.addEventListener("click", () => {

            if (index === currentProject) return;

            currentProject = index;

            updateProject();

        });


        charStrip.appendChild(thumb);

    });

    thumbs = document.querySelectorAll(".char-thumb");

}

let thumbs = [];

buildRoster();




function updateProject() {

    const project =
    projects[currentProject];


    /* GHOST SIDE CARDS (PREV / NEXT PREVIEW) */

    const prevIndex =
    (currentProject - 1 + projects.length) % projects.length;

    const nextIndex =
    (currentProject + 1) % projects.length;

    ghostLeftImg.src =
    projects[prevIndex].image;
    ghostLeftImg.alt =
    projectText(projects[prevIndex], "name");

    ghostRightImg.src =
    projects[nextIndex].image;
    ghostRightImg.alt =
    projectText(projects[nextIndex], "name");


    /* IMAGE TRANSITION */

    artImageBox.classList.add("switching");

    artInfo.classList.add("text-out");


    setTimeout(() => {

        currentImage.src =
        project.image;
        currentImage.alt =
        projectText(project, "name");

        currentImage.onload = () => {

            artImageBox.classList.remove("switching");

        };

    }, 220);


    setTimeout(() => {

        projectName.textContent =
        projectText(project, "name");

        projectDescription.textContent =
        projectText(project, "description");


        projectNumber.textContent =
        `${String(currentProject + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;

        projectNumber.classList.remove("pop");

        void projectNumber.offsetWidth;

        projectNumber.classList.add("pop");


        artInfo.classList.remove("text-out");

    }, 220);


    /* ROSTER ACTIVE STATE */

    thumbs.forEach((thumb, index) => {

        thumb.classList.remove("active");

        if (index === currentProject) {

            thumb.classList.add("active");

            thumb.scrollIntoView({

                behavior: "smooth",

                block: "nearest",

                inline: "center"

            });

        }

    });

}


function refreshProjectTexts() {

    if (typeof refreshCategoryLabels === "function") refreshCategoryLabels();

    if (!projects[currentProject]) return;

    const project = projects[currentProject];

    if (projectName) projectName.textContent = projectText(project, "name");

    if (projectDescription) projectDescription.textContent = projectText(project, "description");

    refreshGridTexts();

}


/* ======================
   PORTFOLIO GRID GALLERY (alternate view)
====================== */

const portfolioGridView =
document.getElementById("portfolioGridView");

const portfolioSliderView =
document.getElementById("portfolioSliderView");

const portfolioViewToggle =
document.getElementById("portfolioViewToggle");

let currentPortfolioView = "slider";


function buildPortfolioGrid() {

    if (!portfolioGridView) return;

    portfolioGridView.innerHTML = "";

    projects.forEach((project, index) => {

        const item =
        document.createElement("div");

        item.className = "grid-item";
        item.style.setProperty("--gi", index);
        item.dataset.index = index;

        item.innerHTML = `
            <img src="${project.image}" alt="${projectText(project, "name")}" loading="lazy">
            <div class="grid-item-overlay">
                <span class="grid-item-name">${projectText(project, "name")}</span>
                <span class="grid-item-index">${String(index + 1).padStart(2, "0")}</span>
            </div>
        `;

        item.addEventListener("click", () => {

            currentProject = index;

            updateProject();

            openDetail();

        });

        portfolioGridView.appendChild(item);

    });

}


function refreshGridTexts() {

    if (!portfolioGridView) return;

    const items = portfolioGridView.querySelectorAll(".grid-item");

    items.forEach((item) => {

        const project = projects[Number(item.dataset.index)];

        if (!project) return;

        const nameEl = item.querySelector(".grid-item-name");

        const imgEl = item.querySelector("img");

        if (nameEl) nameEl.textContent = projectText(project, "name");

        if (imgEl) imgEl.alt = projectText(project, "name");

    });

}


function setPortfolioView(view) {

    if (view === currentPortfolioView) return;

    currentPortfolioView = view;

    if (view === "grid") {

        portfolioSliderView.style.display = "none";

        portfolioGridView.hidden = false;

        requestAnimationFrame(() => {

            portfolioGridView.classList.add("show");

        });

    } else {

        portfolioGridView.hidden = true;

        portfolioGridView.classList.remove("show");

        portfolioSliderView.style.display = "";

    }

    if (portfolioViewToggle) {

        portfolioViewToggle.querySelectorAll(".view-toggle-btn").forEach((btn) => {

            const isActive = btn.dataset.view === view;

            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-selected", isActive ? "true" : "false");

        });

    }

}


if (portfolioViewToggle) {

    buildPortfolioGrid();

    portfolioViewToggle.querySelectorAll(".view-toggle-btn").forEach((btn) => {

        btn.addEventListener("click", () => setPortfolioView(btn.dataset.view));

    });

}


/* SET INITIAL ACTIVE THUMB */

thumbs[0]?.classList.add("active");

ghostLeftImg.src = projects[projects.length - 1].image;
ghostRightImg.src = projects[1 % projects.length].image;



/* ======================
   MENU KATEGORI (filter sesuai tema karya)
====================== */

const categoryMenu =
document.getElementById("categoryMenu");

function categoryCount(key) {

    return key === "all"
        ? allProjects.length
        : allProjects.filter((p) => p.category === key).length;

}

function buildCategoryMenu() {

    if (!categoryMenu) return;

    categoryMenu.innerHTML = "";

    categories.forEach((cat) => {

        const btn =
        document.createElement("button");

        btn.type = "button";
        btn.className = "category-btn" + (cat.key === activeCategory ? " active" : "");
        btn.dataset.category = cat.key;
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", cat.key === activeCategory ? "true" : "false");

        btn.innerHTML = `
            <i class="fa-solid ${cat.icon}"></i>
            <span class="category-label">${cat[currentLang]}</span>
            <span class="category-count">${categoryCount(cat.key)}</span>
        `;

        btn.addEventListener("click", () => applyCategory(cat.key));

        categoryMenu.appendChild(btn);

    });

}

function refreshCategoryLabels() {

    if (!categoryMenu) return;

    categoryMenu.querySelectorAll(".category-btn").forEach((btn) => {

        const cat = categories.find((c) => c.key === btn.dataset.category);

        const label = btn.querySelector(".category-label");

        if (cat && label) label.textContent = cat[currentLang];

    });

}

function showCurrentProjectInstantly() {

    const project = projects[currentProject];

    if (!project) return;

    const prevIndex = (currentProject - 1 + projects.length) % projects.length;
    const nextIndex = (currentProject + 1) % projects.length;

    ghostLeftImg.src = projects[prevIndex].image;
    ghostRightImg.src = projects[nextIndex].image;

    currentImage.src = project.image;
    currentImage.alt = projectText(project, "name");

    projectName.textContent = projectText(project, "name");
    projectDescription.textContent = projectText(project, "description");

    projectNumber.textContent =
    `${String(currentProject + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;

    artImageBox.classList.remove("switching");
    artInfo.classList.remove("text-out");

    thumbs.forEach((thumb, index) => {
        thumb.classList.toggle("active", index === currentProject);
    });

}

function applyCategory(key) {

    if (key === activeCategory) return;

    activeCategory = key;

    projects.length = 0;

    allProjects
        .filter((p) => key === "all" || p.category === key)
        .forEach((p) => projects.push(p));

    currentProject = 0;

    categoryMenu.querySelectorAll(".category-btn").forEach((btn) => {

        const isActive = btn.dataset.category === key;

        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", isActive ? "true" : "false");

    });

    buildRoster();

    buildPortfolioGrid();

    showCurrentProjectInstantly();

    charStrip.scrollTo({ left: 0 });

}

buildCategoryMenu();

/* NEXT */

document
.getElementById("nextBtn")
.addEventListener("click", () => {

    currentProject++;

    if (currentProject >= projects.length) {

        currentProject = 0;

    }

    updateProject();

});



/* PREVIOUS */

document
.getElementById("prevBtn")
.addEventListener("click", () => {

    currentProject--;

    if (currentProject < 0) {

        currentProject =
        projects.length - 1;

    }

    updateProject();

});



/* KLIK GAMBAR SAMPING (kiri = sebelumnya, kanan = berikutnya) */

function goToNext() {
    document.getElementById("nextBtn").click();
}

function goToPrev() {
    document.getElementById("prevBtn").click();
}

[
    { selector: ".ghost-left",  action: goToPrev },
    { selector: ".ghost-right", action: goToNext }
].forEach(({ selector, action }) => {

    const card = document.querySelector(selector);

    if (!card) return;

    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");

    card.addEventListener("click", action);

    card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            action();
        }
    });

});



/* GESER (SWIPE) KIRI / KANAN DI HP */

(function () {

    const swipeFrame =
    document.querySelector(".character-select-frame");

    if (!swipeFrame) return;

    let startX = 0;
    let startY = 0;
    let swiped = false;

    swipeFrame.addEventListener("touchstart", (e) => {

        const t = e.changedTouches[0];

        startX = t.clientX;
        startY = t.clientY;
        swiped = false;

    }, { passive: true });

    swipeFrame.addEventListener("touchend", (e) => {

        const t = e.changedTouches[0];

        const dx = t.clientX - startX;
        const dy = t.clientY - startY;

        /* harus geseran horizontal yang cukup jauh */

        if (Math.abs(dx) < 50) return;
        if (Math.abs(dx) < Math.abs(dy) * 1.5) return;

        swiped = true;

        if (dx < 0) {
            goToNext();   /* geser ke kiri  -> foto berikutnya */
        } else {
            goToPrev();   /* geser ke kanan -> foto sebelumnya */
        }

    }, { passive: true });

    /* setelah geser, jangan ikut membuka halaman detail */

    swipeFrame.addEventListener("click", (e) => {

        if (swiped) {
            e.stopImmediatePropagation();
            e.preventDefault();
            swiped = false;
        }

    }, true);

})();



/* ======================
   3D TILT + GLARE EFFECT
====================== */

const tiltFrame =
document.querySelector(".character-select-frame");

const frameGlare =
document.getElementById("frameGlare");


if (tiltFrame) {

    tiltFrame.addEventListener("mousemove", (e) => {

        const rect =
        tiltFrame.getBoundingClientRect();

        const relX =
        (e.clientX - rect.left) / rect.width;

        const relY =
        (e.clientY - rect.top) / rect.height;

        const rotateY =
        (relX - 0.5) * 16;

        const rotateX =
        (0.5 - relY) * 16;

        tiltFrame.style.transform =
        `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        if (frameGlare) {

            frameGlare.style.setProperty(
                "--gx",
                `${relX * 100}%`
            );

            frameGlare.style.setProperty(
                "--gy",
                `${relY * 100}%`
            );

        }

    });


    tiltFrame.addEventListener("mouseleave", () => {

        tiltFrame.style.transform =
        "rotateX(0deg) rotateY(0deg)";

    });

}

const portfolioSection =
document.getElementById("portfolio");

const detailSection =
document.getElementById("detail");


document
.getElementById("artImage")
.addEventListener("click", () => {

    openDetail();

});



function openDetail() {

    const project =
    projects[currentProject];


    document.getElementById("detailImage").src =
    project.image;
    document.getElementById("detailImage").alt =
    projectText(project, "name");


    document.getElementById("detailTitle").textContent =
    projectText(project, "name");


    document.getElementById("detailDescription").textContent =
    projectText(project, "description");


    document.getElementById("artMessage").textContent =
    projectText(project, "message");


    /* RESET RATING */

    selectedRating = 0;

    stars.forEach(star => {

        star.classList.remove("active");

        star.classList.remove("fa-solid");

        star.classList.add("fa-regular");

    });


    ratingText.textContent =
    t("detail.noRating");


    document.getElementById("artComment").value = "";


    portfolioSection.style.display = "none";

    detailSection.classList.add("show");


    window.scrollTo({

        top: detailSection.offsetTop - 50,

        behavior: "smooth"

    });

}



/* ======================
   KEMBALI
====================== */

document
.getElementById("backBtn")
.addEventListener("click", () => {

    detailSection.classList.remove("show");

    portfolioSection.style.display = "block";


    window.scrollTo({

        top: portfolioSection.offsetTop - 50,

        behavior: "smooth"

    });

});



/* ======================
   RATING BINTANG
====================== */

const stars =
document.querySelectorAll("#stars i");

const ratingText =
document.getElementById("ratingText");


let selectedRating = 0;


stars.forEach(star => {

    star.addEventListener("click", () => {

        selectedRating =
        Number(star.dataset.rating);


        stars.forEach(item => {

            const rating =
            Number(item.dataset.rating);


            if (rating <= selectedRating) {

                item.classList.add("active");

                item.classList.remove("fa-regular");

                item.classList.add("fa-solid");

            }

            else {

                item.classList.remove("active");

                item.classList.remove("fa-solid");

                item.classList.add("fa-regular");

            }

        });


        ratingText.textContent = t("rating.r" + selectedRating);

    });

});



/* ======================
   KIRIM RATING WHATSAPP
====================== */

document
.getElementById("sendWhatsApp")
.addEventListener("click", () => {

    const project =
    projects[currentProject];


    const comment =
    document.getElementById("artComment").value;


    if (selectedRating === 0) {

        showToast(t("alert.pickRating"), "fa-solid fa-star-half-stroke");

        return;

    }


    /*
    GANTI NOMOR INI
    CONTOH:
    6285220245410
    */

    const phoneNumber =
    "6285220245410";


    const message =

`${t("whatsapp.greeting")}

${t("whatsapp.sawArt")}

"${projectText(project, "name")}"

${t("whatsapp.myRating")}
${selectedRating} / 5 ⭐

${t("whatsapp.message")}
${comment || "-"}`;


    const url =

    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;


    window.open(
        url,
        "_blank"
    );

    showToast(t("toast.whatsappOpened"), "fa-brands fa-whatsapp");

});



/* ======================
   KIRIM RATING EMAIL
====================== */

document
.getElementById("sendEmail")
.addEventListener("click", () => {

    const project =
    projects[currentProject];


    const comment =
    document.getElementById("artComment").value;


    if (selectedRating === 0) {

        showToast(t("alert.pickRating"), "fa-solid fa-star-half-stroke");

        return;

    }


    /*
    GANTI EMAIL LU DI SINI
    CONTOH:
    tamawkwk22@gmail.com
    */

    const email =
    "tamawkwk22@gmail.com";


    const subject =
    `${t("email.subjectPrefix")} ${projectText(project, "name")}`;


    const body =

`${t("email.greeting")}

${t("email.gaveRating")}

${projectText(project, "name")}

${t("email.ratingLabel")}
${selectedRating} / 5 ⭐

${t("email.message")}
${comment || "-"}


${t("email.sentFrom")}`;


    const url =

    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;


    window.open(
        url,
        "_blank"
    );

    showToast(t("toast.emailOpened"), "fa-solid fa-envelope");

});



/* ======================
   MOBILE HAMBURGER MENU
====================== */

const hamburgerBtn = document.getElementById("hamburgerBtn");
const navLinks = document.getElementById("navLinks");
const mobileOverlay = document.getElementById("mobileOverlay");

function closeMobileMenu() {

    hamburgerBtn.classList.remove("open");
    navLinks.classList.remove("open");
    mobileOverlay.classList.remove("show");
    hamburgerBtn.setAttribute("aria-expanded", "false");

}

if (hamburgerBtn) {

    hamburgerBtn.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        hamburgerBtn.classList.toggle("open", isOpen);
        mobileOverlay.classList.toggle("show", isOpen);
        hamburgerBtn.setAttribute("aria-expanded", String(isOpen));

    });

    mobileOverlay.addEventListener("click", closeMobileMenu);

    navLinks.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", closeMobileMenu);

    });

}
/* =========================
   SCROLL PROGRESS BAR
========================= */

const scrollProgressBar = document.getElementById("scrollProgress");

function updateScrollProgress() {

    const scrollTop = window.scrollY;

    const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgressBar) {

        scrollProgressBar.style.width = `${percent}%`;

    }

}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();


/* =========================
   PREFERENSI PERANGKAT
========================= */

const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const hasFinePointer =
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* =========================
   MAGNETIC BUTTON GLOW
========================= */

const magneticButtons = document.querySelectorAll(".magnetic-btn");

if (hasFinePointer) {

    magneticButtons.forEach((btn) => {

        btn.addEventListener("mousemove", (e) => {

            const rect = btn.getBoundingClientRect();

            const mx = ((e.clientX - rect.left) / rect.width) * 100;
            const my = ((e.clientY - rect.top) / rect.height) * 100;

            btn.style.setProperty("--mx", `${mx}%`);
            btn.style.setProperty("--my", `${my}%`);

        });

    });

}


/* =========================
   HERO STARFIELD
========================= */

const heroStarsCanvas = document.getElementById("heroStars");

if (heroStarsCanvas && !prefersReducedMotion) {

    const ctx = heroStarsCanvas.getContext("2d");

    const heroEl = document.querySelector(".hero");

    let stars = [];

    let width = 0;
    let height = 0;

    function resizeStarfield() {

        const rect = heroEl.getBoundingClientRect();

        width = rect.width;
        height = rect.height;

        heroStarsCanvas.width = width * window.devicePixelRatio;
        heroStarsCanvas.height = height * window.devicePixelRatio;

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

        const starCount = Math.round((width * height) / 9000);

        stars = Array.from({ length: starCount }, () => ({

            x: Math.random() * width,
            y: Math.random() * height,

            radius: Math.random() * 1.3 + 0.3,

            baseAlpha: Math.random() * 0.5 + 0.15,

            twinkleSpeed: Math.random() * 0.015 + 0.005,

            twinklePhase: Math.random() * Math.PI * 2,

            driftY: Math.random() * 0.06 + 0.01

        }));

    }

    function drawStarfield() {

        ctx.clearRect(0, 0, width, height);

        stars.forEach((star) => {

            star.twinklePhase += star.twinkleSpeed;

            star.y -= star.driftY;

            if (star.y < -4) {

                star.y = height + 4;
                star.x = Math.random() * width;

            }

            const alpha =
                star.baseAlpha +
                Math.sin(star.twinklePhase) * star.baseAlpha * 0.6;

            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);

            ctx.fillStyle = `rgba(23,100,175, ${Math.max(alpha, 0)})`;

            ctx.fill();

        });

        starRaf = (starVisible && !document.hidden) ? requestAnimationFrame(drawStarfield) : null;

    }

    // hemat CPU: berhenti menggambar saat hero tidak terlihat atau tab disembunyikan
    let starRaf = null;
    let starVisible = true;

    function startStarfield() {
        if (starRaf === null && starVisible && !document.hidden) {
            starRaf = requestAnimationFrame(drawStarfield);
        }
    }

    resizeStarfield();

    window.addEventListener("resize", resizeStarfield);
    document.addEventListener("visibilitychange", startStarfield);

    if ("IntersectionObserver" in window) {
        new IntersectionObserver((entries) => {
            starVisible = entries[0].isIntersecting;
            startStarfield();
        }).observe(heroStarsCanvas);
    }

    startStarfield();

}

/* =========================================================
   ⚡ FX LAYER — extra animations, transitions & micro-interactions
   Semua kode di bawah ini nambah efek baru, tanpa mengubah logic
   portfolio/slider/rating yang udah ada di atas.
========================================================= */

/* ---- PRELOADER ---- */
(function () {

    const preloader = document.getElementById("fxPreloader");
    if (!preloader) return;

    const fill = document.getElementById("fxPreloaderFill");
    const percentEl = document.getElementById("fxPreloaderPercent");

    document.body.classList.add("fx-loading");

    let progress = 0;
    let realDone = false;

    window.addEventListener("load", () => { realDone = true; });
    setTimeout(() => { realDone = true; }, 4000);

    function tick() {

        const target = realDone
            ? 100
            : Math.min(progress + (100 - progress) * 0.06 + 0.35, 92);

        progress += (target - progress) * 0.25;

        if (progress > 99.4 && realDone) progress = 100;

        if (fill) fill.style.width = `${progress}%`;
        if (percentEl) percentEl.textContent = `${Math.floor(progress)}%`;

        if (progress >= 100) {

            document.body.classList.remove("fx-loading");
            preloader.classList.add("fx-done");

            setTimeout(() => preloader.remove(), 900);

            return;

        }

        requestAnimationFrame(tick);

    }

    requestAnimationFrame(tick);

})();


/* ---- KURSOR "ICE AURA" ----
   - titik inti + cincin es berputar (cincin mengikuti dengan sedikit delay)
   - JEJAK AURA biru es yang panjang & meruncing (canvas), plus kristal es kecil yang berjatuhan
   - di atas tombol/link/input, cincin berubah menjadi BINGKAI yang membungkus elemen
   - label konteks dua bahasa, klik = gelombang kejut + percikan
   - ringan: kanvas hanya menggambar saat ada gerakan, lalu loop berhenti sendiri */
(function () {

    if (!hasFinePointer || prefersReducedMotion) return;

    const root  = document.getElementById("cxRoot");
    const dot   = document.getElementById("cxDot");
    const ring  = document.getElementById("cxRing");
    const frame = document.getElementById("cxFrame");
    const label = document.getElementById("cxLabel");
    const canvas = document.getElementById("cxCanvas");

    // dipakai juga oleh satelit orbit & jaringan data (gravitasi ke kursor)
    window.__auraCursor = { x: 0, y: 0, on: false };

    if (!root || !dot || !ring || !frame || !label || !canvas) return;

    document.body.classList.add("fx-cursor-on");

    const rand = (a, b) => a + Math.random() * (b - a);
    const place = (el, x, y) => { el.style.translate = x.toFixed(1) + "px " + y.toFixed(1) + "px"; };

    /* ---------- jejak aura es (canvas) ---------- */

    const g = canvas.getContext("2d");
    const LIFE = 950;         // umur tiap titik jejak (ms) -> makin besar makin panjang
    const MAXP = 120;
    const pts = [];           // titik jejak, terbaru di depan
    const crystals = [];      // kristal es kecil
    let W = 0, H = 0, lastCrystal = 0;

    function resizeCanvas() {

        const d = Math.min(window.devicePixelRatio || 1, 1.5);

        W = window.innerWidth;
        H = window.innerHeight;
        canvas.width = Math.round(W * d);
        canvas.height = Math.round(H * d);
        g.setTransform(d, 0, 0, d, 0, 0);

    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    function drawIce(now) {

        g.clearRect(0, 0, W, H);

        const dark = document.documentElement.getAttribute("data-theme") === "dark";
        const C = dark
            ? { glow: "60, 150, 255", mid: "125, 218, 255", core: "238, 252, 255" }
            : { glow: "30, 100, 225", mid: "50, 140, 250", core: "110, 195, 255" };

        g.globalCompositeOperation = dark ? "lighter" : "source-over";
        g.lineCap = "round";
        g.lineJoin = "round";

        const n = pts.length;

        for (let i = 0; i < n - 1; i++) {

            const p = pts[i];
            const k = 1 - Math.min(1, (now - p.t) / LIFE);       // 1 = baru, 0 = hilang

            if (k <= 0.01) continue;

            const nx = pts[i + 1];
            const sx = i === 0 ? p.x : (pts[i - 1].x + p.x) / 2;
            const sy = i === 0 ? p.y : (pts[i - 1].y + p.y) / 2;

            g.beginPath();
            g.moveTo(sx, sy);
            g.quadraticCurveTo(p.x, p.y, (p.x + nx.x) / 2, (p.y + nx.y) / 2);

            const w = 15 * Math.pow(k, 1.15);

            // lapisan cahaya pakai ujung rata (butt) supaya tumpukan alpha antar segmen tidak membentuk "manik-manik"
            g.lineCap = "butt";

            g.strokeStyle = "rgba(" + C.glow + "," + (0.2 * k * k).toFixed(3) + ")";
            g.lineWidth = w * 3.2;
            g.stroke();

            g.strokeStyle = "rgba(" + C.mid + "," + (0.55 * k).toFixed(3) + ")";
            g.lineWidth = w * 1.35;
            g.stroke();

            g.lineCap = "round";

            g.strokeStyle = "rgba(" + C.core + "," + Math.min(1, k * 1.1).toFixed(3) + ")";
            g.lineWidth = Math.max(0.6, w * 0.42);
            g.stroke();

        }

        // kristal es: bintang kecil bersudut empat yang melayang turun & memudar
        for (let i = crystals.length - 1; i >= 0; i--) {

            const c = crystals[i];
            const age = (now - c.born) / c.life;

            if (age >= 1) { crystals.splice(i, 1); continue; }

            c.x += c.vx;
            c.y += c.vy;

            const a = Math.pow(1 - age, 1.4);
            const s = c.s * (1 - age * 0.5);

            g.strokeStyle = "rgba(" + C.core + "," + a.toFixed(3) + ")";
            g.lineWidth = 1.1;
            g.beginPath();
            g.moveTo(c.x - s, c.y); g.lineTo(c.x + s, c.y);
            g.moveTo(c.x, c.y - s); g.lineTo(c.x, c.y + s);
            g.stroke();

            g.strokeStyle = "rgba(" + C.mid + "," + (a * 0.7).toFixed(3) + ")";
            g.lineWidth = 0.8;
            g.beginPath();
            g.moveTo(c.x - s * 0.55, c.y - s * 0.55); g.lineTo(c.x + s * 0.55, c.y + s * 0.55);
            g.moveTo(c.x - s * 0.55, c.y + s * 0.55); g.lineTo(c.x + s * 0.55, c.y - s * 0.55);
            g.stroke();

        }

        g.globalCompositeOperation = "source-over";

    }

    /* ---------- efek klik (objek dipakai ulang, tidak membuat elemen baru tiap klik) ---------- */

    const waves = [];
    const sparks = [];

    for (let i = 0; i < 2; i++) {
        const w = document.createElement("div");
        w.className = "cx-wave";
        root.appendChild(w);
        waves.push(w);
    }

    for (let i = 0; i < 10; i++) {
        const s = document.createElement("div");
        s.className = "cx-spark";
        root.appendChild(s);
        sparks.push(s);
    }

    let waveIdx = 0;

    function burst(x, y) {

        const w = waves[waveIdx++ % waves.length];
        w.style.left = x + "px";
        w.style.top = y + "px";
        w.animate(
            [{ transform: "scale(.3)", opacity: 0.9 }, { transform: "scale(2.7)", opacity: 0 }],
            { duration: 650, easing: "cubic-bezier(.16, 1, .3, 1)" }
        );

        sparks.forEach((s, k) => {
            const a = (k / sparks.length) * Math.PI * 2 + rand(-0.3, 0.3);
            const d = rand(30, 68);
            const dur = rand(600, 900);
            s.style.left = x + "px";
            s.style.top = y + "px";
            // gerak (ease-out) dan pudar (linear) dipisah supaya percikan tetap terlihat sampai hampir akhir
            s.animate(
                [
                    { transform: "translate(0, 0) scale(1.1)" },
                    { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px) scale(.3)` }
                ],
                { duration: dur, easing: "cubic-bezier(.2, .8, .3, 1)", fill: "both" }
            );
            s.animate(
                [{ opacity: 1 }, { opacity: 1, offset: 0.55 }, { opacity: 0 }],
                { duration: dur, easing: "linear", fill: "both" }
            );
        });

    }

    /* ---------- state ---------- */

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx, ry = my;       // cincin
    let lx = mx, ly = my;       // label
    let pmx = mx, pmy = my;
    let speed = 0;
    let seen = false;
    let running = false;
    let last = performance.now();
    let hover = false, text = false;
    let beatOn = false;

    /* ---------- snap: cincin berubah jadi bingkai pembungkus elemen ---------- */

    const SNAP_SEL =
        "a, button, [role='button'], .magnetic-btn, .slider-btn, .send-btn, .char-thumb, .category-btn, " +
        ".lang-btn, .tool-chip, .detail-zoom-hint, .lb-btn, .about-btn, .contact-form-btn, .theme-toggle, " +
        "input:not([type='hidden']), textarea, .fx-side-dot, .music-btn, .float-btn, .svc-btn, .svc-cta-btn, .svc-cta-ghost";

    const PAD = 7;
    let snapEl = null;
    let snapUntil = 0;
    let fw = -1, fh = -1;

    function setSnap(el) {

        snapEl = null;
        if (!el) return;

        const r = el.getBoundingClientRect();

        // elemen raksasa (kartu, section) tidak di-snap, cukup cincin membesar
        if (r.width < 14 || r.height < 14 || r.width > 560 || r.height > 170) return;

        const br = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
        frame.style.borderRadius = (Math.min(br, Math.min(r.width, r.height) / 2) + PAD * 0.7) + "px";

        snapEl = el;
        fw = fh = -1;

    }

    /* ---------- label konteks ---------- */

    const LABELS = [
        [".slider-btn.prev",   { id: "Sebelumnya", en: "Previous" }],
        [".slider-btn.next",   { id: "Berikutnya", en: "Next" }],
        [".lb-img",            { id: "Zoom", en: "Zoom" }],
        [".lb-close",          { id: "Tutup", en: "Close" }],
        [".detail-zoom-hint",  { id: "Layar penuh", en: "Full screen" }],
        [".detail-image",      { id: "Layar penuh", en: "Full screen" }],
        [".art-viewer",        { id: "Lihat detail", en: "View details" }],
        [".char-thumb",        { id: "Pilih", en: "Select" }],
        [".music-btn",         { id: "Musik", en: "Music" }],
        [".music-vol",         { id: "Volume", en: "Volume" }],
        [".float-whatsapp",    { id: "WhatsApp", en: "WhatsApp" }],
        [".float-top",         { id: "Ke atas", en: "To top" }],
        [".lang-btn",          { id: "Bahasa", en: "Language" }],
        [".fx-side-dot",       "data-label"],
        [".svc-btn",           { id: "Pesan", en: "Order" }],
        [".svc-cta-btn",       { id: "WhatsApp", en: "WhatsApp" }],
        [".social-yt",         { id: "YouTube", en: "YouTube" }],
        [".category-btn",      { id: "Filter", en: "Filter" }]
    ];

    let labelText = "";

    function labelFor(el) {

        for (const [sel, t] of LABELS) {

            const m = el.closest(sel);
            if (!m) continue;

            if (t === "data-label") return m.getAttribute("data-label") || "";
            return t[currentLang] || t.id;

        }

        return "";

    }

    /* ---------- loop (berhenti sendiri saat semuanya sudah diam) ---------- */

    function frameLoop(now) {

        // dt dibatasi (0.25 - 3) supaya timestamp rAF yang sedikit lebih awal tidak membuat nilai negatif
        const dt = Math.min(Math.max((now - last) / 16.667, 0.25), 3);
        last = now;

        const f = (a) => 1 - Math.pow(1 - a, dt);

        rx += (mx - rx) * f(0.22);
        ry += (my - ry) * f(0.22);
        lx += (mx - lx) * f(0.16);
        ly += (my - ly) * f(0.16);

        const sp = Math.hypot(mx - pmx, my - pmy) / dt;
        pmx = mx;
        pmy = my;
        speed += (sp - speed) * f(0.15);

        // titik inti: saat snap, sedikit tertarik ke pusat elemen
        let dx = mx, dy = my;

        if (snapEl) {

            if (!snapEl.isConnected) {

                snapEl = null;
                root.classList.remove("is-snap");

            } else {

                const r = snapEl.getBoundingClientRect();
                const w = Math.round(r.width + PAD * 2);
                const h = Math.round(r.height + PAD * 2);

                if (w !== fw) { frame.style.width = w + "px"; fw = w; }
                if (h !== fh) { frame.style.height = h + "px"; fh = h; }

                place(frame, r.left - PAD, r.top - PAD);

                dx = mx + (r.left + r.width / 2 - mx) * 0.2;
                dy = my + (r.top + r.height / 2 - my) * 0.2;

            }

        }

        place(dot, dx, dy);
        place(ring, rx, ry);
        place(label, lx, ly);

        // titik jejak ditambah di event mousemove (rapat & halus berapa pun frame rate-nya); di sini hanya dipangkas
        while (pts.length && now - pts[pts.length - 1].t > LIFE) pts.pop();

        // kristal es muncul saat kursor melaju
        if (speed > 7 && now - lastCrystal > 45 && crystals.length < 28) {

            lastCrystal = now;
            crystals.push({
                x: mx + rand(-6, 6), y: my + rand(-6, 6),
                vx: rand(-0.3, 0.3), vy: rand(0.05, 0.45),
                s: rand(2.4, 5.6), born: now, life: rand(550, 1000)
            });

        }

        drawIce(now);

        // reaksi terhadap musik (hanya saat musik diputar)
        const bt = window.__beat;
        const beating = !!(bt && bt.on);

        if (beating) {
            root.style.setProperty("--beat", bt.bass.toFixed(2));
            beatOn = true;
        } else if (beatOn) {
            root.style.setProperty("--beat", "0");
            beatOn = false;
        }

        const settled =
            Math.abs(mx - rx) < 0.2 && Math.abs(my - ry) < 0.2 &&
            Math.abs(mx - lx) < 0.2 && Math.abs(my - ly) < 0.2 &&
            speed < 0.3 && pts.length === 0 && crystals.length === 0 &&
            !beating && now > snapUntil;

        if (settled) {
            running = false;
            return;
        }

        requestAnimationFrame(frameLoop);

    }

    function wake(keepSnap) {

        if (keepSnap) snapUntil = performance.now() + 450;

        if (!running) {
            running = true;
            last = performance.now();
            requestAnimationFrame(frameLoop);
        }

    }

    /* ---------- input ---------- */

    window.addEventListener("mousemove", (e) => {

        mx = e.clientX;
        my = e.clientY;

        if (!seen) {

            seen = true;
            rx = lx = pmx = mx;
            ry = ly = pmy = my;

        }

        root.classList.add("is-on");

        const head = pts[0];

        if (!head || Math.hypot(mx - head.x, my - head.y) > 2) {

            pts.unshift({ x: mx, y: my, t: performance.now() });
            if (pts.length > MAXP) pts.pop();

        }

        const ac = window.__auraCursor;
        ac.x = mx; ac.y = my; ac.on = true;

        wake(false);

    }, { passive: true });

    document.addEventListener("mouseleave", () => {
        root.classList.remove("is-on");
        window.__auraCursor.on = false;
    });

    document.addEventListener("mouseenter", () => {
        if (seen) {
            root.classList.add("is-on");
            window.__auraCursor.on = true;
        }
    });

    window.addEventListener("mousedown", (e) => {
        root.classList.add("is-down");
        burst(e.clientX, e.clientY);
    });

    window.addEventListener("mouseup", () => {
        root.classList.remove("is-down");
    });

    // posisi elemen bisa berubah saat scroll -> bingkai ikut
    window.addEventListener("scroll", () => { if (snapEl) wake(true); }, { passive: true });

    const hoverSel =
        "a, button, [role='button'], .magnetic-btn, .slider-btn, .send-btn, .char-thumb, " +
        ".art-viewer, .ghost-card, .fx-side-dot, .tool-chip, .process-step, .lang-btn, label, summary, " +
        ".detail-image, .detail-zoom-hint, .lb-btn, .lb-img, .category-btn, .music-btn, .music-vol, .float-btn, .svc-card, .svc-perk, .svc-btn, .svc-cta-btn, .svc-cta-ghost";

    const textSel =
        "input:not([type='checkbox']):not([type='radio']):not([type='submit']):not([type='button']):not([type='range']), textarea";

    document.addEventListener("mouseover", (e) => {

        text  = !!e.target.closest(textSel);
        hover = !text && !!e.target.closest(hoverSel);

        setSnap(text ? null : e.target.closest(SNAP_SEL));

        const lt = text ? "" : labelFor(e.target);

        if (lt !== labelText) {
            labelText = lt;
            if (lt) label.textContent = lt;
            root.classList.toggle("is-label", !!lt);
        }

        root.classList.toggle("is-text", text);
        root.classList.toggle("is-hover", hover && !snapEl);
        root.classList.toggle("is-snap", !!snapEl);

        wake(true);

    }, { passive: true });

})();


/* ---- SIDE SCROLL-SPY NAV ---- */
(function () {

    const dots = document.querySelectorAll(".fx-side-dot");
    if (!dots.length) return;

    const map = {};

    dots.forEach((dot) => {

        const id = dot.getAttribute("href").slice(1);
        const section = document.getElementById(id);

        if (section) map[id] = { dot, section };

    });

    const io = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const id = entry.target.id;

                dots.forEach((d) => d.classList.remove("active"));

                if (map[id]) map[id].dot.classList.add("active");

            }

        });

    }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });

    Object.values(map).forEach(({ section }) => io.observe(section));

})();


/* ---- GENERIC STAGGERED REVEAL ---- */
(function () {

    const groups = [
        { sel: ".about-label, .about-center h2, .about-description, .about-btn", variant: "up" },
        { sel: ".skills-header .eyebrow, .skills-header h2, .skills-intro", variant: "up" },
        { sel: ".tool-chip", variant: "scale" },
        { sel: ".portfolio-header > div, .portfolio-small-text", variant: "left" },
        { sel: ".contact-label, .contact-content h2, .contact-description", variant: "up" },
        { sel: ".form-field", variant: "up" },
        { sel: "#detail .detail-content > *", variant: "up" }
    ];

    const allTargets = [];

    groups.forEach((group) => {

        document.querySelectorAll(group.sel).forEach((el, i) => {

            el.setAttribute("data-fx-reveal", group.variant);
            el.style.setProperty("--fx-delay", `${Math.min(i * 0.08, 0.5)}s`);

            allTargets.push(el);

        });

    });

    const io = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("fx-in");
                io.unobserve(entry.target);

            }

        });

    }, { threshold: 0.15 });

    allTargets.forEach((el) => io.observe(el));

})();


/* ---- RIPPLE + MAGNETIC PULL ---- */
(function () {

    const rippleTargets = document.querySelectorAll(
        ".magnetic-btn, .slider-btn, .send-btn, .char-thumb"
    );

    rippleTargets.forEach((el) => {

        el.addEventListener("click", (e) => {

            const rect = el.getBoundingClientRect();

            const span = document.createElement("span");
            span.className = "fx-ripple";

            const size = Math.max(rect.width, rect.height) * 1.4;

            span.style.width = `${size}px`;
            span.style.height = `${size}px`;
            span.style.left = `${e.clientX - rect.left - size / 2}px`;
            span.style.top = `${e.clientY - rect.top - size / 2}px`;

            el.appendChild(span);

            span.addEventListener("animationend", () => span.remove());

        });

    });

    if (hasFinePointer && !prefersReducedMotion) {

        const magTargets = document.querySelectorAll(
            ".magnetic-btn, .slider-btn, .send-btn"
        );

        const state = new Map();

        magTargets.forEach((el) => {

            state.set(el, { tx: 0, ty: 0, targetX: 0, targetY: 0, hovered: false });

            el.addEventListener("mousemove", (e) => {

                const rect = el.getBoundingClientRect();

                const relX = e.clientX - rect.left - rect.width / 2;
                const relY = e.clientY - rect.top - rect.height / 2;

                const s = state.get(el);

                s.targetX = relX * 0.25;
                s.targetY = relY * 0.25;
                s.hovered = true;

            });

            el.addEventListener("mouseleave", () => {

                const s = state.get(el);

                s.targetX = 0;
                s.targetY = 0;
                s.hovered = false;

            });

        });

        let magRunning = false;

        function magLoop() {

            let moving = false;

            state.forEach((s, el) => {

                s.tx += (s.targetX - s.tx) * 0.2;
                s.ty += (s.targetY - s.ty) * 0.2;

                const scale = s.hovered ? 1.06 : 1;

                el.style.transform =
                    `translate(${s.tx.toFixed(2)}px, ${s.ty.toFixed(2)}px) scale(${scale})`;

                if (s.hovered || Math.abs(s.tx - s.targetX) > 0.02 || Math.abs(s.ty - s.targetY) > 0.02) moving = true;

            });

            // berhenti kalau tidak ada tombol yang bergerak (hemat CPU)
            if (moving) requestAnimationFrame(magLoop);
            else magRunning = false;

        }

        function wakeMag() {
            if (!magRunning) {
                magRunning = true;
                requestAnimationFrame(magLoop);
            }
        }

        magTargets.forEach((el) => {
            el.addEventListener("mouseenter", wakeMag);
            el.addEventListener("mousemove", wakeMag);
            el.addEventListener("mouseleave", wakeMag);
        });

    }

})();


/* ---- STAR HOVER PREVIEW + CONFETTI ON 5★ ---- */
(function () {

    const starsEls = document.querySelectorAll("#stars i");
    const box = document.querySelector(".rating-box");

    if (!starsEls.length) return;

    starsEls.forEach((star) => {

        star.addEventListener("mouseenter", () => {

            const hoverRating = Number(star.dataset.rating);

            starsEls.forEach((s) => {

                const r = Number(s.dataset.rating);

                s.classList.toggle(
                    "fx-preview",
                    r <= hoverRating && !s.classList.contains("active")
                );

            });

        });

        star.addEventListener("mouseleave", () => {

            starsEls.forEach((s) => s.classList.remove("fx-preview"));

        });

        star.addEventListener("click", () => {

            const r = Number(star.dataset.rating);

            if (r === 5 && box) burstConfetti(box);

        });

    });

    function burstConfetti(container) {

        if (prefersReducedMotion) return;

        const colors = ["#48a4ed", "#1764af", "#48a4ed", "#024385"];

        for (let i = 0; i < 20; i++) {

            const p = document.createElement("span");
            p.className = "fx-confetti";

            const angle = Math.random() * Math.PI * 2;
            const dist = 60 + Math.random() * 90;

            p.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
            p.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);

            p.style.left = "50%";
            p.style.top = "18px";
            p.style.background = colors[i % colors.length];

            container.appendChild(p);

            p.addEventListener("animationend", () => p.remove());

        }

    }

})();


/* ---- TEXT SCRAMBLE ON SCROLL-IN ---- */
(function () {

    if (prefersReducedMotion) return;

    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ✦•";
    const targets = document.querySelectorAll(".intro-eyebrow, .small-title");

    if (!targets.length) return;

    function scramble(el) {

        const original = el.textContent;
        const len = original.length;

        let frame = 0;
        const totalFrames = 14;

        const interval = setInterval(() => {

            frame++;

            let out = "";

            for (let i = 0; i < len; i++) {

                if (i < (frame / totalFrames) * len) {

                    out += original[i];

                } else if (original[i] === " ") {

                    out += " ";

                } else {

                    out += chars[Math.floor(Math.random() * chars.length)];

                }

            }

            el.textContent = out;

            if (frame >= totalFrames) {

                el.textContent = original;
                clearInterval(interval);

            }

        }, 28);

    }

    const io = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                scramble(entry.target);
                io.unobserve(entry.target);

            }

        });

    }, { threshold: 0.6 });

    targets.forEach((el) => io.observe(el));

})();


/* ---- CURTAIN WIPE ON DETAIL OPEN/CLOSE ---- */
(function () {

    const curtain = document.getElementById("fxCurtain");
    if (!curtain) return;

    function playCurtain() {

        curtain.classList.remove("fx-play");
        void curtain.offsetWidth;
        curtain.classList.add("fx-play");

    }

    const artImage = document.getElementById("artImage");
    const backBtn = document.getElementById("backBtn");

    if (artImage) artImage.addEventListener("click", playCurtain);
    if (backBtn) backBtn.addEventListener("click", playCurtain);

})();

/* =========================
   I18N — REFRESH DETAIL VIEW SAAT GANTI BAHASA
========================= */

function refreshDetailIfOpen() {

    if (!detailSection || !detailSection.classList.contains("show")) return;

    if (!projects[currentProject]) return;

    const project = projects[currentProject];

    document.getElementById("detailTitle").textContent = projectText(project, "name");

    document.getElementById("detailDescription").textContent = projectText(project, "description");

    document.getElementById("artMessage").textContent = projectText(project, "message");

    ratingText.textContent =
        selectedRating > 0 ? t("rating.r" + selectedRating) : t("detail.noRating");

}


/* =========================
   I18N — SET BAHASA AWAL
========================= */

setLanguage(currentLang);
/* =========================
   DARK / LIGHT MODE TOGGLE
========================= */

(function themeInit() {

    const themeToggle = document.getElementById("themeToggle");
    const root = document.documentElement;

    const savedTheme = localStorage.getItem("site-theme");
    const initialTheme = savedTheme || "dark"; // default: Gotham night, matches the wallpaper

    if (initialTheme === "dark") root.setAttribute("data-theme", "dark");

    if (!themeToggle) return;

    themeToggle.addEventListener("click", () => {

        const isDark = root.getAttribute("data-theme") === "dark";

        if (isDark) {
            root.removeAttribute("data-theme");
            localStorage.setItem("site-theme", "light");
        } else {
            root.setAttribute("data-theme", "dark");
            localStorage.setItem("site-theme", "dark");
        }

    });

})();


/* =========================
   ANIMATED WALLPAPER TOGGLE (VIDEO BACKGROUND IN HERO)
========================= */

(function wallpaperInit() {

    const wallpaperToggle = document.getElementById("wallpaperToggle");
    const heroEl = document.querySelector(".hero");
    const bgEl = document.getElementById("heroVideoBg");
    const canvas = document.getElementById("heroBgCanvas");

    if (!wallpaperToggle || !heroEl || !bgEl) return;

    const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- partikel bara (canvas) ---------- */

    const ctx = canvas && !prefersReducedMotion ? canvas.getContext("2d") : null;
    let W = 0, H = 0, particles = [], rafId = null;
    let wallpaperOn = false, heroVisible = true;

    function makeParticle(scatter) {
        const warm = Math.random() < 0.72;
        return {
            x: Math.random() < 0.6 ? W * (0.45 + Math.random() * 0.55) : Math.random() * W, // lebih banyak di sisi karakter
            y: scatter ? Math.random() * H : H + 12,
            r: 0.7 + Math.random() * 2.2,
            vy: 0.18 + Math.random() * 0.55,
            sway: Math.random() * Math.PI * 2,
            swaySpeed: 0.006 + Math.random() * 0.014,
            amp: 0.15 + Math.random() * 0.5,
            color: warm ? "255, 45, 75" : "255, 235, 238",
            alpha: 0.3 + Math.random() * 0.55
        };
    }

    function resizeCanvas() {
        if (!ctx) return;
        const rect = bgEl.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = rect.width;
        H = rect.height;
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = W < 768 ? 28 : 60;
        particles = Array.from({ length: count }, () => makeParticle(true));
    }

    function drawFrame() {
        ctx.clearRect(0, 0, W, H);

        for (const p of particles) {
            p.y -= p.vy;
            p.sway += p.swaySpeed;
            p.x += Math.sin(p.sway) * p.amp;

            if (p.y < -12) Object.assign(p, makeParticle(false));

            const fade = Math.min(1, Math.max(0, p.y / (H * 0.3)));   // memudar saat naik ke atas
            const a = p.alpha * fade;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(" + p.color + "," + (a * 0.14) + ")";
            ctx.fill();

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(" + p.color + "," + a + ")";
            ctx.fill();
        }

        rafId = requestAnimationFrame(drawFrame);
    }

    function syncParticles() {
        if (!ctx) return;
        const shouldRun = wallpaperOn && heroVisible && !document.hidden;
        if (shouldRun && rafId === null) {
            if (!particles.length) resizeCanvas();
            rafId = requestAnimationFrame(drawFrame);
        } else if (!shouldRun && rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
        }
    }

    if (ctx) {
        let resizeTimer;
        window.addEventListener("resize", () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(resizeCanvas, 150);
        });
        document.addEventListener("visibilitychange", syncParticles);

        if ("IntersectionObserver" in window) {
            new IntersectionObserver((entries) => {
                heroVisible = entries[0].isIntersecting;
                syncParticles();
            }).observe(heroEl);
        }
    }

    /* ---------- toggle ---------- */

    function setWallpaper(active, persist) {

        wallpaperOn = active;
        heroEl.classList.toggle("wallpaper-active", active);
        wallpaperToggle.setAttribute("aria-pressed", active ? "true" : "false");
        syncParticles();

        if (persist) {
            try { localStorage.setItem("site-wallpaper", active ? "video" : "static"); } catch (e) { /* abaikan */ }
        }

    }

    // default: aktif, kecuali pengunjung pernah mematikannya
    let savedWallpaper = null;
    try { savedWallpaper = localStorage.getItem("site-wallpaper"); } catch (e) { /* abaikan */ }
    setWallpaper(savedWallpaper !== "static", false);

    wallpaperToggle.addEventListener("click", () => {
        setWallpaper(!heroEl.classList.contains("wallpaper-active"), true);
    });

})();


/* =========================
   ABOUT STATS COUNTER
========================= */

(function statsCounterInit() {

    const statsStrip = document.getElementById("statsStrip");

    if (!statsStrip) return;

    let hasCounted = false;

    function runCounters() {

        if (hasCounted) return;
        hasCounted = true;

        statsStrip.querySelectorAll(".stat-number").forEach((el) => {

            const target = parseInt(el.getAttribute("data-count"), 10) || 0;
            const duration = 1400;
            const startTime = performance.now();

            function tick(now) {

                const progress = Math.min((now - startTime) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);

                el.textContent = Math.round(eased * target);

                if (progress < 1) requestAnimationFrame(tick);

            }

            requestAnimationFrame(tick);

        });

    }

    const statsObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) runCounters();

            });

        },
        { threshold: 0.4 }
    );

    statsObserver.observe(statsStrip);

})();


/* =========================
   FLOATING QUICK ACTIONS
========================= */

(function floatActionsInit() {

    const floatTopBtn = document.getElementById("floatTopBtn");

    if (!floatTopBtn) return;

    window.addEventListener("scroll", () => {

        floatTopBtn.classList.toggle("show", window.scrollY > 500);

    });

    floatTopBtn.addEventListener("click", () => {

        window.scrollTo({ top: 0, behavior: "smooth" });

    });

})();


/* =========================================================
   SMOOTH SCROLL — roda mouse meluncur dengan inersia (ala Lenis)
   Sentuh/keyboard/anchor tetap pakai scroll bawaan browser.
========================================================= */
(function () {

    if (prefersReducedMotion || !hasFinePointer) return;

    const root = document.documentElement;

    let target = window.scrollY;
    let current = target;
    let raf = 0;
    let last = 0;

    const maxScroll = () => Math.max(0, root.scrollHeight - window.innerHeight);

    function insideScrollable(el) {

        while (el && el !== document.body && el !== root) {

            const cs = getComputedStyle(el);

            if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 1) return true;

            el = el.parentElement;

        }

        return false;

    }

    function tick(now) {

        const dt = Math.min((now - last) / 16.667, 3);

        last = now;

        const diff = target - current;

        current += diff * (1 - Math.pow(1 - 0.11, dt));

        if (Math.abs(diff) < 0.35) {

            current = target;
            window.scrollTo({ top: current, behavior: "instant" });
            raf = 0;
            return;

        }

        window.scrollTo({ top: current, behavior: "instant" });

        raf = requestAnimationFrame(tick);

    }

    window.addEventListener("wheel", (e) => {

        if (e.ctrlKey || e.defaultPrevented) return;

        if (getComputedStyle(document.body).overflow === "hidden" ||
            getComputedStyle(root).overflow === "hidden") return;

        if (insideScrollable(e.target)) return;

        e.preventDefault();

        let dy = e.deltaY;

        if (e.deltaMode === 1) dy *= 34;
        else if (e.deltaMode === 2) dy *= window.innerHeight;

        if (!raf) {
            current = window.scrollY;
            target = current;
            last = performance.now();
        }

        target = Math.max(0, Math.min(maxScroll(), target + dy));

        if (!raf) raf = requestAnimationFrame(tick);

    }, { passive: false });

    // scroll dari sumber lain (anchor, keyboard, scrollbar) -> sinkronkan
    window.addEventListener("scroll", () => {

        if (raf) return;

        target = current = window.scrollY;

    }, { passive: true });

})();



/* =========================================================
   LIGHTBOX — klik gambar di halaman detail untuk lihat layar penuh
   - gambar "terbang" dari posisi aslinya ke tengah layar (dan kembali saat ditutup)
   - klik gambar = zoom in/out, scroll = zoom, seret = geser
   - tombol layar penuh browser, Esc / klik latar untuk menutup
========================================================= */
(function () {

    const img = document.getElementById("detailImage");

    if (!img) return;

    const holder = img.closest(".detail-image") || img.parentElement;

    const EXPO = "cubic-bezier(.16, 1, .3, 1)";
    const canAnimate = "animate" in Element.prototype && !prefersReducedMotion;

    const text = {
        id: { hint: "Klik untuk layar penuh", help: "Scroll untuk zoom · seret untuk geser · Esc untuk menutup", close: "Tutup", fs: "Layar penuh" },
        en: { hint: "Click for full screen",  help: "Scroll to zoom · drag to pan · Esc to close",              close: "Close", fs: "Full screen" }
    };

    const L = () => text[currentLang] || text.id;

    /* ---------- petunjuk di gambar detail ---------- */

    const hint = document.createElement("button");

    hint.type = "button";
    hint.className = "detail-zoom-hint";
    hint.innerHTML = '<i class="fa-solid fa-expand"></i><span></span>';

    holder.appendChild(hint);

    const refreshHint = () => { hint.querySelector("span").textContent = L().hint; };

    refreshHint();

    holder.addEventListener("mouseenter", refreshHint);

    /* ---------- buka ---------- */

    let lb = null;

    function open() {

        if (lb) return;

        refreshHint();

        const from = img.getBoundingClientRect();

        lb = document.createElement("div");
        lb.className = "lightbox";
        lb.setAttribute("role", "dialog");
        lb.setAttribute("aria-modal", "true");

        lb.innerHTML = `
            <div class="lb-backdrop"></div>
            <div class="lb-stage">
                <div class="lb-zoom"><img class="lb-img" alt=""></div>
            </div>
            <p class="lb-cap"></p>
            <div class="lb-bar">
                <button type="button" class="lb-btn lb-fs" aria-label="${L().fs}" title="${L().fs}"><i class="fa-solid fa-up-right-and-down-left-from-center"></i></button>
                <button type="button" class="lb-btn lb-close" aria-label="${L().close}" title="${L().close}"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <p class="lb-help">${L().help}</p>
        `;

        document.body.appendChild(lb);
        document.documentElement.classList.add("lb-open");

        const backdrop = lb.querySelector(".lb-backdrop");
        const zoom     = lb.querySelector(".lb-zoom");
        const lbImg    = lb.querySelector(".lb-img");
        const fsBtn    = lb.querySelector(".lb-fs");
        const closeBtn = lb.querySelector(".lb-close");

        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt;
        lbImg.draggable = false;

        lb.querySelector(".lb-cap").textContent = img.alt || "";

        /* ----- zoom & geser ----- */

        let s = 1, tx = 0, ty = 0;

        function clamp() {

            const w = lbImg.offsetWidth * s;
            const h = lbImg.offsetHeight * s;

            const mx = Math.max(0, (w - window.innerWidth) / 2 + 40);
            const my = Math.max(0, (h - window.innerHeight) / 2 + 40);

            tx = Math.max(-mx, Math.min(mx, tx));
            ty = Math.max(-my, Math.min(my, ty));

        }

        function apply(smooth) {

            if (s <= 1.001) { s = 1; tx = 0; ty = 0; }

            clamp();

            zoom.style.transition = smooth ? `transform .5s ${EXPO}` : "none";
            zoom.style.transform = `translate(${tx}px, ${ty}px) scale(${s})`;

            lb.classList.toggle("is-zoomed", s > 1.01);

        }

        // zoom ke s2 dengan titik (px, py) tetap di bawah kursor
        function zoomAt(s2, px, py, smooth) {

            const cx = window.innerWidth / 2;
            const cy = window.innerHeight / 2;

            const ix = (px - cx - tx) / s;
            const iy = (py - cy - ty) / s;

            s = Math.max(1, Math.min(5, s2));

            tx = px - cx - ix * s;
            ty = py - cy - iy * s;

            apply(smooth);

        }

        lb.addEventListener("wheel", (e) => {

            e.preventDefault();

            zoomAt(s * Math.exp(-e.deltaY * 0.0016), e.clientX, e.clientY, false);

        }, { passive: false });

        let down = null;

        lbImg.addEventListener("pointerdown", (e) => {

            down = { x: e.clientX, y: e.clientY, tx, ty, moved: false };

            lbImg.setPointerCapture(e.pointerId);

        });

        lbImg.addEventListener("pointermove", (e) => {

            if (!down) return;

            const dx = e.clientX - down.x;
            const dy = e.clientY - down.y;

            if (Math.hypot(dx, dy) > 4) down.moved = true;

            if (down.moved && s > 1) {

                tx = down.tx + dx;
                ty = down.ty + dy;

                apply(false);
                lb.classList.add("is-dragging");

            }

        });

        lbImg.addEventListener("pointerup", (e) => {

            lb.classList.remove("is-dragging");

            if (down && !down.moved) {

                // klik biasa: zoom in / out
                if (s > 1.05) zoomAt(1, e.clientX, e.clientY, true);
                else zoomAt(2.4, e.clientX, e.clientY, true);

            }

            down = null;

        });

        /* ----- layar penuh browser ----- */

        function syncFs() {

            fsBtn.firstElementChild.className = document.fullscreenElement
                ? "fa-solid fa-down-left-and-up-right-to-center"
                : "fa-solid fa-up-right-and-down-left-from-center";

        }

        fsBtn.addEventListener("click", () => {

            if (document.fullscreenElement) document.exitFullscreen();
            else if (lb.requestFullscreen) lb.requestFullscreen().catch(() => {});

        });

        document.addEventListener("fullscreenchange", syncFs);

        if (!document.fullscreenEnabled) fsBtn.style.display = "none";

        /* ----- tutup ----- */

        let closing = false;

        function close() {

            if (closing) return;

            closing = true;

            document.removeEventListener("keydown", onKey);
            document.removeEventListener("fullscreenchange", syncFs);

            if (document.fullscreenElement) document.exitFullscreen().catch(() => {});

            lb.classList.remove("is-in");

            const finish = () => {

                lb.remove();
                lb = null;

                document.documentElement.classList.remove("lb-open");

            };

            if (!canAnimate) { finish(); return; }

            // kembali ke posisi gambar asal (kalau masih terlihat)
            s = 1; tx = 0; ty = 0;
            apply(false);

            const to = img.getBoundingClientRect();
            const vis = to.bottom > 0 && to.top < window.innerHeight && to.width > 0;

            let anim;

            if (vis) {

                const f = lbImg.getBoundingClientRect();

                const dx = (to.left + to.width / 2) - (f.left + f.width / 2);
                const dy = (to.top + to.height / 2) - (f.top + f.height / 2);
                const u = Math.min(to.width / f.width, to.height / f.height);

                anim = lbImg.animate(
                    [
                        { transform: "translate(0, 0) scale(1)", opacity: 1 },
                        { transform: `translate(${dx}px, ${dy}px) scale(${u})`, opacity: 0.2 }
                    ],
                    { duration: 520, easing: "cubic-bezier(.5, 0, .2, 1)", fill: "forwards" }
                );

            } else {

                anim = lbImg.animate(
                    [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.94)" }],
                    { duration: 320, easing: "ease-in", fill: "forwards" }
                );

            }

            anim.finished.then(finish, finish);

        }

        function onKey(e) {

            if (e.key === "Escape") close();

        }

        document.addEventListener("keydown", onKey);

        closeBtn.addEventListener("click", close);

        // klik di area kosong (bukan gambar) menutup
        lb.querySelector(".lb-stage").addEventListener("click", (e) => {

            if (e.target === e.currentTarget || e.target === zoom) close();

        });

        backdrop.addEventListener("click", close);

        /* ----- animasi masuk: gambar terbang dari posisi aslinya ----- */

        const start = () => {

            lb.classList.add("is-in");

            if (!canAnimate) return;

            const f = lbImg.getBoundingClientRect();

            if (!f.width || !from.width) return;

            const dx = (from.left + from.width / 2) - (f.left + f.width / 2);
            const dy = (from.top + from.height / 2) - (f.top + f.height / 2);
            const u = Math.min(from.width / f.width, from.height / f.height);

            lbImg.animate(
                [
                    { transform: `translate(${dx}px, ${dy}px) scale(${u})`, opacity: 0.35 },
                    { transform: "translate(0, 0) scale(1)", opacity: 1 }
                ],
                { duration: 800, easing: EXPO }
            );

        };

        (lbImg.decode ? lbImg.decode() : Promise.resolve()).catch(() => {}).then(start);

        closeBtn.focus({ preventScroll: true });

    }

    holder.addEventListener("click", open);

})();



/* =========================================================
   ORBITAL SATELLITES — setiap halaman (beranda, tentang, keahlian, jasa,
   portofolio, detail, kontak, footer) punya sistem "tata surya mini":
   inti bercahaya dengan kilau bintang & cincin denyut, satelit berjejak komet
   di orbit elips miring, sebagian planet bercincin atau punya bulan, debu
   bintang + garis rasi, dan bintang jatuh yang melintas sesekali.
   Tiap halaman punya palet warna sendiri (es / aurora / nebula).
   Satelit tertarik ke kursor (gravitasi) dan seluruh sistem sedikit bergeser (parallax).
========================================================= */
(function () {

    if (prefersReducedMotion) return;

    const TARGETS = ["#home", "#about", "#skills", "#services", "#portfolio", "#detail", "#contact", ".footer"];
    const THEMES = ["ice", "aurora", "nebula"];

    const PAL = {
        dark: {
            ice:    [[130, 240, 255], [96, 184, 255],  [82, 132, 255],  [160, 150, 255], [225, 246, 255]],
            aurora: [[110, 255, 214], [90, 220, 255],  [96, 170, 255],  [170, 150, 255], [225, 255, 246]],
            nebula: [[200, 140, 255], [255, 140, 210], [130, 160, 255], [120, 230, 255], [255, 235, 250]]
        },
        light: {
            ice:    [[16, 120, 230], [40, 160, 255],  [10, 90, 200],   [90, 110, 240],  [60, 180, 255]],
            aurora: [[0, 170, 140],  [20, 150, 230],  [30, 110, 220],  [100, 90, 230],  [40, 190, 200]],
            nebula: [[130, 60, 230], [220, 60, 160],  [50, 100, 230],  [10, 150, 220],  [160, 80, 220]]
        }
    };

    const isDark = () => document.documentElement.getAttribute("data-theme") === "dark";
    const rand = (a, b) => a + Math.random() * (b - a);
    const rgba = (c, a) => `rgba(${c[0] | 0}, ${c[1] | 0}, ${c[2] | 0}, ${a})`;

    function glowSprite(c) {

        const s = 64;
        const cv = document.createElement("canvas");
        cv.width = cv.height = s;

        const g = cv.getContext("2d");
        const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);

        gr.addColorStop(0,    rgba(c, 1));
        gr.addColorStop(0.28, rgba(c, 0.55));
        gr.addColorStop(1,    rgba(c, 0));

        g.fillStyle = gr;
        g.fillRect(0, 0, s, s);

        return cv;

    }

    const GLOW = { dark: {}, light: {} };

    THEMES.forEach((name) => {
        GLOW.dark[name]  = PAL.dark[name].map(glowSprite);
        GLOW.light[name] = PAL.light[name].map(glowSprite);
    });

    const insts = [];

    /* ---------- bangun sistem untuk ukuran tertentu ---------- */

    function build(inst) {

        const { w, h } = inst;

        const scale = Math.max(0.6, Math.min(1.15, Math.min(w, h * 1.1) / 900));
        const n = Math.max(2, Math.min(4, Math.round(h / 650) + 1));

        inst.systems = [];

        for (let i = 0; i < n; i++) {

            const left = i % 2 === 0;

            const sys = {
                x: w * (left ? rand(0.06, 0.18) : rand(0.82, 0.94)),
                y: h * ((i + 0.5) / n) + rand(-0.05, 0.05) * h,
                depth: rand(0.6, 1.2),
                pulse: rand(0, 6),
                drift: rand(0, 6),
                maxA: 0,
                sats: []
            };

            const count = 3 + Math.floor(rand(0, 3));

            for (let k = 0; k < count; k++) {

                const size = rand(2.4, 4.8);
                const a = rand(80, 230) * scale;

                sys.maxA = Math.max(sys.maxA, a);

                sys.sats.push({
                    a,
                    e: rand(0.42, 0.78),
                    tilt: rand(0, Math.PI),
                    sp: rand(0.28, 0.7) * (Math.random() < 0.5 ? -1 : 1),
                    ph: rand(0, Math.PI * 2),
                    th: 0,
                    size,
                    c: Math.floor(rand(0, 5)),
                    trail: [],
                    ring: size > 3.4 && Math.random() < 0.5,       // planet bercincin
                    ringTilt: rand(-0.7, 0.7),
                    moon: Math.random() < 0.38
                        ? { r: rand(14, 24), sp: rand(2.2, 3.6), ph: rand(0, 6), th: 0, trail: [] }
                        : null
                });

            }

            inst.systems.push(sys);

        }

        // debu bintang
        const nd = Math.max(26, Math.min(110, Math.floor((w * h) / 21000)));

        inst.dust = [];

        for (let i = 0; i < nd; i++) {

            inst.dust.push({
                x: rand(0, w),
                y: rand(0, h),
                vx: rand(-0.012, 0.012) * 60,
                vy: rand(-0.012, 0.012) * 60,
                r: rand(0.6, 1.7),
                tw: rand(0, 6),
                c: Math.floor(rand(0, 5)),
                z: rand(0.3, 1)
            });

        }

        inst.meteors = [];
        inst.nextMeteor = 0;

    }

    /* ---------- pasang canvas ke tiap halaman ---------- */

    TARGETS.forEach((sel, idx) => {

        const sec = document.querySelector(sel);
        if (!sec) return;

        const canvas = document.createElement("canvas");
        canvas.className = "pg-orbits" + (sel === "#home" ? " pg-orbits-hero" : "");
        canvas.setAttribute("aria-hidden", "true");

        if (getComputedStyle(sec).position === "static") sec.style.position = "relative";

        if (sel === "#home") {

            const stars = sec.querySelector(".hero-stars");
            if (stars) stars.after(canvas);
            else sec.prepend(canvas);

        } else {

            sec.style.isolation = "isolate";
            sec.prepend(canvas);

        }

        const inst = {
            sec, canvas,
            ctx: canvas.getContext("2d"),
            theme: THEMES[idx % THEMES.length],
            w: 0, h: 0, dpr: 1,
            vis: false,
            px: 0, py: 0,
            systems: [], dust: [], meteors: [], nextMeteor: 0
        };

        insts.push(inst);

        const resize = () => {

            const w = sec.clientWidth;
            const h = sec.clientHeight;

            if (!w || !h) return;

            const changed = Math.abs(w - inst.w) > inst.w * 0.05 || Math.abs(h - inst.h) > inst.h * 0.05;

            inst.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
            inst.w = w;
            inst.h = h;

            canvas.width = Math.round(w * inst.dpr);
            canvas.height = Math.round(h * inst.dpr);

            inst.ctx.setTransform(inst.dpr, 0, 0, inst.dpr, 0, 0);

            if (changed || !inst.systems.length) build(inst);

        };

        resize();

        if ("ResizeObserver" in window) new ResizeObserver(resize).observe(sec);
        else window.addEventListener("resize", resize);

        new IntersectionObserver((es) => {

            inst.vis = es[0].isIntersecting;
            if (inst.vis) wakeLoop();

        }, { rootMargin: "100px 0px" }).observe(sec);

    });

    /* ---------- gambar ---------- */

    const TRAIL_LEN = 34;

    // kecepatan scroll (px/detik) -> satelit ikut melaju
    let lastY = window.scrollY, scrollV = 0;

    function draw(inst, t, dt, boost, bt) {

        const { ctx, w, h } = inst;

        const dark = isDark();
        const mode = dark ? "dark" : "light";
        const pal = PAL[mode][inst.theme];
        const glow = GLOW[mode][inst.theme];

        const rect = inst.sec.getBoundingClientRect();
        const cur = window.__auraCursor;
        const hasCur = !!(cur && cur.on);

        const cx = hasCur ? cur.x - rect.left : -9999;
        const cy = hasCur ? cur.y - rect.top : -9999;

        // parallax halus mengikuti posisi kursor di layar
        const tpx = hasCur ? (cur.x - window.innerWidth / 2) * 0.03 : 0;
        const tpy = hasCur ? (cur.y - window.innerHeight / 2) * 0.03 : 0;

        inst.px += (tpx - inst.px) * Math.min(1, dt * 3);
        inst.py += (tpy - inst.py) * Math.min(1, dt * 3);

        ctx.clearRect(0, 0, w, h);
        ctx.globalCompositeOperation = dark ? "lighter" : "source-over";

        const A = dark ? 1 : 0.75;

        const bass = bt.on ? bt.bass : 0;
        const mid  = bt.on ? bt.mid : 0;
        const high = bt.on ? bt.high : 0;

        const speedMul = 1 + mid * 0.55 + boost * 1.4;

        /* ----- debu + rasi ----- */

        const dust = inst.dust;

        for (const d of dust) {

            d.x += d.vx * dt;
            d.y += d.vy * dt;

            if (d.x < -10) d.x = w + 10; else if (d.x > w + 10) d.x = -10;
            if (d.y < -10) d.y = h + 10; else if (d.y > h + 10) d.y = -10;

            d._x = d.x + inst.px * d.z * 1.4;
            d._y = d.y + inst.py * d.z * 1.4;

        }

        ctx.lineWidth = 0.6;

        for (let i = 0; i < dust.length; i++) {

            const a = dust[i];

            for (let j = i + 1; j < dust.length; j++) {

                const b = dust[j];
                const dx = a._x - b._x;
                const dy = a._y - b._y;

                if (dx > 120 || dx < -120 || dy > 120 || dy < -120) continue;

                const d2 = dx * dx + dy * dy;
                if (d2 > 14400) continue;

                const k = 1 - Math.sqrt(d2) / 120;

                ctx.strokeStyle = rgba(pal[0], k * (0.15 + bass * 0.14) * A);
                ctx.beginPath();
                ctx.moveTo(a._x, a._y);
                ctx.lineTo(b._x, b._y);
                ctx.stroke();

            }

        }

        for (const d of dust) {

            const tw = 0.55 + 0.45 * Math.sin(t * 1.6 + d.tw);

            // dekat kursor = lebih terang
            const near = hasCur ? Math.max(0, 1 - Math.hypot(d._x - cx, d._y - cy) / 170) : 0;
            const s = (d.r * 6 + near * 10) * (0.7 + tw * 0.5);

            ctx.globalAlpha = Math.min(1, 0.24 + tw * 0.35 + near * 0.55 + high * 0.3) * A;
            ctx.drawImage(glow[d.c], d._x - s / 2, d._y - s / 2, s, s);

        }

        ctx.globalAlpha = 1;

        /* ----- bintang jatuh ----- */

        if (!inst.nextMeteor) inst.nextMeteor = t + rand(1.2, 4);

        if (t > inst.nextMeteor && inst.meteors.length < 2) {

            const fromLeft = Math.random() < 0.5;
            const ang = rand(0.3, 0.75);
            const sp = rand(560, 940);

            inst.meteors.push({
                x: fromLeft ? rand(-40, w * 0.55) : rand(w * 0.45, w + 40),
                y: rand(-70, h * 0.2),
                dx: (fromLeft ? 1 : -1) * Math.cos(ang),
                dy: Math.sin(ang),
                sp,
                len: rand(130, 240),
                c: Math.floor(rand(0, 4))
            });

            inst.nextMeteor = t + rand(3.5, 8) - high * 2;

        }

        ctx.lineCap = "round";

        for (let i = inst.meteors.length - 1; i >= 0; i--) {

            const m = inst.meteors[i];

            m.x += m.dx * m.sp * dt;
            m.y += m.dy * m.sp * dt;

            if (m.x < -320 || m.x > w + 320 || m.y > h + 320) {
                inst.meteors.splice(i, 1);
                continue;
            }

            const tx = m.x - m.dx * m.len;
            const ty = m.y - m.dy * m.len;
            const g = ctx.createLinearGradient(m.x, m.y, tx, ty);

            g.addColorStop(0,   rgba(pal[4], 0.95 * A));
            g.addColorStop(0.3, rgba(pal[m.c], 0.5 * A));
            g.addColorStop(1,   rgba(pal[m.c], 0));

            ctx.strokeStyle = g;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(m.x, m.y);
            ctx.lineTo(tx, ty);
            ctx.stroke();

            ctx.globalAlpha = A;
            ctx.drawImage(glow[4], m.x - 11, m.y - 11, 22, 22);
            ctx.globalAlpha = 1;

        }

        /* ----- tata surya ----- */

        for (const sys of inst.systems) {

            const sx = sys.x + Math.sin(t * 0.18 + sys.drift) * 14 + inst.px * sys.depth;
            const sy = sys.y + Math.cos(t * 0.15 + sys.drift) * 12 + inst.py * sys.depth;

            // cincin denyut yang merambat keluar dari inti
            ctx.lineWidth = 1;

            for (let k = 0; k < 2; k++) {

                const u = (t * 0.16 + sys.pulse * 0.17 + k * 0.5) % 1;

                ctx.strokeStyle = rgba(pal[0], Math.pow(1 - u, 2) * 0.24 * (1 + bass) * A);
                ctx.beginPath();
                ctx.arc(sx, sy, 12 + u * sys.maxA * 1.2, 0, Math.PI * 2);
                ctx.stroke();

            }

            // inti
            const pulse = 0.85 + 0.15 * Math.sin(t * 1.3 + sys.pulse);
            const coreS = 150 * pulse * (1 + bass * 0.65);

            ctx.globalAlpha = Math.min(1, 0.55 + bass * 0.4) * A;
            ctx.drawImage(glow[1], sx - coreS / 2, sy - coreS / 2, coreS, coreS);

            ctx.globalAlpha = 0.95 * A;
            ctx.drawImage(glow[4], sx - 11, sy - 11, 22, 22);

            // kilau bintang di inti (berputar pelan)
            const fl = 30 + 12 * Math.sin(t * 1.7 + sys.pulse) + bass * 24;
            const rot = t * 0.22 + sys.drift;

            ctx.globalAlpha = 0.5 * A;
            ctx.strokeStyle = rgba(pal[4], 1);
            ctx.lineWidth = 1.1;
            ctx.beginPath();

            for (let k = 0; k < 2; k++) {

                const a = rot + k * Math.PI / 2;
                const len = fl * (k ? 0.65 : 1);

                ctx.moveTo(sx - Math.cos(a) * len, sy - Math.sin(a) * len);
                ctx.lineTo(sx + Math.cos(a) * len, sy + Math.sin(a) * len);

            }

            ctx.stroke();
            ctx.globalAlpha = 1;

            // jejak orbit tipis (putus-putus)
            ctx.setLineDash([2, 11]);
            ctx.lineWidth = 0.8;

            for (const s of sys.sats) {

                ctx.strokeStyle = rgba(pal[s.c], 0.13 * A);
                ctx.beginPath();
                ctx.ellipse(sx, sy, s.a, s.a * s.e, s.tilt, 0, Math.PI * 2);
                ctx.stroke();

            }

            ctx.setLineDash([]);

            // hitung posisi satelit (+ gravitasi kursor), urut berdasarkan kedalaman
            const live = [];

            for (const s of sys.sats) {

                s.th += s.sp * dt * speedMul;

                const th = s.ph + s.th;
                const ex = s.a * Math.cos(th);
                const ey = s.a * s.e * Math.sin(th);
                const ct = Math.cos(s.tilt), st = Math.sin(s.tilt);

                let x = sx + ex * ct - ey * st;
                let y = sy + ex * st + ey * ct;

                const z = Math.sin(th); // -1 belakang, 1 depan

                let pull = 0;

                if (hasCur) {

                    const dx = cx - x;
                    const dy = cy - y;
                    const dist = Math.hypot(dx, dy) || 1;

                    if (dist < 190) {

                        pull = Math.pow(1 - dist / 190, 2);
                        x += (dx / dist) * pull * 46;
                        y += (dy / dist) * pull * 46;

                    }

                }

                s.trail.unshift({ x, y });
                if (s.trail.length > TRAIL_LEN) s.trail.pop();

                live.push({ s, x, y, z, pull });

            }

            live.sort((p, q) => p.z - q.z);

            for (const p of live) {

                const s = p.s;
                const front = 0.65 + (p.z + 1) * 0.25;   // 0.65 .. 1.15
                const col = pal[s.c];

                // ekor komet
                ctx.lineCap = "round";

                for (let i = 0; i < s.trail.length - 1; i++) {

                    const u = i / (s.trail.length - 1);
                    const a0 = s.trail[i], a1 = s.trail[i + 1];

                    ctx.strokeStyle = rgba(col, Math.pow(1 - u, 1.4) * 0.7 * front * A);
                    ctx.lineWidth = Math.max(0.3, s.size * 0.9 * (1 - u) * front);
                    ctx.beginPath();
                    ctx.moveTo(a0.x, a0.y);
                    ctx.lineTo(a1.x, a1.y);
                    ctx.stroke();

                }

                // kepala
                const hs = (s.size * 8 + p.pull * 18 + bass * 10) * front;

                ctx.globalAlpha = Math.min(1, 0.9 + p.pull * 0.15) * A;
                ctx.drawImage(glow[s.c], p.x - hs / 2, p.y - hs / 2, hs, hs);

                ctx.globalAlpha = A;
                ctx.fillStyle = dark ? "#ffffff" : rgba(pal[2], 1);
                ctx.beginPath();
                ctx.arc(p.x, p.y, s.size * 0.46 * front, 0, Math.PI * 2);
                ctx.fill();

                // cincin planet
                if (s.ring) {

                    ctx.globalAlpha = 0.75 * A;
                    ctx.strokeStyle = rgba(pal[(s.c + 1) % 5], 1);
                    ctx.lineWidth = 1.3;
                    ctx.beginPath();
                    ctx.ellipse(p.x, p.y, s.size * 3.5 * front, s.size * 1.1 * front, s.tilt + s.ringTilt, 0, Math.PI * 2);
                    ctx.stroke();

                }

                // kilau silang saat di depan / dekat kursor
                const flr = Math.max(0, p.z) * 0.5 + p.pull;

                if (flr > 0.2) {

                    const L = (5 + s.size * 2.4) * flr * 1.3;

                    ctx.globalAlpha = Math.min(1, flr) * 0.75 * A;
                    ctx.strokeStyle = rgba(col, 1);
                    ctx.lineWidth = 0.9;
                    ctx.beginPath();
                    ctx.moveTo(p.x - L, p.y); ctx.lineTo(p.x + L, p.y);
                    ctx.moveTo(p.x, p.y - L); ctx.lineTo(p.x, p.y + L);
                    ctx.stroke();

                }

                ctx.globalAlpha = 1;

                // bulan kecil
                if (s.moon) {

                    const m = s.moon;

                    m.th += m.sp * dt * speedMul;

                    const mth = m.ph + m.th;
                    const mx = p.x + Math.cos(mth) * m.r;
                    const my = p.y + Math.sin(mth) * m.r * 0.7;

                    m.trail.unshift({ x: mx, y: my });
                    if (m.trail.length > 12) m.trail.pop();

                    for (let i = 0; i < m.trail.length - 1; i++) {

                        const u = i / (m.trail.length - 1);

                        ctx.strokeStyle = rgba(pal[(s.c + 2) % 5], (1 - u) * 0.45 * A);
                        ctx.lineWidth = Math.max(0.3, 1.5 * (1 - u));
                        ctx.beginPath();
                        ctx.moveTo(m.trail[i].x, m.trail[i].y);
                        ctx.lineTo(m.trail[i + 1].x, m.trail[i + 1].y);
                        ctx.stroke();

                    }

                    ctx.globalAlpha = 0.95 * A;
                    ctx.drawImage(glow[(s.c + 2) % 5], mx - 6, my - 6, 12, 12);
                    ctx.globalAlpha = 1;

                }

            }

        }

        ctx.globalCompositeOperation = "source-over";

    }

    let last = performance.now();

    function loop(now) {

        const dt = Math.min((now - last) / 1000, 0.05);

        last = now;

        const y = window.scrollY;

        scrollV += ((Math.abs(y - lastY) / Math.max(dt, 0.001)) - scrollV) * Math.min(1, dt * 6);
        lastY = y;

        const boost = Math.min(2.2, scrollV / 900);
        const bt = window.__beat || { on: false, bass: 0, mid: 0, high: 0 };

        let anyVisible = false;

        for (const inst of insts) {

            if (inst.vis) {
                draw(inst, now / 1000, dt, boost, bt);
                anyVisible = true;
            }

        }

        // hemat CPU: berhenti kalau tidak ada halaman yang terlihat
        if (anyVisible) requestAnimationFrame(loop);
        else looping = false;

    }

    let looping = false;

    function wakeLoop() {

        if (looping) return;

        looping = true;
        last = performance.now();
        lastY = window.scrollY;
        requestAnimationFrame(loop);

    }

    wakeLoop();

})();



/* =========================================================
   HALAMAN JASA — partikel "jaringan data" modern:
   titik-titik yang saling terhubung garis, paket data yang berlari di
   sepanjang garis, simbol kode yang melayang naik, dan kursor sebagai
   simpul yang menolak sekaligus menyambung titik di dekatnya.
   Klik = gelombang kejut. Kartu punya tilt 3D + sorot cahaya mengikuti kursor.
========================================================= */
(function () {

    const sec = document.getElementById("services");

    if (!sec) return;

    /* ---------- tilt + spotlight kartu, pesan WhatsApp ---------- */

    const WA = "https://wa.me/6285220245410?text=";

    sec.querySelectorAll(".svc-card").forEach((card) => {

        if (hasFinePointer) {

            card.addEventListener("pointermove", (e) => {

                const r = card.getBoundingClientRect();
                const x = (e.clientX - r.left) / r.width;
                const y = (e.clientY - r.top) / r.height;

                card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
                card.style.setProperty("--my", (y * 100).toFixed(1) + "%");

                card.style.transform =
                    `perspective(1000px) rotateX(${((0.5 - y) * 9).toFixed(2)}deg) ` +
                    `rotateY(${((x - 0.5) * 11).toFixed(2)}deg) translateY(-6px)`;

            });

            card.addEventListener("pointerleave", () => { card.style.transform = ""; });

        }

        const order = card.querySelector(".svc-btn");

        if (order) {

            order.addEventListener("click", () => {

                const name = card.querySelector("h3").textContent.trim();

                const msg = currentLang === "en"
                    ? `Hello, I'm interested in your "${name}" website service.`
                    : `Halo, saya tertarik dengan jasa pembuatan website "${name}".`;

                order.href = WA + encodeURIComponent(msg);

            });

        }

    });

    const ctaBtn = sec.querySelector(".svc-cta-btn");

    if (ctaBtn) {

        ctaBtn.addEventListener("click", () => {

            ctaBtn.href = WA + encodeURIComponent(currentLang === "en"
                ? "Hello, I'd like to discuss a website project."
                : "Halo, saya ingin diskusi tentang pembuatan website.");

        });

    }

    if (prefersReducedMotion) return;

    /* ---------- canvas jaringan ---------- */

    const cv = document.createElement("canvas");

    cv.className = "svc-net";
    cv.setAttribute("aria-hidden", "true");

    const aurora = sec.querySelector(".svc-aurora");

    if (aurora) aurora.after(cv);
    else sec.prepend(cv);

    const ctx = cv.getContext("2d");

    const PAL = {
        dark:  { line: [119, 194, 253], dots: [[119, 194, 253], [143, 155, 255], [130, 240, 255], [225, 246, 255]], glyph: [150, 200, 255] },
        light: { line: [23, 100, 175],  dots: [[23, 100, 175], [74, 100, 230], [16, 140, 220], [10, 70, 150]],     glyph: [30, 90, 160] }
    };

    const isDark = () => document.documentElement.getAttribute("data-theme") === "dark";
    const rand = (a, b) => a + Math.random() * (b - a);
    const rgba = (c, a) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a})`;

    const GLYPHS = ["</>", "{ }", "=>", "#", "01", "www", "();", "<div>", "css", "js", ".html", "</p>", "&&", "[ ]"];

    let w = 0, h = 0, dpr = 1, vis = false;
    let parts = [], glyphs = [], packets = [];
    let lastPacket = 0;

    function build() {

        const n = Math.max(38, Math.min(120, Math.floor((w * h) / 12500)));

        parts = [];
        glyphs = [];
        packets = [];

        for (let i = 0; i < n; i++) {

            parts.push({
                x: rand(0, w), y: rand(0, h),
                vx: rand(-0.28, 0.28), vy: rand(-0.28, 0.28),
                r: rand(1.1, 2.6),
                c: Math.floor(rand(0, 4)),
                ph: rand(0, 6.28)
            });

        }

        const ng = Math.max(10, Math.min(26, Math.floor(w / 80)));

        for (let i = 0; i < ng; i++) {

            glyphs.push({
                x: rand(0, w), y: rand(0, h),
                vy: -rand(0.12, 0.4),
                txt: GLYPHS[Math.floor(rand(0, GLYPHS.length))],
                size: rand(11, 20),
                a: rand(0.06, 0.16),
                z: rand(0.4, 1),
                ph: rand(0, 6.28)
            });

        }

    }

    function resize() {

        const nw = sec.clientWidth;
        const nh = sec.clientHeight;

        if (!nw || !nh) return;

        const changed = Math.abs(nw - w) > w * 0.08 || Math.abs(nh - h) > h * 0.08;

        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        w = nw;
        h = nh;

        cv.width = Math.round(w * dpr);
        cv.height = Math.round(h * dpr);

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        if (changed || !parts.length) build();

    }

    resize();

    if ("ResizeObserver" in window) new ResizeObserver(resize).observe(sec);
    else window.addEventListener("resize", resize);

    new IntersectionObserver((es) => { vis = es[0].isIntersecting; if (vis) wakeLoop(); }, { rootMargin: "120px 0px" }).observe(sec);

    /* ---------- klik = gelombang kejut ---------- */

    window.addEventListener("mousedown", (e) => {

        if (!vis) return;

        const r = sec.getBoundingClientRect();
        const cx = e.clientX - r.left;
        const cy = e.clientY - r.top;

        if (cy < 0 || cy > r.height) return;

        for (const p of parts) {

            const dx = p.x - cx;
            const dy = p.y - cy;
            const d = Math.hypot(dx, dy) || 1;

            if (d < 280) {

                const f = Math.pow(1 - d / 280, 1.5) * 7;

                p.vx += (dx / d) * f;
                p.vy += (dy / d) * f;

            }

        }

    });

    /* ---------- gambar ---------- */

    const LINK = 128;

    function draw(t, dt, bt) {

        const dark = isDark();
        const pal = PAL[dark ? "dark" : "light"];
        const A = dark ? 1 : 0.75;

        const bass = bt.on ? bt.bass : 0;
        const high = bt.on ? bt.high : 0;

        const rect = sec.getBoundingClientRect();
        const cur = window.__auraCursor;
        const hasCur = !!(cur && cur.on);
        const mx = hasCur ? cur.x - rect.left : -9999;
        const my = hasCur ? cur.y - rect.top : -9999;
        const mouseIn = hasCur && my > -40 && my < rect.height + 40;

        ctx.clearRect(0, 0, w, h);
        ctx.globalCompositeOperation = dark ? "lighter" : "source-over";

        /* simbol kode melayang */
        ctx.textAlign = "center";

        for (const g of glyphs) {

            g.y += g.vy * dt * 60 * g.z;

            if (g.y < -30) { g.y = h + 30; g.x = rand(0, w); }

            const px = mouseIn ? (mx - w / 2) * -0.02 * g.z : 0;

            ctx.font = `${g.size}px "JetBrains Mono", monospace`;
            ctx.fillStyle = rgba(pal.glyph, g.a * (0.7 + 0.3 * Math.sin(t * 0.8 + g.ph)) * A);
            ctx.fillText(g.txt, g.x + px, g.y);

        }

        /* gerak titik */
        for (const p of parts) {

            // gesekan agar dorongan klik mereda
            p.vx *= Math.pow(0.985, dt * 60);
            p.vy *= Math.pow(0.985, dt * 60);

            // kecepatan jelajah minimum
            const sp = Math.hypot(p.vx, p.vy);

            if (sp < 0.12) { p.vx += rand(-0.02, 0.02); p.vy += rand(-0.02, 0.02); }

            if (mouseIn) {

                const dx = p.x - mx;
                const dy = p.y - my;
                const d = Math.hypot(dx, dy);

                if (d < 130 && d > 0.1) {

                    const f = (1 - d / 130) * 0.9;

                    p.vx += (dx / d) * f * dt * 60 * 0.12;
                    p.vy += (dy / d) * f * dt * 60 * 0.12;

                }

            }

            p.x += p.vx * dt * 60;
            p.y += p.vy * dt * 60;

            if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
            if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;

        }

        /* garis jaringan */
        const reach = LINK * (1 + bass * 0.35);

        ctx.lineWidth = 0.8;

        const pairs = [];

        for (let i = 0; i < parts.length; i++) {

            const a = parts[i];

            for (let j = i + 1; j < parts.length; j++) {

                const b = parts[j];
                const dx = a.x - b.x;

                if (dx > reach || dx < -reach) continue;

                const dy = a.y - b.y;

                if (dy > reach || dy < -reach) continue;

                const d = Math.hypot(dx, dy);

                if (d > reach) continue;

                const k = 1 - d / reach;

                ctx.strokeStyle = rgba(pal.line, k * (0.24 + bass * 0.18) * A);
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();

                if (k > 0.45) pairs.push([a, b]);

            }

        }

        /* kursor sebagai simpul: menyambung titik terdekat */
        if (mouseIn) {

            for (const p of parts) {

                const d = Math.hypot(p.x - mx, p.y - my);

                if (d < 170) {

                    const k = 1 - d / 170;

                    ctx.strokeStyle = rgba(pal.dots[2], k * 0.55 * A);
                    ctx.lineWidth = 0.9;
                    ctx.beginPath();
                    ctx.moveTo(mx, my);
                    ctx.lineTo(p.x, p.y);
                    ctx.stroke();

                }

            }

        }

        /* paket data berlari di garis */
        if (t - lastPacket > 0.32 && pairs.length && packets.length < 16) {

            lastPacket = t;

            const [a, b] = pairs[Math.floor(Math.random() * pairs.length)];

            packets.push({ a, b, u: 0, sp: rand(0.7, 1.5), c: Math.floor(rand(0, 4)) });

        }

        for (let i = packets.length - 1; i >= 0; i--) {

            const k = packets[i];

            k.u += k.sp * dt;

            if (k.u >= 1) { packets.splice(i, 1); continue; }

            const x = k.a.x + (k.b.x - k.a.x) * k.u;
            const y = k.a.y + (k.b.y - k.a.y) * k.u;

            // ekor pendek
            const u2 = Math.max(0, k.u - 0.18);
            const x2 = k.a.x + (k.b.x - k.a.x) * u2;
            const y2 = k.a.y + (k.b.y - k.a.y) * u2;

            const grad = ctx.createLinearGradient(x2, y2, x, y);

            grad.addColorStop(0, rgba(pal.dots[k.c], 0));
            grad.addColorStop(1, rgba(pal.dots[k.c], 0.95 * A));

            ctx.strokeStyle = grad;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x2, y2);
            ctx.lineTo(x, y);
            ctx.stroke();

            ctx.fillStyle = rgba(pal.dots[k.c], A);
            ctx.beginPath();
            ctx.arc(x, y, 2.2, 0, 6.283);
            ctx.fill();

        }

        /* titik-titik */
        for (const p of parts) {

            const tw = 0.6 + 0.4 * Math.sin(t * 1.4 + p.ph);
            const r = p.r * (1 + bass * 0.45 + high * 0.2) * (0.85 + tw * 0.3);

            ctx.fillStyle = rgba(pal.dots[p.c], (0.5 + tw * 0.4) * A);
            ctx.beginPath();
            ctx.arc(p.x, p.y, r, 0, 6.283);
            ctx.fill();

            // halo tipis
            ctx.fillStyle = rgba(pal.dots[p.c], 0.08 * A);
            ctx.beginPath();
            ctx.arc(p.x, p.y, r * 3.4, 0, 6.283);
            ctx.fill();

        }

        ctx.globalCompositeOperation = "source-over";

    }

    let last = performance.now();

    function loop(now) {

        const dt = Math.min((now - last) / 1000, 0.05);

        last = now;

        if (vis) draw(now / 1000, dt, window.__beat || { on: false, bass: 0, high: 0 });

        // hemat CPU: berhenti saat section jasa tidak terlihat
        if (vis) requestAnimationFrame(loop);
        else looping = false;

    }

    let looping = false;

    function wakeLoop() {

        if (looping) return;

        looping = true;
        last = performance.now();
        requestAnimationFrame(loop);

    }

})();



/* =========================================================
   MUSIK LATAR — soundtrack "adem" (ambient tenang) orisinal,
   dibuat langsung di browser lewat Web Audio: pad lembut, piano halus,
   lonceng angin, dan hembusan angin. Tanpa file audio, tanpa hak cipta.
   Browser melarang autoplay, jadi musik mulai setelah klik/ketuk pertama.
========================================================= */
(function () {

    const LS = {
        get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
        set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* abaikan */ } }
    };

    const TRACK = { title: "Embun Pagi" };

    const TXT = {
        id: { play: "Putar musik", pause: "Jeda musik", hint: "Klik di mana saja untuk memutar musik", sub: "Ambient adem · dibuat di browser", vol: "Volume" },
        en: { play: "Play music", pause: "Pause music", hint: "Click anywhere to start the music",      sub: "Calm ambient · made in your browser", vol: "Volume" }
    };

    const L = () => TXT[currentLang] || TXT.id;

    /* ---------- UI ---------- */

    const el = document.createElement("div");

    el.className = "music-player";
    el.innerHTML = `
        <button type="button" class="music-btn" aria-pressed="false">
            <span class="music-eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
        </button>
        <div class="music-info">
            <b class="music-title"></b>
            <small class="music-sub"></small>
        </div>
        <input type="range" class="music-vol" min="0" max="100" step="1">
        <span class="music-hint"></span>
    `;

    document.body.appendChild(el);

    const btn   = el.querySelector(".music-btn");
    const vol   = el.querySelector(".music-vol");
    const sub   = el.querySelector(".music-sub");
    const title = el.querySelector(".music-title");
    const hint  = el.querySelector(".music-hint");

    title.textContent = TRACK.title;

    let volume = parseFloat(LS.get("music:vol"));

    if (!(volume >= 0 && volume <= 1)) volume = 0.55;

    vol.value = Math.round(volume * 100);
    vol.style.setProperty("--v", vol.value + "%");

    let playing = false;

    function refreshText() {

        const t = L();

        btn.setAttribute("aria-label", playing ? t.pause : t.play);
        btn.title = playing ? t.pause : t.play;
        vol.setAttribute("aria-label", t.vol);
        sub.textContent = t.sub;
        hint.textContent = t.hint;

    }

    /* ---------- mesin ambient ---------- */

    function createCalm() {

        let ctx = null, master, bus, timer = null, analyser = null, fbuf = null, noiseBuf = null;
        let nextTime = 0, step = 0, keyIdx = 1;

        const BPM = 54;
        const STEP = 60 / BPM / 2;
        const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
        const rnd = (a, b) => a + Math.random() * (b - a);

        // Cmaj9 - Am9 - Fmaj7#11 - Gadd9 (tiap akor 16 langkah ≈ 9 detik)
        const CHORDS = [
            { root: 36, notes: [60, 64, 67, 71, 74] },
            { root: 45, notes: [57, 60, 64, 67, 71] },
            { root: 41, notes: [53, 57, 60, 64, 71] },
            { root: 43, notes: [55, 59, 62, 64, 69] }
        ];

        const CHIME = [84, 86, 88, 91, 93];

        function init() {

            const AC = window.AudioContext || window.webkitAudioContext;

            ctx = new AC();

            master = ctx.createGain();
            master.gain.value = 0;

            const lp = ctx.createBiquadFilter();
            lp.type = "lowpass";
            lp.frequency.value = 5200;

            const comp = ctx.createDynamicsCompressor();
            comp.threshold.value = -20;
            comp.ratio.value = 2.5;

            master.connect(lp);
            lp.connect(comp);
            comp.connect(ctx.destination);

            analyser = ctx.createAnalyser();
            analyser.fftSize = 256;
            analyser.smoothingTimeConstant = 0.7;
            comp.connect(analyser);

            // reverb panjang & lembut
            const len = Math.floor(ctx.sampleRate * 4.6);
            const imp = ctx.createBuffer(2, len, ctx.sampleRate);

            for (let c = 0; c < 2; c++) {

                const d = imp.getChannelData(c);

                for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.3);

            }

            const conv = ctx.createConvolver();
            conv.buffer = imp;

            const wet = ctx.createGain();
            wet.gain.value = 0.5;

            // echo hangat
            const dly = ctx.createDelay(3);
            dly.delayTime.value = 60 / BPM * 1.5;

            const fb = ctx.createGain();
            fb.gain.value = 0.38;

            const dlp = ctx.createBiquadFilter();
            dlp.type = "lowpass";
            dlp.frequency.value = 1500;

            const dwet = ctx.createGain();
            dwet.gain.value = 0.2;

            bus = ctx.createGain();

            bus.connect(master);
            bus.connect(conv);
            bus.connect(dly);

            conv.connect(wet);
            wet.connect(master);

            dly.connect(dlp);
            dlp.connect(fb);
            fb.connect(dly);
            dlp.connect(dwet);
            dwet.connect(master);

            // hembusan angin: noise berfilter dengan gerak lambat
            const nl = ctx.sampleRate * 3;

            noiseBuf = ctx.createBuffer(1, nl, ctx.sampleRate);

            const nd = noiseBuf.getChannelData(0);

            for (let i = 0; i < nl; i++) nd[i] = Math.random() * 2 - 1;

            const ns = ctx.createBufferSource();
            ns.buffer = noiseBuf;
            ns.loop = true;

            const bp = ctx.createBiquadFilter();
            bp.type = "bandpass";
            bp.frequency.value = 480;
            bp.Q.value = 0.7;

            const wg = ctx.createGain();
            wg.gain.value = 0.045;

            const lfo1 = ctx.createOscillator();
            const lfo1g = ctx.createGain();

            lfo1.frequency.value = 0.06;
            lfo1g.gain.value = 0.03;
            lfo1.connect(lfo1g);
            lfo1g.connect(wg.gain);

            const lfo2 = ctx.createOscillator();
            const lfo2g = ctx.createGain();

            lfo2.frequency.value = 0.037;
            lfo2g.gain.value = 190;
            lfo2.connect(lfo2g);
            lfo2g.connect(bp.frequency);

            ns.connect(bp);
            bp.connect(wg);
            wg.connect(master);
            wg.connect(conv);

            ns.start();
            lfo1.start();
            lfo2.start();

            // desir tipis di frekuensi tinggi (kesan udara pagi)
            const ns2 = ctx.createBufferSource();
            ns2.buffer = noiseBuf;
            ns2.loop = true;

            const hp = ctx.createBiquadFilter();
            hp.type = "highpass";
            hp.frequency.value = 4200;

            const hg = ctx.createGain();
            hg.gain.value = 0.006;

            ns2.connect(hp);
            hp.connect(hg);
            hg.connect(master);
            ns2.start();

        }

        /* --- instrumen --- */

        function pad(t, notes, dur) {

            const f = ctx.createBiquadFilter();
            f.type = "lowpass";
            f.frequency.value = 760;
            f.Q.value = 0.3;

            // filter bergerak pelan: pad "bernapas"
            const lfo = ctx.createOscillator();
            const lg = ctx.createGain();

            lfo.frequency.value = 0.08;
            lg.gain.value = 240;
            lfo.connect(lg);
            lg.connect(f.frequency);
            lfo.start(t);
            lfo.stop(t + dur + 5);

            const g = ctx.createGain();

            g.gain.setValueAtTime(0.0001, t);
            g.gain.linearRampToValueAtTime(0.05, t + 3.2);
            g.gain.setValueAtTime(0.05, t + dur - 1);
            g.gain.linearRampToValueAtTime(0.0001, t + dur + 4);

            f.connect(g);
            g.connect(bus);

            notes.forEach((n) => {

                [["sine", -4], ["triangle", 5]].forEach(([type, det]) => {

                    const o = ctx.createOscillator();

                    o.type = type;
                    o.frequency.value = mtof(n);
                    o.detune.value = det;

                    o.connect(f);
                    o.start(t);
                    o.stop(t + dur + 4.2);

                });

            });

        }

        function drone(t, midi, dur) {

            const o = ctx.createOscillator();
            const g = ctx.createGain();

            o.type = "sine";
            o.frequency.value = mtof(midi);

            g.gain.setValueAtTime(0.0001, t);
            g.gain.linearRampToValueAtTime(0.14, t + 2.8);
            g.gain.setValueAtTime(0.14, t + dur - 1.5);
            g.gain.linearRampToValueAtTime(0.0001, t + dur + 3);

            o.connect(g);
            g.connect(master);

            o.start(t);
            o.stop(t + dur + 3.2);

        }

        function keys(t, freq, vel, dur) {

            const o = ctx.createOscillator();
            const m = ctx.createOscillator();
            const mg = ctx.createGain();
            const g = ctx.createGain();

            o.type = "sine";
            m.type = "sine";

            o.frequency.value = freq;
            m.frequency.value = freq * 2;

            mg.gain.setValueAtTime(freq * 0.45, t);
            mg.gain.exponentialRampToValueAtTime(1, t + dur * 0.5);

            m.connect(mg);
            mg.connect(o.frequency);

            g.gain.setValueAtTime(0.0001, t);
            g.gain.linearRampToValueAtTime(vel, t + 0.03);
            g.gain.exponentialRampToValueAtTime(0.0006, t + dur);

            o.connect(g);
            g.connect(bus);

            o.start(t);
            m.start(t);
            o.stop(t + dur + 0.05);
            m.stop(t + dur + 0.05);

        }

        function chime(t, freq, vel) {

            [[1, 1], [2.756, 0.22], [5.404, 0.07]].forEach(([ratio, amp]) => {

                const o = ctx.createOscillator();
                const g = ctx.createGain();

                o.type = "sine";
                o.frequency.value = freq * ratio;

                g.gain.setValueAtTime(0.0001, t);
                g.gain.linearRampToValueAtTime(vel * amp, t + 0.006);
                g.gain.exponentialRampToValueAtTime(0.0004, t + 5.5 / ratio);

                o.connect(g);
                g.connect(bus);

                o.start(t);
                o.stop(t + 6);

            });

        }

        /* --- penjadwal --- */

        function schedule(n, t) {

            const chord = CHORDS[Math.floor(n / 16) % 4];
            const s = n % 16;

            if (s === 0) {

                pad(t, chord.notes, STEP * 16);
                drone(t, chord.root, STEP * 16);

            }

            // piano halus: arpeggio naik-turun yang jarang
            if (s % 4 === 0 && Math.random() < 0.6) {

                keyIdx = Math.max(0, Math.min(chord.notes.length - 1, keyIdx + Math.floor(rnd(-1, 3))));

                keys(t + rnd(0, 0.06), mtof(chord.notes[keyIdx] + 12), rnd(0.028, 0.05), STEP * 7);

            }

            // lonceng angin sesekali
            if (s % 2 === 0 && Math.random() < 0.1) {

                chime(t, mtof(CHIME[Math.floor(rnd(0, CHIME.length))]), rnd(0.03, 0.055));

            }

        }

        function tick() {

            while (nextTime < ctx.currentTime + 1.6) {

                schedule(step, nextTime);

                nextTime += STEP;
                step++;

            }

        }

        return {
            start() {

                if (!ctx) init();

                return ctx.resume().then(() => {

                    nextTime = ctx.currentTime + 0.15;
                    step = 0;

                    clearInterval(timer);
                    timer = setInterval(tick, 250);
                    tick();

                    master.gain.cancelScheduledValues(ctx.currentTime);
                    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
                    master.gain.linearRampToValueAtTime(volume, ctx.currentTime + 3);

                });

            },
            stop() {

                if (!ctx) return;

                master.gain.cancelScheduledValues(ctx.currentTime);
                master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
                master.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.2);

                clearInterval(timer);

                setTimeout(() => { if (!playing && ctx) ctx.suspend(); }, 1500);

            },
            bands() {

                if (!analyser) return null;

                if (!fbuf) fbuf = new Uint8Array(analyser.frequencyBinCount);

                analyser.getByteFrequencyData(fbuf);

                const avg = (a, b) => {

                    let s = 0;

                    for (let i = a; i < b; i++) s += fbuf[i];

                    return s / (b - a) / 255;

                };

                return { bass: avg(1, 4), mid: avg(4, 24), high: avg(24, 70) };

            },
            setVolume(v) {

                if (ctx && playing) {

                    master.gain.cancelScheduledValues(ctx.currentTime);
                    master.gain.setTargetAtTime(v, ctx.currentTime, 0.05);

                }

            }
        };

    }

    const engine = createCalm();

    /* ---------- kontrol ---------- */

    function setPlaying(p) {

        playing = p;

        el.classList.toggle("is-playing", p);
        btn.setAttribute("aria-pressed", String(p));

        refreshText();

    }

    function play() {

        el.classList.remove("show-hint");

        return engine.start().then(() => {

            setPlaying(true);

            LS.set("music:off", "0");

        }).catch(() => setPlaying(false));

    }

    function pause() {

        engine.stop();

        setPlaying(false);

        LS.set("music:off", "1");

    }

    btn.addEventListener("click", () => {

        if (playing) pause();
        else play();

    });

    vol.addEventListener("input", () => {

        volume = vol.value / 100;

        vol.style.setProperty("--v", vol.value + "%");

        LS.set("music:vol", String(volume));

        engine.setVolume(volume);

    });

    el.addEventListener("mouseenter", refreshText);

    /* ---------- media session ---------- */

    if ("mediaSession" in navigator) {

        try {

            navigator.mediaSession.metadata = new MediaMetadata({ title: TRACK.title, artist: "Hutama Bagas Aldhisa" });
            navigator.mediaSession.setActionHandler("play", () => play());
            navigator.mediaSession.setActionHandler("pause", () => pause());

        } catch (e) { /* abaikan */ }

    }

    /* ---------- DENYUT MUSIK: dibaca animasi lain lewat window.__beat ----------
       Energi dinormalisasi terhadap puncaknya sendiri, jadi musik yang tenang
       pun membuat animasi "bernapas" pelan mengikuti nada. */

    const beat = { bass: 0, mid: 0, high: 0, kick: 0, on: false };

    window.__beat = beat;

    const glowEl = document.createElement("div");

    glowEl.className = "beat-glow";
    glowEl.setAttribute("aria-hidden", "true");

    document.body.appendChild(glowEl);

    const peak = { bass: 0.12, mid: 0.12, high: 0.08 };

    function beatLoop() {
        // musik mati & semua nilai sudah ~0: jangan tulis CSS tiap frame, cukup cek ulang tiap 250ms
        if (!playing && beat.bass < 0.002 && beat.mid < 0.002 && beat.high < 0.002) {
            if (beat.on || beat.bass !== 0) {
                beat.on = false;
                beat.bass = beat.mid = beat.high = beat.kick = 0;
                el.style.setProperty("--beat", "0");
                el.style.setProperty("--b1", "0");
                el.style.setProperty("--b2", "0");
                el.style.setProperty("--b3", "0");
                el.style.setProperty("--b4", "0");
                glowEl.style.setProperty("--beat", "0");
            }
            setTimeout(() => requestAnimationFrame(beatLoop), 250);
            return;
        }

        let raw = { bass: 0, mid: 0, high: 0 };

        if (playing) {

            const r = engine.bands();

            if (r) {

                for (const k of ["bass", "mid", "high"]) {

                    peak[k] = Math.max(peak[k] * 0.9985, r[k], 0.06);

                    raw[k] = Math.min(1, r[k] / peak[k]);

                }

            }

        }

        // naik cepat, turun sangat lembut -> kesan bernapas
        const k = (cur, tgt) => cur + (tgt - cur) * (tgt > cur ? 0.16 : 0.05);

        const pb = beat.bass;

        beat.bass = k(beat.bass, raw.bass);
        beat.mid  = k(beat.mid, raw.mid);
        beat.high = k(beat.high, raw.high);
        beat.on = playing;
        beat.kick = Math.max(beat.kick * 0.86, (beat.bass - pb > 0.03 && beat.bass > 0.6) ? 1 : 0);

        el.style.setProperty("--beat", beat.bass.toFixed(3));
        el.style.setProperty("--b1", beat.bass.toFixed(3));
        el.style.setProperty("--b2", ((beat.bass + beat.mid) / 2).toFixed(3));
        el.style.setProperty("--b3", beat.mid.toFixed(3));
        el.style.setProperty("--b4", beat.high.toFixed(3));

        glowEl.style.setProperty("--beat", (beat.bass * 0.8).toFixed(3));

        requestAnimationFrame(beatLoop);

    }

    el.classList.add("is-reactive");

    requestAnimationFrame(beatLoop);

    /* ---------- mulai setelah gesture pertama ---------- */

    refreshText();

    if (LS.get("music:off") !== "1") {

        setTimeout(() => { if (!playing) el.classList.add("show-hint"); }, 1800);

        const first = (e) => {

            ["pointerdown", "keydown", "touchend"].forEach((ev) => window.removeEventListener(ev, first, true));

            if (el.contains(e.target)) return;

            play();

        };

        ["pointerdown", "keydown", "touchend"].forEach((ev) => window.addEventListener(ev, first, true));

    }

})();



/* =========================================================
   HERO INTRO — rangkaian animasi masuk setelah preloader selesai:
   sapaan turun, nama terbuka seperti wipe, foto mekar dari titik tengah
   (lingkaran membesar), teks kiri-kanan meluncur, lalu hint gulir muncul.
========================================================= */
(function () {

    if (prefersReducedMotion || !("animate" in Element.prototype)) return;

    const EXPO = "cubic-bezier(.16, 1, .3, 1)";

    const A = (sel, frames, opt) => {

        const el = document.querySelector(sel);

        if (!el) return;

        el.animate(frames, Object.assign({ easing: EXPO, fill: "backwards" }, opt));

    };

    let played = false;

    function run() {

        if (played) return;

        played = true;

        A(".intro-hi",
            [{ offset: 0, opacity: 0, translate: "0 -26px" }, { offset: 1 }],
            { duration: 1100, delay: 150 });

        A(".intro-name",
            [
                { offset: 0, opacity: 0, translate: "-70px 0", clipPath: "inset(-25% 100% -25% 0)" },
                { offset: 1, clipPath: "inset(-25% -3% -25% 0)" }
            ],
            { duration: 1700, delay: 300 });

        A(".intro-photo-wrap",
            [{ offset: 0, scale: ".86" }, { offset: 1 }],
            { duration: 2000, delay: 350 });

        A(".intro-photo-frame",
            [
                { offset: 0, opacity: 0, scale: ".55", rotate: "-12deg", clipPath: "circle(0% at 50% 50%)" },
                { offset: 1, clipPath: "circle(78% at 50% 50%)" }
            ],
            { duration: 1900, delay: 450 });

        A(".intro-side-left",
            [{ offset: 0, opacity: 0, translate: "-80px 0" }, { offset: 1 }],
            { duration: 1500, delay: 900 });

        A(".intro-side-right",
            [{ offset: 0, opacity: 0, translate: "80px 0" }, { offset: 1 }],
            { duration: 1500, delay: 1000 });

        A(".hero-marquee",
            [{ offset: 0, opacity: 0 }, { offset: 1 }],
            { duration: 2200, delay: 200, easing: "ease-out" });

        A(".pg-orbits-hero",
            [{ offset: 0, opacity: 0 }, { offset: 1 }],
            { duration: 2600, delay: 700, easing: "ease-out" });

        A(".scroll-down",
            [{ offset: 0, opacity: 0, translate: "0 24px" }, { offset: 1 }],
            { duration: 1300, delay: 1700 });

    }

    const pre = document.getElementById("fxPreloader");

    if (!pre) { run(); return; }

    const obs = new MutationObserver(() => {

        if (pre.classList.contains("fx-done") || !pre.isConnected) {

            obs.disconnect();
            run();

        }

    });

    obs.observe(pre, { attributes: true, attributeFilter: ["class"] });

    setTimeout(run, 15000);

})();



/* =========================================================
   PAGE TRANSITIONS v3 — tiap section punya cara membuka sendiri:
     about      -> gulungan kertas dibuka (kanan -> kiri)
     skills     -> halaman buku dibalik (3D, dengan bayangan)
     portfolio  -> tirai panggung terbelah dari tengah
     contact    -> kisi-kisi (venetian blinds) berputar terbuka
   Semua lapisan penutup bergerak lewat transform (dikerjakan GPU),
   jadi jauh lebih mulus daripada menganimasikan clip-path.
   Isi tiap halaman baru muncul setelah penutupnya mulai terbuka.
========================================================= */
(function () {

    if (prefersReducedMotion) return;
    if (!("animate" in Element.prototype)) return;

    const EXPO   = "cubic-bezier(.16, 1, .3, 1)";
    const SPRING = "cubic-bezier(.34, 1.56, .64, 1)";
    const SOFT   = "cubic-bezier(.34, 1.28, .64, 1)";

    /* ---------------------------------------------------------
       GERAKAN ISI
       r*  = masuk dari kanan (menyatu dengan gulungan)
       lain = naik dari bawah
    --------------------------------------------------------- */
    const FR = {
        /* dari bawah */
        up:    () => ({ from: { opacity: 0, translate: "0 64px", scale: ".97" }, dur: 1300, ease: EXPO }),
        fade:  () => ({ from: { opacity: 0, translate: "0 22px" },  dur: 900,  ease: EXPO }),
        pop:   () => ({ from: { opacity: 0, scale: ".55", translate: "0 30px", rotate: "-6deg" }, dur: 950, ease: SPRING }),
        card:  (el) => ({
            from: {
                opacity: 0,
                translate: "0 150px",
                rotate: Number(el.dataset.pgI) % 2 ? "10deg" : "-10deg",
                scale: ".9"
            },
            dur: 1300,
            ease: SOFT
        }),

        tiltIn: (el) => ({
            from: { opacity: 0, translate: "0 90px", rotate: "1 0 0 24deg", scale: ".93" },
            dur: 1400,
            ease: SOFT
        }),

        /* dari kanan */
        rUp:   () => ({ from: { opacity: 0, translate: "140px 0", scale: ".97" }, dur: 1400, ease: EXPO }),
        rFade: () => ({ from: { opacity: 0, translate: "60px 0" },  dur: 950,  ease: EXPO }),
        rPop:  () => ({ from: { opacity: 0, scale: ".5", translate: "120px 0", rotate: "10deg" }, dur: 1000, ease: SPRING }),

        left:  () => ({ from: { opacity: 0, translate: "-90px 0" }, dur: 1000, ease: EXPO }),
        right: () => ({ from: { opacity: 0, translate: "130px 0" }, dur: 1100, ease: EXPO }),

        /* portfolio (dibuka tirai: muncul dari tengah panggung) */
        wipe:  () => ({
            from: { clipPath: "inset(-20% -2% -20% 100%)" },
            to:   { clipPath: "inset(-20% -2% -20% -2%)" },
            dur: 1200,
            ease: EXPO
        }),
        frame: () => ({
            from: {
                opacity: 0,
                scale: ".82",
                translate: "0 60px",
                clipPath: "inset(40% 14% 40% 14% round 28px)"
            },
            to: { clipPath: "inset(0% 0% 0% 0% round 0px)" },
            dur: 1500,
            ease: EXPO
        }),
        ghostL: () => ({ from: { opacity: 0, translate: "260px 0",  rotate: "10deg",  scale: ".82" }, dur: 1600, ease: EXPO }),
        ghostR: () => ({ from: { opacity: 0, translate: "-260px 0", rotate: "-10deg", scale: ".82" }, dur: 1600, ease: EXPO }),
        growx:  () => ({ from: { opacity: 0, scale: "0 1" }, dur: 1200, ease: EXPO }),
        glow:   () => ({ from: { opacity: 0, scale: ".4" },  dur: 1600, ease: EXPO })
    };

    const STEP = { card: 140, rPop: 110, tiltIn: 130 };
    const BASE = { ghostL: 250, ghostR: 250, growx: 500 };

    const isWords = (k) => k === "words" || k === "wordsR";

    /* ---------------------------------------------------------
       ISI TIAP HALAMAN
    --------------------------------------------------------- */
    const PAGES = [
        {
            id: "about", fx: "unroll", start: 900,
            groups: [
                [".about-label", "rFade"],
                [".about-center h2", "wordsR"],
                [".about-description", "rUp"],
                [".about-btn", "rPop"],
                [".stats-strip .stat-item", "rUp"]
            ]
        },
        {
            id: "skills", fx: "turn", start: 1100,
            groups: [
                [".skills-header .eyebrow", "fade"],
                [".skills-header h2", "words"],
                [".skills-intro", "up"],
                [".process-step", "card"]
            ]
        },
        {
            id: "services", fx: "mosaic", start: 1000,
            groups: [
                [".svc-header .eyebrow", "fade"],
                [".svc-header h2", "words"],
                [".svc-intro", "up"],
                [".svc-card", "tiltIn"],
                [".svc-perk", "pop"],
                [".svc-cta", "up"]
            ]
        },
        {
            id: "portfolio", fx: "curtain", start: 1000,
            groups: [
                [".portfolio-header .eyebrow", "fade"],
                [".portfolio-header h2", "wipe"],
                [".portfolio-small-text", "right"],
                ["#categoryMenu", "up"],
                ["#portfolioViewToggle", "up"],
                [".char-stage .stage-glow", "glow"],
                [".char-stage .ghost-left", "ghostL"],
                [".char-stage .ghost-right", "ghostR"],
                [".char-stage .character-select-frame", "frame"],
                [".char-stage .stage-pedestal", "growx"],
                [".art-info", "up"],
                ["#charStrip", "up"],
                [".slider-btn.prev", "left"],
                [".slider-btn.next", "right"]
            ]
        },
        {
            id: "contact", fx: "blinds", start: 800,
            groups: [
                [".contact-small-text", "fade"],
                [".contact-label", "fade"],
                [".contact-content h2", "words"],
                [".contact-description", "up"],
                [".form-field", "up"],
                [".contact-form-btn", "pop"]
            ]
        }
    ];

    /* reveal lama dilepas dari elemen yang sekarang diurus modul ini */
    document.querySelectorAll(".portfolio-header > div, .portfolio-small-text").forEach((el) => {
        el.removeAttribute("data-fx-reveal");
    });

    /* ---------------------------------------------------------
       PEMECAH JUDUL JADI KATA BERTOPENG
    --------------------------------------------------------- */
    function splitNode(node) {

        Array.from(node.childNodes).forEach((child) => {

            if (child.nodeType === 3) {

                const frag = document.createDocumentFragment();

                child.textContent.split(/(\s+)/).forEach((part) => {

                    if (!part) return;

                    if (/^\s+$/.test(part)) {
                        frag.appendChild(document.createTextNode(" "));
                        return;
                    }

                    const w = document.createElement("pg-w");
                    const i = document.createElement("pg-i");

                    i.textContent = part;
                    w.appendChild(i);
                    frag.appendChild(w);

                });

                child.replaceWith(frag);

            } else if (child.nodeType === 1 && child.tagName !== "PG-W") {

                splitNode(child);

            }

        });

    }

    function splitHeading(el) {

        if (el.querySelector("pg-i")) return;

        splitNode(el);

    }

    /* dipanggil setelah ganti bahasa: teks judul direset jadi teks biasa */
    window.__pgResplit = function () {

        document.querySelectorAll('[data-pg^="words"]').forEach(splitHeading);

    };

    function playWords(el, delay, kind) {

        const from = kind === "wordsR" ? "115% 0" : "0 118%";

        el.querySelectorAll("pg-i").forEach((w, k) => {

            w.animate(
                [{ offset: 0, translate: from }, { offset: 1 }],
                { duration: 1400, delay: delay + k * 75, easing: "cubic-bezier(.19, 1, .22, 1)", fill: "backwards" }
            );

        });

    }

    /* ---------------------------------------------------------
       MAINKAN SATU ELEMEN ISI
    --------------------------------------------------------- */
    function play(el, order) {

        const kind = el.getAttribute("data-pg");
        const delay = Math.min(order, 6) * (STEP[kind] || 90) + (BASE[kind] || 0);

        el.setAttribute("data-pg-in", "");

        if (isWords(kind)) {
            playWords(el, delay, kind);
            return;
        }

        const f = FR[kind](el);

        const frames = [Object.assign({ offset: 0 }, f.from)];

        frames.push(f.to ? Object.assign({ offset: 1 }, f.to) : { offset: 1 });

        el.animate(frames, {
            duration: f.dur,
            delay,
            easing: f.ease,
            fill: "backwards"
        });

    }

    function cascade(list) {

        list
            .sort((a, b) => {
                const ra = a.getBoundingClientRect();
                const rb = b.getBoundingClientRect();
                return ra.top - rb.top || ra.left - rb.left;
            })
            .forEach((el, i) => play(el, i));

    }

    /* isi yang sudah terlihat tapi halamannya belum terbuka menunggu di antrean */
    const itemObserver = new IntersectionObserver((entries) => {

        const ready = [];

        entries.forEach((e) => {

            if (!e.isIntersecting) return;

            itemObserver.unobserve(e.target);

            const sec = e.target.closest("[data-pg-page]");

            if (sec && !sec.hasAttribute("data-pg-in")) {
                (sec.__pgQueue = sec.__pgQueue || []).push(e.target);
            } else {
                ready.push(e.target);
            }

        });

        if (ready.length) cascade(ready);

    }, { threshold: 0.1, rootMargin: "0px 0px -8% 0px" });

    /* =========================================================
       TRANSISI
       tiap builder mengembalikan { el, run() -> [Animation] }
    ========================================================= */

    const mk = (tag, cls) => {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        return e;
    };

    /* ---- 1. GULUNGAN KERTAS (kanan -> kiri) ---- */
    function buildUnroll() {

        const wrap  = mk("div", "pgx");
        const cover = mk("div", "pgx-cover");
        const sheen = mk("div", "pgx-sheen");
        const roll  = mk("div", "pgx-roll");

        wrap.append(cover, sheen, roll);

        return {
            el: wrap,
            run(section) {

                const W = section.clientWidth;
                const D = 2400;
                const E = "cubic-bezier(.76, 0, .24, 1)";

                return [
                    cover.animate(
                        [{ offset: 0, scale: "1 1" }, { offset: 1, scale: "0 1" }],
                        { duration: D, easing: E, fill: "both" }
                    ),
                    // kilau cahaya menyapu kertas yang baru terbuka
                    sheen.animate(
                        [
                            { offset: 0,    translate: `${W}px 0`,           opacity: 0 },
                            { offset: 0.2,  opacity: 1 },
                            { offset: 0.85, opacity: 1 },
                            { offset: 1,    translate: `${-W * 0.5}px 0`,    opacity: 0 }
                        ],
                        { duration: D, delay: 160, easing: E, fill: "both" }
                    ),
                    roll.animate(
                        [
                            { offset: 0,    translate: `${W}px 0`, scale: "1 1",  opacity: 1 },
                            { offset: 0.9,  opacity: 1 },
                            { offset: 1,    translate: "0px 0",    scale: ".45 1", opacity: 0 }
                        ],
                        { duration: D, easing: E, fill: "both" }
                    )
                ];

            }
        };

    }

    /* ---- 2. HALAMAN BUKU DIBALIK (melengkung, strip bertingkat) ---- */
    function buildTurn() {

        const N = 14;

        const wrap  = mk("div", "pgx pgx-turn");
        const shade = mk("div", "pgx-shade");
        const leaf  = mk("div", "pgx-leaf");

        leaf.style.setProperty("--n", N);

        const strips = [];

        let parent = leaf;

        for (let i = 0; i < N; i++) {

            const s = mk("div", "pgx-strip");
            const f = mk("div", "pgx-front");
            const b = mk("div", "pgx-back");

            if (i === 0) s.style.width = `${100 / N}%`;

            s.style.setProperty("--i", i);

            s.append(f, b);
            parent.appendChild(s);

            parent = s;
            strips.push(s);

        }

        wrap.append(shade, leaf);

        return {
            el: wrap,
            run() {

                const D = 2600;
                const E = "cubic-bezier(.65, .02, .2, 1)";

                const anims = [
                    leaf.animate(
                        [{ offset: 0, transform: "rotateY(0deg)" }, { offset: 1, transform: "rotateY(-180deg)" }],
                        { duration: D, easing: E, fill: "both" }
                    ),
                    shade.animate(
                        [
                            { offset: 0,    opacity: 0 },
                            { offset: 0.3,  opacity: 0.9 },
                            { offset: 0.78, opacity: 0.25 },
                            { offset: 1,    opacity: 0 }
                        ],
                        { duration: D, easing: "linear", fill: "both" }
                    )
                ];

                // tiap strip menekuk sedikit: tertinggal saat terangkat, mencondong saat jatuh
                strips.forEach((s, i) => {

                    if (i === 0) return;

                    anims.push(s.animate(
                        [
                            { offset: 0,    transform: "rotateY(0deg)",  easing: "ease-in-out" },
                            { offset: 0.34, transform: "rotateY(5deg)",  easing: "ease-in-out" },
                            { offset: 0.74, transform: "rotateY(-4deg)", easing: "ease-in-out" },
                            { offset: 1,    transform: "rotateY(0deg)" }
                        ],
                        { duration: D, easing: "linear", fill: "both" }
                    ));

                });

                return anims;

            }
        };

    }

    /* ---- 3. TIRAI PANGGUNG (dengan pelmet & lampu sorot) ---- */
    function buildCurtain() {

        const wrap   = mk("div", "pgx");
        const spot   = mk("div", "pgx-spot");
        const l      = mk("div", "pgx-curtain pgx-curtain-l");
        const r      = mk("div", "pgx-curtain pgx-curtain-r");
        const pelmet = mk("div", "pgx-pelmet");

        wrap.append(spot, l, r, pelmet);

        return {
            el: wrap,
            run() {

                const D = 2400;
                const E = "cubic-bezier(.72, 0, .2, 1)";

                return [
                    l.animate(
                        [{ offset: 0, translate: "0% 0", scale: "1 1" }, { offset: 1, translate: "-100% 0", scale: ".3 1" }],
                        { duration: D, easing: E, fill: "both" }
                    ),
                    r.animate(
                        [{ offset: 0, translate: "0% 0", scale: "1 1" }, { offset: 1, translate: "100% 0", scale: ".3 1" }],
                        { duration: D, delay: 110, easing: E, fill: "both" }
                    ),
                    spot.animate(
                        [
                            { offset: 0,   opacity: 0 },
                            { offset: 0.45, opacity: 1 },
                            { offset: 1,   opacity: 0 }
                        ],
                        { duration: D + 500, easing: "ease-in-out", fill: "both" }
                    ),
                    pelmet.animate(
                        [{ offset: 0, translate: "0 0" }, { offset: 1, translate: "0 -115%" }],
                        { duration: 900, delay: D - 250, easing: "cubic-bezier(.5, 0, .2, 1)", fill: "both" }
                    )
                ];

            }
        };

    }

    /* ---- 4. KISI-KISI (cahaya menembus saat bilah berputar) ---- */
    function buildBlinds() {

        const N = 12;
        const wrap = mk("div", "pgx pgx-blinds");
        const slats = [];

        for (let i = 0; i < N; i++) {

            const s = mk("div", "pgx-slat");
            const light = mk("i", "pgx-light");

            s.style.top = `${(i / N) * 100}%`;
            s.style.height = `${100 / N + 0.5}%`;

            s.appendChild(light);
            wrap.appendChild(s);
            slats.push(s);

        }

        return {
            el: wrap,
            run() {

                const out = [];

                slats.forEach((s, i) => {

                    const delay = i * 85;

                    out.push(s.animate(
                        [
                            { offset: 0,    transform: "rotateX(0deg)",   opacity: 1 },
                            { offset: 0.9,  opacity: 1 },
                            { offset: 1,    transform: "rotateX(-98deg)", opacity: 0 }
                        ],
                        { duration: 1150, delay, easing: "cubic-bezier(.6, 0, .25, 1)", fill: "both" }
                    ));

                    // sinar masuk lewat celah saat bilah miring
                    out.push(s.firstElementChild.animate(
                        [
                            { offset: 0,   opacity: 0 },
                            { offset: 0.5, opacity: 1 },
                            { offset: 1,   opacity: 0 }
                        ],
                        { duration: 1150, delay, easing: "ease-in-out", fill: "both" }
                    ));

                });

                return out;

            }
        };

    }

    /* ---- 5. MOSAIK (ubin menyusut bergelombang dari tengah) ---- */
    function buildMosaic() {

        const C = 10, R = 6;

        const wrap = mk("div", "pgx");
        const tiles = [];

        for (let r = 0; r < R; r++) {

            for (let c = 0; c < C; c++) {

                const t = mk("div", "pgx-tile");

                t.style.left = `${(c / C) * 100}%`;
                t.style.top = `${(r / R) * 100}%`;
                t.style.width = `${100 / C + 0.35}%`;
                t.style.height = `${100 / R + 0.6}%`;

                t._d = Math.hypot((c + 0.5) / C - 0.5, (r + 0.5) / R - 0.5) / 0.62;

                wrap.appendChild(t);
                tiles.push(t);

            }

        }

        return {
            el: wrap,
            run() {

                return tiles.map((t) => t.animate(
                    [
                        { offset: 0,    transform: "scale(1) rotate(0deg)",   opacity: 1 },
                        { offset: 0.55, transform: "scale(.62) rotate(8deg)", opacity: 1 },
                        { offset: 1,    transform: "scale(0) rotate(22deg)",  opacity: 0 }
                    ],
                    { duration: 950, delay: t._d * 760, easing: "cubic-bezier(.55, 0, .3, 1)", fill: "both" }
                ));

            }
        };

    }

    const BUILDERS = {
        mosaic:  buildMosaic,
        unroll:  buildUnroll,
        turn:    buildTurn,
        curtain: buildCurtain,
        blinds:  buildBlinds
    };

    /* ---------------------------------------------------------
       BUKA HALAMAN
    --------------------------------------------------------- */
    function open(section) {

        if (section.hasAttribute("data-pg-in")) return;

        section.setAttribute("data-pg-in", "");

        const fx = section.__pgFx;
        const cfg = section.__pgCfg;

        let anims = [];

        if (fx) anims = fx.run(section);

        // isi mulai tampil ketika penutup sudah separuh jalan
        setTimeout(() => {

            const q = section.__pgQueue || [];

            section.__pgQueue = [];

            if (q.length) cascade(q);

        }, cfg.start);

        // bersihkan lapisan setelah selesai
        Promise.all(anims.map((a) => a.finished.catch(() => {}))).then(() => {

            if (fx && fx.el.parentNode) fx.el.remove();

        });

    }

    const pageObserver = new IntersectionObserver((entries) => {

        entries.forEach((e) => {

            if (!e.isIntersecting) return;

            pageObserver.unobserve(e.target);
            open(e.target);

        });

    }, { threshold: 0, rootMargin: "0px 0px -14% 0px" });

    /* ---------------------------------------------------------
       PASANG
    --------------------------------------------------------- */
    const sections = [];

    PAGES.forEach((page) => {

        const section = document.getElementById(page.id);

        if (!section) return;

        if (getComputedStyle(section).position === "static") {
            section.style.position = "relative";
        }

        const fx = BUILDERS[page.fx]();

        section.prepend(fx.el);

        section.__pgFx = fx;
        section.__pgCfg = page;
        section.__pgQueue = [];

        section.setAttribute("data-pg-page", "");
        pageObserver.observe(section);
        sections.push(section);

        page.groups.forEach(([selector, kind]) => {

            section.querySelectorAll(selector).forEach((el, i) => {

                el.removeAttribute("data-fx-reveal");
                el.style.removeProperty("--fx-delay");

                el.setAttribute("data-pg", kind);
                el.dataset.pgI = i;

                if (isWords(kind)) splitHeading(el);

                itemObserver.observe(el);

            });

        });

    });

    /* jaring pengaman: kalau section sudah di layar tapi belum terbuka, paksa buka */
    setInterval(() => {

        const vh = window.innerHeight;

        sections.forEach((s) => {

            if (s.hasAttribute("data-pg-in")) return;

            const r = s.getBoundingClientRect();

            if (r.top < vh * 0.8 && r.bottom > 0) open(s);

        });

    }, 1200);

})();


/* =========================================================
   GANTI BAHASA — teks berganti dengan efek blur-in bertahap
========================================================= */
function switchLanguageAnimated(lang) {

    setLanguage(lang);

    if (window.__pgResplit) window.__pgResplit();

    if (prefersReducedMotion || !("animate" in Element.prototype)) return;

    const vh = window.innerHeight;

    let n = 0;

    document.querySelectorAll("[data-i18n], .contact-content h2").forEach((el) => {

        const r = el.getBoundingClientRect();

        if (r.width === 0 || r.bottom < -50 || r.top > vh + 50) return;

        el.animate(
            [{ offset: 0, opacity: 0, translate: "0 8px" }, { offset: 1 }],
            {
                duration: 650,
                delay: Math.min(n++ * 25, 350),
                easing: "cubic-bezier(.16, 1, .3, 1)",
                fill: "backwards"
            }
        );

    });

}

/* ======================
   LATAR BLUR GAMBAR KARYA
   Gambar karya memakai object-fit: contain supaya gambar tegak tidak terpotong;
   sisi kosongnya diisi salinan blur dari gambar yang sama (variabel --art-bg).
====================== */

(function () {

    const box = document.getElementById("artImage");
    const img = document.getElementById("currentImage");

    if (!box || !img) return;

    function syncBackdrop() {
        const src = img.getAttribute("src");
        if (src) box.style.setProperty("--art-bg", `url("${src}")`);
    }

    syncBackdrop();

    new MutationObserver(syncBackdrop).observe(img, { attributes: true, attributeFilter: ["src"] });

})();