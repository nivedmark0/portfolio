const r={open({id:t="",iconHtml:e="",title:o="",messageHtml:s="",variant:n="primary",onlyOnce:a=!1,duration:d,cookieDuration:i}){const c=Object.assign(document.createElement("drb-toast"),{id:t,duration:d,title:o,variant:n,onlyOnce:a,cookieDuration:i,innerHTML:`
        <div slot="icon">${e}</div>
        <div slot="message">${s}</div>
      `});document.body.append(c)}};export{r as D};
//# sourceMappingURL=drb-toast-helpers-b5930a70.js.map
