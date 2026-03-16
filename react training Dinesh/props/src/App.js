import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import StudentCardParent from './Component/StudentCardParent';
import LeaveForm from './Component/LeaveForm';
import LeaveRow from './Component/LeaveRow';






function App() {
  return (
    <div className="App">
      {/* <StudentCardParent/> */}
     
      <BrowserRouter>

    <Routes>
      <Route path='/Home' element={<LeaveForm/>}></Route>
      <Route path='/leave' element={<LeaveRow/>}></Route>
   
    </Routes>
  
        </BrowserRouter>
    

    </div>
  );
}

export default App;
