import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import SectionHeading from "../SectionHeading/SectionHeading";
import "./certifications.css";
import certificate1 from "../../images/certifications/GH900.jpg";
import certificate2 from "../../images/certifications/Csharp.png";
import certificate3 from "../../images/certifications/react.jpg";
import certificate4 from "../../images/certifications/AI901.png";
import certificate5 from "../../images/certifications/sql.jpg";
import certificate6 from "../../images/certifications/resp.png";
import certificate7 from "../../images/certifications/cp.png";
import certificate8 from "../../images/certifications/eCertification.jpg";

const certifications = [
  {
    image: certificate8,
    title: "Oracle Cloud Infrastructure Certified AI Foundations Associate",
    organization: "Oracle",
    date: "Oct 2026",
    link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=9F175C6C721660083B1E6C509C7D4E132B9DCA0CF46EF979DC84B0AC6395BCD5",
  },
  {
    image: certificate1,
    title: "GitHub Foundations GH-900",
    organization: "Microsoft",
    date: "Aug 2026",
    link: "https://learn.microsoft.com/api/credentials/share/en-gb/ThebtiIbrahim-6599/AC346B4828BB05CD?sharingId=21B30527B78990EA",
  },
  {
    image: certificate2,
    title: "Foundational C# with Microsoft",
    organization: "FreeCodeCamp",
    date: "July 2026",
    link: "https://www.freecodecamp.org/certification/ibrahimthebty/foundational-c-sharp-with-microsoft",
  },
  {
    image: certificate3,
    title: "React (Basic)",
    organization: "HackerRank",
    date: "July 2026",
    link: "https://www.hackerrank.com/certificates/iframe/c46de7422eab",
  },
  {
    image: certificate4,
    title: "Microsoft Azure AI Fundamentals AI-901",
    organization: "Microsoft",
    date: "July 2026",
    link: "https://learn.microsoft.com/api/credentials/share/en-gb/ThebtiIbrahim-6599/53C34AD4DB46CC8E?sharingId=21B30527B78990EA",
  },
  {
    image: certificate5,
    title: "SQL (intermediate)",
    organization: "HackerRank",
    date: "July 2026",
    link: "https://www.hackerrank.com/certificates/iframe/6742cdd57d83",
  },
  {
    image: certificate6,
    title: "Responsive Web Design",
    organization: "FreeCodeCamp",
    date: "June 2026",
    link: "https://www.freecodecamp.org/certification/ibrahimthebty/responsive-web-design-v9",
  },
  {
    image: certificate7,
    title: "Competitive Programming Challenge – CodeCore 2.0",
    organization: "CodeCore 2.0",
    date: "May 2026",
    link: "https://drive.google.com/file/d/1P8PPczDPOULcKYfXe83zs6NbMWSj_OqH/view?usp=drive_link",
  },
];

const borderColors = ["pink", "gold", "white"];

function CertificateFace({
  certification,
  number,
  onImageClick,
  onImageError,
  imagesReady,
}) {
  const image = (
    <img
      src={certification.image}
      alt={certification.title}
      className="certificate-image"
      decoding="async"
      draggable="false"
      loading="eager"
      onError={onImageError}
    />
  );

  return (
    <>
      <div className="certificate-card-header">
        <span className="certificate-card-number">
          CERTIFICATE <span aria-hidden="true">•</span> NO. {number}
        </span>
        <div className="certificate-postage">
          <span className="certificate-stamp">{certification.organization}</span>
          <span className="certificate-postmark">{certification.date}</span>
        </div>
      </div>
      <div className="certificate-image-frame">
        {onImageClick ? (
          <button
            type="button"
            className="certificate-image-trigger"
            aria-label={`Enlarge certificate image: ${certification.title}`}
            disabled={!imagesReady}
            onClick={onImageClick}
          >
            {image}
          </button>
        ) : (
          <div className="certificate-image-trigger">
            {image}
          </div>
        )}
      </div>
      <div className="certificate-info">
        <h3>{certification.title}</h3>
        <div className="certificate-divider" />
        <div className="certificate-meta">
          <span>{certification.organization}</span>
          <a
            href={certification.link}
            target="_blank"
            rel="noreferrer"
            className="certificate-link"
            tabIndex={onImageClick ? 0 : -1}
          >
            View certificate <span>↗</span>
          </a>
        </div>
      </div>
    </>
  );
}

