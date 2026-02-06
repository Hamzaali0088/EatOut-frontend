export default function QuantitySelector({ value, onChange, min = 1 }) {
  const dec = () => {
    if (value <= min) return;
    onChange(value - 1);
  };
  const inc = () => {
    onChange(value + 1);
  };

  return (
    <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-2 py-1 text-sm">
      <button
        type="button"
        onClick={dec}
        className="h-7 w-7 rounded-full text-lg leading-none text-slate-600 hover:bg-slate-100"
      >
        -
      </button>
      <span className="mx-3 min-w-[2rem] text-center font-medium">{value}</span>
      <button
        type="button"
        onClick={inc}
        className="h-7 w-7 rounded-full text-lg leading-none text-slate-600 hover:bg-slate-100"
      >
        +
      </button>
    </div>
  );
}

