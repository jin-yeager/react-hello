import { useEffect, useState } from 'react'
import "./Emp.css"
import axios from 'axios'
import { useNavigate } from 'react-router-dom';


function EmpList() {

    const navigate = useNavigate();

    let [list, setList] = useState([
        { 'e_id': '1', 'e_name': '1', 'gen': '1', 'addr': '1' },
    ])

    useEffect(() => {
        const fn_list = async () => {
            let resp = await axios.get("http://localhost:8080/emp_list.ajax");
            setList(resp.data.list)
        };
        fn_list();
    }, []);


    const fn_one = async (e) => {
        let e_id = e.target.dataset.e_id;
        console.log(e_id)
        navigate(`/emp_detail.do?e_id=${e_id}`);
    }

    const fn_add = async (e) => {
        navigate(`/emp_add.do`)
    }

    return (
        <>
            EMP LIST 화면
            <table>
                <thead>
                    <tr>
                        <td>사번</td>
                        <td>이름</td>
                        <td>성별</td>
                        <td>주소</td>
                    </tr>
                </thead>
                <tbody>
                    {list.map((vo, index) => (
                        <tr key={index}>
                            <td><a onClick={fn_one} data-e_id={vo.e_id}>{vo.e_id}</a></td>
                            <td>{vo.e_name}</td>
                            <td>{vo.gen}</td>
                            <td>{vo.addr}</td>
                        </tr>

                    ))}

                </tbody>
            </table>
            <input type="button" value="추가" onClick={fn_add} />
        </>
    )
}

export default EmpList
