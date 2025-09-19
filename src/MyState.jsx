import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'; // 훅 임포트
import { increment, decrement,changeyh,changecs } from './voActions';

function MyState() {
    const vo = useSelector((state) => state);

    // useDispatch: Redux 스토어에 액션을 dispatch(발생)시키는 함수를 가져옵니다.
    const dispatch = useDispatch();


    const myup = () => {
        dispatch(increment())
    }
    const mydw = () => {
        dispatch(decrement())
    }
    const myyh = () => {
        dispatch(changeyh())
    }
    const mycs = () => {
        dispatch(changecs())
    }

    return (
        <>
            {vo.cnt} {vo.nm}
            <button onClick={myup}> UP </button>
            <button onClick={mydw}> DW </button>
            <button onClick={myyh}> 영희 </button>
            <button onClick={mycs}> 철수 </button>

        </>
    )
}

export default MyState
