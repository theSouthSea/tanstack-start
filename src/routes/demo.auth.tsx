import { createFileRoute } from '@tanstack/react-router'
import { LoginModal } from '@/components/auth/login-modal'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/demo/auth')({
  component: AuthDemoPage,
})

function AuthDemoPage() {
  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">认证组件演示</h1>

        <div className="grid gap-6">
          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-4">登录弹窗组件</h2>
            <p className="text-muted-foreground mb-4">
              点击下方按钮打开登录弹窗
            </p>
            <LoginModal>
              <Button variant="default" size="lg">
                打开登录弹窗
              </Button>
            </LoginModal>
          </div>

          <div className="p-6 border rounded-lg">
            <h2 className="text-xl font-semibold mb-4">认证页面链接</h2>
            <div className="flex gap-4">
              <Button variant="outline" asChild>
                <a href="/auth/sign-in">前往登录页面</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="/auth/sign-up">前往注册页面</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
