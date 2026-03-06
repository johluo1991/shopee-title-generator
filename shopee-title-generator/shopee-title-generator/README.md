# 蝦皮爆款標題生成器

可直接部署到 Vercel 的 Next.js 專案模板。

## 本機啟動

1. 安裝依賴

```bash
npm install
```

2. 建立環境變數

```bash
cp .env.example .env.local
```

填入你的 `OPENAI_API_KEY`。

3. 啟動開發環境

```bash
npm run dev
```

## 一鍵部署到 Vercel

1. 上傳此專案到 GitHub
2. 到 Vercel 匯入 GitHub 專案
3. 在 Environment Variables 新增：

- `OPENAI_API_KEY`

4. 點 Deploy

## 功能

- 商品資訊輸入
- AI 生成爆款標題
- SEO 關鍵字
- 長尾關鍵字
- 蝦皮標籤
- 商品短描述
