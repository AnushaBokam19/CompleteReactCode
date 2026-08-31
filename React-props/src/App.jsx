import Greeting from "./Greeting";

export default function App() {
  let age = 21
  const skill = ["JavaScript", "React", "NodeJS"]
  return (
    <div>
      <h1>Welcome to React Props</h1>
      <Greeting name = "Aishwarya" age = {age} items = {skill}/>
    </div>
  )
}
