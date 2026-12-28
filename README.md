# EJU Study Tracker

A small, dependency-free study tracker for students preparing for Japan's EJU.
No account, server, analytics or network connection is required after loading the files.

## Getting started

Download the repository and open `index.html` in a modern browser. For a consistent local-storage origin, use a local static server:

```sh
python3 -m http.server 8080
```

Then open http://localhost:8080.

- Log daily Japanese, mathematics, physics and chemistry study sessions.
- See the last seven calendar days of study and today's progress against editable targets.
- Track mock-exam scores and personal score targets.
- Switch between Simplified Chinese and Japanese.
- Export and import a JSON backup. Import **replaces** existing records.

The score tracker uses configurable targets, not official exam grading or admission predictions. Do not use it as an official record. Browser-local storage is device- and origin-specific; clearing browser data or private browsing can erase records. Export backups regularly.

## Development

Only HTML, CSS and vanilla JavaScript are required. Run model tests with:

```sh
node --test tests/*.test.js
```

No dependencies to install. Contributions are welcome; describe the problem, steps to reproduce and expected behavior in issue reports. For the first public release, verify the layout and import/export in the target browsers.

## 中文
一款面向日本留学考试学生的本地学习记录工具。打开 index.html，即可记录各科学习时间、模拟考试成绩及个人目标。支持中日双语和 JSON 备份，不需要注册账号。

## 日本語
日本留学試験（EJU）の受験生向け学習記録ツール。学習時間、科目別目標、模試の得点を管理できます。中国語と日本語の切り替え、JSONバックアップに対応しています。

## Status
Early release (v0.1.0). Not affiliated with JASSO. No user or adoption claims are made.

## License
MIT. See LICENSE.
Public beta
