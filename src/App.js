import logo from './logo.svg';
import './App.css';
import { PrimeReactProvider } from 'primereact/api';

function App({ Component, pageProps }) {
  return (
    <PrimeReactProvider>
      <Component {...pageProps} />
    </PrimeReactProvider>
  );
}

export default App;
