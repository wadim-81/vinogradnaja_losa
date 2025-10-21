import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { PlayArrow, Close, ZoomIn } from "@mui/icons-material";

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

// Хук для плавной прокрутки
const useScroll = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return scrollToSection;
};

export default function App() {
  const [showVideo, setShowVideo] = useState(false);
  const [showPurchaseMessage, setShowPurchaseMessage] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrollToSection = useScroll();

  // Определяем мобильное устройство
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handlePlayVideo = () => {
    setShowVideo(true);
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play();
      }
    }, 100);
  };

  const handleCloseVideo = () => {
    setShowVideo(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const handleOpenImage = () => {
    setShowImageModal(true);
  };

  const handleCloseImage = () => {
    setShowImageModal(false);
  };

  const handleOpenProduct = () => {
    setShowProductModal(true);

    // Через 3 секунды автоматически закрываем модалку с изображением и открываем видео
    setTimeout(() => {
      setShowProductModal(false);
      setShowVideo(true);
    }, 2000);
  };

  const handleCloseProduct = () => {
    setShowProductModal(false);
  };

  const handlePurchaseClick = () => {
    setShowPurchaseMessage(true);
    setTimeout(() => {
      setShowPurchaseMessage(false);
    }, 5000);
  };

  return (
    <div className="font-sans">
      {/* Фоновое изображение для всей страницы */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/bochka.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <Header
        onTitleClick={handleOpenImage}
        onProductClick={handleOpenProduct}
      />

      {/* Главная секция */}
      <section
        id="home"
        className="h-screen flex flex-col justify-center items-center text-center px-4 relative z-10 pt-16 md:pt-0"
      >
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/vinograd.png')",
            backgroundSize: "contain",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <motion.h1
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 md:mb-6 drop-shadow-lg px-2"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          {isMobile ? "🍇 Дачная Лоза 🍇" : "🍇 Сорт «Дачная Лоза» 🍇"}
        </motion.h1>
        <motion.p
          className="text-base md:text-lg max-w-2xl text-blue-400 mb-6 md:mb-8 drop-shadow-md font-medium px-4 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Согревает по-домашнему. Домашняя чача винограда — 40%. Рождённая под
          солнцем и ветром дачного сада, она хранит силу и аромат спелого
          винограда.
        </motion.p>

        <motion.button
          className="absolute bottom-4 md:bottom-6 px-6 py-3 bg-accent text-white rounded-lg font-medium text-sm md:text-base"
          onClick={() => scrollToSection("process")}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Узнать о процессе →
        </motion.button>
      </section>

 {/* Секция "О напитке" */}
<motion.section
  id="about"
  className="min-h-screen flex flex-col justify-center items-center bg-gray-900/95 backdrop-blur-sm px-4 py-16 relative z-10 pt-20 md:pt-0"
  variants={sectionVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 0.8 }}
>
  <motion.h2
    className="text-2xl md:text-3xl font-bold text-white mb-4 md:mb-6 text-center"
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.8 }}
  >
    О напитке
  </motion.h2>
  
  {/* Контейнер для изображения с кнопкой */}
  <div className="relative">
    <motion.img
      src="/background.jpg"
      alt="Домашняя чача"
      className="rounded-2xl shadow-lg w-64 md:w-80 lg:w-96 mb-6 md:mb-8"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
    />
    {/* Кнопка увеличения поверх изображения */}
  
  </div>

  <motion.p
    className="text-base md:text-lg max-w-2xl text-gray-200 mb-6 md:mb-8 drop-shadow-md font-medium px-4 leading-relaxed"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.8, delay: 0.2 }}
  >
    Прозрачный и мягкий напиток с лёгким фруктовым послевкусием. Каждая
    капля — это вкус лета, забот и любви к земле. Сделано вручную из
    местного урожая.
  </motion.p>
</motion.section>

      {/* Секция "Процесс" с кнопкой видео */}
      <motion.section
        id="process"
        className="min-h-screen flex flex-col justify-center items-center bg-black/40 backdrop-blur-sm px-4 py-16 relative z-10 pt-20 md:pt-0"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h2
          className="text-2xl md:text-3xl font-bold text-white mb-4 md:mb-6 text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          Процесс производства
        </motion.h2>

        <motion.p
          className="text-white/80 mb-6 md:mb-8 text-center max-w-2xl text-sm md:text-base px-4 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Посмотрите, как мы создаем наш уникальный напиток.
        </motion.p>

        <motion.button
          className="px-4 md:px-8 py-3 md:py-4 bg-accent text-white rounded-full font-semibold flex items-center gap-2 md:gap-3 hover:bg-primary transition-colors shadow-lg text-sm md:text-lg mx-4"
          onClick={handlePlayVideo}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <PlayArrow fontSize={isMobile ? "medium" : "large"} />
          {isMobile ? "🍇 Смотреть видео 🍇" : "🍇 Смотреть видео процесса 🍇"}
        </motion.button>
      </motion.section>

