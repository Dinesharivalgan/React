import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import FormOne from './Component.jsx/FormOne';
import FormValidation from './Component.jsx/FormValidation';
import LoginForm from './Component.jsx/LoginForm';
import Multiple from './Component.jsx/Multiple';

import StudentForm from './Component.jsx/StudentForm';
import StudentManagement from './Component.jsx/StudentManagement';
import UserAddDelete from './Component.jsx/UserAddDelete';
import ProductFilterParent from './Component.jsx/ProductFilterParent';
import UseEffecthook from './Component.jsx/UseEffecthook';
import StopWatch from './Component.jsx/StopWatch';
import StonePaper from './Component.jsx/StonePaper';
import UseEffectAPI from './Component.jsx/UseEffectAPI';
import ApiTaskOne from './Component.jsx/ApiTaskOne';
import ApiTaskTwo from './Component.jsx/ApiTaskTwo';
import ApiTaskThree from './Component.jsx/ApiTaskThree';
import FormBook from './Component.jsx/FormBook';
import ApiTaskData from './Component.jsx/ApiTaskData';
import StudentRec from './Component.jsx/StudentRec';
import StudentUpdata from './Component.jsx/StudentUpdata';
import StudentMarkdAdd from './Component.jsx/StudentMarkdAdd';
import Signup from './Component.jsx/Signup';
import Loginup from './Component.jsx/Loginup';
import UseContextHook from './Component.jsx/UseContextHook';
import UseContextTheme from './Component.jsx/UseContextTheme';
import SigninWithGoogle from './Component.jsx/firebase/SigninWithGoogle';
import UseReducerHook from './Component.jsx/UseReducerHook';

function App() {
  return (
    <div className="App">
      {/* <FormOne/> */}
      {/* <LoginForm/> */}
      {/* <Multiple/> */}
      {/* <StudentManagement/> */}
      {/* <FormValidation /> */}
      {/* <UserAddDelete/> */}
      {/* <StudentForm/> */}

      {/* <ProductFilterParent/>  */}
      {/* <UseEffecthook /> */}
      {/* <StopWatch/> */}
      {/* <StonePaper/> */}
      {/* <UseEffectAPI /> */}
      {/* <ApiTaskOne/> */}
      {/* <ApiTaskTwo/> */}
      {/* <ApiTaskThree /> */}
      {/* <FormBook/> */}
      {/* <ApiTaskData/> */}
      {/* <StudentRec/> */}
      {/* <StudentUpdata/> */}
      {/* <StudentMarkdAdd/> */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Signup />} />
          <Route path="/login" element={<Loginup />} />
          <Route path="/products" element={<ApiTaskTwo />} />
          <Route path='record' element={<StudentRec />}></Route>
          <Route path='marks/:id' element={<StudentMarkdAdd />}></Route>
          <Route path='Update' element={<StudentUpdata />}></Route>
          <Route path='Book' element={<ApiTaskData />}></Route>
          <Route path='data' element={<ApiTaskOne />}></Route>
          <Route path='book/:design' element={<ApiTaskThree />}></Route>
          <Route path='/useContext' element={<UseContextHook />}></Route>
          <Route path='theme' element={<UseContextTheme />}></Route>
          <Route path='google' element={<SigninWithGoogle />}></Route>
            <Route path='/reducer' element={<UseReducerHook />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
