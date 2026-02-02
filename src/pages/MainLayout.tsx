import { Outlet } from "react-router-dom";
export default function MainLayout() {
    return (
        <div className="w-200 min-h-screen m-auto bg-background-secondary p-5">
            <Outlet />
        </div>
    );
}
