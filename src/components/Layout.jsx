import { Outlet, useLocation } from "react-router-dom"
import BackBtn from "./BackBtn"
import CloudsBackground from "./CloudsBackground"

const Layout = () => {
  const location = useLocation()
  const hideBackBtn = location.pathname === "/"

  return (
    <>
      <CloudsBackground />
      {!hideBackBtn && <BackBtn />}
      <Outlet />
    </>
  )
}

export default Layout
