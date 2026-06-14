// MASHINALAR MA'LUMOTLAR OMBORI (LOCAL DATABASE)
const carDatabase = {
m5: {
    title: "BMW M5 Competition",
    img: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800&q=80",
    desc: "BMW M5 Competition – bu poyga treki dinamikasi va biznes-klass sedan hashamatining eng mukammal kombinatsiyasi. 4.4 litrli yuqori texnologiyali V8 biturbo dvigateli har qanday sharoitda mutloq ustunlik taqdim etadi.",
    specs: {
        "Dvigatel turi": "4.4 L V8 TwinPower Turbo",
        "Maksimal quvvat": "625 ot kuchi",
        "Tezlanish (0-100 km/s)": "3.3 soniya",
        "Maksimal tezlik": "305 km/s"
    }
},
i7: {
    title: "BMW i7 M70 xDrive",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSC1p5qui4qi51rDolNjWFgi5cJwTJInTzg5Q&s?auto=format&fit=crop&w=800&q=80",
    desc: "Mutloq elektr asridagi hashamat. BMW i7 M70 zamonaviy lyuks sinfini butunlay yangidan kashf etdi. Orqa salondagi 31.3 dyuymli 8K o'lchamli teatr ekrani sayohatingizni kinoteatrga aylantiradi.",
    specs: {
        "Dvigatel turi": "Dual Electric Motor (eDrive)",
        "Maksimal quvvat": "659 ot kuchi",
        "Tezlanish (0-100 km/s)": "3.7 soniya",
        "Zaryad zaxirasi": "560 km gacha"
    }
},
xm: {
    title: "BMW XM Label Red",
    img: "https://cdn.bmwblog.com/wp-content/uploads/2022/12/bmw-xm-toronto-red-00.jpg?auto=format&fit=crop&w=800&q=80",
    desc: "BMW M bo'linmasi tarixidagi eng quvvatli krossover. M gibrid tizimi bilan jihozlangan ushbu avtomobil o'zida yirtqich quvvat va takrorlanmas futuristik eksteryer dizaynini jamlagan.",
    specs: {
        "Dvigatel turi": "4.4 L V8 M Hybrid System",
        "Umumiy quvvat": "748 ot kuchi",
        "Tezlanish (0-100 km/s)": "3.8 soniya",
        "Sof elektr masofasi": "80 km gacha"
    }
}
};

// SENIOR SCROLL-SPY TEXNOLOGIYASI
// Foydalanuvchi skroll qilganda menyudagi tugmalarni avtomatik o'zgartiradi
window.addEventListener("scroll", () => {
const sections = document.querySelectorAll(".page-section");
const navLinks = document.querySelectorAll(".nav-item");

let currentSectionId = "home";

sections.forEach(section => {
    const sectionTop = section.offsetTop;
    // Ekran o'rtasiga kelganda qaysi bo'limdaligini aniqlash algoritmi
    if (window.scrollY >= (sectionTop - 160)) {
        currentSectionId = section.getAttribute("id");
    }
});

navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSectionId}`) {
        link.classList.add("active");
    }
});
});

// DINAMIK MODAL OYNA OCHISH FUNKSIYASI
function openModal(carKey) {
const modal = document.getElementById("carModal");
const modalBody = document.getElementById("modal-body-content");
const car = carDatabase[carKey];

if (!car) return;

// Xarakteristikalarni tsikl orqali li elementlariga yig'ish
let specsHTML = "";
for (const [key, value] of Object.entries(car.specs)) {
    specsHTML += `<li><span>${key}</span><strong>${value}</strong></li>`;
}

// Modal ichki arxitekturasini dinamik o'zgartirish
modalBody.innerHTML = `
    <div class="modal-grid">
        <div class="modal-img">
            <img src="${car.img}" alt="${car.title}">
        </div>
        <div class="modal-desc">
            <h2>${car.title}</h2>
            <p>${car.desc}</p>
            <h3>Texnik Xarakteristikasi</h3>
            <ul class="tech-specs">
                ${specsHTML}
            </ul>
        </div>
    </div>
`;

// Animatsiya bilan ko'rsatish
modal.classList.add("show");
document.body.style.overflow = "hidden"; // Orqa fon skroll bo'lmasligi uchun
}

// MODAL OYNANI YOPISH FUNKSIYASI
function closeModal() {
const modal = document.getElementById("carModal");
modal.classList.remove("show");
document.body.style.overflow = "auto"; // Skrollni qayta yoqish
}

// Modal oynadan tashqariga bosilganda ham yopilishi
window.onclick = function(event) {
const modal = document.getElementById("carModal");
if (event.target === modal) {
    closeModal();
}
}

// MOBIL RESPONSIV BURGER TILEYER LOGIKASI (HTML tuzilmasiga daxl qilmasdan)
document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".navbar");
    const navLinks = document.querySelector(".nav-links");
    const navItems = document.querySelectorAll(".nav-item");

    // HTML strukturasini saqlagan holda ichki dinamik tugma yasash
    const burger = document.createElement("div");
    burger.className = "burger-menu";
    burger.innerHTML = `<span></span><span></span><span></span>`;
    header.appendChild(burger);

    // Burger bosilganda menyuni ochish va animatsiya berish
    burger.addEventListener("click", () => {
        navLinks.classList.toggle("mobile-active");
        burger.classList.toggle("toggle-active");
    });

    // Menyu elementlari bosilganda menyuni yopish
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            navLinks.classList.remove("mobile-active");
            burger.classList.remove("toggle-active");
        });
    });
});