import{j as e}from"./jsx-runtime-CDt2p4po.js";import{R as T,r as i}from"./index-GiUgBvb1.js";import{r as R}from"./index-C8NrMXaH.js";import{c as w}from"./cn-vT02P6BW.js";import{B as l}from"./Button-DqLdSrYn.js";const E="Drawer-module__drawer___WqK1d",q="Drawer-module__left___xi3nD",N="Drawer-module__right___-oX-6",M="Drawer-module__top___7rGCn",F="Drawer-module__bottom___zd-25",L="Drawer-module__temporary___cwsk2",G="Drawer-module__slideInLeft___yb0xG",W="Drawer-module__slideInRight___-mqFH",A="Drawer-module__slideInTop___BoMlY",U="Drawer-module__slideInBottom___MaQ6c",z="Drawer-module__permanent___IFLJ6",V="Drawer-module__hidden___NgwdP",Y="Drawer-module__overlay___hcG1G",$="Drawer-module__fadeIn___z-CGM",H="Drawer-module__closeButton___e-OYT",a={drawer:E,left:q,right:N,top:M,bottom:F,temporary:L,slideInLeft:G,slideInRight:W,slideInTop:A,slideInBottom:U,permanent:z,hidden:V,overlay:Y,fadeIn:$,closeButton:H},p=T.forwardRef(({open:n,onOpenChange:t,position:o="left",mode:s="temporary",width:r=300,children:_,className:f},h)=>(i.useEffect(()=>{if(n&&s==="temporary")return document.body.style.overflow="hidden",()=>{document.body.style.overflow=""}},[n,s]),i.useEffect(()=>{if(!n)return;const y=P=>{P.key==="Escape"&&s==="temporary"&&t(!1)};return document.addEventListener("keydown",y),()=>document.removeEventListener("keydown",y)},[n,s,t]),s==="permanent"||!n?e.jsx("div",{ref:h,className:w(a.drawer,a[o],f,{[a.permanent]:s==="permanent",[a.hidden]:!n&&s!=="permanent"}),style:{width:typeof r=="number"?`${r}px`:r},children:_}):R.createPortal(e.jsxs(e.Fragment,{children:[e.jsx("div",{className:a.overlay,onClick:()=>t(!1)}),e.jsxs("div",{ref:h,className:w(a.drawer,a[o],a.temporary,f),style:{width:typeof r=="number"?`${r}px`:r},children:[e.jsx("div",{className:a.closeButton,children:e.jsx(l,{size:"sm",variant:"ghost",onClick:()=>t(!1),children:"✕"})}),_]})]}),document.body)));p.displayName="Drawer";p.__docgenInfo={description:"Drawer component - side panel for navigation or content",methods:[],displayName:"Drawer",props:{open:{required:!0,tsType:{name:"boolean"},description:""},onOpenChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(open: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"open"}],return:{name:"void"}}},description:""},position:{required:!1,tsType:{name:"union",raw:"'left' | 'right' | 'top' | 'bottom'",elements:[{name:"literal",value:"'left'"},{name:"literal",value:"'right'"},{name:"literal",value:"'top'"},{name:"literal",value:"'bottom'"}]},description:"",defaultValue:{value:"'left'",computed:!1}},mode:{required:!1,tsType:{name:"union",raw:"'temporary' | 'persistent' | 'permanent'",elements:[{name:"literal",value:"'temporary'"},{name:"literal",value:"'persistent'"},{name:"literal",value:"'permanent'"}]},description:"",defaultValue:{value:"'temporary'",computed:!1}},width:{required:!1,tsType:{name:"union",raw:"number | string",elements:[{name:"number"},{name:"string"}]},description:"",defaultValue:{value:"300",computed:!1}},children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const ee={title:"Components/Drawer",component:p,parameters:{layout:"centered"},tags:["autodocs"]},d={render:()=>{const[n,t]=i.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(l,{onClick:()=>t(!0),children:"Open Drawer"}),e.jsx(p,{open:n,onOpenChange:t,children:e.jsxs("div",{style:{padding:"2rem"},children:[e.jsx("h2",{children:"Drawer Content"}),e.jsx("p",{children:"This is a drawer panel."})]})})]})}},c={render:()=>{const[n,t]=i.useState("left"),[o,s]=i.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{display:"flex",gap:"1rem",flexWrap:"wrap"},children:["left","right","top","bottom"].map(r=>e.jsx(l,{onClick:()=>{t(r),s(!0)},children:r.charAt(0).toUpperCase()+r.slice(1)},r))}),e.jsx(p,{open:o,onOpenChange:s,position:n,children:e.jsx("div",{style:{padding:"2rem"},children:e.jsxs("h2",{children:["Drawer from ",n]})})})]})}},m={render:()=>{const[n,t]=i.useState("temporary"),[o,s]=i.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{display:"flex",gap:"1rem",flexWrap:"wrap"},children:["temporary","persistent","permanent"].map(r=>e.jsx(l,{onClick:()=>{t(r),s(!0)},children:r.charAt(0).toUpperCase()+r.slice(1)},r))}),e.jsx(p,{open:o,onOpenChange:s,mode:n,children:e.jsx("div",{style:{padding:"2rem"},children:e.jsxs("h2",{children:[n," Drawer"]})})})]})}},u={render:()=>{const[n,t]=i.useState(!1),[o,s]=i.useState("left");return e.jsxs(e.Fragment,{children:[e.jsx(l,{onClick:()=>t(!0),children:"Open Drawer"}),e.jsx(p,{open:n,onOpenChange:t,position:o,children:e.jsxs("div",{style:{padding:"2rem"},children:[e.jsx("h2",{children:"Drawer"}),e.jsxs("p",{children:["Position: ",o]})]})})]})}};var g,x,v;d.parameters={...d.parameters,docs:{...(g=d.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => {
    const [open, setOpen] = useState(false);
    return <>
        <Button onClick={() => setOpen(true)}>Open Drawer</Button>
        <Drawer open={open} onOpenChange={setOpen}>
          <div style={{
          padding: '2rem'
        }}>
            <h2>Drawer Content</h2>
            <p>This is a drawer panel.</p>
          </div>
        </Drawer>
      </>;
  }
}`,...(v=(x=d.parameters)==null?void 0:x.docs)==null?void 0:v.source}}};var D,j,O;c.parameters={...c.parameters,docs:{...(D=c.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => {
    const [position, setPosition] = useState<'left' | 'right' | 'top' | 'bottom'>('left');
    const [open, setOpen] = useState(false);
    return <>
        <div style={{
        display: 'flex',
        gap: '1rem',
        flexWrap: 'wrap'
      }}>
          {(['left', 'right', 'top', 'bottom'] as const).map(pos => <Button key={pos} onClick={() => {
          setPosition(pos);
          setOpen(true);
        }}>
              {pos.charAt(0).toUpperCase() + pos.slice(1)}
            </Button>)}
        </div>
        <Drawer open={open} onOpenChange={setOpen} position={position}>
          <div style={{
          padding: '2rem'
        }}>
            <h2>Drawer from {position}</h2>
          </div>
        </Drawer>
      </>;
  }
}`,...(O=(j=c.parameters)==null?void 0:j.docs)==null?void 0:O.source}}};var C,b,B;m.parameters={...m.parameters,docs:{...(C=m.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => {
    const [mode, setMode] = useState<'temporary' | 'persistent' | 'permanent'>('temporary');
    const [open, setOpen] = useState(false);
    return <>
        <div style={{
        display: 'flex',
        gap: '1rem',
        flexWrap: 'wrap'
      }}>
          {(['temporary', 'persistent', 'permanent'] as const).map(m => <Button key={m} onClick={() => {
          setMode(m);
          setOpen(true);
        }}>
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </Button>)}
        </div>
        <Drawer open={open} onOpenChange={setOpen} mode={mode}>
          <div style={{
          padding: '2rem'
        }}>
            <h2>{mode} Drawer</h2>
          </div>
        </Drawer>
      </>;
  }
}`,...(B=(b=m.parameters)==null?void 0:b.docs)==null?void 0:B.source}}};var S,I,k;u.parameters={...u.parameters,docs:{...(S=u.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => {
    const [open, setOpen] = useState(false);
    const [position, setPosition] = useState<'left' | 'right' | 'top' | 'bottom'>('left');
    return <>
        <Button onClick={() => setOpen(true)}>Open Drawer</Button>
        <Drawer open={open} onOpenChange={setOpen} position={position}>
          <div style={{
          padding: '2rem'
        }}>
            <h2>Drawer</h2>
            <p>Position: {position}</p>
          </div>
        </Drawer>
      </>;
  }
}`,...(k=(I=u.parameters)==null?void 0:I.docs)==null?void 0:k.source}}};const ne=["Default","Positions","Modes","Playground"];export{d as Default,m as Modes,u as Playground,c as Positions,ne as __namedExportsOrder,ee as default};
