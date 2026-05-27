import './Home.css';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import scrubbedBentoGif from '../assets/gifs/Scrubbed Bento Gallery GIF.gif';
import scrollFlowerGif from '../assets/gifs/Scroll Flower GIF.gif';
import horizontalScrollGif from '../assets/gifs/Horizontal Scroll Pics GIF.gif';
import cursorTrackingGif from '../assets/gifs/Cursor-Tracking Image Preview GIF.gif';
import macOsDockGif from '../assets/gifs/MacOS Dock Effect GIF.gif';
import proximityScaleGif from '../assets/gifs/Proximity scale grid GIF.gif';

function HoverGifPreview({ src, alt, style }) {
    const canvasRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);
    const [hoverKey, setHoverKey] = useState(0);

    useEffect(() => {
        const image = new Image();
        image.decoding = 'async';
        image.src = src;

        image.onload = () => {
            const canvas = canvasRef.current;
            if (!canvas) return;

            const width = image.naturalWidth || 1;
            const height = image.naturalHeight || 1;
            canvas.width = width;
            canvas.height = height;

            const context = canvas.getContext('2d');
            if (!context) return;

            context.clearRect(0, 0, width, height);
            context.drawImage(image, 0, 0, width, height);
        };

        return () => {
            image.onload = null;
        };
    }, [src]);

    return (
        <div
            className="preview-media"
            onMouseEnter={() => {
                setHoverKey((current) => current + 1);
                setIsHovered(true);
            }}
            onMouseLeave={() => setIsHovered(false)}
            role="img"
            aria-label={alt}
        >
            <canvas ref={canvasRef} className="preview-still" style={style} />
            {isHovered && (
                <img
                    key={hoverKey}
                    src={src}
                    alt={alt}
                    className="preview-gif"
                    style={style}
                    draggable="false"
                />
            )}
        </div>
    );
}

function Home() {
    const navigate = useNavigate();
    const sections = [
        {
            title: 'Scroll',
            cards: [
                { title: 'Scrubbed Bento Gallery', gif: scrubbedBentoGif },
                { title: 'Link to Scroll Progress', gif: scrollFlowerGif },
                { title: 'Horizontal Scroll', gif: horizontalScrollGif },
            ],
        },
        {
            title: 'Hover',
            cards: [
                { title: 'Cursor Tracking Image', gif: cursorTrackingGif },
                { title: 'MacOS Dock Effect', gif: macOsDockGif },
                { title: 'Proximity Scale Grid', gif: proximityScaleGif },
            ],
        },
    ]

    return (
        <main className="home-page">
            <section className="hero-panel">
                <div className="hero-copy">
                    <h1>Explore Atlas Animations</h1>
                    <p>Discover, preview and reuse animations across Atlas projects</p>
                </div>
                <button
                    className="hero-cta"
                    type="button"
                    aria-label="Explore all our work"
                    onClick={() => navigate('/category')}
                >
                    <span className="hero-cta-label">EXPLORE ALL OUR WORK</span>
                    <span aria-hidden="true">&rarr;</span>
                </button>
            </section>

            {sections.map((section) => (
                <section className="gallery-section" key={section.title}>
                    <div className="section-head">
                        <h2
                            className="section-title-link"
                            role="button"
                            tabIndex={0}
                            onClick={() => navigate('/category')}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter' || event.key === ' ') {
                                    event.preventDefault();
                                    navigate('/category');
                                }
                            }}
                        >
                            {section.title}
                        </h2>
                        <button
                            type="button"
                            className="view-all"
                            onClick={() => navigate('/category')}
                        >
                            <span>View all</span>
                            <span className="view-all-arrow" aria-hidden="true">&gt;</span>
                        </button>
                    </div>

                    <div className="card-grid">
                        {section.cards.map((card) => (
                            <article
                                className="preview-card"
                                key={card.title}
                                role="button"
                                tabIndex={0}
                                onClick={() => navigate('/details')}
                                onKeyDown={(event) => {
                                    if (event.key === 'Enter' || event.key === ' ') {
                                        event.preventDefault();
                                        navigate('/details');
                                    }
                                }}
                            >
                                <HoverGifPreview
                                    src={card.gif}
                                    alt={card.title}
                                    style={
                                        card.title === 'MacOS Dock Effect'
                                            ? { objectPosition: 'center bottom' }
                                            : card.title === 'Cursor Tracking Image'
                                                ? { objectPosition: 'center top' }
                                                : undefined
                                    }
                                />
                                <p>{card.title}</p>
                            </article>
                        ))}
                    </div>
                </section>
            ))}
        </main>
    )
}

export default Home