import axios from 'axios';
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';


function EmpAdd() {
    const navigate = useNavigate();
    let [vo, setVo] = useState({ 'e_id': '.', 'e_name': '.', 'gen': '.', 'addr': '.' })

    const fn_add = async () => {
        let resp = await axios.post('http://localhost:8080/emp_add.ajax', vo);
        let cnt = resp.data.cnt
        if (cnt == 1) {
            alert("정상적으로 추가되었습니다.");
            navigate(`/emp_list.do`)
        } else {
            alert("추가도중 문제가 생겼습니다.");
        }
    }


    return (
        <>
            EMP ADD 화면
            <table>
                <tbody>
                    <tr>
                        <td>사번</td>
                        <td>
                            자동추가
                        </td>
                    </tr>
                    <tr>
                        <td>이름</td>
                        <td>
                            <input type="text" value={vo.e_name} onChange={(e) => {
                                setVo({ ...vo, ['e_name']: e.target.value })
                            }} />
                        </td>
                    </tr>
                    <tr>
                        <td>전화</td>
                        <td>
                            <input type="text" value={vo.gen} onChange={(e) => {
                                setVo({ ...vo, ['gen']: e.target.value })
                            }} />
                        </td>
                    </tr>
                    <tr>
                        <td>이메일</td>
                        <td>
                            <input type="text" value={vo.addr} onChange={(e) => {
                                setVo({ ...vo, ['addr']: e.target.value })
                            }} />
                        </td>
                    </tr>
                    <tr>
                        <td colSpan={2} pan="2">
                            <input type="button" value="저장" onClick={fn_add} />
                        </td>
                    </tr>
                </tbody>
            </table>
        </>
    )
}

export default EmpAdd
