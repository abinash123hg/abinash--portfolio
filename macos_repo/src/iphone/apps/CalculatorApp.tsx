import React from 'react';
import { motion } from 'motion/react';
import { sound } from '../utils/audioHaptics';

type Operator = '+' | '−' | '×' | '÷';

const formatValue = (value: number): string => {
  if (!Number.isFinite(value)) return 'Error';
  const rounded = Number.parseFloat(value.toPrecision(12));
  const text = String(rounded);
  if (Math.abs(rounded) >= 1e9 || (Math.abs(rounded) < 1e-6 && rounded !== 0)) {
    return rounded.toExponential(5).replace('e+', 'e');
  }
  return text;
};

const compute = (left: number, right: number, operator: Operator): number => {
  switch (operator) {
    case '+':
      return left + right;
    case '−':
      return left - right;
    case '×':
      return left * right;
    case '÷':
      return right === 0 ? Number.NaN : left / right;
  }
};

export const CalculatorApp: React.FC = () => {
  const [display, setDisplay] = React.useState('0');
  const [previous, setPrevious] = React.useState<number | null>(null);
  const [operator, setOperator] = React.useState<Operator | null>(null);
  const [waitingForOperand, setWaitingForOperand] = React.useState(false);
  const [expression, setExpression] = React.useState('');

  const pressDigit = (digit: string) => {
    sound.tap();
    if (display === 'Error') {
      setDisplay(digit === '.' ? '0.' : digit);
      setWaitingForOperand(false);
      return;
    }
    if (waitingForOperand) {
      setDisplay(digit === '.' ? '0.' : digit);
      setWaitingForOperand(false);
      return;
    }
    if (digit === '.') {
      if (!display.includes('.')) setDisplay(`${display}.`);
      return;
    }
    const next = display === '0' ? digit : `${display}${digit}`;
    if (next.replace('-', '').replace('.', '').length > 10) return;
    setDisplay(next);
  };

  const pressOperator = (nextOperator: Operator) => {
    sound.tap();
    const current = Number(display);
    if (operator && previous !== null && !waitingForOperand) {
      const result = compute(previous, current, operator);
      setPrevious(result);
      setDisplay(formatValue(result));
      setExpression(`${formatValue(result)} ${nextOperator}`);
    } else {
      setPrevious(Number.isFinite(current) ? current : 0);
      setExpression(`${display} ${nextOperator}`);
    }
    setOperator(nextOperator);
    setWaitingForOperand(true);
  };

  const pressEquals = () => {
    sound.tap();
    if (operator === null || previous === null) return;
    const current = Number(display);
    const result = compute(previous, current, operator);
    setExpression(`${formatValue(previous)} ${operator} ${formatValue(current)} =`);
    setDisplay(formatValue(result));
    setPrevious(null);
    setOperator(null);
    setWaitingForOperand(true);
  };

  const clearAll = () => {
    sound.tap();
    setDisplay('0');
    setPrevious(null);
    setOperator(null);
    setWaitingForOperand(false);
    setExpression('');
  };

  const toggleSign = () => {
    sound.tap();
    if (display === '0' || display === 'Error') return;
    setDisplay(display.startsWith('-') ? display.slice(1) : `-${display}`);
  };

  const percent = () => {
    sound.tap();
    const value = Number(display) / 100;
    setDisplay(formatValue(value));
  };

  const topKey = 'bg-[#a5a5a5] text-black';
  const digitKey = 'bg-[#333333] text-white';
  const operatorKey = 'bg-[#ff9f0a] text-white';

  const Key: React.FC<{
    label: React.ReactNode;
    onClick: () => void;
    className?: string;
    span?: boolean;
    testId?: string;
    aria?: string;
  }> = ({ label, onClick, className = '', span = false, testId, aria }) => (
    <motion.button
      type="button"
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 520, damping: 30, mass: 0.6 }}
      onClick={onClick}
      data-testid={testId}
      aria-label={aria}
      className={`${span ? 'col-span-2 pl-7 justify-start' : 'justify-center'} h-[74px] rounded-[38px] flex items-center text-[30px] font-normal ${
        span ? 'aspect-auto' : 'aspect-square'
      } ${className}`}
    >
      {label}
    </motion.button>
  );

  return (
    <div className="flex-1 min-h-0 w-full flex flex-col bg-black text-white px-3 pb-2" data-testid="calculator-app">
      <div className="flex-1 min-h-0 flex flex-col justify-end items-end pr-2 pb-2">
        <div className="h-[18px] text-[13px] text-white/35 tabular-nums truncate max-w-full" data-testid="calc-expression">
          {expression}
        </div>
        <div
          className="text-[76px] leading-none font-extralight tracking-tight tabular-nums truncate max-w-full"
          data-testid="calc-display"
          aria-live="polite"
        >
          {display}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2.5 shrink-0">
        <Key label={display === '0' && !expression ? 'AC' : 'C'} onClick={clearAll} className={topKey} testId="calc-clear" aria="Clear" />
        <Key label="±" onClick={toggleSign} className={topKey} testId="calc-sign" aria="Toggle sign" />
        <Key label="%" onClick={percent} className={topKey} testId="calc-percent" aria="Percent" />
        <Key label="÷" onClick={() => pressOperator('÷')} className={operatorKey} testId="calc-divide" aria="Divide" />

        <Key label="7" onClick={() => pressDigit('7')} className={digitKey} testId="calc-7" />
        <Key label="8" onClick={() => pressDigit('8')} className={digitKey} testId="calc-8" />
        <Key label="9" onClick={() => pressDigit('9')} className={digitKey} testId="calc-9" />
        <Key label="×" onClick={() => pressOperator('×')} className={operatorKey} testId="calc-multiply" aria="Multiply" />

        <Key label="4" onClick={() => pressDigit('4')} className={digitKey} testId="calc-4" />
        <Key label="5" onClick={() => pressDigit('5')} className={digitKey} testId="calc-5" />
        <Key label="6" onClick={() => pressDigit('6')} className={digitKey} testId="calc-6" />
        <Key label="−" onClick={() => pressOperator('−')} className={operatorKey} testId="calc-minus" aria="Subtract" />

        <Key label="1" onClick={() => pressDigit('1')} className={digitKey} testId="calc-1" />
        <Key label="2" onClick={() => pressDigit('2')} className={digitKey} testId="calc-2" />
        <Key label="3" onClick={() => pressDigit('3')} className={digitKey} testId="calc-3" />
        <Key label="+" onClick={() => pressOperator('+')} className={operatorKey} testId="calc-plus" aria="Add" />

        <Key label="0" onClick={() => pressDigit('0')} className={digitKey} span testId="calc-0" />
        <Key label="." onClick={() => pressDigit('.')} className={digitKey} testId="calc-decimal" aria="Decimal" />
        <Key label="=" onClick={pressEquals} className={operatorKey} testId="calc-equals" aria="Equals" />
      </div>
    </div>
  );
};
