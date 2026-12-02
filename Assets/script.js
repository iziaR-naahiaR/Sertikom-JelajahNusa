// Navbar scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');

    if (!navbar) return;

    if (window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled');
    } else {
        navbar.classList.remove('navbar-scrolled');
    }
});

const navbar = document.querySelector('.navbar');
const navSections = Array.from(document.querySelectorAll('.navbar-nav a.nav-link[href^="#"]'))
    .map(function(link) {
        return {
            link: link,
            section: document.getElementById(link.hash.slice(1))
        };
    })
    .filter(function(item) {
        return item.section;
    });

function updateActiveNavLink() {
    if (navSections.length === 0) return;

    const scrollPosition = window.scrollY + (navbar ? navbar.offsetHeight : 0) + 24;
    let activeSection = navSections[0];

    navSections.forEach(function(item) {
        const sectionTop = item.section.getBoundingClientRect().top + window.scrollY;

        if (sectionTop <= scrollPosition) {
            activeSection = item;
        }
    });

    navSections.forEach(function(item) {
        const isActive = item === activeSection;
        item.link.classList.toggle('active', isActive);

        if (isActive) {
            item.link.setAttribute('aria-current', 'page');
        } else {
            item.link.removeAttribute('aria-current');
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink, { passive: true });
window.addEventListener('resize', updateActiveNavLink);
updateActiveNavLink();

const navbarCollapse = document.getElementById('navbarNav');

if (navbarCollapse) {
    navbarCollapse.addEventListener('click', function(event) {
        const link = event.target.closest('a.nav-link');

        if (link && window.matchMedia('(max-width: 991.98px)').matches) {
            bootstrap.Collapse.getOrCreateInstance(navbarCollapse, { toggle: false }).hide();
        }
    });
}



// Data
const destinations = [
    {
        title: "Bali",
        description: "Bali adalah pulau destinasi wisata ikonik di Indonesia yang terkenal akan perpaduan harmonis antara keindahan alam, kekayaan tradisi, dan keramahtamahan penduduknya. Dijuluki sebagai Pulau Dewata.",
        background: "Assets/images/Bali.jpg",
    },
    {
        title: "Papua Barat Daya",
        description: "Raja Ampat adalah gugusan kepulauan di Papua Barat Daya yang dikenal sebagai surga bahari dengan kekayaan hayati bawah laut tertinggi di dunia. Destinasi ini menjadi impian bagi para pencinta alam.",
        background: "Assets/images/Raja Ampat.jpg",
    },
    {
        title: "Jawa Timur",
        description: "Gunung Bromo adalah gunung berapi aktif yang terletak di kawasan Taman Nasional Bromo Tengger Semeru, Jawa Timur, dan menjadi salah satu ikon wisata alam paling spektakuler di Indonesia.",
        background: "Assets/images/Bromo.jpg",
    },
    {
        title: "Nusa Tenggara Timur",
        description: "Labuan Bajo adalah sebuah kota pelabuhan yang terletak di ujung barat Pulau Flores, Nusa Tenggara Timur, yang berfungsi sebagai gerbang utama menuju kawasan Taman Nasional Komodo.",
        background: "Assets/images/Labuan Bajo.jpg",
    },
];
// Mengambil elemen html
const heroTitle = document.querySelector('.hero-text h1');
const heroDescription = document.querySelector('.hero-text p');
const heroSection = document.querySelector('.hero');
const heroBgLayer = document.querySelector('.hero-bg-layer');

// Memperbarui hero
function updateHero(index) {
    const destination = destinations[index];

    updateHeroBackground(destination);

    heroTitle.classList.add('fade-out');
    heroDescription.classList.add('fade-out');

    setTimeout(() => {
        heroTitle.textContent = destination.title;
        heroDescription.textContent = destination.description;

        heroTitle.classList.remove('fade-out');
    }, 500);

    setTimeout(() => {
        heroDescription.classList.remove('fade-out');
    }, 650);
}

const heroBgLayers = document.querySelectorAll('.hero-bg-layer');

let activeBgLayer = 0;

function updateHeroBackground(destination) {
    const nextLayerIndex = activeBgLayer === 0 ? 1 : 0;
    const nextLayer = heroBgLayers[nextLayerIndex];
    const currentLayer = heroBgLayers[activeBgLayer];

    nextLayer.classList.remove('show');

    nextLayer.style.backgroundImage = `
        linear-gradient(
            90deg,
            rgba(11, 21, 32, 0.55) 80%,
            rgba(11, 21, 32, 0.39) 85%,
            rgba(11, 21, 32, 0.08) 100%
        ),
        url("${destination.background}")
    `;

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            nextLayer.classList.add('show');
            currentLayer.classList.remove('show');

            activeBgLayer = nextLayerIndex;
        });
    });
}

