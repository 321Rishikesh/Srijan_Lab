import React, { useState } from 'react';
import FlowingMenu from './FlowingMenu';

interface HamburgerFlowingMenuProps {
  items: Array<{
    link: string;
    text: string;
    image: string;
  }>;
}

const HamburgerFlowingMenu: React.FC<HamburgerFlowingMenuProps> = ({ items }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 right-4 z-50 w-12 h-12 sm:w-14 sm:h-14 flex flex-col justify-center items-center gap-1.5 focus:outline-none bg-black/20 backdrop-blur-sm rounded-full hover:bg-black/30 transition-colors"
        aria-label="Toggle menu"
      >
        <span 
          className={`w-6 sm:w-7 h-0.5 bg-white transition-transform duration-300 ${
            isOpen ? 'transform rotate-45 translate-y-2' : ''
          }`}
        />
        <span 
          className={`w-6 sm:w-7 h-0.5 bg-white transition-opacity duration-300 ${
            isOpen ? 'opacity-0' : ''
          }`}
        />
        <span 
          className={`w-6 sm:w-7 h-0.5 bg-white transition-transform duration-300 ${
            isOpen ? 'transform -rotate-45 -translate-y-2' : ''
          }`}
        />
      </button>

      {/* Flowing Menu */}
      <div 
        className={`fixed inset-0 transition-transform duration-500 ease-in-out z-40 ${
          isOpen ? 'transform translate-x-0' : 'transform translate-x-full'
        }`}
      >
        <div className="w-full h-full bg-black">
          <FlowingMenu items={items} />
        </div>
      </div>
    </>
  );
};

export default HamburgerFlowingMenu;
