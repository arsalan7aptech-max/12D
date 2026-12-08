import { cn } from "cn"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import { toast } from "react-toastify"
import { useDispatch, useSelector } from "react-redux"
import { loginUser } from "../redux/slices/userSlice"
import { LoaderIcon } from "@animateicons/react/lucide";


export function LoginForm({
  className,
  ...props
}) {
   const [formData, setFormData] = useState({
      email:"",
      password:"",
    })
    const loading=useSelector(state=>state.user.loading)
    const dispatch=useDispatch()
    const navigate=useNavigate()

    const handleChange =(e)=>{
    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    })
  }
  const handleSubmit=async(e)=>{
      e.preventDefault()
      try {
        const res=await dispatch(loginUser(formData))
        if(loginUser.fulfilled.match(res)){
          toast.success("login successfull")
          setFormData({
         email:"",
         password:""
       })
       navigate("/Dashboard")

        }else{
      toast.error("something went wrong")
    }
      } catch (error) {
         toast.error(error)
      }
    }
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Forgot your password?
                  </a>
                </div>
                <Input id="password" type="password" required  name="password"
                  value={formData.password}
                  onChange={handleChange}/>
              </Field>
              <Field>
                {loading? <Button disabled><LoaderIcon
  size={64}
  duration={10}
  color="#ffffff"
/> Login</Button>: <Button type="submit">Login</Button>}
               
                <Button variant="outline" type="button">
                  Login with Google
                </Button>
                <FieldDescription className="text-center">
                  Don&apos;t have an account?  <Link to={"/signup"}>Sign up</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
