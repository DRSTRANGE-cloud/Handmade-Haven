"use strict";(self.webpackChunkfrontend=self.webpackChunkfrontend||[]).push([[637],{159:(e,t,a)=>{a.d(t,{GW:()=>m,Ir:()=>d,gL:()=>f,nE:()=>u,nM:()=>g,ry:()=>p,tr:()=>l,zu:()=>c});var r=a(4569),n=a.n(r),s=a(9697),i=a(7489);let o=0;const l=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";return async a=>{const r=++o;try{a({type:s.w8});const i="string"===typeof e?e.trim():"",{data:l}=await n().get("/api/products",{params:{keyword:i,pageNumber:t||1}});if(r!==o)return;a({type:s.fu,payload:l})}catch(i){if(r!==o)return;a({type:s.cK,payload:i.response&&i.response.data.message?i.response.data.message:i.message})}}},c=function(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";return async(a,r)=>{const i=++o;try{a({type:s.w8});const{userLogin:{userInfo:l}}=r(),c="string"===typeof e?e.trim():"",m={headers:{Authorization:`Bearer ${l.token}`},params:{keyword:c,pageNumber:t||1}},{data:d}=await n().get("/api/products/seller",m);if(i!==o)return;a({type:s.fu,payload:d})}catch(l){if(i!==o)return;a({type:s.cK,payload:l.response&&l.response.data.message?l.response.data.message:l.message})}}},m=e=>async t=>{try{t({type:s.Uy});const{data:a}=await n().get(`/api/products/${e}`);t({type:s.xe,payload:a})}catch(a){t({type:s.gh,payload:a.response&&a.response.data.message?a.response.data.message:a.message})}},d=e=>async(t,a)=>{try{t({type:s.o6});const{userLogin:{userInfo:r}}=a(),i={headers:{Authorization:`Bearer ${r.token}`}};await n().delete(`/api/products/${e}`,i),t({type:s.Gd})}catch(r){const e=r.response&&r.response.data.message?r.response.data.message:r.message;"Not authorized, token failed"===e&&t((0,i.kS)()),t({type:s.EP,payload:e})}},p=()=>async(e,t)=>{try{e({type:s.tf});const{userLogin:{userInfo:a}}=t(),r={headers:{Authorization:`Bearer ${a.token}`}},{data:i}=await n().post("/api/products",{},r);e({type:s.xx,payload:i})}catch(a){const t=a.response&&a.response.data.message?a.response.data.message:a.message;"Not authorized, token failed"===t&&e((0,i.kS)()),e({type:s.X4,payload:t})}},g=e=>async(t,a)=>{try{t({type:s.eP});const{userLogin:{userInfo:r}}=a(),i={headers:{"Content-Type":"application/json",Authorization:`Bearer ${r.token}`}},{data:o}=await n().put(`/api/products/${e._id}`,e,i);t({type:s.n$,payload:o}),t({type:s.xe,payload:o})}catch(r){const e=r.response&&r.response.data.message?r.response.data.message:r.message;"Not authorized, token failed"===e&&t((0,i.kS)()),t({type:s.D1,payload:e})}},u=(e,t)=>async(a,r)=>{try{a({type:s.U8});const{userLogin:{userInfo:i}}=r(),o={headers:{"Content-Type":"application/json",Authorization:`Bearer ${i.token}`}};await n().post(`/api/products/${e}/reviews`,t,o),a({type:s.rJ})}catch(o){const e=o.response&&o.response.data.message?o.response.data.message:o.message;"Not authorized, token failed"===e&&a((0,i.kS)()),a({type:s._B,payload:e})}},f=()=>async e=>{try{e({type:s.V5});const{data:t}=await n().get("/api/products/top");e({type:s.QN,payload:t})}catch(t){e({type:s.CH,payload:t.response&&t.response.data.message?t.response.data.message:t.message})}}},4704:(e,t,a)=>{a.d(t,{Z:()=>s});var r=a(2791);const n=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 3"><rect width="4" height="3" fill="#f6f1eb"/><path d="M.7 2.4 1.6 1.5l.6.6 1-1 1.1 1.3v.4H.7z" fill="#cbbcae"/><circle cx="1.4" cy=".9" r=".3" fill="#cbbcae"/></svg>')}`,s=e=>{let{src:t,alt:a,className:s="",wrapperClassName:i="",aspectRatio:o="4 / 3",loading:l="lazy",fetchPriority:c,...m}=e;const d=(0,r.useRef)(null),[p,g]=(0,r.useState)(!1),[u,f]=(0,r.useState)(!1);(0,r.useEffect)((()=>{g(!1);const e=d.current;e&&e.complete&&e.naturalWidth>0?f(!0):f(!1)}),[t]);const h=!t||p?n:t;return r.createElement("span",{className:`loading-image-frame ${i}`.trim(),style:{aspectRatio:o}},!u&&!p&&t&&r.createElement("span",{className:"loading-image-placeholder","aria-hidden":"true"}),r.createElement("img",Object.assign({},m,{ref:d,className:`loading-image${u||p||!t?" is-loaded":""} ${s}`.trim(),src:h,alt:a,loading:l,decoding:"async",fetchpriority:c,onLoad:()=>f(!0),onError:()=>{p||g(!0),f(!0)}})))}},5006:(e,t,a)=>{a.d(t,{Z:()=>i});var r=a(2791),n=a(158);const s=e=>{let{variant:t,children:a}=e;return r.createElement(n.Z,{variant:t},a)};s.defaultProps={variant:"info"};const i=s},6442:(e,t,a)=>{a.d(t,{Z:()=>i});var r=a(2791),n=a(4270);const s=e=>{let{title:t,description:a,keywords:s}=e;return r.createElement(n.q,null,r.createElement("title",null,t),r.createElement("meta",{name:"description",content:a}),r.createElement("meta",{name:"keyword",content:s}))};s.defaultProps={title:"Handmade Haven - ECommerce for Artisans",description:"Handmade Haven is an e-commerce platform that seeks to improve the online market for small-town and rural handicrafts companies. By offering a shared platform for the production, marketing, and sale of high-quality handicrafts and products, this application seeks to promote the Indian handicraft industry globally. India's artisan legacy is both real and intangible, and when combined with its regional distinctiveness, it gives the nation a competitive worldwide advantage. With the correct assistance and a conducive business environment, the Indian craft market has the potential to grow to be a billion-dollar industry. Access to new markets will be increased by creating a systematic strategy that fosters the intrinsic worth of craft skills and creates opportunities for product design and manufacturing. In addition, as the industry develops and receives more traction, leveraging e-commerce for online visibility and operational efficiencies will show to be a crucial success factor.",keywords:"pots, mugs, utensils"};const i=s},9394:(e,t,a)=>{a.d(t,{Z:()=>i});var r=a(2791),n=a(8116),s=a(1874);const i=e=>{let{pages:t,page:a,isAdmin:i=!1,keyword:o=""}=e;return t>1&&r.createElement(n.Z,null,[...Array(t).keys()].map((e=>r.createElement(s.Ji,{key:e+1,to:i?`/admin/productlist/${e+1}`:o?`/search/${encodeURIComponent(o)}/page/${e+1}`:`/page/${e+1}`},r.createElement(n.Z.Item,{active:e+1===a},e+1)))))}},7587:(e,t,a)=>{a.d(t,{Z:()=>d});var r=a(2791),n=a(9271),s=a(1523),i=a(8695),o=a(3360),l=a(2351),c=a(98),m=a(4704);const d=e=>{let{product:t}=e;const a=(0,n.k6)();return r.createElement(i.Z,{className:"my-3 p-3 rounded product_card"},r.createElement(s.Link,{to:`/product/${t._id}`},r.createElement(m.Z,{className:"product_card_img",wrapperClassName:"product-image-container",src:(0,c.J)(t.image),alt:t.name,aspectRatio:"4 / 3"})),r.createElement(i.Z.Body,null,r.createElement(s.Link,{to:`/product/${t._id}`},r.createElement(i.Z.Title,{className:"product_card_title",as:"div"},r.createElement("strong",null,t.name))),r.createElement(i.Z.Text,{as:"p"},"Sold by: ",t.brand),r.createElement(i.Z.Text,{as:"div"},r.createElement(l.Z,{value:t.rating,text:`${t.numReviews} reviews`})),r.createElement(i.Z.Text,{as:"h3"},"\u20b9",t.price),r.createElement(o.Z,{onClick:()=>{a.push(`/cart/${t._id}?qty=1`)},className:"btn-block",type:"button",disabled:0===t.countInStock},0!==t.countInStock?"Add To Cart":"Sold Out!")))}},2351:(e,t,a)=>{a.d(t,{Z:()=>s});var r=a(2791);const n=e=>{let{value:t,text:a,color:n}=e;return r.createElement("div",{className:"rating"},r.createElement("span",null,r.createElement("i",{style:{color:n},className:t>=1?"fas fa-star":t>=.5?"fas fa-star-half-alt":"far fa-star"})),r.createElement("span",null,r.createElement("i",{style:{color:n},className:t>=2?"fas fa-star":t>=1.5?"fas fa-star-half-alt":"far fa-star"})),r.createElement("span",null,r.createElement("i",{style:{color:n},className:t>=3?"fas fa-star":t>=2.5?"fas fa-star-half-alt":"far fa-star"})),r.createElement("span",null,r.createElement("i",{style:{color:n},className:t>=4?"fas fa-star":t>=3.5?"fas fa-star-half-alt":"far fa-star"})),r.createElement("span",null,r.createElement("i",{style:{color:n},className:t>=5?"fas fa-star":t>=4.5?"fas fa-star-half-alt":"far fa-star"})),r.createElement("span",null,a&&a))};n.defaultProps={color:"#f8e825"};const s=n},1742:(e,t,a)=>{a.d(t,{HC:()=>d,Hw:()=>c,L4:()=>i,QN:()=>l,QW:()=>o,Xg:()=>m});var r=a(2791);const n=e=>{let{className:t="",style:a}=e;return r.createElement("span",{className:`skeleton-block ${t}`.trim(),style:a,"aria-hidden":"true"})},s=()=>r.createElement("div",{className:"product-skeleton","aria-hidden":"true"},r.createElement(n,{className:"product-skeleton-image"}),r.createElement(n,{className:"product-skeleton-title"}),r.createElement(n,{className:"product-skeleton-copy"}),r.createElement(n,{className:"product-skeleton-copy short"}),r.createElement(n,{className:"product-skeleton-button"})),i=e=>{let{count:t=8}=e;return r.createElement("div",{className:"responsive-product-grid",role:"status","aria-label":"Loading products"},Array.from({length:t},((e,t)=>r.createElement("div",{className:"product_cards_container",key:t},r.createElement(s,null)))))},o=()=>r.createElement("div",{className:"product-detail-skeleton",role:"status","aria-label":"Loading product details"},r.createElement(n,{className:"detail-skeleton-image"}),r.createElement("div",{className:"detail-skeleton-copy"},r.createElement(n,{className:"product-skeleton-title"}),r.createElement(n,{className:"product-skeleton-copy"}),r.createElement(n,{className:"product-skeleton-copy short"}),r.createElement(n,{className:"product-skeleton-button"}))),l=()=>r.createElement("div",{className:"order-detail-skeleton",role:"status","aria-label":"Loading order details"},r.createElement(n,{className:"order-skeleton-heading"}),r.createElement(n,{className:"order-skeleton-panel"}),r.createElement(n,{className:"order-skeleton-panel"})),c=()=>r.createElement("div",{className:"order-list-skeleton",role:"status","aria-label":"Loading orders"},Array.from({length:5},((e,t)=>r.createElement(n,{className:"order-skeleton-row",key:t})))),m=()=>r.createElement("div",{className:"blog-grid-skeleton",role:"status","aria-label":"Loading articles"},Array.from({length:3},((e,t)=>r.createElement("div",{className:"blog-skeleton-row",key:t},r.createElement("div",null,r.createElement(n,{className:"product-skeleton-title"}),r.createElement(n,{className:"product-skeleton-copy"})),r.createElement(n,{className:"blog-skeleton-image"}))))),d=()=>r.createElement("div",{className:"banner-skeleton",role:"status","aria-label":"Loading featured product"},r.createElement(n,{className:"banner-skeleton-image"}),r.createElement(n,{className:"banner-skeleton-title"}))},6211:(e,t,a)=>{a.r(t),a.d(t,{default:()=>O});var r=a(2791),n=a(1523),s=a(6789),i=a(7022),o=a(7587),l=a(5006),c=a(1742),m=a(9394),d=a(5530),p=a(159),g=a(98),u=a(4704);const f=()=>{const e=(0,s.I0)(),t=(0,s.v9)((e=>e.productTopRated)),{loading:a,error:o,products:m}=t,f=Boolean(m&&m.length>0);return(0,r.useEffect)((()=>{f||e((0,p.gL)())}),[e,f]),a?r.createElement(c.HC,null):o?r.createElement(l.Z,{variant:"danger"},o):r.createElement(i.Z,null,r.createElement(d.Z,{pause:"hover",className:"home-slider-bg"},m.map(((e,t)=>r.createElement(d.Z.Item,{key:e._id},r.createElement(n.Link,{className:"carousel_in",to:`/product/${e._id}`},r.createElement("h2",{className:"carousel-product-title"},e.name," (\u20b9",e.price,")"),r.createElement(u.Z,{src:(0,g.J)(e.image),alt:e.name,aspectRatio:"1 / 1",wrapperClassName:"carousel-product-image",loading:0===t?"eager":"lazy",fetchPriority:0===t?"high":void 0})))))))};var h=a(6442),b=a(6444),y=a(8014);const E=[{id:1,icon:r.createElement(y.$I1,null),title:"wide variety",text:"We offer a wide variety of different artifacts offered by a range of sellers"},{id:2,icon:r.createElement(y.eLY,null),title:"rich quality",text:"Feel and experience the quality of our wide range of products"},{id:3,icon:r.createElement(y.yPk,null),title:"easy payments",text:"Buy the products with ease with a wide variety of different payment options"}],v=b.F4`
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
`,w=b.ZP.section`
  background: linear-gradient(160deg, #fdf6f0 0%, #f9ede4 40%, #fbeee8 100%);
  padding: 5rem 0;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -80px; left: -80px;
    width: 320px; height: 320px;
    background: radial-gradient(circle, rgba(139,60,50,0.07) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
  }

  .section-center {
    width: 90vw;
    max-width: 1200px;
    margin: 0 auto;
  }

  .header {
    display: grid;
    gap: 2rem;
    margin-bottom: 3.5rem;
    align-items: center;
    @media (min-width: 992px) {
      grid-template-columns: 1fr 1fr;
    }
  }

  .eyebrow {
    display: inline-block;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #b85c38;
    background: rgba(184,92,56,0.1);
    padding: 0.28rem 0.9rem;
    border-radius: 2rem;
    margin-bottom: 0.8rem;
  }

  h3 {
    color: #4a1c12;
    font-size: clamp(1.6rem, 3vw, 2.2rem);
    font-weight: 800;
    letter-spacing: 0.04em;
    line-height: 1.2;
    margin: 0 0 0.6rem;
  }

  .title-bar {
    width: 52px; height: 4px;
    background: linear-gradient(90deg, #b85c38, #e8926a);
    border-radius: 2px;
  }

  .header-desc {
    color: #7a4030;
    line-height: 1.85;
    font-size: 0.96rem;
    margin: 0;
  }

  .services-grid {
    display: grid;
    gap: 1.5rem;
    grid-template-columns: 1fr;
    @media (min-width: 576px) {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  .service-card {
    background: rgba(255,255,255,0.72);
    margin-bottom: 10px;
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(184,92,56,0.12);
    border-radius: 20px;
    padding: 2.4rem 1.8rem 2rem;
    text-align: center;
    position: relative;
    overflow: hidden;
    box-sizing: border-box;
    animation: ${v} 0.6s ease both;
    transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1),
                box-shadow 0.35s ease,
                border-color 0.3s ease;
    box-shadow: 0 4px 20px rgba(139,60,50,0.06);

    &:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 48px rgba(139,60,50,0.14);
      border-color: rgba(184,92,56,0.28);
      .icon-ring { transform: scale(1.25); opacity: 0.5; }
      .card-bottom-bar { width: 100%; }
    }

    h4 {
      color: #4a1c12;
      font-size: 0.9rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      margin: 1.2rem 0 0.7rem;
    }

    p {
      color: #7a4030;
      font-size: 0.9rem;
      line-height: 1.75;
      margin: 0;
    }
  }

  .card-bottom-bar {
    position: absolute;
    bottom: 0; left: 0;
    height: 3px; width: 0;
    background: linear-gradient(90deg, #b85c38, #e8926a);
    transition: width 0.4s ease;
  }

  .icon-wrap {
    position: relative;
    width: 5rem; height: 5rem;
    margin: 0 auto;
    display: grid;
    place-items: center;
  }

  .icon-ring {
    position: absolute;
    inset: -6px;
    border-radius: 50%;
    border: 2px solid rgba(184,92,56,0.22);
    transition: transform 0.4s ease, opacity 0.4s ease;
  }

  .icon-circle {
    width: 5rem; height: 5rem;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: linear-gradient(135deg, #fff5f0, #fde8de);
    color: #b85c38;
    box-shadow: 0 4px 16px rgba(184,92,56,0.16);
    position: relative;
    z-index: 1;
    svg { font-size: 2rem; }
  }

  @media (min-width: 1280px) {
    padding: 4.5rem 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .service-card {
      animation: none;
      transition: none;
    }
    .icon-ring,
    .card-bottom-bar {
      transition: none;
    }
  }
`,x=()=>r.createElement(w,null,r.createElement("div",{className:"section-center"},r.createElement("article",{className:"header"},r.createElement("div",{className:"header-left"},r.createElement("span",{className:"eyebrow"},"Our Promise"),r.createElement("h3",null,"WHY CHOOSE US?"),r.createElement("div",{className:"title-bar"})),r.createElement("p",{className:"header-desc text-justified"},"We offer a shared platform for the production, marketing, and sale of high-quality handicrafts products where we promote the Indian handicraft industry globally.")),r.createElement("div",{className:"services-grid"},E.map(((e,t)=>{let{id:a,icon:n,title:s,text:i}=e;return r.createElement("div",{key:a,className:"service-card",style:{animationDelay:.15*t+"s"}},r.createElement("div",{className:"icon-wrap"},r.createElement("span",{className:"icon-circle"},n),r.createElement("div",{className:"icon-ring"})),r.createElement("h4",null,s),r.createElement("p",{className:"text-justified"},i),r.createElement("div",{className:"card-bottom-bar"}))}))))),k=a.p+"static/media/about-img.8fbc9b3b33f4a8f5f58d.jpg",N=b.F4`
  from { opacity: 0; transform: translateX(-60px); }
  to   { opacity: 1; transform: translateX(0); }
`,Z=b.F4`
  from { opacity: 0; transform: translateX(60px); }
  to   { opacity: 1; transform: translateX(0); }
`,z=b.F4`
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
`,$=b.F4`
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-10px); }
`,I=b.ZP.section`
  background: linear-gradient(135deg, #fefaf7 0%, #fdf3ee 60%, #fef9f6 100%);
  padding: 5rem 0 6rem;
  position: relative;
  overflow: hidden;

  /* ── orbs ── */
  .bg-orb {
    position: absolute;
    border-radius: 50%;
    pointer-events: none;
  }
  .top-left {
    width: 400px; height: 400px;
    top: -150px; left: -150px;
    background: radial-gradient(circle, rgba(184,92,56,0.08) 0%, transparent 65%);
  }
  .bottom-right {
    width: 350px; height: 350px;
    bottom: -120px; right: -120px;
    background: radial-gradient(circle, rgba(139,60,50,0.06) 0%, transparent 65%);
  }

  /* ── centred eyebrow ── */
  .section-label {
    text-align: center;
    margin-bottom: 2.5rem;
  }

  .eyebrow {
    display: inline-block;
    font-size: 0.78rem;
    font-weight: 800;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: #fff;
    background: linear-gradient(135deg, #b85c38, #c4714a);
    padding: 0.45rem 1.4rem;
    border-radius: 2rem;
    box-shadow: 0 4px 16px rgba(184,92,56,0.28);
  }

  /* ── two-column layout ── */
  .section-center {
    width: 90vw;
    max-width: 1180px;
    margin: 0 auto;
    display: grid;
    gap: 4rem;
    align-items: center;
    position: relative;
    z-index: 1;

    @media (min-width: 992px) {
      grid-template-columns: 1fr 1fr;
    }
  }

  /* ── slide animations (triggered by .visible class) ── */
  .slide-left  { opacity: 0; }
  .slide-right { opacity: 0; }
  .fade-up     { opacity: 0; }

  &.visible {
    .slide-left  { animation: ${N}  0.8s ease 0.1s both; }
    .slide-right { animation: ${Z} 0.8s ease 0.25s both; }
    .fade-up     { animation: ${z}     0.7s ease 0.5s both; }
  }

  @media (prefers-reduced-motion: reduce) {
    .slide-left,
    .slide-right,
    .fade-up,
    .img-wrap .img-badge {
      opacity: 1 !important;
      transform: none !important;
      animation: none !important;
    }
  }

  /* ── image ── */
  .img-wrap {
    position: relative;
    width: 100%;

    img {
      width: 95%;
      display: block;
      border-radius: 24px;
      height: 540px;
      object-fit: cover;
      box-shadow: 0 24px 60px rgba(139,60,50,0.18);
      position: relative;
      z-index: 2;
    }

    .img-accent {
      position: absolute;
      inset: -12px 12px -12px -12px;
      border: 2px solid rgba(184,92,56,0.22);
      border-radius: 28px;
      z-index: 1;
      pointer-events: none;
    }

    .img-badge {
      position: absolute;
      bottom: -18px; right: -14px;
      background: linear-gradient(135deg, #b85c38, #c4714a);
      color: #fff;
      padding: 1rem 1.4rem;
      border-radius: 16px;
      text-align: center;
      z-index: 3;
      box-shadow: 0 8px 24px rgba(184,92,56,0.35);
      animation: ${$} 4s ease-in-out infinite;

      .badge-number {
        display: block;
        font-size: 1.6rem;
        font-weight: 800;
        line-height: 1;
      }
      .badge-label {
        display: block;
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        opacity: 0.9;
        margin-top: 0.25rem;
      }
    }
  }

  /* ── text side ── */
  article {
    .title {
      text-align: left;
      margin-bottom: 1.4rem;
      display: inline-block;
      h2 {
        font-size: clamp(2rem, 4vw, 2.6rem);
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: #4a1c12;
        line-height: 1.1;
        margin-bottom: 0.5rem;
      }
    }

    .underline {
      width: 50%; height: 4px;
      background: linear-gradient(90deg, #b85c38, #e8926a);
      border-radius: 2px;
    }

    p {
      line-height: 1.9;
      margin-top: 1.2rem;
      color: #7a4030;
      font-size: 0.96rem;

      strong { color: #b85c38; font-weight: 700; }
    }

    .secondary-text { color: #9a6050; font-size: 0.91rem; }
  }

  /* ── stats ── */
  .stats-row {
    display: flex;
    align-items: center;
    gap: 0;
    margin-top: 2.4rem;
    background: rgba(255,255,255,0.75);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    border-radius: 16px;
    border: 1px solid rgba(184,92,56,0.13);
    box-shadow: 0 4px 20px rgba(139,60,50,0.07);
    overflow: hidden;
  }

  .stat {
    flex: 1;
    text-align: center;
    padding: 1.4rem 1rem;

    .stat-num {
      display: block;
      font-size: 1.65rem;
      font-weight: 900;
      color: #b85c38;
      line-height: 1;
    }
    .stat-label {
      display: block;
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: #9a6050;
      margin-top: 0.3rem;
    }
  }

  .divider {
    width: 1px; height: 48px;
    background: rgba(184,92,56,0.18);
    flex-shrink: 0;
  }

  @media (min-width: 1280px) {
    padding-top: 6rem;
  }

  @media (max-width: 1024px) {
    padding: 4rem 0 5rem;

    .section-center {
      gap: 2.5rem;
    }

    .img-wrap img {
      width: 100%;
      height: clamp(280px, 52vw, 460px);
    }
  }

  @media (max-width: 768px) {
    .section-label {
      margin-bottom: 1.5rem;
    }

    article .title {
      display: block;
      text-align: center;
    }

    article .underline {
      width: 100%;
    }

    .img-wrap .img-badge {
      right: 0;
      bottom: -12px;
      padding: 0.85rem 1.1rem;
    }

    .stats-row {
      flex-direction: column;
      align-items: stretch;
    }

    .divider {
      width: 100%;
      height: 1px;
    }
  }
`,L=()=>{const e=(0,r.useRef)(null),[t,a]=(0,r.useState)(!1);return(0,r.useEffect)((()=>{if("undefined"===typeof IntersectionObserver)return void a(!0);const t=new IntersectionObserver((e=>{let[r]=e;r.isIntersecting&&(a(!0),t.disconnect())}),{threshold:.05});return e.current&&t.observe(e.current),()=>t.disconnect()}),[]),r.createElement(I,{ref:e,className:t?"visible":""},r.createElement("div",{className:"bg-orb top-left"}),r.createElement("div",{className:"bg-orb bottom-right"}),r.createElement("div",{className:"section-label"},r.createElement("span",{className:"eyebrow"},"Our Story")),r.createElement("div",{className:"section-center"},r.createElement("div",{className:"img-wrap slide-left"},r.createElement(u.Z,{src:k,alt:"Indian artisan crafting handmade products",aspectRatio:"19 / 20"}),r.createElement("div",{className:"img-accent"}),r.createElement("div",{className:"img-badge"},r.createElement("span",{className:"badge-number"},"500+"),r.createElement("span",{className:"badge-label"},"Artisans"))),r.createElement("article",{className:"slide-right"},r.createElement("div",{className:"title"},r.createElement("h2",null,"ABOUT US"),r.createElement("div",{className:"underline"})),r.createElement("p",{className:"text-justified"},r.createElement("strong",null,"Handmade Haven")," is an E-commerce platform that seeks to improve the online market for small-town and rural handicrafts companies. By offering a shared platform for the production, marketing, and sale of high-quality handicrafts and products, this application seeks to promote the Indian handicraft industry globally."),r.createElement("p",{className:"secondary-text text-justified"},"India's artisan legacy is both real and intangible, and when combined with its regional distinctiveness, it gives the nation a competitive worldwide advantage. With the correct assistance and a conducive business environment, the Indian craft market has the potential to grow to be a billion-dollar industry."),r.createElement("div",{className:"stats-row fade-up"},r.createElement("div",{className:"stat"},r.createElement("span",{className:"stat-num"},"10K+"),r.createElement("span",{className:"stat-label"},"Products")),r.createElement("div",{className:"divider"}),r.createElement("div",{className:"stat"},r.createElement("span",{className:"stat-num"},"50+"),r.createElement("span",{className:"stat-label"},"Cities")),r.createElement("div",{className:"divider"}),r.createElement("div",{className:"stat"},r.createElement("span",{className:"stat-num"},"98%"),r.createElement("span",{className:"stat-label"},"Happy Customers"))))))};var H=a(4852),S=a(6355),C=a(8617);const _=[{id:1,icon:r.createElement("a",{href:"mailto:contact@shopHandmadeHaven.live"},r.createElement(C.hBs,null)),title:"email",description:"contact@shopHandmadeHaven.live"},{id:2,icon:r.createElement("a",{href:"https://twitter.com/shopHandmadeHaven",target:"_blank",rel:"noopener noreferrer"},r.createElement(S.N1v,null)),title:"twitter",description:"shop.HandmadeHaven"},{id:3,icon:r.createElement("a",{href:"https://instagram.com/shopHandmadeHaven",target:"_blank",rel:"noopener noreferrer"},r.createElement(S.Zf_,null)),title:"instagram",description:"shop.HandmadeHaven"}],P=()=>{const[e,t]=r.useState({name:"",email:"",subject:"",message:""}),[a,n]=r.useState(!1),[s,i]=r.useState(""),[o,l]=r.useState(!1),c=a=>{t({...e,[a.target.name]:a.target.value})};return r.createElement(R,null,r.createElement("form",{className:"form",onSubmit:async a=>{a.preventDefault(),l(!0),n(!1),i("");try{await H.Z.post("/api/contact",e),n(!0),t({name:"",email:"",subject:"",message:""})}catch(r){console.error("Error sending message:",r),i("Could not send your message right now. Please try again.")}l(!1)}},r.createElement("h4",{className:"mb-4"},a?"Message sent successfully!":"send me a message"),s&&r.createElement("div",{className:"alert alert-danger",role:"alert"},s),r.createElement("article",null,r.createElement("div",{className:"contact-from-control"},r.createElement("label",null,"name"),r.createElement("input",{name:"name",value:e.name,onChange:c,required:!0})),r.createElement("div",{className:"contact-from-control"},r.createElement("label",null,"email"),r.createElement("input",{type:"email",name:"email",value:e.email,onChange:c,required:!0}))),r.createElement("div",{className:"contact-from-control"},r.createElement("label",null,"subject"),r.createElement("input",{name:"subject",value:e.subject,onChange:c,required:!0})),r.createElement("div",{className:"contact-from-control"},r.createElement("label",null,"message"),r.createElement("textarea",{name:"message",value:e.message,onChange:c,required:!0})),r.createElement("button",{className:"btn btn-block btn-danger",disabled:o},o?"Sending...":"Send Message"," ",r.createElement(S.e7O,null))))},j=b.ZP.section`
  .title {
    text-align: center;
    margin: 0 auto 2rem;
    
  }
`,A=b.ZP.div`
  display: flex;
  flex-direction: column;
  gap: 3rem;
  overflow-x: hidden;

  @media (min-width: 992px) {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    gap: 4rem;
  }
`,B=b.ZP.article`
  width: 100%;
  max-width: 592px;
  margin: 0 auto;

  .contact-item {
    display: flex;
    gap: 0.5rem;
    align-items: center;
    border-bottom: 1px solid #ccc;
    padding: 1.5rem 0;

    &:last-child {
      border-bottom: none;
    }

    span {
      font-size: 1.25rem;
      background-color: var(--clr-primary-5);
      color: var(--clr-white);
      padding: 0.35rem 0.7rem;
      margin-right: 0.5rem;
      text-align: center;
      border-radius: 50%;
      height: 3rem;
      width: 3rem;

      svg {
        vertical-align: middle;
      }
    }

    h5,
    p {
      margin-bottom: 0;
    }
  }
`,R=b.ZP.article`
  width: 100%;

  .form {
    background-color: #f5f5f5;
    padding: 3rem 2rem;
    max-width: 592px;
    margin: 0 auto;
    border-radius: var(--radius);

    @media (max-width: 492px) {
      padding: 1.5rem;
    }
  }

  h4 {
    color: var(--clr-primary-2);
    text-align: center;
  }

  .contact-from-control {
    margin: 1rem 0;

    label {
      text-transform: capitalize;
      color: var(--clr-primary-2);
    }

    input,
    textarea {
      margin-top: 0.25rem;
      width: 100%;
      padding: 0.75rem;
      border: 1px solid var(--clr-grey-8);
      outline: 0;
      border-radius: var(--radius);
    }

    textarea {
      height: 100px;
      resize: vertical;
      font-family: inherit;
    }
  }

  article {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;

    .contact-from-control {
      margin: 0;
    }
  }

  @media (max-width: 768px) {
    article {
      grid-template-columns: 1fr;
    }

    .form {
      padding: 1.5rem 1rem;
    }
  }

  .btn {
    font-family: 'Poppins', sans-serif;
    font-size: 0.9rem;

    &:hover {
      background-color: var(--clr-red-dark);
    }
  }
`,q=()=>r.createElement(j,{className:"section"},r.createElement("div",{className:"title"},r.createElement("h2",null,"get in touch"),r.createElement("div",{className:"underline"})),r.createElement(A,{className:"section-center"},r.createElement(B,null,r.createElement("p",null,"If you have any questions or just want to get in touch, ping us via the form."),_.map((e=>r.createElement("div",{key:e.id,className:"contact-item"},r.createElement("span",null,e.icon),r.createElement("h5",null,e.title,":"),r.createElement("p",null,e.description))))),r.createElement(P,null))),O=e=>{let{match:t}=e;const a=(e=>{if(!e)return"";try{return decodeURIComponent(e).trim()}catch{return String(e).trim()}})(t.params.keyword),d=t.params.pageNumber||1,[g,u]=(0,r.useState)((()=>"undefined"!==typeof window&&"function"===typeof window.matchMedia&&window.matchMedia("(max-width: 768px)").matches)),b=(0,s.I0)(),y=(0,s.v9)((e=>e.productList)),{loading:E,error:v,products:w=[],page:k,pages:N}=y;return(0,r.useEffect)((()=>{b((0,p.tr)(a,d))}),[b,a,d]),(0,r.useEffect)((()=>{window.scroll({top:0,left:0,behavior:"auto"})}),[a,d]),(0,r.useEffect)((()=>{if("undefined"===typeof window||"function"!==typeof window.matchMedia)return;const e=window.matchMedia("(max-width: 768px)"),t=e=>u(e.matches);return e.addEventListener?(e.addEventListener("change",t),()=>e.removeEventListener("change",t)):(e.addListener(t),()=>e.removeListener(t))}),[]),r.createElement(r.Fragment,null,r.createElement(h.Z,null),!a&&!g&&r.createElement("section",{className:"products-slider section"},r.createElement(f,null)),a&&r.createElement("section",{className:"search-toolbar"},r.createElement(i.Z,null,r.createElement("div",{className:"search-toolbar-inner"},r.createElement(n.Link,{to:"/",className:"btn btn-light"},"\u2190 Go Back"),!E&&!v&&r.createElement("span",{className:"search-result-count"},w.length," ",1===w.length?"product":"products"," shown")))),r.createElement("div",{className:"section popular-products"+(a?" search-results-section":"")},r.createElement(i.Z,null,r.createElement("h1",null,a?`Search Results for "${a}"`:"Popular Products"),E?r.createElement(c.L4,null):v?r.createElement(l.Z,{variant:"danger"},v):r.createElement(r.Fragment,null,0===w.length?r.createElement(l.Z,null,a?r.createElement(r.Fragment,null,"No products found for ",r.createElement("strong",null,"\u201c",a,"\u201d"),"."," ",r.createElement(n.Link,{to:"/",className:"alert-link"},"View all products")):"No products found."):r.createElement("div",{className:"responsive-product-grid"},w.map((e=>r.createElement("div",{className:"product_cards_container",key:e._id},r.createElement(o.Z,{product:e}))))),r.createElement(m.Z,{pages:N,page:k,keyword:a})))),r.createElement(x,null),r.createElement(L,null),r.createElement(q,null))}},98:(e,t,a)=>{a.d(t,{J:()=>r});const r=e=>{if(!e)return"";const t=String(e).trim();if(/^(https?:|data:|blob:)/i.test(t))return t;const a=t.replace(/\\/g,"/");return`https://handmade-haven-6ygd.onrender.com${a.startsWith("/")?a:`/${a}`}`}}}]);
//# sourceMappingURL=637.66462866.chunk.js.map