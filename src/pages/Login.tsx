import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from '@/components/ui/input-otp'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [otp, setOtp] = useState('')
  const [name, setName] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const name = localStorage.getItem('name')
    if (name) {
      navigate('/dashboard')
    }
  }, [navigate])

  const handleLogin = () => {
    console.log(otp, name)
    if (otp === '1234') {
      localStorage.setItem('name', name)
      navigate('/dashboard')
    }
  }

  const handleOtpChange = (value: string) => {
    setOtp(value)
  }

  const handleNameChange = (value: string) => {
    setName(value)
  }
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-6">
      <h1 className="text-2xl font-bold">todo-receipt</h1>
      <InputOTP maxLength={4} onChange={handleOtpChange}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
      <Input placeholder="Name" className="w-full max-w-xs" onChange={(e) => handleNameChange(e.target.value)} />
      <Button className="w-full max-w-xs" onClick={handleLogin}>Login</Button>
    </div>
  )
}

export default Login