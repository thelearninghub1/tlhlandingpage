import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './Components/Landing/LandingPage';
import ThankYou from './Components/Landing/ThankYou';

const App = () => {

  return (
    <Router>
      <Routes>
        <Route path='/' element={<LandingPage/>} />
        <Route path='/thankyou' element={<ThankYou/>} />
      </Routes>
    </Router>
  );
}

export default App;