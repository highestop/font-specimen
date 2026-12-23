# 字体的声音 The Voice of Type

好的字体不会抢走文字的注意力。它决定一段话读起来是轻是重，是快是慢。Good typography is felt before it is noticed, and a familiar sentence can sound entirely new in another face.

这一页用同一篇文章比较不同的字体。**粗体用来强调**，*斜体表示语气*，***两者也可以叠加***，~~删掉的内容~~ 会留下痕迹。正文里还会遇到 [一个链接 a link](#二级标题-heading-two)、`inline code 行内代码`，以及 <kbd>⌘</kbd> <kbd>K</kbd> 这样的按键。

## 二级标题 Heading Two

中文与 English 混排时，要留意 x-height 与汉字的大小是否相称，数字 2026、99.5% 和 $1,280 是否落在同一条基线上。标点也值得细看：“引号”、《书名》、（括号）、省略号……以及破折号 —— 它们决定了行文的节奏。

The quick brown fox jumps over the lazy dog. Sphinx of black quartz, judge my vow. Look closely at *a*, *g*, *Q* and *&*, then at pairs such as AV, To, fi and ffl.

### 三级标题 Heading Three

天地玄黄，宇宙洪荒。日月盈昃，辰宿列张。寒来暑往，秋收冬藏。闰余成岁，律吕调阳。

#### 四级标题 Heading Four

笔画少的字看留白，如“一、二、人、口”；笔画多的字看清晰度，如“鹰、赢、囊、麟”。

##### 五级标题 Heading Five

ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz<br>0123456789 !?&@#%()[]{}

###### 六级标题 Heading Six

最小的一级标题，应当仍然能和正文区分开。The smallest heading should still read as a heading.

## 引用 Quotes

> 排版的目的，是让文字更容易被读完。
>
> Leave enough space, and the words will find their own pace.
>
> > 嵌套的引用 A nested quote，再缩进一层。

> [!NOTE]
> 切换字体时，留意这段提示的字重和行距。Watch the weight and the line spacing.

> [!WARNING]
> 缩小到 12 px 后，再看看笔画多的汉字是否清楚。Check dense characters at small sizes.

## 列表 Lists

- 衬线体 Serif
    - 笔画末端有装饰，适合长文阅读
    - Contrast between thick and thin strokes
- 无衬线体 Sans-serif
- 楷体 Kai，带有手写的温度

1. 选一款英文字体 Pick a Latin face
2. 选一款中文字体 Pick a Chinese face
    1. 比较字面大小 Compare the apparent size
    2. 比较笔画粗细 Compare the stroke weight
3. 调整字号，再读一遍 Resize and read again

- [x] 正文 Body text
- [x] 代码 Code
- [ ] 找到最喜欢的组合 Find a favourite pair

## 代码 Code

等宽字体要能分清 `0O`、`1lI|`、`` `'" `` 和 `{}[]()`。中文注释的大小与行距也应当舒服。

```ts
// 根据基础字号计算标题大小
type Level = 1 | 2 | 3 | 4 | 5 | 6;

const scale: Record<Level, number> = { 1: 2, 2: 1.5, 3: 1.25, 4: 1.1, 5: 1, 6: 0.9 };

export function headingSize(base: number, level: Level): string {
  if (base <= 0) throw new Error("字号必须大于 0");
  return `${(base * scale[level]).toFixed(2)}px`; // => "32.00px"
}
```

```python
def greet(name: str = "世界") -> str:
    """返回一句问候 Return a greeting."""
    return f"你好，{name}！Hello, {name}!"

assert greet() != "" and 0o17 == 15
```

```diff
- font-family: serif;
+ font-family: "Source Serif 4", "Noto Serif SC", serif; /* 中英文分开设置 */
```

```text
+----------+----------+
| il1I|    | O0oQ     |
+----------+----------+
| -> => != | <= >= == |
+----------+----------+
```

## 表格 Table

| 样式 Style | 用途 Use | 字重 Weight | 倍率 Scale |
| :--- | :--- | :---: | ---: |
| 标题 Heading | 建立层级 | 700 | 2.00 |
| 正文 Body | 连续阅读 Long reading | 400 | 1.00 |
| 代码 `code` | 精确辨认 Precision | 400 | 0.90 |

## 图片与其他 Media and More

![由基线、x 字高和大写字高组成的字体示意图 Baseline, x-height and cap height](./assets/anatomy.svg)

水的化学式是 H<sub>2</sub>O，面积单位是 m<sup>2</sup>。脚注会出现在文末[^1]，也可以用英文书写[^latin]。

<details>
<summary>展开更多 Show more</summary>

折叠内容同样使用当前的字体。Collapsed content follows the same typefaces.

</details>

---

读到这里，换一组字体，再从头看一遍。Now change the pair and read it all again.

[^1]: 脚注的字号更小，适合检查小字的清晰度。
[^latin]: Footnotes are set smaller, which makes them a good test of legibility.
