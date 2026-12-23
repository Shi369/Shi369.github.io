
---
title: 【Git篇】01｜初露锋芒
date: 2026-12-22 20:40:00
updated: 2026-12-22 20:40:00
cover: https://img.watech.top/blog/1222.png
tags: Git
categories: 学习
---

# 前言
最近在手机termux上面使用git工具来管理我的github项目，可以很方便的对项目代码进行上传与下载，趁着这个机会，对git这个著名的开发必备工具进行深入了解。本篇内容可能会借助Agent整理格式，但绝对都是我逐个审核的必要内容，并非无用的长篇大论，还请你耐下心来，静静阅读，一定会让你有所收获。

# 一、为什么使用git？
git是一个分布式的代码版本控制工具，git的设计非常优雅，但初学者通常会因为其内部复杂的逻辑因此会觉得非常难用，尽管如此，git仍是一款你掌握之后会感叹“它值得”的神奇！

# 二、如何使用git?
这里我跟着csdiy的思路与教程来逐步学习。
## Git的三大板块
1. **工作区**（Working Directory）：你实际编辑的文件所在的地方。

2. **暂存区**（Staging Area / Index）：一个准备下一次提交的“候选区”，里面记录了文件内容和状态。

3. **版本库**（Repository）：已经提交的历史快照。

