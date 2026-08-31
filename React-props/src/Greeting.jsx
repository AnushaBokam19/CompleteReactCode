
export default function Greeting(props) {
  return (
    <div>
      <h2>Good Afternoon {props.name}!</h2>
      <h2>{props.name}'s age is {props.age}</h2>
      <h2>{props.name}'s skill is {props.items.join(", ")}</h2>
      <ul>
       {props.items.map((item, index) => {
        return <li key={index}>{item}</li>
       })}
      </ul>
    </div>
  )
}
