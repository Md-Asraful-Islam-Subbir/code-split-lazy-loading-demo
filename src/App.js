import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Route, Link,Routes } from 'react-router-dom';

// Lazy load components
const Home = lazy(() => import('./Home'));
//to see how the Suspense fallback (<div>Loading...</div>) behaves while the component is being loaded
const Products = lazy(() => new Promise(resolve => {
    setTimeout(() => resolve(import('./Products')), 4000); // Delay 4 second
  }));
const UserProfile = lazy(() => import('./UserProfile'));

const App = () => {
  return (
    <Router>
      <div>
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/products">Products</Link>
            </li>
            <li>
              <Link to="/profile">User Profile</Link>
            </li>
          </ul>
        </nav>

        <hr />

        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/profile" element={<UserProfile />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
};

export default App;
