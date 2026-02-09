
import Sidebar from "./Sidebar";

function Layout({ user, setUser, children }) {
  return (
    <div className="d-flex">
      <Sidebar user={user} setUser={setUser} />

      <div className="content-area p-4">
        {children}
      </div>
    </div>
  );
}

export default Layout;
