import * as React from 'react'
import { SignIn } from '@clerk/clerk-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'

interface LoginModalProps {
  children?: React.ReactNode
  trigger?: React.ReactNode
}

export function LoginModal({ children, trigger }: LoginModalProps) {
  const [open, setOpen] = React.useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="default" size="sm">
            登录
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md p-0">
        <div className="p-6">
          <SignIn
            appearance={{
              elements: {
                formButtonPrimary: 'bg-primary hover:bg-primary/90',
                footerActionLink: 'text-primary hover:text-primary/80',
              },
            }}
            routing="path"
            path="/auth/sign-in"
            signUpUrl="/auth/sign-up"
            afterSignInUrl="/"
            afterSignUpUrl="/"
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}
