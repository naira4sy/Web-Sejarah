// Judul dipecah per huruf, kata tetap utuh
const judul=document.getElementById('judul');
judul.setAttribute('aria-label',judul.textContent);
judul.innerHTML=judul.textContent.split(' ').map(k=>`<span class="kata" aria-hidden="true">${[...k].map(h=>`<span class="huruf">${h}</span>`).join('')}</span>`).join(' ');

// Catatan tempel bisa digeser
document.querySelectorAll('.note').forEach(el=>{
  let x=0,y=0,ax,ay;
  el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);ax=e.clientX-x;ay=e.clientY-y;};
  el.onpointermove=e=>{
    if(!el.hasPointerCapture(e.pointerId))return;
    x=e.clientX-ax;y=e.clientY-ay;
    el.style.transform=`translate(${x}px,${y}px)`;
  };
});

// Saluran penyebaran
const saluran={
 'Perdagangan':'Pedagang Muslim singgah di pelabuhan seperti Pasai dan Malaka sambil memperkenalkan Islam.',
 'Perkawinan':'Pedagang atau ulama menikah dengan penduduk setempat sehingga terbentuk keluarga Muslim.',
 'Pendidikan':'Pesantren mendidik santri, misalnya di Ampel Denta yang diasuh Sunan Ampel.',
 'Kesenian':'Sunan Kalijaga dikenal memakai wayang dan tembang untuk berdakwah.',
 'Tasawuf':'Ajaran sufi mudah diterima; salah satu tokohnya Hamzah Fansuri di Aceh.',
 'Politik':'Ketika penguasa memeluk Islam, banyak rakyat mengikuti. Kerajaan seperti Demak mendukung dakwah.'
};
const wadah=document.getElementById('tombol'),isi=document.getElementById('isi');
Object.entries(saluran).forEach(([nama,teks],i)=>{
  const b=document.createElement('button');
  b.textContent=nama;
  b.onclick=()=>{
    [...wadah.children].forEach(x=>x.setAttribute('aria-pressed',x===b));
    isi.textContent=nama+': '+teks;
  };
  wadah.appendChild(b);
  if(!i)b.click();
});

/* ==========================
   INTERAKSI JALUR
========================== */

let locations = {
    arab: {
        title: "Arab",
        number: "01",
        description: "Arab menjadi salah satu wilayah yang dikaitkan dengan jalur kedatangan Islam ke Nusantara melalui aktivitas perdagangan."
    },

    persia: {
        title: "Persia",
        number: "02",
        description: "Persia dikaitkan dengan teori kedatangan Islam berdasarkan kemiripan tradisi dan perkembangan tasawuf."
    },

    gujarat: {
        title: "Gujarat",
        number: "03",
        description: "Gujarat, India, dikaitkan dengan teori kedatangan Islam melalui perdagangan Muslim dan kemiripan batu nisan."
    },

    nusantara: {
        title: "Nusantara",
        number: "04",
        description: "Nusantara menjadi wilayah tujuan penyebaran Islam melalui berbagai jalur perdagangan dan interaksi masyarakat."
    }
};

let locationButtons = document.querySelectorAll(".location");

locationButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let selected = button.dataset.location;
        let info = locations[selected];

        // Menghapus status aktif sebelumnya
        locationButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        // Menambahkan status aktif
        button.classList.add("active");

        // Mengubah informasi
        document.getElementById("locationTitle").textContent = info.title;

        document.getElementById("locationDescription").textContent = info.description;

        document.querySelector(".info-number").textContent =
            info.number + " / PERJALANAN";

    });

});


/* ==========================
   INTERAKSI KARTU TEORI
========================== */

let detailButtons = document.querySelectorAll(".detail-button");

detailButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let card = button.closest(".theory-card");

        card.classList.toggle("expanded");

        if (card.classList.contains("expanded")) {
            button.innerHTML = 'Tutup detail <span>↑</span>';
        } else {
            button.innerHTML = 'Baca selengkapnya <span>↗</span>';
        }

    });

});


/* ==========================
   SCROLL REVEAL
========================== */

let revealElements = document.querySelectorAll(".reveal");

let observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function(element) {
    observer.observe(element);
});
