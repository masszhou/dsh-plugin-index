# Zhiliang 的 DSH 插件索引

在 DSH Web 注册一次，即可从「发现」安装和更新以下插件。两个插件保留各自的源码、版本和发布历史。

| 插件卡片 | DSH 包名 | Git 安装来源 |
| --- | --- | --- |
| Zhiliang写作风格 | `dsh-zhiliang-style` | [Style 的发布提交](https://github.com/masszhou/dsh-zhiliang-style) |
| 上下文（定制版） | `dsh-context` | [Context 的预编译分支](https://github.com/masszhou/dsh-context-customized/tree/distribution) |

## 注册和切换

1. 使用支持自定义索引和 Git 更新的 DSH Web。若没有「发现」，先在「插件 → 实验性插件」启用「自定义插件索引」。
2. 打开「插件 → 发现 → 管理索引源」，添加以下地址。不要将索引地址填入单个插件的安装框。

   ```text
   git+https://github.com/masszhou/dsh-plugin-index.git
   ```

3. 选择这个索引，刷新并核对两张卡片。安装确认框中的仓库应与上表对应，地址末尾有完整的 40 位提交 SHA。
4. 新安装时选择目标卡片并启用。若已添加改名前的统一索引或旧的 Style 单插件索引，确认新索引可用后即可移除旧索引源。插件的 Git 安装地址保持不变，已从上表仓库安装固定提交的插件无需重装。
5. 若 Context 仍来自 `link:`，先保留本地修改和配置，确认新卡片可见，再从「已安装」移除旧链接，通过新卡片安装并启用。包名仍是 `dsh-context`，请核对来源为 `masszhou/dsh-context-customized`。npm 上同名包属于上游。

后续在「发现」刷新索引。DSH 对同一 Git 仓库及目录的固定提交安装提供更高版本的「更新」入口。已是最新版时不会显示该按钮。按 DSH 提示重启。若从本地链接切换后仍加载旧内容，重启 DSH Host 再验证。

## 维护索引

[releases.json](./releases.json) 记录各插件的发布提交和可选的本地化展示文案。[index.json](./index.json) 由脚本生成，只列每个插件的最新发布版本。DSH 从默认分支读取它。仅推送源码不会触发更新。

1. 先在插件仓库提高版本号、通过测试并推送。Style 使用包含新版插件文件的提交。Context 使用下方预编译包的提交。保持仓库、包名和包目录稳定。
2. 将两个插件仓库和本仓库放在同一父目录，确保插件仓库已获取目标提交。把完整 SHA 填入 `releases.json`。
3. 在本仓库用 Node.js 24 或更新版本执行以下命令，检查差异后一起提交并推送发布清单和索引。

```sh
node build-index.mjs
node build-index.mjs --check
node --test
git diff -- releases.json index.json
```

设置 `DSH_CHECKOUT` 指向已构建的 DSH 仓库，再运行 `node --test`，可额外验证原生解析、兼容性及安装地址。生成器直接读取 Git 对象，不依赖插件工作目录所处的分支。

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
