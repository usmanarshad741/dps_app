function Reset() {
  const token = window.location.pathname.split("/")[2];
  const [password, setPassword] = useState("");

  const reset = async () => {
    await axios.post(`/reset-password/${token}`, { new_password: password });
  };

  return <button onClick={reset}>Reset</button>;
}