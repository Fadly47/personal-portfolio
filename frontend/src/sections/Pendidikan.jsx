import { useState } from "react";
import "../components/Pendidikan.css";

function Pendidikan() {
  const [activependidikan, setActivependidikan] = useState(null);

  const pendidikanData = [
    {
      id: 1,
      name: "SMA Methodist 1 Palembang",
      period: "2019 - 2022",
      description: "Tuliskan pengalaman dan cerita singkat selama menempuh pendidikan SMA.",
      image: "../../public/images/pendidikan/sma.jpg",
    },
    {
      id: 2,
      name: "Politeknik Negeri Sriwijaya",
      period: "2022 - Sekarang",
      major: "D4 Manajemen Informatika",
      description: "Menempuh pendidikan tinggi dengan fokus pada pengembangan sistem informasi dan teknologi web.",
      image: "../../public/images/pendidikan/polsri.jpg",
    },
  ];

  return (
    <section id="pendidikan" className="py-5">
      <div className="container d-flex flex-column align-items-center">
        <div className="pendidikan-header">
          <span className="section-tag">Pendidikan</span>
          <h2 className="mt-3">Riwayat Pendidikan Saya</h2>
          <p style={{ color: "var(--ink-soft)" }}>Klik setiap tahap untuk melihat detailnya.</p>
        </div>

        <div className="pendidikan-timeline">
          {pendidikanData.map((pendidikan) => (
            <div key={pendidikan.id} className={`pendidikan-item ${activependidikan === pendidikan.id ? "active" : ""}`} onMouseEnter={() => setActivependidikan(pendidikan.id)} onMouseLeave={() => setActivependidikan(null)}>
              <button
                type="button"
                className="pendidikan-dot"
                aria-label={`Tampilkan informasi ${pendidikan.name}`}
                aria-expanded={activependidikan === pendidikan.id}
                onClick={() => setActivependidikan(activependidikan === pendidikan.id ? null : pendidikan.id)}
              />

              <div className="pendidikan-content">
                <h3 onClick={() => setActivependidikan(activependidikan === pendidikan.id ? null : pendidikan.id)}>{pendidikan.name}</h3>

                <p>{pendidikan.period}</p>
                {pendidikan.major && <p>{pendidikan.major}</p>}

                <div className="pendidikan-detail">
                  <img src={pendidikan.image} alt={pendidikan.name} />
                  <p>{pendidikan.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pendidikan;
