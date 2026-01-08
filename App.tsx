import React from 'react'

import { PersistGate } from 'redux-persist/integration/react'
import { Provider } from 'react-redux'
import AppNavigation from './src/navigation/AppNavigation'
// import configureStore from './src/redux/store'
import { persistor, store } from './src/redux/store'

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor} />
      <AppNavigation />
    </Provider>
  )
}
export default App  