import React, { useState, useEffect, useRef } from "react";
import homeSlide1 from "../../images/homeSlide1.png";
import homeSlide2 from "../../images/homeSlide2.png";
import homeSlide3 from "../../images/homeSlide3.png";
import homeSlide1Mobile from "../../images/homeSlide1Mobile.png";
import homeSlide2Mobile from "../../images/homeSlide2Mobile.png";
import homeSlide3Mobile from "../../images/homeSlide3Mobile.png";

const HomeSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showContent, setShowContent] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const scrollTimeoutRef = useRef(null);
  const lastScrollTimeRef = useRef(0);
  const isScrollingRef = useRef(false);
  const touchStartYRef = useRef(0);
  const touchEndYRef = useRef(0);

  // Desktop images
  const desktopImages = [homeSlide1, homeSlide2, homeSlide3];
  // Mobile images
  const mobileImages = [homeSlide1Mobile, homeSlide2Mobile, homeSlide3Mobile];
  
  // Use appropriate images based on device type
  const images = isMobile ? mobileImages : desktopImages;

  // Check if device is mobile
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth <= 768 || 
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      setIsMobile(mobile);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleWheel = (e) => {
      // Skip wheel handling on mobile devices
      if (isMobile) return;

      const now = Date.now();
      if (now - lastScrollTimeRef.current < 100) return; // Throttle scrolling

      lastScrollTimeRef.current = now;

      if (isScrollingRef.current) return;

      if (showContent) {
        // When content is showing, check scroll position
        const scrollTop =
          window.pageYOffset || document.documentElement.scrollTop;

        if (e.deltaY < 0 && scrollTop <= 0) {
          // Scrolling up at the top of content - go back to slider
          e.preventDefault();
          isScrollingRef.current = true;
          setShowContent(false);
          setCurrentSlide(images.length - 1); // Go to last slide

          setTimeout(() => {
            isScrollingRef.current = false;
          }, 800);
        }
        // Allow normal scrolling within content
        return;
      }

      // Slider is active
      e.preventDefault();
      isScrollingRef.current = true;

      if (e.deltaY > 0) {
        // Scrolling down
        if (currentSlide < images.length - 1) {
          setCurrentSlide((prev) => prev + 1);
        } else if (currentSlide === images.length - 1) {
          // Last slide, show content and scroll to top
          setShowContent(true);
          // Ensure we're at the top of the content
          setTimeout(() => {
            window.scrollTo(0, 0);
          }, 100);
        }
      } else {
        // Scrolling up
        if (currentSlide > 0) {
          setCurrentSlide((prev) => prev - 1);
        }
      }

      // Reset scrolling flag after animation
      setTimeout(() => {
        isScrollingRef.current = false;
      }, 800);
    };

    const handleTouchStart = (e) => {
      if (!isMobile) return;
      touchStartYRef.current = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      if (!isMobile) return;
      
      if (showContent) {
        // When content is showing, check scroll position for going back to slider
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const touchY = e.touches[0].clientY;
        const deltaY = touchStartYRef.current - touchY;
        
        if (deltaY < -50 && scrollTop <= 0) {
          // Swiping down at the top of content - go back to slider
          e.preventDefault();
          if (!isScrollingRef.current) {
            isScrollingRef.current = true;
            setShowContent(false);
            setCurrentSlide(images.length - 1);
            
            setTimeout(() => {
              isScrollingRef.current = false;
            }, 800);
          }
        }
        return;
      }

      // Prevent default scrolling when slider is active
      e.preventDefault();
    };

    const handleTouchEnd = (e) => {
      if (!isMobile) return;
      if (isScrollingRef.current) return;
      if (showContent) return; // Don't handle when content is showing

      touchEndYRef.current = e.changedTouches[0].clientY;
      const deltaY = touchStartYRef.current - touchEndYRef.current;
      const minSwipeDistance = 50;

      if (Math.abs(deltaY) > minSwipeDistance) {
        isScrollingRef.current = true;

        if (deltaY > 0) {
          // Swiping up (scrolling down)
          if (currentSlide < images.length - 1) {
            setCurrentSlide((prev) => prev + 1);
          } else if (currentSlide === images.length - 1) {
            // Last slide, show content
            setShowContent(true);
            setTimeout(() => {
              window.scrollTo(0, 0);
            }, 100);
          }
        } else {
          // Swiping down (scrolling up)
          if (currentSlide > 0) {
            setCurrentSlide((prev) => prev - 1);
          }
        }

        // Reset scrolling flag after animation
        setTimeout(() => {
          isScrollingRef.current = false;
        }, 800);
      }
    };

    const handleKeyDown = (e) => {
      if (isMobile) return; // Skip keyboard handling on mobile

      if (e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        if (showContent) return; // Don't handle when content is showing

        if (currentSlide < images.length - 1) {
          setCurrentSlide((prev) => prev + 1);
        } else {
          setShowContent(true);
          // Ensure we're at the top of the content
          setTimeout(() => {
            window.scrollTo(0, 0);
          }, 100);
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (showContent) return; // Don't handle when content is showing

        if (currentSlide > 0) {
          setCurrentSlide((prev) => prev - 1);
        }
      }
    };

    // Add event listeners
    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: false });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", handleTouchEnd, { passive: false });
    
    if (!showContent) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentSlide, showContent, images.length, isMobile]);

  return (
    <div className="relative">
      <div
        className={`fixed inset-0 z-[500] transition-transform duration-700 ease-in-out ${
          showContent ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="relative w-full h-full overflow-hidden">
          {images.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
                index === currentSlide
                  ? "translate-y-0"
                  : index < currentSlide
                  ? "-translate-y-full"
                  : "translate-y-full"
              }`}
            >
              <img
                src={image}
                alt={`Slide ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-20"></div>
            </div>
          ))}
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-[#FFFF96] scale-125"
                  : "bg-white bg-opacity-50 hover:bg-opacity-75"
              }`}
            />
          ))}
        </div>
        <div className="absolute bottom-8 right-8 text-white text-sm font-medium">
          <div className="flex items-center space-x-2">
            <span>
              {currentSlide + 1} / {images.length}
            </span>
            <div className="flex flex-col items-center space-y-1">
              <div className="w-px h-8 bg-white bg-opacity-50"></div>
              <div className="w-0 h-0 border-l-2 border-r-2 border-t-4 border-transparent border-t-white animate-bounce"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeSlider;