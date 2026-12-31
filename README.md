# Zhiliang 的 DSH 插件索引

在 DSH Web 注册一次，即可从「发现」安装和更新以下插件。各插件保留各自的源码、版本和发布历史。

| 插件卡片 | DSH 包名 | Git 安装来源 |
| --- | --- | --- |
| Zhiliang写作风格 | `dsh-zhiliang-style` | [Style 的发布提交](https://github.com/masszhou/dsh-zhiliang-style) |
| 上下文（定制版） | `dsh-context` | [Context 的预编译分支](https://github.com/masszhou/dsh-context-customized/tree/distribution) |
| 产物收藏 | `dsh-favorite-artifacts` | [Favorite artifacts 的预编译分支](https://github.com/masszhou/dsh-favorite-artifacts/tree/distribution) |
| Claude 独立审阅 | `dsh-claude-review` | [独立审阅的发布分支](https://github.com/masszhou/dsh-independent-review/tree/distribution) |
| 会话报告 | `dsh-session-report` | [SessionReport 的发布提交](https://github.com/masszhou/dsh-session-report) |
| 任务委托 | `dsh-agent-mail` | [Agent Mail 的发布提交](https://github.com/masszhou/dsh-agent-mail) |
| 目标对齐 | `dsh-goals-alignment` | [Goals Alignment 的发布提交](https://github.com/masszhou/dsh-goals-alignment) |

## 注册和切换

1. 使用支持自定义索引和 Git 更新的 DSH Web。若没有「发现」，先在「插件 → 实验性插件」启用「自定义插件索引」。
2. 打开「插件 → 发现 → 管理索引源」，添加以下地址。不要将索引地址填入单个插件的安装框。

   ```text
   git+https://github.com/masszhou/dsh-plugin-index.git
   ```

3. 选择这个索引，刷新并核对插件卡片。安装确认框中的仓库应与上表对应，地址末尾有完整的 40 位提交 SHA。
4. 新安装时选择目标卡片并启用。若已添加改名前的统一索引或旧的 Style 单插件索引，确认新索引可用后即可移除旧索引源。插件的 Git 安装地址保持不变，已从上表仓库安装固定提交的插件无需重装。
5. 若 Context 仍来自 `link:`，先保留本地修改和配置，确认新卡片可见，再从「已安装」移除旧链接，通过新卡片安装并启用。包名仍是 `dsh-context`，请核对来源为 `masszhou/dsh-context-customized`。npm 上同名包属于上游。
6. 若产物收藏来自本地链接，先在插件设置里记下数据库路径并备份收藏库。确认「发现」中有「产物收藏」后，移除本地安装，再从索引安装并启用。不要删除数据库目录。重新打开插件设置，核对实际路径与原设置一致。

后续在「发现」刷新索引。DSH 对同一 Git 仓库及目录的固定提交安装提供更高版本的「更新」入口。已是最新版时不会显示该按钮。按 DSH 提示重启。若从本地链接切换后仍加载旧内容，重启 DSH Host 再验证。

### 任务委托

在「发现」更新「任务委托」。保留原有信箱挂载。Mac 端需单独[安装或升级](https://github.com/masszhou/dsh-agent-mail/blob/main/SETUP.md)，并为项目[开通长期授权](https://github.com/masszhou/dsh-agent-mail/blob/main/GRANTS.md)。新信箱默认只处理文字。

在空闲时按提示重启 DSH。新会话使用 `handoff_probe` 查看能力。两端 0.16 使用协议 6，支持双向委托、接手、复核和按原目标继续。Rust 后台需用受信任的源码构建，升级前核对未结窗口和任务。日常委托检查 `grants`，无需预设具体任务，`plans` 可以为空。

Mac 可选用 [Agent Mail 菜单栏](https://github.com/masszhou/dsh-agent-mail/blob/main/macos/README.md)，在本机审阅委托和额外权限、绑定 CLI、查看命令与回收证据。通过索引安装的是 Cell 插件。Mac 授权只在 Host 设置。两端更新到 0.11.0 后，原会话可收到接收、待授权和执行进度。Host Codex 模型与推理强度默认继承本机配置，可在菜单栏全局设置或按项目覆盖。

DSH 遇到容器权限边界时，可以把目标交给 Host Codex，在原会话自动收取和复核证据。`host-cli` 可按授权从 Git 取源并执行，`staging=true` 支持临时部署，公网预览还需 `remote=true` 和独立服务商授权。切勿在任务中传递凭据或个人资料。

### 会话报告

**0.4.2 面向隔离的 DSH Runtime Cell。强烈不建议在宿主机直接运行的 DSH 中启用。** Report 会展示未脱敏的命令、报错、请求和结果摘录。概览显示累计用量、最近一次输入和未缓存输入，可按轮或步骤定位单次输入峰值和缓存读取增量。悬停问号可查看七类输入 Token 的统计范围。「轮次监测」（Turns Monitor）对照步数、起始上下文、净增长和每步缓存读取，结合压缩事件与后续实际输入回看交接时机。简报显示累计 Token 用量，并在原有调用中逐轮提炼 0 至 2 条单句经验，单列实测指标和日志特征。简报与经验按内容版本独立更新，预览调用次数后手动确认，支持中断后续传。

在 **Report → 简报**（英文 `Briefing`）查看一句当前结论和主题进展图，按轮回看或筛选本阶段变化。默认用工作模型读取上一版简报和当前轮摘录，逐轮归档。从 0.2 升级后，开头连续的旧摘要合并初始化一次，旧归档只读保留。打开简报或结束新轮次会按序补齐缺项，可能计费。已保存的简报直接复用。在「插件 → 会话报告 → 简报模型」可固定模型或关闭自动生成。

从旧版 `dsh-session-lifecycle` 本地链接切换时，先结束正在生成的回顾，移除旧插件，再从「发现」安装「会话报告」。保留原回顾目录。详见[归档与模型设置](https://github.com/masszhou/dsh-session-report#自动摘要与归档)。

### 目标对齐

在会话顶部打开 **Goals（目标）**，窄屏下可在「更多」中找到。对照当前会话的原始承诺、目标变更、交付消息和 Agent 复核说明。插件在 Agent 读取目标时提醒复核，不阻止结束、不自动重试、不调用独立审核模型。人工决定和备注只保存在当前浏览器，不修改 DSH 目标状态。详见[报告约定与数据边界](https://github.com/masszhou/dsh-goals-alignment#报告约定)。

### Claude 独立审阅

- 已注册本索引时直接刷新，选择「Claude 独立审阅」，核对包名 `dsh-claude-review` 和仓库 `masszhou/dsh-independent-review`。首次上架的 2.1.1 适配 DSH `0.2.3-alpha.2`。后续兼容范围以卡片所列版本为准。
- 从本地目录、`link:`、tgz 或非固定提交的 Git 地址迁移时，先结束审阅，备份配置和审阅记录。确认卡片可见后移除旧安装，再从「发现」安装并启用，保持 `runsRoot` 路径不变。已从同一仓库根目录固定完整 SHA 安装的较低版本可直接更新。
- 按提示重启，在新主会话核对 `claude_review`、`job_output` 和 `job_kill`。需要 Full access、可用的 Claude 模型路由及受支持的隔离后端。模型请求会发送相关内容并可能计费。大型或高风险代码任务默认审阅一轮，最多三轮。详见[运行条件与配置](https://github.com/masszhou/dsh-independent-review#运行条件和配置)。

## 维护索引

[releases.json](./releases.json) 记录各插件的发布提交和可选的本地化展示文案。[index.json](./index.json) 由脚本生成，只列每个插件的最新发布版本。DSH 从默认分支读取它。仅推送源码不会触发更新。

1. 先在插件仓库提高版本号、通过测试并推送。Style、SessionReport、Agent Mail 和 Goals Alignment 使用包含新版插件文件、无需构建脚本的主分支提交。Context、Favorite artifacts 和 Claude 独立审阅使用各自 `distribution` 分支的发布提交。保持仓库、包名和包目录稳定。
2. 将各插件仓库和本仓库放在同一父目录，确保插件仓库已获取目标提交。把完整 SHA 填入 `releases.json`。
3. 在本仓库用 Node.js 24 或更新版本执行以下命令，检查差异后一起提交并推送发布清单和索引。

```sh
node build-index.mjs
node build-index.mjs --check
node --test
git diff -- releases.json index.json
```

设置 `DSH_CHECKOUT` 指向已构建的 DSH 仓库，再运行 `node --test`，可额外验证原生解析、兼容性及安装地址。生成器直接读取 Git 对象，不依赖插件工作目录所处的分支。

### 发布 Claude 独立审阅

先按[源码仓库的发布说明](https://github.com/masszhou/dsh-independent-review#发布到统一索引)运行 `npm run distribution`，核对并推送安装包。索引使用 `dsh-independent-review` 的 `distribution` 提交，安装目录保持仓库根目录，包名保持 `dsh-claude-review`。发布包保留运行依赖和 `scripts/usage.mjs`，去除 npm 脚本。更新索引后，用 DSH 原生测试确认来源和版本兼容性。

### 发布 Context 预编译包

从 [Context 源码](https://github.com/masszhou/dsh-context-customized) 的干净发布提交构建。确保依赖已安装，且 `.tmp/distribution` 尚不存在。以下命令在 Context 仓库执行。每次发布使用新的临时目录或干净检出。

```sh
git clone --branch distribution --single-branch --no-checkout https://github.com/masszhou/dsh-context-customized.git .tmp/distribution
pnpm run distribution
git -C .tmp/distribution add -A
git -C .tmp/distribution diff --cached --stat
git -C .tmp/distribution commit -m "Distribute dsh-context $(node -p "require('./package.json').version") from $(git rev-parse --short HEAD)"
git -C .tmp/distribution push origin distribution
git fetch origin distribution
git rev-parse FETCH_HEAD
```

将最后输出的提交用于索引。发布分支包含 Host 和 Web 入口，安装时无需执行构建脚本。

### 发布 Favorite artifacts 预编译包

在 [Favorite artifacts 源码仓库](https://github.com/masszhou/dsh-favorite-artifacts) 的发布提交运行 `npm test` 和 `npm pack --ignore-scripts`。把包内文件解压到独立的 `distribution` 分支检出目录，确保只提交新包的内容，不包含开发目录、个人配置或收藏数据。

发布版 `package.json` 移除 `scripts` 和 `devDependencies`，将 `repository` 写为 `{ "type": "git", "url": "git+https://github.com/masszhou/dsh-favorite-artifacts.git" }`。核对版本以及 Host、Client 和存储模块后提交并推送 `distribution`，将该提交写入索引发布清单。