{/* Секция "Контакты" */}
<motion.section
  id="contact"
  className="min-h-screen flex flex-col justify-center items-center relative z-10 pt-20 md:pt-0"
  variants={sectionVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 0.8 }}
>
  {/* Фоновое изображение для секции контактов - без размытия */}
  <div
    className="absolute inset-0 -z-10 bg-cover bg-center bg-no-repeat"
    style={{
      backgroundImage: "url('/pereulok.png')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}
  >
    {/* Убрал затемняющий слой для чистого отображения изображения */}
  </div>

  {/* Контейнер с большим отступом сверху для сдвига контента вниз */}
  <div className="mt-32 md:mt-40 flex flex-col items-center">
    <motion.h2
      className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8 text-center drop-shadow-lg"
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
    >
      Контакты
    </motion.h2>

    <div className="mb-6 md:mb-8 text-center text-sm md:text-base leading-relaxed bg-black/10 p-4 rounded-lg">
      <p className="font-semibold drop-shadow-lg text-lg text-white">
        📍 Адрес: Dinslaken Виноградный переулок
      </p>
    </div>

    <motion.button
      className="px-6 py-2 md:py-3 bg-accent text-white rounded-lg font-medium text-sm md:text-base hover:bg-primary transition-colors shadow-lg"
      onClick={handlePurchaseClick}
      whileHover={{ scale: 1.1, backgroundColor: "#007fbf" }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      Купить
    </motion.button>
  </div>
</motion.section>

      <Footer />

      {/* Модальное окно с видео */}
      <AnimatePresence>
        {showVideo && (
          <motion.div
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-2 md:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="relative max-w-4xl w-full mx-2 md:mx-0">
              <button
                onClick={handleCloseVideo}
                className="absolute -top-10 md:-top-12 right-0 text-white hover:text-accent transition-colors bg-black/50 rounded-full p-1"
              >
                <Close fontSize={isMobile ? "medium" : "large"} />
              </button>

              <video
                ref={videoRef}
                controls
                autoPlay
                muted
                playsInline
                className="w-full rounded-lg shadow-2xl"
                onEnded={handleCloseVideo}
              >
                <source src="/video_cartoon.mp4" type="video/mp4" />
                Ваш браузер не поддерживает видео.
              </video>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Модальное окно с изображением чачи */}
      <AnimatePresence>
        {showImageModal && (
          <motion.div
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-2 md:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseImage}
          >
            <div className="relative max-w-4xl w-full mx-2 md:mx-0">
              <button
                onClick={handleCloseImage}
                className="absolute -top-10 md:-top-12 right-0 text-white hover:text-accent transition-colors bg-black/50 rounded-full p-1 z-10"
              >
                <Close fontSize={isMobile ? "medium" : "large"} />
              </button>

              <motion.img
                src="/tristopki.png"
                alt="Домашняя чача - увеличенное изображение"
                className="w-full h-auto rounded-lg shadow-2xl max-h-[90vh] object-contain cursor-pointer"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Модальное окно для продукции */}
      <AnimatePresence>
        {showProductModal && (
          <motion.div
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-2 md:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseProduct}
          >
            <div className="relative max-w-4xl w-full mx-2 md:mx-0">
              <button
                onClick={handleCloseProduct}
                className="absolute -top-10 md:-top-12 right-0 text-white hover:text-accent transition-colors bg-black/50 rounded-full p-1 z-10"
              >
                <Close fontSize={isMobile ? "medium" : "large"} />
              </button>

              <motion.img
                src="/oktober_image.png"
                alt="Продукция Дачная Лоза"
                className="w-full h-auto rounded-lg shadow-2xl max-h-[90vh] object-contain cursor-pointer"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Сообщение о невозможности покупки */}
      <AnimatePresence>
        {showPurchaseMessage && (
          <motion.div
            className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-white/95 backdrop-blur-sm rounded-lg shadow-2xl border border-red-300 p-4 md:p-6 max-w-xs md:max-w-md mx-2"
            initial={{ opacity: 0, y: -50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <div className="text-center">
              <motion.p
                className="text-red-600 font-bold text-lg md:text-xl mb-2"
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, type: "spring" }}
              >
                ⚠️ Внимание!
              </motion.p>
              <p className="text-red-500 font-semibold text-sm md:text-base">
                Не продается! Лимитированная продукция.
              </p>
              <motion.button
                onClick={() => setShowPurchaseMessage(false)}
                className="mt-3 md:mt-4 px-3 md:px-4 py-1 md:py-2 bg-red-500 text-white rounded-lg text-xs md:text-sm hover:bg-red-600 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Закрыть
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
