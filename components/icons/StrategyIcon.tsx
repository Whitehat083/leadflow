import React from 'react';
import { IconProps } from '../../types';

const StrategyIcon: React.FC<IconProps> = ({ className = "w-12 h-12" }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z"/>
        <path d="m9.09 9.91 5.45-2.27 2.27 5.45-5.45 2.27-2.27-5.45Z"/>
        <path d="M16.5 7.5c.3.3.3.8 0 1.1l-2.1 2.1c-.3.3-.8.3-1.1 0s-.3-.8 0-1.1l2.1-2.1c.3-.3.8-.3 1.1 0Z"/>
    </svg>
);

export default StrategyIcon;
