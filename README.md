# 逐空之域小镇官网

一个完整可运行的 React + Vite + TypeScript + Tailwind CSS 多页面网站项目，用于展示 Minecraft 小镇“逐空之域”。

## 功能

- 天蓝色清爽 Hero、小镇公告和真实信息卡
- 小镇背景、起名来源、设施清单和规则
- 真实成员册、成员详情、成员档案提交
- 入会申请表单，包含鞘翅、30h、开麦和审核群说明
- 团建游戏页面
- 专属面板服务器介绍
- 管理后台模拟登录、审核申请、审核成员档案、删除成员
- 使用 localStorage 保存模拟数据，方便以后替换成后端接口

## 运行

```bash
npm install
npm run dev
```

打开终端显示的本地地址即可访问网站。

## 管理后台

默认管理员账号：

```text
账号：admin
密码：123456
```

## 数据说明

数据保存在浏览器 localStorage 中。首次打开网站会自动写入示例成员数据。

如果想恢复初始数据，可以在浏览器开发者工具中清除本站 localStorage 后刷新页面。

## 项目结构

```text
src/
  assets/          主视觉图片等静态资源
  components/      全站通用组件
  data/            示例数据
  pages/           页面组件
  types/           TypeScript 类型
  utils/           localStorage 工具函数
```
