import React from 'react';
import { NavLink } from 'react-router-dom';
import { mainMenuItems } from "../../data/mockData";
import './DynamicNav.css';

const DynamicNav = ({ isOpen }) => {
  return (
    <nav className="flex flex-col custom-menu p-2">
      {mainMenuItems.map((item, index) => (
        <NavLink
          to={item.href}
          key={index}
          className={({ isActive }) =>
            `flex items-center p-2 text-black 
             hover:bg-gray-400 rounded mt-2
             ${isActive ? 'bg-blue-50 font-semibold text-blue-500' : ''}
             ${isOpen ? 'gap-3 justify-start' : 'justify-center'}`
          }
        >
          {/* Icon */}
          <span className="text-xl">{item.icon}</span>

          {/* Label (toggle based) */}
          {isOpen && <span>{item.label}</span>}
        </NavLink>
      ))}
    </nav>
  );
};

export default DynamicNav;
