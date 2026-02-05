import{j as e}from"./jsx-runtime-CDt2p4po.js";import{R as O,r as l}from"./index-GiUgBvb1.js";import{r as ve}from"./index-C8NrMXaH.js";import{c as ge}from"./cn-vT02P6BW.js";import{B as t}from"./Button-DqLdSrYn.js";import{C as he}from"./Card-Cxf_B_67.js";const fe="Popover-module__popover___E9K9X",xe="Popover-module__fadeIn___o3yPl",Pe="Popover-module__arrow___5A-0e",ye="Popover-module__top___TYlrh",we="Popover-module__bottom___wGs70",je="Popover-module__left___h7fCr",ke="Popover-module__right___--bJW",R={popover:fe,fadeIn:xe,arrow:Pe,top:ye,bottom:we,left:je,right:ke},r=O.forwardRef(({children:m,content:h,trigger:u="click",open:b,onOpenChange:C,position:_="bottom",arrow:ne=!1,className:ie},se)=>{const[ce,ae]=l.useState(!1),[T,le]=l.useState({top:0,left:0}),v=l.useRef(null),p=l.useRef(null),E=b!==void 0,d=E?b:ce;l.useImperativeHandle(se,()=>p.current);const g=o=>{E||ae(o),C==null||C(o)},pe=()=>{if(!v.current||!p.current)return;const o=v.current.getBoundingClientRect(),n=p.current.getBoundingClientRect(),i=8;let s=0,c=0;switch(_){case"top":s=o.top-n.height-i,c=o.left+o.width/2-n.width/2;break;case"bottom":s=o.bottom+i,c=o.left+o.width/2-n.width/2;break;case"left":s=o.top+o.height/2-n.height/2,c=o.left-n.width-i;break;case"right":s=o.top+o.height/2-n.height/2,c=o.right+i;break}const a=8;c<a&&(c=a),c+n.width>window.innerWidth-a&&(c=window.innerWidth-n.width-a),s<a&&(s=a),s+n.height>window.innerHeight-a&&(s=window.innerHeight-n.height-a),le({top:s,left:c})},de=()=>{u==="click"&&g(!d)},S=()=>{u==="hover"&&g(!0)},W=()=>{u==="hover"&&g(!1)};l.useEffect(()=>{if(!d||u==="manual")return;const o=i=>{v.current&&!v.current.contains(i.target)&&p.current&&!p.current.contains(i.target)&&g(!1)},n=i=>{i.key==="Escape"&&g(!1)};return document.addEventListener("mousedown",o),document.addEventListener("keydown",n),()=>{document.removeEventListener("mousedown",o),document.removeEventListener("keydown",n)}},[d,u]),l.useEffect(()=>{d&&pe()},[d,_]);const me=O.cloneElement(m,{ref:v,onClick:de,onMouseEnter:S,onMouseLeave:W}),ue=d?ve.createPortal(e.jsxs("div",{ref:p,role:"dialog","aria-label":"Popover",className:ge(R.popover,R[_],ie),style:{top:`${T.top}px`,left:`${T.left}px`},onMouseEnter:S,onMouseLeave:W,children:[h,ne&&e.jsx("div",{className:R.arrow})]}),document.body):null;return e.jsxs(e.Fragment,{children:[me,ue]})});r.displayName="Popover";r.__docgenInfo={description:`Popover component - displays rich contextual information on click/hover

@example
\`\`\`tsx
<Popover content={<div>Rich content</div>} trigger="click">
  <Button>Click me</Button>
</Popover>
\`\`\``,methods:[],displayName:"Popover",props:{children:{required:!0,tsType:{name:"ReactReactElement",raw:"React.ReactElement"},description:"Trigger element"},content:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Popover content (rich content allowed)"},trigger:{required:!1,tsType:{name:"union",raw:"'click' | 'hover' | 'manual'",elements:[{name:"literal",value:"'click'"},{name:"literal",value:"'hover'"},{name:"literal",value:"'manual'"}]},description:"Popover trigger type",defaultValue:{value:"'click'",computed:!1}},open:{required:!1,tsType:{name:"boolean"},description:"Controlled open state (for manual trigger)"},onOpenChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(open: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"open"}],return:{name:"void"}}},description:"Callback when open state changes"},position:{required:!1,tsType:{name:"union",raw:"'top' | 'bottom' | 'left' | 'right'",elements:[{name:"literal",value:"'top'"},{name:"literal",value:"'bottom'"},{name:"literal",value:"'left'"},{name:"literal",value:"'right'"}]},description:"Popover position",defaultValue:{value:"'bottom'",computed:!1}},arrow:{required:!1,tsType:{name:"boolean"},description:"Show arrow pointing to trigger",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"Additional CSS class"}}};const Ee={title:"Components/Popover",component:r,parameters:{layout:"centered"},tags:["autodocs"]},f={render:()=>e.jsx(r,{content:"This is a popover with rich content",trigger:"click",children:e.jsx(t,{children:"Click me"})})},x={render:()=>e.jsx(r,{content:"Hover to see popover",trigger:"hover",children:e.jsx(t,{children:"Hover me"})})},P={render:()=>e.jsx(r,{content:"Popover with arrow",trigger:"click",arrow:!0,children:e.jsx(t,{children:"Click me"})})},y={render:()=>e.jsxs("div",{style:{display:"flex",gap:"2rem",justifyContent:"center",padding:"2rem"},children:[e.jsx(r,{content:"Top position",position:"top",trigger:"click",children:e.jsx(t,{children:"Top"})}),e.jsx(r,{content:"Bottom position",position:"bottom",trigger:"click",children:e.jsx(t,{children:"Bottom"})}),e.jsx(r,{content:"Left position",position:"left",trigger:"click",children:e.jsx(t,{children:"Left"})}),e.jsx(r,{content:"Right position",position:"right",trigger:"click",children:e.jsx(t,{children:"Right"})})]})},w={render:()=>e.jsx(r,{content:e.jsxs("div",{style:{minWidth:"250px"},children:[e.jsx("h3",{style:{margin:"0 0 0.5rem 0"},children:"Popover Title"}),e.jsx("p",{style:{margin:"0 0 1rem 0",fontSize:"0.875rem"},children:"This popover contains rich content including text, buttons, and other elements."}),e.jsxs("div",{style:{display:"flex",gap:"0.5rem"},children:[e.jsx(t,{size:"sm",children:"Action 1"}),e.jsx(t,{size:"sm",variant:"secondary",children:"Action 2"})]})]}),trigger:"click",arrow:!0,children:e.jsx(t,{children:"Open Popover"})})},j={render:()=>{const[m,h]=l.useState(!1);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem",alignItems:"center"},children:[e.jsx(r,{content:"Controlled popover",trigger:"manual",open:m,onOpenChange:h,children:e.jsx(t,{children:"Controlled"})}),e.jsxs(t,{variant:"secondary",onClick:()=>h(!m),children:[m?"Close":"Open"," Popover"]})]})}},k={render:()=>e.jsxs("div",{style:{display:"flex",gap:"1rem",justifyContent:"center"},children:[e.jsx(r,{content:"First popover",trigger:"click",children:e.jsx(t,{children:"Popover 1"})}),e.jsx(r,{content:"Second popover",trigger:"click",children:e.jsx(t,{children:"Popover 2"})}),e.jsx(r,{content:"Third popover",trigger:"click",children:e.jsx(t,{children:"Popover 3"})})]})},B={render:()=>e.jsx(r,{content:e.jsx(he,{style:{minWidth:"300px"},children:e.jsxs("div",{style:{padding:"1rem"},children:[e.jsx("h3",{style:{margin:"0 0 0.5rem 0"},children:"Card in Popover"}),e.jsx("p",{style:{margin:"0"},children:"You can put any React component inside a popover, including cards, forms, and more."})]})}),trigger:"click",children:e.jsx(t,{children:"Show Card"})})};var L,H,q;f.parameters={...f.parameters,docs:{...(L=f.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => <Popover content="This is a popover with rich content" trigger="click">
      <Button>Click me</Button>
    </Popover>
}`,...(q=(H=f.parameters)==null?void 0:H.docs)==null?void 0:q.source}}};var A,I,M;x.parameters={...x.parameters,docs:{...(A=x.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => <Popover content="Hover to see popover" trigger="hover">
      <Button>Hover me</Button>
    </Popover>
}`,...(M=(I=x.parameters)==null?void 0:I.docs)==null?void 0:M.source}}};var N,z,D;P.parameters={...P.parameters,docs:{...(N=P.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => <Popover content="Popover with arrow" trigger="click" arrow>
      <Button>Click me</Button>
    </Popover>
}`,...(D=(z=P.parameters)==null?void 0:z.docs)==null?void 0:D.source}}};var F,V,Y;y.parameters={...y.parameters,docs:{...(F=y.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: '2rem',
    justifyContent: 'center',
    padding: '2rem'
  }}>
      <Popover content="Top position" position="top" trigger="click">
        <Button>Top</Button>
      </Popover>
      <Popover content="Bottom position" position="bottom" trigger="click">
        <Button>Bottom</Button>
      </Popover>
      <Popover content="Left position" position="left" trigger="click">
        <Button>Left</Button>
      </Popover>
      <Popover content="Right position" position="right" trigger="click">
        <Button>Right</Button>
      </Popover>
    </div>
}`,...(Y=(V=y.parameters)==null?void 0:V.docs)==null?void 0:Y.source}}};var $,G,J;w.parameters={...w.parameters,docs:{...($=w.parameters)==null?void 0:$.docs,source:{originalSource:`{
  render: () => <Popover content={<div style={{
    minWidth: '250px'
  }}>
          <h3 style={{
      margin: '0 0 0.5rem 0'
    }}>Popover Title</h3>
          <p style={{
      margin: '0 0 1rem 0',
      fontSize: '0.875rem'
    }}>
            This popover contains rich content including text, buttons, and other elements.
          </p>
          <div style={{
      display: 'flex',
      gap: '0.5rem'
    }}>
            <Button size="sm">Action 1</Button>
            <Button size="sm" variant="secondary">
              Action 2
            </Button>
          </div>
        </div>} trigger="click" arrow>
      <Button>Open Popover</Button>
    </Popover>
}`,...(J=(G=w.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var K,X,Q;j.parameters={...j.parameters,docs:{...(K=j.parameters)==null?void 0:K.docs,source:{originalSource:`{
  render: () => {
    const [open, setOpen] = useState(false);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      alignItems: 'center'
    }}>
        <Popover content="Controlled popover" trigger="manual" open={open} onOpenChange={setOpen}>
          <Button>Controlled</Button>
        </Popover>
        <Button variant="secondary" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Open'} Popover
        </Button>
      </div>;
  }
}`,...(Q=(X=j.parameters)==null?void 0:X.docs)==null?void 0:Q.source}}};var U,Z,ee;k.parameters={...k.parameters,docs:{...(U=k.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center'
  }}>
      <Popover content="First popover" trigger="click">
        <Button>Popover 1</Button>
      </Popover>
      <Popover content="Second popover" trigger="click">
        <Button>Popover 2</Button>
      </Popover>
      <Popover content="Third popover" trigger="click">
        <Button>Popover 3</Button>
      </Popover>
    </div>
}`,...(ee=(Z=k.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var oe,te,re;B.parameters={...B.parameters,docs:{...(oe=B.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  render: () => <Popover content={<Card style={{
    minWidth: '300px'
  }}>
          <div style={{
      padding: '1rem'
    }}>
            <h3 style={{
        margin: '0 0 0.5rem 0'
      }}>Card in Popover</h3>
            <p style={{
        margin: '0'
      }}>
              You can put any React component inside a popover, including cards, forms, and more.
            </p>
          </div>
        </Card>} trigger="click">
      <Button>Show Card</Button>
    </Popover>
}`,...(re=(te=B.parameters)==null?void 0:te.docs)==null?void 0:re.source}}};const Se=["Default","WithHoverTrigger","WithArrow","Positions","RichContent","Controlled","MultiplePopovers","WithCard"];export{j as Controlled,f as Default,k as MultiplePopovers,y as Positions,w as RichContent,P as WithArrow,B as WithCard,x as WithHoverTrigger,Se as __namedExportsOrder,Ee as default};
