import {useState, useEffect} from "react"
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import MenuPage from "./pages/MenuPage"
import BaseLayout from "./components/BaseLayout"

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<BaseLayout />}>
        <Route path="/" element={<MenuPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;