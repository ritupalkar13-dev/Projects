import useStore from '../store/useStore';

function CounterSummary() {
  const count = useStore((state) => state.count);

  return (
    <div className="mt-6 mb-6 text-center text-gray-700">
      <p>Current Count is: <span className="font-bold">{count}</span></p>
    </div>
  );
}

export default CounterSummary;