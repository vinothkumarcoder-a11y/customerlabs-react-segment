import React, { useCallback ,useContext, useState} from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Posts from "./pages/Posts";
import { connect } from "react-redux";
import { AuthContext, AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import axios from "axios";

// const Child = React.memo(()=>{
// console.log("Child rendered!");
//   return <h2>I am a child</h2>;
// }) 
  function Child({ onClick }) {
  console.log("Child rendered!");
  return <button onClick={onClick}>Child Button</button>;
} 

function Navbar() {
  const { token, logout } = useContext(AuthContext);

  return (
    <nav style={{ marginBottom: "20px" }}>
      {!token ? (
        <>
          <Link to="/register">Register</Link> |{" "}
          <Link to="/login">Login</Link>
        </>
      ) : (
        <>
          <Link to="/posts">Posts</Link> |{" "}
          <button onClick={logout} style={{ cursor: "pointer" }}>
            Logout
          </button>
        </>
      )}
    </nav>
  );
}

const schemaOptions = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];

function App(props) {
const [showModal,setShowModal]= useState(false);
const [segmentName,setSegmentName]= useState('');
const [selectedSchemas,setSelectedSchemas]= useState([]);
const [curruntSchema, setCurruntSchema]=useState('');
   // new function is created every render
  // const handleClick = useCallback(() => {
  //   console.log("Clicked!");  
  // },[]);

  // return (
  //   <div style={{ textAlign: "center", marginTop: "50px" }}>
  //     <h1>Redux Counter with mapStateToProps</h1>
  //     <h2>{props.count}</h2>
  //     <button onClick={props.increment}>Increment +</button>
  //     <button onClick={props.decrement}>Decrement -</button>
  //     <button onClick={props.reset}>Reset</button>
  //     {/* <Child /> */}
  //     <Child onClick={handleClick} />
  //   </div>
  // );

  const handleChangeSchema = (index, value) =>{
    const updated = [...selectedSchemas];
    updated[index]=value;
    setSelectedSchemas(updated);
  }

  const availableOptions = schemaOptions.filter(
    (o)=> !selectedSchemas.includes(o.value)
  );

  const handleAddSchema = ()=>{
    if (curruntSchema && !selectedSchemas.includes(curruntSchema)) {
      setSelectedSchemas([...selectedSchemas, curruntSchema]);
      setCurruntSchema("");
    }
  }

  const handleSaveSegment = async()=>{
    const data = {
      segment_name:segmentName,
      schema: selectedSchemas.map((v)=>{
        const label = schemaOptions.find((o) => o.value === v)?.label;
        return {[v]: label};
      })
    };
    console.log("Data to send:",data);

    const webhookURL = "https://webhook.site/183f492f-d137-44f8-828a-c11edc1c8c13";

    try {
      await axios.post(webhookURL,data);
      alert("Segment saved successfully!");
      setShowModal(false);
      setSegmentName('');
      setSelectedSchemas([]);
    } catch (error) {
      alert("Error sending data!");
      console.error(error);
    }
  }

  return (
    <div className="App">
      <button className="save-btn" onClick={()=> setShowModal(true)}>Save Segment</button>
    {showModal && 
      <div className="modal-overlay">
        <div className="modal">
          <h2>Save Segment</h2>
          <label>Enter the name of the Segment</label>
          <input type="text" value={segmentName} onChange={(e)=> setSegmentName(e.target.value)} placeholder="Name of the segment" />

          <div className="blue-box">
              {selectedSchemas.map((schema,index) => (
                <select key={index} value={schema} onClick={(e) => handleChangeSchema(index,e.target.value)}>
                  {schemaOptions.map((opt)=>(
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
              ))}
                </select>
              ))}
          </div>

            <div className="schema-row">
              <select value={curruntSchema} onChange={(e) => setCurruntSchema(e.target.value)}>
                <option value=''>Add schema to segment</option>
                {availableOptions.map(((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                )))}
              </select>

              <button className="add-link" onClick={handleAddSchema}>+ Add new schema</button>
            </div>

            <div className="footer">
              <button className="green" onClick={handleSaveSegment}>Save the segment</button>
              <button className="red" onClick={()=>setShowModal(false)}>Cancel</button>
            </div>

        </div>
      </div>
      }
    </div>
  );
}

// map state from store → props
const mapStateToProps = (state) => {
  console.log('mapStateToProps',state);
  
  return { count: state.count };
};

// map dispatch actions → props
const mapDispatchToProps = (dispatch) => {
  
  return {
    increment: () => dispatch({ type: "INCREMENT" }),
    decrement: () => dispatch({ type: "DECREMENT" }),
    reset: () => dispatch({ type: "RESET" }),
  };
};

// connect component to Redux
export default connect(mapStateToProps, mapDispatchToProps)(App);
