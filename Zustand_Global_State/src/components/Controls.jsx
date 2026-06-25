import useStore from '../store/useStore';

function CounterControls() {
  const { increment, decrement, reset } = useStore();

  return (
    <div className="flex gap-4 mt-4 justify-center">
      <button onClick={increment} className="bg-green-500 text-white text-3xl px-4 py-2 rounded-lg">+</button>
      <button onClick={decrement} className="bg-red-500 text-white text-3xl px-4 py-2 rounded-lg">-</button>
      <button onClick={reset} className="bg-gray-500 text-white p-2 rounded-lg">Reset</button>
    </div>
  );
}

export default CounterControls;