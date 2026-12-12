# step-2 用 class 只改其中几个

标签名会选中所有同类元素。只想改其中几个时，给它们同一个 class。

HTML 里写 `class="note"`，CSS 里在名字前面加一个点：

```css
.note {
  color: #9f1239;
  font-weight: bold;
}
```

`font-weight: bold` 是加粗。

打开 `index.html`。第一句是浏览器默认的黑色。后两句是深红色粗体。没有 `note` 的段落不会变。
