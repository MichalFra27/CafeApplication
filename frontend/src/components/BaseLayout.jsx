import { Outlet } from "react-router-dom";

function BaseLayout() {
  return (
    <>
      <header>Cafe Menu</header>
      <Outlet />
    </>
  );
}

export default BaseLayout;