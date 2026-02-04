import React from 'react';

function LazyComponents() {
  return (
    <div className="p-4 mt-4 bg-green-200 rounded">
        <h2>Lazy Loaded Components</h2>
        <p>This component is loaded on demand.</p>
        </div>
  );
}

export default LazyComponents;