import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import PcMaticSupport from './pages/PcMaticSupport';
import AiChatSupport from './pages/AiChatSupport';
import AiChatbot from './pages/PC Matic Experts';
import Plans from './pages/Plans';
import Support from './pages/Support';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Login from './pages/Login';      // 👈 New Import
import Signup from './pages/Signup';    // 👈 New Import

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pc-matic-support" element={<PcMaticSupport />} />
            <Route path="/ai-chat-support" element={<AiChatSupport />} />
            <Route path="/ai-chatbot" element={<AiChatbot />} />
            <Route path="/plans" element={<Plans />} />
            <Route path="/support" element={<Support />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />        {/* 👈 New Route */}
            <Route path="/signup" element={<Signup />} />      {/* 👈 New Route */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;