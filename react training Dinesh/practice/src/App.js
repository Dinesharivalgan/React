import React from 'react'
import './App.css';
import Intropage from './components/Intropage';
// import Zomottocard from './components/Zomottocard';
import UseStateHook from './components/UseStateHook';
import Usestatex from './components/Usestatex';
import PropsComponnet from './components/PropsComponnet';
import DefaultChild from './components/DefaultChild';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Routing from './components/Routing';
import UseLocationHook from './components/UseLocationHook';
import UseParamshook from './components/UseParamshook';
import FormsComp from './components/FormsComp';


function App() {
  return (
    <div className="App">
      {/* <Intropage /> */}
      {/* <UseStateHook /> */}

      {/* <Usestatex /> */}
      {/* <PropsComponnet /> */}
{/* <DefaultChild /> */}

<BrowserRouter>
    <Routes>
      <Route path=''  element={<FormsComp />}></Route>
      <Route path='/usestate'  element={<UseStateHook />}></Route>
      <Route path='/props'  element={<PropsComponnet />}></Route>
            <Route path='/defaultChild'  element={<DefaultChild />}></Route>
        <Route path='/location'  element={<UseLocationHook />}></Route>
        <Route path='/params/:id' element={<UseParamshook />}></Route>
    </Routes>
</BrowserRouter>


    </div>
  );
}

export default App;

//npm i react-router-dom
