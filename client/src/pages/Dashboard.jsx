import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import TopicAccordion from '../components/TopicAccordion';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, loading } = useContext(AuthContext);
  const [problems, setProblems] = useState([]);
  const [groupedProblems, setGroupedProblems] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/problems`);
        setProblems(res.data);

        // Group by topic
        const groups = res.data.reduce((acc, problem) => {
          if (!acc[problem.topic]) acc[problem.topic] = [];
          acc[problem.topic].push(problem);
          return acc;
        }, {});
        setGroupedProblems(groups);
      } catch (err) {
        console.error(err);
      }
    };

    if (user && problems.length === 0) {
      fetchProblems();
    }
  }, [user, problems.length]);

  if (loading || !user) return <div className="text-center mt-10">Loading...</div>;

  const totalProblems = problems.length;
  const completedCount = problems.filter(p => user.completedProblems?.includes(p._id)).length;
  const progressPercentage = totalProblems === 0 ? 0 : Math.round((completedCount / totalProblems) * 100);

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="mb-8 bg-white p-6 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-2">My Progress</h1>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-primary h-4 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(progressPercentage, 100)}%` }}
          ></div>
        </div>
        <div className="mt-2 text-right text-sm text-gray-600">
          {completedCount} / {totalProblems} Completed ({progressPercentage}%)
        </div>
      </div>

      <div className="space-y-4">
        {Object.keys(groupedProblems).map(topic => (
          <TopicAccordion key={topic} topic={topic} problems={groupedProblems[topic]} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
