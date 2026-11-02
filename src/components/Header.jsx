
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile menu when a link is clicked
  const closeMenu = () => setMenu(false);

  return (
    <>
      <style>{`
        .header {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 9999;
          background: transparent;
          transition: background 0.3s ease,
                      box-shadow 0.3s ease;
        }

        .header.active {
          position: fixed;
          top: 0;
          background: #fff;
          box-shadow: 0 4px 18px rgba(0,0,0,0.08);
        }

        .header-container {
          max-width: 1300px;
          width: 92%;
          margin: 0 auto;
          height: 113px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
        }

        .header .logo {
          display: flex;
          align-items: center;
          flex-shrink: 0;
          text-decoration: none;
        }

        .header .logo img {
          display: block;
          width: 220px;
          max-width: 100%;
          height: auto;
          object-fit: contain;
        }

        .header .nav {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 35px;
          margin: 0;
          padding: 0;
        }

        .header .nav a {
          position: relative;
          display: inline-block;
          color: #111;
          font-size: 14px;
          font-weight: 700;
          letter-spacing: 0.5px;
          line-height: 1.5;
          text-decoration: none;
          white-space: nowrap;
          transition: color 0.3s ease;
        }

        .header .nav a:hover {
          color: #9d001b;
        }

        .header .nav a:first-child::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -10px;
          width: 100%;
          height: 3px;
          background: #9d001b;
        }

        .header .apply-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          padding: 13px 30px;
          border: 2px solid #9d001b;
          border-radius: 40px;
          background: #9d001b;
          color: #fff;
          font-size: 14px;
          font-weight: 800;
          text-decoration: none;
          white-space: nowrap;
          transition: 0.3s ease;
        }

        .header .apply-btn:hover {
          background: transparent;
          color: #9d001b;
        }

        .header .hamburger {
          display: none;
          width: 42px;
          height: 42px;
          padding: 8px;
          border: none;
          background: transparent;
          cursor: pointer;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 5px;
        }

        .header .hamburger span {
          display: block;
          width: 25px;
          height: 2px;
          border-radius: 3px;
          background: #111;
          transition: 0.3s ease;
        }

        /* TABLET AND MOBILE */
        @media (max-width: 900px) {
          .header,
          .header.active {
            position: relative;
            top: auto;
            left: auto;
            background: #fff;
            box-shadow: 0 2px 10px rgba(0,0,0,0.06);
          }

          .header-container {
            width: 100%;
            height: 76px;
            padding: 0 18px;
            gap: 12px;
          }

          .header .logo {
            min-width: 0;
          }

          .header .logo img {
            width: 155px;
            max-width: 100%;
          }

          .header .nav {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            width: 100%;
            height: auto;
            margin: 0;
            padding: 10px 22px 22px;
            display: none !important;
            flex-direction: column;
            align-items: stretch;
            justify-content: flex-start;
            gap: 0;
            background: #fff;
            box-shadow: 0 12px 18px rgba(0,0,0,0.10);
            border-top: 1px solid #eee;
            z-index: 10000;
          }

          .header .nav.open {
            display: flex !important;
          }

          .header .nav a {
            display: flex;
            align-items: center;
            width: 100%;
            min-height: 48px;
            padding: 12px 0;
            margin: 0;
            color: #111 !important;
            font-size: 14px;
            line-height: 1.5;
            white-space: normal;
            border-bottom: 1px solid #eee;
          }

          .header .nav a:first-child::after {
            display: none;
          }

          .header .nav a:hover {
            color: #9d001b !important;
          }

          .header .apply-btn {
            display: none;
          }

          .header .hamburger {
            display: flex;
            margin-left: auto;
          }
        }

        @media (max-width: 380px) {
          .header-container {
            height: 70px;
            padding: 0 12px;
          }

          .header .logo img {
            width: 135px;
          }

          .header .hamburger {
            width: 38px;
            height: 38px;
          }
        }
      `}</style>

      <header className={`header ${scrolled ? "active" : ""}`}>
        <div className="header-container">
          <Link to="/" className="logo" onClick={closeMenu}>
            <img
              src="/right-logo.png"
              alt="The Chai Theka"
            />
          </Link>

          <nav className={`nav ${menu ? "open" : ""}`}>
            <Link to="/" onClick={closeMenu}>
              HOME
            </Link>

            <Link to="/franchise" onClick={closeMenu}>
              FRANCHISE
            </Link>

            <Link to="/story" onClick={closeMenu}>
              OUR STORY
            </Link>

            <Link to="/why-us" onClick={closeMenu}>
              WHY US
            </Link>

            <Link to="/faq" onClick={closeMenu}>
              FAQ
            </Link>

            <Link to="/testimonials" onClick={closeMenu}>
              TESTIMONIALS
            </Link>
          </nav>
          
<a
  href="https://wa.me/919643300035?text=Hi%20The%20Chai%20Theka%20Team!%20I%20am%20interested%20in%20starting%20a%20Chai%20Theka%20franchise.%20Please%20share%20the%20investment%20details%2C%20franchise%20process%2C%20and%20available%20locations."
  className="apply-btn"
  target="_blank"
  rel="noopener noreferrer"
>
  Apply Now
</a>


          <button
            type="button"
            className="hamburger"
            onClick={() => setMenu(!menu)}
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            aria-controls="mobile-navigation"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>
    </>
  );
};

export default Header;