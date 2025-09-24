import React from 'react';
import { Role } from '../types';

interface RoleSelectorProps {
  onSelectRole: (role: Role) => void;
}

const RoleCard: React.FC<{
  role: Role;
  description: string;
  // Fix: Use React.ReactElement instead of JSX.Element to resolve "Cannot find namespace 'JSX'" error.
  icon: React.ReactElement;
  onClick: () => void;
}> = ({ role, description, icon, onClick }) => (
  <button
    onClick={onClick}
    className="bg-gray-800 border border-gray-700 rounded-lg p-6 text-center hover:bg-gray-700 hover:border-indigo-500 transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-900 w-full md:w-80"
  >
    <div className="flex justify-center items-center mb-4 text-indigo-400">
        {icon}
    </div>
    <h3 className="text-2xl font-bold mb-2">{role}</h3>
    <p className="text-gray-400">{description}</p>
  </button>
);

const RoleSelector: React.FC<RoleSelectorProps> = ({ onSelectRole }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <h2 className="text-4xl font-extrabold mb-4 text-white">Welcome to VIN Finder</h2>
      <p className="text-lg text-gray-300 mb-12 max-w-2xl">
        A community platform to help reunite people with their lost or misplaced vehicles.
        Please select your role to begin.
      </p>
      <div className="flex flex-col md:flex-row gap-8">
        <RoleCard
          role={Role.CIVILIAN}
          description="I have found a vehicle and want to report its location."
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
          }
          onClick={() => onSelectRole(Role.CIVILIAN)}
        />
        <RoleCard
          role={Role.FINDER}
          description="I am looking for a vehicle and have its VIN."
          icon={
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          }
          onClick={() => onSelectRole(Role.FINDER)}
        />
      </div>
    </div>
  );
};

export default RoleSelector;