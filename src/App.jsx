import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from './pages/Home';
import AddContent from './pages/AddContent';
import ContentDetails from './pages/ContentDetails';
import EditContent from './pages/EditContent';

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <div className="max-w-6xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddContent />} />
          <Route path="/content/:id" element={<ContentDetails />} />
          <Route path="/edit/:id" element={<EditContent />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
