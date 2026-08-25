import React from 'react';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import MyApp from './App.jsx'



const reactElement = React.createElement(
  'a',
  {href : 'https://google.com', target : '_blank'},
  'click me'
)
createRoot(document.getElementById('root')).render(

    <MyApp/>
)
