
import './App.css';
import Body from './components/Body';
import { aapStore } from './utils/aapStore';
import { Provider } from 'react-redux';
function App() {
  return <Provider store={aapStore}><Body/></Provider> 
}

export default App;
