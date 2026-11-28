import React from 'react';
import './TechCube.css';

/*
 * HOW TO USE YOUR OWN PICTURES
 * Put your images in  src/assets/  with these names (png, jpg, jpeg, webp or svg):
 *   javascript   dotnet   react   database   nodejs   typescript
 * e.g. src/assets/javascript.png
 * Any picture you add appears on the cube automatically. Until then, a matching
 * logo is shown so the cube never has an empty face.
 */
const assetFiles = import.meta.glob('../../assets/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  import: 'default',
});

const EXT_PRIORITY = ['png', 'jpg', 'jpeg', 'webp', 'svg'];

function findAsset(name) {
  for (const ext of EXT_PRIORITY) {
    const match = assetFiles[`../../assets/${name}.${ext}`];
    if (match) return match;
  }
  return null;
}

const ICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons';

const faces = [
  { side: 'front', file: 'javascript', alt: 'JavaScript', fallback: `${ICON_BASE}/javascript/javascript-original.svg` },
  { side: 'back', file: 'dotnet', alt: '.NET', fallback: `${ICON_BASE}/dot-net/dot-net-original.svg` },
  { side: 'right', file: 'react', alt: 'React', fallback: `${ICON_BASE}/react/react-original.svg` },
  { side: 'left', file: 'database', alt: 'Database', fallback: `${ICON_BASE}/azuresqldatabase/azuresqldatabase-original.svg` },
  { side: 'top', file: 'nodejs', alt: 'Node', fallback: `${ICON_BASE}/nodejs/nodejs-original.svg` },
  { side: 'bottom', file: 'typescript', alt: 'TypeScript', fallback: `${ICON_BASE}/typescript/typescript-original.svg` },
];

const TechCube = () => {
  return (
    <div className="scene">
      <div className="cube">
        {faces.map((f) => (
          <div key={f.side} className={`face ${f.side}`}>
            <img src={findAsset(f.file) || f.fallback} alt={f.alt} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechCube;
