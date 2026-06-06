import React, { useState } from "react";
import "./App.css";

const posts = [
  {
    id: 1,
    category: "Review",
    tag: "Viral",
    title: "Nasi Goreng Kampung Bu Sari: Sederhana tapi Bikin Nagih",
    excerpt:
      "Dari warung kecil di pinggir jalan, nasi goreng ini punya cita rasa autentik yang susah dilupakan. Wangi kencur dan daun salam jadi pembeda utamanya.",
    date: "2 Juni 2025",
    readTime: "4 menit",
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&q=80",
    content:
      "Warung Bu Sari sudah berdiri sejak 1998 di sudut Jalan Parangtritis. Nasi goreng kampungnya menggunakan beras pandan wangi dengan bumbu yang diulek manual setiap hari. Kunci kelezatannya ada pada penggunaan kencur segar dan daun salam yang memberikan aroma khas berbeda dari nasi goreng biasa. Harga per porsi sangat terjangkau, disajikan dengan telur mata sapi dan kerupuk rambak yang renyah. Warung buka setiap hari mulai pukul 17.00 hingga habis — biasanya sekitar pukul 21.00.",
  },
  {
    id: 2,
    category: "Resep",
    tag: "Mudah",
    title: "Resep Mie Ayam Bakso Homemade Ala Warung Pak Dhe",
    excerpt:
      "Kuah kaldu yang gurih, ayam cincang berbumbu kecap manis, dan bakso kenyal buatan sendiri. Semua bisa kamu bikin di rumah dengan bahan yang mudah didapat.",
    date: "28 Mei 2025",
    readTime: "7 menit",
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80",
    content:
      "Bahan kuah: tulang ayam 500g, jahe 3 ruas, bawang putih 6 siung, merica butir 1 sdt. Rebus selama 2 jam hingga kaldu keluar sempurna. Untuk topping ayam: cincang dada ayam, tumis dengan bawang putih, kecap manis, saus tiram, garam, dan gula. Masak hingga kering dan harum. Sajikan di atas mie kuning yang sudah direbus, tambahkan bakso, sawi hijau, bawang goreng, dan taburan daun bawang.",
  },
  {
    id: 3,
    category: "Wisata Kuliner",
    tag: "Wajib Coba",
    title: "Jalan-Jalan Kuliner di Malioboro: 5 Jajanan yang Wajib Dicoba",
    excerpt:
      "Malioboro bukan cuma soal batik dan becak. Deretan jajanan kaki lima di sini menyimpan surga rasa — dari bakpia hingga wedang ronde.",
    date: "20 Mei 2025",
    readTime: "5 menit",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80",
    content:
      "1. Bakpia Pathok 25 — isian kacang hijau lembut, kulit renyah tipis, wajib beli buat oleh-oleh. 2. Gudeg Yu Djum — manis legit khas Yogya, disajikan dengan krecek dan ayam opor. 3. Wedang Ronde — minuman jahe panas dengan isian kacang tanah dan bola-bola tepung kenyal. 4. Angkringan Lik Man — nasi kucing dengan lauk beragam, suasana lesehan di bawah bintang. 5. Sate Klathak Pak Pong — sate kambing dengan tusukan besi, dibakar sempurna tanpa bumbu berlebihan.",
  },
  {
    id: 4,
    category: "Resep",
    tag: "Tradisional",
    title: "Cara Bikin Rendang yang Hitam, Kering, dan Meresap Sempurna",
    excerpt:
      "Rendang asli Minang butuh kesabaran 4 jam di atas api. Tapi hasilnya? Daging empuk dengan bumbu yang meresap hingga ke dalam serat daging.",
    date: "15 Mei 2025",
    readTime: "10 menit",
    image:
      "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=600&q=80",
    content:
      "Kunci rendang hitam sempurna ada pada santan kelapa segar dan api kecil yang konsisten. Gunakan 1 kg daging sapi bagian sengkel, potong besar. Bumbu halus: cabai merah 20 buah, bawang merah 15 siung, bawang putih 8 siung, jahe, lengkuas, kunyit, dan kemiri. Masak santan dengan bumbu hingga mendidih, masukkan daging dan rempah (serai, daun jeruk, daun kunyit). Masak dengan api sedang sambil terus diaduk selama 3-4 jam hingga santan mengering dan daging berwarna hitam kecokelatan.",
  },
  {
    id: 5,
    category: "Review",
    tag: "Hits",
    title: "Kopi Klotok Kaliurang: Ngopi Sambil Lihat Sawah Terhampar",
    excerpt:
      "Secangkir kopi susu panas, pisang goreng krispi, dan panorama sawah hijau di pagi hari. Ini bukan mimpi — ini nyata di Kopi Klotok, Kaliurang.",
    date: "10 Mei 2025",
    readTime: "3 menit",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    content:
      "Kopi Klotok buka sejak pukul 06.00 pagi. Menu andalannya adalah kopi susu jahe yang disajikan dalam gelas blek. Suasana lesehan di atas tikar dengan pemandangan sawah membuat pengalaman ngopi terasa autentik dan menyejukkan. Pisang goreng krispinya dibuat dari pisang kepok matang, disajikan hangat dengan taburan gula merah. Lokasi: Jalan Kaliurang Km 19, buka setiap hari. Harga sangat terjangkau, di bawah Rp 30.000 per orang.",
  },
  {
    id: 6,
    category: "Wisata Kuliner",
    tag: "Hidden Gem",
    title: "Soto Bathok Mbah Katro: Makan di Mangkuk Tempurung Kelapa",
    excerpt:
      "Di Prambanan, ada warung soto unik yang menyajikan makanan dalam mangkuk bathok (tempurung kelapa). Pengalaman makan yang benar-benar tidak terlupakan.",
    date: "5 Mei 2025",
    readTime: "4 menit",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80",
    content:
      "Soto ayam bening dengan irisan ayam kampung, tauge segar, dan perasan jeruk nipis disajikan dalam tempurung kelapa asli yang telah dibersihkan dan dihaluskan. Setiap bathok bisa menampung sekitar 200ml kuah panas. Uniknya, meski terlihat kecil, satu porsi terdiri dari 3 bathok sehingga tetap mengenyangkan. Lokasinya di dekat Candi Prambanan, buka pagi hari hingga sore. Datang pagi untuk mendapat ayam kampung pilihan terbaik.",
  },
];

