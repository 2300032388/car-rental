const Login = ({ onLogin }) => {
  const handleLogin = () => {
    onLogin(true);
  };

  return (
    <div className="login-container">
      <div className="login-content">
        <div className="login-form">
          <div className="login-box">
            <h2>Login</h2>
            <label>Username</label>
            <input type="text" placeholder="Enter username" />
            <label>Password</label>
            <input type="password" placeholder="Enter password" />
            <button onClick={handleLogin}>Login</button>
            <h3>Don't have an account? SIGN-UP</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;