// Merubah hero
swiper.on('slideChange', function () {
    updateHero(swiper.realIndex);
});

// Menampilkan data awal
updateHero(swiper.realIndex);


// Modal data
const dataDestination = [
    {
        picture: "Assets/images/Bali.jpg",
        altpic: "Bali",
        place: "Bali, Indonesian",
        title: "Discover The Beuty of Bali",
        desc: "Bali adalah destinasi wisata paling ikonik di Indonesia yang dikenal dengan julukan Pulau Dewata. Terletak di antara Pulau Jawa dan Pulau Lombok, Bali menawarkan perpaduan harmonis antara keindahan lanskap tropis, kekayaan warisan budaya Hindu yang masih kental dalam keseharian masyarakatnya, serta fasilitas pariwisata berkelas dunia. Dari pesisir selatan yang hidup hingga dataran tinggi di bagian tengah yang tenang, Bali menyajikan pengalaman liburan yang lengkap bagi berbagai tipe pelancong.",
        list: [
            {highlight: "Kekayaan Budaya & Tradisi Hidup: Ritual keagamaan seperti canang sari, upacara adat, seni tari (Kecak, Barong), dan arsitektur pura megah (Tanah Lot, Uluwatu, Besakih) menjadi daya tarik autentik.",},
            {highlight: "Variasi Lanskap Alam: Memiliki garis pantai dengan ombak berselancar kelas dunia, pantai berpasir putih yang tenang, hingga terasering sawah hijau (Ubud, Jatiluwih) dan gunung berapi aktif (Gunung Agung, Gunung Batur).",},
            {highlight: "Infrastruktur & Akomodasi Lengkap: Didukung akses penerbangan internasional yang mudah, pilihan penginapan dari vila mewah hingga penginapan ramah anggaran, serta ragam kuliner lokal maupun internasional.",},
        ]
    },
    {
        picture: "Assets/images/Raja Ampat.jpg",
        altpic: "Raja ampat",
        place: "West Papua, Indonesian",
        title: "Explore the beautiful islands of Raja Ampat",
        desc: "Raja Ampat adalah gugusan kepulauan yang terletak di ujung barat laut Semenanjung Kepala Burung, Papua Barat Daya. Terdiri dari empat pulau utama—Waigeo, Misool, Salawati, dan Batanta—serta ratusan pulau karst kecil di sekitarnya, kawasan ini diakui sebagai jantung segitiga karang dunia. Raja Ampat menawarkan keindahan alam bahari yang masih sangat murni dan jauh dari hiruk-pikuk perkotaan.",
        list: [
            {highlight: "Keanekaragaman Hayati Laut Tertinggi: Rumah bagi lebih dari 75% spesies terumbu karang dunia dan ribuan spesies ikan tropis, menjadikannya salah satu destinasi diving dan snorkeling terbaik di planet ini.",},
            {highlight: "Panorama Gugusan Pulau Karst: Pemandangan ikonik bukit-bukit batu karst yang menjulang di atas perairan biru jernih berwarna toska, seperti di Wayag dan Piaynemo.",},
            {highlight: "Ekosistem Alami & Satwa Endemik: Dikelilingi hutan hujan tropis lebat yang menjadi habitat alami berbagai satwa langka, termasuk burung Cenderawasih.",},
        ]
    },
    {
        picture: "Assets/images/Bromo.jpg",
        altpic: "Gunung Bromo",
        place: "East Java, Indonesian",
        title: "Experience the breathtaking sunrise of Bromo",
        desc: "Gunung Bromo adalah gunung berapi aktif dengan ketinggian 2.329 meter di atas permukaan laut yang berada di dalam kawasan Taman Nasional Bromo Tengger Semeru, Jawa Timur. Terkenal dengan lanskap vulkaniknya yang dramatis, Bromo menyajikan panorama alam pegunungan yang kontras antara kaldera lautan pasir luas, kawah aktif yang mengepulkan asap, dan hamparan savana hijau yang menyejukkan mata.",
        list: [
            {highlight: "Pemandangan Matahari Terbit (Sunrise) Spektakuler: Momen fajar dari titik pandang seperti Penanjakan atau Bukit Kingkong memperlihatkan cahaya keemasan yang menyinari siluet Gunung Bromo, Gunung Batok, dan Gunung Semeru di kejauhan.",},
            {highlight: "Lanskap Vulkanik Kontras: Pengunjung dapat menjelajahi hamparan lautan pasir vulkanik (Pasir Berbisik), padang rumput hijau (Bukit Teletubbies), hingga mendaki langsung ke bibir kawah Bromo.",},
            {highlight: "Budaya Suku Tengger: Kawasan ini menjaga tradisi masyarakat asli Suku Tengger yang hidup harmonis di sekitar lereng gunung, dengan perayaan budaya tahunan seperti upacara Yadnya Kasada.",},
        ]
    },
    {
        picture: "Assets/images/Labuan Bajo.jpg",
        altpic: "Labuan Bajo",
        place: "East Nusa Tenggara, Indonesian",
        title: "Discover the beauty of Labuan Bajo",
        desc: "Labuan Bajo adalah sebuah kota pelabuhan yang terletak di ujung barat Pulau Flores, Nusa Tenggara Timur. Berstatus sebagai salah satu Destinasi Pariwisata Super Prioritas di Indonesia, Labuan Bajo merupakan pintu gerbang utama menuju kawasan Taman Nasional Komodo dan gugusan kepulauan eksotis di sekitarnya. Tempat ini memadukan petualangan alam liar dengan wisata bahari berlayar menggunakan kapal phinisi.",
        list: [
            {highlight: "Habitat Asli Komodo: Akses langsung menuju Pulau Komodo dan Pulau Rinca untuk melihat dari dekat kadal purba terbesar di dunia (Varanus komodoensis) di alam liarnya.",},
            {highlight: "Gugusan Pulau & Pantai Unik: Dikelilingi pulau-pulau berbukit savana yang indah seperti Pulau Padar dengan panorama tiga teluknya, Pulau Kelor, Pulau Kanawa, serta Pink Beach yang memiliki pasir berwarna merah muda alami.",},
            {highlight: "Pengalaman Sailing & Diving Kelas Dunia: Menawarkan pengalaman menginap di atas kapal phinisi sambil menikmati matahari terbenam, serta titik penyelaman unggulan seperti Manta Point untuk berenang bersama pari manta.",},
        ]
    },
]

