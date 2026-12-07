import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { Home } from './pages/Home';
import { Destinations } from './pages/Destinations';
import { DestinationDetail } from './pages/DestinationDetail';
import { RentalCars } from './pages/RentalCars';
import { CarDetail } from './pages/CarDetail';
import { Booking } from './pages/Booking';
import { TravelGuide } from './pages/TravelGuide';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinasi" element={<Destinations />} />
          <Route path="/destinasi/:slug" element={<DestinationDetail />} />
          <Route path="/rental-mobil" element={<RentalCars />} />
          <Route path="/rental-mobil/:slug" element={<CarDetail />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/panduan-wisata" element={<TravelGuide />} />
          <Route path="/tentang-kami" element={<About />} />
          <Route path="/kontak" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}
