import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './components/Home/Home';
import CategoriesPage from './components/CategoriesPage/CategoriesPage'; // 3 كاتيجوريات
import Explore from './components/Explore/Explore'; // 7 كاتيجوريات

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={
              <>
                <Home />
                <CategoriesPage /> {/* هنا 3 كاتيجوريات في الهوم */}
              </>
            } />
            <Route path="/explore" element={<Explore />} /> {/* هنا 7 كاتيجوريات في الإكسبلور */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;