// Mengubah modal tiap destination
const destinationModal = document.getElementById('modalDestination');

destinationModal.addEventListener('show.bs.modal', function (event) {

    const button = event.relatedTarget;

    const index = button.getAttribute('data-index');

    const destination = dataDestination[index];

    // Mengambil elemen modal
    const modalPicture = document.getElementById('modalPic');
    const modalLocations = document.getElementById('modalLocations');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDesc');
    const modalList = document.getElementById('modalList');

    // Memasukkan data destinasi
    modalPicture.src = destination.picture;
    modalPicture.alt = destination.altpic;

    modalLocations.textContent = destination.place;
    modalTitle.textContent = destination.title;
    modalDescription.textContent = destination.desc;

    modalList.replaceChildren();
    destination.list.forEach((item) => {
        const listItem = document.createElement('li');
        listItem.classList.add('highlight');
        listItem.textContent = item.highlight;
        modalList.appendChild(listItem);
    });

});


// Modal packages
const dataPackages = [
    {
        picture: "Assets/images/Bali.jpg",
        altpic: "Bali",
        location: "Bali, Indonesian",
        title: "Bali Escape",
        duration: "3 Hari 2 Malam",
        price: "2.450.000",
        desc: "Perpaduan santai antara pesona pantai tropis, budaya autentik, dan ketenangan alam Bali.",
        list: [
            {packages: "Penjemputan dan pengantaran bandara (Ngurah Rai) PP.",},
            {packages: "Transportasi ber-AC selama perjalanan beserta driver merangkap pemandu lokal ramah.",},
            {packages: "Tiket masuk seluruh objek wisata sesuai jadwal (beach club/pantai pilihan, pura, dan kawasan sawah/alam).",},
            {packages: "Pendampingan dokumentasi foto/video estetik selama perjalanan.",},
        ],
        list1: [
            {packages1: "Akomodasi hotel/resor bintang 3 atau 4 (pilihan area Seminyak/Canggu atau Ubud) termasuk sarapan pagi.",},
            {packages1: "Air mineral kemasan selama perjalanan.",},
            {packages1: "Asuransi perjalanan dasar.",},
        ],
        list2: [
            {packages2: "Eksplorasi pesisir selatan & matahari terbenam di kawasan pantai/tebing ikonik.",},
            {packages2: "Wisata budaya dan alam di area Ubud (terasering sawah, pura, dan seni lokal).",},
            {packages2: "Waktu bebas (free time) untuk bersantai di resor atau menjelajah kafe dan butik sekitar.",},
        ],
    },
    {
        picture: "Assets/images/Raja Ampat.jpg",
        altpic: "Raja ampat",
        location: "West Papua, Indonesian",
        title: "Raja Ampat Discovery",
        duration: "4 Hari 3 Malam",
        price: "5.750.000",
        desc: "Menjelajahi surga bahari paling murni di timur Indonesia dengan perairan jernih dan gugusan pulau karst.",
        list: [
            {packages: "Penjemputan di Bandara Domine Eduard Osok (Sorong) menuju pelabuhan penyebrangan PP.",},
            {packages: "Speedboat charter/reguler antar-pulau sesuai rute perjalanan.",},
            {packages: "Pemandu wisata bahari lokal bersertifikat serta kru kapal berpengalaman.",},
            {packages: "Tiket masuk kawasan konservasi & PIN/kartu akses wisata Raja Ampat (sesuai ketentuan berlaku).",},
        ],
        list1: [
            {packages1: "Akomodasi resort atau eco-lodge tepi pantai/pesisir (3 malam) termasuk makan 3x sehari (sarapan, makan siang, makan malam).",},
            {packages1: "Perlengkapan snorkeling (masker, snorkel, fin) dan life jacket.",},
            {packages1: "Air mineral, camilan perjalanan, dan dry bag pelindung barang bawaan di kapal.",},
        ],
        list2: [
            {packages2: "Panorama gugusan pulau karst (seperti Piaynemo atau Wayag, bergantung rute/durasi).",},
            {packages2: "Snorkeling di spot terumbu karang sehat dan perairan bening.",},
            {packages2: "Santai di pantai berpasir putih dan menikmati suasana senja yang tenang.",},
        ],
    },
    {
        picture: "Assets/images/Bromo.jpg",
        altpic: "Gunung Bromo",
        location: "East Java, Indonesian",
        title: "Bromo Sunrise Trip",
        duration: "2 Hari 1 Malam",
        price: "1.350.000",
        desc: "Petualangan fajar di atas awan dan menyusuri kaldera vulkanik paling ikonik di Jawa Timur.",
        list: [
            {packages: "Penjemputan dari titik temu/stasiun/bandara di Malang atau Surabaya.",},
            {packages: "Sewa Jeep 4x4 privat/rombongan untuk menembus lautan pasir dan titik pandang sunrise.",},
            {packages: "Pemandu lapangan yang memahami rute dan kondisi cuaca kawasan Bromo.",},
            {packages: "Tiket masuk kawasan Taman Nasional Bromo Tengger Semeru (TNBTS).",},
        ],
        list1: [
            {packages1: "Akomodasi penginapan/homestay nyaman di sekitar kawasan Bromo (1 malam).",},
            {packages1: "Makan pagi hangat serta kopi/teh hangat untuk menghangatkan tubuh saat subuh.",},
            {packages1: "Masker dan jaket sewa opsional (disiapkan sesuai kebutuhan paket).",},
        ],
        list2: [
            {packages2: "Berburu sunrise di viewpoint terbaik (Penanjakan / Bukit Kingkong / Seruni Point).",},
            {packages2: "Jelajah Kawah Bromo, Lautan Pasir (Pasir Berbisik), dan savana Bukit Teletubbies.",},
        ],
    },
    {
        picture: "Assets/images/Labuan Bajo.jpg",
        altpic: "Labuan Bajo",
        location: "East Nusa Tenggara, Indonesian",
        title: "Labuan Bajo Explorer",
        duration: "3 Hari 2 Malam",
        price: "3.950.000",
        desc: "Berlayar melintasi gugusan pulau eksotis Taman Nasional Komodo dan bertemu satwa purba di habitat aslinya.",
        list: [
            {packages: "Penjemputan bandara Komodo (Labuan Bajo) ke pelabuhan PP.",},
            {packages: "Kapal wisata / live on board (Phinisi atau kapal kabin standar sesuai tier paket) beserta kapten dan kru.",},
            {packages: "Ranger pendamping saat trekking di kawasan Taman Nasional Komodo (Pulau Komodo / Pulau Rinca).",},
            {packages: "Tiket masuk kawasan Taman Nasional Komodo.",},
        ],
        list1: [
            {packages1: "Akomodasi kabin kapal (atau kombinasi hotel darat + one day trip kapal, tergantung pilihan paket).",},
            {packages1: "Makan penuh selama perjalanan (sarapan, makan siang, makan malam, serta kopi/teh dan camilan di kapal).",},
            {packages1: "Alat snorkeling dan life jacket.",},
        ],
        list2: [
            {packages2: "Trekking melihat Komodo dan satwa liar di habitat aslinya.",},
            {packages2: "Sunrise / panorama bukit ikonik di Pulau Padar dan bersantai di Pink Beach.",},
            {packages2: "Snorkeling di spot perairan jernih dan momen sunset di tengah laut.",},
        ],
    },
]

