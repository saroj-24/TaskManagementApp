import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import RootNavigator from './src/core/navigation/RootNavigator';
import { store, persistor } from './src/core/store/store';
import LoadingState from './src/shared/ui/LoadingState';

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingState />} persistor={persistor}>
        <RootNavigator />
      </PersistGate>
    </Provider>
  );
};

export default App;
