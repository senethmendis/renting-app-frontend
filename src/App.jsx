import { Route, Routes } from "react-router-dom";
import {
  AboutPage,
  ContactPage,
  HomePage,
  RentingPage,
  EditRentingPage,
  AddRentingPage,
} from "./pages";
import RootLayout from "./layout/RootLayout";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/renting" element={<RentingPage />} />
        <Route path="/renting/edit/:id" element={<EditRentingPage />} />
        <Route path="/renting/add/" element={<AddRentingPage />} />
      </Route>
    </Routes>
  );
};

export default App;
