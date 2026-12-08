import React, { useState } from 'react';
import { Department } from '../types/store';

interface ProductVisualProps {
  image: string;
  department: Department;
  name: string;
  category: string;
  unitLabel: string;
  className?: string;
}

const DEPARTMENT_FALLBACK_LABEL: Record<Department, string> = {
  flowers: 'Pak Flowers Studio',
  chocolates: 'Pak Flowers Patisserie',
  cakes: 'Pak Flowers Premium Bakery',
  fruits: 'Pak Flowers Orchard',
};

export const ProductVisual: React.FC<ProductVisualProps> = ({
  image,
  department,
  name,
  category,
  unitLabel,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed && image) {
    return (
      <div className={`relative w-full aspect-[4/3] overflow-hidden bg-[#EFEAE0] ${className}`}>
        <img
          src={image}
          alt={`${name} — ${category} (${unitLabel})`}
          width={800}
          height={598}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full aspect-[4/3] overflow-hidden bg-[#F3EFE6] flex flex-col justify-between p-5 border-b border-[#132238]/10 ${className}`}
    >
      <div className="flex items-center justify-between text-[11px] tracking-wider uppercase text-[#4D5B6E]">
        <span>{DEPARTMENT_FALLBACK_LABEL[department]}</span>
        <span className="tabular-price">{unitLabel}</span>
      </div>
      <div className="flex-1 flex items-center justify-center text-center">
        <span className="font-display text-2xl text-[#132238]">{name}</span>
      </div>
      <div className="flex items-center justify-between text-[11px] text-[#4D5B6E] border-t border-[#132238]/10 pt-2">
        <span className="truncate">{category}</span>
        <span>Pak Flowers</span>
      </div>
    </div>
  );
};
