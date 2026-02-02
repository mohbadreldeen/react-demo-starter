import "./styles/index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "@/pages/Home";
import MainLayout from "@/pages/MainLayout";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<HomePage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
