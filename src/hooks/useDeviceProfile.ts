import { useState, useEffect } from 'react';

export interface DeviceProfile {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  starCount: number;
  galaxyParticles: number;
  simParticles: number;
  sphereSegments: number;
  dpr: [number, number];
}

export function useDeviceProfile(): DeviceProfile {
  const [width, setWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = width < 640;
  const isTablet = width >= 640 && width < 1024;
  const isDesktop = width >= 1024;

  return {
    isMobile,
    isTablet,
    isDesktop,
    // کاهش هوشمند بار گرافیکی در موبایل و تبلت برای حفظ 60 FPS
    starCount: isMobile ? 5500 : isTablet ? 10000 : 18000,
    galaxyParticles: isMobile ? 4500 : isTablet ? 8500 : 15000,
    simParticles: isMobile ? 3000 : isTablet ? 5500 : 8500,
    sphereSegments: isMobile ? 32 : 64,
    dpr: isMobile ? [1, 1.5] : [1, 2],
  };
}