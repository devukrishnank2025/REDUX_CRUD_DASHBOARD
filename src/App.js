import { Provider } from "react-redux";
import Footer from "./components/Footer";
import Header from "./components/Header";
import NewForm from "./components/NewForm";
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Store from "./Redux/Store/Store";
import Read from "./components/Read";
import EditUpdate from "./components/EditUpdate";
function App() {
  return (
    <div className="App">
      <Provider store={Store}>
        <BrowserRouter>
          <Header />
            <Routes>
              <Route path="/" element={<NewForm />} />
              <Route path="/read" element={<Read />} />
              <Route path="/edit/:id" element={<EditUpdate />} />
            </Routes>
          <Footer />
        </BrowserRouter>
      </Provider>
    </div>
  );
}

export default App;
