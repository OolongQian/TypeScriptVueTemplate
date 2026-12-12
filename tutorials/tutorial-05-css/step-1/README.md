# step-1 用标签名选中元素

`index.html` 里有一个 `<p>`。`style.css` 里的 `p` 就是在说：所有段落都用这些样式。

```css
p {
  color: #9f1239;
  font-size: 32px;
}
```

`color` 是字的颜色。`font-size` 是字号，`32px` 表示 32 像素。

浏览器打开 `index.html`。你应该看到一句深红色、比普通正文大的话。

HTML 头部这一行把 CSS 文件接了进来：

```html
<link rel="stylesheet" href="style.css">
```

没有这一行，`style.css` 不会生效。
