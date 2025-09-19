// 액션 타입 정의 (오타 방지 및 가독성 향상)
export const INCREMENT = 'INCREMENT';
export const DECREMENT = 'DECREMENT';
export const CHANGEYH = 'CHANGEYH';
export const CHANGECS = 'CHANGECS';

// 액션 생성 함수 (Action Creators)
// 컴포넌트에서 액션을 쉽게 생성하고 dispatch 할 수 있도록 돕습니다.
export const increment = () => ({
  type: INCREMENT,
});

export const decrement = () => ({
  type: DECREMENT,
});

export const changeyh = () => ({
  type: CHANGEYH,
});

export const changecs = () => ({
  type: CHANGECS,
});
