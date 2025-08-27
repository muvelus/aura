import React from 'react';

// A generic IconProps interface for customizability
interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

export const DashboardIcon: React.FC<IconProps> = ({ size = 24, className = '', ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
        <rect width="7" height="9" x="3" y="3" rx="1"></rect>
        <rect width="7" height="5" x="14" y="3" rx="1"></rect>
        <rect width="7" height="9" x="14" y="12" rx="1"></rect>
        <rect width="7" height="5" x="3" y="16" rx="1"></rect>
    </svg>
);

export const AnalyticsIcon: React.FC<IconProps> = ({ size = 24, className = '', ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
        <path d="M3 3v18h18" />
        <path d="M7 12l5-5 5 5" />
        <path d="m7 12 5 5 5-5" />
    </svg>
);

export const CrisisIcon: React.FC<IconProps> = ({ size = 24, className = '', ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        <path d="m9 12 2 2 4-4" />
    </svg>
);


export const TwitterIcon: React.FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 3.3 4.4 3.3 4.4s-1.4 1.4-2.1 1.4H28V11.1L22 4z"/>
    <path d="M7 22c-3 1-5-2-5-5s2-4 5-4m0 0c-3 1-4 4-4 7s1 5 4 5m0-9c3-1 5 2 5 5s-2 4-5 4m0 0c3-1 4-4 4-7s-1-5-4-5"/>
    <path d="M7 13c-3-1-5 2-5 5s2 4 5 4"/>
  </svg>
);

export const ImdbIcon: React.FC<IconProps> = ({ size = 24, className = '', ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} fill="currentColor" viewBox="0 0 256 256" className={className} {...props}>
        <rect width="256" height="256" fill="none"></rect>
        <path d="M208,40H48A16,16,0,0,0,32,56V200a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V56A16,16,0,0,0,208,40Zm-29.9,61.1a8,8,0,0,1-16.2,0L148,68h12l10.1,20.2a8.2,8.2,0,0,1,1.8,4.9V188a8,8,0,0,1-16,0V68h16a8,8,0,0,1,0,16H168v88.9a8,8,0,0,1-16,0V68H88a8,8,0,0,1,0-16h48a8,8,0,0,1,8,8v12.5a8,8,0,0,1-2,5.3L97.5,140H72a8,8,0,0,1-6.9-4.1l-4-8.1a8,8,0,1,1,14.2-7L80,128h9.5a8,8,0,0,1,7.2,4.9l40,72.1a8,8,0,1,1-13.8,7.7L88.9,144H140a8,8,0,0,1,6.9,4.1l11.2,22.3a8,8,0,1,1-14.2,7.2L132.7,156H68a8,8,0,0,1,0-16h58.5a8,8,0,0,1-7.2-4.9l-4-8.1a8,8,0,1,1,14.2-7L128,128h9.5a8,8,0,0,1,7.2,4.9l20.1,40.3,5.6-11.1a8,8,0,0,1,14.2,7.2L176,188.8l12.1-24.3a8,8,0,0,1,14.2,7L188,188.8V101.1Z" opacity="0.2"></path>
        <path d="M208,32H48A24,24,0,0,0,24,56V200a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V56A24,24,0,0,0,208,32Zm8,168a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8H208a8,8,0,0,1,8,8ZM88,144h4.9L80,120.5A16,16,0,0,1,80,96h8a16,16,0,0,1,12.8,6.4L120,136l-9.6,19.2A16,16,0,0,1,96,160H88a8,8,0,0,1,0-16Zm8-24.5,4.9,9.7H83.1ZM176,80a8,8,0,0,0-8-8H152V64a8,8,0,0,0-16,0v8H120a8,8,0,0,0,0,16h16v88a8,8,0,0,0,16,0V88h16A8,8,0,0,0,176,80Z"></path>
    </svg>
);


export const RedditIcon: React.FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
    <path d="M12,0C5.373,0,0,5.373,0,12c0,6.627,5.373,12,12,12s12-5.373,12-12C24,5.373,18.627,0,12,0z M5.889,14.889 c-0.552,0-1-0.448-1-1s0.448-1,1-1s1,0.448,1,1S6.441,14.889,5.889,14.889z M9.889,12.889c0,0.552-0.448,1-1,1s-1-0.448-1-1s0.448-1,1-1S9.889,12.337,9.889,12.889z M12,19.889c-2.761,0-5-2.239-5-5s2.239-5,5-5s5,2.239,5,5 S14.761,19.889,12,19.889z M17.111,14.889c-0.552,0-1-0.448-1-1s0.448-1,1-1s1,0.448,1,1S17.663,14.889,17.111,14.889z M15.111,12.889c0,0.552-0.448,1-1,1s-1-0.448-1-1s0.448-1,1-1S15.111,12.337,15.111,12.889z"/>
  </svg>
);

export const GoogleIcon: React.FC<IconProps> = ({ size = 24, className = '', ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} {...props}>
        <path d="M21.35,11.1H12.18V13.83H18.67C18.36,17.64 15.19,19.27 12.19,19.27C8.36,19.27 5,16.25 5,12C5,7.9 8.2,4.73 12.19,4.73C14.76,4.73 16.04,5.7 17.09,6.62L19.27,4.59C17.22,2.67 15,2 12.19,2C6.92,2 2.71,6.62 2.71,12C2.71,17.38 6.92,22 12.19,22C17.6,22 21.54,18.33 21.54,12.81C21.54,12.09 21.48,11.6 21.35,11.1Z" />
    </svg>
);


export const FireIcon: React.FC<IconProps> = ({ size = 16, className = '', ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
        <path d="M12 2c-4.42 0-8 3.58-8 8 0 4.42 8 12 8 12s8-7.58 8-12c0-4.42-3.58-8-8-8z" />
        <path d="M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
    </svg>
);

export const BellIcon: React.FC<IconProps> = ({ size = 24, className = '', ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
);


export const LogoutIcon: React.FC<IconProps> = ({ size = 24, className = '', ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
);

// Generic fallback icon for other sources
export const WebIcon: React.FC<IconProps> = ({ size = 24, className = '', ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="2" y1="12" x2="22" y2="12"></line>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
);
