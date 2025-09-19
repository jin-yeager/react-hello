import axios from 'axios';
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';


function EmpDetail() {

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
        navigate(`/emp_mod.do?e_id=${vo.e_id}`)
    };
    const fn_del = async () => {
        let flag_c = confirm("한번 지워진 데이터는 복구불가합니다.\n삭제하시렵니까?");
        if (!flag_c) {
            return
        }

        let resp = await axios.post('http://localhost:8080/emp_del.ajax', vo);
        let cnt = resp.data.cnt
        if (cnt == 1) {
            alert("정상적으로 삭제되었습니다.");
            navigate(`/emp_list.do`)
        } else {
            alert("삭제도중 문제가 생겼습니다.");
        }
    };
    return (
        <>
            EMP DETAIL 화면
            <table>
                <tbody>
                    <tr>
                        <td>사번</td>
                        <td>
                            {vo.e_id}
                        </td>
                    </tr>
                    <tr>
                        <td>이름</td>
                        <td>
                            {vo.e_name}
                        </td>
                    </tr>
                    <tr>
                        <td>전화</td>
                        <td>
                            {vo.gen}
                        </td>
                    </tr>
                    <tr>
                        <td>이메일</td>
                        <td>
                            {vo.addr}
                        </td>
                    </tr>
                    <tr>
                        <td colSpan={2} pan="2">
                            <input type="button" value="수정" onClick={fn_mod} />
                            <input type="button" value="삭제" onClick={fn_del} />
                        </td>
                    </tr>
                </tbody>
            </table>

        </>
    )
}

export default EmpDetail
