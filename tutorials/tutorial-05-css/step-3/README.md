# step-3 盒子有四层

每个元素都是一个盒子。从里到外是：

1. 内容，这里是「盒子里的文字」
2. `padding` 内边距，内容和边框之间的空白
3. `border` 边框
4. `margin` 外边距，这个盒子和页面边缘之间的空白

```css
.box {
  width: 200px;
  padding: 16px;
  border: 4px solid #333;
  margin: 24px;
  background: #f5d0fe;
}
```

`width: 200px` 是内容区的宽度。粉色背景会铺到内边距，但铺不到外边距。打开页面后，盒子和浏览器窗口左上角之间那一圈空白就是 `margin`。
