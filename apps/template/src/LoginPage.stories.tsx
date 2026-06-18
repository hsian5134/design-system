// 登入頁 story — 讓 fork user 在 Storybook / Netlify preview 直接看到 auth 起點範例
// Per M15「product UI flow 必 visual-audit coverable」:登入頁是 full-screen flow,
// 用 layout: 'fullscreen' 讓畫面完整呈現(對齊 App.stories.tsx#Default 慣例)。

import type { Meta, StoryObj } from '@storybook/react'
import LoginPage from './LoginPage'

const meta: Meta<typeof LoginPage> = {
  title: 'Apps/template/Login Page',
  component: LoginPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Login Page 範例 — DS canonical `Field + Input + Checkbox + Button + Separator + Avatar` 組合。\n\n' +
          '客製 `LoginPage.tsx` 內的:\n' +
          '- Brand(Avatar color / 標題文字)\n' +
          '- `handleSubmit` 換成真實 auth logic\n' +
          '- SSO 按鈕(Google / Microsoft)依實際 provider 調整\n\n' +
          'SSOT 鐵律:只 import `@qijenchen/design-system` exports,**禁修改 DS source**。',
      },
    },
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof LoginPage>

export const Default: Story = {
  name: '登入頁 預設',
}
