import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../Rootreducer/index';

const store = configureStore({
    reducer: rootReducer, // Provide the root reducer
});

export default store;
