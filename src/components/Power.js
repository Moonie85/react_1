import React, { useState } from 'react';
import './Power.css';

function Power() {
    const [base, setBase] = useState('');
    const [exponent, setExponent] = useState('');
    const [result, setResult] = useState(null);

    const calculatePower = () => {
        const b = parseFloat(base);
        const e = parseFloat(exponent);

        if (isNaN(b) || isNaN(e)) {
            setResult('Ошибка ввода');
            return;
        }

        const res = b ** e;
        setResult(res);
    };

    return (
        <div className="math-card">
            <h2>Возведение в степень</h2>
            <p className="description">Вычисляет x<sup>y</sup></p>

            <div className="input-group">
                <input
                    type="number"
                    placeholder="Основание"
                    value={base}
                    onChange={(e) => setBase(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Степень"
                    value={exponent}
                    onChange={(e) => setExponent(e.target.value)}
                />
                <button onClick={calculatePower}>Вычислить</button>
            </div>

            {result !== null && (
                <p className="result-text">
                    Результат: <strong>{result}</strong>
                </p>
            )}
        </div>
    );
}

export default Power;