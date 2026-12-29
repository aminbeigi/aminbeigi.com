import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './AppRoutes';

function printCoolMessageToConsole(): void {
  const msg = '%c Hello 🕵️! Welcome to my site';
  const styles = [
    'font-size: 12px',
    'font-family: monospace',
    'background: white',
    'display: inline-block',
    'color: black',
    'padding: 8px 19px',
    'border: 1px dashed;',
  ].join(';');
  console.log(msg, styles);
}

printCoolMessageToConsole();

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
