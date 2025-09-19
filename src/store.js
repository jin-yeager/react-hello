import { createStore } from 'redux';
import counterReducer from './voReducer';

// 스토어 생성
// createStore(reducer, [preloadedState], [enhancer])
const store = createStore(
  counterReducer,
  // 개발자 도구 (Redux DevTools Extension) 연동을 위한 코드
  // 실제 프로젝트에서는 'redux-devtools-extension' 패키지를 설치하여 사용합니다.
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

export default store;