// Mengubah modal tiap packages
const packagesmodal = document.getElementById('modalPackages');

packagesmodal.addEventListener('show.bs.modal', function (event) {

    const button = event.relatedTarget;

    const index = button.getAttribute('packages-index');

    const packages = dataPackages[index];

    // Mengambil elemen modal
    const packagesPicture = document.getElementById('packagesModalPic');
    const packagesLocations = document.getElementById('packagesModalLocations');
    const packagesTitle = document.getElementById('packagesModalTitle');
    const packagesDate = document.getElementById('datePackages');
    const packagesPrice = document.getElementById('pricePackages');
    const packagesDesc = document.getElementById('descPackages');
    const packagesList = document.getElementById('packagesList');
    const packagesList1 = document.getElementById('packagesList1');
    const packagesList2 = document.getElementById('packagesList2');

    // Memasukkan data packages
    packagesPicture.src = packages.picture;
    packagesPicture.alt = packages.altpic;
    packagesLocations.textContent = packages.location;
    packagesTitle.textContent = packages.title;
    packagesDate.textContent = packages.duration;
    packagesPrice.textContent = packages.price;
    packagesDesc.textContent = packages.desc;

    packagesList.replaceChildren();
    packages.list.forEach((item) => {
        const packagesListItem = document.createElement('li');
        packagesListItem.classList.add('packages');
        packagesListItem.textContent = item.packages;
        packagesList.appendChild(packagesListItem);
    });

    packagesList1.replaceChildren();
    packages.list1.forEach((item) => {
        const packagesListItem = document.createElement('li');
        packagesListItem.classList.add('packages1');
        packagesListItem.textContent = item.packages1;
        packagesList1.appendChild(packagesListItem);
    });

    packagesList2.replaceChildren();
    packages.list2.forEach((item) => {
        const packagesListItem = document.createElement('li');
        packagesListItem.classList.add('packages2');
        packagesListItem.textContent = item.packages2;
        packagesList2.appendChild(packagesListItem);
    });

});

