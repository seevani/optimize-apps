import React, { Suspense, useCallback, useState } from 'react';
import ExpensiveCalculation from './components/ExpensiveCalculation';
import { Button } from './components/ui/button';
import Counter from './components/Counter';

const LazyComponents = React.lazy(() => import("./components/LazyComponent"));
function App() {
  const [count, SetCount] = useState(0);
  const [showLazy, setshowLazy] = useState(false);

  const increment = useCallback(() => {
    SetCount((prev) => prev + 1);

  }, []);
  return (
    <div className="">
      <h1>React Performance Optimization</h1>
      <Counter count={count} onIncrement={increment}/>
      <ExpensiveCalculation number={count || 1} />
      <Button onClick={() => setshowLazy((prev) => !prev)}>
        Toogle Lazy Component
        </Button>
        
        {showLazy && (
          <Suspense fallback={<div>Loading...</div>}>
          <LazyComponents />
          </Suspense>
        )}
      </div>
  );
}

export default App;