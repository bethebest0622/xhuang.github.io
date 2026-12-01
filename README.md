# 个人学术主页

一个可直接发布到 GitHub Pages 的静态网页模板。参考 [Yuchen Li 的学术主页](https://yuchenli01.github.io/)中的个人介绍、学术链接、研究方向和论文展示方式。网页使用 HTML、CSS 和原生 JavaScript，无需安装依赖。

## 填写资料

打开 [profile.js](profile.js)，把占位文字换成自己的内容。

| 字段 | 填写内容 |
| --- | --- |
| `name`、`role`、`affiliation` | 姓名、职位或学习阶段、所在机构 |
| `bio` | 一段或多段个人简介，每段写成一个字符串 |
| `photo`、`cv` | 把照片和简历放入 `assets/`，填写如 `assets/profile.jpg`、`assets/cv.pdf` 的相对路径 |
| `email`、`links` | 邮箱地址，以及 GitHub、Google Scholar 等公开链接 |
| `research`、`news` | 研究介绍、关键词和近期动态 |
| `publications`、`projects`、`experience` | 论文、项目以及教育或工作经历 |

新条目可以复制现有条目后修改。外部链接填写完整的 `https://` 地址。本地文件路径区分大小写。照片留空时显示占位图，其他可选字段留空时自动隐藏。把列表设为 `[]` 可隐藏对应栏目及导航。隐藏研究栏目需要同时将 `description` 设为 `""`、`topics` 设为 `[]`。

## 本地预览

用浏览器打开 [index.html](index.html)，修改后刷新页面即可。也可以在项目目录启动本地服务器。

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

然后访问 <http://127.0.0.1:8000/>。

## 发布到 GitHub Pages

1. 在你的 GitHub 账号下创建一个空仓库。要使用 `https://用户名.github.io/` 作为主页地址，仓库须命名为 `用户名.github.io`。用普通项目仓库也可以，网址是 `https://用户名.github.io/仓库名/`。
2. 在本项目目录运行下面的命令，将示例中的用户名和仓库名替换为你的实际值。如果已设置好 `origin`，直接推送即可。
3. 在 GitHub 仓库的 **Settings → Pages** 下，将来源设为 **Deploy from a branch**，选择 **main** 与 **/(root)**，然后保存。GitHub 在同一页面显示部署后的网站地址。[GitHub Pages 官方配置说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

```bash
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

如果已经修改了资料，先用 `git add profile.js assets/` 和 `git commit -m "Update profile"` 提交，再执行 `git push`。
