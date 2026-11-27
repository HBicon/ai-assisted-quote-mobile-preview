# AI 辅助报价移动端概念原型

基于报价列表和报价详情截图重构的移动端可交互概念稿。

## 在线评审

- 公网原型：https://hbicon.github.io/ai-assisted-quote-mobile-preview/
- 仓库地址：https://github.com/HBicon/ai-assisted-quote-mobile-preview
- Pages 工作流：`.github/workflows/pages.yml`

## 本地预览

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

浏览器访问 `http://127.0.0.1:4173/`。桌面端显示手机框与设计说明；移动端直接铺满视口。

## 交互路径

1. 在待报价列表中切换状态、品牌，或打开组合筛选。
2. 点击任意订单卡片进入详情。
3. 切换订单照片、成色和补充问题项。
4. 点击底部“填写报价”，输入金额或使用快捷调整。
5. 确认报价后查看成功状态并返回列表。

## 文件

- `index.html`：原型入口与全部场景结构。
- `assets/prototype.css`：桌面评审布局与移动端界面样式。
- `assets/prototype.js`：筛选、详情、照片、报价和成功状态交互。
- `assets/*.svg`：自绘脱敏手机示意图。
- `concept-brief.md`：概念范围、假设与待确认事项。

## 数据边界

页面不调用真实接口，不包含真实个人信息、订单号、IMEI、账号头像或生产数据。所有金额、订单和倒计时仅用于交互演示。

## 验证记录

- 2026-11-27：通过 Chrome 自动化检查 390px、320px、平板和桌面视口，无横向溢出。
- 2026-11-27：筛选、详情、照片切换、报价提交、成功返回和空数据恢复路径通过。
- 2026-11-27：本地与 GitHub Pages 页面控制台无报错，线上入口返回 HTTP 200。
