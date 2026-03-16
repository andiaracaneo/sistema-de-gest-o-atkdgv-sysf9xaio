import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  id: string
  required?: boolean
}

export function InputField({ label, id, required, ...props }: InputFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>
        {label} {required && <span className="text-destructive">*</span>}
      </Label>
      <Input id={id} required={required} {...props} />
    </div>
  )
}
