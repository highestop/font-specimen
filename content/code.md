```ts
// 根据基础字号计算标题大小
type Level = 1 | 2 | 3;
const scale = { 1: 2, 2: 1.5, 3: 1.2 };

export function size(base: number, level: Level) {
  if (base <= 0) {
    throw new Error("字号必须大于 0");
  }
  return `${base * scale[level]}px`; // 例如 "32px"
}

// 容易混淆的字符 0O 1lI| `'" {}[]() => !==
```

```text
+----------+----------+----------+
| 字体     | Latin    | 中文     |
+----------+----------+----------+
| 一个汉字 | 12345678 | 四个汉字 |
| 占两格   | abcdefgh | 对得齐吗 |
+----------+----------+----------+
```
