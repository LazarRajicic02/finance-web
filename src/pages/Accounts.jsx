import { useEffect, useState } from "react";
import api from "../services/api";

function Accounts(){
    const [accounts,setAccounts] = useState([])
    const [loading,setLoading] = useState(false)

    useEffect(() =>{
        const fetchAccounts = async () =>{
            try{
                const res = await api.get('/accounts')
                console.log(res,'response')
                setAccounts(res.data.accounts)
            }catch(err){
                console.error(err)
            } finally{
                setLoading(false)
            }
        }
        fetchAccounts()
    },[])
    if(loading) return <p>Loading accounts..</p>

    return (
        <div>
            <h1>Accounts</h1>
            <ul>
                {accounts.map((acc) => (
                    <li key={acc.id} style={{color:'black'}}>
                        {acc.name} - ${acc.balance.toFixed(2)}
                    </li>
                ))}
            </ul>
        </div>
    )
}
export default Accounts