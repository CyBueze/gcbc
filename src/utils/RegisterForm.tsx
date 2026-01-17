import { useForm } from '@tanstack/react-form'
import {z} from 'zod'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'
import PhoneInput from 'react-phone-number-input'
import 'react-phone-number-input/style.css'
import countriesData from 'world-countries'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from "@/components/ui/textarea"
import {Button} from '@/components/ui/button'


const countries = countriesData
  .map((country) => ({
    name: country.name.common,
    cca2: country.cca2,
  }))
  .sort((a, b) => a.name.localeCompare(b.name))




interface RegisterForm{
  fullname: string
  email: string
  phone: string
  location: string
  expectations: string
}

const defaultValues: RegisterForm = {
  fullname: "",
  email: "",
  phone: "",
  location: "NG",
  expectations: ""
}

const registerFormSchema = z.object({
  fullname: z.string().min(3, 'Name is required'),
  email: z.string().email('Email is invalid. Use a valid email'),
  phone: z.string().min(6, 'Please input a valid phone number'),
  location: z.string().min(1, 'Select a country'),
  expectations: z.string().min(10, 'Please write a more detailed description of your expectations'),
})


export default function RegisterForm({onComplete}: {onComplete: (data)=> void}){
  
  const form = useForm({
    defaultValues: defaultValues,
    validators: {
      onChange: registerFormSchema,
    },
    onSubmit: async ({ value }) => {
      // Do something with form data
      console.log(value)
      onComplete(value)
    },

  })

  
  return (
    <>
    <div>
      <form className="space-y-4" 
      onSubmit={(e)=>{
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}>
        <form.Field 
        name="fullname"
        children = {(field)=>{
          return (
            <>
              <Label htmlFor="fullname" className="my-2">Fullname</Label>
              <Input 
              type="text" 
              placeholder="What is your name?"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              />
              {!field.state.meta.isValid && field.state.meta.isDirty && field.state.meta.errors.map((error, i)=>(
                <p key={i} className="text-red-500 text-xs my-1">{error.message}</p>
                ))}
            </>
          )
        }}
        />
        
        <form.Field 
        name="email"
        children = {(field)=>{
          return (
            <>
              <Label htmlFor="email" className="my-2">Email</Label>
              <Input 
              type="email" 
              placeholder="hello@example.com"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              />
              {!field.state.meta.isValid && field.state.meta.isDirty && field.state.meta.errors.map((error, i)=>(
                <p key={i} className="text-red-500 text-xs my-1">{error.message}</p>
                ))}
            </>
          )
        }}
        />
        
        <form.Field 
        name="phone"
        children = {(field)=>{
          return (
            <>
              <Label htmlFor="phone" className="my-2">Phone Number</Label>
              <div className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
                <PhoneInput
                  international
                  countryCallingCodeEditable={false}
                  defaultCountry="NG"
                  placeholder="Enter phone number"
                  value={field.state.value}
                  onChange={(val) => field.handleChange(val ?? '')}
                  className="flex w-full border-0"
                  />
              </div>
              {!field.state.meta.isValid && field.state.meta.isDirty && field.state.meta.errors.map((error, i)=>(
                <p key={i} className="text-red-500 text-xs my-1">{error.message}</p>
                ))}
            </>
          )
        }}
        />
        
        
         <form.Field 
        name="location"
        children = {(field)=>{
          return (
            <>
              <Label htmlFor="location" className="my-2">Location</Label>
              <div className="w-full">
              <Select
                value={field.state.value}
                onValueChange={(value) => field.handleChange(value)}
                
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
        
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country.cca2} value={country.cca2}>
                      {country.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              </div>
              {!field.state.meta.isValid && field.state.meta.isDirty && field.state.meta.errors.map((error, i)=>(
                <p key={i} className="text-red-500 text-xs my-1">{error.message}</p>
                ))}
            </>
          )
        }}
        />
        
        <form.Field 
        name="expectations"
        children = {(field)=>{
          return (
            <>
              <Label htmlFor="expectations" className="my-2">What are your expectations from GCBC?</Label>
              <Textarea
              placeholder="Write down your expectations as detailed as possible..."
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              className="w-full"
              rows = {5}
              />
              {!field.state.meta.isValid && field.state.meta.isDirty && field.state.meta.errors.map((error, i)=>(
                <p key={i} className="text-red-500 text-xs my-1">{error.message}</p>
                ))}
            </>
          )
        }}
        />
        
        <Button className="w-full" type="submit">Submit</Button>
      </form>
    </div>
    </>
  )
}