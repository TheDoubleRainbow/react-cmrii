import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom'

import './index.scss';

import ResultView from './views/ResultView';
import HomeView from './views/HomeView';
import { itemsPack2, itemsPack1, itemsPack3 } from './items';

function App({items}) {  
  items = items || itemsPack1
  return (
    <div className="cmrii">
      <Router>
        <Routes>
          <Route path="/result" element={<ResultView items={items} />} />
          <Route path="*" element={<HomeView items={items} />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
