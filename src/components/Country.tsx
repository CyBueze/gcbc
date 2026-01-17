import { useState } from 'react'
import PhoneInput from 'react-phone-number-input'
import 'react-phone-number-input/style.css'

import countries from 'world-countries'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import { cn } from '@/lib/utils' // shadcn utility for classnames

// Prepare country options
const countryOptions = countries.map((c) => ({
  label: c.name.common, // displayed name
  value: c.cca2,        // ISO code
  callingCode: c.idd.root + (c.idd.suffixes?.[0] ?? ''), // e.g. 234
}))

export default function CountryPhoneField() {
  const [selectedCountry, setSelectedCountry] = useState('NG') // default
  const [phone, setPhone] = useState<string | undefined>()

  return (
    <div className="space-y-4">
      {/* Country Selector */}
      <Select value={selectedCountry} onValueChange={setSelectedCountry}>
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select country" />
        </SelectTrigger>

        <SelectContent>
          {countryOptions.map((c) => (
            <SelectItem key={c.value} value={c.value}>
              {c.label} (+{c.callingCode})
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Phone Input */}
      <div
        className={cn(
          'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm',
          'focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2'
        )}
      >
        <PhoneInput
          international
          country={selectedCountry}
          value={phone}
          onChange={setPhone}
          defaultCountry={selectedCountry}
          className="flex w-full bg-transparent outline-none placeholder:text-muted-foreground"
          placeholder="Enter phone number"
        />
      </div>
    </div>
  )
}
