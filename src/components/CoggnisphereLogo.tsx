import React, { useState } from 'react';

interface CoggnisphereLogoProps {
  className?: string;
}

export const CoggnisphereLogo: React.FC<CoggnisphereLogoProps> = ({ className = '' }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className={`flex items-center h-[32px] w-[155px] sm:h-[36px] sm:w-[180px] md:h-[40px] md:w-[205px] lg:h-[44px] lg:w-[225px] select-none ${className}`}>
      {!imgError ? (
        <>
          <img
            src="/logo-light.png"
            alt="Coggnisphere Logo"
            width="250"
            height="48"
            onError={() => setImgError(true)}
            className="theme-logo-dark h-full w-full object-contain object-left flex-shrink-0"
          />
          <img
            src="/logo-dark.png"
            alt=""
            aria-hidden="true"
            width="250"
            height="48"
            className="theme-logo-light h-full w-full object-contain object-left flex-shrink-0"
          />
        </>
      ) : (
        <img
          src="/logo-dark.png"
          alt="Coggnisphere Logo"
          width="250"
          height="48"
          className="h-full w-full object-contain object-left flex-shrink-0 brightness-200"
        />
      )}
    </div>
  );
};
