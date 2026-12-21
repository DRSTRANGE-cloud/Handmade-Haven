"use strict";(self.webpackChunkfrontend=self.webpackChunkfrontend||[]).push([[678],{3281:(e,t,a)=>{a.d(t,{LD:()=>m,LV:()=>s,Vi:()=>y,_r:()=>c,rC:()=>p,rt:()=>u,s$:()=>d});var r=a(4569),n=a.n(r),o=a(7254),l=a(3475),i=a(7489);const s=e=>async(t,a)=>{try{t({type:l.H4});const{userLogin:{userInfo:r}}=a(),i={headers:{"Content-Type":"application/json",Authorization:`Bearer ${r.token}`}},{data:s}=await n().post("/api/orders",e,i);t({type:l.cj,payload:s}),t({type:o.Tc,payload:s}),localStorage.removeItem("cartItems")}catch(r){const e=r.response&&r.response.data.message?r.response.data.message:r.message;"Not authorized, token failed"===e&&t((0,i.kS)()),t({type:l.yR,payload:e})}},d=e=>async(t,a)=>{try{t({type:l.YO});const{userLogin:{userInfo:r}}=a(),o={headers:{Authorization:`Bearer ${r.token}`}},{data:i}=await n().get(`/api/orders/${e}`,o);t({type:l.um,payload:i})}catch(r){const e=r.response&&r.response.data.message?r.response.data.message:r.message;"Not authorized, token failed"===e&&t((0,i.kS)()),t({type:l.Ab,payload:e})}},c=(e,t)=>async(a,r)=>{try{a({type:l.Q1});const{userLogin:{userInfo:o}}=r(),i={headers:{"Content-Type":"application/json",Authorization:`Bearer ${o.token}`}},{data:s}=await n().put(`/api/orders/${e}/pay`,t,i);a({type:l.jK,payload:s})}catch(o){const e=o.response&&o.response.data.message?o.response.data.message:o.message;"Not authorized, token failed"===e&&a((0,i.kS)()),a({type:l.iF,payload:e})}},m=e=>async(t,a)=>{try{const{userLogin:{userInfo:r}}=a(),o={headers:{"Content-Type":"application/json",Authorization:`Bearer ${r.token}`}},{data:i}=await n().put(`/api/orders/${e}/payment-method`,{paymentMethod:"COD"},o);return t({type:l.um,payload:i}),i}catch(r){const e=r.response&&r.response.data.message?r.response.data.message:r.message;throw"Not authorized, token failed"===e&&t((0,i.kS)()),new Error(e)}},p=e=>async(t,a)=>{try{t({type:l.iI});const{userLogin:{userInfo:r}}=a(),o={headers:{Authorization:`Bearer ${r.token}`}},{data:i}=await n().put(`/api/orders/${e._id}/deliver`,{},o);t({type:l.c0,payload:i})}catch(r){const e=r.response&&r.response.data.message?r.response.data.message:r.message;"Not authorized, token failed"===e&&t((0,i.kS)()),t({type:l.ol,payload:e})}},u=()=>async(e,t)=>{try{e({type:l.Cg});const{userLogin:{userInfo:a}}=t(),r={headers:{Authorization:`Bearer ${a.token}`}},{data:o}=await n().get("/api/orders/myorders",r);e({type:l.s_,payload:o})}catch(a){const t=a.response&&a.response.data.message?a.response.data.message:a.message;"Not authorized, token failed"===t&&e((0,i.kS)()),e({type:l.qN,payload:t})}},y=()=>async(e,t)=>{try{e({type:l.cB});const{userLogin:{userInfo:a}}=t(),r={headers:{Authorization:`Bearer ${a.token}`}},{data:o}=await n().get("/api/orders",r);e({type:l.zL,payload:o})}catch(a){const t=a.response&&a.response.data.message?a.response.data.message:a.message;"Not authorized, token failed"===t&&e((0,i.kS)()),e({type:l.E0,payload:t})}}},2592:(e,t,a)=>{a.d(t,{Z:()=>m});var r=a(2791),n=a(7462),o=a(3366),l=a(1694),i=a.n(l),s=a(162),d=r.forwardRef((function(e,t){var a=e.bsPrefix,l=e.variant,d=e.animation,c=e.size,m=e.children,p=e.as,u=void 0===p?"div":p,y=e.className,g=(0,o.Z)(e,["bsPrefix","variant","animation","size","children","as","className"]),f=(a=(0,s.vE)(a,"spinner"))+"-"+d;return r.createElement(u,(0,n.Z)({ref:t},g,{className:i()(y,f,c&&f+"-"+c,l&&"text-"+l)}),m)}));d.displayName="Spinner";const c=d,m=()=>r.createElement(c,{animation:"border",role:"status",style:{width:"100px",height:"100px",margin:"auto",display:"block"}},r.createElement("span",{className:"sr-only"},"Loading..."))},4704:(e,t,a)=>{a.d(t,{Z:()=>o});var r=a(2791);const n=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 3"><rect width="4" height="3" fill="#f6f1eb"/><path d="M.7 2.4 1.6 1.5l.6.6 1-1 1.1 1.3v.4H.7z" fill="#cbbcae"/><circle cx="1.4" cy=".9" r=".3" fill="#cbbcae"/></svg>')}`,o=e=>{let{src:t,alt:a,className:o="",wrapperClassName:l="",aspectRatio:i="4 / 3",loading:s="lazy",fetchPriority:d,...c}=e;const m=(0,r.useRef)(null),[p,u]=(0,r.useState)(!1),[y,g]=(0,r.useState)(!1);(0,r.useEffect)((()=>{u(!1);const e=m.current;e&&e.complete&&e.naturalWidth>0?g(!0):g(!1)}),[t]);const f=!t||p?n:t;return r.createElement("span",{className:`loading-image-frame ${l}`.trim(),style:{aspectRatio:i}},!y&&!p&&t&&r.createElement("span",{className:"loading-image-placeholder","aria-hidden":"true"}),r.createElement("img",Object.assign({},c,{ref:m,className:`loading-image${y||p||!t?" is-loaded":""} ${o}`.trim(),src:f,alt:a,loading:s,decoding:"async",fetchpriority:d,onLoad:()=>g(!0),onError:()=>{p||u(!0),g(!0)}})))}},5006:(e,t,a)=>{a.d(t,{Z:()=>l});var r=a(2791),n=a(158);const o=e=>{let{variant:t,children:a}=e;return r.createElement(n.Z,{variant:t},a)};o.defaultProps={variant:"info"};const l=o},1742:(e,t,a)=>{a.d(t,{HC:()=>m,Hw:()=>d,L4:()=>l,QN:()=>s,QW:()=>i,Xg:()=>c});var r=a(2791);const n=e=>{let{className:t="",style:a}=e;return r.createElement("span",{className:`skeleton-block ${t}`.trim(),style:a,"aria-hidden":"true"})},o=()=>r.createElement("div",{className:"product-skeleton","aria-hidden":"true"},r.createElement(n,{className:"product-skeleton-image"}),r.createElement(n,{className:"product-skeleton-title"}),r.createElement(n,{className:"product-skeleton-copy"}),r.createElement(n,{className:"product-skeleton-copy short"}),r.createElement(n,{className:"product-skeleton-button"})),l=e=>{let{count:t=8}=e;return r.createElement("div",{className:"responsive-product-grid",role:"status","aria-label":"Loading products"},Array.from({length:t},((e,t)=>r.createElement("div",{className:"product_cards_container",key:t},r.createElement(o,null)))))},i=()=>r.createElement("div",{className:"product-detail-skeleton",role:"status","aria-label":"Loading product details"},r.createElement(n,{className:"detail-skeleton-image"}),r.createElement("div",{className:"detail-skeleton-copy"},r.createElement(n,{className:"product-skeleton-title"}),r.createElement(n,{className:"product-skeleton-copy"}),r.createElement(n,{className:"product-skeleton-copy short"}),r.createElement(n,{className:"product-skeleton-button"}))),s=()=>r.createElement("div",{className:"order-detail-skeleton",role:"status","aria-label":"Loading order details"},r.createElement(n,{className:"order-skeleton-heading"}),r.createElement(n,{className:"order-skeleton-panel"}),r.createElement(n,{className:"order-skeleton-panel"})),d=()=>r.createElement("div",{className:"order-list-skeleton",role:"status","aria-label":"Loading orders"},Array.from({length:5},((e,t)=>r.createElement(n,{className:"order-skeleton-row",key:t})))),c=()=>r.createElement("div",{className:"blog-grid-skeleton",role:"status","aria-label":"Loading articles"},Array.from({length:3},((e,t)=>r.createElement("div",{className:"blog-skeleton-row",key:t},r.createElement("div",null,r.createElement(n,{className:"product-skeleton-title"}),r.createElement(n,{className:"product-skeleton-copy"})),r.createElement(n,{className:"blog-skeleton-image"}))))),m=()=>r.createElement("div",{className:"banner-skeleton",role:"status","aria-label":"Loading featured product"},r.createElement(n,{className:"banner-skeleton-image"}),r.createElement(n,{className:"banner-skeleton-title"}))},7678:(e,t,a)=>{a.r(t),a.d(t,{default:()=>x});var r=a(2791),n=a(4569),o=a.n(n),l=a(1523),i=a(9743),s=a(2677),d=a(6789),c=a(6444),m=a(5006),p=a(2592),u=a(98),y=a(4704),g=a(1742),f=a(3281),h=a(3475);const v=c.F4`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`,b=c.F4`
  from { width: 0%; }
  to   { width: var(--fill); }
`,E=[{label:"Order Placed",icon:"\ud83d\uded2"},{label:"Processing",icon:"\u2699\ufe0f"},{label:"Shipped",icon:"\ud83d\ude9a"},{label:"Delivered",icon:"\u2705"}],w=e=>{let{isPaid:t,isDelivered:a,paymentMethod:n}=e;const o=((e,t)=>t?3:e?2:1)(t,a),l=o/(E.length-1)*100+"%";return r.createElement(C,null,r.createElement(Z,null,"\ud83d\udccd Order Tracking"),r.createElement(D,null,r.createElement($,null),r.createElement(z,{style:{"--fill":l}}),r.createElement(S,null,E.map(((e,t)=>r.createElement(L,{key:t},r.createElement(A,{active:t<=o,done:t<o},t<o?"\u2713":e.icon),r.createElement(O,{active:t<=o},e.label)))))),r.createElement(I,{paid:t,delivered:a},a?"\u2705 Delivered":t?"\ud83d\ude9a On the way":"COD"===n?"\ud83c\udfe0 COD \u2014 Pay on delivery":"\u23f3 Awaiting payment"))},x=e=>{var t,a,n;let{match:c,history:v}=e;const b=c.params.id,[E,x]=(0,r.useState)(!1),[C,Z]=(0,r.useState)(""),[D,$]=(0,r.useState)(""),[z,S]=(0,r.useState)(""),[L,A]=(0,r.useState)(!1),[O,I]=(0,r.useState)(0),K=(0,r.useRef)(null),X=(0,r.useRef)(!1),ee=(0,d.I0)(),{order:te,loading:ae,error:re}=(0,d.v9)((e=>e.orderDetails)),{loading:ne,success:oe,error:le}=(0,d.v9)((e=>e.orderPay)),{loading:ie,success:se}=(0,d.v9)((e=>e.orderDeliver)),{userInfo:de}=(0,d.v9)((e=>e.userLogin)),ce=(null===de||void 0===de?void 0:de.isAdminSeller)&&!(null!==de&&void 0!==de&&de.isAdmin),me=Boolean(de&&(null===te||void 0===te?void 0:te.user)&&de._id===te.user._id),pe=Boolean(te&&!te.isPaid&&!te.isDelivered&&"COD"!==te.paymentMethod&&Array.isArray(te.orderItems)&&te.orderItems.length>0&&Number(te.totalPrice)>0&&(null===(t=te.shippingAddress)||void 0===t?void 0:t.address)),ue=!ae&&te?(ye=te.orderItems.reduce(((e,t)=>e+Number(t.price)*Number(t.qty)),0),(Math.round(100*ye)/100).toFixed(2)):"0.00";var ye;(0,r.useEffect)((()=>{X.current=!1,$(""),Z(""),S("")}),[b]),(0,r.useEffect)((()=>{if(!de)return void v.replace("/login");let e=!0;const t=()=>{e&&(window.paypal&&"function"===typeof window.paypal.Buttons?(x(!0),Z("")):Z("Online card / PayPal checkout failed to initialize. You can retry or switch to Cash on Delivery."))},a=()=>{e&&(x(!1),Z("Could not load PayPal checkout right now. You can retry or switch to Cash on Delivery."))};return!te||oe||se||te._id!==b?(ee({type:h.wV}),ee({type:h.Mo}),ee((0,f.s$)(b))):ce||te.isPaid||"COD"===te.paymentMethod||(window.paypal&&"function"===typeof window.paypal.Buttons?(x(!0),Z("")):me?(async()=>{const r=document.querySelector('script[data-paypal-sdk="true"]');if(r)window.paypal&&"function"===typeof window.paypal.Buttons?t():(r.addEventListener("load",t),r.addEventListener("error",a));else try{const{data:r}=await o().get("/api/config/paypal"),n=String(r||"").trim();if(!n)return void a();if(!e)return;const l=document.createElement("script");l.type="text/javascript",l.src=`https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(n)}&currency=USD&intent=capture`,l.async=!0,l.dataset.paypalSdk="true",l.addEventListener("load",t),l.addEventListener("error",a),document.body.appendChild(l)}catch{a()}})():x(!0)),()=>{e=!1;const r=document.querySelector('script[data-paypal-sdk="true"]');r&&(r.removeEventListener("load",t),r.removeEventListener("error",a))}}),[ee,v,de,b,oe,se,te,ce,me,O]),(0,r.useEffect)((()=>{if(!E||ce||!me||!te||te._id!==b||te.isPaid||"COD"===te.paymentMethod||!K.current||!window.paypal||"function"!==typeof window.paypal.Buttons)return;const e=K.current;e.innerHTML="";let t,a=!1;const r=Number(te.totalPrice);if(Number.isFinite(r)&&!(r<=0)){try{t=window.paypal.Buttons({style:{layout:"vertical",shape:"rect"},createOrder:(e,t)=>($(""),S(""),t.order.create({purchase_units:[{description:`Handmade Haven Order #${te._id.slice(-8).toUpperCase()}`,amount:{currency_code:"USD",value:r.toFixed(2)}}],application_context:{shipping_preference:"NO_SHIPPING"}})),onApprove:async(e,t)=>{if(!X.current)try{const e=await t.order.capture();if(a)return;if(!e||!e.id||"COMPLETED"!==String(e.status||"").toUpperCase())return void $("Payment was not completed. Your order has not been charged. You can retry or switch to Cash on Delivery.");X.current=!0,ee((0,f._r)(b,e))}catch{a||(X.current=!1,$("Your card / PayPal payment could not be completed. Your order was not marked paid. Please try again or switch to Cash on Delivery."))}},onCancel:()=>{a||$("Payment was cancelled before completion. Your order is saved and has not been charged. You can retry or switch to Cash on Delivery.")},onError:()=>{a||$("Debit/credit card payment could not be processed through PayPal. Your order is saved and unpaid. You can retry or switch to Cash on Delivery.")}}),t&&"function"===typeof t.render&&Promise.resolve(t.render(e)).catch((()=>{a||$("Could not display PayPal / card payment options. You can retry or switch to Cash on Delivery.")}))}catch{$("Could not initialize PayPal / card checkout. You can retry or switch to Cash on Delivery.")}return()=>{a=!0,t&&"function"===typeof t.close&&Promise.resolve(t.close()).catch((()=>{})),e.innerHTML=""}}$("This order total is invalid for online payment.")}),[ee,E,ce,me,te,b,O]);return de?re?r.createElement(m.Z,{variant:"danger"},re):ae||te&&te._id!==b?r.createElement(g.QN,null):te?r.createElement(k,null,r.createElement(P,null,"Order ",r.createElement(N,null,"#",te._id.slice(-8).toUpperCase())),r.createElement(w,{isPaid:te.isPaid,isDelivered:te.isDelivered,paymentMethod:te.paymentMethod}),r.createElement(i.Z,null,r.createElement(s.Z,{xs:12,lg:8},r.createElement(B,null,r.createElement(_,null,"\ud83d\ude9a Shipping Details"),r.createElement(Y,null,r.createElement(R,null,r.createElement(T,null,"Name"),r.createElement(j,null,(null===(a=te.user)||void 0===a?void 0:a.name)||"Customer details unavailable")),r.createElement(R,null,r.createElement(T,null,"Email"),r.createElement(j,null,null!==(n=te.user)&&void 0!==n&&n.email?r.createElement("a",{href:`mailto:${te.user.email}`},te.user.email):"Email unavailable")),r.createElement(R,null,r.createElement(T,null,"Address"),r.createElement(j,null,te.shippingAddress.address,", ",te.shippingAddress.city,","," ",te.shippingAddress.postalCode,", ",te.shippingAddress.country))),te.isDelivered?r.createElement(H,{success:!0},"\u2705 Delivered on ",new Date(te.deliveredAt).toLocaleDateString("en-IN")):r.createElement(H,null,"\u274c Not yet delivered")),r.createElement(B,null,r.createElement(_,null,"\ud83d\udcb3 Payment"),r.createElement(Y,null,r.createElement(R,null,r.createElement(T,null,"Method"),r.createElement(j,null,"COD"===te.paymentMethod?"\ud83c\udfe0 Cash on Delivery":"\ud83d\udcb3 PayPal"))),te.isPaid?r.createElement(H,{success:!0},"\u2705 Paid on ",new Date(te.paidAt).toLocaleDateString("en-IN")):"COD"===te.paymentMethod?r.createElement(H,{warning:!0},"\ud83c\udfe0 Pay on delivery"):r.createElement(H,null,"\u274c Not paid")),r.createElement(B,null,r.createElement(_,null,"\ud83d\udce6 Order Items"),0===te.orderItems.length?r.createElement(m.Z,null,"Order is empty"):te.orderItems.map(((e,t)=>r.createElement(q,{key:t},r.createElement(y.Z,{src:(0,u.J)(e.image),alt:e.name,aspectRatio:"1 / 1",className:"order-item-image",wrapperClassName:"order-item-image-frame"}),r.createElement(F,null,r.createElement(l.Link,{to:`/product/${e.product}`},e.name)),r.createElement(U,null,e.qty," \xd7 \u20b9",e.price," = \u20b9",e.qty*e.price)))))),r.createElement(s.Z,{xs:12,lg:4},r.createElement(M,null,r.createElement(_,null,"\ud83e\uddfe Order Summary"),r.createElement(G,null,r.createElement("span",null,ce?"Your items":"Items")," ",r.createElement("span",null,"\u20b9",ue)),!ce&&r.createElement(G,null,r.createElement("span",null,"Shipping")," ",r.createElement("span",null,"\u20b9",te.shippingPrice)),r.createElement(G,{total:!0},r.createElement("span",null,ce?"Your total":"Total"),r.createElement("span",null,"\u20b9",ce?ue:te.totalPrice)),!ce&&!te.isPaid&&"COD"!==te.paymentMethod&&r.createElement("div",{style:{marginTop:"1rem"}},ne&&r.createElement(p.Z,null),le&&r.createElement(m.Z,{variant:"danger"},le),(D||C)&&r.createElement(m.Z,{variant:"danger"},D||C),me?r.createElement(r.Fragment,null,!E&&!C&&r.createElement(p.Z,null),r.createElement("div",{ref:K}),(D||C||le)&&r.createElement(W,null,r.createElement(V,{type:"button",onClick:()=>{$(""),Z(""),S(""),X.current=!1;const e=document.querySelector('script[data-paypal-sdk="true"]');!e||window.paypal&&"function"===typeof window.paypal.Buttons||e.remove(),x(Boolean(window.paypal&&"function"===typeof window.paypal.Buttons)),I((e=>e+1))}},"Try Card / PayPal Again"),pe&&r.createElement(Q,{type:"button",onClick:async()=>{if(!L&&pe&&me){A(!0),$(""),Z("");try{ee({type:h.wV}),await ee((0,f.LD)(te._id)),S(`Switched to Cash on Delivery. Please pay \u20b9${te.totalPrice} when your order arrives.`)}catch(e){$((null===e||void 0===e?void 0:e.message)||"Could not switch this order to Cash on Delivery. Please try again.")}finally{A(!1)}}},disabled:L},L?"Switching to COD...":"Switch to Cash on Delivery (COD)"))):r.createElement(Q,{disabled:!0},"Pay with PayPal")),z&&r.createElement(m.Z,{variant:"success"},z),"COD"===te.paymentMethod&&!te.isPaid&&r.createElement(J,null,"\ud83c\udfe0 ",r.createElement("strong",null,"Cash on Delivery"),r.createElement("br",null),"Pay \u20b9",te.totalPrice," when your order arrives."),ie&&r.createElement(p.Z,null),de&&(de.isAdmin||de.isAdminSeller)&&(te.isPaid||"COD"===te.paymentMethod)&&!te.isDelivered&&r.createElement(Q,{onClick:()=>ee((0,f.rC)(te)),style:{marginTop:"1rem"}},"\u2705 Mark As Delivered"))))):r.createElement(m.Z,{variant:"danger"},"Order details are unavailable."):null},k=c.ZP.div`
  max-width: 1100px; margin: 0 auto; padding: 2rem 1rem;
  animation: ${v} 0.5s ease;
  @media (max-width: 768px) {
    padding: 1.25rem 0.75rem 5rem;
  }
`,P=c.ZP.h1`
  font-size: 1.6rem; font-weight: 800; color: #4a1c12;
  margin-bottom: 1.5rem; text-transform: uppercase; letter-spacing: 0.04em;
`,N=c.ZP.span`color: #b85c38;`,C=c.ZP.div`
  background: rgba(255,255,255,0.85); backdrop-filter: blur(12px);
  border: 1px solid rgba(184,92,56,0.12); border-radius: 20px;
  padding: 1.5rem; margin-bottom: 2rem;
  box-shadow: 0 4px 24px rgba(139,60,50,0.07);
`,Z=c.ZP.h3`
  font-size: 1rem; font-weight: 700; color: #4a1c12; margin-bottom: 1.2rem;
`,D=c.ZP.div`
  position: relative; padding: 0 1rem;
  @media (max-width: 768px) {
    padding: 0 0 0 0.75rem;
  }
`,$=c.ZP.div`
  position: absolute; top: 20px;
  left: calc(1rem + 20px); right: calc(1rem + 20px);
  height: 3px; background: #f0e0d8; border-radius: 2px;
  @media (max-width: 768px) {
    top: 20px;
    bottom: 20px;
    left: 19px;
    right: auto;
    width: 3px;
    height: auto;
  }
`,z=c.ZP.div`
  position: absolute; top: 20px; left: calc(1rem + 20px);
  height: 3px; border-radius: 2px;
  max-width: calc(100% - 2rem - 40px);
  background: linear-gradient(90deg, #b85c38, #e8926a);
  animation: ${b} 0.8s ease forwards;
  @media (prefers-reduced-motion: reduce) {
    animation: none;
    width: var(--fill);
  }
  @media (max-width: 768px) {
    top: 20px;
    left: 19px;
    width: 3px;
    max-width: none;
    height: var(--fill);
    background: linear-gradient(180deg, #b85c38, #e8926a);
    animation: none;
  }
`,S=c.ZP.div`
  display: flex; justify-content: space-between; padding-bottom: 0.5rem;
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    padding-left: 0;
  }
`,L=c.ZP.div`
  display: flex; flex-direction: column; align-items: center; gap: 6px; flex: 1;
  @media (max-width: 768px) {
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    gap: 0.75rem;
  }
`,A=c.ZP.div`
  width: 40px; height: 40px; border-radius: 50%;
  display: grid; place-items: center; font-size: 1rem; font-weight: 700;
  background: ${e=>e.done?"linear-gradient(135deg,#b85c38,#c4714a)":e.active?"#fde8de":"#f5ede9"};
  color:      ${e=>e.done?"#fff":e.active?"#b85c38":"#c9a090"};
  border: 2.5px solid ${e=>e.active?"#b85c38":"#e8d5cc"};
  transition: all 0.3s; position: relative; z-index: 1;
`,O=c.ZP.div`
  font-size: 0.68rem; font-weight: 600; text-align: center;
  color: ${e=>e.active?"#b85c38":"#c9a090"};
  @media (max-width: 768px) {
    text-align: left;
    font-size: 0.8rem;
  }
`,I=c.ZP.div`
  margin-top: 1rem; text-align: center; font-size: 0.85rem; font-weight: 700;
  color:      ${e=>e.delivered?"#2d7a4f":e.paid?"#b85c38":"#7a4030"};
  background: ${e=>e.delivered?"#e8f5ee":e.paid?"#fde8de":"#fdf0eb"};
  padding: 0.5rem 1rem; border-radius: 2rem; display: inline-block;
`,B=c.ZP.div`
  background: rgba(255,255,255,0.85); backdrop-filter: blur(8px);
  border: 1px solid rgba(184,92,56,0.1); border-radius: 16px;
  padding: 1.4rem; margin-bottom: 1.2rem;
  box-shadow: 0 4px 16px rgba(139,60,50,0.05);
`,M=(0,c.ZP)(B)`
  position: sticky; top: 1rem;
  @media (max-width: 991px) {
    position: static;
  }
`,_=c.ZP.h3`
  font-size: 0.95rem; font-weight: 700; color: #4a1c12;
  margin-bottom: 1rem; text-transform: uppercase; letter-spacing: 0.06em;
`,Y=c.ZP.div`display: flex; flex-direction: column; gap: 0.5rem;`,R=c.ZP.div`display: flex; gap: 0.5rem; flex-wrap: wrap;`,T=c.ZP.span`font-weight: 700; color: #7a4030; min-width: 70px; font-size: 0.87rem;`,j=c.ZP.span`color: #4a1c12; font-size: 0.87rem; a { color: #b85c38; }`,H=c.ZP.div`
  margin-top: 0.75rem; display: inline-block;
  padding: 0.3rem 0.9rem; border-radius: 2rem; font-size: 0.8rem; font-weight: 700;
  background: ${e=>e.success?"#e8f5ee":e.warning?"#fff8e6":"#fde8de"};
  color:      ${e=>e.success?"#2d7a4f":e.warning?"#9a6b00":"#b85c38"};
`,q=c.ZP.div`
  display: flex; align-items: center; gap: 1rem;
  padding: 0.6rem 0; border-bottom: 1px solid rgba(184,92,56,0.08);
  &:last-child { border-bottom: none; }
  @media (max-width: 768px) {
    flex-wrap: wrap;
    align-items: flex-start;
  }
`,F=c.ZP.div`
  flex: 1; font-size: 0.87rem;
  a { color: #4a1c12; font-weight: 600; &:hover { color: #b85c38; } }
`,U=c.ZP.div`
  font-size: 0.87rem; font-weight: 700; color: #b85c38; white-space: nowrap;
  @media (max-width: 768px) {
    width: 100%;
    white-space: normal;
    padding-left: calc(52px + 1rem);
  }
`,G=c.ZP.div`
  display: flex; justify-content: space-between; align-items: center;
  padding: 0.5rem 0;
  border-bottom: ${e=>e.total?"none":"1px solid rgba(184,92,56,0.08)"};
  font-weight: ${e=>e.total?800:400};
  font-size:   ${e=>e.total?"1.05rem":"0.9rem"};
  color:       ${e=>e.total?"#b85c38":"#4a1c12"};
  ${e=>e.total&&"margin-top: 0.5rem;"}
  @media (max-width: 768px) {
    font-size: ${e=>e.total?"1rem":"0.92rem"};
  }
`,Q=c.ZP.button`
  width: 100%; padding: 0.8rem;
  background: linear-gradient(135deg, #b85c38, #c4714a);
  color: #fff; border: none; border-radius: 12px;
  font-weight: 700; font-size: 0.95rem; cursor: pointer;
  transition: opacity 0.2s, transform 0.2s;
  &:hover:not(:disabled) { transform: translateY(-2px); }
  &:disabled { opacity: 0.5; cursor: not-allowed; }
`,V=c.ZP.button`
  width: 100%; padding: 0.7rem;
  background: #fff;
  color: #7a4030; border: 1px solid rgba(184,92,56,0.35); border-radius: 12px;
  font-weight: 600; font-size: 0.9rem; cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s;
  &:hover:not(:disabled) { background: #fdf6f0; border-color: #b85c38; }
  &:disabled { opacity: 0.5; cursor: not-allowed; }
`,W=c.ZP.div`
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  margin-top: 0.85rem;
`,J=c.ZP.div`
  margin-top: 1rem; padding: 1rem;
  background: linear-gradient(135deg, #fff8f0, #fdeee4);
  border: 1px solid rgba(184,92,56,0.2); border-radius: 12px;
  font-size: 0.87rem; color: #7a4030; line-height: 1.6; text-align: center;
`},98:(e,t,a)=>{a.d(t,{J:()=>r});const r=e=>{if(!e)return"";const t=String(e).trim();if(/^(https?:|data:|blob:)/i.test(t))return t;const a=t.replace(/\\/g,"/");return`https://handmade-haven-6ygd.onrender.com${a.startsWith("/")?a:`/${a}`}`}},158:(e,t,a)=>{a.d(t,{Z:()=>S});var r,n=a(7462),o=a(3366),l=a(1694),i=a.n(l),s=a(2791),d=a(3158),c=a(2134),m=a(162),p=a(4175),u=a(7726),y=a(7202),g=((r={})[u.d0]="show",r[u.cn]="show",r),f=s.forwardRef((function(e,t){var a=e.className,r=e.children,l=(0,o.Z)(e,["className","children"]),d=(0,s.useCallback)((function(e){(0,y.Z)(e),l.onEnter&&l.onEnter(e)}),[l]);return s.createElement(u.ZP,(0,n.Z)({ref:t,addEndListener:p.Z},l,{onEnter:d}),(function(e,t){return s.cloneElement(r,(0,n.Z)({},t,{className:i()("fade",a,r.props.className,g[e])}))}))}));f.defaultProps={in:!1,timeout:300,mountOnEnter:!1,unmountOnExit:!1,appear:!1},f.displayName="Fade";const h=f;var v=a(2007),b=a.n(v),E={label:b().string.isRequired,onClick:b().func},w=s.forwardRef((function(e,t){var a=e.label,r=e.onClick,l=e.className,d=(0,o.Z)(e,["label","onClick","className"]);return s.createElement("button",(0,n.Z)({ref:t,type:"button",className:i()("close",l),onClick:r},d),s.createElement("span",{"aria-hidden":"true"},"\xd7"),s.createElement("span",{className:"sr-only"},a))}));w.displayName="CloseButton",w.propTypes=E,w.defaultProps={label:"Close"};const x=w;var k=a(7472),P=a(6543),N=a(8054),C=(0,k.Z)("h4");C.displayName="DivStyledAsH4";var Z=(0,P.Z)("alert-heading",{Component:C}),D=(0,P.Z)("alert-link",{Component:N.Z}),$={show:!0,transition:h,closeLabel:"Close alert"},z=s.forwardRef((function(e,t){var a=(0,d.Ch)(e,{show:"onClose"}),r=a.bsPrefix,l=a.show,p=a.closeLabel,u=a.className,y=a.children,g=a.variant,f=a.onClose,v=a.dismissible,b=a.transition,E=(0,o.Z)(a,["bsPrefix","show","closeLabel","className","children","variant","onClose","dismissible","transition"]),w=(0,m.vE)(r,"alert"),k=(0,c.Z)((function(e){f&&f(!1,e)})),P=!0===b?h:b,N=s.createElement("div",(0,n.Z)({role:"alert"},P?E:void 0,{ref:t,className:i()(u,w,g&&w+"-"+g,v&&w+"-dismissible")}),v&&s.createElement(x,{onClick:k,label:p}),y);return P?s.createElement(P,(0,n.Z)({unmountOnExit:!0},E,{ref:void 0,in:l}),N):l?N:null}));z.displayName="Alert",z.defaultProps=$,z.Link=D,z.Heading=Z;const S=z},9743:(e,t,a)=>{a.d(t,{Z:()=>m});var r=a(7462),n=a(3366),o=a(1694),l=a.n(o),i=a(2791),s=a(162),d=["xl","lg","md","sm","xs"],c=i.forwardRef((function(e,t){var a=e.bsPrefix,o=e.className,c=e.noGutters,m=e.as,p=void 0===m?"div":m,u=(0,n.Z)(e,["bsPrefix","className","noGutters","as"]),y=(0,s.vE)(a,"row"),g=y+"-cols",f=[];return d.forEach((function(e){var t,a=u[e];delete u[e];var r="xs"!==e?"-"+e:"";null!=(t=null!=a&&"object"===typeof a?a.cols:a)&&f.push(""+g+r+"-"+t)})),i.createElement(p,(0,r.Z)({ref:t},u,{className:l().apply(void 0,[o,y,c&&"no-gutters"].concat(f))}))}));c.displayName="Row",c.defaultProps={noGutters:!1};const m=c},7472:(e,t,a)=>{a.d(t,{Z:()=>i});var r=a(7462),n=a(2791),o=a(1694),l=a.n(o);const i=function(e){return n.forwardRef((function(t,a){return n.createElement("div",(0,r.Z)({},t,{ref:a,className:l()(t.className,e)}))}))}}}]);
//# sourceMappingURL=678.0a619d32.chunk.js.map