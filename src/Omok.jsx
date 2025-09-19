import { useEffect, useRef, useState } from 'react'
import "./Omok.css"



function Omok() {

    const [flag_bw, setFlagBw] = useState(true);
    const [flag_end, setFlagEnd] = useState(false);


    const [arr2D, setArr2D] = useState([
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],

        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],

        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],

        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    ])

    useEffect(() => {
        console.log('LIFE01 mount');
    }, []);

    const myclick = (e) => {
        if (flag_end) {
            return;
        }
        let str_ij = e.target.alt;
        let arr_ij = str_ij.split(",");
        let i = parseInt(arr_ij[0]);
        let j = parseInt(arr_ij[1]);

        let _arr2D = [...arr2D];

        console.log(_arr2D);

        if (arr2D[i][j] > 0) {
            return;
        }

        let stone = -1;
        if (flag_bw) {
            _arr2D[i][j] = 1;
            setArr2D(_arr2D)
            stone = 1;
        } else {
            _arr2D[i][j] = 2;
            setArr2D(_arr2D)
            stone = 2;
        }

        let up = getUP(i, j, stone);
        let dw = getDW(i, j, stone);
        let ri = getRI(i, j, stone);
        let le = getLE(i, j, stone);

        let ur = getUR(i, j, stone);
        let ul = getUL(i, j, stone);
        let dr = getDR(i, j, stone);
        let dl = getDL(i, j, stone);

        let d1 = dl + ur + 1;
        let d2 = le + ri + 1;
        let d3 = dr + ul + 1;
        let d4 = up + dw + 1;

        if (d1 == 5 || d2 == 5 || d3 == 5 || d4 == 5) {
            if (flag_bw) {
                setTimeout("alert('흑돌승리')");
            } else {
                setTimeout("alert('백돌승리')");
            }
            flag_end = true;

        }

        setFlagBw(!flag_bw);

    }


    function getUP(i, j, stone) {
        var ret = 0;
        try {
            while (true) {
                i--;
                if (arr2D[i][j] == stone) {
                    ret++;
                } else {
                    return ret;
                }
            }
        } catch (error) {
            return ret;
        }
    }
    function getDW(i, j, stone) {
        var ret = 0;
        try {
            while (true) {
                i++;
                if (arr2D[i][j] == stone) {
                    ret++;
                } else {
                    return ret;
                }
            }
        } catch (error) {
            return ret;
        }
    }
    function getRI(i, j, stone) {
        var ret = 0;
        try {
            while (true) {
                j++;
                if (arr2D[i][j] == stone) {
                    ret++;
                } else {
                    return ret;
                }
            }
        } catch (error) {
            return ret;
        }
    }
    function getLE(i, j, stone) {
        var ret = 0;
        try {
            while (true) {
                j--;
                if (arr2D[i][j] == stone) {
                    ret++;
                } else {
                    return ret;
                }
            }
        } catch (error) {
            return ret;
        }
    }


    function getUR(i, j, stone) {
        var ret = 0;
        try {
            while (true) {
                i--;
                j++;
                if (arr2D[i][j] == stone) {
                    ret++;
                } else {
                    return ret;
                }
            }
        } catch (error) {
            return ret;
        }
    }
    function getUL(i, j, stone) {
        var ret = 0;
        try {
            while (true) {
                i--;
                j--;
                if (arr2D[i][j] == stone) {
                    ret++;
                } else {
                    return ret;
                }
            }
        } catch (error) {
            return ret;
        }
    }
    function getDR(i, j, stone) {
        var ret = 0;
        try {
            while (true) {
                i++;
                j++;
                if (arr2D[i][j] == stone) {
                    ret++;
                } else {
                    return ret;
                }
            }
        } catch (error) {
            return ret;
        }
    }
    function getDL(i, j, stone) {
        var ret = 0;
        try {
            while (true) {
                i++;
                j--;
                if (arr2D[i][j] == stone) {
                    ret++;
                } else {
                    return ret;
                }
            }
        } catch (error) {
            return ret;
        }
    }

    function fn_reset() {
        let _arr2D = [...arr2D]
        for (var i = 0; i < 19; i++) {
            for (var j = 0; j < 19; j++) {
                _arr2D[i][j] = 0;
            }
        }
        setArr2D(_arr2D);
        setFlagBw(true)
        setFlagEnd(false)
    }

    return (
        <>
            오목<br />
            <button onClick={fn_reset}>리셋</button>
            <table>

                <tbody>

                    {arr2D.map((r, ri) => (
                        <tr key={`row-${ri}`}>
                            {r.map((c, ci) => (
                                <td key={`cell-${ri}-${ci}`}><img src={arr2D[ri][ci] + '.png'} alt={`${ri},${ci}`} onClick={myclick} /></td>
                            ))}
                        </tr>
                    ))}

                </tbody>

            </table>

        </>
    )
}

export default Omok
