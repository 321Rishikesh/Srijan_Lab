import React from 'react';
import Link from 'next/link';
import FuzzyText from '../TextAnimations/FuzzyText/FuzzyText';

export interface NotFoundProps {
  className?: string;
}

const NotFound: React.FC<NotFoundProps> = ({ className = '' }) => {
  return (
    <div className={`min-h-[400px] w-full flex flex-col items-center justify-center text-gray-800 ${className}`}>
      <div className="flex flex-col items-center justify-center gap-8">
        <FuzzyText 
          baseIntensity={0.2}
          hoverIntensity={0.5}
          enableHover={true}
          fontSize="8rem"
          color="#000000"
        >
          404 NOT FOUND
        </FuzzyText>
        <img 
          src="https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif" 
          alt="404 animation" 
          className="w-[600px] h-auto my-8"
        />
        <p className="text-[1.5rem] font-bold bg-gradient-to-r from-green-600 via-green-400 to-emerald-600 bg-clip-text text-transparent">
          Maybe in another dimension
        </p>
        <Link 
          href="/" 
          className="mt-8 px-8 py-3 rounded-full bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold 
          transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:from-green-700 hover:to-emerald-700
          focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          Take Me Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
