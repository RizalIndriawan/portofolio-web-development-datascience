// Hamburger menu toggle
function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}

// Structured gallery data with per-image titles & descriptions
const projectGalleries = {
  "blockchain-landslide": [
    {
      src: "./assets/project-7-blockchain-landslide-01-flowchart-tahapan-penelitian.jpg",
      title: "Proses Flowchart Tahapan Penelitian",
      description: `
        <p>Alur end-to-end sistem rekomendasi risiko tanah longsor berbasis AI, MCDM, dan Blockchain:</p>
        <ol>
          <li><strong>User:</strong> Pada tahap awal, pengguna atau peneliti sebagai operator sistem memasukkan parameter lingkungan yang berpengaruh terhadap potensi tanah longsor, mencakup <em>longitude</em>, <em>latitude</em>, <em>district</em>, stabilitas tanah, curah hujan, tutupan vegetasi (NDVI), jarak terhadap sungai, kemiringan lereng (<em>slope</em>), serta data historis kejadian longsor (<em>ground truth</em>). Input ini menjadi dasar bagi sistem dalam membentuk dataset yang akan diolah melalui modul AI dan MCDM.</li>
          <li><strong>Map Landslide:</strong> Proses pemetaan wilayah rawan longsor berdasarkan data spasial dan historis dari Badan Nasional Penanggulangan Bencana (BNPB) serta sumber geospasial lain. Peta ini menampilkan sebaran lokasi kejadian longsor di Pulau Jawa untuk menggambarkan distribusi risiko secara visual dan menjadi dasar penentuan titik observasi, batas administratif wilayah, serta area analisis.</li>
          <li><strong>Feature Extraction:</strong> Sistem mengekstraksi fitur utama penyebab tanah longsor yang berpengaruh terhadap risiko di tiap wilayah, meliputi kemiringan lereng, curah hujan, vegetasi (NDVI), jarak ke sungai, dan stabilitas tanah. Hasil ekstraksi fitur diolah oleh modul AI untuk menemukan pola dan hubungan antar variabel.</li>
          <li><strong>Data Collection:</strong> Data hasil ekstraksi fitur dikompilasi menjadi satu dataset terintegrasi mencakup parameter spasial dan non-spasial dengan format serta satuan yang konsisten, lalu diuji kesesuaiannya terhadap catatan historis BNPB sebagai data mentah siap proses.</li>
          <li><strong>Pre-Processing:</strong>
            <ul>
              <li><em>Data Cleaning</em> — menghapus data kosong, duplikat, atau nilai ekstrem yang tidak relevan.</li>
              <li><em>Feature Extraction</em> — pemilihan fitur-fitur penting sesuai kriteria penelitian.</li>
              <li><em>Data Normalization</em> — menyamakan skala nilai antar parameter agar proses AI dan MCDM tidak bias.</li>
            </ul>
            Tahap ini menghasilkan dataset bersih, terstandarisasi, dan siap digunakan dalam proses analisis kecerdasan buatan serta pengambilan keputusan multi kriteria.
          </li>
          <li><strong>Artificial Intelligence (AI) Module:</strong> Analisis awal berbasis AI untuk mengenali pola hubungan antar parameter (<em>pattern recognition</em>) dan klasifikasi awal tingkat risiko. AI menganalisis korelasi antar variabel seperti kemiringan lereng, curah hujan, dan vegetasi untuk menghasilkan <em>risk pattern score</em> sebagai input tambahan pada metode MCDM.</li>
          <li><strong>Dataset:</strong> Dataset hasil pra-pemrosesan dan analisis AI digabungkan menjadi dataset final yang merepresentasikan kondisi lapangan secara menyeluruh. Data ini disimpan sementara dalam sistem internal dan diverifikasi sebelum masuk ke lapisan Blockchain.</li>
          <li><strong>Smart Contract dengan Block Feature Landslide:</strong> Inti penerapan teknologi Blockchain. Dataset diverifikasi dan dicatat ke dalam <em>Smart Contract</em> sebagai pengendali otomatis yang menyimpan hasil perhitungan dan transaksi dengan hash unik (<em>immutable</em>). Hasilnya adalah blok data fitur tanah longsor (<em>Block Feature Landslide</em>) yang terverifikasi dan siap digunakan modul MCDM.</li>
          <li><strong>Ledger Crypto dengan Blockchain Record:</strong> Seluruh data hasil verifikasi dari Smart Contract disimpan permanen ke dalam Ledger Blockchain yang transparan dan terdesentralisasi, sehingga semua entri data dapat dilacak dan diaudit kapan saja.</li>
          <li><strong>Recommendation (MCDM Computing):</strong> Komputasi utama menggunakan metode <em>Multi Criteria Decision Making</em> (MCDM):
            <ul>
              <li><strong>AHP</strong> — menghitung bobot kepentingan masing-masing kriteria (curah hujan, kemiringan lereng, stabilitas tanah, dll.).</li>
              <li><strong>TOPSIS</strong> — mengukur jarak setiap wilayah terhadap kondisi ideal terbaik dan terburuk.</li>
              <li><strong>VIKOR</strong> — menentukan solusi kompromi antara hasil ideal dan kondisi aktual lapangan.</li>
            </ul>
            Kombinasi ketiga metode menghasilkan skor prioritas wilayah rawan longsor berdasarkan tingkat risiko.
          </li>
          <li><strong>Output Recommendation (Very High hingga Very Low Risk):</strong> Hasil perhitungan MCDM diklasifikasikan ke dalam kategori <em>Very High Risk</em>, <em>High Risk</em>, <em>Moderate Risk</em>, <em>Low Risk</em>, dan <em>Very Low Risk</em>, lalu ditampilkan pada dashboard peta geospasial interaktif untuk mendukung kebijakan mitigasi bencana oleh BNPB dan pemerintah daerah.</li>
          <li><strong>Final Verification (Blockchain Tahap 2):</strong> Tahap verifikasi akhir (<em>final proof</em>), di mana hasil rekomendasi sistem kembali disimpan ke dalam Blockchain untuk memastikan transparansi, keamanan, akuntabilitas, dan validitas digital yang tidak dapat dimodifikasi serta dapat diverifikasi publik.</li>
        </ol>
      `
    },
    {
      src: "./assets/project-7-blockchain-landslide-02-interface-login-metamask.jpg",
      title: "Interface Login dan Connect Metamask",
      description: `
        <p>Menampilkan alur autentikasi sistem di mana pengguna diminta menghubungkan dompet <strong>MetaMask</strong> melalui ekstensi browser untuk mengakses aplikasi berbasis DApps (<em>Landslide Risk Assessment DApp</em>).</p>
        <p>Tampilan awal menunjukkan tombol <strong>Connect with MetaMask</strong>, dilanjutkan dengan memasukkan kata sandi pada popup MetaMask lalu mengklik tombol <strong>Unlock</strong>. Setelah koneksi berhasil, sistem menampilkan status <em>'Login Successful!'</em> yang menandakan dompet MetaMask telah terhubung ke aplikasi.</p>
      `
    },
    {
      src: "./assets/project-7-blockchain-landslide-03-landslide-input-feature.jpg",
      title: "Landslide Input Feature",
      description: `
        <p>Dataset yang telah disiapkan dimasukkan melalui antarmuka <strong>Landslide Input Feature</strong>. Field yang diinput meliputi lokasi administratif (Provinsi, Kabupaten/Kota, Kecamatan, Kelurahan/Desa), koordinat (<em>Latitude</em>, <em>Longitude</em>), dan parameter risiko (<em>Rainfall</em>, <em>Slope</em>, <em>Vegetation</em>, <em>Stability</em>, <em>River Distance</em>, <em>Prediction</em>, <em>Ground Truth</em>).</p>
        <p>Setiap input tersimpan pada formulir sistem serta dicatat langsung ke jaringan blockchain melalui tombol <strong>Add block features landslide</strong>.</p>
      `
    },
    {
      src: "./assets/project-7-blockchain-landslide-04-landslide-ledger-input-1.jpg",
      title: "Landslide Ledger Input (1)",
      description: `
        <p>Menampilkan bagian parameter data pada tabel ledger yang diinput melalui modul <strong>Landslide Input Feature</strong>, meliputi koordinat (<em>Longitude</em>, <em>Latitude</em>), <em>District</em>, <em>Stability</em>, <em>Rainfall</em>, <em>Vegetation</em>, <em>River Distance</em>, <em>Slope</em>, dan <em>Prediction</em>.</p>
        <p>Setiap dataset yang diinput ke dalam sistem dijaga integritasnya dan tersimpan secara permanen serta terenkripsi di dalam jaringan blockchain untuk memastikan transparansi, keamanan, dan keaslian data.</p>
      `
    },
    {
      src: "./assets/project-7-blockchain-landslide-05-landslide-ledger-input-2.jpg",
      title: "Landslide Ledger Input (2)",
      description: `
        <p>Pada <strong>Recorded Landslide Input Feature &amp; Blockchain Details</strong>, kolom <em>Ground Truth</em>, <em>Gas Used</em>, <em>Timestamp</em>, <em>Prev Block Hash</em>, dan <em>Curr Block Hash</em> menunjukkan keterkaitan antarblok dalam jaringan blockchain (<em>blockchain chain linkage</em>).</p>
        <p>Relasi antar blok (<code>Prev</code> → <code>Curr</code>) memperkuat verifikasi dan keamanan data sehingga setiap entri yang telah tersimpan tidak dapat dimanipulasi.</p>
      `
    },
    {
      src: "./assets/project-7-blockchain-landslide-06-contract.jpg",
      title: "Contract",
      description: `
        <p>Hasil dari penambahan data pada <strong>Landslide Input Feature</strong> tercatat pada jaringan blockchain lokal Ganache di menu <strong>Contracts</strong> (<code>recommendations</code>). Pada <strong>index 0</strong> terlihat data yang telah dikirim dan disimpan di blockchain, termasuk <code>id</code>, <code>longitude</code>, <code>latitude</code>, <code>district</code> (Banyumas), <code>stability</code>, <code>rainfall</code>, <code>vegetation</code>, <code>riverdistance</code>, <code>slope</code>, <code>prediction</code>, <code>groundTruth</code>, <code>ahpScore</code>, <code>ranking</code>, dan array <code>weights</code>.</p>
      `
    },
    {
      src: "./assets/project-7-blockchain-landslide-07-hasil-pemetaan-form-input.jpg",
      title: "Hasil Pemetaan dari Form Input",
      description: `
        <p>Setelah pengguna memasukkan data lokasi melalui menu Input Data Location, sistem secara otomatis menampilkannya pada peta interaktif berbasis <strong>Leaflet</strong>. Setiap lokasi ditandai dengan marker yang dapat diklik untuk melihat detail koordinat geografis dan kriteria risiko tanah longsor (curah hujan, tutupan vegetasi, kemiringan tanah, stabilitas, jarak ke sungai, prediksi, dan ground truth).</p>
        <p>Setiap data juga dicatat otomatis ke blockchain lengkap dengan informasi <em>timestamp</em>, <em>current hash</em>, <em>previous hash</em>, dan jumlah <em>gas used</em> untuk menjamin keaslian, keamanan, dan transparansi data.</p>
      `
    },
    {
      src: "./assets/project-7-blockchain-landslide-08-hasil-perhitungan-ahp.jpg",
      title: "Hasil Perhitungan AHP",
      description: `
        <p>Setelah 10 parameter diisi, sistem menghitung rekomendasi menggunakan metode <strong>AHP</strong> melalui smart contract. Hasil perhitungan terekam di blockchain dan ditampilkan pada aplikasi serta console browser.</p>
        <p>Log console menampilkan proses perhitungan mulai dari <em>Pairwise Matrix</em>, <em>Normalized Matrix</em>, <em>Calculated Weights</em>, <em>Lambda Max</em>, <em>Consistency Index (CI)</em>, hingga <em>Consistency Ratio (CR)</em> untuk memastikan konsistensi perhitungan (<code>CR &lt; 0.1</code>) dan peringkat risiko.</p>
      `
    },
    {
      src: "./assets/project-7-blockchain-landslide-09-hasil-perhitungan-topsis.jpg",
      title: "Hasil Perhitungan TOPSIS",
      description: `
        <p>Hasil perhitungan rekomendasi menggunakan metode <strong>TOPSIS</strong> ditampilkan dalam tabel peringkat serta log console yang mencatat penyimpanan setiap transaksi ke blockchain (termasuk <em>transaction hash</em>) dan nilai <em>TOPSIS Score</em> masing-masing alternatif.</p>
        <p>Pada hasil ini, <strong>Ciamis</strong> menempati skor tertinggi sebesar <strong>0.7580</strong>. Seluruh langkah perhitungan dapat dipantau secara transparan dan tercatat aman di blockchain.</p>
      `
    },
    {
      src: "./assets/project-7-blockchain-landslide-10-hasil-perhitungan-vikor.jpg",
      title: "Hasil Perhitungan VIKOR",
      description: `
        <p>Pada metode <strong>VIKOR</strong>, hasil perhitungan berupa <em>Q Index</em>, <em>S (Utility)</em>, dan <em>R (Regret)</em> ditampilkan pada tabel beserta pemeriksaan kondisi (<em>Acceptable Advantage</em> dan <em>Acceptable Stability</em>) dan dicatat lengkap di console hingga penyimpanan ke blockchain.</p>
        <p>Dengan alur ini, pengguna dapat memantau setiap langkah perhitungan secara transparan, dari perhitungan berbobot hingga peringkat akhir yang tersimpan aman di jaringan blockchain.</p>
      `
    },
    {
      src: "./assets/project-7-blockchain-landslide-11-visualisasi-chain-map.jpg",
      title: "Visualisasi Chain Map (AHP - Pekalongan)",
      description: `
        <p>Memperlihatkan tampilan <strong>Landslide Recommender System</strong> untuk hasil perhitungan metode <strong>AHP</strong> pada wilayah <strong>Pekalongan</strong> dengan status <em>Moderate Risk</em> (Rank #6).</p>
        <p>Popup peta interaktif menyajikan detail <strong>AHP Score (0.3804)</strong>, koordinat geografis (<code>-6.9332, 109.6271</code>), parameter risiko (stabilitas, vegetasi, curah hujan, jarak ke sungai, kemiringan tanah), serta bukti pencatatan blockchain berupa <em>gas used</em>, <em>timestamp</em>, <em>prev hash</em>, dan <em>curr hash</em>.</p>
      `
    },
    {
      src: "./assets/project-7-blockchain-landslide-12-peta-risiko-mcdm-ahp.jpg",
      title: "Peta Risiko MCDM — AHP (Banyumas)",
      description: `
        <p>Menampilkan hasil pemetaan risiko tanah longsor berbasis metode <strong>AHP</strong> di Pulau Jawa. Pada contoh marker <strong>Banyumas</strong>, sistem menampilkan klasifikasi <strong>Very Low Risk</strong> dengan <strong>AHP Score 0.4339</strong> (Rank #1), lengkap dengan parameter kriteria serta informasi hash dan gas used dari blockchain.</p>
        <p>Warna marker merepresentasikan tingkat risiko mulai dari biru (<em>Very Low Risk</em>), hijau (<em>Low Risk</em>), kuning (<em>Moderate Risk</em>), oranye (<em>High Risk</em>), hingga merah (<em>Very High Risk</em>).</p>
      `
    },
    {
      src: "./assets/project-7-blockchain-landslide-13-peta-risiko-mcdm-topsis.jpg",
      title: "Peta Risiko MCDM — TOPSIS",
      description: `
        <p>Menampilkan perbandingan visual hasil perhitungan risiko tanah longsor dengan metode <strong>TOPSIS</strong> menggunakan marker berlabel <strong>T</strong> di peta interaktif.</p>
        <p>Pada hasil TOPSIS, <strong>Ciamis</strong> memperoleh skor tertinggi <strong>0.7580</strong> (<em>Very Low Risk</em>), sementara popup menampilkan detail wilayah seperti <strong>Banyumas</strong> lengkap dengan parameter risiko dan pencatatan hash blockchain untuk mempermudah perbandingan lintas metode MCDM.</p>
      `
    },
    {
      src: "./assets/project-7-blockchain-landslide-14-peta-risiko-mcdm-vikor.jpg",
      title: "Peta Risiko MCDM — VIKOR (Banyumas)",
      description: `
        <p>Menampilkan hasil pemetaan risiko tanah longsor menggunakan metode <strong>VIKOR</strong> dengan marker berlabel <strong>V</strong>. Pada wilayah <strong>Banyumas</strong>, diperoleh nilai <strong>Q Index 0.6012</strong>, <em>S (Utility) 0.3261</em>, dan <em>R (Regret) 0.1000</em> pada <strong>Rank #6</strong> (<em>Moderate Risk</em>).</p>
        <p>Visualisasi peta ini memudahkan perbandingan penyebaran tingkat risiko antara AHP, TOPSIS, dan VIKOR secara intuitif dan transparan.</p>
      `
    },
    {
      src: "./assets/project-7-blockchain-landslide-15-transaksi-blockchain-smart-contract.jpg",
      title: "Transaksi Blockchain dengan Smart Contract",
      description: `
        <p>Menunjukkan bukti transaksi penyimpanan hasil rekomendasi metode <strong>VIKOR</strong> ke dalam jaringan blockchain lokal <strong>Ganache</strong> (event <code>RecommendationAdded</code>).</p>
        <ul>
          <li><strong>Tx Hash:</strong> <code>0x2a05f68193ce782b40307b2d94f6b6c87cce9084fc93a2df629f67435ffbd6d9</code></li>
          <li><strong>Block Time:</strong> <code>2025-11-25 02:20:55</code></li>
          <li><strong>ID:</strong> <code>50</code></li>
          <li><strong>District:</strong> <strong>Pemalang</strong></li>
          <li><strong>VikorQ:</strong> <code>10000</code> | <strong>Ranking:</strong> <code>10</code></li>
        </ul>
        <p>Seluruh detail transaksi tercatat permanen dalam blockchain sehingga terverifikasi secara matematis, aman, transparan, dan tidak dapat dimanipulasi.</p>
      `
    }
  ]
};

