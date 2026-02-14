import { Link } from "react-router-dom";
import Accounts from "./Accounts";
import CreateAccountForm from "../components/accounts/createAccount";

function Dashboard() {
  return (
    <div>
      <h1>Dashboard Page</h1>
      <Accounts />
      <CreateAccountForm />
      <Link to="/dashboard">Go to dashboard</Link>
    </div>
  );
}

export default Dashboard;
