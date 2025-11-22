import { Button } from "@/components/ui/button"
import { Note } from "@/components/ui/note"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

function Dashboard() {
  const navigate = useNavigate()
  const [name, setName] = useState('')

  useEffect(() => {
    const name = localStorage.getItem('name')
    if (name) {
      setName(name)
    } else {
      navigate('/login')
    }
  }, [navigate])

  return (
    <div className="flex flex-col items-center h-screen gap-2 p-4">
      <Button>Write a new receipt...</Button>
    </div>
  )
}

export default Dashboard