// Booking section
const bagianForm = document.getElementById("bagianForm");
const formBooking = document.getElementById("formBooking");
const bagianInvoice = document.getElementById("bagianInvoice");
const tombolKembali = document.getElementById("tombolKembali");
const pesanError = document.getElementById("pesanError");

const inputNama = document.getElementById("nama");
const inputPaket = document.getElementById("paket");
const inputJumlah = document.getElementById("jumlah");
const inputBerangkat = document.getElementById("berangkat");

const dataPaket = {
    "Bali Escape" : {
        durasi : "3 Hari 2 Malam", malam : 2, harga : 2450000
    },
    "Raja Ampat Discovery" : {
        durasi : "4 Hari 3 Malam", malam : 3, harga : 5750000
    },
    "Bromo Sunrise Trip" : {
        durasi : "2 Hari 1 Malam", malam : 1, harga : 1350000
    },
    "Labuan Bajo Explorer" : {
        durasi : "3 Hari 2 Malam", malam : 2, harga : 3950000
    },
}

// Formatting
function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

function formatTanggal(tanggal) {
  return tanggal.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

// Submit form
formBooking.addEventListener("submit", function(event){
    event.preventDefault();
    const nama = inputNama.value;
    const paket = inputPaket.value;
    const jumlah = Number(inputJumlah.value);
    const berangkat = inputBerangkat.value;

    // Pesan error
    const daftarError = [];

    const tglBerangkat = new Date(berangkat);

    const hariIni = new Date();
    hariIni.setHours(0, 0, 0, 0); 

    if(nama ==="") {
        daftarError.push("Nama Pemesan Wajib Diisi  !")
    } else if (nama.length < 3) {
        daftarError.push("Nama Pemesan Minimal 3 Karakter !")
    }

    if(paket ==="") {
        daftarError.push("Paket Wajib Diisi !")
    }

    if(inputJumlah.value ==="") {
        daftarError.push("Jumlah Orang Wajib diisi !")
    } else if (jumlah < 1)  {
        daftarError.push("Jumlah minimal 1 !")
    } else if (jumlah > 20) {
        daftarError.push("Jumlah Orang Tidak Boleh Lebih dari 20 !")
    }

    if(berangkat ==="") {
        daftarError.push("Tanggal Berangkat Tidak Boleh Kosong !")
    } else if (tglBerangkat < hariIni) {
        daftarError.push("Tanggal Berangkat Tidak Boleh Sebelum Hari Ini !")
    }
        
    //error ditampilkan
    if (daftarError.length > 0) {
        pesanError.innerHTML = daftarError.join("<br>");
        pesanError.classList.remove("d-none");
        return;
    }

    //ambil data paket
    const detail = dataPaket[paket];

    //total = harga per orang * jumlah orang 
    const total = detail.harga * jumlah;

    //tampilkan data ke invoice
    document.getElementById("outNama").innerHTML = nama;
    document.getElementById("outPeserta").innerHTML = jumlah;
    document.getElementById("outPaket").innerHTML = paket;
    document.getElementById("outBerangkat").innerHTML = formatTanggal(tglBerangkat);
    document.getElementById("outDurasi").innerHTML = detail.durasi;
    document.getElementById("outHarga").innerHTML = formatRupiah(detail.harga);
    document.getElementById("outTotal").innerHTML = formatRupiah(total);

    bagianForm.classList.add("d-none");
    bagianInvoice.classList.remove("d-none");
});

tombolKembali.addEventListener("click", function(){
    formBooking.reset();
    pesanError.classList.add("d-none");
    pesanError.textContent = "";
    bagianInvoice.classList.add("d-none");
    bagianForm.classList.remove("d-none");
    inputNama.focus();
});

// Contact section
const formContact = document.getElementById('Contactform');
const contactError = document.getElementById('contactError');
const contactSuccess = document.getElementById('contactSuccess');


const contactNama = document.getElementById('namaContact');
const contactEmail = document.getElementById('emailContact');
const contactSubjek = document.getElementById('subjekContact');
const contactPesan = document.getElementById('pesanContact');

formContact.addEventListener("input", function() {
    contactError.classList.add("d-none");
    contactSuccess.classList.add("d-none");
    contactError.replaceChildren();
    contactSuccess.textContent = "";
});

formContact.addEventListener("submit", function(event) {
    event.preventDefault();
    const errorContact = [];

    const conNama = contactNama.value.trim();
    const conEmail = contactEmail.value.trim();
    const conSubjek = contactSubjek.value.trim();
    const conPesan = contactPesan.value.trim();

    if(conNama ==="") {
        errorContact.push("Nama Pemesan Wajib Diisi  !")
    }

    if(conEmail ==="") {
        errorContact.push("Alamat email tidak boleh kosong  !")
    } else if (!conEmail.includes("@")) {
        errorContact.push("Alamat email harus mengandung karakter @gmail.com !");
    }

    if(conSubjek ==="") {
        errorContact.push("Subjek Pesan Wajib Diisi  !")
    }

    if (conPesan === "") {
        errorContact.push("Isi pesan wajib diisi !");
    }

    if (errorContact.length > 0) {
        const errorList = document.createElement("ul");
        errorList.className = "mb-0";
        errorContact.forEach(function(message) {
            const item = document.createElement("li");
            item.textContent = message;
            errorList.append(item);
        });
        contactError.replaceChildren(errorList);
        contactError.setAttribute("role", "alert");
        contactError.classList.remove("d-none");
        return;
    }

    contactSuccess.textContent = "Pesan berhasil divalidasi. Namun, formulir ini belum terhubung ke layanan pengiriman.";
    contactSuccess.setAttribute("role", "status");
    contactSuccess.classList.remove("d-none");
});

// Scroll muncul dan menghilang saat keatas atau kebawah
const scrollRevealSections = document.querySelectorAll('.about, .destination-section, .packages-section, .contact-section, footer');

if ('IntersectionObserver' in window) {
    const scrollRevealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            } else {
                entry.target.classList.remove('is-visible');
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
    });

    scrollRevealSections.forEach(function (section) {
        section.classList.add('scroll-reveal');
        scrollRevealObserver.observe(section);
    });

    document.documentElement.classList.add('js-scroll-reveal');
} else {
    scrollRevealSections.forEach(function (section) {
        section.classList.add('is-visible');
    });
}

document.querySelectorAll('.modal').forEach(function (modal) {
    modal.addEventListener('show.bs.modal', function () {
        modal.querySelectorAll('.modal-content > .row, .modal-information').forEach(function (scrollArea) {
            scrollArea.scrollTop = 0;
        });
    });
});

const bookingModalElement = document.getElementById('modalBooking');

document.querySelectorAll('.booking-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
        const packageModal = trigger.closest('.modal');
        trigger.disabled = true;

        packageModal.addEventListener('hidden.bs.modal', function () {
            trigger.disabled = false;
            bootstrap.Modal.getOrCreateInstance(bookingModalElement).show(trigger);
        }, { once: true });

        bootstrap.Modal.getOrCreateInstance(packageModal).hide();
    });
});