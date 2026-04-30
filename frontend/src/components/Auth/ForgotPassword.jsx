function Forgot() {
  const [email, setEmail] = useState("");

  const send = async () => {
    await axios.post("/forgot-password", { email });
    alert("Check email");
  };

  return <button onClick={send}>Send Reset Link</button>;
}