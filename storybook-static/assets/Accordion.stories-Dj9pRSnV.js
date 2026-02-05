import{j as e}from"./jsx-runtime-CDt2p4po.js";import{r as A}from"./index-GiUgBvb1.js";import{c as f}from"./cn-vT02P6BW.js";const Ae="Accordion-module__accordion___LVhhv",xe="Accordion-module__item___7ryVk",ye="Accordion-module__disabled___x7TBB",fe="Accordion-module__trigger___9BYFY",ve="Accordion-module__triggerContent___tqrKZ",je="Accordion-module__chevron___i-HVZ",Ce="Accordion-module__open___98jLY",Ie="Accordion-module__content___PEM9t",g={accordion:Ae,item:xe,disabled:ye,trigger:fe,triggerContent:ve,chevron:je,open:Ce,content:Ie},ue=A.createContext(null);function pe(){const r=A.useContext(ue);if(!r)throw new Error("Accordion compound components must be used within Accordion");return r}const d=({children:r,value:i,defaultValue:s="",onChange:l,type:u="single",collapsible:p=!1,className:W})=>{const c=i!==void 0,[j,C]=A.useState(s),h=c?i:j,I=m=>{let a;if(u==="single")a=p&&h===m?"":m;else{const x=Array.isArray(h)?h:[];a=x.includes(m)?x.filter(y=>y!==m):[...x,m]}c||C(a),l==null||l(a)},T=m=>{typeof m=="string"&&I(m)};return e.jsx(ue.Provider,{value:{value:h,onChange:T,type:u,collapsible:p},children:e.jsx("div",{className:f(g.accordion,W),children:r})})},n=({children:r,value:i,disabled:s=!1,className:l})=>{const{value:u}=pe(),p=Array.isArray(u)?u.includes(i):u===i;return e.jsx("div",{className:f(g.item,p&&g.open,s&&g.disabled,l),children:e.jsx(ge.Provider,{value:{value:i,isOpen:p,disabled:s},children:r})})},ge=A.createContext(null);function he(){const r=A.useContext(ge);if(!r)throw new Error("AccordionTrigger/Content must be used within AccordionItem");return r}const t=({children:r,className:i})=>{const{onChange:s}=pe(),{value:l,isOpen:u,disabled:p}=he(),W=c=>{var j,C,h,I,T,m;if(!p){if((c.key==="Enter"||c.key===" ")&&(c.preventDefault(),s(l)),c.key==="ArrowDown"){c.preventDefault();const a=((C=(j=c.currentTarget.parentElement)==null?void 0:j.parentElement)==null?void 0:C.querySelectorAll('[role="button"]'))||[],y=(Array.from(a).indexOf(c.currentTarget)+1)%a.length;(h=a[y])==null||h.focus()}if(c.key==="ArrowUp"){c.preventDefault();const a=((T=(I=c.currentTarget.parentElement)==null?void 0:I.parentElement)==null?void 0:T.querySelectorAll('[role="button"]'))||[],y=(Array.from(a).indexOf(c.currentTarget)-1+a.length)%a.length;(m=a[y])==null||m.focus()}}};return e.jsxs("button",{type:"button",role:"button",onClick:()=>!p&&s(l),onKeyDown:W,"aria-expanded":u,"aria-controls":`accordion-content-${l}`,disabled:p,className:f(g.trigger,i),children:[e.jsx("span",{className:g.triggerContent,children:r}),e.jsx("span",{className:f(g.chevron,u&&g.open),"aria-hidden":"true",children:e.jsx("svg",{viewBox:"0 0 20 20",fill:"currentColor",children:e.jsx("path",{fillRule:"evenodd",d:"M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z",clipRule:"evenodd"})})})]})},o=({children:r,className:i})=>{const{value:s,isOpen:l}=he();return l?e.jsx("div",{id:`accordion-content-${s}`,role:"region",className:f(g.content,i),children:r}):null};d.__docgenInfo={description:"",methods:[],displayName:"Accordion",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},value:{required:!1,tsType:{name:"union",raw:"string | string[]",elements:[{name:"string"},{name:"Array",elements:[{name:"string"}],raw:"string[]"}]},description:""},defaultValue:{required:!1,tsType:{name:"union",raw:"string | string[]",elements:[{name:"string"},{name:"Array",elements:[{name:"string"}],raw:"string[]"}]},description:"",defaultValue:{value:"''",computed:!1}},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string | string[]) => void",signature:{arguments:[{type:{name:"union",raw:"string | string[]",elements:[{name:"string"},{name:"Array",elements:[{name:"string"}],raw:"string[]"}]},name:"value"}],return:{name:"void"}}},description:""},type:{required:!1,tsType:{name:"union",raw:"'single' | 'multiple'",elements:[{name:"literal",value:"'single'"},{name:"literal",value:"'multiple'"}]},description:"",defaultValue:{value:"'single'",computed:!1}},collapsible:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};n.__docgenInfo={description:"",methods:[],displayName:"AccordionItem",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},value:{required:!0,tsType:{name:"string"},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};t.__docgenInfo={description:"",methods:[],displayName:"AccordionTrigger",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};o.__docgenInfo={description:"",methods:[],displayName:"AccordionContent",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const Te="Accordion-stories-module__controlInfo___Ze73q",Se="Accordion-stories-module__longContent___DkLoU",be="Accordion-stories-module__nestedContent___rV6DZ",_e="Accordion-stories-module__faqContainer___6lNHq",v={controlInfo:Te,longContent:Se,nestedContent:be,faqContainer:_e},ze={title:"Components/Accordion",component:d,parameters:{layout:"padded"},tags:["autodocs"]},S={render:()=>e.jsxs(d,{type:"single",defaultValue:"item1",children:[e.jsxs(n,{value:"item1",children:[e.jsx(t,{children:"What is React?"}),e.jsx(o,{children:"React is a JavaScript library for building user interfaces with reusable components."})]}),e.jsxs(n,{value:"item2",children:[e.jsx(t,{children:"What is TypeScript?"}),e.jsx(o,{children:"TypeScript is a typed superset of JavaScript that compiles to plain JavaScript."})]}),e.jsxs(n,{value:"item3",children:[e.jsx(t,{children:"What is CSS Modules?"}),e.jsx(o,{children:"CSS Modules are CSS files in which all class names and animation names are scoped locally by default."})]})]})},b={render:()=>e.jsxs(d,{type:"multiple",defaultValue:["item1","item2"],children:[e.jsxs(n,{value:"item1",children:[e.jsx(t,{children:"Feature 1"}),e.jsx(o,{children:"You can open multiple items at the same time in multiple mode."})]}),e.jsxs(n,{value:"item2",children:[e.jsx(t,{children:"Feature 2"}),e.jsx(o,{children:"Each item can be expanded or collapsed independently."})]}),e.jsxs(n,{value:"item3",children:[e.jsx(t,{children:"Feature 3"}),e.jsx(o,{children:"The state is managed by the Accordion component using Context."})]})]})},_={render:()=>e.jsxs(d,{type:"single",collapsible:!0,defaultValue:"item1",children:[e.jsxs(n,{value:"item1",children:[e.jsx(t,{children:"Click to expand or collapse"}),e.jsx(o,{children:"In collapsible mode, you can close all items by clicking the open item again."})]}),e.jsxs(n,{value:"item2",children:[e.jsx(t,{children:"Another item"}),e.jsx(o,{children:"Try clicking the first item again to collapse it completely."})]})]})},q={render:()=>e.jsxs(d,{type:"single",defaultValue:"item1",children:[e.jsxs(n,{value:"item1",children:[e.jsx(t,{children:"Enabled Item"}),e.jsx(o,{children:"This item can be expanded and collapsed normally."})]}),e.jsxs(n,{value:"item2",disabled:!0,children:[e.jsx(t,{children:"Disabled Item"}),e.jsx(o,{children:"This item cannot be interacted with."})]}),e.jsxs(n,{value:"item3",children:[e.jsx(t,{children:"Another Enabled Item"}),e.jsx(o,{children:"This item can also be expanded and collapsed."})]})]})},w={render:()=>{const[r,i]=A.useState(["item1"]);return e.jsxs("div",{children:[e.jsxs("div",{className:v.controlInfo,children:["Open items: ",r.length===0?"None":r.join(", ")]}),e.jsxs(d,{type:"multiple",value:r,onChange:s=>i(Array.isArray(s)?s:[s]),children:[e.jsxs(n,{value:"item1",children:[e.jsx(t,{children:"Item 1"}),e.jsx(o,{children:"Content for item 1"})]}),e.jsxs(n,{value:"item2",children:[e.jsx(t,{children:"Item 2"}),e.jsx(o,{children:"Content for item 2"})]}),e.jsxs(n,{value:"item3",children:[e.jsx(t,{children:"Item 3"}),e.jsx(o,{children:"Content for item 3"})]})]})]})}},N={render:()=>e.jsxs(d,{type:"single",defaultValue:"item1",children:[e.jsxs(n,{value:"item1",children:[e.jsx(t,{children:"Expandable Section"}),e.jsx(o,{children:e.jsxs("div",{className:v.longContent,children:[e.jsx("h4",{children:"Lorem Ipsum"}),e.jsx("p",{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."}),e.jsx("p",{children:"Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."})]})})]}),e.jsxs(n,{value:"item2",children:[e.jsx(t,{children:"Another Section"}),e.jsx(o,{children:e.jsxs("div",{className:v.longContent,children:[e.jsx("h4",{children:"More Content"}),e.jsx("p",{children:"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo."})]})})]})]})},z={render:()=>e.jsx(d,{type:"single",collapsible:!0,children:Array.from({length:10}).map((r,i)=>e.jsxs(n,{value:`item${i+1}`,children:[e.jsxs(t,{children:["Item ",i+1]}),e.jsxs(o,{children:["This is the content for item ",i+1,". You can navigate through items using arrow keys."]})]},i))})},V={render:()=>e.jsxs(d,{type:"single",defaultValue:"item1",children:[e.jsxs(n,{value:"item1",children:[e.jsx(t,{children:"Parent Item"}),e.jsx(o,{children:e.jsxs("div",{className:v.nestedContent,children:[e.jsx("p",{children:"This is the parent content."}),e.jsxs(d,{type:"single",collapsible:!0,children:[e.jsxs(n,{value:"nested1",children:[e.jsx(t,{children:"Nested Item 1"}),e.jsx(o,{children:"Nested content 1"})]}),e.jsxs(n,{value:"nested2",children:[e.jsx(t,{children:"Nested Item 2"}),e.jsx(o,{children:"Nested content 2"})]})]})]})})]}),e.jsxs(n,{value:"item2",children:[e.jsx(t,{children:"Another Item"}),e.jsx(o,{children:"This item doesn't have nested content."})]})]})},E={render:()=>e.jsxs(d,{type:"single",collapsible:!0,className:v.faqContainer,children:[e.jsxs(n,{value:"faq1",children:[e.jsx(t,{children:"How do I get started?"}),e.jsx(o,{children:"To get started, install the package and import the components you need."})]}),e.jsxs(n,{value:"faq2",children:[e.jsx(t,{children:"What browsers are supported?"}),e.jsx(o,{children:"We support all modern browsers including Chrome, Firefox, Safari, and Edge."})]}),e.jsxs(n,{value:"faq3",children:[e.jsx(t,{children:"Is there TypeScript support?"}),e.jsx(o,{children:"Yes, all components are written in TypeScript with full type support."})]}),e.jsxs(n,{value:"faq4",children:[e.jsx(t,{children:"Can I customize the styling?"}),e.jsx(o,{children:"Yes, components use CSS Modules and CSS Variables for easy customization."})]})]})},R={render:()=>e.jsxs(d,{type:"single",defaultValue:"item1",children:[e.jsxs(n,{value:"item1",children:[e.jsx(t,{children:e.jsx("h1",{style:{margin:0,fontSize:"2rem",fontWeight:700},children:"Heading 1 (2rem)"})}),e.jsx(o,{children:e.jsx("p",{style:{fontSize:"1rem",lineHeight:1.6},children:"This is body text (1rem). Accordion can contain any typography size and style."})})]}),e.jsxs(n,{value:"item2",children:[e.jsx(t,{children:e.jsx("h2",{style:{margin:0,fontSize:"1.5rem",fontWeight:600},children:"Heading 2 (1.5rem)"})}),e.jsx(o,{children:e.jsx("p",{style:{fontSize:"0.875rem",color:"var(--color-muted)"},children:"This is small text (0.875rem). You can mix different typography sizes within accordion content."})})]}),e.jsxs(n,{value:"item3",children:[e.jsx(t,{children:e.jsx("h3",{style:{margin:0,fontSize:"1.25rem",fontWeight:500},children:"Heading 3 (1.25rem)"})}),e.jsx(o,{children:e.jsxs("div",{children:[e.jsx("p",{style:{fontSize:"1rem",fontWeight:600,marginBottom:"0.5rem"},children:"Bold text (1rem, 600)"}),e.jsx("p",{style:{fontSize:"0.875rem",fontStyle:"italic"},children:"Italic text (0.875rem)"}),e.jsx("p",{style:{fontSize:"0.75rem",textTransform:"uppercase",letterSpacing:"0.05em"},children:"Small caps text (0.75rem)"})]})})]}),e.jsxs(n,{value:"item4",children:[e.jsx(t,{children:e.jsx("span",{style:{fontSize:"0.875rem",color:"var(--color-muted)"},children:"Label (0.875rem)"})}),e.jsx(o,{children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsxs("div",{children:[e.jsx("p",{style:{fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",marginBottom:"0.25rem"},children:"Label"}),e.jsx("p",{style:{fontSize:"1rem"},children:"This demonstrates label typography (0.75rem) above body text."})]}),e.jsxs("div",{children:[e.jsx("p",{style:{fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",marginBottom:"0.25rem"},children:"Another Label"}),e.jsx("p",{style:{fontSize:"0.875rem",color:"var(--color-muted)"},children:"Secondary text with label."})]})]})})]})]})};var k,D,L;S.parameters={...S.parameters,docs:{...(k=S.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <Accordion type="single" defaultValue="item1">
      <AccordionItem value="item1">
        <AccordionTrigger>What is React?</AccordionTrigger>
        <AccordionContent>
          React is a JavaScript library for building user interfaces with reusable components.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item2">
        <AccordionTrigger>What is TypeScript?</AccordionTrigger>
        <AccordionContent>
          TypeScript is a typed superset of JavaScript that compiles to plain JavaScript.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item3">
        <AccordionTrigger>What is CSS Modules?</AccordionTrigger>
        <AccordionContent>
          CSS Modules are CSS files in which all class names and animation names are scoped locally by default.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...(L=(D=S.parameters)==null?void 0:D.docs)==null?void 0:L.source}}};var M,Y,B;b.parameters={...b.parameters,docs:{...(M=b.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => <Accordion type="multiple" defaultValue={['item1', 'item2']}>
      <AccordionItem value="item1">
        <AccordionTrigger>Feature 1</AccordionTrigger>
        <AccordionContent>
          You can open multiple items at the same time in multiple mode.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item2">
        <AccordionTrigger>Feature 2</AccordionTrigger>
        <AccordionContent>
          Each item can be expanded or collapsed independently.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item3">
        <AccordionTrigger>Feature 3</AccordionTrigger>
        <AccordionContent>
          The state is managed by the Accordion component using Context.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...(B=(Y=b.parameters)==null?void 0:Y.docs)==null?void 0:B.source}}};var H,O,F;_.parameters={..._.parameters,docs:{...(H=_.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: () => <Accordion type="single" collapsible defaultValue="item1">
      <AccordionItem value="item1">
        <AccordionTrigger>Click to expand or collapse</AccordionTrigger>
        <AccordionContent>
          In collapsible mode, you can close all items by clicking the open item again.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item2">
        <AccordionTrigger>Another item</AccordionTrigger>
        <AccordionContent>
          Try clicking the first item again to collapse it completely.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...(F=(O=_.parameters)==null?void 0:O.docs)==null?void 0:F.source}}};var J,P,$;q.parameters={...q.parameters,docs:{...(J=q.parameters)==null?void 0:J.docs,source:{originalSource:`{
  render: () => <Accordion type="single" defaultValue="item1">
      <AccordionItem value="item1">
        <AccordionTrigger>Enabled Item</AccordionTrigger>
        <AccordionContent>
          This item can be expanded and collapsed normally.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item2" disabled>
        <AccordionTrigger>Disabled Item</AccordionTrigger>
        <AccordionContent>
          This item cannot be interacted with.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item3">
        <AccordionTrigger>Another Enabled Item</AccordionTrigger>
        <AccordionContent>
          This item can also be expanded and collapsed.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...($=(P=q.parameters)==null?void 0:P.docs)==null?void 0:$.source}}};var U,Z,K;w.parameters={...w.parameters,docs:{...(U=w.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => {
    const [openItems, setOpenItems] = useState<string[]>(['item1']);
    return <div>
        <div className={styles.controlInfo}>
          Open items: {openItems.length === 0 ? 'None' : openItems.join(', ')}
        </div>
        <Accordion type="multiple" value={openItems} onChange={value => setOpenItems(Array.isArray(value) ? value : [value])}>
          <AccordionItem value="item1">
            <AccordionTrigger>Item 1</AccordionTrigger>
            <AccordionContent>Content for item 1</AccordionContent>
          </AccordionItem>
          <AccordionItem value="item2">
            <AccordionTrigger>Item 2</AccordionTrigger>
            <AccordionContent>Content for item 2</AccordionContent>
          </AccordionItem>
          <AccordionItem value="item3">
            <AccordionTrigger>Item 3</AccordionTrigger>
            <AccordionContent>Content for item 3</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>;
  }
}`,...(K=(Z=w.parameters)==null?void 0:Z.docs)==null?void 0:K.source}}};var Q,G,X;N.parameters={...N.parameters,docs:{...(Q=N.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  render: () => <Accordion type="single" defaultValue="item1">
      <AccordionItem value="item1">
        <AccordionTrigger>Expandable Section</AccordionTrigger>
        <AccordionContent>
          <div className={styles.longContent}>
            <h4>Lorem Ipsum</h4>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
              ex ea commodo consequat.
            </p>
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
              laborum.
            </p>
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item2">
        <AccordionTrigger>Another Section</AccordionTrigger>
        <AccordionContent>
          <div className={styles.longContent}>
            <h4>More Content</h4>
            <p>
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam
              rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt
              explicabo.
            </p>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...(X=(G=N.parameters)==null?void 0:G.docs)==null?void 0:X.source}}};var ee,ne,te;z.parameters={...z.parameters,docs:{...(ee=z.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  render: () => <Accordion type="single" collapsible>
      {Array.from({
      length: 10
    }).map((_, i) => <AccordionItem key={i} value={\`item\${i + 1}\`}>
          <AccordionTrigger>Item {i + 1}</AccordionTrigger>
          <AccordionContent>
            This is the content for item {i + 1}. You can navigate through items using arrow keys.
          </AccordionContent>
        </AccordionItem>)}
    </Accordion>
}`,...(te=(ne=z.parameters)==null?void 0:ne.docs)==null?void 0:te.source}}};var oe,re,ie;V.parameters={...V.parameters,docs:{...(oe=V.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  render: () => <Accordion type="single" defaultValue="item1">
      <AccordionItem value="item1">
        <AccordionTrigger>Parent Item</AccordionTrigger>
        <AccordionContent>
          <div className={styles.nestedContent}>
            <p>This is the parent content.</p>
            <Accordion type="single" collapsible>
              <AccordionItem value="nested1">
                <AccordionTrigger>Nested Item 1</AccordionTrigger>
                <AccordionContent>Nested content 1</AccordionContent>
              </AccordionItem>
              <AccordionItem value="nested2">
                <AccordionTrigger>Nested Item 2</AccordionTrigger>
                <AccordionContent>Nested content 2</AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item2">
        <AccordionTrigger>Another Item</AccordionTrigger>
        <AccordionContent>
          This item doesn't have nested content.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...(ie=(re=V.parameters)==null?void 0:re.docs)==null?void 0:ie.source}}};var ce,se,ae;E.parameters={...E.parameters,docs:{...(ce=E.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  render: () => <Accordion type="single" collapsible className={styles.faqContainer}>
      <AccordionItem value="faq1">
        <AccordionTrigger>How do I get started?</AccordionTrigger>
        <AccordionContent>
          To get started, install the package and import the components you need.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="faq2">
        <AccordionTrigger>What browsers are supported?</AccordionTrigger>
        <AccordionContent>
          We support all modern browsers including Chrome, Firefox, Safari, and Edge.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="faq3">
        <AccordionTrigger>Is there TypeScript support?</AccordionTrigger>
        <AccordionContent>
          Yes, all components are written in TypeScript with full type support.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="faq4">
        <AccordionTrigger>Can I customize the styling?</AccordionTrigger>
        <AccordionContent>
          Yes, components use CSS Modules and CSS Variables for easy customization.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...(ae=(se=E.parameters)==null?void 0:se.docs)==null?void 0:ae.source}}};var de,le,me;R.parameters={...R.parameters,docs:{...(de=R.parameters)==null?void 0:de.docs,source:{originalSource:`{
  render: () => <Accordion type="single" defaultValue="item1">
      <AccordionItem value="item1">
        <AccordionTrigger>
          <h1 style={{
          margin: 0,
          fontSize: '2rem',
          fontWeight: 700
        }}>Heading 1 (2rem)</h1>
        </AccordionTrigger>
        <AccordionContent>
          <p style={{
          fontSize: '1rem',
          lineHeight: 1.6
        }}>
            This is body text (1rem). Accordion can contain any typography size and style.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item2">
        <AccordionTrigger>
          <h2 style={{
          margin: 0,
          fontSize: '1.5rem',
          fontWeight: 600
        }}>Heading 2 (1.5rem)</h2>
        </AccordionTrigger>
        <AccordionContent>
          <p style={{
          fontSize: '0.875rem',
          color: 'var(--color-muted)'
        }}>
            This is small text (0.875rem). You can mix different typography sizes within accordion content.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item3">
        <AccordionTrigger>
          <h3 style={{
          margin: 0,
          fontSize: '1.25rem',
          fontWeight: 500
        }}>Heading 3 (1.25rem)</h3>
        </AccordionTrigger>
        <AccordionContent>
          <div>
            <p style={{
            fontSize: '1rem',
            fontWeight: 600,
            marginBottom: '0.5rem'
          }}>
              Bold text (1rem, 600)
            </p>
            <p style={{
            fontSize: '0.875rem',
            fontStyle: 'italic'
          }}>
              Italic text (0.875rem)
            </p>
            <p style={{
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
              Small caps text (0.75rem)
            </p>
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item4">
        <AccordionTrigger>
          <span style={{
          fontSize: '0.875rem',
          color: 'var(--color-muted)'
        }}>Label (0.875rem)</span>
        </AccordionTrigger>
        <AccordionContent>
          <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
            <div>
              <p style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              marginBottom: '0.25rem'
            }}>
                Label
              </p>
              <p style={{
              fontSize: '1rem'
            }}>
                This demonstrates label typography (0.75rem) above body text.
              </p>
            </div>
            <div>
              <p style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              marginBottom: '0.25rem'
            }}>
                Another Label
              </p>
              <p style={{
              fontSize: '0.875rem',
              color: 'var(--color-muted)'
            }}>
                Secondary text with label.
              </p>
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
}`,...(me=(le=R.parameters)==null?void 0:le.docs)==null?void 0:me.source}}};const Ve=["TypeSingle","TypeMultiple","Collapsible","DisabledItems","Controlled","LongContent","ManyItems","NestedContent","FAQStyle","TypographyVariations"];export{_ as Collapsible,w as Controlled,q as DisabledItems,E as FAQStyle,N as LongContent,z as ManyItems,V as NestedContent,b as TypeMultiple,S as TypeSingle,R as TypographyVariations,Ve as __namedExportsOrder,ze as default};
