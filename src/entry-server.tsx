import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
export { routeMetadata } from './data/routes';
export { projects } from './data/projects';
export { writingEntries } from './data/writing';
export { skillGroups } from './data/skills';
export function render(url: string) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
  );
}
