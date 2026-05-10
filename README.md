# 人生不过三万天 Web App

这是可部署到 Vercel 的静态网页版本，不依赖服务器，不依赖构建工具，数据保存在浏览器本地 `localStorage`。

已补齐接近 iOS 端的核心功能：首次启动设置、今日人生卡、一日一修、任务刷新保护、周易 64 卦每日一签、愿望池详情、感恩历史、修为系统、等级剧情、人生人设、人生四季、数据统计、图卡模板库、图卡下载、设置、关于、隐私说明。

## 本地预览

```bash
python3 -m http.server 4173
```

然后打开：

```text
http://localhost:4173
```

## 部署到 Vercel

如果本机已安装并登录 Vercel CLI：

```bash
vercel --prod
```

如果没有安装：

```bash
npm i -g vercel
vercel login
vercel --prod
```
