import { useState } from 'react'

import './App.css'
import StateManagement from './Component/StateManagement/StateManagement';
import InputCollector from './Component/InputCollector';
import UseReducer from './Component/StateManagement/UseReducer';
import ReducerUse from './Component/StateManagement/ReducerUse';
import TestReducer from './Component/StateManagement/TestReducer';
import AppSelect from './Component/StateManagement/AppSelect';

const App = ()=>{
  return(
      <>
        {/* <StateManagement /> */}

        {/* <InputCollector /> */}

        {/* <UseReducer /> */}

        {/* <ReducerUse /> */}

        {/* <TestReducer /> */}

        <AppSelect />
      </>
  )
};

export default App;
