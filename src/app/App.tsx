import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';

// Home
import { Home } from './pages/Home';

// About Pages
import { WhoWeAre } from './pages/about/WhoWeAre';
import { VisionMission } from './pages/about/VisionMission';
import { Leadership } from './pages/about/Leadership';
import { HistoryStrategy } from './pages/about/HistoryStrategy';

// Business Pages
import { KoraInteractive } from './pages/businesses/KoraInteractive';
import { Automotive } from './pages/businesses/Automotive';
import { Healthcare } from './pages/businesses/Healthcare';
import { Formula1 } from './pages/businesses/Formula1';
import { 
  Novani, 
  Refinery, 
  Academy, 
  FoodProduction, 
  RealEstate, 
  Research, 
  Fashion, 
  Cognac, 
  Events, 
  Maritime, 
  Basketball 
} from './pages/businesses/BusinessTemplate';

// Other Pages
import { Sustainability } from './pages/Sustainability';
import { InvestorRelations } from './pages/InvestorRelations';
import { FeedTheYouths } from './pages/FeedTheYouths';
import { Media } from './pages/Media';
import { Career } from './pages/Career';
import { Contact } from './pages/Contact';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1">
          <Routes>
            {/* Home */}
            <Route path="/" element={<Home />} />
            
            {/* About Routes */}
            <Route path="/about/who-we-are" element={<WhoWeAre />} />
            <Route path="/about/vision-mission" element={<VisionMission />} />
            <Route path="/about/leadership" element={<Leadership />} />
            <Route path="/about/history-strategy" element={<HistoryStrategy />} />
            
            {/* Business Routes */}
            <Route path="/businesses/kora-interactive" element={<KoraInteractive />} />
            <Route path="/businesses/novani" element={<Novani />} />
            <Route path="/businesses/automotive" element={<Automotive />} />
            <Route path="/businesses/refinery" element={<Refinery />} />
            <Route path="/businesses/academy" element={<Academy />} />
            <Route path="/businesses/healthcare" element={<Healthcare />} />
            <Route path="/businesses/food-production" element={<FoodProduction />} />
            <Route path="/businesses/real-estate" element={<RealEstate />} />
            <Route path="/businesses/research" element={<Research />} />
            <Route path="/businesses/fashion" element={<Fashion />} />
            <Route path="/businesses/cognac" element={<Cognac />} />
            <Route path="/businesses/events" element={<Events />} />
            <Route path="/businesses/maritime" element={<Maritime />} />
            <Route path="/businesses/basketball" element={<Basketball />} />
            <Route path="/businesses/formula1" element={<Formula1 />} />
            
            {/* Other Routes */}
            <Route path="/sustainability" element={<Sustainability />} />
            <Route path="/investor-relations" element={<InvestorRelations />} />
            <Route path="/feed-the-youths" element={<FeedTheYouths />} />
            <Route path="/media" element={<Media />} />
            <Route path="/career" element={<Career />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
