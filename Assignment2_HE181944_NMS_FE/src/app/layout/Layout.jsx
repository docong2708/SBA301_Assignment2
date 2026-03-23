import Header from "./Header";
import Sidebar from "./Sidebar";

function Layout({ children }) {
    return (
        <div className="d-flex flex-column min-vh-100">

            <div className="border-bottom shadow-sm z-1">
                <Header />
            </div>

            <div className="d-flex flex-grow-1">

                <div className="d-none d-md-block border-end bg-white" style={{ width: '250px', minWidth: '250px' }}>
                    <Sidebar />
                </div>
                <main className="flex-grow-1 p-4 bg-light">
                    <div className="container-fluid">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}

export default Layout;