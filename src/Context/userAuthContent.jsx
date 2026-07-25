import { createContext, useContext, useReducer } from "react";

const demoUser = {
  email: "test@gmail.com",
  password: 12345,
};

const userAuthContext = createContext();
const initialAuth = {
  isLoggedIn: false,
};

const AuthProvider = function ({ children }) {
  const reducer = function (state,action) {
    switch (action.type) {
      case "setUser":
        return { ...state, isLoggedIn: action.payload };

      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(reducer, initialAuth);
  const { isLoggedIn } = state;

  function Validate(email, password) {
    if (
      email === demoUser.email &&
      password === demoUser.password
    )
      return true;
  }

  return (
    <userAuthContext.Provider
      value={{
        isLoggedIn,
        Validate,
        dispatch,
      }}
    >
      {children}
    </userAuthContext.Provider>
  );
};

function AuthContext() {
  const context = useContext(userAuthContext);
  return context;
}

export { AuthContext, AuthProvider };
