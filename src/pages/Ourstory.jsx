import React from "react";

const OurStory = () => {
    return (
        <>
            <style>{`

                /* =========================
                   MAIN SECTION
                ========================= */

                .story-section {
                    padding: 130px 6%;
                    background: #fff7ed;
                    overflow-x: hidden;
                }


                /* =========================
                   HERO
                ========================= */

                .story-hero {
                    max-width: 1200px;
                    margin: auto;
                    padding: 70px 30px;

                    background-image:
                        linear-gradient(
                            rgba(0, 0, 0, 0.50),
                            rgba(0, 0, 0, 0.50)
                        ),
                        url("/new-background-image.jpeg");

                    background-size: cover;
                    background-position: center;
                    background-repeat: no-repeat;

                    border-radius: 40px;
                    text-align: center;
                    color: #fff;
                }


                .story-tag {
                    display: inline-block;
                    background: #ffc107;
                    color: #5a0010;
                    padding: 10px 25px;
                    border-radius: 50px;

                    font-size: 13px;
                    font-weight: 900;
                    letter-spacing: 3px;
                }


                .story-hero h1 {
                    font-size: 70px;
                    font-weight: 900;
                    margin: 30px 0 20px;
                    line-height: 1.1;
                }


                .story-hero h1 span {
                    color: #ffc107;
                }


                .story-hero p {
                    max-width: 850px;
                    margin: auto;

                    font-size: 18px;
                    line-height: 1.8;

                    color: #fff;
                    font-weight: 900;
                    text-transform: uppercase;
                }


                /* =========================
                   MAIN CARDS
                ========================= */

                .story-container {
                    max-width: 1200px;
                    margin: 80px auto;
                }


                .story-grid {
                    display: grid;
                    grid-template-columns: 1.3fr 0.7fr;
                    gap: 35px;
                }


                .story-card {
                    background: #fff;

                    padding: 45px;
                    border-radius: 30px;

                    box-shadow:
                        0 20px 50px rgba(0, 0, 0, 0.08);

                    position: relative;
                }


                .story-card h2 {
                    font-size: 38px;
                    font-weight: 900;

                    color: #9d001b;

                    margin: 0 0 20px;
                }


                .story-card p {
                    font-size: 17px;
                    color: #555;
                    line-height: 1.8;
                }


                /* =========================
                   VISION
                ========================= */

                .vision-card {
                    background: #9d001b;
                    color: white;
                }


                .vision-card h2 {
                    color: #ffc107;
                }


                .vision-card p {
                    color: #eee;
                }


                /* =========================
                   FOCUS
                ========================= */

                .focus-box {
                    max-width: 1200px;
                    margin: 100px auto;
                    text-align: center;
                }


                .focus-box h2 {
                    font-size: 50px;
                    font-weight: 900;
                    margin: 0;
                }


                .focus-list {
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: center;

                    gap: 20px;

                    margin-top: 40px;
                }


                .focus-item {
                    background: white;

                    padding: 18px 30px;

                    border-radius: 50px;

                    font-weight: 800;
                    color: #9d001b;

                    box-shadow:
                        0 10px 30px rgba(0, 0, 0, 0.08);
                }


                /* =========================
                   OUR STORY IMAGE
                ========================= */

                .our-story {
                    width: 100%;
                    max-width: 1200px;

                    margin: 80px auto 0;
                    padding: 0;

                    overflow: hidden;

                    border-radius: 30px;
                }


                .our-story img {
                    display: block;

                    width: 100%;
                    max-width: 100%;
                    height: auto;

                    object-fit: contain;

                    border-radius: 30px;
                }


                /* =========================
                   JOURNEY
                ========================= */

                .journey {
                    max-width: 900px;
                    margin: auto;
                }


                .journey h2 {
                    text-align: center;

                    font-size: 50px;
                    font-weight: 900;

                    margin-bottom: 60px;
                }


                .timeline {
                    position: relative;
                }


                .timeline::before {
                    content: "";

                    position: absolute;

                    left: 50%;
                    top: 0;

                    height: 100%;
                    width: 3px;

                    background: #9d001b;
                }


                .timeline-card {
                    width: 45%;

                    background: #fff;

                    padding: 35px;

                    border-radius: 25px;

                    box-shadow:
                        0 15px 40px rgba(0, 0, 0, 0.1);

                    margin-bottom: 40px;
                }


                .timeline-card:nth-child(even) {
                    margin-left: auto;
                }


                .timeline-card h3 {
                    font-size: 55px;

                    color: #9d001b;

                    margin: 0;
                }


                .timeline-card p {
                    font-size: 18px;
                    color: #555;
                }


                /* =========================
                   TABLET
                ========================= */

                @media (max-width: 900px) {

                    .story-section {
                        padding: 80px 5%;
                    }


                    .story-hero {
                        padding: 60px 25px;
                        border-radius: 30px;
                    }


                    .story-hero h1 {
                        font-size: 45px;
                    }


                    .story-grid {
                        grid-template-columns: 1fr;
                    }


                    .story-container {
                        margin: 60px auto;
                    }


                    .story-card {
                        padding: 35px;
                    }


                    .focus-box {
                        margin: 70px auto;
                    }


                    .focus-box h2,
                    .journey h2 {
                        font-size: 38px;
                    }


                    .timeline::before {
                        left: 0;
                    }


                    .timeline-card {
                        width: 90%;
                        margin-left: 30px !important;
                    }


                    /* IMAGE */

                    .our-story {
                        width: 100%;
                        max-width: 1200px;

                        margin: 60px auto 0;

                        border-radius: 22px;
                    }


                    .our-story img {
                        width: 100%;
                        height: auto;

                        display: block;

                        object-fit: contain;

                        border-radius: 22px;
                    }

                }


                /* =========================
                   MOBILE
                ========================= */

                @media (max-width: 600px) {

                    .story-section {
                        padding: 55px 4%;
                        overflow-x: hidden;
                    }


                    /* HERO */

                    .story-hero {
                        padding: 45px 18px;

                        border-radius: 22px;

                        background-position: center;
                    }


                    .story-tag {
                        padding: 8px 18px;

                        font-size: 10px;
                        letter-spacing: 2px;
                    }


                    .story-hero h1 {
                        font-size: 32px;

                        line-height: 1.2;

                        margin: 22px 0 15px;
                    }


                    .story-hero p {
                        font-size: 13px;

                        line-height: 1.7;

                        padding: 0 5px;
                    }


                    /* CARDS */

                    .story-container {
                        width: 100%;

                        margin: 45px auto;
                    }


                    .story-grid {
                        display: grid;

                        grid-template-columns: 1fr;

                        gap: 20px;
                    }


                    .story-card {
                        width: 100%;

                        padding: 28px 22px;

                        border-radius: 20px;

                        box-sizing: border-box;
                    }


                    .story-card h2 {
                        font-size: 28px;

                        margin-bottom: 15px;
                    }


                    .story-card p {
                        font-size: 15px;

                        line-height: 1.7;

                        margin-bottom: 15px;
                    }


                    /* FOCUS */

                    .focus-box {
                        width: 100%;

                        margin: 55px auto;
                    }


                    .focus-box h2 {
                        font-size: 32px;
                    }


                    .focus-list {
                        gap: 10px;

                        margin-top: 25px;
                    }


                    .focus-item {
                        padding: 12px 17px;

                        font-size: 13px;

                        border-radius: 40px;
                    }


                    /* OUR STORY IMAGE */

                    .our-story {
                        width: 100%;

                        max-width: 100%;

                        margin: 45px auto 0;

                        padding: 0;

                        border-radius: 16px;

                        overflow: hidden;
                    }


                    .our-story img {
                        display: block;

                        width: 100%;

                        max-width: 100%;

                        height: auto;

                        object-fit: contain;

                        border-radius: 16px;
                    }


                    /* JOURNEY */

                    .journey {
                        width: 100%;
                    }


                    .journey h2 {
                        font-size: 32px;

                        margin-bottom: 40px;
                    }


                    .timeline-card {
                        width: calc(100% - 30px);

                        padding: 25px;

                        margin-left: 30px !important;

                        box-sizing: border-box;

                        border-radius: 20px;
                    }


                    .timeline-card h3 {
                        font-size: 40px;
                    }


                    .timeline-card p {
                        font-size: 15px;

                        line-height: 1.7;
                    }

                }


                /* =========================
                   VERY SMALL MOBILE
                ========================= */

                @media (max-width: 380px) {

                    .story-section {
                        padding-left: 3%;
                        padding-right: 3%;
                    }


                    .story-hero h1 {
                        font-size: 28px;
                    }


                    .story-hero p {
                        font-size: 12px;
                    }


                    .story-card {
                        padding: 24px 18px;
                    }


                    .story-card h2 {
                        font-size: 25px;
                    }


                    .focus-box h2 {
                        font-size: 28px;
                    }


                    .focus-item {
                        font-size: 12px;
                        padding: 10px 14px;
                    }


                    .our-story {
                        border-radius: 12px;
                    }


                    .our-story img {
                        border-radius: 12px;
                    }

                }

            `}</style>


            <section className="story-section">

                {/* =========================
                    HERO
                ========================= */}

                <div className="story-hero">

                    <span className="story-tag">
                        OUR STORY
                    </span>


                    <h1>
                        THE <span>CHAI THEKA</span>
                    </h1>


                    <p>
                        THE CHAI THEKA is an Indian Tea Café & QSR Franchise Brand
                        operating since 2017.
                    </p>

                </div>


                {/* =========================
                    JOURNEY + VISION
                ========================= */}

                <div className="story-container">

                    <div className="story-grid">

                        <div className="story-card">

                            <h2>
                                Our Journey
                            </h2>


                            <p>
                                The brand focuses on affordable chai, quick food,
                                simple operations and scalable franchise formats.
                            </p>


                            <p>
                                Our objective is to create café models that can operate
                                efficiently across different markets while maintaining
                                standard product quality, service and brand experience.
                            </p>

                        </div>


                        <div className="story-card vision-card">

                            <h2>
                                Our Vision
                            </h2>


                            <p>
                                To build a strong and accessible Indian café network
                                with standardized operations, consistent customer
                                experience and long-term franchise partnerships.
                            </p>

                        </div>

                    </div>

                </div>


                {/* =========================
                    OUR FOCUS
                ========================= */}

                <div className="focus-box">

                    <h2>
                        Our Focus
                    </h2>


                    <div className="focus-list">

                        <div className="focus-item">
                            ☕ Chai
                        </div>


                        <div className="focus-item">
                            🍔 Quick Food
                        </div>


                        <div className="focus-item">
                            ⭐ Customer Experience
                        </div>


                        <div className="focus-item">
                            ⚙ Standard Operations
                        </div>


                        <div className="focus-item">
                            🚀 Franchise Growth
                        </div>


                        <div className="focus-item">
                            🔁 Repeat Business
                        </div>

                    </div>

                </div>


                {/* =========================
                    OUR STORY IMAGE
                ========================= */}

                <div className="our-story">

                    <img
                        src="/new-story2.jpeg"
                        alt="The Chai Theka Our Story"
                    />

                </div>


                {/* =========================
                    BRAND JOURNEY
                ========================= */}

                {/*
                <div className="journey">

                    <h2>
                        Brand Journey
                    </h2>

                    <div className="timeline">

                        <div className="timeline-card">

                            <h3>
                                2017
                            </h3>

                            <p>
                                Brand Established
                            </p>

                        </div>


                        <div className="timeline-card">

                            <h3>
                                Today
                            </h3>

                            <p>
                                80+ outlet network across multiple states
                                in India with international presence in USA.
                            </p>

                        </div>

                    </div>

                </div>
                */}

            </section>
        </>
    );
};

export default OurStory;