# 安装、连接与更新

## 从 npm 安装

在 Figma Desktop 所在的 Mac 上确认 Node.js 22+，运行 `npm install -g figmote@latest`，再运行 `figmote serve`。npm 版升级使用同一条安装命令。沿用原数据目录和端口重启服务，在 Figma 中重新运行插件。

## 本地包安装

提示词：“请安装我提供的 Figmote .tgz。先读包内 README 与技能说明，检查本机 Node.js 22+，安装到固定目录，按当前 Agent 支持的机制配置技能入口。启动服务，给我 manifest.json 完整路径，指导导入并检查连接。”

使用 `npm install --prefix <安装目录> <tgz绝对路径>`。依赖安装需要联网。本地包已有编译后的配套插件，不需要运行源码 build。CLI 为 `<安装目录>/node_modules/figmote/cli.mjs`，可通过 `node <CLI绝对路径> guide` 调用。不要假设命令已注册到 PATH。

当前本地服务使用 Unix socket；本指南面向 macOS + Figma Desktop，Windows 未适配。技能入口为包内 `skills/figma-workbench/SKILL.md`，安装时让 Agent 读取并根据其原生机制注册，保留 references 的相对目录。升级需更新注册的副本或使用稳定安装目录的链接；不要覆盖无关同名技能。

## 连接

1. 在固定数据目录启动 `figmote serve`，保留服务进程。默认 `FIGMOTE_HOME=~/.figmote`、端口 3055，可用 `--port` 指定其他端口。
2. 使用服务打印的绝对 manifest 路径。在 Figma Desktop 选择 Plugins → Development → Import plugin from manifest…，用 ⌘⇧G 输入路径。
3. 在目标文件运行 Figmote · Local，保持面板打开。
4. 每次对话使用独立且稳定的 `FIGMOTE_SESSION`，在同一设计项目目录调用。`figmote status` 核对文件；多个连接用 `figmote select CONNECTION_ID` 绑定。
5. 读取选区用 `figmote call get_selection`。截图路径写入当前工作区的 `.figma/assets/`。

提示词：“检查 Figmote 连接状态，确认目标文件后读取当前选区；先告诉我选中了什么。”

普通操作只需保持服务和插件在线。重启电脑后重新启动服务、运行插件。状态检查不会代替断连后的目标确认。私有配对目录和 token 留在本机，不随安装包分发。

## 更新、换 Agent 与文件

提示词：“用这个本地包更新 Figmote，沿用安装目录、数据目录和端口，核对版本和 localEdition.revision，重新生成原路径的插件，并提醒我重跑 Figma 插件后检查连接。”

安装目录相同也需要重启旧服务，使内存中代码更新。新 Agent 会话可连接同一服务，使用独立 FIGMOTE_SESSION。各会话显式选择目标文件；同一画板写入由本地链路依次执行，不等于支持无冲突的多人并行编辑。

新版窗口标题为 Figmote · 0.2.0。「当前操作」显示读写或截图进度。「截图选区」按当前多选生成面板预览。升级时沿用原安装方式、端口和数据目录，重启服务，在原文件关闭并重新运行 Figmote，再通过 `figmote status` 检查该文件的 featureVersion 为 8。
