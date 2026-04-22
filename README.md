# 自我介绍网站（纯静态）

这是一套**适合放在简历里的个人介绍/作品集**模板：纯 `HTML/CSS/JS`，无需构建，打开即用，适合部署到 **GitHub Pages**。

## 如何本地预览

最简单：直接双击打开 `index.html` 也能看。

更推荐（避免某些浏览器限制）：用本地静态服务器。

```bash
cd intro-site
python3 -m http.server 5173
```

然后访问：`http://localhost:5173`

## 如何改成你的内容

打开 `main.js`，修改顶部的 `data` 对象即可：

- `name / title / badge / description`
- `keywords`：Hero 区域的小标签
- `highlights`：3 张“亮点卡片”
- `projects`：项目卡片（建议 3–6 个）
- `experience`：经历时间线
- `contact`：联系方式与外链

## 部署到 GitHub Pages（推荐）

1. 新建一个仓库，比如 `yourname.github.io`（也可以普通仓库）
2. 把 `intro-site/` 里的文件上传到仓库（或把仓库根目录设为这几个文件）
3. GitHub → Settings → Pages  
   - Source: Deploy from a branch  
   - Branch: `main` / `/ (root)`（或选择 `/docs`，看你怎么放）
4. 等 1–3 分钟就会生成一个公开网址

> 注意：如果你把视频文件直接放仓库，体积可能会很大（GitHub/加载速度都可能受影响）。
> 建议把视频放到外链（网盘/对象存储/视频平台），网页里只放封面图 + 外链播放（我已按这个方式改好了）。

## 下一步：我可以怎么帮你

你把**简历 PDF/作品集截图**上传后，我可以：

- 把文案改成更像“简历语言”的版本（结果导向、量化、岗位关键词更足）
- 根据你的岗位与内容做信息结构：项目筛选、排序、要点提炼
- 把插画/配色做成“专属风格”（你给 1–2 个参考即可）
- 加你需要的功能：中英切换、下载简历按钮、项目筛选、查看详情页等
