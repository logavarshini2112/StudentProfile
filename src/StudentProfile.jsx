import { useNavigate,Link } from 'react-router-dom'
import Student from './Student'
import Student1 from './student1'
import Student3 from './student3'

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
