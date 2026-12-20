import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingScreen from './presentation/landing/LandingScreen';
import TermsScreen from './presentation/legal/TermsScreen';
import PrivacyScreen from './presentation/legal/PrivacyScreen';
import DriverTermsScreen from './presentation/legal/DriverTermsScreen';
import DriverPrivacyScreen from './presentation/legal/DriverPrivacyScreen';
import DeleteAccountInfoScreen from './presentation/legal/DeleteAccountInfoScreen';
import DownloadScreen from './presentation/download/DownloadScreen';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing pública principal */}
        <Route path="/" element={<LandingScreen />} />

        {/* Descarga de la app de pasajeros: un botón por tienda */}
        <Route path="/descargar" element={<DownloadScreen />} />

        {/* Políticas y páginas legales públicas */}
        <Route path="/terminos" element={<TermsScreen />} />
        <Route path="/privacidad" element={<PrivacyScreen />} />
        <Route path="/terminos-conductores" element={<DriverTermsScreen />} />
        <Route path="/privacidad-conductores" element={<DriverPrivacyScreen />} />
        <Route path="/eliminar-cuenta" element={<DeleteAccountInfoScreen />} />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
