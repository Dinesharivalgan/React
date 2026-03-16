

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import ArrayProps from './ArrayProps';
import CardChildren from './CardChildren';
import Bmi from './Component/Bmi';
import CharacterLimit from './Component/CharacterLimit';
import EmiCalc from './Component/EmiCalc';
// import MultiStepForm from './Component/MultiStepForm';
import SmartCount from './Component/SmartCount';
import ConditionalRendering from './ConditionalRendering';
import DisplayNameProps from './DisplayNameProps';
import ProductDisplay from './ProductDisplay';
import Welcome from './Welcome';
import CharCounter from './Component/CharCounter';
// import HooksPractice from './Component/HooksPractice';
import LightDark from './Component/LightDark';
import NameInput from './Component/NameInput';
import TextBox from './Component/TextBox';
// import UserProfileRoute from './UserProfileRoute';
import UseParams from './UseParms';
// import StudentCard from './Component/StudentCard';
// import Zomatopractice from './Component/Zomatopractice';

function App() {
  return (
    <div className="App">
      {/* <StudentCard/> */}
      {/* <Zomatopractice/> */}
      {/* <HooksPractice/> */}
      {/* <NameInput/> */}
      {/* <LightDark/> */}
      {/* <TextBox/> */}
      {/* <CharCounter/> */}
      {/* <Bmi/> */}
      {/* <EmiCalc/>
    <SmartCount/>
    <CharacterLimit/>
    <MultiStepForm/> */}

      {/* <DisplayNameProps/>
    <Welcome/>
    <ProductDisplay/>
    <ConditionalRendering/> */}
      {/* <ArrayProps/>
    <CardChildren/> */}



      <BrowserRouter>
        <Routes>
          <Route path='/Ben10' element={<CardChildren />}></Route>
          <Route path='/ArrayProps' element={<ArrayProps />}></Route>
          <Route path='/emi' element={<EmiCalc />}></Route>
          <Route path='/TextBox' element={<TextBox />}></Route>
          <Route path='/Bmi' element={<Bmi />}></Route>
          <Route path='/Character' element={<CharacterLimit />}></Route>
          <Route path='/counter' element={<CharCounter />}></Route>
          <Route path='/toggle' element={<LightDark />}></Route>
          <Route path='/Name' element={<NameInput />}></Route>
          <Route path='/counter' element={<SmartCount />}></Route>
          <Route path='/Conditional' element={<ConditionalRendering />}></Route>
          <Route path='/DisplayName' element={<DisplayNameProps />}></Route>
          <Route path='/Product' element={<ProductDisplay />}></Route>
          <Route path='/Welcome' element={<Welcome />}></Route>


          {/* //Useparams the path// */}

          <Route path='/user/:id' element={<UseParams />}></Route>
          <Route path='/product/:productId/:category' element={<UseParams />}></Route>
          <Route path='/form/:step' element={<UseParams />}></Route>
        </Routes>

      </BrowserRouter>
    </div>
  );
}

export default App;
