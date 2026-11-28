import React from 'react';
import './PhotoCube.css';

/*
 * HOW TO ADD YOUR PHOTOS
 * Put 6 photos in  src/assets/  named:
 *   photo1  photo2  photo3  photo4  photo5  photo6
 * (jpg, jpeg, png or webp), e.g. src/assets/photo1.jpg
 * They appear on the cube automatically. Until a photo is added, that face
 * shows one of the photos already on the site so no face is ever empty.
 */
const assetFiles = import.meta.glob('../../assets/photo*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
});

const EXT_PRIORITY = ['jpg', 'jpeg', 'png', 'webp'];

function findPhoto(name) {
  for (const ext of EXT_PRIORITY) {
    const match = assetFiles[`../../assets/${name}.${ext}`];
    if (match) return match;
  }
  return null;
}

// Photos already in /public, used until your own are added
const FALLBACKS = ['/photo1.jpg', '/photo2.jpg','/photo5.jpg', '/photo5.jpg','/photo2.jpg', '/photo1.jpg'];

const faces = ['front', 'back', 'right', 'left', 'top', 'bottom'].map((side, i) => ({
  side,
  src: findPhoto(`photo${i + 1}`) || FALLBACKS[i % FALLBACKS.length],
  alt: `Memory ${i + 1}`,
}));

/**
 * @param {{ size?: number, speed?: number, src?: string }} props
 *   size  – edge length of the cube in pixels (default 250)
 *   speed – seconds per full tumble (default 15)
 *   src   – optional: show this one photo on every face (e.g. '/photo1.jpg')
 */
const PhotoCube = ({ size = 250, speed = 15, src }) => {
  // Scale the glow with the cube so small cubes don't get a huge halo
  const glow = Math.max(4, Math.round(size * 0.06));
  return (
    <div
      className="photo-scene"
      style={{ '--cube-size': `${size}px`, '--cube-speed': `${speed}s`, '--cube-glow': `${glow}px` }}
    >
      <div className="photo-glow">
        <div className="photo-cube">
          {faces.map((f) => (
            <div key={f.side} className={`photo-face ${f.side}`}>
              <img src={src || f.src} alt={f.alt} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PhotoCube;
