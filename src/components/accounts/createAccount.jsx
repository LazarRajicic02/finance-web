import { useState } from "react"
import api from "../../services/api"
import style from './style.module.css'
function CreateAccountForm({onAccountCreate}){
    const [formData,setFormData] = useState({
        name:'',
        balance:0
    })

const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await api.post('/accounts',{
        name:formData.name,
        balance:+formData.balance
    })
    onAccountCreate(res.data.accounts)

}
const handleChange = (e) => {
    const {name,value} = e.target
    setFormData(prev => ({
        ...prev,
        [name]:value
    }))
}

    return (
        <div className={style.wrapper}>
            <h2 className={style.title}>New account</h2>
            <form onSubmit={handleSubmit} className={style.form}>
                <div className={style.field}>
                    <label htmlFor="name" className={style.label}>Account name</label>
                    <input
                        id="name"
                        type="text"
                        name="name"
                        className={style.input}
                        placeholder="e.g. Main checking"
                        onChange={handleChange}
                        value={formData.name}
                    />
                </div>
                <div className={style.field}>
                    <label htmlFor="balance" className={style.label}>Initial balance</label>
                    <input
                        id="balance"
                        type="number"
                        name="balance"
                        className={style.input}
                        placeholder="0"
                        step="any"
                        onChange={handleChange}
                        value={formData.balance}
                    />
                </div>
                <button type="submit" className={style.submitBtn}>Create account</button>
            </form>
        </div>
    )
}
export default CreateAccountForm