
  import { useLocation } from 'react-router-dom';

const UserData = ()=>{
  const location = useLocation();
  const userstore = location.state || [];
  console.log(userstore)
  return <div className="usercontent" style={{display:'flex', flexWrap:'wrap'}}>
    { userstore.map((user)=>(
      <div className="card" key={user._id} style={{width: "18rem",marginLeft:'10px'}}>
  <div className="card-body">
    <h5 className="card-title">{user.name}</h5>
    <h6 className="card-subtitle mb-2 text-body-secondary">{user.email}</h6>
    <p className="card-text" >{user.phoneNo}</p>
    <p className="card-text" >Availability : {user.availability}days</p>
  </div>
  </div>
    ))
  }
  </div>
}
export default UserData;