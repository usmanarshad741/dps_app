import { useState } from "react";
import { signup } from "../services/api";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handle = async () => {
    await signup({ email, password });
    alert("Check email");
  };

  return (
    <div>
      <input onChange={e=>setEmail(e.target.value)} />
      <input onChange={e=>setPassword(e.target.value)} />
      <button onClick={handle}>Signup</button>
    </div>
  );
}

export default Signup;