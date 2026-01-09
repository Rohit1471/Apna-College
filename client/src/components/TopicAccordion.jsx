import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import ProblemRow from './ProblemRow';

const TopicAccordion = ({ topic, problems }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <button
        className="w-full px-6 py-4 flex justify-between items-center bg-gray-50 hover:bg-gray-100 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="text-lg font-semibold text-gray-800">{topic}</h3>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">{problems.length} Problems</span>
          {isOpen ? <FaChevronUp className="text-gray-500" /> : <FaChevronDown className="text-gray-500" />}
        </div>
      </button>

      {isOpen && (
        <div className="divide-y divide-gray-100">
          {problems.map(problem => (
            <ProblemRow key={problem._id} problem={problem} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TopicAccordion;