// Gallery modal
let galleryImages = [];
let currentIndex = 0;

function openGallery(title, images) {
  const source = typeof images === "string" ? projectGalleries[images] || [] : images;
  galleryImages = source;
  currentIndex = 0;

  document.getElementById("gallery-title").textContent = title;
  document.getElementById("gallery-total").textContent = galleryImages.length;

  updateGalleryImage();
  buildThumbnails();

  document.getElementById("gallery-modal").style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeGallery() {
  document.getElementById("gallery-modal").style.display = "none";
  document.body.style.overflow = "auto";
}

function updateGalleryImage() {
  const item = galleryImages[currentIndex];
  const isObject = item && typeof item === "object";
  const imgEl = document.getElementById("gallery-main-img");
  imgEl.src = isObject ? item.src : item;
  imgEl.alt = isObject && item.title ? item.title : "Project screenshot";
  document.getElementById("gallery-current").textContent = currentIndex + 1;

  // Update optional caption box
  const captionBox = document.getElementById("gallery-caption");
  const captionTitle = document.getElementById("gallery-caption-title");
  const captionBody = document.getElementById("gallery-caption-body");
  if (captionBox && isObject && (item.title || item.description)) {
    captionTitle.textContent = item.title || "";
    captionTitle.style.display = item.title ? "block" : "none";
    captionBody.innerHTML = item.description || "";
    captionBox.style.display = "block";
    captionBox.scrollTop = 0;
  } else if (captionBox) {
    captionBox.style.display = "none";
    captionTitle.textContent = "";
    captionBody.innerHTML = "";
  }

  // Update active thumbnail
  const thumbs = document.querySelectorAll(".gallery-thumb");
  thumbs.forEach((thumb, i) => {
    thumb.classList.toggle("active", i === currentIndex);
  });
}

function nextImage() {
  currentIndex = (currentIndex + 1) % galleryImages.length;
  updateGalleryImage();
}

function prevImage() {
  currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
  updateGalleryImage();
}

function goToImage(index) {
  currentIndex = index;
  updateGalleryImage();
}

function buildThumbnails() {
  const container = document.getElementById("gallery-thumbnails");
  container.innerHTML = "";

  galleryImages.forEach((item, i) => {
    const isObject = item && typeof item === "object";
    const thumb = document.createElement("img");
    thumb.src = isObject ? item.src : item;
    thumb.alt = isObject && item.title ? item.title : "Thumbnail " + (i + 1);
    if (isObject && item.title) thumb.title = item.title;
    thumb.className = "gallery-thumb" + (i === 0 ? " active" : "");
    thumb.onclick = () => goToImage(i);
    container.appendChild(thumb);
  });
}

// Close gallery on ESC key
document.addEventListener("keydown", (e) => {
  const modal = document.getElementById("gallery-modal");
  if (modal.style.display === "flex") {
    if (e.key === "Escape") closeGallery();
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "ArrowLeft") prevImage();
  }
});

// Close gallery when clicking outside content
document.addEventListener("click", (e) => {
  if (e.target.id === "gallery-modal") {
    closeGallery();
  }
});
