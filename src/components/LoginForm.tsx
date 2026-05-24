import { useForm } from "react-hook-form"

function LoginForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({ mode: "onSubmit" })

  const onSubmit = (data) => console.log(data)
  console.log("errors:",register("email"));
  

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: /^\S+@\S+$/i,
            message: "Invalid email"
          }
        })}
        placeholder="Email"
      />
      {errors?.email && <p>{errors.email.message}</p>}

      <input
        {...register("password", {
          required: "Password is required",
          minLength: {
            value: 6,
            message: "Minimum 6 characters"
          }
        })}
        placeholder="Password"
        type="password"
      />
      {errors?.password && <p>{errors.password.message}</p>}

      <button type="submit">Login</button>
    </form>
  )
}

export default LoginForm