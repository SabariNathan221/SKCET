// import React from 'react';

// import './App.css';
// import Button from './components/Button';
// import ToodListManager from './components/ToodListManager';
// import { BrowserRouter,Routes,Route} from 'react-router-dom';
// import Home from './Pages/Home';
// import About from './Pages/About';
// import Weather from './Pages/Weather';

// function App() {
//   return (
//     <div >
      
//       {/* <ToodListManager />
//       <Button /> */}
//       <BrowserRouter>
//          <Routes>
//                <Route path='/' element={<Home />}/>
//                <Route path='/about' element={<About />}/>
//                <Route path='/weather' element={<Weather />}/>
//          </Routes>
//       </BrowserRouter>
//     </div>
//   );
// }

// export default App;

import React from 'react'
import {Provider} from 'react-redux'
import { store } from './Store'


function App() {
  return (
    <div>
      <Provider  store={store}>
        <h1>hello</h1>
      </Provider>
    </div>
  )
}

export default App