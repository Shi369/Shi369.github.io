---
title: 【Git篇】02｜渐入佳境
date: 2026-12-23 20:00:00
updated: 2026-12-23 20:00:00
cover: https://img.watech.top/blog/1223.png
tags: Git
categories: 学习
---

# 前言
这几天利用空闲的时间把《Pro Git》通读了一遍，给我最大的感受是这本书不适合新手阅读，比较难懂，但作为一本官方的参考书籍绝对可以放在第一位，所有的方法都讲的很仔细。

今天通过交互式的学习网站[learn Git Branching](https://learngitbranching.js.org/?locale=zh_CN)来快速上手实践git的使用。

在实操过程中，我发现因为前期的基础不牢，且学习思路比较混乱，导致很多概念和命令不是很理解，所以我习惯性的在bilibili上找了几个视频进行补学，耗时不长，每个视频平均都在几十分钟，推荐你跟着我逐一观看。[【Git+Github核心概念大串讲，从零到一全攻略，详细实战教程】](https://www.bilibili.com/video/BV1ySLc6QEcB?vd_source=b3e1df473dc6773981ff97dbc918cd95)

**课程笔记：**
### Git + GitHub 核心概念大串讲｜学习笔记

> **一句话总览**：Git 在本地用 commit 快照和分支指针管理版本；GitHub 在云端托管 Git 仓库，用 fork、Pull Request、code review 把多人的改动汇合起来。理解这些概念，就能用自然语言和 commit ID 指挥 AI，而不必死背命令。

**全片主线**：Git / GitHub 是什么 → 环境准备与初始化 → Commit → Branch / HEAD / Worktree → 四个分区与远端同步 → GitHub 仓库页 → 多人协作 → cherry-pick / stash / rebase。

#### 1. Git 与 GitHub：先分清「工具」和「平台」

| 名称 | 是什么 | 核心作用 |
| --- | --- | --- |
| **Git** | 开源、免费的版本控制**工具** | 在本机记录提交、分支、回退等版本历史 |
| **GitHub** | 基于 Git 的代码托管与协作**平台** | 存放远端仓库，并提供 Issue、Fork、PR 等协作功能 |
| **本地仓库** | 自己电脑上的仓库 | 保存本地的提交历史与版本控制数据 |
| **远端仓库** | 服务器上的仓库 | 备份、分享代码，让多人围绕同一个仓库协作 |

- **为什么需要版本控制**：就像毕业论文会存「第一版、第二版、最终版、打死不改最终版」，我们需要能找回某个历史版本。项目有成千上万个文件、许多人同时修改时，纯靠手工复制文件夹已经不现实，Git 就是为解决这个问题而生的。
- 一个文件夹被 Git 管理后，就是一个 **Git 仓库**，根目录会出现隐藏的 `.git` 目录，用来保存版本控制信息；删除 `.git` 就等于取消 Git 对这个文件夹的管理（不要随意删除）。
- **commit（提交）** 是版本控制的基本单元：每次提交都记录当时所有文件状态的一张**快照**。提交多了，就形成一条可回溯的历史链路。
- 本地仓库可以上传到远端服务器，成为**远端仓库**。除了 GitHub，同类服务还有 GitLab、Bitbucket、Gitee 等。
- **GitHub = Git + Hub**。`hub` 是「中心、汇聚」的意思：全球开发者把一个个 Git 仓库放到 GitHub，使它成为代码仓库的集合与协作平台。
- GitHub 仓库分为**公开仓库**和**私有仓库**。公开仓库可被搜索、浏览，很多人会把它当作开源项目来学习；使用时仍需遵守项目的开源许可证。私有仓库只有有权限的人能看到。Linux、Python、Nginx 等知名开源项目都托管在 GitHub 上。

> **记住**：Git ≠ GitHub。没有 GitHub，Git 仍可在本地正常做版本控制；GitHub 只是使用 Git 的最流行托管平台之一。

#### 2. 开工准备：安装、初始化与 `.gitignore`

- **准备清单**：安装 Git、VS Code，准备至少一个 AI Agent（视频用 Codex 演示，也可用 Claude Code），并注册、登录 GitHub。
- **安装 Git**：
  - Windows：从 Git 官网下载对应安装包并一路安装。
  - macOS：在终端执行 `xcode-select --install` 安装命令行工具包（内含 Git）。
  - 用 `git --version` 验证安装成功。
- **AI 首推流程（视频演示）**：
  1. 新建一个空文件夹，在 Codex 中打开它。
  2. 对 AI 说：「把这个文件夹初始化成 git 项目，并推送到 GitHub 上面。」
  3. 在 GitHub 右上角点击 **New** 创建 repository（存储库），复制仓库地址给 AI。
  4. 按提示在浏览器登录 GitHub 并授权，AI 就会完成初始化与首次推送。
- **`git init`**：把一个文件夹初始化成 Git 仓库，是使用 Git 的第一步。在 VS Code 里对应 **Source Control → Initialize Repository**。初始化后文件夹中会出现 `.git`。
- **`.gitignore`**：声明哪些文件不该被 Git 管理，最好在初始化时就创建。
  - 不要提交存放密钥的 `.env` 等文件，更不要上传到 GitHub。
  - 例如 Node.js 项目的 `node_modules/` 是第三方依赖，可随时 `npm install` 重装，通常写进 `.gitignore`；末尾的 `/` 表示这是目录。
  - 可以这样对 AI 说：「把这个目录进行 Git 初始化，注意把不需要的内容都排除掉。」AI 会顺便生成 `.gitignore`。

> **安全提醒**：如果密钥已经进入过提交历史，只删掉当前文件并不等于从历史中消失；应立即作废并更换密钥。

#### 3. Commit：每次提交都是可回溯的快照

- 每次 `commit` 会记录仓库**此时所有文件的状态快照**；多次提交串成历史链路，就能找回任意历史版本、查看谁改了什么。
- **commit message** 是提交摘要，要说清「这次提交做了什么」。
- **commit ID 是哈希值**（commit hash），Git 自动计算，在仓库里唯一：
  - 长 ID 和短 ID 指向同一次提交；短 ID 通常取长 ID 的前 7 位左右，方便展示和引用。
  - 和 AI 沟通时优先报 **commit ID**，比「删苹果那次提交」更精确。
- VS Code 的 **Source Control → Graph** 能看到提交链路；点开某次提交能看它改了哪些文件，也可以右键某次提交选择 **Checkout (Detached)** 查看当时的代码。
- **AI 协作习惯**：让 AI 每完成一个小功能就提交一次。若改动不符合预期，可以丢弃；若已经提交，则可以回退。小步提交能让历史清晰、出错也好恢复。

**三种「后悔药」与一种比较工具**

| 你的需求 | 视频中的操作 / 命令 | 结果与边界 |
| --- | --- | --- |
| 放弃**还没 commit** 的修改【快捷】 | VS Code 的 `Discard Changes` | 把文件恢复到上次提交的状态；未提交的修改会丢失 |
| 把仓库直接退回某个历史提交，后面的提交都不要 | 对 AI 说「把仓库还原到 `<commit-id>` 的状态，后面的提交都不要了」；底层通常是 `git reset --hard <commit-id>` | 会移动分支并丢弃后续提交与未提交改动。**仅适合个人分支或尚未共享的提交**；若提交已推送，需要强制推送覆盖远端，可能弄丢别人的代码，多人协作分支禁用 |
| 撤销某一次提交，但保留其他提交【快捷】 | 对 AI 说「把 `<commit-id>` 的改动撤销，其他提交保持不变」；底层通常是 `git revert <commit-id>` | 会生成一个新的**反向提交**抵消那次改动，历史仍保留。多人协作分支优先使用 |
| 比较两次提交改了什么 | 对 AI 说「比较 `<commit-A>` 和 `<commit-B>` 的区别」；底层通常是 `git diff <commit-A> <commit-B>` | 只查看差异，不改动仓库 |

> 视频金句：**「言者所以在意，得意而忘言」**——理解 Git 操作的本意和原理，比死记命令更重要。

#### 4. Branch、HEAD 与 Worktree：隔离并行开发

##### 4.1 Branch 分支：不同开发线

- 分支就是仓库的不同**开发线**。默认分支通常叫 `main` 或 `master`，是主干分支（以仓库实际使用的名称为准）。
- **分支不是复制一份代码**，而是指向某次提交的指针；新建分支后，在该分支上的新提交不会影响其他分支。切换回 `main` 时，看不到 `feature` 分支上的新修改。
- 每个开发者或 Agent 都可以创建自己的分支，在分支上开发；完成后用 **merge（合并）** 把分支合回主干。
- 可以在当前分支基础上建新分支，也可以**基于任意一次历史提交创建分支**。后者比直接 Checkout Detached 更安全：有分支管理，可以自由修改。

```text
示例：在 main 上创建 feature 分支
main:     A ── B
                \
feature:         C ── D
```

- 常用操作：在 VS Code 左下角切换/创建分支（Create new Branch），或使用 `git switch -c feature`；合并时先切回目标分支（如 `main`），再执行 `git merge feature`。
- 合并后的分支通常可以删除。Git 不允许删除当前所在的分支，所以要**先切换到别的分支**，再删 `feature`（`git branch -d feature`）。

##### 4.2 HEAD：当前在哪儿

- **HEAD 表示「当前仓库处在哪个提交上」**。在 `main` 分支时，HEAD 指向 `main` 的最新提交；切到 `feature` 就指向 `feature` 的最新提交。
- **分离头指针（detached HEAD）**：右键某次历史提交并 `Checkout (Detached)` 后，HEAD 不再属于任何分支，而是直接指向某个提交。这个状态适合**只看代码、准确的来说是运行代码，单独创建一个沙箱环境供测试开发迭代**，不适合直接改代码，否则新提交可能没有分支引用，容易弄丢。
- 要从历史版本继续改，应该基于该提交**新建分支**；查看完毕想回到最新状态，可切回 `main` / `master`。

##### 4.3 Worktree：同一仓库的多个工作目录

- **Worktree（工作树）** 允许同一个 Git 仓库同时拥有多个关联的工作目录。每个目录检出不同分支，可以在两个文件夹里并行开发，互不干扰；底层共享同一个仓库和历史，最后可以把改动合并回主干。
- 视频演示：Codex 里右键项目选择「创建永久工作树」；Claude Code 可用 `claude --worktree <分支名>` 启动一个工作树环境。
- 对应 Git 命令：`git worktree add <目录> -b <新分支名>`。多开几个终端/窗口分别在不同 worktree 工作，就是让多个 Agent 并行开发的基础。

##### 4.4 Merge conflict：合并冲突

- 两个分支都修改了**同一文件的同一处**时，Git 无法自动判断应保留哪一边，这就是 **merge conflict（合并冲突）**。
- 解决冲突需要人来决定：保留任意一方、保留另一方，或**两边都保留**（并指定顺序）。之后重新提交，合并才能完成。
- 让 AI 合并时，可以明确说：「把两个分支合并进主干，**遇到冲突就停下来**，让我选择怎么处理。」视频中 AI 给出选项，选择「两个都保留，西瓜在前、草莓在后」后，冲突解决并合并成功。

#### 5. 四个分区：Git 命令的「地图」

Git 的大部分操作，本质都是在下面几个区域之间同步文件或提交：

```text
[工作区] ── git add ──▶ [暂存区] ── git commit ──▶ [本地仓库] ── git push ──▶ [远端仓库]
  working               staging / index            local repository            remote repository
                                                                                     │
[当前分支与工作区] ◀── git merge ◀── [本地仓库] ◀── git fetch ────────────────────────┘
```

- **工作区（working directory）**：电脑磁盘上的项目文件夹，你直接编辑的文件在这里。
- **暂存区（staging area，也叫 index）**：commit 之前的「检查点」。先 `git add` 把想要提交的改动放进去，再 `git commit` 提交暂存区的内容。
- **本地仓库（local repository）**：`.git` 中保存的提交历史；`commit` 后改动就进入这里。
- **远端仓库（remote repository）**：GitHub 等服务器上的仓库。只有 `push` 到远端的代码，别人才能看到。

**对应命令**

- `git clone <url>`：把远端仓库复制到本地，同时创建本地仓库和工作区。
- `git add <文件>`：工作区 → 暂存区。
- `git commit -m "说明"`：暂存区 → 本地仓库。
- `git push`：本地仓库 → 远端仓库。
- `git fetch`：把远端的新提交取回本地仓库；还没合并进当前分支，文件不会立刻变化。
- `git merge`：把取回的提交合并进当前分支。
- `git pull`：**等于 `git fetch` + `git merge`**，一步同步远端更新。

> **小细节**：VS Code 点击一键 Commit 时，通常会帮你同时完成 `add` 和 `commit`，所以界面上不强调暂存区。如果想只提交部分文件，可以点文件旁的 `+` 选择 **Stage Changes** 加入暂存区，再提交暂存区中的内容。

#### 6. 远端仓库实战：clone、push、pull

**绑定本地仓库和远端仓库的两种方法**

1. **先有远端，再 clone 到本地**：在 GitHub 点击 New 创建仓库（可选择公开/私有，是否添加 README、`.gitignore`、开源许可证），复制仓库地址，在 VS Code 中选择克隆并粘贴地址。克隆会同时得到本地仓库和工作区。
2. **先有本地仓库，再推送到远端**：先 `git init` 并完成一次 commit，再在 VS Code 点击 **Publish** / `git push`。命令行可写为 `git remote add origin <url>` 和 `git push -u origin main`。

**几个关键认知**

- `origin` 是远端仓库的默认名字。**`origin/main` 是远端跟踪分支**，`main` 是本地分支。
- 本地比远端多了提交，界面会出现**向上箭头**（提示推送）；远端有本地没有的提交，会出现**向下箭头**（提示拉取）。两边一致时就是同步状态。
- 也可以直接在 GitHub 网页上新建或修改文件并提交，这会在远端产生一个新提交；本地必须 `pull` 才能看到。
- **推送权限**：只有仓库拥有者或被添加为协作者的人才能直接 `push`；不能往别人的仓库里直接 `push`。想向别人的开源项目贡献代码，就要用下一节的 Fork + Pull Request。
- **发起 Pull Request 前，先把上游主干的最新改动同步到自己的 feature 分支并解决冲突，再推送、再创建 PR**。

#### 7. 读懂 GitHub 仓库页

仓库地址的规则是：`github.com/<用户名>/<仓库名>`。

| 页面元素 | 用途 |
| --- | --- |
| **Code / 代码库** | 查看项目源代码；每个文件后显示最近一次 commit message 和更新日期；右上角 Code → Download ZIP 可打包下载，也可复制地址 clone；长时间不更新的项目可能已无人维护 |
| **README** | 项目说明，GitHub 会自动读取并显示在仓库首页；通常介绍项目做什么、解决什么问题、如何安装运行 |
| **Releases / Assets** | 发布版本、版本号、更新内容和作者打包好的可执行文件/附件 |
| **About** | 项目简介、主题标签、Star 数、开源许可证等 |
| **Star** | 类似「点赞 + 收藏」，反映项目热度 |
| **Fork** | 把项目复刻一份到自己名下，可以自行学习、DIY，再通过 PR 贡献回去 |
| **Issues** | 与作者讨论 bug 或新功能；**Open** 是未解决/讨论中，**Closed** 是已解决/已结束；提问前先搜一搜 |
| **搜索** | GitHub 全局搜索项目的入口 |

**好用的 GitHub 快捷键**

| 按键 | 作用 |
| --- | --- |
| `/` | 打开 GitHub 搜索 |
| `t` | 按文件名快速查找仓库里的文件 |
| `l` | 跳到文件的指定行 |
| `?` | 打开快捷键速查表 |
| `.` | 打开网页版 VS Code（github.dev） |
| `g` 然后 `i` / `c` | 快速进入 Issues / Code 页面 |

**文件页的两个实用功能**

- **git blame**：查看每一行代码最后是谁、在哪次提交中改的。
- **Permalink / Copy permalink**：复制文件的永久链接，分享给其他人。

**云端开发**

- **github.dev**（按 `.` 进入）适合像 VS Code 一样轻量查看、搜索和简单编辑。
- **GitHub Codespaces** 可以申请云端运行环境，在浏览器里运行、调试和修改代码（视频申请了 2 核 8 GB 的环境并运行了 Python 程序）。

#### 8. 多人协作：Fork → Pull Request → Code Review → Merge

**向别人的开源项目贡献代码**

1. **Fork**：在目标开源项目右上角点击 Fork → Create fork，把它复制到自己名下。自己没有原仓库的推送权限，所以不能直接改母项目。
2. **Clone**：复制 **自己 Fork 出来的仓库**地址，克隆到本地。
3. **新建 feature 分支**：动手修改前先建分支，不要直接在 `main` 上改。这样之后从上游同步代码时不容易冲突。
4. **提交并 push**：在 feature 分支上修改、commit，再 push 到自己的 Fork。
5. **同步上游并解决冲突**：如果母项目（上游）也在你修改期间更新了，要先在 feature 分支里把上游 `main` 的最新改动合并进来，并在本地解决冲突。
6. **创建 Pull Request（PR）**：到自己的 Fork 页面点 **Pull requests → New pull request**，特别注意方向是：**自己的 feature 分支 → 原仓库的 `main` 分支**。填写标题和说明后创建。
7. **Code Review**：原仓库维护者在 **Files changed** 里查看 diff，可以留言要求修改，也可以直接 **Merge** 同意合并。
8. **合并完成**：代码进入上游主干，贡献者会出现在仓库的 Contributors 里。

> **Pull Request** 直译是「拉取请求」，更好懂的翻译是「**合并请求**」：它是一个「把我的分支改动合并进另一个分支」的提案。GitLab 中对应的叫 **Merge Request（MR）**。

**如果是同一个团队、已经被加为协作者**

- 管理员在仓库 **Settings → Collaborators → Add people** 搜索并添加对方；对方在收件箱确认邀请后，就有了直接向该仓库 push 的权限。
- 此时可以**省掉 Fork**：直接建 feature 分支 → 修改 → commit → push → 按同样流程创建 PR → 管理员审核 → 合并。
- 无论是否 Fork，都建议走「分支 + PR + Code Review」，不要直接往主干推送。

**Fork 与 Clone 的区别**

- **Fork** 是 GitHub 服务器上的复制：把别人的仓库复制到自己账号名下。
- **Clone** 是下载到本机：把某个 GitHub 仓库（自己的 Fork 或原仓库）复制到本地磁盘。

**命令行对照（以 main 为默认分支为例）**

```bash
git clone <你的 fork 地址>
git switch -c feature
git push -u origin feature               # 修改并 commit 之后
git remote add upstream <上游项目地址>   # 只需配置一次
git fetch upstream
git merge upstream/main                  # 在 feature 分支上同步上游
git push
```

然后在 GitHub 创建 PR，方向是 feature → upstream/main。

#### 9. 进阶操作：cherry-pick、stash、rebase

##### 9.1 cherry-pick：只挑某几次提交

- 场景：`feature` 分支上有三次提交（蔬菜清单、肉类清单、主食清单），只想把「蔬菜」和「主食」这两次提交拿到 `main`，不要「肉类」。
- 做法：复制需要的 commit ID 交给 AI，说「把这两次提交 cherry-pick 进主干」；底层命令是 `git cherry-pick <id1> <id2>`。
- 结果：目标分支只增加被选中的提交内容，其他提交不受影响。cherry-pick 会在目标分支生成**新的提交 ID**。

##### 9.2 stash：临时把未完成的改动存起来

- 场景：在 feature 分支改到一半，临时要切回 `main` 处理急事，又不想把半成品一起带过去。
- `git stash` 会把**没写完、尚未提交**的改动临时存起来；切回 feature 后再 **Pop** 出来继续写。
- 两种处理方式：直接提交半成品，或者使用 stash。stash 适合临时放一放。
- 命令：`git stash push -m "说明"` → 切换分支处理其他事 → 切回后 `git stash pop`。VS Code 中可通过 `…` 菜单的 Stash / Pop Stash 操作。
- **stash 不是暂存区（staging area）**：暂存区是为这次提交挑选内容，stash 是把整个未提交改动临时收纳到另一个地方。
- **相当于vscode的存储，在分支里面更改后（未提交，放进暂存区），切换分支，主分支里面看不到任何改动。当切换进入分支，手动弹出存储即可恢复之前的进度。**

##### 9.3 rebase：更换分支的「地基」

场景：feature 分支只有一次提交 `C2`，main 分支后来多了 `C3、C4、C5`。在 feature 分支上执行 `git rebase main`：

```text
执行前：
main:    A ── B ── C3 ── C4 ── C5
                  \
feature:           C2

执行后：
main:    A ── B ── C3 ── C4 ── C5
                                  \
feature:                           C2'
```

- rebase 会把自己的提交**重新应用到目标分支的最新提交之后**。`C2` 变成了 `C2'`（内容相同，但提交 ID 变了）。
- 从结果看，像是「把 main 的更新整合进了 feature」；从分支角度看，是把 feature 的根基改到了 main 上，所以叫「变基」。
- **优点**：不会产生 `Merge branch ...` 这样的 merge commit，历史更干净、线性。
- **代价**：历史被改写。若分支已经推送到远端，需要强制推送（如 `git push --force`）；视频明确提醒：**强制推送只适合只有自己使用的分支，多人共享分支绝对不能强推，否则可能覆盖别人的代码**。更稳妥的写法是 `git push --force-with-lease`，但仍需确认远端没有别人的新提交。

| 对比 | merge | rebase |
| --- | --- | --- |
| 做法 | 合并两条历史 | 把当前分支的提交重放到新基底上 |
| 历史形态 | 保留分叉，通常产生 merge commit（可快进时例外） | 线性，不产生 merge commit |
| 提交 ID | 原有提交保持不变 | 被重放的提交会生成新 ID |
| 适用场景 | 共享分支、需要保留合并记录 | 个人/未共享分支整理历史；共享分支不要强推 |

#### 10. 自然语言 → Git 动作速查

> 下表把视频里「让 AI 做事」的说法和底层命令放在一起，方便复习。视频主要用 VS Code 按钮和 AI Agent 演示，不需要真的背命令。

| 想做什么 | 可以直接对 AI 说 | 底层通常用到 |
| --- | --- | --- |
| 初始化仓库 | 「把这个目录初始化成 Git 仓库，并排除 `.env`、`node_modules/` 等不需要的内容」 | `git init`、`.gitignore` |
| 查看当前状态 | 「看一下现在哪些文件有改动、在哪个分支」 | `git status` |
| 提交改动 | 「把这些改动提交，commit message 说明做了什么」 | `git add`、`git commit -m` |
| 查看历史 | 「看一下提交历史，谁在什么时候改了什么」 | `git log --oneline --graph` |
| 比较两次提交 | 「比较 `<A>` 和 `<B>` 两次提交的差异」 | `git diff <A> <B>` |
| 回到某个历史提交并丢弃后面的提交 | 「把仓库还原到 `<commit-id>` 的状态，后面的提交都不要了」 | `git reset --hard <commit-id>` ⚠️ |
| 撤销某次提交但保留其余历史 | 「把 `<commit-id>` 的改动撤销，其他提交不变」 | `git revert <commit-id>` |
| 新建 / 切换分支 | 「基于 main 创建并切换到 feature 分支」 | `git switch -c feature` |
| 合并分支 | 「把 feature 合并进 main，遇到冲突停下来让我选」 | `git merge feature` |
| 从某次历史提交继续开发 | 「基于 `<commit-id>` 创建一个新分支」 | `git switch -c feature <commit-id>` |
| 在独立目录并行开发 | 「给 feature 创建一个工作树，不要影响当前目录」 | `git worktree add <目录> -b <分支>` |
| 克隆仓库 | 「把这个 GitHub 仓库克隆到本地」 | `git clone <url>` |
| 同步远端 | 「把远端最新改动拉下来并合并到当前分支」 | `git pull`（`fetch` + `merge`） |
| 推送本地提交 | 「把我的提交推到远端分支」 | `git push` |
| 只挑几次提交 | 「把这两个 commit cherry-pick 进 main」 | `git cherry-pick <id1> <id2>` |
| 临时保存未完成改动 | 「先 stash 起来，切回 main 处理别的事，再切回来 pop」 | `git stash push -m "..."`、`git stash pop` |
| 把 main 的最新改动变基到 feature 上 | 「把 feature rebase 到 main 上」 | `git rebase main` |
| 将 repo 更新到上游 | 「把上游 main 的最新改动同步进当前 feature 分支」 | `git fetch upstream`、`git merge upstream/main` |

#### 11. 最后记住这 5 条

1. **Git 管本地版本，GitHub 做远端托管与协作**；Git 不等于 GitHub。
2. **小步 commit，写清 message，交流时报 commit ID**；commit 是可回溯的快照。
3. **在 feature 分支上干活**：分支只是指针，不是复制代码；HEAD 分离时只读，想改就从历史提交建分支。
4. **共享分支安全优先**：还没提交的改动用 discard；多人共用的历史用 revert；`reset --hard` 和强制推送只留给个人分支。
5. **贡献开源的标准路径**：Fork → 建分支 → 提交 → 同步上游 → PR → Code Review → Merge；有写权限的协作者可跳过 Fork，但流程仍应保留。

**自测**

1. Git 和 GitHub 有什么区别？→ Git 是版本控制工具，GitHub 是托管 Git 仓库的协作平台。
2. 新建分支会复制全部文件吗？→ 不会，分支只是指向提交的指针。
3. `git fetch` 后为什么看不到新文件？→ 它只把远端提交取回本地仓库，还要 `merge`（或直接 `pull`）。
4. `reset --hard` 和 `revert` 怎么选？→ 个人/未共享分支要回退历史可用 reset；共享分支要撤销某次提交应优先用 revert。
5. merge 和 rebase 的区别？→ merge 合并两条历史，保留分叉；rebase 把提交重放到新基底，历史更线性，但会改写提交 ID。
6. 暂存区和 stash 是一回事吗？→ 不是。暂存区为本次提交挑选内容；stash 临时保存未提交改动。
7. Fork 和 clone 有什么区别？→ Fork 是 GitHub 上的复制，clone 是把仓库下载到本地。
8. Pull Request 的合并方向是什么？→ 通常是自己 Fork 的 feature 分支 → 上游的 main 分支。

**附：原视频章节时间轴**

| 起始时间 | 章节 | 链接 |
| --- | --- | --- |
| 00:00 | 引言 | [观看](https://www.bilibili.com/video/BV1ySLc6QEcB?t=0) |
| 00:50 | Git 与 GitHub 是什么 | [观看](https://www.bilibili.com/video/BV1ySLc6QEcB?t=50) |
| 03:57 | 实战准备 | [观看](https://www.bilibili.com/video/BV1ySLc6QEcB?t=237) |
| 08:29 | Commit 提交 | [观看](https://www.bilibili.com/video/BV1ySLc6QEcB?t=509) |
| 14:18 | Branch 分支 | [观看](https://www.bilibili.com/video/BV1ySLc6QEcB?t=858) |
| 17:50 | WorkTree | [观看](https://www.bilibili.com/video/BV1ySLc6QEcB?t=1070) |
| 20:52 | Git 分区 | [观看](https://www.bilibili.com/video/BV1ySLc6QEcB?t=1252) |
| 23:26 | 远端仓库实战 | [观看](https://www.bilibili.com/video/BV1ySLc6QEcB?t=1406) |
| 27:33 | GitHub 入门 | [观看](https://www.bilibili.com/video/BV1ySLc6QEcB?t=1653) |
| 32:29 | GitHub 多人协作 | [观看](https://www.bilibili.com/video/BV1ySLc6QEcB?t=1949) |



---

第一遍看完，令我醍醐灌顶。单单只用git来进行版本控制的时代已经结束了，以前很多命令不好记，查询资料需要较多的时间，而现在借助AI可以很快的实现效果，只需要了解git的用法即可，作者推荐的vscode配合内置的copilot，我觉得是一种极其易于上手且高效的使用方法，git版本控制的功能在任何新人、老人之间已经没有了区别，新手只需要输入大白话的指令即可通过AI帮助实现历史版本回退，合并分支、签出分支等复杂操作，这真是太棒了！

第一次学习给我带来很大的收获，上面的内容强烈建议大家多次回顾与复习加深记忆，如果你的记忆不是很好，你可以收藏文章，随时随地返回该页面查看！

> **未完待续......**