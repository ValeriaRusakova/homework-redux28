import React from 'react'
import ReactDom from 'react-dom/client'
import {Provider} from 'react-redux'
import {store} from './store/store.ts'
import App from './App.tsx'

ReactDom.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
)