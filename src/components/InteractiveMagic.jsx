
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const loveMessages = [
  "You are my favourite person in this entire world. ❤️",
  "Every moment with you is my favourite memory. 💕",
  "Your smile makes my whole world brighter. 🥹",
  "If I could choose again, I would always choose you. 🌹",
  "You are my little piece of happiness. 💗",
  "I fall in love with you a little more every day. ✨",
];

const flowers = ["🌸", "🌹", "🌺", "🌷", "💮"];
const confetti = ["🎉", "✨", "💖", "🎊", "⭐", "💕"];

export default function InteractiveMagic() {
  const [message, setMessage] = useState("");
  const [petals, setPetals] = useState([]);
  const [explosions, setExplosions] = useState([]);
  const [sparkles, setSparkles] = useState([]);
  const [giftOpen, setGiftOpen] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);

  const showMessage = () => {
    setMessage(loveMessages[messageIndex]);
    setMessageIndex((prev) => (prev + 1) % loveMessages.length);
  };

  const dropFlowers = () => {
    const newPetals = Array.from({ length: 35 }, (_, i) => ({
      id: `${Date.now()}-${i}`,
      emoji: flowers[Math.floor(Math.random() * flowers.length)],
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 4,
      size: 18 + Math.random() * 25,
    }));

    setPetals(newPetals);
    setTimeout(() => setPetals([]), 8000);
  };

  const blastFireworks = () => {
    const newExplosion = Array.from({ length: 45 }, (_, i) => ({
      id: `${Date.now()}-${i}`,
      emoji: confetti[Math.floor(Math.random() * confetti.length)],
      angle: Math.random() * 360,
      distance: 80 + Math.random() * 180,
      size: 15 + Math.random() * 25,
    }));

    setExplosions(newExplosion);
    setTimeout(() => setExplosions([]), 1800);
  };

  const sparkleStars = () => {
    const newStars = Array.from({ length: 25 }, (_, i) => ({
      id: `${Date.now()}-${i}`,
      left: Math.random() * 100,
      top: Math.random() * 100,
    }));

    setSparkles(newStars);
    setTimeout(() => setSparkles([]), 2200);
  };

  return (
    <>
      {/* Interactive floating buttons */}
      <div className="magic-dock">
        <button onClick={showMessage} title="Click for a love message">
          ❤️
        </button>

        <button onClick={dropFlowers} title="Make flowers fall">
          🌸
        </button>

        <button onClick={blastFireworks} title="Celebrate">
          🎆
        </button>

        <button onClick={sparkleStars} title="Magic stars">
          ✨
        </button>

        <button
          onClick={() => setGiftOpen(true)}
          title="Open your surprise"
        >
          🎁
        </button>
      </div>

      {/* Falling flowers */}
      <AnimatePresence>
        {petals.map((petal) => (
          <motion.div
            key={petal.id}
            className="falling-petal"
            initial={{ y: -100, opacity: 0, rotate: 0 }}
            animate={{
              y: "110vh",
              opacity: [0, 1, 1, 0],
              rotate: 720,
              x: [0, 50, -40, 30],
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              ease: "linear",
            }}
            style={{
              left: `${petal.left}%`,
              fontSize: petal.size,
            }}
          >
            {petal.emoji}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Firework explosion */}
      <AnimatePresence>
        {explosions.map((item) => (
          <motion.div
            key={item.id}
            className="firework-particle"
            initial={{ x: 0, y: 0, opacity: 1, scale: 0.3 }}
            animate={{
              x: Math.cos((item.angle * Math.PI) / 180) * item.distance,
              y: Math.sin((item.angle * Math.PI) / 180) * item.distance,
              opacity: 0,
              scale: 1.5,
              rotate: 360,
            }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{
              fontSize: item.size,
              left: "50%",
              top: "45%",
            }}
          >
            {item.emoji}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Sparkling stars */}
      <AnimatePresence>
        {sparkles.map((star) => (
          <motion.div
            key={star.id}
            className="magic-star"
            initial={{ scale: 0, opacity: 0, rotate: 0 }}
            animate={{
              scale: [0, 1.5, 0],
              opacity: [0, 1, 0],
              rotate: 180,
            }}
            transition={{ duration: 2 }}
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
            }}
          >
            ✨
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Love message popup */}
      <AnimatePresence>
        {message && (
          <motion.div
            className="magic-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMessage("")}
          >
            <motion.div
              className="love-message-card"
              initial={{ scale: 0.3, y: 80, rotate: -8 }}
              animate={{ scale: 1, y: 0, rotate: 0 }}
              exit={{ scale: 0.5, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="message-heart">💗</div>
              <h2>A Little Message For You</h2>
              <p>{message}</p>
              <button onClick={() => setMessage("")}>
                Close with love ❤️
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gift surprise */}
      <AnimatePresence>
        {giftOpen && (
          <motion.div
            className="magic-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setGiftOpen(false)}
          >
            <motion.div
              className="love-message-card"
              initial={{ scale: 0, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                className="big-gift"
                animate={{ y: [0, -15, 0], rotate: [0, 8, -8, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                💝
              </motion.div>
              <h2>My Biggest Gift Is You!</h2>
              <p>
                No gift in this world is more precious than having
                you in my life. Happy Birthday, my love! ❤️
              </p>
              <button onClick={() => setGiftOpen(false)}>
                Awww! 💕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
