# GitHub Pages 上传说明

这个包是给 GitHub Pages 用的源码包。

## 怎么用

1. 在 GitHub 新建一个仓库。
2. 解压这个包。
3. 把解压出来的所有内容拖进 GitHub 仓库页面上传。
4. 进入仓库 `Settings` -> `Pages`。
5. `Source` 选择 `GitHub Actions`。
6. 等待 Actions 自动构建完成。

部署成功后，访问地址一般是：

```text
https://你的GitHub用户名.github.io/仓库名/
```

## 不需要手动上传

不用上传 `node_modules`，GitHub Actions 会自动安装依赖。

不用上传 `dist`，GitHub Actions 会自动构建。
