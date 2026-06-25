import useStore from '../store/useStore';

function CounterDisplay() {
  const count = useStore((state) => state.count);
  const user = useStore((state) => state.user);

  return (
    <div className="bg-white w-40 m-auto p-6 rounded-2xl shadow text-center">
      <h2 className="text-xl font-bold mb-2">Hello {user}</h2>
      <p className="text-3xl font-semibold text-blue-600">{count}</p>
    </div>
  );
}

export default CounterDisplay;