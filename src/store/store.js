import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';

import userReducer from '../reducers/userReducer';
import rootSaga from './rootSaga';

// Create Saga middleware
const sagaMiddleware = createSagaMiddleware();

// Configure Redux Store
const store = configureStore({
  reducer: {
    users: userReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: false,
      serializableCheck: false,
    }).concat(sagaMiddleware),
});

// Run root Saga
sagaMiddleware.run(rootSaga);

export default store;