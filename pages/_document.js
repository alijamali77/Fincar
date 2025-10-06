import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Google Ads */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-724501837"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-724501837');
            `,
          }}
        />

        {/* Microsoft Ads UET */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,t,r,u)
                {
                  var f,n,i;
                  w[u]=w[u]||[],f=function()
                  {
                    var o={ti:"97156174", enableAutoSpaTracking: true};
                    o.q=w[u],w[u]=new UET(o),w[u].push("pageLoad")
                  },
                  n=d.createElement(t),n.src=r,n.async=1,n.onload=n.onreadystatechange=function()
                  {
                    var s=this.readyState;
                    s&&s!=="loaded"&&s!=="complete"||(f(),n.onload=n.onreadystatechange=null)
                  },
                  i=d.getElementsByTagName(t)[0],i.parentNode.insertBefore(n,i)
                })
                (window,document,"script","//bat.bing.com/bat.js","uetq");
            `,
          }}
        />
        {/* Convert Script */}
        <script
          async
          src="//cdn-4.convertexperiments.com/v1/js/10041175-100414478.js?environment=production"
        ></script>
      </Head>
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @font-face {
            font-family: "Roboto";
            src: url("${process.env.NEXT_PUBLIC_BASE_PATH}/Font/Roboto/Roboto-Regular.ttf") format("truetype");
            font-weight: 400;
            font-style: normal;
            font-display: swap;å
          }
        `}}
      />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