const categories = ["Semua", "Review", "Resep", "Wisata Kuliner"];

export default function App() {
  const [active, setActive] = useState("Semua");
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");

  const filtered = posts.filter((p) => {
    const matchCat = active === "Semua" || p.category === active;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  if (selected) {
    const post = posts.find((p) => p.id === selected);
    return (
      <div className="app">
        <nav className="navbar">
          <div className="nav-brand">
            <span className="brand-icon">🍽️</span>
            <span className="brand-name">RasaNusantara</span>
          </div>
          <button className="back-btn" onClick={() => setSelected(null)}>
            ← Kembali
          </button>
        </nav>
        <div className="article-page">
          <div className="article-hero-img">
            <img src={post.image} alt={post.title} />
            <div className="article-hero-overlay">
              <span className="article-cat">{post.category}</span>
              <h1 className="article-title">{post.title}</h1>
              <div className="article-meta">
                <span>📅 {post.date}</span>
                <span>⏱ {post.readTime} baca</span>
              </div>
            </div>
          </div>
          <div className="article-body-wrap">
            <p className="article-excerpt">{post.excerpt}</p>
            <hr className="article-divider" />
            <p className="article-body">{post.content}</p>
            <p className="article-body" style={{ marginTop: 16 }}>
              Kuliner Indonesia memang tidak ada habisnya untuk dieksplorasi.
              Setiap daerah menyimpan kekayaan rasa yang unik, mencerminkan
              budaya dan tradisi lokal yang kaya. Jangan ragu untuk mencoba
              langsung dan rasakan sendiri pengalamannya!
            </p>
            <button
              className="back-btn-bottom"
              onClick={() => setSelected(null)}
            >
              ← Kembali ke Blog
            </button>
          </div>
        </div>
        <footer className="footer">
          <div className="footer-inner">
            <div className="footer-brand">🍽️ RasaNusantara</div>
            <p>© 2025 RasaNusantara · Blog Kuliner Indonesia</p>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="app">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-brand">
          <span className="brand-icon">🍽️</span>
          <span className="brand-name">RasaNusantara</span>
        </div>
        <div className="nav-links">
          {categories.map((c) => (
            <button
              key={c}
              className={"nav-link" + (active === c ? " active" : "")}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <input
          className="search-input"
          placeholder="🔍 Cari artikel..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">✨ Blog Kuliner Indonesia</p>
          <h1>
            Jelajahi Cita Rasa
            <br />
            <em>Nusantara</em>
          </h1>
          <p className="hero-sub">
            Resep autentik, review jujur, dan wisata kuliner dari seluruh
            penjuru Indonesia.
          </p>
        </div>
        <div className="hero-floats">
          <span className="float f1">🍜</span>
          <span className="float f2">🥘</span>
          <span className="float f3">🍖</span>
          <span className="float f4">☕</span>
          <span className="float f5">🍛</span>
        </div>
      </section>

      {/* FEATURED */}
      <section className="featured-section">
        <div className="featured-label">📌 Artikel Unggulan</div>
        <div className="featured-card" onClick={() => setSelected(posts[0].id)}>
          <div className="featured-img">
            <img src={posts[0].image} alt={posts[0].title} />
          </div>
          <div className="featured-info">
            <span className="tag">{posts[0].tag}</span>
            <h2>{posts[0].title}</h2>
            <p>{posts[0].excerpt}</p>
            <div className="post-meta">
              <span>📅 {posts[0].date}</span>
              <span>⏱ {posts[0].readTime} baca</span>
            </div>
            <button className="read-btn">Baca Selengkapnya →</button>
          </div>
        </div>
      </section>

      {/* GRID */}
      <section className="posts-section">
        <div className="posts-header">
          <h2>Artikel Terbaru</h2>
          <span className="posts-count">{filtered.length} artikel</span>
        </div>
        {filtered.length === 0 ? (
          <div className="empty">😔 Artikel tidak ditemukan.</div>
        ) : (
          <div className="posts-grid">
            {filtered.map((post) => (
              <article
                key={post.id}
                className="post-card"
                onClick={() => setSelected(post.id)}
              >
                <div className="post-img">
                  <img src={post.image} alt={post.title} />
                  <span className="post-img-cat">{post.category}</span>
                </div>
                <div className="post-body">
                  <div className="post-tags">
                    <span className="tag-badge">{post.tag}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <div className="post-meta">
                    <span>📅 {post.date}</span>
                    <span>⏱ {post.readTime} baca</span>
                  </div>
                  <button className="read-btn">Baca Selengkapnya →</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">🍽️ RasaNusantara</div>
          <p>Blog kuliner yang mengangkat kekayaan cita rasa Indonesia.</p>
          <p>📍 Yogyakarta, Indonesia &nbsp;·&nbsp; ✉️ rasa@nusantara.id</p>
          <p className="footer-copy">
            © 2025 RasaNusantara. Dibuat dengan React.js 🍜
          </p>
        </div>
      </footer>
    </div>
  );
}
