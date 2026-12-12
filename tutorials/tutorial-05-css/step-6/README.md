# step-6 把一张卡片放到页面正中

这一步把前面的东西合在一起。

```css
body {
  min-height: 100vh;
  margin: 0;
  display: flex;
  justify-content: center;
  align-items: center;
}
```

`min-height: 100vh` 让页面至少和窗口一样高。`margin: 0` 去掉 body 自带的外边距，否则卡片会偏一点点。`justify-content: center` 在横向上居中，`align-items: center` 在纵向上居中。

`.card h1` 的意思是：只选卡片里面的标题。这样页面上其他标题不会被改到。`margin: 0 0 8px` 是上、左右、下：上面 0，左右 0，下面 8 像素。

打开页面。窗口正中有一张白卡片，标题在上，一段话在下。
