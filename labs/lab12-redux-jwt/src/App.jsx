
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { loginSuccess, logout } from './features/auth/authSlice';
import { store } from './app/store';

import './App.css';

// Create an illustrative JWT-shaped token.
// This is NOT a cryptographically signed JWT.
function createDemoToken(username) {
  const header = {
    alg: 'HS256',
    typ: 'JWT'
  };

  const payload = {
    username: username,
    role: 'Student',
    issuedAt: new Date().toISOString()
  };

  const encode = (data) =>
    btoa(JSON.stringify(data))
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');

  return `${encode(header)}.${encode(payload)}.demo-signature`;
}

function App() {
  const dispatch = useDispatch();

  const auth = useSelector((state) => state.auth);

  const [username, setUsername] = useState('');

  // Demonstrate Redux subscribe.
  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      console.log('Redux state changed:', store.getState());
    });

    return unsubscribe;
  }, []);

  function handleLogin(event) {
    event.preventDefault();

    if (username.trim() === '') {
      alert('Please enter a username.');
      return;
    }

    const token = createDemoToken(username.trim());

    dispatch(
      loginSuccess({
        username: username.trim(),
        token: token
      })
    );
  }

  function handleLogout() {
    dispatch(logout());
    setUsername('');
  }

  const tokenParts = auth.token.split('.');

  return (
    <div className="app">
      <header className="header">
        <h1>Redux & JWT Demo</h1>
        <p>React Redux and JSON Web Token demonstration</p>
      </header>

      <main className="container">
        {!auth.isLoggedIn ? (
          <section className="card">
            <h2>User Login</h2>
            <p>Enter a username to demonstrate Redux login state.</p>

            <form onSubmit={handleLogin}>
              <label>Username</label>

              <input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />

              <button type="submit">Login</button>
            </form>
          </section>
        ) : (
          <>
            <section className="card">
              <h2>Welcome, {auth.username}!</h2>
              <p className="success">You are logged in.</p>

              <button onClick={handleLogout} className="logout">
                Logout
              </button>
            </section>

            <section className="card">
              <h2>JWT Demonstration</h2>

              <p>
                This example shows the three JWT sections.
                The signature below is a placeholder, not a real signature.
              </p>

              <div className="token">
                <strong>Demo Token:</strong>
                <p>{auth.token}</p>
              </div>

              <h3>1. Header</h3>
              <pre>{JSON.stringify(
                JSON.parse(atob(tokenParts[0].replace(/-/g, '+').replace(/_/g, '/'))),
                null,
                2
              )}</pre>

              <h3>2. Payload</h3>
              <pre>{JSON.stringify(
                JSON.parse(atob(tokenParts[1].replace(/-/g, '+').replace(/_/g, '/'))),
                null,
                2
              )}</pre>

              <h3>3. Signature</h3>
              <p>Demo placeholder: {tokenParts[2]}</p>
            </section>
          </>
        )}

        <section className="card">
          <h2>Redux State</h2>

          <p>
            Login Status:{' '}
            <strong>
              {auth.isLoggedIn ? 'Logged In' : 'Logged Out'}
            </strong>
          </p>

          <p>Username: {auth.username || 'None'}</p>

          <h3>Current Store State</h3>
          <pre>{JSON.stringify(auth, null, 2)}</pre>
        </section>

        <section className="card">
          <h2>Redux Concepts</h2>
          <ul>
            <li><strong>State:</strong> Stores the login information.</li>
            <li><strong>Store:</strong> Holds the application state.</li>
            <li><strong>Reducer:</strong> Updates the state.</li>
            <li><strong>Action:</strong> loginSuccess and logout.</li>
            <li><strong>Dispatch:</strong> Sends actions to Redux.</li>
            <li><strong>Subscribe:</strong> Listens for store changes.</li>
          </ul>
        </section>
      </main>

      <footer>
        COMP3123 - Self Directed Research and Innovation
      </footer>
    </div>
  );
}

export default App;
