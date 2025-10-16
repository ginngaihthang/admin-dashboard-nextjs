"use client"

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {z} from 'zod'

const schema = z.object({
  username: z.string()
  .min(3, { message: "Usernam must be at least 3 characters long " })
  .max(20, { message: "Username must be at most 20 characters long" }),
  email: z.string().email({message:"Invalid email address"}),
  password: z.string().min(8, {message: "Password must be at least 8 characters long!"}),
  firstName: z.string().min(1, {message: "First name is required!"}),
  lastName: z.string().min(1, {message: "last name is required!"}),
  phone: z.string().min(1, {message: "Phone is required!"}),
  address: z.string().min(1, {message: "Address is required!"}),
  birthdaay: z.date().min(1, {message: "Birthday is required!"}),
  gender: z.enum(["male", "female"], {message: "Gender is required!"}),
  img: z.instanceof(File, {message: "IMage is required!"}),
});


const TeacherForm = ({type, data}: {type: "create" | "update"; data?: any}) => {

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(schema),
    });

    const onSumit = handleSubmit((data) => {
        console.log(data);
    })
    return (
    <div>
        <form onSubmit={onSumit} className="flex flex-col gap-8">
            <h1 className="text-xl font-semibold">Ceate a ne teacher</h1>
            <span className="text-xs text-gray-400 font-medium">Authentication Information</span>
            <input type="text" {...register("username")} className='ring-[1.5px] ring-gray-300 p-2 rounded-md text-sm'/>
           {errors.username?.message && <p className='text-xs text-red-400'>{errors.username?.message.toString()}</p>}
            <span className="text-xs text-gray-400 font-medium">Personal Information</span>
            <button className="bg-blue-400 text-white p-2 rounded-md">
                {type === "create" ? "Create Teacher" : "Update Teacher"}
            </button>
        </form>
    </div>
  )
}

export default TeacherForm
