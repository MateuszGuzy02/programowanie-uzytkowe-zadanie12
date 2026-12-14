import { useState } from 'react';
import AppActionButton from './AppActionButton';
import AppCalculationHistory from './AppCalculationHistory';


const operations = {
  '+': (x, y) => x + y,
  '-': (x, y) => x - y,
  '*': (x, y) => x * y,
  '/': (x, y) => x / y,
};

export default function AppCalculator() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState('');
  const [history, setHistory] = useState([]);
  
  const isIncomplete = a === '' || b === '';

  const calculate = (symbol) => {
    if (symbol === '/' && Number(b) === 0) {
      setResult('Nie można dzielić przez 0');
      return;
    }
    const value = operations[symbol](Number(a), Number(b));
    setResult(value);
    setHistory([...history, { id: history.length, a, b, symbol, result: value }]);
  };

  
  const restore = (index) => {
    const item = history[index];
    setA(item.a);
    setB(item.b);
    setResult(item.result);
    setHistory(history.slice(0, index + 1));
  };

  let comparison = '';
  if (a !== '' && b !== '') {
    const x = Number(a);
    const y = Number(b);
    if (x > y) comparison = 'Liczba A jest większa od liczby B';
    else if (x < y) comparison = 'Liczba A jest mniejsza od liczby B';
    else comparison = 'Liczba A jest równa liczbie B';
  }

  return (
    <div>
      <label>
        A: <input type="number" value={a} onChange={(e) => setA(e.target.value)} />
      </label>
      <label>
        B: <input type="number" value={b} onChange={(e) => setB(e.target.value)} />
      </label>
      <label>
        Wynik: <input type="text" readOnly size={40} value={result} />
      </label>
      <label>
        Porównanie: <input type="text" readOnly size={40} value={comparison} />
      </label>
      <div>
        {Object.keys(operations).map((symbol) => (
            <AppActionButton
            key={symbol}
            label={symbol}
            onClick={() => calculate(symbol)}
            disabled={isIncomplete}
          />
        ))}
      </div>
      <AppCalculationHistory history={history} onRestore={restore} />
    </div>
  );
}
