import axios from 'axios';
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';


function EmpMod() {
    const navigate = useNavigate();

    let [vo, setVo] = useState({ 'e_id': '1', 'e_name': '1', 'gen': '1', 'addr': '1' })

    useEffect(() => {
        const fn_vo = async () => {
            const urlParams = new URLSearchParams(window.location.search);
            const pe_id = urlParams.get("e_id");

            let resp = await axios.get("http://localhost:8080/emp_detail.ajax", {
                params: {
                    e_id: pe_id,
                },
            });
            console.log(resp);
            setVo(resp.data.vo)
        };
        fn_vo();
    }, []);

    const fn_mod = async () => {
        let resp = await axios.post('http://localhost:8080/emp_mod.ajax', vo);
        let cnt = resp.data.cnt
        if (cnt == 1) {
            alert("정상적으로 수정되었습니다.");
            navigate(`/emp_list.do`)
        } else {
            alert("수정도중 문제가 생겼습니다.");
        }
    };

    return (
        <>
            EMP MOD 화면
            <table>
                <tbody>
                    <tr>
                        <td>사번</td>
                        <td>
                            <input type="text" value={vo.e_id} onChange={(e) => {
                                setVo({ ...vo, ['e_id']: e.target.value })
                            }} />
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
                            <input type="button" value="저장" onClick={fn_mod} />
                        </td>
                    </tr>
                </tbody>
            </table>
        </>
    )
}

export default EmpMod
