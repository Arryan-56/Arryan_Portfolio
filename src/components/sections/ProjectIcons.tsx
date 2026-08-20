import React from 'react';

const iconStyle = { width: '100%', height: '100%', maxWidth: '120px', margin: '0 auto' };

// 1. Movie Recommendation
export const MovieIcon = () => (
  <svg viewBox="0 0 100 100" style={iconStyle} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="25" y="25" width="40" height="50" rx="4" transform="rotate(-15 25 25)" stroke="var(--amber-300)" strokeWidth="1.5" />
    <rect x="35" y="20" width="40" height="50" rx="4" transform="rotate(-5 35 20)" stroke="var(--amber-400)" strokeWidth="1.5" />
    <rect x="45" y="20" width="40" height="50" rx="4" fill="var(--cream-50)" stroke="var(--amber-600)" strokeWidth="2" />
    <circle cx="65" cy="40" r="3" fill="var(--amber-500)" />
    <text x="65" y="60" fontSize="8" fontWeight="bold" textAnchor="middle" fill="var(--slate-800)">★ 8.5</text>
    <path d="M90 50 L95 45 L90 40" stroke="var(--amber-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// 2. Weather Tracker
export const WeatherIcon = () => (
  <svg viewBox="0 0 100 100" style={iconStyle} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="40" fill="var(--cream-100)" />
    <circle cx="45" cy="45" r="18" fill="var(--amber-500)" />
    <path d="M45 20 L45 15 M70 45 L75 45 M20 45 L25 45 M25 25 L30 30 M65 25 L60 30" stroke="var(--amber-400)" strokeWidth="2" strokeLinecap="round" />
    <rect x="70" y="55" width="8" height="25" rx="4" fill="var(--cream-50)" stroke="var(--slate-800)" strokeWidth="1.5" />
    <rect x="70" y="70" width="8" height="10" rx="4" fill="var(--amber-500)" />
    <path d="M30 65 Q40 50 55 65 Q65 50 65 70 L30 70 Z" fill="var(--cream-50)" stroke="var(--slate-800)" strokeWidth="1.5" />
    <path d="M25 65 Q30 60 40 65 Q50 60 50 70 L25 70 Z" fill="var(--cream-100)" stroke="var(--slate-400)" strokeWidth="1" />
  </svg>
)

// 3. Text Converter
export const TextConverterIcon = () => (
  <svg viewBox="0 0 100 100" style={iconStyle} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="35" cy="50" r="15" stroke="var(--amber-200)" strokeWidth="1" />
    <circle cx="35" cy="50" r="10" stroke="var(--amber-300)" strokeWidth="1" />
    <circle cx="35" cy="50" r="4" fill="var(--amber-500)" stroke="var(--amber-600)" strokeWidth="1" />
    <path d="M55 50 L75 50" stroke="var(--slate-800)" strokeWidth="1" strokeDasharray="2 4" />
    <rect x="70" y="40" width="12" height="16" rx="2" fill="var(--amber-500)" />
    <path d="M73 45 L79 45 M73 48 L79 48 M73 51 L76 51" stroke="#fff" strokeWidth="1" strokeLinecap="round" />
  </svg>
)

// 4. Connect-4 Game
export const Connect4Icon = () => (
  <svg viewBox="0 0 100 100" style={iconStyle} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="15" y="35" width="70" height="30" rx="2" fill="var(--slate-200)" stroke="var(--slate-800)" strokeWidth="1.5" />
    <circle cx="25" cy="50" r="4.5" fill="var(--amber-500)" stroke="var(--slate-800)" strokeWidth="1" />
    <circle cx="40" cy="50" r="4.5" fill="var(--slate-700)" stroke="var(--slate-800)" strokeWidth="1" />
    <circle cx="55" cy="50" r="4.5" fill="var(--slate-700)" stroke="var(--slate-800)" strokeWidth="1" />
    <circle cx="70" cy="50" r="4.5" fill="var(--amber-500)" stroke="var(--slate-800)" strokeWidth="1" />
    <circle cx="40" cy="40" r="4.5" fill="var(--amber-500)" stroke="var(--slate-800)" strokeWidth="1" />
    <circle cx="55" cy="40" r="4.5" fill="var(--slate-700)" stroke="var(--slate-800)" strokeWidth="1" />
    <path d="M15 65 L85 65 M15 35 L15 65 M30 35 L30 65 M45 35 L45 65 M60 35 L60 65 M75 35 L75 65 M85 35 L85 65" stroke="var(--slate-800)" strokeWidth="1.5" />
  </svg>
)

// 5. Space Shooter
export const SpaceShooterIcon = () => (
  <svg viewBox="0 0 100 100" style={iconStyle} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 40 L58 65 L50 60 L42 65 Z" fill="var(--slate-800)" />
    <path d="M50 65 L50 75" stroke="var(--amber-500)" strokeWidth="2" strokeLinecap="round" />
    <circle cx="65" cy="45" r="3" stroke="var(--slate-800)" strokeWidth="1.5" />
    <circle cx="40" cy="55" r="2" stroke="var(--slate-800)" strokeWidth="1.5" />
    <rect x="30" y="30" width="22" height="10" rx="2" stroke="var(--slate-800)" strokeWidth="1" fill="var(--cream-50)" />
    <text x="41" y="37" fontSize="5" fontWeight="bold" textAnchor="middle" fill="var(--slate-800)">404</text>
    <circle cx="75" cy="60" r="1.5" fill="var(--amber-400)" />
    <circle cx="30" cy="70" r="1.5" fill="var(--amber-400)" />
    <circle cx="45" cy="20" r="1" fill="var(--amber-500)" />
    <circle cx="60" cy="25" r="1" fill="var(--amber-300)" />
  </svg>
)

// 6. Chatbot Safety
export const ChatbotIcon = () => (
  <svg viewBox="0 0 100 100" style={iconStyle} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="35" stroke="var(--amber-400)" strokeWidth="1" strokeDasharray="3 3" />
    <circle cx="50" cy="50" r="40" stroke="var(--amber-200)" strokeWidth="1" strokeDasharray="2 4" />
    <rect x="35" y="35" width="30" height="30" rx="6" fill="var(--cream-50)" stroke="var(--slate-800)" strokeWidth="2" />
    <rect x="42" y="42" width="6" height="4" rx="2" fill="var(--slate-800)" />
    <rect x="52" y="42" width="6" height="4" rx="2" fill="var(--slate-800)" />
    <path d="M45 55 Q50 58 55 55" stroke="var(--slate-800)" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="65" cy="35" r="6" fill="var(--amber-500)" stroke="var(--cream-50)" strokeWidth="2" />
    <path d="M63 35 L64.5 36.5 L67.5 33.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// 7. Portal Notifier
export const PortalIcon = () => (
  <svg viewBox="0 0 100 100" style={iconStyle} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="35" y="25" width="30" height="50" rx="3" fill="var(--cream-50)" stroke="var(--slate-800)" strokeWidth="1.5" />
    <path d="M40 32 L55 32 M40 37 L55 37 M40 42 L50 42" stroke="var(--amber-200)" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M40 47 L55 47 M40 52 L55 52 M40 57 L48 57" stroke="var(--slate-200)" strokeWidth="1.5" strokeLinecap="round" />
    <rect x="45" y="65" width="10" height="2" rx="1" fill="var(--slate-800)" />
    <circle cx="65" cy="25" r="6" fill="var(--amber-500)" stroke="var(--cream-50)" strokeWidth="2" />
    <text x="65" y="27.5" fontSize="6" fontWeight="bold" textAnchor="middle" fill="#fff">3</text>
    <circle cx="70" cy="40" r="1.5" fill="var(--amber-300)" />
    <circle cx="72" cy="50" r="1.5" fill="var(--amber-300)" />
    <circle cx="68" cy="60" r="1.5" fill="var(--amber-300)" />
  </svg>
)

// 8. Inventory System
export const InventoryIcon = () => (
  <svg viewBox="0 0 100 100" style={iconStyle} fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="35" rx="18" ry="6" fill="var(--slate-200)" stroke="var(--slate-800)" strokeWidth="1.5" />
    <ellipse cx="50" cy="65" rx="18" ry="6" stroke="var(--slate-800)" strokeWidth="1.5" />
    <path d="M32 35 L32 65 M68 35 L68 65" stroke="var(--slate-800)" strokeWidth="1.5" />
    <circle cx="42" cy="45" r="3" fill="var(--amber-500)" />
    <circle cx="55" cy="50" r="2.5" fill="var(--amber-600)" />
    <circle cx="48" cy="55" r="2" fill="var(--amber-400)" />
    <circle cx="58" cy="42" r="1.5" fill="var(--amber-300)" />
    <rect x="25" y="20" width="28" height="8" rx="2" fill="var(--cream-50)" stroke="var(--slate-800)" strokeWidth="1" />
    <text x="39" y="26" fontSize="4.5" fontWeight="bold" textAnchor="middle" fill="var(--slate-800)">SELECT *</text>
  </svg>
)

// 9. COAL Platform
export const CoalIcon = () => (
  <svg viewBox="0 0 100 100" style={iconStyle} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="35" y="30" width="30" height="20" rx="3" fill="var(--cream-50)" stroke="var(--slate-800)" strokeWidth="1.5" />
    <circle cx="42" cy="40" r="1.5" fill="var(--amber-500)" />
    <circle cx="50" cy="40" r="1.5" fill="var(--amber-500)" />
    <circle cx="58" cy="40" r="1.5" fill="var(--amber-500)" />
    <circle cx="45" cy="65" r="10" stroke="var(--slate-800)" strokeWidth="1.5" />
    <ellipse cx="45" cy="65" rx="10" ry="3" stroke="var(--slate-800)" strokeWidth="1" />
    <path d="M45 55 L45 75" stroke="var(--slate-800)" strokeWidth="1" />
    <rect x="60" y="55" width="16" height="8" rx="3" fill="var(--amber-500)" />
    <path d="M66 59" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="68" cy="35" r="1" fill="var(--amber-400)" />
    <circle cx="72" cy="45" r="1" fill="var(--amber-400)" />
  </svg>
)
