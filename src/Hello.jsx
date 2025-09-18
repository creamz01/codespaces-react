//import { useState } from 'react';
//import './Hello.css';
// function Item({ name, isPacked }) {
//     return (<li>{name} {isPacked&&'✅'}</li>);
// }
// export default function Hello(){
//     const [count,setCount]=useState(0);
//     const [value,setValue]=useState("type here!");
//     const [celsius, setCelsius] = useState('Celsius');
//     const [centimeter, setInch] = useState('Centimeter');
//     return(<>

//     <ol>
//         <Item name="Cake" isPacked={true}/>
//         <Item name="Green Tea" isPacked={false}/>
//         <Item name="Ice Cream" isPacked={true}/>
//     </ol>
    
//     {/* <input type="text" value={value} 
//     onChange={event=>setValue(event.target.value)}/>
//     <p>You Type {value.length} chars</p> */}

//     {/* <button onClick={()=>setCount(count-1)}>-</button>
//     <button onClick={()=>setCount(count0)}>0</button>
//     <button onClick={()=>setCount(count+1)}>+</button>
//     <p>You Click {count} times</p> */}

//     <h1>Celsius To Fahrenheit</h1>
//     <input type="text" value={celsius} 
//     onChange={event=>setCelsius(event.target.value)}/>
//     <h1>{parseFloat(celsius)} degrees Celsius is equal to {((parseFloat(celsius) * 9 / 5) + 32)} degrees Fahrenheit.</h1>

//     <h2>Centimeter To Inch</h2>
//     <input type="text" value={centimeter} 
//     onChange={event=>setInch(event.target.value)}/>
//     <h2>{parseFloat(centimeter)} Centimeter is equal to {(parseFloat(centimeter) / 2.54)} Inch.</h2>
//     </>);
// }
import { useLocation, useParams } from 'react-router-dom';
import './Hello.css';
export default function Hello({props}){
    const {n,m} = useParams();
    const urlstring = new URLSearchParams(useLocation().search);
    const name = urlstring.get('name');
    const surname = urlstring.get('surname');
    return(<>
    <h1>Hello {n} {m} {name} {surname}</h1>
    </>);
}
