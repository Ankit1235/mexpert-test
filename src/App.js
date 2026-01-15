import logo from './logo.svg';
import './App.css';
import HomePage from './pages/HomePage/HomePage';
import { Routes, BrowserRouter, Route } from 'react-router-dom'
import StoryPage from './pages/story/StoryPage';

function App() {
  return (
    <div className="App">

      <BrowserRouter>
        <Routes>
          
          <Route path={'/pages/HomePage'} element={<HomePage />} />
          <Route path={'/pages/story'} element={<StoryPage />} />

      </Routes>


      </BrowserRouter>

    

    </div>
  );
}

export default App;
