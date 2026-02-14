import { useEffect } from "react";
import api from "../services/api";
import Accounts from "./Accounts";
import CreateAccountForm from "../components/accounts/createAccount";
import style from "./Dashboard.module.css";

function Dashboard() {
  useEffect(() => {
    const fetchAccounts = async () => {
      const res = await api.get("/accounts");
      console.log(res.data);
    };
    fetchAccounts();
  }, []);

  return (
    <div className={style.page}>
      <header className={style.header}>
        <h1 className={style.title}>Dashboard</h1>
      </header>
      <div className={style.grid}>
        <section className={style.section}>
          <h2 className={style.sectionTitle}>Your accounts</h2>
          <Accounts />
        </section>
        <div className={style.formColumn}>
          <CreateAccountForm />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
