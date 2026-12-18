import { useState } from "react";

function Pelatihan() {
  const [showDetail, setShowDetail] = useState(false);
  const [activeCertificate, setActiveCertificate] = useState(0);

  const pelatihan = {
    name: "Fullstack Web Developer",
    organizer: "Nurul Fikri Academy",
    period: "2026",
    description: "Mengikuti program Studi Independen Bersertifikat Fullstack Web Developer dengan mempelajari pengembangan frontend, backend, database, dan implementasi aplikasi web.",
    certificates: {
      nfAcademy: [
        {
          id: 1,
          image: "../../images/pelatihan/nfacademy.jpg",
        },
        {
          id: 2,
          image: "../../images/pelatihan/nfacademy2.jpg",
        },
      ],
      bnsp: {
        name: "Sertifikat Kompetensi BNSP",
        image: "../../images/pelatihan/bnsp-cens.jpg",
      },
    },
  };

  return (
    <section id="pelatihan" className="py-5">
      <div className="container">
        <div className="pelatihan-header">
          <span className="section-tag">Pelatihan</span>
          <h2 className="mt-3">Training &amp; Certifications</h2>
          <p style={{ color: "var(--ink-soft)" }}>Klik kartu untuk melihat detail dan sertifikat.</p>
        </div>

        <div className="pelatihan-list">
          <div className="pelatihan-card" onClick={() => setShowDetail(!showDetail)}>
            <div className="pelatihan-info">
              <span className="pelatihan-year">{pelatihan.period}</span>

              <h3>{pelatihan.name}</h3>

              <p>
                <i className="bi bi-building me-2"></i>
                {pelatihan.organizer}
              </p>

              <span className="pelatihan-link">{showDetail ? "Tutup Detail ↑" : "Lihat Detail ↓"}</span>
            </div>
          </div>
        </div>

        {showDetail && (
          <div className="pelatihan-expanded">
            <h3>Tentang Pelatihan</h3>
            <p style={{ color: "var(--ink-soft)" }}>{pelatihan.description}</p>

            {/* Sertifikat NF Academy */}
            <div className="certificate-section">
              <h3>Sertifikat NF Academy</h3>

              <div className="certificate-carousel">
                <button className="carousel-btn" onClick={() => setActiveCertificate((activeCertificate - 1 + pelatihan.certificates.nfAcademy.length) % pelatihan.certificates.nfAcademy.length)}>
                  &#10094;
                </button>

                <img src={pelatihan.certificates.nfAcademy[activeCertificate].image} alt="Sertifikat NF Academy" className="certificate-image" />

                <button className="carousel-btn" onClick={() => setActiveCertificate((activeCertificate + 1) % pelatihan.certificates.nfAcademy.length)}>
                  &#10095;
                </button>
              </div>

              <p className="certificate-counter">
                {activeCertificate + 1} / {pelatihan.certificates.nfAcademy.length}
              </p>
            </div>

            {/* Sertifikat BNSP */}
            <div className="certificate-section bnsp-section">
              <h3>{pelatihan.certificates.bnsp.name}</h3>

              <img src={pelatihan.certificates.bnsp.image} alt="Sertifikat BNSP" className="certificate-image bnsp-image" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Pelatihan;
