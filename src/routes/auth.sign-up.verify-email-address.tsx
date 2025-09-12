'use client'

import { createFileRoute } from '@tanstack/react-router'
import { VerifyEmailAddress } from '@clerk/clerk-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export const Route = createFileRoute('/auth/sign-up/verify-email-address')({
  component: VerifyEmailPage,
})

function VerifyEmailPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">验证邮箱地址</CardTitle>
          <CardDescription>请输入发送到您邮箱的验证码</CardDescription>
        </CardHeader>
        <CardContent>
          <VerifyEmailAddress
            appearance={{
              elements: {
                formButtonPrimary: 'bg-primary hover:bg-primary/90',
                footerActionLink: 'text-primary hover:text-primary/80',
              },
            }}
            routing="path"
            path="/auth/sign-up/verify-email-address"
          />
        </CardContent>
      </Card>
    </div>
  )
}
