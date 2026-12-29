/** @type {import("prettier").Config} */
module.exports = {
  printWidth: 80, // 建议每行最多 80 个字符
  tabWidth: 2, // 每级缩进 2 个空格
  useTabs: false, // 使用空格缩进
  semi: true, // 语句末尾加分号
  singleQuote: false, // JS 和 TS 字符串优先使用双引号
  jsxSingleQuote: false, // JSX 属性使用双引号
  trailingComma: "all", // 多行结构在语法允许时添加尾逗号
  bracketSpacing: true, // 对象花括号内保留空格
  arrowParens: "always", // 箭头函数的单个参数也加括号
  endOfLine: "lf", // 统一使用 LF 换行
};
