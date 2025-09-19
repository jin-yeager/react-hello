import { INCREMENT, DECREMENT,CHANGEYH,CHANGECS } from './voActions';

// 초기 상태 (애플리케이션이 시작될 때의 상태)
const initialState = {
    cnt: 0,
    nm: '홍길동'
};

// 리듀서 함수
// 이전 상태(state)와 액션(action)을 받아 새로운 상태를 반환합니다.
const voReducer = (state = initialState, action) => {
    switch (action.type) {
        case INCREMENT:
            return {
                ...state, // 기존 상태를 불변하게 유지 (스프레드 문법 사용)
                cnt: state.cnt + 1,
            };
        case DECREMENT:
            return {
                ...state,
                cnt: state.cnt - 1,
            };
        case CHANGEYH:
            return {
                ...state,
                nm: "영희",
            };
        case CHANGECS:
            return {
                ...state,
                nm: "철수",
            };
        default:
            // 알 수 없는 액션은 현재 상태를 그대로 반환합니다.
            return state;
    }
};

export default voReducer;