import React from 'react';

interface CardProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  titleClass?: string;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, title, description, titleClass = "text-3xl font-bold text-white text-center", className = "" }) => {
  return (
    <div className={`bg-surface backdrop-blur-xl p-8 rounded-xl border border-white/10 shadow-lg ${className}`}>
        {title && (
            <div className="mb-6">
                <h2 className={titleClass}>{title}</h2>
                {description && <p className="mt-2 text-center text-neutral-300 max-w-2xl mx-auto">{description}</p>}
            </div>
        )}
      {children}
    </div>
  );
};

export default Card;