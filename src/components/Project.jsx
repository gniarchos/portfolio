import { useEffect, useState, useRef } from "react"
import { Icon } from "@iconify/react"
import parse from "html-react-parser"
import { Carousel } from "react-responsive-carousel"
import "react-responsive-carousel/lib/styles/carousel.min.css"
import "animate.css"
import "./Project.css"
import { useInView } from "react-intersection-observer"

export default function Project(props) {
  const desktopImages = Array.isArray(props.desktopImages)
    ? props.desktopImages
    : []
  const mobileImages = Array.isArray(props.mobileImages)
    ? props.mobileImages
    : []

  const hasDesktop = desktopImages.length > 0
  const hasMobile = mobileImages.length > 0

  const [showDevice, setShowDevice] = useState(
    hasDesktop ? "desktop" : "mobile",
  )
  const [showDetailedInfo, setShowDetailedInfo] = useState(false)
  const [requiredHeight, setRequiredHeight] = useState(0)
  const divToMeasureDesc = useRef(null)
  const divToMeasureAdditional = useRef(null)

  const [handleAnimations, setHandleAnimations] = useState(false)

  const { ref, inView } = useInView({
    threshold: 0,
  })

  useEffect(() => {
    if (inView) {
      setHandleAnimations(true)
    }
  }, [inView])

  useEffect(() => {
    if (!hasDesktop && hasMobile) {
      setShowDevice("mobile")
    } else if (
      hasDesktop &&
      showDevice !== "desktop" &&
      showDevice !== "mobile"
    ) {
      setShowDevice("desktop")
    }
  }, [hasDesktop, hasMobile, showDevice])

  const activeImages =
    showDevice === "desktop" && hasDesktop ? desktopImages : mobileImages

  const carouselSlides = activeImages.map((image) => {
    const cleanPath = image.replace(/^\/+/, "")
    const src = `${process.env.PUBLIC_URL}/${cleanPath}`

    return (
      <div
        key={image}
        className={`carousel-div-image ${
          showDevice === "mobile" ? "is-mobile-slide" : "is-desktop-slide"
        }`}
      >
        <img src={src} alt={`${props.title} screenshot`} />
      </div>
    )
  })

  function showMoreInfo() {
    const heightOfDesc = divToMeasureDesc.current
      ? divToMeasureDesc.current.clientHeight
      : 0
    const heightOfAdditional = divToMeasureAdditional.current
      ? divToMeasureAdditional.current.clientHeight
      : 0

    const height = Math.max(120, 710 - heightOfDesc - heightOfAdditional)
    setRequiredHeight(height)
    setShowDetailedInfo(true)
  }

  const expandClass = {
    height: showDetailedInfo ? `${requiredHeight}px` : "0px",
    overflow: showDetailedInfo ? "auto" : "hidden",
  }

  const repoUrl = props.repoLink ?? props.projLink
  const descriptionHtml = props.description ?? props.desc ?? ""

  return (
    <div
      className={
        handleAnimations
          ? "project animate__animated animate__fadeIn"
          : "hidden_for_animation"
      }
    >
      <div ref={ref} className="project-container">
        <div className="project-left-side">
          <div ref={divToMeasureDesc}>
            <h1 className="project-name">
              <span>{props.number}</span>
              {props.title}
            </h1>
            <div>{parse(descriptionHtml)}</div>
          </div>

          <div style={expandClass} className="detailed-project-info">
            <div>
              <h3 className="features">{props.moreInfoTitle || "Features"}</h3>
              <ul>
                {(props.moreInfo || []).map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            </div>

            {props.additionalInfo !== null &&
              Array.isArray(props.additionalInfo) && (
                <div>
                  <h3 className="features">{props.additionalTitle}</h3>
                  <ul>
                    {props.additionalInfo.map((morefeat) => (
                      <li key={morefeat}>{morefeat}</li>
                    ))}
                  </ul>
                </div>
              )}
          </div>

          {!showDetailedInfo && (
            <button
              type="button"
              onClick={showMoreInfo}
              className="read-more-btn"
            >
              Read More
            </button>
          )}

          <div
            ref={divToMeasureAdditional}
            className="projects-additionalInfo-wrapper"
          >
            <p className="project-period">{props.date}</p>

            <div className="using-imgs">
              {(props.techUsed || []).map((tech) => (
                <div key={tech.name} title={tech.name}>
                  <Icon icon={tech.icon} width="28" />
                </div>
              ))}
            </div>

            <div className="project-btns">
              {props.siteLink !== null && props.siteLink && (
                <a
                  className="project-button-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={props.siteLink}
                >
                  Live Site
                </a>
              )}
              {repoUrl && (
                <a
                  className="project-button-link gitRepo"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={repoUrl}
                >
                  GitHub Repository
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="project-right-side">
          <div
            className={
              hasDesktop && hasMobile
                ? "project-btns-device"
                : "project-btns-device hideButtons"
            }
          >
            <button
              type="button"
              className={
                showDevice === "desktop"
                  ? "device-selection-btn desktop fadeButton"
                  : "device-selection-btn desktop"
              }
              onClick={() => setShowDevice("desktop")}
            >
              Desktop
            </button>
            <button
              type="button"
              className={
                showDevice === "mobile"
                  ? "device-selection-btn mobile fadeButton"
                  : "device-selection-btn mobile"
              }
              onClick={() => setShowDevice("mobile")}
            >
              Mobile
            </button>
          </div>

          {carouselSlides.length > 0 && (
            <Carousel
              key={showDevice}
              autoPlay={false}
              width="100%"
              showStatus={false}
              showThumbs={false}
              infiniteLoop={true}
              className="carousel-custom"
            >
              {carouselSlides}
            </Carousel>
          )}
        </div>
      </div>
    </div>
  )
}
