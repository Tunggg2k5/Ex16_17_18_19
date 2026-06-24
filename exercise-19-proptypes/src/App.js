import React from 'react';
import animals from './data';
import AnimalCard from './components/AnimalCard';

export default function App() {
  return (
    <div>
      <h1>Animal Information</h1>
      {animals.map((animal) => (
        <AnimalCard key={animal.name} {...animal} />
      ))}
    </div>
  );
}
