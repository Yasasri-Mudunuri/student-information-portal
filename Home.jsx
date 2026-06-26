import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Student Information Portal</h1>

      <p>Manage Student Information Easily</p>

      <Link to="/register">
        <button>Register</button>
      </Link>

      <br /><br />

      <Link to="/login">
        <button>Login</button>
      </Link>
    </div>
  );
}

export default Home;