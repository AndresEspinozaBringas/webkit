import{j as t}from"./jsx-runtime-CDt2p4po.js";import{r}from"./index-GiUgBvb1.js";import{r as H}from"./index-C8NrMXaH.js";import{c as $}from"./cn-vT02P6BW.js";const K="Toast-module__container___x4-Qm",V="Toast-module__top-left___XIFFW",Y="Toast-module__top-center___WCYAg",Z="Toast-module__top-right___R8IcT",tt="Toast-module__bottom-left___pDUZg",et="Toast-module__bottom-center___nSmyW",ot="Toast-module__bottom-right___9nPKO",st="Toast-module__toast___FLdHz",rt="Toast-module__slideIn___JlXMd",nt="Toast-module__content___U6Xwq",at="Toast-module__title___-H6R2",it="Toast-module__description___-QwfC",ct="Toast-module__actions___9hJvG",lt="Toast-module__actionButton___G8wLJ",dt="Toast-module__closeButton___vGr7g",ut="Toast-module__success___Oy694",mt="Toast-module__warning___84GC8",pt="Toast-module__error___hrQAA",_t="Toast-module__info___eq5bQ",s={container:K,"top-left":"Toast-module__top-left___XIFFW",topLeft:V,"top-center":"Toast-module__top-center___WCYAg",topCenter:Y,"top-right":"Toast-module__top-right___R8IcT",topRight:Z,"bottom-left":"Toast-module__bottom-left___pDUZg",bottomLeft:tt,"bottom-center":"Toast-module__bottom-center___nSmyW",bottomCenter:et,"bottom-right":"Toast-module__bottom-right___9nPKO",bottomRight:ot,toast:st,slideIn:rt,content:nt,title:at,description:it,actions:ct,actionButton:lt,closeButton:dt,success:ut,warning:mt,error:pt,info:_t},z=r.createContext(null);function p(){const e=r.useContext(z);if(!e)throw new Error("useToast must be used within ToastProvider");return e}const Tt=({id:e,title:a,description:o,type:d="info",duration:c=5e3,action:m,closable:C=!0,onDismiss:u})=>{const l=r.useRef();r.useEffect(()=>(c>0&&(l.current=setTimeout(()=>{u(e)},c)),()=>{l.current&&clearTimeout(l.current)}),[e,c,u]);const i=()=>{l.current&&clearTimeout(l.current),u(e)};return t.jsxs("div",{className:$(s.toast,s[d]),role:"status","aria-live":"polite",children:[t.jsxs("div",{className:s.content,children:[a&&t.jsx("div",{className:s.title,children:a}),o&&t.jsx("div",{className:s.description,children:o})]}),t.jsxs("div",{className:s.actions,children:[m&&t.jsx("button",{type:"button",onClick:()=>{m.onClick(),i()},className:s.actionButton,children:m.label}),C&&t.jsx("button",{type:"button",onClick:i,className:s.closeButton,"aria-label":"Cerrar",children:t.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:t.jsx("path",{d:"M12 4L4 12M4 4L12 12",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})})})]})]})},ht=({toasts:e,position:a,onDismiss:o})=>e.length===0?null:H.createPortal(t.jsx("div",{className:$(s.container,s[a||"top-right"]),children:e.map(d=>t.jsx(Tt,{...d,onDismiss:o},d.id))}),document.body),n=({children:e,position:a="top-right",maxToasts:o=3})=>{const[d,c]=r.useState([]),m=r.useRef(0),C=r.useCallback(i=>{const _=`toast-${m.current++}`;return c(w=>{let T=[...w,{id:_,...i,duration:i.duration??5e3,closable:i.closable??!0,createdAt:Date.now()}];return T.length>o&&(T=T.slice(-o)),T}),_},[o]),u=r.useCallback(i=>{c(_=>_.filter(w=>w.id!==i))},[]),l=r.useCallback(()=>{c([])},[]);return t.jsxs(z.Provider,{value:{toast:C,dismiss:u,dismissAll:l},children:[e,t.jsx(ht,{toasts:d,position:a,onDismiss:u})]})};n.__docgenInfo={description:"",methods:[],displayName:"ToastProvider",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},position:{required:!1,tsType:{name:"union",raw:"'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'",elements:[{name:"literal",value:"'top-left'"},{name:"literal",value:"'top-center'"},{name:"literal",value:"'top-right'"},{name:"literal",value:"'bottom-left'"},{name:"literal",value:"'bottom-center'"},{name:"literal",value:"'bottom-right'"}]},description:"Posición de los toasts @default 'top-right'",defaultValue:{value:"'top-right'",computed:!1}},maxToasts:{required:!1,tsType:{name:"number"},description:"Máximo de toasts simultáneos @default 3",defaultValue:{value:"3",computed:!1}}}};const wt={title:"Components/Toast",component:n,parameters:{layout:"centered",docs:{description:{component:"Toast es un componente para mostrar notificaciones temporales. Usa ToastProvider para envolver tu aplicación y useToast para mostrar toasts."}}},tags:["autodocs"]};function P(){const{toast:e}=p();return t.jsxs("div",{style:{display:"flex",gap:"0.5rem",flexWrap:"wrap"},children:[t.jsx("button",{onClick:()=>e({title:"Éxito",type:"success"}),children:"Success"}),t.jsx("button",{onClick:()=>e({title:"Advertencia",type:"warning"}),children:"Warning"}),t.jsx("button",{onClick:()=>e({title:"Error",type:"error"}),children:"Error"}),t.jsx("button",{onClick:()=>e({title:"Información",type:"info"}),children:"Info"})]})}function ft(){const{toast:e}=p();return t.jsx("button",{onClick:()=>e({title:"Cambios guardados",description:"Tu perfil ha sido actualizado correctamente",type:"success"}),children:"Show Toast with Description"})}function xt(){const{toast:e}=p();return t.jsx("button",{onClick:()=>e({title:"Archivo eliminado",description:"El archivo ha sido movido a la papelera",type:"info",action:{label:"Deshacer",onClick:()=>alert("Undo clicked!")}}),children:"Show Toast with Action"})}function bt(){const{toast:e}=p();return t.jsx("button",{onClick:()=>e({title:"Notificación persistente",description:"Este toast no desaparece automáticamente",type:"warning",duration:0}),children:"Show Persistent Toast"})}const h={render:()=>t.jsx(n,{children:t.jsx(P,{})})},f={render:()=>t.jsx(n,{children:t.jsx(ft,{})})},x={render:()=>t.jsx(n,{children:t.jsx(xt,{})})},b={render:()=>t.jsx(n,{children:t.jsx(bt,{})})},g={render:()=>t.jsx(n,{position:"top-left",children:t.jsx(P,{})})},v={render:()=>t.jsx(n,{position:"bottom-right",children:t.jsx(P,{})})},j={render:()=>{function e(){const{toast:a}=p();return t.jsx("button",{onClick:()=>{for(let o=0;o<5;o++)a({title:`Toast ${o+1}`,type:"info"})},children:"Show 5 Toasts (max 3)"})}return t.jsx(n,{maxToasts:3,children:t.jsx(e,{})})}};var y,k,D;h.parameters={...h.parameters,docs:{...(y=h.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => <ToastProvider>
      <ToastDemo />
    </ToastProvider>
}`,...(D=(k=h.parameters)==null?void 0:k.docs)==null?void 0:D.source}}};var R,W,S;f.parameters={...f.parameters,docs:{...(R=f.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => <ToastProvider>
      <ToastWithDescription />
    </ToastProvider>
}`,...(S=(W=f.parameters)==null?void 0:W.docs)==null?void 0:S.source}}};var A,L,N;x.parameters={...x.parameters,docs:{...(A=x.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => <ToastProvider>
      <ToastWithAction />
    </ToastProvider>
}`,...(N=(L=x.parameters)==null?void 0:L.docs)==null?void 0:N.source}}};var B,I,E;b.parameters={...b.parameters,docs:{...(B=b.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => <ToastProvider>
      <ToastPersistent />
    </ToastProvider>
}`,...(E=(I=b.parameters)==null?void 0:I.docs)==null?void 0:E.source}}};var M,q,F;g.parameters={...g.parameters,docs:{...(M=g.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => <ToastProvider position="top-left">
      <ToastDemo />
    </ToastProvider>
}`,...(F=(q=g.parameters)==null?void 0:q.docs)==null?void 0:F.source}}};var U,G,O;v.parameters={...v.parameters,docs:{...(U=v.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => <ToastProvider position="bottom-right">
      <ToastDemo />
    </ToastProvider>
}`,...(O=(G=v.parameters)==null?void 0:G.docs)==null?void 0:O.source}}};var Q,X,J;j.parameters={...j.parameters,docs:{...(Q=j.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  render: () => {
    function MultiToastDemo() {
      const {
        toast
      } = useToast();
      return <button onClick={() => {
        for (let i = 0; i < 5; i++) {
          toast({
            title: \`Toast \${i + 1}\`,
            type: 'info'
          });
        }
      }}>
          Show 5 Toasts (max 3)
        </button>;
    }
    return <ToastProvider maxToasts={3}>
        <MultiToastDemo />
      </ToastProvider>;
  }
}`,...(J=(X=j.parameters)==null?void 0:X.docs)==null?void 0:J.source}}};const Pt=["Default","WithDescription","WithAction","Persistent","TopLeft","BottomRight","MaxToasts"];export{v as BottomRight,h as Default,j as MaxToasts,b as Persistent,g as TopLeft,x as WithAction,f as WithDescription,Pt as __namedExportsOrder,wt as default};
