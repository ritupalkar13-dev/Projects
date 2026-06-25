import { useState } from 'react'
import CounterDisplay from './components/CounterDisplay';
import CounterControls from './components/Controls';
import CounterSummary from './components/Counter';

function App() {

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md items-center  justify-center rounded-xl shadow-md bg-gray-100">

        <h1 className="text-2xl font-bold mb-6">Zustand Global State Demo</h1>
        <CounterDisplay />
        <CounterControls />
        <CounterSummary />
      </div>
    </div>
  );
}

export default App
