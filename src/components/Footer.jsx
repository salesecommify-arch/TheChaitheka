import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <>
      <footer className="main-footer">

        <div className="footer-container">

          {/* =========================================
              CORPORATE INFORMATION
          ========================================== */}
          <div className="footer-column corporate-column">

            <h3>
              Corporate Information:
            </h3>

            <p>
              <strong>
                THE CHAI THEKA
              </strong>
            </p>

            <p>
              <strong>Phone Number:</strong>{" "}
              +91 9643300035
            </p>

            <p>
              <strong>Registered Address:</strong>{" "}
               2/6, Ground Floor, Main Babarpur Road, Tomar Marg, Shahdara, Delhi – 110093
            </p>

            <p>
              Please reach us at:{" "}
              <a href="mailto:thechaithekaindia@gmail.com">
                  thechaithekaindia@gmail.com
                </a>
            </p>

          </div>



          {/* =========================================
              SOCIAL MEDIA
          ========================================== */}
          <div className="footer-column social-column">

            <h3>
              Follow Us On:
            </h3>

            <div className="social-icons">

              {/* Facebook */}
              <a
                href="https://www.facebook.com/share/1N67ECNSSC/"
                aria-label="Facebook"
                className="social facebook"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="25"
                  height="25"
                  fill="currentColor"
                >
                  <path d="M14 8h3V4h-3c-3.3 0-5 1.7-5 5v3H6v4h3v8h4v-8h3.5l.5-4H13V9c0-.7.3-1 1-1z" />
                </svg>
              </a>


              {/* X */}
              <a
                href="https://youtube.com/@thechaithekaofficial?si=Oe5G3wcKCMjVyGfv"
                aria-label="X"
                className="social x-social"
              >
                <svg  width="25"
                  height="25" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="none"><path fill="red" d="M14.712 4.633a1.754 1.754 0 00-1.234-1.234C12.382 3.11 8 3.11 8 3.11s-4.382 0-5.478.289c-.6.161-1.072.634-1.234 1.234C1 5.728 1 8 1 8s0 2.283.288 3.367c.162.6.635 1.073 1.234 1.234C3.618 12.89 8 12.89 8 12.89s4.382 0 5.478-.289a1.754 1.754 0 001.234-1.234C15 10.272 15 8 15 8s0-2.272-.288-3.367z"/><path fill="#ffffff" d="M6.593 10.11l3.644-2.098-3.644-2.11v4.208z"/></svg>
              </a>


              {/* Instagram */}
              <a
                href="https://www.instagram.com/thechaithekaindia?srtk=MXBpdnl0MHFvY2EyYw=="
                aria-label="Instagram"
                className="social instagram"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="25"
                  height="25"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                  />

                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                  />

                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>

            </div>

          </div>

        </div>


        {/* =========================================
            COPYRIGHT
        ========================================== */}
        <div className="footer-bottom">

          <p>
            Copyright © The Chai Theka Co. 2026
          </p>

        </div>

      </footer>


      {/* =========================================
          FOOTER CSS
      ========================================== */}
      <style>{`

        .main-footer {
          width: 100%;
          background: #f5f5f5;
          color: #111;
          border-top: 1px solid #eeeeee;
          font-family: Arial, Helvetica, sans-serif;
        }


        .footer-container {
          width: min(1180px, 92%);
          margin: 0 auto;

          padding: 28px 0 18px;

          display: grid;

          grid-template-columns:
            2.2fr
            1fr
            1fr;

          column-gap: 80px;

          align-items: start;
        }


        .footer-column {
          min-width: 0;
        }


        .footer-column h3 {
          margin: 0 0 7px;

          font-size: 16px;
          line-height: 1.2;

          font-weight: 700;

          color: #111;
        }


        /* CORPORATE */

        .corporate-column p {
          margin: 3px 0;

          font-size: 13px;
          line-height: 1.35;

          color: #111;
        }


        .corporate-column strong {
          font-weight: 600;
        }


        .corporate-column a {
          color: #0073e6;

          text-decoration: none;

          transition: 0.2s ease;
        }


        .corporate-column a:hover {
          text-decoration: underline;
        }


        /* LINKS */

        .links-column {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }


        .links-column a {
          margin: 2px 0;

          color: #111;

          font-size: 13px;
          line-height: 1.35;

          font-weight: 500;

          text-decoration: none;

          transition: 0.2s ease;
        }


        .links-column a:hover {
          color: #e32931;
        }


        /* SOCIAL */

        .social-column h3 {
          margin-bottom: 8px;
        }


        .social-icons {
          display: flex;
          align-items: center;
          gap: 7px;
        }


        .social {
          width: 36px;
          height: 36px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 6px;

          color: #fff;

          text-decoration: none;

          transition:
            transform 0.2s ease,
            opacity 0.2s ease;
        }


        .social:hover {
          transform: translateY(-2px);
          opacity: 0.85;
        }


        /* FACEBOOK */

        .facebook {
          background: #4267b2;
        }


        /* X */

        .x-social {
          background: #dd2828;
        }


        /* INSTAGRAM */

        .instagram {
          background:
            linear-gradient(
              45deg,
              #f9ce34,
              #ee2a7b,
              #6228d7
            );
        }


        /* COPYRIGHT */

        .footer-bottom {
          width: min(1180px, 92%);

          margin: 0 auto;

          border-top: 1px solid #d9d9d9;

          text-align: center;

          padding: 16px 0 10px;
        }


        .footer-bottom p {
          margin: 0;

          font-size: 14px;

          font-weight: 500;

          color: #111;
        }


        /* TABLET */

        @media (max-width: 900px) {

          .footer-container {
            grid-template-columns:
              1.7fr
              1fr
              1fr;

            column-gap: 35px;
          }

        }


        /* MOBILE */

        @media (max-width: 600px) {

          .footer-container {
            width: 90%;

            padding: 25px 0 20px;

            grid-template-columns: 1fr;

            gap: 25px;
          }


          .footer-column h3 {
            font-size: 15px;
          }


          .corporate-column p {
            font-size: 12px;
          }


          .links-column a {
            font-size: 12px;
          }


          .social-icons {
            gap: 8px;
          }


          .social {
            width: 35px;
            height: 35px;
          }


          .footer-bottom {
            width: 90%;

            padding: 14px 0;
          }


          .footer-bottom p {
            font-size: 12px;
          }

        }


        /* SMALL MOBILE */

        @media (max-width: 380px) {

          .corporate-column p {
            font-size: 11px;
          }


          .footer-bottom p {
            font-size: 11px;
          }

        }

      `}</style>
    </>
  );
}