
# Lab - React Redux and JWT

## Application Description

This project is a small React application demonstrating React Redux and JSON Web Tokens (JWT).

Users can enter a username, log in, view a demonstration JWT, and log out.

## Technologies Used

- React
- Vite
- JavaScript
- Redux Toolkit
- React Redux
- CSS

## 1. React Redux Research

Redux is a state management library used to manage application data.

The six main concepts are:

1. **State:** The data stored by the application, such as login status and username.
2. **Store:** Holds the application's Redux state.
3. **Reducer:** A function that determines how the state changes.
4. **Action:** An object describing an event or requested state change.
5. **Dispatch:** Sends an action to the Redux store.
6. **Subscribe:** Allows code to listen for changes to the Redux store.

This application uses Redux Toolkit to simplify Redux setup and state management.

## 2. JWT Research

JWT stands for JSON Web Token. It is a compact format commonly used to transfer information between a client and a server.

A JWT normally contains three parts:

1. **Header:** Contains information about the token type and signing algorithm.
2. **Payload:** Contains information or claims, such as a username and expiration time.
3. **Signature:** Used to verify that the token has not been changed.

JWTs are commonly used in authentication systems.


## 3. How to Run the Application

1. Open the project folder in a terminal.
2. Install dependencies:

   npm install

3. Start the application:

   npm run dev

4. Open the local URL provided by Vite, usually:

   http://localhost:5173/

## 4. How to Test

1. Enter a username.
2. Click Login.
3. View the login status and Redux state.
4. View the JWT header, payload, and signature placeholder.
5. Click Logout.
6. Confirm the Redux state returns to its initial values.

## 5. Conclusion

This application demonstrates how Redux manages application state and explains the structure and purpose of JWTs.
