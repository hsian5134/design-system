// 登入頁 product 範例 story — fork user 在 Storybook 直接看到完整 auth 頁起點。
// 純消費 @qijenchen/design-system primitives(Field / Input / Button / Checkbox / Separator / Avatar)。

import type { Meta, StoryObj } from '@storybook/react'
import App from './App'

const meta: Meta<typeof App> = {
  title: 'Apps/login/Login Page',
  component: App,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          '登入頁 — DS primitives 組合的世界級 auth 頁(對標 GitHub / Linear / Stripe / Notion sign-in)。\n\n' +
          '客製 `App.tsx` 內的:\n' +
          '- 品牌標(`Avatar` 名稱 / 色)與標題文案\n' +
          '- `handleSubmit` 改為呼叫真實 auth API(失敗時於密碼欄下方渲染 `<FieldError>`)\n' +
          '- SSO providers(GitHub / Google → 換成實際 OAuth 入口)\n\n' +
          'SSOT 鐵律:只 import `@qijenchen/design-system` exports,**禁修改 DS source**。',
      },
    },
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof App>

export const Default: Story = {
  name: '登入頁',
}
