import{j as e}from"./jsx-runtime-CDt2p4po.js";import{B as r}from"./Badge-dxwrTEn6.js";import"./index-GiUgBvb1.js";import"./cn-vT02P6BW.js";const k={title:"Components/Badge",component:r,parameters:{layout:"centered",docs:{description:{component:"Badge es un componente para mostrar etiquetas, contadores o estados. Soporta múltiples variantes, colores y tamaños."}}},tags:["autodocs"],argTypes:{variant:{control:"select",options:["solid","outline","soft"]},color:{control:"select",options:["primary","secondary","success","warning","error","info","neutral"]},size:{control:"select",options:["sm","md","lg"]}}},a={args:{children:"Badge"}},s={render:()=>e.jsxs("div",{style:{display:"flex",gap:"0.5rem"},children:[e.jsx(r,{variant:"solid",children:"Solid"}),e.jsx(r,{variant:"outline",children:"Outline"}),e.jsx(r,{variant:"soft",children:"Soft"})]})},o={render:()=>e.jsxs("div",{style:{display:"flex",gap:"0.5rem",flexWrap:"wrap"},children:[e.jsx(r,{color:"primary",children:"Primary"}),e.jsx(r,{color:"secondary",children:"Secondary"}),e.jsx(r,{color:"success",children:"Success"}),e.jsx(r,{color:"warning",children:"Warning"}),e.jsx(r,{color:"error",children:"Error"}),e.jsx(r,{color:"info",children:"Info"}),e.jsx(r,{color:"neutral",children:"Neutral"})]})},d={render:()=>e.jsxs("div",{style:{display:"flex",gap:"0.5rem",alignItems:"center"},children:[e.jsx(r,{size:"sm",children:"Small"}),e.jsx(r,{size:"md",children:"Medium"}),e.jsx(r,{size:"lg",children:"Large"})]})},l={render:()=>e.jsxs("div",{style:{display:"flex",gap:"0.75rem"},children:[e.jsx(r,{dot:!0,color:"primary"}),e.jsx(r,{dot:!0,color:"success"}),e.jsx(r,{dot:!0,color:"warning"}),e.jsx(r,{dot:!0,color:"error"})]})},n={render:()=>e.jsxs("div",{style:{display:"flex",gap:"0.5rem"},children:[e.jsx(r,{max:99,children:50}),e.jsx(r,{max:99,children:99}),e.jsx(r,{max:99,children:150}),e.jsx(r,{max:9,children:100})]})},t={render:()=>e.jsxs("div",{style:{display:"flex",gap:"0.5rem"},children:[e.jsx(r,{removable:!0,onRemove:()=>alert("Removed!"),children:"React"}),e.jsx(r,{removable:!0,color:"success",onRemove:()=>alert("Removed!"),children:"TypeScript"}),e.jsx(r,{removable:!0,variant:"soft",color:"info",onRemove:()=>alert("Removed!"),children:"CSS"})]})},i={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[e.jsx(r,{dot:!0,color:"success"}),e.jsx("span",{children:"Online"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[e.jsx(r,{dot:!0,color:"warning"}),e.jsx("span",{children:"Away"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[e.jsx(r,{dot:!0,color:"error"}),e.jsx("span",{children:"Busy"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[e.jsx(r,{dot:!0,color:"neutral"}),e.jsx("span",{children:"Offline"})]})]})},c={args:{children:"Badge",variant:"solid",color:"primary",size:"md",removable:!1}};var m,p,g;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    children: 'Badge'
  }
}`,...(g=(p=a.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};var x,u,y;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: '0.5rem'
  }}>
      <Badge variant="solid">Solid</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="soft">Soft</Badge>
    </div>
}`,...(y=(u=s.parameters)==null?void 0:u.docs)==null?void 0:y.source}}};var v,B,f;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap'
  }}>
      <Badge color="primary">Primary</Badge>
      <Badge color="secondary">Secondary</Badge>
      <Badge color="success">Success</Badge>
      <Badge color="warning">Warning</Badge>
      <Badge color="error">Error</Badge>
      <Badge color="info">Info</Badge>
      <Badge color="neutral">Neutral</Badge>
    </div>
}`,...(f=(B=o.parameters)==null?void 0:B.docs)==null?void 0:f.source}}};var j,h,S;d.parameters={...d.parameters,docs:{...(j=d.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: '0.5rem',
    alignItems: 'center'
  }}>
      <Badge size="sm">Small</Badge>
      <Badge size="md">Medium</Badge>
      <Badge size="lg">Large</Badge>
    </div>
}`,...(S=(h=d.parameters)==null?void 0:h.docs)==null?void 0:S.source}}};var R,I,w;l.parameters={...l.parameters,docs:{...(R=l.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: '0.75rem'
  }}>
      <Badge dot color="primary" />
      <Badge dot color="success" />
      <Badge dot color="warning" />
      <Badge dot color="error" />
    </div>
}`,...(w=(I=l.parameters)==null?void 0:I.docs)==null?void 0:w.source}}};var z,b,A;n.parameters={...n.parameters,docs:{...(z=n.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: '0.5rem'
  }}>
      <Badge max={99}>{50}</Badge>
      <Badge max={99}>{99}</Badge>
      <Badge max={99}>{150}</Badge>
      <Badge max={9}>{100}</Badge>
    </div>
}`,...(A=(b=n.parameters)==null?void 0:b.docs)==null?void 0:A.source}}};var C,O,D;t.parameters={...t.parameters,docs:{...(C=t.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: '0.5rem'
  }}>
      <Badge removable onRemove={() => alert('Removed!')}>
        React
      </Badge>
      <Badge removable color="success" onRemove={() => alert('Removed!')}>
        TypeScript
      </Badge>
      <Badge removable variant="soft" color="info" onRemove={() => alert('Removed!')}>
        CSS
      </Badge>
    </div>
}`,...(D=(O=t.parameters)==null?void 0:O.docs)==null?void 0:D.source}}};var W,E,M;i.parameters={...i.parameters,docs:{...(W=i.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  }}>
      <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    }}>
        <Badge dot color="success" />
        <span>Online</span>
      </div>
      <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    }}>
        <Badge dot color="warning" />
        <span>Away</span>
      </div>
      <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    }}>
        <Badge dot color="error" />
        <span>Busy</span>
      </div>
      <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    }}>
        <Badge dot color="neutral" />
        <span>Offline</span>
      </div>
    </div>
}`,...(M=(E=i.parameters)==null?void 0:E.docs)==null?void 0:M.source}}};var P,T,L;c.parameters={...c.parameters,docs:{...(P=c.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    children: 'Badge',
    variant: 'solid',
    color: 'primary',
    size: 'md',
    removable: false
  }
}`,...(L=(T=c.parameters)==null?void 0:T.docs)==null?void 0:L.source}}};const F=["Default","AllVariants","AllColors","AllSizes","DotBadge","WithMaxCount","Removable","StatusIndicators","Playground"];export{o as AllColors,d as AllSizes,s as AllVariants,a as Default,l as DotBadge,c as Playground,t as Removable,i as StatusIndicators,n as WithMaxCount,F as __namedExportsOrder,k as default};
