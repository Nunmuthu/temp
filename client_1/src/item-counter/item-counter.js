import React, { useState, useEffect } from 'react';

const ItemCounter = () => {
  const [count, setCount] = useState(0);

  // This effect runs every time the count changes
  useEffect(() => {
    console.log(`Count changed to: ${count}`);

    // Example side effect: change document title
    document.title = `Count: ${count}`;

    // Example of cleanup function
    return () => {
      console.log(`Cleaning up... Previous count: ${count}`);
    };
  }, [count]); // Dependency array: effect runs when count changes

  const increase = () => setCount(prev => prev + 1);
  const decrease = () => setCount(prev => prev - 1);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Item Counter</h1>
      <p>Count: {count}</p>
      <button onClick={increase} style={{ marginRight: '10px' }}>🔼 Increase</button>
      <button onClick={decrease} style={{ marginRight: '10px' }}>🔽 Decrease</button>
      <button onClick={() => setCount(0)}>🧹 Clean up</button>
    </div>
  );
};

export default ItemCounter;
