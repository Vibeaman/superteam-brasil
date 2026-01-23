import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Symbol */}
      <div className="relative w-9 h-9 flex-shrink-0">
         {/* Abstract S/ST Shapes - Yellow */}
         <div className="absolute top-0 left-0 w-3.5 h-6 bg-[#ffd23f] rounded-tl-sm"></div>
         <div className="absolute top-3 left-4 w-3.5 h-6 bg-[#ffd23f] rounded-br-sm"></div>
         
         {/* Brazilian Flag Detail - Bottom Right Overlay */}
         <div className="absolute bottom-[-2px] right-[-4px] w-5 h-5 bg-[#008c4c] rounded-full border-[3px] border-[#1b231d] flex items-center justify-center z-10">
            {/* Rhombus */}
            <div className="w-2.5 h-2.5 bg-[#ffd23f] rotate-45"></div>
            {/* Globe */}
            <div className="absolute w-1.5 h-1.5 bg-[#2f6b3f] rounded-full"></div>
         </div>
      </div>
      
      {/* Text Lockup */}
      <div className="flex flex-col justify-center">
        <span className="font-['Inter'] italic font-black text-[22px] leading-none text-[#f7eacb] lowercase tracking-tighter">
          superteam
        </span>
        <span className="font-['Inter'] font-bold text-[9px] tracking-[0.35em] leading-none text-[#ffd23f] mt-1 ml-[1px]">
          BRASIL
        </span>
      </div>
    </div>
  );
};