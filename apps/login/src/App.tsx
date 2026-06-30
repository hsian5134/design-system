// 登入頁範例 — 純粹消費 @qijenchen/design-system primitives 組合的 auth 頁面。
//
// 真實業務場景:Acme(專案協作 SaaS)的工作帳號登入。對標 GitHub / Linear / Stripe /
// Notion sign-in 頁的世界級結構:置中卡片 + 品牌標 + Email/密碼欄 + 記住我/忘記密碼同列
// + primary 全寬登入 + SSO 次要按鈕 + 註冊 footer。
//
// ── 消費的 SSOT ──────────────────────────────────────────────────────────
//   - Field / FieldLabel / FieldGroup — 表單欄位佈局 + 狀態 context（field.spec.md）
//   - Input — Email(type=email)/ 密碼(type=password)欄,startIcon + endAction 顯隱切換
//   - Button — variant primary（登入,fullWidth）/ secondary（SSO,fullWidth）/ link（忘記密碼 · 註冊）
//   - Checkbox — 「記住我」(label prop)
//   - Separator — 「或」分隔線（flex-1 兩段）
//   - Avatar — 品牌標(square + solid，對齊 apps/template chrome avatar canonical)
//   - 版面間距走 layoutSpace token(loose/tight)、顏色 / 陰影走 semantic utility
//     (bg-canvas / bg-surface / border-divider / text-fg-* / text-h4 / shadow-[var(--elevation-200)])
//
// SSOT 鐵律:只 import `@qijenchen/design-system` public exports,禁修改 DS source。

import { useState } from 'react'
import {
  Avatar,
  Button,
  Checkbox,
  Field,
  FieldGroup,
  FieldLabel,
  Input,
  Separator,
} from '@qijenchen/design-system'
import { Mail, Lock, Eye, EyeOff, Github, Chrome } from 'lucide-react'

export default function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    // Demo only — 真實情境改為呼叫 auth API,失敗時於密碼欄下方渲染 <FieldError>。
    setTimeout(() => setSubmitting(false), 1200)
  }

  return (
    <div className="min-h-screen bg-canvas flex items-center justify-center p-[var(--layout-space-loose)]">
      <div className="w-full max-w-[400px]">
        <main className="rounded-lg border border-divider bg-surface shadow-[var(--elevation-200)] p-[var(--layout-space-loose)]">
          {/* 品牌標 + 標題 */}
          <div className="flex flex-col items-center text-center gap-[var(--layout-space-tight)]">
            <Avatar alt="Acme" size={40} shape="square" color="blue" solid />
            <div>
              <h1 className="text-h4">登入 Acme</h1>
              {/* @layout-space-magic-ok: 副標貼著標題的 typographic 行距,非 consumer layout 間距 */}
              <p className="text-body-sm text-fg-secondary mt-1">輸入您的工作帳號以繼續</p>
            </div>
          </div>

          {/* 登入表單 */}
          <form onSubmit={handleSubmit} className="mt-[var(--layout-space-loose)] space-y-[var(--layout-space-loose)]">
            <FieldGroup>
              <Field required>
                <FieldLabel>工作電子郵件</FieldLabel>
                <Input
                  type="email"
                  autoComplete="email"
                  startIcon={Mail}
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Field>

              <Field required>
                <FieldLabel>密碼</FieldLabel>
                <Input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  startIcon={Lock}
                  placeholder="輸入密碼"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  endAction={{
                    icon: showPassword ? EyeOff : Eye,
                    label: showPassword ? '隱藏密碼' : '顯示密碼',
                    onClick: () => setShowPassword((s) => !s),
                  }}
                />
              </Field>
            </FieldGroup>

            {/* 記住我 + 忘記密碼 同列(GitHub / SaaS 慣用) */}
            <div className="flex items-center justify-between">
              <Checkbox label="記住我" defaultChecked />
              <Button variant="link" size="sm" type="button">
                忘記密碼?
              </Button>
            </div>

            <Button variant="primary" size="md" type="submit" fullWidth loading={submitting}>
              登入
            </Button>
          </form>

          {/* SSO */}
          <div className="my-[var(--layout-space-loose)] flex items-center gap-[var(--layout-space-tight)]">
            <Separator className="flex-1" />
            <span className="text-caption text-fg-muted">或使用以下方式</span>
            <Separator className="flex-1" />
          </div>

          <div className="space-y-[var(--layout-space-tight)]">
            <Button variant="secondary" size="md" fullWidth startIcon={Github}>
              使用 GitHub 繼續
            </Button>
            <Button variant="secondary" size="md" fullWidth startIcon={Chrome}>
              使用 Google 繼續
            </Button>
          </div>
        </main>

        {/* 註冊 footer */}
        <p className="mt-[var(--layout-space-loose)] text-center text-body-sm text-fg-secondary">
          還沒有帳號?
          <Button variant="link" size="sm" type="button">
            建立帳號
          </Button>
        </p>
      </div>
    </div>
  )
}
