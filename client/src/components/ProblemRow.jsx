import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { FaYoutube, FaFileAlt, FaCode } from 'react-icons/fa';

const ProblemRow = ({ problem }) => {
  const { user, updateProblemStatus } = useContext(AuthContext);
  const isChecked = user.completedProblems?.includes(problem._id);

  const handleCheck = async () => {
    const newStatus = !isChecked;

    // Update context immediately (Optimistic UI)
    updateProblemStatus(problem._id, newStatus);

    try {
      await axios.put(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/problems/progress`, {
        problemId: problem._id,
        isCompleted: newStatus
      });
    } catch (err) {
      console.error(err);
      // Revert in context if API call fails
      updateProblemStatus(problem._id, !newStatus);
    }
  };

  const getDifficultyColor = (diff) => {
    switch (diff) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className={`px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors ${isChecked ? 'bg-green-50' : ''}`}>
      <div className="flex items-center space-x-4">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={handleCheck}
          className="h-5 w-5 text-primary focus:ring-primary border-gray-300 rounded cursor-pointer"
        />
        <span className={`font-medium ${isChecked ? 'line-through text-gray-400' : 'text-gray-700'}`}>
          {problem.title}
        </span>
      </div>

      <div className="flex items-center space-x-6">
        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(problem.difficulty)}`}>
          {problem.difficulty}
        </span>

        <div className="flex space-x-3 text-gray-400">
          {problem.youtubeLink && (
            <a href={problem.youtubeLink} target="_blank" rel="noreferrer" className="hover:text-red-600 transition-colors" title="YouTube Solution">
              <FaYoutube size={20} />
            </a>
          )}
          {problem.articleLink && (
            <a href={problem.articleLink} target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-colors" title="Article">
              <FaFileAlt size={18} />
            </a>
          )}
          {problem.leetCodeLink && (
            <a href={problem.leetCodeLink} target="_blank" rel="noreferrer" className="hover:text-yellow-600 transition-colors" title="Practice">
              <FaCode size={20} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProblemRow;
