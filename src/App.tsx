// src/App.tsx
import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home/Home";
import { Organizations } from "./pages/Organizations/Organizations";
import { Merchants } from "./pages/Merchants/Merchants";
import { Users } from "./pages/Users/Users";
import Login from "./pages/Login/Login";
import AddOrganization from "./pages/Organizations/AddOrganization";
import EditOrganization from "./pages/Organizations/EditOrganization";
import AddMerchant from "./pages/Merchants/AddMerchant";
import EditMerchant from "./pages/Merchants/EditMerchant";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/organizations" element={<Organizations />} />
      <Route path="/organizations/add" element={<AddOrganization />} />
      <Route path="/organizations/:id/edit" element={<EditOrganization />} />
      <Route path="/organizations/:id" element={<EditOrganization />} />

      <Route path="/merchants" element={<Merchants />} />
      <Route path="/merchants/add" element={<AddMerchant />} />
      <Route path="/merchants/:id/edit" element={<EditMerchant />} />
      <Route path="/merchants/:id" element={<EditMerchant />} />
  
      <Route path="/users" element={<Users />} />
    </Routes>
  );
}

export default App;