function Certifications() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [imagesReady, setImagesReady] = useState(false);
  const [imageLoadError, setImageLoadError] = useState("");
  const [zoomedCertification, setZoomedCertification] = useState(null);
  const certificateCountRef = useRef(null);
  const certificateCountInView = useInView(certificateCountRef, {
    once: true,
    amount: 0.5,
  });
  const certificateCount = useMotionValue(0);
  const roundedCertificateCount = useTransform(certificateCount, Math.round);
  const prefersReducedMotion = useReducedMotion();
  const reduceMotion = prefersReducedMotion ?? false;
  const activeCertification = certifications[activeIndex];

  useEffect(() => {
    if (!certificateCountInView) return undefined;

    const animation = reduceMotion
      ? animate(certificateCount, certifications.length, { duration: 0 })
      : animate(certificateCount, certifications.length, {
          type: "spring",
          stiffness: 90,
          damping: 24,
        });

    return () => animation.stop();
  }, [certificateCountInView, certificateCount, reduceMotion]);

  useEffect(() => {
    let isMounted = true;
    const imageLoads = certifications.map(async (certification) => {
      const image = new Image();
      image.decoding = "async";
      image.src = certification.image;

      try {
        await image.decode();
      } catch {
        throw new Error(`Unable to decode certificate image: ${certification.image}`);
      }
    });

    Promise.all(imageLoads)
      .then(() => {
        if (isMounted) setImagesReady(true);
      })
      .catch((error) => {
        console.error(error);
        if (isMounted) setImageLoadError(error.message);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!zoomedCertification) return undefined;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setZoomedCertification(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [zoomedCertification]);

  const showCertification = (step) => {
    if (!imagesReady) return;

    setDirection(step);
    setActiveIndex((index) =>
      (index + step + certifications.length) % certifications.length,
    );
  };

  const handleDragEnd = (_, info) => {
    if (Math.abs(info.offset.x) >= 85) {
      showCertification(info.offset.x < 0 ? 1 : -1);
    } else if (Math.abs(info.velocity.x) >= 650) {
      showCertification(info.velocity.x < 0 ? 1 : -1);
    }
  };

  const handleKeyDown = (event) => {
    if (!imagesReady) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showCertification(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showCertification(1);
    }
  };

  const handleImageError = (event) => {
    const source = event.currentTarget.currentSrc;
    console.error(`Unable to load certificate image: ${source}`);
    setImageLoadError(source);
  };

  const stackTransition = reduceMotion
    ? { opacity: { duration: 0.16 }, default: { duration: 0 } }
    : { type: "spring", stiffness: 280, damping: 28 };

  return (
    <section
      id="certifications"
      className="certifications"
      aria-labelledby="certifications-title"
    >
      <div className="certifications-container">
        <header className="certifications-heading">
          <SectionHeading
            id="certifications-title"
            first="Certifications"
            accentColor="pink"
            align="center"
          />
        </header>

        <div className="certifications-layout">
          <div className="certifications-copy">
            <h3>
              Learning never <em>stops.</em>
            </h3>
            <p className="certifications-description">
              A collection of certifications and courses that represent
              my continuous learning and growing technical knowledge.
            </p>
            <p
              ref={certificateCountRef}
              className="certificate-total"
              aria-label={`${certifications.length} certificates`}
            >
              <motion.span aria-hidden="true">
                {roundedCertificateCount}
              </motion.span>{" "}
              certificates
            </p>
            <p id="certificate-hint" className="certificate-hint">
              Drag the card or use the arrows
            </p>
            {imageLoadError && (
              <p className="certificate-image-error" role="alert">
                Unable to load a certificate image.
              </p>
            )}
          </div>

          <div
            className="certificate-stage"
            role="group"
            aria-label="Certificate carousel"
            aria-describedby="certificate-hint"
            aria-busy={!imagesReady}
            tabIndex={0}
            onKeyDown={handleKeyDown}
          >
            <div className="certificate-stack">
              {[2, 1].map((depth) => {
                const certificationIndex =
                  (activeIndex + depth) % certifications.length;
                const certification =
                  certifications[certificationIndex];

                return (
                  <motion.article
                    className={`certificate-card certificate-card--back certificate-card--depth-${depth} certificate-card--border-${borderColors[certificationIndex % borderColors.length]}`}
                    key={certification.title}
                    aria-hidden="true"
                    initial={false}
                    animate={{
                      x: depth * 40,
                      y: depth === 1 ? 24 : -24,
                      rotate: depth === 1 ? 5 : -6,
                      scale: 1 - depth * 0.035,
                      opacity: 1,
                    }}
                    transition={stackTransition}
                    style={{ zIndex: 3 - depth }}
                  >
                    <CertificateFace
                      certification={certification}
                      number={String(certificationIndex + 1).padStart(2, "0")}
                      imagesReady={imagesReady}
                      onImageError={handleImageError}
                    />
                  </motion.article>
                );
              })}

              <AnimatePresence initial={false} custom={direction}>
                <motion.article
                  className={`certificate-card certificate-card--active certificate-card--border-${borderColors[activeIndex % borderColors.length]}`}
                  key={activeCertification.title}
                  aria-label={`${activeCertification.title}, ${activeIndex + 1} of ${certifications.length}`}
                  custom={direction}
                  initial={
                    reduceMotion
                      ? { opacity: 0 }
                      : {
                          x: direction * 24,
                          y: 14,
                          rotate: direction * 4,
                          scale: 0.96,
                          opacity: 0.65,
                        }
                  }
                  animate={{ x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
                  exit={(exitDirection) =>
                    reduceMotion
                      ? {
                          opacity: 0,
                          transition: { duration: 0.16, ease: "easeOut" },
                        }
                      : {
                          x: exitDirection * 110,
                          y: -24,
                          rotate: exitDirection * 13,
                          scale: 0.94,
                          opacity: 0,
                          transition: {
                            duration: 0.34,
                            ease: [0.22, 1, 0.36, 1],
                          },
                        }
                  }
                  transition={
                    reduceMotion
                      ? { duration: 0.16, ease: "easeOut" }
                      : { type: "spring", stiffness: 300, damping: 26 }
                  }
                  drag={imagesReady ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.28}
                  dragMomentum={false}
                  onDragEnd={handleDragEnd}
                  style={{ zIndex: 4 }}
                >
                  <CertificateFace
                    certification={activeCertification}
                    number={String(activeIndex + 1).padStart(2, "0")}
                    imagesReady={imagesReady}
                    onImageClick={() =>
                      setZoomedCertification(activeCertification)
                    }
                    onImageError={handleImageError}
                  />
                </motion.article>
              </AnimatePresence>
            </div>
          </div>

          <div className="certificate-controls">
            <button
              type="button"
              className="certificate-arrow"
              aria-label="Previous certificate"
              disabled={!imagesReady}
              onClick={() => showCertification(-1)}
            >
              ←
            </button>
            <button
              type="button"
              className="certificate-arrow certificate-arrow-next"
              aria-label="Next certificate"
              disabled={!imagesReady}
              onClick={() => showCertification(1)}
            >
              →
            </button>
            <span className="certificate-counter" aria-live="polite">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(certifications.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {zoomedCertification && (
          <motion.div
            className={`certificate-lightbox certificate-card--border-${borderColors[certifications.indexOf(zoomedCertification) % borderColors.length]}`}
            role="dialog"
            aria-modal="true"
            aria-label={`${zoomedCertification.title} certificate image`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.12 : 0.2 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setZoomedCertification(null);
              }
            }}
          >
            <button
              type="button"
              className="certificate-lightbox-close"
              aria-label="Close enlarged certificate"
              autoFocus
              onClick={() => setZoomedCertification(null)}
            >
              ×
            </button>
            <img
              src={zoomedCertification.image}
              alt={zoomedCertification.title}
              className="certificate-image-zoom"
              decoding="async"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Certifications;
