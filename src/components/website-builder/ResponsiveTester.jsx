// src/components/website-builder/ResponsiveTester.jsx
import React from 'react';
import { 
  HiOutlineDesktopComputer, 
  HiOutlineDeviceMobile, 
  HiOutlineDeviceTablet 
} from 'react-icons/hi';

export default function ResponsiveTester({ device, onChange }) {
  const devices = [
    { id: 'mobile', icon: <HiOutlineDeviceMobile className="w-5 h-5" />, label: 'Mobile' },
    { id: 'tablet', icon: <HiOutlineDeviceTablet className="w-5 h-5" />, label: 'Tablette' },
    { id: 'desktop', icon: <HiOutlineDesktopComputer className="w-5 h-5" />, label: 'Bureau' }
  ];

  return (
    <div className="flex items-center space-x-1 bg-gray-100 rounded-md p-1">
      {devices.map((d) => (
        <button
          key={d.id}
          type="button"
          className={`
            flex items-center justify-center p-2 rounded-md text-sm transition-colors
            ${device === d.id 
              ? 'bg-white text-blue-600 shadow-sm' 
              : 'text-gray-500 hover:text-gray-700'}
          `}
          onClick={() => onChange(d.id)}
          title={d.label}
        >
          {d.icon}
        </button>
      ))}
    </div>
  );
}