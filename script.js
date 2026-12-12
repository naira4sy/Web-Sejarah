
// DATA TEORI KEDATANGAN ISLAM
const theories = {
  arab: {
    index: "01 / 03",
    era: "TEORI ARAB / MAKKAH",
    symbol: "☪",
    title: "Teori Arab / Makkah",
    description: "Teori ini menyatakan Islam datang langsung dari Arab melalui pedagang dan hubungan dengan masyarakat Nusantara.",
    evidence: "Pedagang Arab melakukan perdagangan dengan masyarakat Nusantara. Salah satu tokoh pendukung teori ini adalah Buya Hamka.",
    critical: "Kehadiran pedagang Arab sejak awal belum otomatis membuktikan bahwa penduduk setempat telah memeluk Islam secara luas."
  },

  gujarat: {
    index: "02 / 03",
    era: "TEORI GUJARAT",
    symbol: "◇",
    title: "Teori Gujarat",
    description: "Teori Gujarat mengaitkan kedatangan Islam ke Nusantara dengan pedagang Muslim dari Gujarat, India.",
    evidence: "Materi mengaitkannya dengan aktivitas perdagangan dan kemiripan batu nisan Sultan Malik al-Saleh.",
    critical: "Bukti nisan belum tentu menunjukkan asal pendakwah. Kemiripan bentuk perlu dibandingkan dengan bukti lain."
  },

  persia: {
    index: "03 / 03",
    era: "TEORI PERSIA",
    symbol: "✧",
    title: "Teori Persia",
    description: "Teori Persia menghubungkan kedatangan Islam dengan pengaruh tradisi dan tasawuf dari Persia.",
    evidence: "Dalam materi, teori ini dikaitkan dengan Hoesein Djajadiningrat serta kemiripan tradisi dan unsur tasawuf.",
    critical: "Kemiripan budaya dapat menyebar melalui perantara, sehingga belum tentu membuktikan asal kedatangan secara langsung."
  }
};


// FUNGSI KLIK TEORI
let theoryTabs = document.querySelectorAll(".theory-tab");

theoryTabs.forEach(function(tab) {
  tab.addEventListener("click", function() {

    let data = theories[tab.dataset.theory];

    theoryTabs.forEach(function(item) {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });

    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    document.getElementById("theoryEra").textContent = data.era;
    document.getElementById("theoryIndex").textContent = data.index;
    document.getElementById("theorySymbol").textContent = data.symbol;
    document.getElementById("theoryTitle").textContent = data.title;
    document.getElementById("theoryDescription").textContent = data.description;
    document.getElementById("theoryEvidence").textContent = data.evidence;
    document.getElementById("theoryCritical").textContent = data.critical;

  });
});


// DATA SALURAN PENYEBARAN ISLAM
const channels = {
  trade: {
    icon: "⚓",
    title: "Perdagangan",
    text: "Pedagang Muslim menyebarkan Islam melalui hubungan dagang dan interaksi dengan masyarakat setempat.",
    example: "Pedagang Arab, Persia, dan Gujarat."
  },

  marriage: {
    icon: "◇",
    title: "Perkawinan",
    text: "Hubungan perkawinan antara pedagang Muslim dan penduduk lokal membantu membentuk keluarga serta komunitas Muslim.",
    example: "Pernikahan dengan keluarga bangsawan atau masyarakat setempat."
  },

  education: {
    icon: "▤",
    title: "Pendidikan",
    text: "Pendidikan menjadi saluran penyebaran Islam melalui kegiatan belajar dan pengajaran agama.",
    example: "Pesantren dan surau."
  },

  sufism: {
    icon: "☾",
    title: "Tasawuf",
    text: "Ajaran tasawuf membantu penyebaran Islam melalui pendekatan spiritual.",
    example: "Ajaran para wali dan ulama sufi."
  },

  culture: {
    icon: "♬",
    title: "Seni dan budaya",
    text: "Islam disebarkan melalui kesenian dan budaya lokal dengan penyesuaian terhadap tradisi masyarakat.",
    example: "Wayang dan gamelan."
  },

  politics: {
    icon: "♜",
    title: "Kekuasaan politik",
    text: "Islam berkembang melalui kerajaan-kerajaan Islam yang memiliki pengaruh dalam kehidupan masyarakat.",
    example: "Kerajaan Demak dan Samudra Pasai."
  }
};


// FUNGSI KLIK SALURAN
let channelItems = document.querySelectorAll(".channel-item");

channelItems.forEach(function(item) {
  item.addEventListener("click", function() {

    let data = channels[item.dataset.channel];

    channelItems.forEach(function(button) {
      button.classList.remove("active");
    });

    item.classList.add("active");

    document.getElementById("channelDetailIcon").textContent = data.icon;
    document.getElementById("channelDetailTitle").textContent = data.title;
    document.getElementById("channelDetailText").textContent = data.text;
    document.getElementById("channelDetailExample").textContent = data.example;

  });
});


// ANIMASI SAAT BAGIAN MUNCUL
let revealObserver = new IntersectionObserver(function(entries) {

  entries.forEach(function(entry) {

    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    }

  });

}, {
  threshold: 0.12
});

let revealElements = document.querySelectorAll(".reveal");

revealElements.forEach(function(element) {
  revealObserver.observe(element);
});


// PROGRESS BAR HALAMAN
window.addEventListener("scroll", function() {

  let maxScroll = document.documentElement.scrollHeight - window.innerHeight;

  let progress = 0;

  if (maxScroll > 0) {
    progress = (window.scrollY / maxScroll) * 100;
  }

  document.getElementById("readingProgress").style.width = progress + "%";

});


// MENU NAVIGASI HP
let menuToggle = document.getElementById("menuToggle");
let navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function() {
  navigation.classList.toggle("open");
});

navigation.querySelectorAll("a").forEach(function(link) {

  link.addEventListener("click", function() {
    navigation.classList.remove("open");
  });

});
