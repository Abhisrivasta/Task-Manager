import React, { useState } from "react";

const Search = ({ onSearch, onStatusFilterChange, onPriorityFilterChange }) => {
  const [input, setInput] = useState("");
  const [isCompletedFilter, setIsCompletedFilter] = useState(false);
  const [priorityFilter, setPriorityFilter] = useState('all');

  const handleInputChange = (e) => {
    const searchTerm = e.target.value;
    setInput(searchTerm);
    onSearch(searchTerm); 
  };

  const handleCheckboxSearch = (e) =>{
    const isChecked = e.target.checked; 
    
    setIsCompletedFilter(isChecked)
    onStatusFilterChange(isChecked)
  }

  const handlePriorityChange = (e) => {
    const selectedPriority = e.target.value;
    setPriorityFilter(selectedPriority);
    onPriorityFilterChange(selectedPriority);
  }

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 p-4 border rounded-xl shadow-lg bg-white">
      <input
        type="text"
        placeholder="Search tasks..."
        value={input}
        onChange={handleInputChange}
        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 flex-grow transition duration-150 ease-in-out w-full sm:w-auto"
      />
      
      <select 
        value={priorityFilter} 
        onChange={handlePriorityChange}
        className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150 ease-in-out w-full sm:w-auto"
      >
        <option value="all">All Priorities</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <div className="flex items-center space-x-2 p-2 rounded-lg bg-gray-50 border sm:w-auto w-full justify-center sm:justify-start">
        <input 
          type="checkbox" 
          id="completed-only"
          checked={isCompletedFilter} 
          onChange={handleCheckboxSearch}
          className="w-5 h-5 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
        />
        <label htmlFor="completed-only" className="text-sm font-medium text-gray-700 select-none cursor-pointer">Completed Only</label>
      </div>
    </div>
  );
};


export default Search;
