import { Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthContextProvider } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";
import Account from "./pages/Account";
import Details from './pages/Details'
import PersonDetails from "./pages/PersonDetails";
import Home from "./pages/Home";
import LogIn from "./pages/LogIn";
import SignUp from "./pages/SignUp";
import Search from "./pages/Search";
import Browse from "./pages/Browse";
import Explore from "./pages/Explore";
import Video from "./pages/Video";


function App() {
  return (
    <>
      <AuthContextProvider>
        <LanguageProvider>
          <NavBar />
          <main id="main" tabIndex={-1}>
            <Routes>
            <Route exact path='/' element={<Home />} />
            <Route path='/login' element={<LogIn />} />
            <Route path='/search' element={<Search />} />
            <Route path='/browse' element={<Browse />} />
            <Route path='/explore' element={<Explore />} />
            <Route path='/signup' element={<SignUp />} />
            <Route path='/account' element={<ProtectedRoute> <Account /></ProtectedRoute>} />
            <Route path='/details/:id' element={<Details type='movie' />} />
            <Route path='/details/tv/:id' element={<Details type='tv' />} />
            <Route path='/person/:id' element={<PersonDetails />} />
            <Route path='/details/video' element={<Video />} />
            </Routes>
          </main>
        </LanguageProvider>
      </AuthContextProvider>
    </>
  );
}

export default App;
