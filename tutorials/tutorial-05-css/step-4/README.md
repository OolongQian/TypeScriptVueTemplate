# step-4 块级独占一行，行内挤在一起

`<div>` 默认是块级元素，每个都从新的一行开始，并且占满这一行的宽度。`<span>` 默认是行内元素，宽度只包住自己的文字，所以两个能排在同一行。

```css
.block {
  background: #bfdbfe;
  margin-bottom: 8px;
}

.inline {
  background: #fde68a;
}
```

打开页面。上面两条蓝色各占一行。下面两条黄色挨在一起。`margin-bottom` 只是让两个蓝块之间有一点空隙，好分开看。
