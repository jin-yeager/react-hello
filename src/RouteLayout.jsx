import { Outlet, Link } from "react-router-dom"

function RouteLayout() {

    return (
        <>
            <Link to="/">Home</Link>
            <Link to="/about">ABOUT</Link>
            <Link to="/emp_list.do">사원관리</Link>
            <br />
            <Outlet />
        </>
    )
}

export default RouteLayout
