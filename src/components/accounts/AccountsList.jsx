import { useState, useEffect, useRef } from "react";
import style from "./style.module.css";
import api from "../../services/api";
import Modal from "../Modal";
import CreateAccountForm from "./createAccount";

function AccountsList() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const modalRef = useRef();

  useEffect(() => {
    fetchAccounts();
  }, []);
  const fetchAccounts = async () => {
    try {
      setLoading(true);
      const res = await api.get("/accounts");
      setAccounts(res.data.accounts ?? []);
    } catch (err) {
      console.error(err);
      setAccounts([]);
    } finally {
      setLoading(false);
    }
  };
  const handleDelete = async (id) => {
    const res = await api.delete(`/accounts/${id}`);
    fetchAccounts();
    console.log(res);
  };
  const totalBalance = accounts.reduce(
    (sum, acc) => sum + (Number(acc.balance) || 0),
    0,
  );
  const maxBalance = Math.max(
    1,
    ...accounts.map((acc) => Math.abs(Number(acc.balance) || 0)),
  );

  if (loading) {
    return (
      <div className={style.page}>
        <header className={style.header}>
          <h1 className={style.title}>Accounts</h1>
        </header>
        <p className={style.loading}>Loading accounts…</p>
      </div>
    );
  }

  return (
    <div className={style.page}>
      <button onClick={() => modalRef.current.open()}>Open Modal</button>

      <Modal ref={modalRef} title="New account">
        <CreateAccountForm />
      </Modal>
      <header className={style.header}>
        <h1 className={style.title}>Accounts</h1>
      </header>

      <div className={style.section}>
        <div className={style.summaryCard} aria-label="Total balance">
          <span className={style.summaryLabel}>Total balance</span>
          <span
            className={`${style.summaryValue} ${
              totalBalance >= 0 ? style.positive : style.negative
            }`}
          >
            ${totalBalance.toFixed(2)}
          </span>
        </div>

        {accounts.length > 0 && (
          <div className={style.chartWrap}>
            <h2 className={style.chartTitle}>Balance by account</h2>
            <div className={style.chartBars}>
              {accounts.map((acc) => {
                const balance = Number(acc.balance) || 0;
                const width = Math.min(
                  100,
                  (Math.abs(balance) / maxBalance) * 100,
                );
                return (
                  <div key={acc.id} className={style.chartRow}>
                    <span className={style.chartLabel} title={acc.name}>
                      {acc.name}
                    </span>
                    <div className={style.chartBarTrack}>
                      <div
                        className={`${style.chartBarFill} ${
                          balance < 0 ? style.negative : ""
                        }`}
                        style={{ width: `${width}%` }}
                        role="img"
                        aria-label={`${acc.name}: $${balance.toFixed(2)}`}
                      />
                    </div>
                    <span
                      className={`${style.chartValue} ${
                        balance < 0 ? style.negative : ""
                      }`}
                    >
                      <button onClick={() => handleDelete(acc.id)}>
                        Delete
                      </button>
                      ${balance.toFixed(2)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <h2 className={style.sectionTitle}>All accounts</h2>
        {accounts.length === 0 ? (
          <p className={style.empty}>
            No accounts yet. Create one from the dashboard.
          </p>
        ) : (
          <ul className={style.accountsList}>
            {accounts.map((acc) => {
              const balance = Number(acc.balance) || 0;
              return (
                <li key={acc.id}>
                  <span className={style.accountName}>{acc.name}</span>
                  <span
                    className={`${style.accountBalance} ${
                      balance < 0 ? style.negative : ""
                    }`}
                  >
                    ${balance.toFixed(2)}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

export default AccountsList;
