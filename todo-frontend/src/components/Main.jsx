import { useState } from 'react'
import './Main.css'

export default function Main(){
    return (
        <div className="Main">
            <Login />
            {/* <Welcome /> */}
        </div>
    )
}

function Login(){

    const [username, setUsername] = useState('Simba')
    const [password, setPassword] = useState('')
    const [showSuccessMessage, setShowSuccessMessage] = useState(false)
    const [showErrorMessage, setShowErrorMessage] = useState(false)

    function handleUsernameChange(event){
        setUsername(event.target.value)
    }

    function handlePasswordChange(event){
        setPassword(event.target.value)
    }

    function handleSubmit(){
        console.log(username)
        console.log(password)
    }

    function handleSubmit(){
        if(username==='Simba' && password==='dummy'){

            setShowSuccessMessage(true)
            setShowErrorMessage(false)
        } else {
            setShowSuccessMessage(false)
            setShowErrorMessage(true)
        }
    }

    function SuccessMessageComponent(){
        if(showSuccessMessage){
            return <div className='successMessage'>Authenticated Successfully.</div>
        }
        return null
    }

    function ErrorMessageComponent(){
        if(showErrorMessage){
            return <div className='errorMessage'>Authentication Failed. Please check your credentials.</div>
        }
        return null
    }

    return (
        <div className="Login">
            <SuccessMessageComponent />
            <ErrorMessageComponent />
            
            <div className="LoginForm">
                <div>
                    <label>Username:</label>
                    <input type="text" name="username" value={username} onChange={handleUsernameChange} />
                </div>
                <div>
                   <label>Password:</label>
                   <input type="password" name="password" value={password} onChange={handlePasswordChange} /> 
                </div>
                <div>
                    <button type="button" name="login" onClick={handleSubmit}>Login</button>
                </div>
            </div>
        </div>
    )
}

function Welcome(){
    return (
        <div className="Welcome">
            Welcome Component
        </div>
    )
}