## （一）基础知识
阅读[git tutorial](https://missing.csail.mit.edu/2020/version-control/)，虽然git的界面设计丑陋，但是底层设计理念却是美丽的。

stage:暂存
## 1.提交
git help *command*：获取 git 命令的帮助

git init： 创建一个新的 git 仓库，并将数据存储在目录中.git

git status：告诉你发生了什么

git add *filename*：将文件添加到暂存区域

git commit：创建一个新的提交

> 写好再提交消息到暂存区，步步为营好吧！

git log：显示一个扁平化的历史日志

git log --all --graph --decorate：将历史可视化为DAG（有向无环图）

git diff *filename*： 显示您相对于暂存区域所做的更改


## 2.分支与合并
git branch：显示分支

git switch name切换分支

git switch -c name： 创建分支并切换到该分支

git merge *revision*：合并到当前分支

*git mergetool：使用一个高级工具帮助解决合并冲突*


## 3.撤销

### 阶段 1：改了文件，还没 `git add`

放弃工作区修改，恢复原样（不可逆，修改会丢）：

```bash
git restore <文件名>
```

---

### 阶段 2：已经 `git add`，想撤回暂存

改动保留，只是不再准备提交：

```bash
git restore --staged <文件名>
```

---

### 阶段 3：已经 `git commit`，但没 push

撤销最近一次提交，改动回到暂存区（保留）：

```bash
git reset --soft HEAD~1
```

撤销最近一次提交，改动退回工作区（默认 mixed）：

```bash
git reset HEAD~1
```

撤销最近一次提交，改动彻底丢弃（危险，不可逆）：

```bash
git reset --hard HEAD~1
```



**疑问：阶段 3 里不用指定文件吗？**

不用。`reset` 操作单位是“整个提交”，不是单个文件。`HEAD~1` 表示上一个提交，整次提交的改动按 `--soft` / `--mixed` / `--hard` 处理。只想撤某个文件的暂存，用阶段 2 的 `git restore --staged <文件>`。

---

### 阶段 4：已经 push 了

用反向提交抵消目标提交（安全，不改写历史）：

```bash
git revert <提交哈希>
```

**疑问：提交哈希是什么？是文件名吗？怎么查看？**

不是文件名。哈希是每个提交的唯一 ID，一串十六进制字符。查看命令：

```bash
git log --oneline
```

输出示例：

```
a1b2c3d 修复登录bug
9e8f7a6 添加首页
```

前面那串就是哈希，写前几位即可：

```bash
git revert a1b2c3d
```

---

### 阶段 5：提交信息写错 / 漏了文件

把漏掉的文件并入最近一次提交，不新增提交：

```bash
git add <漏掉的文件>
git commit --amend
```

只改提交信息：

```bash
git commit --amend -m "新的提交信息"
```

**疑问：amend 什么意思？**

`amend` = 修改、修补。用新内容替换最近一次提交，历史里还是只有一次提交，不会多出一条。注意：已 push 的提交不要 amend，否则与远程历史冲突。

---

### 补充概念：stage

- `stage` = 暂存
- `staged changes` = 已暂存（已 `git add`，等着 `commit`）
- `unstaged changes` = 未暂存（工作区改了，还没 `git add`）
## （二）Book
作者说学Git需要读一本书，他试图把一本书塞进我的脑子里⊙﹏⊙∥，先看看这是什么东西吧，英语差的宝宝建议开启翻译插件，不用了，突然发现下面官方提供了不同语言版本的书，大家直接点击就可以无障碍阅读官方提供的翻译版本。[在线阅读](https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control)

看了两篇，突然发现这是git官方提供的教学，书籍的地址主域名是git的官网链接。
### 1.起步
给我最大的感受是，英语翻译成中文，部分解释不太通顺，理解起来有些许困难。2002 年，Linux 内核项目开始使用一种名为 BitKeeper 的专有 DVCS。2005 年，开发 Linux 内核的社区与开发 BitKeeper 的商业公司之间的关系破裂，该工具的免费服务状态被撤销。 这促使 Linux 开发社区（尤其是 Linux 的创始人 Linus Torvalds）基于使用 BitKeeper 所学到的一些经验，开发了自己的工具：Git。
![](https://img.watech.top/blog/Git%E8%B6%85%E8%83%BD%E5%8A%9B%E5%9B%9B%E6%A0%BC%E6%BC%AB%E7%94%BB-%E5%88%86%E4%BA%AB%E7%89%88.png)
特征：文件快照、基于本地、文件校验和处理具有可靠性、向git数据库添加部署无丢失风险、三种状态：工作区、暂存区、版本库。

#### 在windows上安装git
初始化配置

```
$ git config --global user.name "John Doe"
$ git config --global user.email johndoe@example.com
```
默认使用windows的文本编辑器，如果想要使用其他的编辑器，需要输入以下命令

```
$ git config --global core.editor emacs
```

如果想要检查你的配置，可以使用 git config --list 命令来列出所有 Git 当时能找到的配置

你可能会看到重复的变量名，因为 Git 会从不同的文件中读取同一个配置（例如：/etc/gitconfig 与 ~/.gitconfig）。 这种情况下，Git 会使用它找到的每一个变量的最后一个配置。

你可以通过输入 git config *user.name*： 来检查 Git 的某一项配置：

#### 获取帮助
*这些命令很棒，因为你随时随地可以使用而无需联网。*

找到 Git 命令的综合手册：git help

例如，要想获得 git config 命令的手册，执行：git help config（不好用，会跳转到官方提供的模块手册，比较笨重）

如果你不需要全面的手册，只需要可用选项的快速参考，那么可以用 -h 选项获得更简明的“help”输出，比如git add -h

### 2.基础
不得不说，读到这里，感觉有点推不下去，主要原因是文章晦涩难懂！
这里总结一种学习方法，帮助你过渡与适应这个艰难的过程。
#### 阅读技术文档的方法
- **看标题** → 问自己：这篇要解决什么问题？
- **第一遍只建立骨架**，第二遍再补细节
- **找核心命令/概念**，跳过输出细节
- **读不懂的段落先跳过**，往往后面会解释，或者它根本不重要
- **核心心态**：技术文档不是让你“读完”的，是让你需要时能查的。第一遍的目标是知道“这里有什么、遇到问题该翻哪”，而不是记住所有内容。
### 记录每次更新到仓库
git status 命令的输出十分详细，但其用语有些繁琐。如果你使用 git status -s 命令或 git status --short 命令，你将得到一种格式更为紧凑的输出。**新添加的未跟踪文件前面有 ?? 标记，新添加到暂存区中的文件前面有 A 标记，修改过的文件前面有 M 标记。** 

一般我们总会有些文件无需纳入 Git 的管理。在这种情况下，我们可以创建一个名为 .gitignore 的文件，列出要忽略的文件的模式。

```
git diff查看未暂存文件详情
git diff --staged查看暂存文件详情
```
**git commit提交之前，记得用git status查看一下文件的状态，有没有在暂存区，没有的话再git add加进去。**

**跳过使用暂存区域**
Git 提供了一个跳过使用暂存区域的方式， 只要在提交的时候，给 git commit 加上 -a 选项，Git 就会自动把所有已经跟踪过的文件暂存起来一并提交

**移除文件**

从暂存区域移除，并连带从工作目录中删除指定的文件：git rm，下一次提交时，该文件就不再纳入版本管理了。 如果要删除之前修改过或已经放到暂存区的文件，则必须使用强制删除选项 -f（译注：即 force 的首字母）。 这是一种安全特性，用于防止误删尚未添加到快照的数据，这样的数据不能被 Git 恢复。

**移动文件**

既然如此，当你看到 Git 的 mv 命令时一定会困惑不已。 要在 Git 中对文件改名，可以这么做：

$ git mv file_from file_to

### 查看提交历史

### Git 查看提交历史：git log 核心用法

#### 基础

```bash
git log                # 提交列表，时间倒序
```

#### 常用选项

```bash
git log -p             # 每次提交的差异（补丁）
git log -p -2          # 只看最近2次
git log --stat         # 文件修改统计
git log --oneline      # 一行一个提交
git log --graph        # ASCII 分支合并图
git log --pretty=format:"%h - %an, %ar : %s"   # 自定义格式
```

常用占位符：`%h` 简写哈希、`%an` 作者、`%ar` 相对时间、`%s` 提交说明。

#### 限制与过滤

```bash
git log -<n>                          # 最近 n 条
git log --since=2.weeks               # 最近两周
git log --since="2008-10-01" --before="2008-11-01"
git log --author='名字'                # 按作者
git log --grep='关键词'                # 按提交说明
git log -S function_name              # 某字符串被增删的提交
git log --no-merges                   # 隐藏合并提交
git log -- t/                         # 只看某路径（用 -- 隔开）
```

#### 一句话记法

- 看列表 → `git log`
- 看改了什么 → `git log -p`
- 看统计 → `git log --stat`
- 看简版 → `git log --oneline`
- 看分支图 → `git log --oneline --graph`
- 按人/时间/关键词筛 → `--author` / `--since` / `--grep` / `-S`

### 转变思路
按照这个进度，得n天才能学完这本书，所以我决定挑重点的去学习，第二章的开头也提到，如果你只想学某一部分就快速上手git，那么第二章是你的不二之选。

### 远程仓库的使用
略

令我意想不到的是，git给的官方教程居然也是老命令，比如3.2Git 分支 - 分支的新建与合并，figure 18竟然用的还是checkout而不是switch。

> **未完待续......**