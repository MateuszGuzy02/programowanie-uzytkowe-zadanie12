import { useState } from 'react';
import './App.css';
import AppCalculator from './AppCalculator';
import AppHeader from './AppHeader';

export default function App() {
  const [fontSize, setFontSize] = useState(18);

  return (
    <div style={{ fontSize }}>
      <AppHeader onFontSizeChange={setFontSize} />
      <AppCalculator />
    </div>
  );
}
