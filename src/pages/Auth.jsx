import { useForm } from "../hooks/useForm";

const Auth = () => {
  const login = useForm({ email: "", password: "" });
  const signup = useForm({ name: "", email: "", password: "" });

  return (
    <div className="grid grid-cols-2 gap-8">
      <form>
        <h3>Login</h3>
        <input name="email" value={login.values.email} onChange={login.handleChange} placeholder="Email" />
        <input name="password" value={login.values.password} onChange={login.handleChange} placeholder="Password" />
        <button type="button" onClick={login.resetForm}>Reset</button>
      </form>

      <form>
        <h3>Signup</h3>
        <input name="name" value={signup.values.name} onChange={signup.handleChange} placeholder="Name" />
        <input name="email" value={signup.values.email} onChange={signup.handleChange} placeholder="Email" />
        <input name="password" value={signup.values.password} onChange={signup.handleChange} placeholder="Password" />
        <button type="button" onClick={signup.resetForm}>Reset</button>
      </form>
    </div>
  );
};

export default Auth;
