import { BrowserRouter, Link, Route, Routes } from "react-router-dom"
import RouteAbout from "./RouteAbout"
import RouteHome from "./RouteHome"
import RouteLayout from "./RouteLayout"
import EmpList from "./EmpList"
import EmpDetail from "./EmpDetail"
import EmpAdd from "./EmpAdd"
import EmpMod from "./EmpMod"

function App() {


    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<RouteLayout />}>
                        <Route index element={<RouteHome />} />
                        <Route path="/about" element={<RouteAbout />} />
                        <Route path="/emp_list.do" element={<EmpList />} />
                        <Route path="/emp_detail.do" element={<EmpDetail />} />
                        <Route path="/emp_add.do" element={<EmpAdd />} />
                        <Route path="/emp_mod.do" element={<EmpMod />} />
                    </Route>

                </Routes>
            </BrowserRouter>
        </>


    )
}

export default App

