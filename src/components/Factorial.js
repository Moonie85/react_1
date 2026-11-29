import { useState } from 'react';
import './Factorial.css';
function Factorial() {
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const calculateFactorial = () => {
    const n = Number(inputValue);

    if (isNaN(n) || n < 0 || !Number.isInteger(n)) {
      setError('Введите целое неотрицательное число');
      setResult(null);
      return;
    }

    setError('');
    let factorial = 1;
    for (let i = 1; i <= n; i++) {
      factorial *= i;
    }
    
    setResult(factorial);
  };

  return (
    <div className="widget factorial-widget">
          <h2>Факториал (n!)</h2>
          <p className="description">Произведение всех натуральных чисел от 1 до n включительно</p>
      <input 
        type="number" 
        value={inputValue} 
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Введите число"
        min="0"
      />
      <button onClick={calculateFactorial}>
        Вычислить
      </button>
      
      {error && <div className="error">{error}</div>}
      {result !== null && (
        <div className="result">
          <strong>Результат:</strong> {result}
        </div>
      )}
    </div>
  );
}

export default Factorial;