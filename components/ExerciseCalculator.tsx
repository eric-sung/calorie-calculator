'use client';

import { useState } from 'react';

const exerciseData = [
  { name: 'Running', mets: 8 },
  { name: 'Cycling', mets: 7.5 },
  { name: 'Swimming', mets: 6 },
  { name: 'Walking', mets: 3.5 },
  { name: 'Weight Training', mets: 6 },
  { name: 'Yoga', mets: 4 },
  { name: 'HIIT', mets: 8.5 },
];

export default function ExerciseCalculator() {
  const [weight, setWeight] = useState<number>(70);
  const [selectedExercise, setSelectedExercise] = useState<string>(exerciseData[0].name);
  const [exerciseMinutes, setExerciseMinutes] = useState<number>(30);
  const [exerciseResult, setExerciseResult] = useState<number | null>(null);

  const calculateExerciseCalories = () => {
    const exercise = exerciseData.find(ex => ex.name === selectedExercise);
    if (!exercise) return;
    
    // Calories = MET * weight in kg * time in hours
    const caloriesBurned = exercise.mets * weight * (exerciseMinutes / 60);
    setExerciseResult(Math.round(caloriesBurned));
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-1">
            Your Weight (kg)
          </label>
          <input
            id="weight"
            type="number"
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value))}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            min="30"
            max="300"
          />
        </div>

        <div>
          <label htmlFor="exercise" className="block text-sm font-medium text-gray-700 mb-1">
            Exercise
          </label>
          <select
            id="exercise"
            value={selectedExercise}
            onChange={(e) => setSelectedExercise(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {exerciseData.map((exercise) => (
              <option key={exercise.name} value={exercise.name}>
                {exercise.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="minutes" className="block text-sm font-medium text-gray-700 mb-1">
            Duration (minutes)
          </label>
          <input
            id="minutes"
            type="number"
            value={exerciseMinutes}
            onChange={(e) => setExerciseMinutes(Number(e.target.value))}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            min="1"
            max="300"
          />
        </div>
      </div>

      <button
        onClick={calculateExerciseCalories}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200"
      >
        Calculate Calories Burned
      </button>

      {exerciseResult !== null && (
        <div className="mt-6 p-4 bg-blue-50 rounded-md">
          <p className="text-lg font-medium text-blue-800">
            You burned approximately <span className="font-bold">{exerciseResult} calories</span> during your workout.
          </p>
        </div>
      )}
    </div>
  );
}
