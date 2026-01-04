import React, { useReducer, useState } from 'react'
import axios from 'axios';
const App = () => {

//todo:- InitialState

  const initialstate={
    employeeid:"",
    employeename:"",
    employeerole:"",
    empsalary:"",
    employeeemail:""
  }
  
  const reducer=(state,action)=>
  {
    switch(action.type)
    {
      case "CHANGE":
        return {
          ...state,[action.name]:action.value
        }

        case "RESET":
          return initialstate;

          default:
            return state;
    }

  };

  let[employee,dispatch]=useReducer(reducer,initialstate);
  let[fetch,setfetch]=useState([]);


  const handlechange=(event)=>
  {
    const {name,value}=event.target;

    dispatch({type:"CHANGE",name,value});
  }

// ! 1. Insert

const Insert = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      "http://localhost:8080/saveemp",
      employee
    );
    console.log(res.data);
    alert("Data Inserted Sucessfully")
    dispatch({type:"RESET"})
  } catch (error) {
    console.log(error);
  }
};

 
// ! 2. Delete

const deletedata=async()=>
{
  if(!employee.employeeid)
  {
    alert("Invalid Id...!");
    return;
  }

  try{
  let res=await axios.delete(`http://localhost:8080/delete/${employee.employeeid}`);
  console.log(res.data);
  if(employee.employeeid!=="")
  {
  dispatch({type:"RESET"});
  alert("Data Delete SucessFully");
  }
  }catch(error)
  {
  console.log(error);
  }
}

// ! 3. update

const updatedata=async()=>
{
  if(!employee.employeeid)
  {
    alert("Invalid Id");
    return
  }
  try{
  let res=await axios.put(`http://localhost:8080/update/${employee.employeeid}`,employee);
  console.log(res.data);

  if(employee.employeeid!=="")
  {
    alert("Data  Updated SucessFully");
    dispatch({type:"RESET"});
  }
  }catch(err)
  {
   console.log(err);
  }
}

//  ! 4.Select

const get=async()=>
{
  if(!employee.employeeid)
  {
    alert("Invalid id");
    return;
  }

  try{
  let res=await axios.get(`http://localhost:8080/getid?id=${employee.employeeid}`);
  setfetch([res.data]);
  if(employee.employee!=='')
  {
    dispatch({type:"RESET"})
  }
  }catch(e)
  {
    console.log(e);
  }

}
// ! 5. FindAll

const findall=async()=>
{
  try{
  let res=await axios.get(`http://localhost:8080/getall`);
  console.log(res.data);
  setfetch(res.data);
  }catch(err)
  {
    console.log(err);
  }
}
    
  return (
    <div className='frame'>
      <div className="left">
        {
          fetch.length> 0 && (
            <table border="1px">
              <thead>
                <tr>
              <th>Employee Id </th>
              <th>Employee Name </th>
              <th>Employee Role</th>
              <th>Employee Salary</th>
              <th>Employee email</th>
              </tr>
              </thead>
              <tbody>
              {
              fetch.map((ele,index)=>{
              return(
              <tr key={index}>
                <td>{ele["employeeid"]}</td>
                <td>{ele["employeename"]}</td>
                <td>{ele["employeerole"]}</td>
                <td>{ele["empsalary"]}</td>
                <td>{ele["employeeemail"]}</td>
              </tr>
              )
                })
              }          
              </tbody>
            </table>
          )
        }
      </div>

      <div className="right">
<form action="" onSubmit={Insert}>
  <h3 id="heading">Employee Register</h3>
  <input type="number" name="employeeid"  onChange={handlechange}     value={employee.employeeid}     id="id"     placeholder="Enter the Id" />
  <input type="text"   name="employeename"  onChange={handlechange}   value={employee.employeename}   id="name"   placeholder="Enter the Name" />
  <input type="text"   name="employeerole"  onChange={handlechange}   value={employee.employeerole}   id="role"   placeholder="Enter the Role" />
  <input type="number" name="empsalary"  onChange={handlechange}      value={employee.empsalary}      id="salary" placeholder="Enter the Salary" />
  <input type="email"   name="employeeemail"  onChange={handlechange}   value={employee.employeeemail}  id="email"  placeholder="Enter the email" />
  <button id="insert">Add</button>
  <button id="deleted" onClick={deletedata} type='button'>delete</button>
  <button type="button" id="update" onClick={updatedata}>Update</button>
  <button type="button" id="get" onClick={get}>Get</button>
  <button type='button' id="getall" onClick={findall}>Get All</button>
</form>
      </div>      
    </div>
  )
}
export default App;
