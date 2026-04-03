export const useGlobalStyleSheet = () => {
  return (`
    @font-face {
      font-family: 'Alibaba PuHuiTi';
      src: url('/AlibabaPuHuiTi-3-55-Regular.woff2') format('woff2');
    }
    *,
    *::after,
    *::before {
      font-family: 'Alibaba PuHuiTi';
      outline: none;
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    ul{
      list-style: disc;
      padding-left: 20px;
    }
    ol{
      list-style: decimal;
      padding-left: 20px;
    }
    a {
      color: inherit;
      text-decoration: inherit
    }`
  );
}

/**
 * 给简历预览 div 元素包装外层 html 结构
 *
 * @param html div 元素的 html 源码
 */
export const useHTMLWrapper = (html: string): string => {
  const fontSrc = `${window.location.origin}/AlibabaPuHuiTi-3-55-Regular.woff2`;
  return `<!DOCTYPE html>
<html lang="zh">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title></title>
    <style>
      @font-face {
        font-family: 'Alibaba PuHuiTi';
        src: url('${fontSrc}') format('woff2');
      }
      *,
      *::after,
      *::before {
        font-family: 'Alibaba PuHuiTi';
        outline: none;
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      ul{
        list-style: disc;
        padding-left: 20px;
      } 
      ol{
        list-style: decimal;
        padding-left: 20px;
      }
      a {
        color: inherit;
        text-decoration: inherit
      }
    </style>
  </head>
  <body>${html}</body>
</html>`
}
