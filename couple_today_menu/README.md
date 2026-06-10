# 💕 情侣今日菜单 - 网页版

一个简单的情侣共享菜单网页。一个激活码，两人用。

## 怎么卖

- **一个订单 = 一个激活码**
- **一个激活码可以用 2 次**（你和对象一人激活一次）
- 两人都激活后进入同一个"房间"，互相看到对方点的菜
- 每个激活码绑定 2 台设备，没法给第 3 个人用

## 买家使用流程

1. 你发网址 + 激活码给买家
2. 两人各自打开网址输入同一个激活码
3. 各自激活 → 进入菜单 → 点菜
4. 对方 5 秒内自动看到

## 部署（免费）

### 1. 注册
- **Supabase** (supabase.com) → 免费数据库
- **Vercel** (vercel.com) → 免费托管

### 2. 数据库
- Supabase 建项目 → 记下 URL 和 service_role key
- SQL Editor → 运行 `supabase_schema.sql`
- 导入 activation_codes.json

### 3. 部署
- GitHub 上传项目
- Vercel 导入 → 配环境变量：
  - SUPABASE_URL
  - SUPABASE_SERVICE_KEY

### 4. 生成激活码
```bash
cd admin
python generate_codes.py 100
```
每个码可用 2 次，卖一单给一个码即可。

## 闲鱼售卖
- 定价建议: 9.9~19.9 元
- 买家拍下后，发网址 + 激活码
- 同一个码只能激活 2 台设备，无法倒卖
