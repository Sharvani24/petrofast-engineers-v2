import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Main Pages
import Home from './pages/Home';
import About from './pages/About'; 
import Contact from './pages/Contact'; 
import Certificate from './pages/Certificate';

// --- PRODUCT IMPORTS ---
import ProductPage from './pages/Product/ProductPage'; 
import Bolts from './pages/Product/Bolts';

// Product Specific Pages - Ensure these files exist in your /pages/Product/ folder!
import HexNutsPage from './pages/Product/HexNutsPage';
import WashersPage from './pages/Product/WashersPage';
import StudsPage from './pages/Product/StudsPage';
import ThreadedRodsPage from './pages/Product/ThreadedRodsPage';
import RoundedBarsPage from './pages/Product/RoundedBarsPage';
import ClampsPage from './pages/Product/ClampsPage';
import LiftingProductsPage from './pages/Product/LiftingProductsPage';
import CivilConstructionPage from './pages/Product/CivilConstructionPage';
import PetrochemicalPage from './pages/Product/PetrochemicalPage';
import RoadCrashBarrierPage from './pages/Product/RoadCrashBarrierPage';
import TradingProductsPage from './pages/Product/TradingProductsPage';

function App() {
  const [activeTab, setActiveTab] = useState('Home');

  const renderProductPage = () => {
    switch (activeTab) {
      case 'Home': return <Home />;
      case 'About': return <About />;
      case 'Contact Us': return <Contact />;
      case 'Certifications': return <Certificate />;
      
      case 'Product Range': 
        return <ProductPage category="all" />;
      
      case 'Bolts':
        return <Bolts />;

      case 'Nuts':
      case 'Hex Nuts': return <HexNutsPage />;

      case 'Washers': return <WashersPage />;

      case 'Studs': return <StudsPage />;

      // --- MAPPING SPECIFIC IMPORTS TO CASES ---
      case 'Threaded Rods/Bolts':
        return <ThreadedRodsPage />;
      
      case 'Rounded Bars/Rods':
        return <RoundedBarsPage />;

      case 'Clamps':
        return <ClampsPage />;

      case 'Lifting Products':
        return <LiftingProductsPage />;

      case 'Civil Constructions Fasteners':
        return <CivilConstructionPage />;

      case 'Petrochemical/ Pipelines':
        // Note: Check if there is a space after the slash in your Navbar label
        return <PetrochemicalPage />;

      case 'Road Crash Barrier Fasteners':
        return <RoadCrashBarrierPage />;

      case 'Trading Products':
        return <TradingProductsPage />;

      default:
        return (
          <div className="flex items-center justify-center h-[50vh] text-2xl font-bold text-gray-400">
            {activeTab} Content Coming Soon...
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-hidden w-full">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-grow">
        {renderProductPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;