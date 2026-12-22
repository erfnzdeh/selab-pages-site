import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Deployment from './pages/Deployment.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import Pipeline from './pages/Pipeline.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="pipeline" element={<Pipeline />} />
        <Route path="deployment" element={<Deployment />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
