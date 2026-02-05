import{j as t}from"./jsx-runtime-CDt2p4po.js";import{R as b,r as a}from"./index-GiUgBvb1.js";import{r as ft}from"./index-C8NrMXaH.js";import{c as gt}from"./cn-vT02P6BW.js";import{B as e}from"./Button-DqLdSrYn.js";import{B as Tt}from"./Badge-dxwrTEn6.js";const xt="Tooltip-module__tooltip___UA7H9",vt="Tooltip-module__fadeIn___Hyd9M",Bt="Tooltip-module__arrow___4zROk",wt="Tooltip-module__top___m2tnn",jt="Tooltip-module__bottom___9Twz4",yt="Tooltip-module__left___UPdrG",_t="Tooltip-module__right___CV--T",R={tooltip:xt,fadeIn:vt,arrow:Bt,top:wt,bottom:jt,left:yt,right:_t},o=b.forwardRef(({children:et,content:ot,position:y="top",arrow:nt=!1,delay:rt=200,className:it},st)=>{const[p,d]=a.useState(!1),[H,lt]=a.useState({top:0,left:0}),_=a.useRef(null),m=a.useRef(null),c=a.useRef();a.useImperativeHandle(st,()=>m.current);const at=()=>{if(!_.current||!m.current)return;const n=_.current.getBoundingClientRect(),r=m.current.getBoundingClientRect(),u=8;let i=0,s=0;switch(y){case"top":i=n.top-r.height-u,s=n.left+n.width/2-r.width/2;break;case"bottom":i=n.bottom+u,s=n.left+n.width/2-r.width/2;break;case"left":i=n.top+n.height/2-r.height/2,s=n.left-r.width-u;break;case"right":i=n.top+n.height/2-r.height/2,s=n.right+u;break}const l=8;s<l&&(s=l),s+r.width>window.innerWidth-l&&(s=window.innerWidth-r.width-l),i<l&&(i=l),i+r.height>window.innerHeight-l&&(i=window.innerHeight-r.height-l),lt({top:i,left:s})},ct=()=>{c.current=setTimeout(()=>{d(!0)},rt)},pt=()=>{c.current&&clearTimeout(c.current),d(!1)},dt=()=>{d(!0)},mt=()=>{d(!1)};a.useEffect(()=>{p&&at()},[p,y]),a.useEffect(()=>()=>{c.current&&clearTimeout(c.current)},[]);const ut=b.cloneElement(et,{ref:_,onMouseEnter:ct,onMouseLeave:pt,onFocus:dt,onBlur:mt,"aria-describedby":p?"tooltip":void 0}),ht=p?ft.createPortal(t.jsxs("div",{ref:m,id:"tooltip",role:"tooltip",className:gt(R.tooltip,R[y],it),style:{top:`${H.top}px`,left:`${H.left}px`},children:[ot,nt&&t.jsx("div",{className:R.arrow})]}),document.body):null;return t.jsxs(t.Fragment,{children:[ut,ht]})});o.displayName="Tooltip";o.__docgenInfo={description:`Tooltip component - displays contextual information on hover/focus

@example
\`\`\`tsx
<Tooltip content="Help text" position="top">
  <Button>Hover me</Button>
</Tooltip>
\`\`\``,methods:[],displayName:"Tooltip",props:{children:{required:!0,tsType:{name:"ReactReactElement",raw:"React.ReactElement"},description:"Trigger element"},content:{required:!0,tsType:{name:"string"},description:"Tooltip content (text only)"},position:{required:!1,tsType:{name:"union",raw:"'top' | 'bottom' | 'left' | 'right'",elements:[{name:"literal",value:"'top'"},{name:"literal",value:"'bottom'"},{name:"literal",value:"'left'"},{name:"literal",value:"'right'"}]},description:"Tooltip position",defaultValue:{value:"'top'",computed:!1}},arrow:{required:!1,tsType:{name:"boolean"},description:"Show arrow pointing to trigger",defaultValue:{value:"false",computed:!1}},delay:{required:!1,tsType:{name:"number"},description:"Delay before showing tooltip (ms)",defaultValue:{value:"200",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"Additional CSS class"}}};const Dt={title:"Components/Tooltip",component:o,parameters:{layout:"centered"},tags:["autodocs"]},h={args:{content:"This is a helpful tooltip",children:t.jsx(e,{children:"Hover me"})}},f={render:()=>t.jsxs("div",{style:{display:"flex",gap:"2rem",padding:"2rem"},children:[t.jsx(o,{position:"top",content:"Top tooltip",children:t.jsx(e,{children:"Top"})}),t.jsx(o,{position:"bottom",content:"Bottom tooltip",children:t.jsx(e,{children:"Bottom"})}),t.jsx(o,{position:"left",content:"Left tooltip",children:t.jsx(e,{children:"Left"})}),t.jsx(o,{position:"right",content:"Right tooltip",children:t.jsx(e,{children:"Right"})})]})},g={args:{content:"Tooltip with arrow",arrow:!0,children:t.jsx(e,{children:"Hover me"})}},T={args:{content:"Tooltip without arrow",arrow:!1,children:t.jsx(e,{children:"Hover me"})}},x={args:{content:"This tooltip appears after 500ms",delay:500,children:t.jsx(e,{children:"Hover me (500ms delay)"})}},v={render:()=>t.jsx(o,{content:"New feature available",children:t.jsx(Tt,{color:"primary",children:"New"})})},B={args:{content:"This is a longer tooltip content that demonstrates how the tooltip handles text wrapping and maintains readability with longer content strings.",children:t.jsx(e,{children:"Hover me"})}},w={render:()=>t.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"2rem",padding:"2rem"},children:[t.jsxs("div",{children:[t.jsx("h3",{children:"Default Theme"}),t.jsx(o,{content:"Default theme tooltip",children:t.jsx(e,{children:"Hover me"})})]}),t.jsxs("div",{children:[t.jsx("h3",{children:"Fintech Theme"}),t.jsx(o,{content:"Fintech theme tooltip",children:t.jsx(e,{children:"Hover me"})})]}),t.jsxs("div",{children:[t.jsx("h3",{children:"Healthcare Theme"}),t.jsx(o,{content:"Healthcare theme tooltip",children:t.jsx(e,{children:"Hover me"})})]})]})},j={render:()=>t.jsxs("div",{style:{display:"flex",gap:"1rem",flexWrap:"wrap",padding:"2rem"},children:[t.jsx(o,{content:"Responsive tooltip 1",children:t.jsx(e,{children:"Button 1"})}),t.jsx(o,{content:"Responsive tooltip 2",children:t.jsx(e,{children:"Button 2"})}),t.jsx(o,{content:"Responsive tooltip 3",children:t.jsx(e,{children:"Button 3"})}),t.jsx(o,{content:"Responsive tooltip 4",children:t.jsx(e,{children:"Button 4"})})]})};var S,C,E;h.parameters={...h.parameters,docs:{...(S=h.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    content: 'This is a helpful tooltip',
    children: <Button>Hover me</Button>
  }
}`,...(E=(C=h.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};var D,W,N;f.parameters={...f.parameters,docs:{...(D=f.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: '2rem',
    padding: '2rem'
  }}>
      <Tooltip position="top" content="Top tooltip">
        <Button>Top</Button>
      </Tooltip>
      <Tooltip position="bottom" content="Bottom tooltip">
        <Button>Bottom</Button>
      </Tooltip>
      <Tooltip position="left" content="Left tooltip">
        <Button>Left</Button>
      </Tooltip>
      <Tooltip position="right" content="Right tooltip">
        <Button>Right</Button>
      </Tooltip>
    </div>
}`,...(N=(W=f.parameters)==null?void 0:W.docs)==null?void 0:N.source}}};var A,L,F;g.parameters={...g.parameters,docs:{...(A=g.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    content: 'Tooltip with arrow',
    arrow: true,
    children: <Button>Hover me</Button>
  }
}`,...(F=(L=g.parameters)==null?void 0:L.docs)==null?void 0:F.source}}};var q,I,V;T.parameters={...T.parameters,docs:{...(q=T.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    content: 'Tooltip without arrow',
    arrow: false,
    children: <Button>Hover me</Button>
  }
}`,...(V=(I=T.parameters)==null?void 0:I.docs)==null?void 0:V.source}}};var k,M,P;x.parameters={...x.parameters,docs:{...(k=x.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    content: 'This tooltip appears after 500ms',
    delay: 500,
    children: <Button>Hover me (500ms delay)</Button>
  }
}`,...(P=(M=x.parameters)==null?void 0:M.docs)==null?void 0:P.source}}};var z,O,U;v.parameters={...v.parameters,docs:{...(z=v.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => <Tooltip content="New feature available">
      <Badge color="primary">New</Badge>
    </Tooltip>
}`,...(U=(O=v.parameters)==null?void 0:O.docs)==null?void 0:U.source}}};var $,G,J;B.parameters={...B.parameters,docs:{...($=B.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    content: 'This is a longer tooltip content that demonstrates how the tooltip handles text wrapping and maintains readability with longer content strings.',
    children: <Button>Hover me</Button>
  }
}`,...(J=(G=B.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var K,Q,X;w.parameters={...w.parameters,docs:{...(K=w.parameters)==null?void 0:K.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    gap: '2rem',
    padding: '2rem'
  }}>
      <div>
        <h3>Default Theme</h3>
        <Tooltip content="Default theme tooltip">
          <Button>Hover me</Button>
        </Tooltip>
      </div>
      <div>
        <h3>Fintech Theme</h3>
        <Tooltip content="Fintech theme tooltip">
          <Button>Hover me</Button>
        </Tooltip>
      </div>
      <div>
        <h3>Healthcare Theme</h3>
        <Tooltip content="Healthcare theme tooltip">
          <Button>Hover me</Button>
        </Tooltip>
      </div>
    </div>
}`,...(X=(Q=w.parameters)==null?void 0:Q.docs)==null?void 0:X.source}}};var Y,Z,tt;j.parameters={...j.parameters,docs:{...(Y=j.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
    padding: '2rem'
  }}>
      <Tooltip content="Responsive tooltip 1">
        <Button>Button 1</Button>
      </Tooltip>
      <Tooltip content="Responsive tooltip 2">
        <Button>Button 2</Button>
      </Tooltip>
      <Tooltip content="Responsive tooltip 3">
        <Button>Button 3</Button>
      </Tooltip>
      <Tooltip content="Responsive tooltip 4">
        <Button>Button 4</Button>
      </Tooltip>
    </div>
}`,...(tt=(Z=j.parameters)==null?void 0:Z.docs)==null?void 0:tt.source}}};const Wt=["Default","Positions","WithArrow","WithoutArrow","CustomDelay","WithBadge","LongContent","AllThemes","Responsive"];export{w as AllThemes,x as CustomDelay,h as Default,B as LongContent,f as Positions,j as Responsive,g as WithArrow,v as WithBadge,T as WithoutArrow,Wt as __namedExportsOrder,Dt as default};
