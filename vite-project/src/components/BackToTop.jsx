// src/components/BackToTop.jsx
import { useEffect, useState } from 'react';

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector('footer');
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
      const overlap = Math.max(0, window.innerHeight - footer.getBoundingClientRect().top);
      document.documentElement.style.setProperty('--footer-overlap', overlap + 'px');
    };

    toggleVisibility();
    window.addEventListener('scroll', toggleVisibility);
    window.addEventListener('resize', toggleVisibility);
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
      window.removeEventListener('resize', toggleVisibility);
    };
  }, []);

  // Прокрутка вверх
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    isVisible && (
      <button
        onClick={scrollToTop}
        className="fixed bottom-[calc(1.5rem+var(--footer-overlap,0px))] right-6 z-40 w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center shadow-lg hover:bg-primary transition-colors"
        aria-label="Powrót do góry"
      >
        ↑
      </button>
    )
  );
}
