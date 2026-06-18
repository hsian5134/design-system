// 登入頁面 — 消費 DS canonical components + tokens
// SSOT 消費:
//   - Button (packages/design-system/src/components/Button)
//   - Field + Input (packages/design-system/src/components/Field + Input)
//   - Checkbox (packages/design-system/src/components/Checkbox)
//   - Separator (packages/design-system/src/components/Separator)
//   - Avatar (packages/design-system/src/components/Avatar)
//   - tokens: --layout-space-*, bg-surface, text-fg-*, border-divider

import { useState } from 'react'
import {
  Button,
  Field,
  Input,
  Checkbox,
  Separator,
  Avatar,
  TooltipProvider,
} from '@qijenchen/design-system'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    // 替換為真實 auth logic
    setTimeout(() => setLoading(false), 1500)
  }

  return (
    <TooltipProvider delayDuration={500}>
      <div className="min-h-screen bg-bg flex items-center justify-center px-4">
        <div className="w-full max-w-[400px]">
          {/* Logo + Brand */}
          <div className="flex flex-col items-center gap-3 mb-8">
            <Avatar alt="Acme Product" size={40} shape="square" color="blue" solid />
            <div className="text-center">
              <h1 className="text-h4 font-semibold text-fg-primary">歡迎回來</h1>
              <p className="text-body text-fg-secondary mt-1">登入你的 Acme Product 帳號</p>
            </div>
          </div>

          {/* Login Card */}
          <div className="bg-surface border border-divider rounded-xl p-[var(--layout-space-loose)]">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <Field label="電子郵件" htmlFor="login-email">
                <Input
                  id="login-email"
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </Field>

              <Field
                label="密碼"
                htmlFor="login-password"
                rightElement={
                  <button
                    type="button"
                    className="text-caption text-fg-accent hover:underline focus-visible:outline-none"
                  >
                    忘記密碼？
                  </button>
                }
              >
                <Input
                  id="login-password"
                  type="password"
                  placeholder="輸入你的密碼"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
              </Field>

              <div className="flex items-center gap-2">
                <Checkbox
                  id="remember-me"
                  checked={rememberMe}
                  onCheckedChange={(v) => setRememberMe(v === true)}
                />
                <label
                  htmlFor="remember-me"
                  className="text-body text-fg-secondary cursor-pointer select-none"
                >
                  記住我
                </label>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="md"
                className="w-full mt-1"
                loading={loading}
              >
                登入
              </Button>
            </form>

            <div className="flex items-center gap-3 my-4">
              <Separator className="flex-1" />
              <span className="text-caption text-fg-muted">或</span>
              <Separator className="flex-1" />
            </div>

            <div className="flex flex-col gap-2">
              <Button variant="secondary" size="md" className="w-full">
                使用 Google 帳號繼續
              </Button>
              <Button variant="secondary" size="md" className="w-full">
                使用 Microsoft 帳號繼續
              </Button>
            </div>
          </div>

          <p className="text-center text-body text-fg-secondary mt-5">
            還沒有帳號？{' '}
            <a href="#" className="text-fg-accent hover:underline">
              免費註冊
            </a>
          </p>
        </div>
      </div>
    </TooltipProvider>
  )
}
