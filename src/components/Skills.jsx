import { Icon } from "@iconify/react"
import "animate.css"
import { useInView } from "react-intersection-observer"
import "./Skills.css"

export default function Skills(props) {
  const { ref, inView } = useInView({
    threshold: 0.15,
    triggerOnce: true,
  })

  return (
    <div
      ref={ref}
      className={
        inView
          ? "skill-card animate__animated animate__zoomIn"
          : "skill-card hidden_for_animation"
      }
    >
      <p className="skill-name">
        <Icon
          icon={props.icon}
          className="workedWith-logos"
          aria-hidden="true"
        />
        <span>{props.name}</span>
      </p>
    </div>
  )
}
