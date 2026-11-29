import React, { useState } from 'react';
import './Fibonacci.css';

function Fibonacci() {
    const [number, setNumber] = useState('');
    const [result, setResult] = useState(null);

    const calculateFibonacci = () => {
        const n = parseInt(number);

        if (isNaN(n) || n < 0) {
            setResult('Введите целое неотрицательное число!');
            return;
        }

        if (n === 0) return setResult('0');
        if (n === 1) return setResult('0, 1');

        const sequence = new Array(0, 1);

        for (let i = 2; i <= n; i++) {
            const next = sequence[i - 1] + sequence[i - 2];
            sequence.push(next);
        }

        setResult(sequence.join(', '));
    };

    return (
        <div className="math-card">
            <h2>Число Фибоначчи</h2>
            <p className="description">Последовательность Фибоначчи до n-ного числа</p>

            <div className="input-group">
                <input
                    type="number"
                    min="0"
                    placeholder="Номер числа"
                    value={number}
                    onChange={(e) => setNumber(e.target.value)}
                />
                <button onClick={calculateFibonacci}>Вычислить</button>
            </div>

            {result !== null && (
                <p className="result-text">
                    Результат: <strong>{result}</strong>
                </p>
            )}
        </div>
    );
}

export default Fibonacci;