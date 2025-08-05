// App.js or any component
import React from 'react';
import Spline from '@splinetool/react-spline';

export default function MyModel() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Spline scene="https://prod.spline.design/voeyCS4Iob6f1kXM/scene.splinecode" />
    </div>
  );
}
