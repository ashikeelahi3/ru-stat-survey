"use client";

import { useState } from "react";

interface QuestionFormData {
  section: "demographics" | "financial_anxiety" | "pss";
  order_index: number;
  question_en: string;
  question_bn: string;
  options?: string[];
}

export function QuestionForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState<QuestionFormData>({
    section: "demographics",
    order_index: 1,
    question_en: "",
    question_bn: "",
    options: [],
  });
  const [optionInput, setOptionInput] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement API call to create/update question
    console.log("Question data:", formData);
    alert("Question form submission not yet implemented. Questions are currently static.");
    setIsOpen(false);
  };

  const addOption = () => {
    if (optionInput.trim()) {
      setFormData({
        ...formData,
        options: [...(formData.options || []), optionInput.trim()],
      });
      setOptionInput("");
    }
  };

  const removeOption = (index: number) => {
    setFormData({
      ...formData,
      options: formData.options?.filter((_, i) => i !== index),
    });
  };

  if (!isOpen) {
    return (
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-2">Question Management</h3>
        <p className="text-sm text-gray-400 mb-4">
          Questions are currently managed statically in the codebase. This form is for future dynamic question management.
        </p>
        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-medium rounded-md transition-colors shadow-lg"
        >
          Create New Question
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-white">Create New Question</h3>
        <button
          onClick={() => setIsOpen(false)}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Section
          </label>
          <select
            value={formData.section}
            onChange={(e) =>
              setFormData({ ...formData, section: e.target.value as QuestionFormData["section"] })
            }
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
          >
            <option value="demographics">Demographics</option>
            <option value="financial_anxiety">Financial Anxiety (Adapted FAS)</option>
            <option value="pss">Perceived Stress (PSS-10)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Order Index
          </label>
          <input
            type="number"
            value={formData.order_index}
            onChange={(e) =>
              setFormData({ ...formData, order_index: parseInt(e.target.value) })
            }
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
            min="1"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Question (English)
          </label>
          <textarea
            value={formData.question_en}
            onChange={(e) => setFormData({ ...formData, question_en: e.target.value })}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
            rows={3}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Question (Bengali)
          </label>
          <textarea
            value={formData.question_bn}
            onChange={(e) => setFormData({ ...formData, question_bn: e.target.value })}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
            rows={3}
          />
        </div>

        {formData.section === "demographics" && (
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Options (for demographics only)
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={optionInput}
                onChange={(e) => setOptionInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addOption())}
                placeholder="Enter option and press Enter"
                className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              />
              <button
                type="button"
                onClick={addOption}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-500 text-white rounded-md transition-colors"
              >
                Add
              </button>
            </div>
            <div className="space-y-2">
              {formData.options?.map((option, index) => (
                <div key={index} className="flex items-center gap-2 bg-gray-700 px-3 py-2 rounded-md">
                  <span className="flex-1 text-white text-sm">{option}</span>
                  <button
                    type="button"
                    onClick={() => removeOption(index)}
                    className="text-red-400 hover:text-red-300 transition-colors"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="flex-1 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-medium rounded-md transition-colors shadow-lg"
          >
            Create Question
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 font-medium rounded-md transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
