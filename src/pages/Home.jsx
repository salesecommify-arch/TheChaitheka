
import React from "react";

const Home = ({
  desktopBanner = "/final-home-banner.png",
  mobileBanner = "/new-mobile.png",
}) => {
  return (
    <>
      <style>{`
        .home-hero {
          position: relative;
          width: 100%;
          display: flex;
          align-items: center;
          background-image: var(--desktop-banner);
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          aspect-ratio: 1900 / 800;
          overflow: hidden;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(255,255,255,.85),
            rgba(255,255,255,.25),
            rgba(0,0,0,.15)
          );
          pointer-events: none;
        }

        .hero-container {
          width: min(1300px, 92%);
          margin: auto;
          position: relative;
          z-index: 2;
        }

        .hero-content {
          max-width: 650px;
        }

        .hero-content h1 {
          font-size: 75px;
          line-height: .95;
          font-weight: 900;
          color: #050505;
          margin: 0;
          letter-spacing: -2px;
        }

        .hero-content h1 span {
          color: #9d001b;
        }

        .hero-content p {
          margin-top: 35px;
          font-size: 18px;
          line-height: 1.7;
          color: #333;
          font-weight: 600;
        }

        .hero-content p span {
          color: #9d001b;
          padding: 0 12px;
        }

        .hero-btn {
          margin-top: 25px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          padding: 18px 45px;
          background: #9d001b;
          color: #fff;
          text-decoration: none;
          border-radius: 40px;
          font-size: 20px;
          font-weight: 700;
          transition: .3s;
        }

        .hero-btn:hover {
          background: #700013;
          transform: translateY(-3px);
        }

        .hero-btn span {
          font-size: 28px;
        }

        /* TABLET */
        @media (max-width: 900px) {
          .home-hero {
            aspect-ratio: 4 / 3;
            background-position: center;
          }

          .hero-content {
            max-width: 55%;
          }

          .hero-content h1 {
            font-size: clamp(32px, 5vw, 50px);
            letter-spacing: -1px;
          }

          .hero-content p {
            font-size: 14px;
            margin-top: 20px;
          }

          .hero-content p span {
            padding: 0 5px;
          }
        }

        /* MOBILE BANNER */
        @media (max-width: 600px) {
          .home-hero {
            width: 100%;
            aspect-ratio: 3 / 4;
            min-height: 0;
            background-image: var(--mobile-banner);
            background-size: cover;
            background-position: center center;
            align-items: flex-start;
          }

          .hero-overlay {
            background: linear-gradient(
              180deg,
              rgba(255,248,235,.08) 0%,
              rgba(255,248,235,.08) 45%,
              rgba(255,248,235,.25) 100%
            );
          }

          .hero-container {
            width: 90%;
            margin: 0 auto;
            padding-top: 28px;
            padding-bottom: 25px;
          }

          .hero-content {
            max-width: 100%;
          }

          .hero-content h1 {
            font-size: clamp(27px, 7.5vw, 38px);
            line-height: 1.04;
            letter-spacing: -1px;
          }

          .hero-content p {
            max-width: 100%;
            margin-top: 15px;
            font-size: 12px;
            line-height: 1.7;
          }

          .hero-content p span {
            padding: 0 5px;
          }

          .hero-btn {
            margin-top: 18px;
            padding: 12px 24px;
            gap: 12px;
            font-size: 15px;
          }

          .hero-btn span {
            font-size: 22px;
          }
        }

        @media (max-width: 380px) {
          .home-hero {
            aspect-ratio: 3 / 4;
          }

          .hero-container {
            width: 90%;
            padding-top: 22px;
          }

          .hero-content h1 {
            font-size: 27px;
          }

          .hero-content p {
            font-size: 11px;
          }
        }
      `}</style>

      <section
        className="home-hero"
        style={{
          "--desktop-banner": `url("${desktopBanner}")`,
          "--mobile-banner": `url("${mobileBanner}")`,
        }}
      >
        {/* <div className="hero-overlay"></div>

        <div className="hero-container">
          <div className="hero-content">
            <h1>
              Become a
              <br />
              <span>The Chai Theka</span>
              <br />
              Store Owner
            </h1>

            <p>
              Established 2017
              <span>•</span>
              Scalable Format
              <span>•</span>
              Complete Franchise Support
            </p>

            <a href="/franchise" className="hero-btn">
              Apply Now
              <span>→</span>
            </a>
          </div>
        </div> */}
      </section>
    </>
  );
};

export default Home;