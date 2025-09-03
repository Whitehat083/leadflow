import React from 'react';
import { IconProps } from '../../types';

const AutomationIcon: React.FC<IconProps> = ({ className = "w-12 h-12" }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 8V4H8" />
        <path d="M12 20v-4h4" />
        <path d="M4 12H2.24a.8.8 0 0 0-.78.93 10 10 0 0 0 17.08 4.54.8.8 0 0 0 .84-.66H20" />
        <path d="M20 12h1.76a.8.8 0 0 0 .78-.93 10 10 0 0 0-17.08-4.54.8.8 0 0 0-.84.66H4" />
        <path d="M12 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0Z"/>
    </svg>
);

export default AutomationIcon;
