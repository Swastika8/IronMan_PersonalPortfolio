import { Route, Routes } from 'react-router-dom';
import { EffectsProvider } from './components/EffectsProvider';
import { SiteLayout } from './layouts/SiteLayout';
import Home from './pages/Home';
import Work from './pages/Work';
import About from './pages/About';
import Experience from './pages/Experience';
import Skills from './pages/Skills';
import Creative from './pages/Creative';
import { Writing, WritingArticle } from './pages/Writing';
import Contact from './pages/Contact';
import Resume from './pages/Resume';
import Credits from './pages/Credits';
import ProjectDetail from './pages/ProjectDetail';
import NotFound from './pages/NotFound';
export default function App() {
  return (
    <EffectsProvider>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route path="work" element={<Work />} />
          <Route path="work/:slug" element={<ProjectDetail />} />
          <Route path="about" element={<About />} />
          <Route path="experience" element={<Experience />} />
          <Route path="skills" element={<Skills />} />
          <Route path="creative" element={<Creative />} />
          <Route path="writing" element={<Writing />} />
          <Route path="writing/:slug" element={<WritingArticle />} />
          <Route path="contact" element={<Contact />} />
          <Route path="resume" element={<Resume />} />
          <Route path="credits" element={<Credits />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </EffectsProvider>
  );
}
