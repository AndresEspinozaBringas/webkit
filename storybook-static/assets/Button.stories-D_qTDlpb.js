import{j as r}from"./jsx-runtime-CDt2p4po.js";import{B as e}from"./Button-DqLdSrYn.js";import"./index-GiUgBvb1.js";import"./cn-vT02P6BW.js";const ie={title:"Components/Button",component:e,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{variant:{control:"select",options:["primary","secondary","outline","ghost"],description:"Variante visual del botón"},size:{control:"select",options:["sm","md","lg"],description:"Tamaño del botón"},disabled:{control:"boolean",description:"Estado deshabilitado"},loading:{control:"boolean",description:"Estado de carga con spinner"},fullWidth:{control:"boolean",description:"Ancho completo"},onClick:{action:"clicked"}}},f=()=>r.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"currentColor",children:r.jsx("path",{d:"M8 0L10 6H16L11 10L13 16L8 12L3 16L5 10L0 6H6L8 0Z"})}),a={args:{children:"Primary Button",variant:"primary"}},s={args:{children:"Secondary Button",variant:"secondary"}},t={args:{children:"Outline Button",variant:"outline"}},o={args:{children:"Ghost Button",variant:"ghost"}},n={render:()=>r.jsxs("div",{style:{display:"flex",gap:"1rem",flexWrap:"wrap"},children:[r.jsx(e,{variant:"primary",children:"Primary"}),r.jsx(e,{variant:"secondary",children:"Secondary"}),r.jsx(e,{variant:"outline",children:"Outline"}),r.jsx(e,{variant:"ghost",children:"Ghost"})]})},i={args:{children:"Small Button",size:"sm"}},d={args:{children:"Medium Button",size:"md"}},c={args:{children:"Large Button",size:"lg"}},l={render:()=>r.jsxs("div",{style:{display:"flex",gap:"1rem",alignItems:"center"},children:[r.jsx(e,{size:"sm",children:"Small"}),r.jsx(e,{size:"md",children:"Medium"}),r.jsx(e,{size:"lg",children:"Large"})]})},p={args:{children:"With Icon",leftIcon:r.jsx(f,{})}},u={args:{children:"With Icon",rightIcon:r.jsx(f,{})}},m={args:{children:"Both Icons",leftIcon:r.jsx(f,{}),rightIcon:r.jsx(f,{})}},g={args:{children:"Loading...",loading:!0}},h={render:()=>r.jsxs("div",{style:{display:"flex",gap:"1rem",flexWrap:"wrap"},children:[r.jsx(e,{variant:"primary",loading:!0,children:"Primary"}),r.jsx(e,{variant:"secondary",loading:!0,children:"Secondary"}),r.jsx(e,{variant:"outline",loading:!0,children:"Outline"}),r.jsx(e,{variant:"ghost",loading:!0,children:"Ghost"})]})},y={args:{children:"Disabled",disabled:!0}},B={render:()=>r.jsxs("div",{style:{display:"flex",gap:"1rem",flexWrap:"wrap"},children:[r.jsx(e,{variant:"primary",disabled:!0,children:"Primary"}),r.jsx(e,{variant:"secondary",disabled:!0,children:"Secondary"}),r.jsx(e,{variant:"outline",disabled:!0,children:"Outline"}),r.jsx(e,{variant:"ghost",disabled:!0,children:"Ghost"})]})},v={args:{children:"Full Width Button",fullWidth:!0},parameters:{layout:"padded"}},x={args:{children:"Playground Button",variant:"primary",size:"md",disabled:!1,loading:!1,fullWidth:!1}};var S,b,j,I,W;a.parameters={...a.parameters,docs:{...(S=a.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    children: 'Primary Button',
    variant: 'primary'
  }
}`,...(j=(b=a.parameters)==null?void 0:b.docs)==null?void 0:j.source},description:{story:"Botón primario - acción principal",...(W=(I=a.parameters)==null?void 0:I.docs)==null?void 0:W.description}}};var L,P,z,O,G;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    children: 'Secondary Button',
    variant: 'secondary'
  }
}`,...(z=(P=s.parameters)==null?void 0:P.docs)==null?void 0:z.source},description:{story:"Botón secundario - acción secundaria",...(G=(O=s.parameters)==null?void 0:O.docs)==null?void 0:G.description}}};var w,D,M,T,V;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    children: 'Outline Button',
    variant: 'outline'
  }
}`,...(M=(D=t.parameters)==null?void 0:D.docs)==null?void 0:M.source},description:{story:"Botón outline - acción terciaria",...(V=(T=t.parameters)==null?void 0:T.docs)==null?void 0:V.description}}};var A,C,E,F,R;o.parameters={...o.parameters,docs:{...(A=o.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    children: 'Ghost Button',
    variant: 'ghost'
  }
}`,...(E=(C=o.parameters)==null?void 0:C.docs)==null?void 0:E.source},description:{story:"Botón ghost - acción sutil",...(R=(F=o.parameters)==null?void 0:F.docs)==null?void 0:R.description}}};var k,q,H,_,Z;n.parameters={...n.parameters,docs:{...(k=n.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap'
  }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
}`,...(H=(q=n.parameters)==null?void 0:q.docs)==null?void 0:H.source},description:{story:"Todas las variantes",...(Z=(_=n.parameters)==null?void 0:_.docs)==null?void 0:Z.description}}};var J,K,N,Q,U;i.parameters={...i.parameters,docs:{...(J=i.parameters)==null?void 0:J.docs,source:{originalSource:`{
  args: {
    children: 'Small Button',
    size: 'sm'
  }
}`,...(N=(K=i.parameters)==null?void 0:K.docs)==null?void 0:N.source},description:{story:"Tamaño pequeño",...(U=(Q=i.parameters)==null?void 0:Q.docs)==null?void 0:U.description}}};var X,Y,$,rr,er;d.parameters={...d.parameters,docs:{...(X=d.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    children: 'Medium Button',
    size: 'md'
  }
}`,...($=(Y=d.parameters)==null?void 0:Y.docs)==null?void 0:$.source},description:{story:"Tamaño mediano (default)",...(er=(rr=d.parameters)==null?void 0:rr.docs)==null?void 0:er.description}}};var ar,sr,tr,or,nr;c.parameters={...c.parameters,docs:{...(ar=c.parameters)==null?void 0:ar.docs,source:{originalSource:`{
  args: {
    children: 'Large Button',
    size: 'lg'
  }
}`,...(tr=(sr=c.parameters)==null?void 0:sr.docs)==null?void 0:tr.source},description:{story:"Tamaño grande",...(nr=(or=c.parameters)==null?void 0:or.docs)==null?void 0:nr.description}}};var ir,dr,cr,lr,pr;l.parameters={...l.parameters,docs:{...(ir=l.parameters)==null?void 0:ir.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: '1rem',
    alignItems: 'center'
  }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
}`,...(cr=(dr=l.parameters)==null?void 0:dr.docs)==null?void 0:cr.source},description:{story:"Todos los tamaños",...(pr=(lr=l.parameters)==null?void 0:lr.docs)==null?void 0:pr.description}}};var ur,mr,gr,hr,yr;p.parameters={...p.parameters,docs:{...(ur=p.parameters)==null?void 0:ur.docs,source:{originalSource:`{
  args: {
    children: 'With Icon',
    leftIcon: <IconPlaceholder />
  }
}`,...(gr=(mr=p.parameters)==null?void 0:mr.docs)==null?void 0:gr.source},description:{story:"Con icono a la izquierda",...(yr=(hr=p.parameters)==null?void 0:hr.docs)==null?void 0:yr.description}}};var Br,vr,xr,fr,Sr;u.parameters={...u.parameters,docs:{...(Br=u.parameters)==null?void 0:Br.docs,source:{originalSource:`{
  args: {
    children: 'With Icon',
    rightIcon: <IconPlaceholder />
  }
}`,...(xr=(vr=u.parameters)==null?void 0:vr.docs)==null?void 0:xr.source},description:{story:"Con icono a la derecha",...(Sr=(fr=u.parameters)==null?void 0:fr.docs)==null?void 0:Sr.description}}};var br,jr,Ir,Wr,Lr;m.parameters={...m.parameters,docs:{...(br=m.parameters)==null?void 0:br.docs,source:{originalSource:`{
  args: {
    children: 'Both Icons',
    leftIcon: <IconPlaceholder />,
    rightIcon: <IconPlaceholder />
  }
}`,...(Ir=(jr=m.parameters)==null?void 0:jr.docs)==null?void 0:Ir.source},description:{story:"Con iconos en ambos lados",...(Lr=(Wr=m.parameters)==null?void 0:Wr.docs)==null?void 0:Lr.description}}};var Pr,zr,Or,Gr,wr;g.parameters={...g.parameters,docs:{...(Pr=g.parameters)==null?void 0:Pr.docs,source:{originalSource:`{
  args: {
    children: 'Loading...',
    loading: true
  }
}`,...(Or=(zr=g.parameters)==null?void 0:zr.docs)==null?void 0:Or.source},description:{story:"Estado de carga",...(wr=(Gr=g.parameters)==null?void 0:Gr.docs)==null?void 0:wr.description}}};var Dr,Mr,Tr,Vr,Ar;h.parameters={...h.parameters,docs:{...(Dr=h.parameters)==null?void 0:Dr.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap'
  }}>
      <Button variant="primary" loading>Primary</Button>
      <Button variant="secondary" loading>Secondary</Button>
      <Button variant="outline" loading>Outline</Button>
      <Button variant="ghost" loading>Ghost</Button>
    </div>
}`,...(Tr=(Mr=h.parameters)==null?void 0:Mr.docs)==null?void 0:Tr.source},description:{story:"Loading en diferentes variantes",...(Ar=(Vr=h.parameters)==null?void 0:Vr.docs)==null?void 0:Ar.description}}};var Cr,Er,Fr,Rr,kr;y.parameters={...y.parameters,docs:{...(Cr=y.parameters)==null?void 0:Cr.docs,source:{originalSource:`{
  args: {
    children: 'Disabled',
    disabled: true
  }
}`,...(Fr=(Er=y.parameters)==null?void 0:Er.docs)==null?void 0:Fr.source},description:{story:"Estado deshabilitado",...(kr=(Rr=y.parameters)==null?void 0:Rr.docs)==null?void 0:kr.description}}};var qr,Hr,_r,Zr,Jr;B.parameters={...B.parameters,docs:{...(qr=B.parameters)==null?void 0:qr.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap'
  }}>
      <Button variant="primary" disabled>Primary</Button>
      <Button variant="secondary" disabled>Secondary</Button>
      <Button variant="outline" disabled>Outline</Button>
      <Button variant="ghost" disabled>Ghost</Button>
    </div>
}`,...(_r=(Hr=B.parameters)==null?void 0:Hr.docs)==null?void 0:_r.source},description:{story:"Disabled en diferentes variantes",...(Jr=(Zr=B.parameters)==null?void 0:Zr.docs)==null?void 0:Jr.description}}};var Kr,Nr,Qr,Ur,Xr;v.parameters={...v.parameters,docs:{...(Kr=v.parameters)==null?void 0:Kr.docs,source:{originalSource:`{
  args: {
    children: 'Full Width Button',
    fullWidth: true
  },
  parameters: {
    layout: 'padded'
  }
}`,...(Qr=(Nr=v.parameters)==null?void 0:Nr.docs)==null?void 0:Qr.source},description:{story:"Ancho completo",...(Xr=(Ur=v.parameters)==null?void 0:Ur.docs)==null?void 0:Xr.description}}};var Yr,$r,re,ee,ae;x.parameters={...x.parameters,docs:{...(Yr=x.parameters)==null?void 0:Yr.docs,source:{originalSource:`{
  args: {
    children: 'Playground Button',
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false,
    fullWidth: false
  }
}`,...(re=($r=x.parameters)==null?void 0:$r.docs)==null?void 0:re.source},description:{story:"Playground interactivo",...(ae=(ee=x.parameters)==null?void 0:ee.docs)==null?void 0:ae.description}}};const de=["Primary","Secondary","Outline","Ghost","AllVariants","Small","Medium","Large","AllSizes","WithLeftIcon","WithRightIcon","WithBothIcons","Loading","LoadingVariants","Disabled","DisabledVariants","FullWidth","Playground"];export{l as AllSizes,n as AllVariants,y as Disabled,B as DisabledVariants,v as FullWidth,o as Ghost,c as Large,g as Loading,h as LoadingVariants,d as Medium,t as Outline,x as Playground,a as Primary,s as Secondary,i as Small,m as WithBothIcons,p as WithLeftIcon,u as WithRightIcon,de as __namedExportsOrder,ie as default};
