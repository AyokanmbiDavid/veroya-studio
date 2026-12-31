
import { motion, useReducedMotion } from "framer-motion";

export default function TextAnimation({
  text,
  as: Component = "span",
  className = "",
  delay = 0,
  stagger = 0.035,
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <Component className={className}>{text}</Component>;
  }

  const words = String(text).split(" ");

  return (
    <Component
      className={`inline-flex flex-wrap ${className}`}
      aria-label={text}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          aria-hidden="true"
          initial={{ opacity: 0, y: 18, filter: "blur(5px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.55,
            delay: delay + index * stagger,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mr-[0.25em] inline-block"
        >
          {word}
        </motion.span>
      ))}
    </Component>
  );
}
