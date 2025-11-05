import {Link } from 'react-router-dom'

export default function StudentProfile() {
  return (
  <div>
    <h1>WelCOME to the HOME page</h1>
       <ul>
             <li><Link to= "/student">R.Lakshmi<button>View details</button></Link></li>
             <li><Link to= "/student1">G.Nandhini<button>View details</button></Link></li>
             <li><Link to= "/student3">S.parvathi<button>View details</button></Link></li>

       </ul>
       </div>
  
  )
}
