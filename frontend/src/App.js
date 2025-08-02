import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Loader from './components/Loader';
import PageRouter from './components/PageRouter';

function App() {
  const [showLoader, setShowLoader] = useState(true);

  const handleLoaderComplete = () => {
    setShowLoader(false);
  };

  return (
    <div className="App">
      <AnimatePresence mode="wait">
        {showLoader && <Loader onComplete={handleLoaderComplete} />}
      </AnimatePresence>
      
      {!showLoader && <PageRouter />}
    </div>
  );
}

export default App;
