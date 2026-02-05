import{j as e}from"./jsx-runtime-CDt2p4po.js";import{r as A,R as Q}from"./index-GiUgBvb1.js";import{c as R}from"./cn-vT02P6BW.js";const Le="Tabs-module__tabs___QzIkz",Ve="Tabs-module__horizontal___mxguL",qe="Tabs-module__vertical___W3hzW",we="Tabs-module__list___qRVME",Ae="Tabs-module__trigger___HkxiQ",Re="Tabs-module__disabled___9wOLj",De="Tabs-module__underline___LcXNP",Ee="Tabs-module__active___PTNtG",Ie="Tabs-module__enclosed___zm52c",ke="Tabs-module__soft___hEzhk",He="Tabs-module__content___A4evF",T={tabs:Le,horizontal:Ve,vertical:qe,list:we,trigger:Ae,disabled:Re,underline:De,active:Ee,enclosed:Ie,soft:ke,content:He},ze=A.createContext(null);function I(){const o=A.useContext(ze);if(!o)throw new Error("Tabs compound components must be used within Tabs");return o}const i=({children:o,value:s,defaultValue:b="",onChange:m,variant:g="underline",orientation:d="horizontal",className:p})=>{const f=s!==void 0,[h,D]=A.useState(b),r=f?s:h,E=x=>{f||D(x),m==null||m(x)};return e.jsx(ze.Provider,{value:{value:r,onChange:E,variant:g,orientation:d},children:e.jsx("div",{className:R(T.tabs,T[d],p),children:o})})},c=({children:o,className:s})=>{const{orientation:b}=I();return e.jsx("div",{role:"tablist","aria-orientation":b,className:R(T.list,s),children:o})},t=({children:o,value:s,disabled:b=!1,className:m})=>{const{value:g,onChange:d,orientation:p,variant:f}=I(),h=g===s,D=r=>{var k,H,O,M,W,B,$,U,P;if(b)return;const E=p==="horizontal",x=p==="vertical";if(E&&(r.key==="ArrowLeft"||r.key==="ArrowRight")||x&&(r.key==="ArrowUp"||r.key==="ArrowDown")){r.preventDefault();const l=((k=r.currentTarget.parentElement)==null?void 0:k.querySelectorAll('[role="tab"]'))||[],u=Array.from(l).indexOf(r.currentTarget);let v=u;r.key==="ArrowRight"||r.key==="ArrowDown"?v=(u+1)%l.length:v=(u-1+l.length)%l.length,(H=l[v])==null||H.focus();const K=(O=l[v])==null?void 0:O.getAttribute("data-value");K&&d(K)}if(r.key==="Home"){r.preventDefault();const l=((M=r.currentTarget.parentElement)==null?void 0:M.querySelectorAll('[role="tab"]'))||[];(W=l[0])==null||W.focus();const u=(B=l[0])==null?void 0:B.getAttribute("data-value");u&&d(u)}if(r.key==="End"){r.preventDefault();const l=(($=r.currentTarget.parentElement)==null?void 0:$.querySelectorAll('[role="tab"]'))||[],u=l.length-1;(U=l[u])==null||U.focus();const v=(P=l[u])==null?void 0:P.getAttribute("data-value");v&&d(v)}};return e.jsx("button",{role:"tab","aria-selected":h,"aria-controls":`tab-content-${s}`,"data-value":s,disabled:b,onKeyDown:D,onClick:()=>!b&&d(s),className:R(T.trigger,T[f],h&&T.active,b&&T.disabled,m),children:o})},n=({children:o,value:s,lazy:b=!1,className:m})=>{const{value:g}=I(),[d,p]=Q.useState(!b);if(Q.useEffect(()=>{g===s&&!d&&p(!0)},[g,s,d]),b&&!d)return null;const f=g===s;return e.jsx("div",{role:"tabpanel",id:`tab-content-${s}`,hidden:!f,className:R(T.content,m),children:o})};i.__docgenInfo={description:"",methods:[],displayName:"Tabs",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},value:{required:!1,tsType:{name:"string"},description:""},defaultValue:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"''",computed:!1}},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},variant:{required:!1,tsType:{name:"union",raw:"'underline' | 'enclosed' | 'soft'",elements:[{name:"literal",value:"'underline'"},{name:"literal",value:"'enclosed'"},{name:"literal",value:"'soft'"}]},description:"",defaultValue:{value:"'underline'",computed:!1}},orientation:{required:!1,tsType:{name:"union",raw:"'horizontal' | 'vertical'",elements:[{name:"literal",value:"'horizontal'"},{name:"literal",value:"'vertical'"}]},description:"",defaultValue:{value:"'horizontal'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};c.__docgenInfo={description:"",methods:[],displayName:"TabsList",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};t.__docgenInfo={description:"",methods:[],displayName:"TabsTrigger",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},value:{required:!0,tsType:{name:"string"},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};n.__docgenInfo={description:"",methods:[],displayName:"TabsContent",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},value:{required:!0,tsType:{name:"string"},description:""},lazy:{required:!1,tsType:{name:"boolean"},description:"Lazy mounting - content only mounts on first activation",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};const Oe="Tabs-stories-module__content___S1-EJ",Me="Tabs-stories-module__verticalList___PnYyI",We="Tabs-stories-module__controlInfo___WfnXV",a={content:Oe,verticalList:Me,controlInfo:We},Pe={title:"Components/Tabs",component:i,parameters:{layout:"padded"},tags:["autodocs"]},y={render:()=>e.jsxs(i,{defaultValue:"tab1",variant:"underline",children:[e.jsxs(c,{children:[e.jsx(t,{value:"tab1",children:"Tab 1"}),e.jsx(t,{value:"tab2",children:"Tab 2"}),e.jsx(t,{value:"tab3",children:"Tab 3"})]}),e.jsx(n,{value:"tab1",className:a.content,children:"Content for Tab 1"}),e.jsx(n,{value:"tab2",className:a.content,children:"Content for Tab 2"}),e.jsx(n,{value:"tab3",className:a.content,children:"Content for Tab 3"})]})},C={render:()=>e.jsxs(i,{defaultValue:"tab1",variant:"enclosed",children:[e.jsxs(c,{children:[e.jsx(t,{value:"tab1",children:"Tab 1"}),e.jsx(t,{value:"tab2",children:"Tab 2"}),e.jsx(t,{value:"tab3",children:"Tab 3"})]}),e.jsx(n,{value:"tab1",className:a.content,children:"Content for Tab 1"}),e.jsx(n,{value:"tab2",className:a.content,children:"Content for Tab 2"}),e.jsx(n,{value:"tab3",className:a.content,children:"Content for Tab 3"})]})},j={render:()=>e.jsxs(i,{defaultValue:"tab1",variant:"soft",children:[e.jsxs(c,{children:[e.jsx(t,{value:"tab1",children:"Tab 1"}),e.jsx(t,{value:"tab2",children:"Tab 2"}),e.jsx(t,{value:"tab3",children:"Tab 3"})]}),e.jsx(n,{value:"tab1",className:a.content,children:"Content for Tab 1"}),e.jsx(n,{value:"tab2",className:a.content,children:"Content for Tab 2"}),e.jsx(n,{value:"tab3",className:a.content,children:"Content for Tab 3"})]})},N={render:()=>e.jsxs(i,{defaultValue:"tab1",orientation:"horizontal",children:[e.jsxs(c,{children:[e.jsx(t,{value:"tab1",children:"Tab 1"}),e.jsx(t,{value:"tab2",children:"Tab 2"}),e.jsx(t,{value:"tab3",children:"Tab 3"})]}),e.jsx(n,{value:"tab1",className:a.content,children:"Content for Tab 1"}),e.jsx(n,{value:"tab2",className:a.content,children:"Content for Tab 2"}),e.jsx(n,{value:"tab3",className:a.content,children:"Content for Tab 3"})]})},_={render:()=>e.jsxs(i,{defaultValue:"tab1",orientation:"vertical",children:[e.jsxs(c,{className:a.verticalList,children:[e.jsx(t,{value:"tab1",children:"Tab 1"}),e.jsx(t,{value:"tab2",children:"Tab 2"}),e.jsx(t,{value:"tab3",children:"Tab 3"})]}),e.jsx(n,{value:"tab1",className:a.content,children:"Content for Tab 1"}),e.jsx(n,{value:"tab2",className:a.content,children:"Content for Tab 2"}),e.jsx(n,{value:"tab3",className:a.content,children:"Content for Tab 3"})]})},S={render:()=>e.jsxs(i,{defaultValue:"tab1",children:[e.jsxs(c,{children:[e.jsx(t,{value:"tab1",children:"Tab 1"}),e.jsx(t,{value:"tab2",disabled:!0,children:"Tab 2 (Disabled)"}),e.jsx(t,{value:"tab3",children:"Tab 3"})]}),e.jsx(n,{value:"tab1",className:a.content,children:"Content for Tab 1"}),e.jsx(n,{value:"tab2",className:a.content,children:"Content for Tab 2"}),e.jsx(n,{value:"tab3",className:a.content,children:"Content for Tab 3"})]})},z={render:()=>e.jsxs(i,{defaultValue:"tab1",children:[e.jsxs(c,{children:[e.jsx(t,{value:"tab1",children:"Tab 1"}),e.jsx(t,{value:"tab2",children:"Tab 2 (Lazy)"}),e.jsx(t,{value:"tab3",children:"Tab 3 (Lazy)"})]}),e.jsx(n,{value:"tab1",className:a.content,children:"Content for Tab 1 (Always mounted)"}),e.jsx(n,{value:"tab2",lazy:!0,className:a.content,children:"Content for Tab 2 (Mounted on first activation)"}),e.jsx(n,{value:"tab3",lazy:!0,className:a.content,children:"Content for Tab 3 (Mounted on first activation)"})]})},L={render:()=>{const[o,s]=A.useState("tab1");return e.jsxs("div",{children:[e.jsxs("div",{className:a.controlInfo,children:["Active Tab: ",o]}),e.jsxs(i,{value:o,onChange:s,children:[e.jsxs(c,{children:[e.jsx(t,{value:"tab1",children:"Tab 1"}),e.jsx(t,{value:"tab2",children:"Tab 2"}),e.jsx(t,{value:"tab3",children:"Tab 3"})]}),e.jsx(n,{value:"tab1",className:a.content,children:"Content for Tab 1"}),e.jsx(n,{value:"tab2",className:a.content,children:"Content for Tab 2"}),e.jsx(n,{value:"tab3",className:a.content,children:"Content for Tab 3"})]})]})}},V={render:()=>e.jsxs(i,{defaultValue:"tab1",children:[e.jsx(c,{children:Array.from({length:10}).map((o,s)=>e.jsxs(t,{value:`tab${s+1}`,children:["Tab ",s+1]},s))}),Array.from({length:10}).map((o,s)=>e.jsxs(n,{value:`tab${s+1}`,className:a.content,children:["Content for Tab ",s+1]},s))]})},q={render:()=>e.jsxs(i,{defaultValue:"tab1",children:[e.jsxs(c,{children:[e.jsx(t,{value:"tab1",children:"Overview"}),e.jsx(t,{value:"tab2",children:"Details"}),e.jsx(t,{value:"tab3",children:"Settings"})]}),e.jsxs(n,{value:"tab1",className:a.content,children:[e.jsx("h3",{children:"Overview"}),e.jsx("p",{children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."})]}),e.jsxs(n,{value:"tab2",className:a.content,children:[e.jsx("h3",{children:"Details"}),e.jsx("p",{children:"Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."}),e.jsx("p",{children:"Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."})]}),e.jsxs(n,{value:"tab3",className:a.content,children:[e.jsx("h3",{children:"Settings"}),e.jsx("p",{children:"Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."})]})]})},w={render:()=>e.jsxs(i,{defaultValue:"tab1",children:[e.jsxs(c,{children:[e.jsx(t,{value:"tab1",children:e.jsx("h3",{style:{margin:0,fontSize:"1.25rem"},children:"Heading 3"})}),e.jsx(t,{value:"tab2",children:e.jsx("span",{style:{fontSize:"0.875rem"},children:"Label"})}),e.jsx(t,{value:"tab3",children:e.jsx("span",{style:{fontSize:"1rem",fontWeight:600},children:"Bold Text"})})]}),e.jsxs(n,{value:"tab1",className:a.content,children:[e.jsx("h2",{style:{fontSize:"1.5rem",marginTop:0},children:"Heading 2 Content"}),e.jsx("p",{style:{fontSize:"1rem",lineHeight:1.6},children:"This tab contains a heading 2 (1.5rem) and body text (1rem)."})]}),e.jsxs(n,{value:"tab2",className:a.content,children:[e.jsx("p",{style:{fontSize:"0.875rem",color:"var(--color-muted)"},children:"Small text (0.875rem) - This is secondary information."}),e.jsx("p",{style:{fontSize:"1rem",marginTop:"1rem"},children:"Regular body text (1rem) below the small text."})]}),e.jsx(n,{value:"tab3",className:a.content,children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsxs("div",{children:[e.jsx("p",{style:{fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",marginBottom:"0.5rem"},children:"Label (0.75rem)"}),e.jsx("p",{style:{fontSize:"1rem"},children:"Body text (1rem) with label above."})]}),e.jsxs("div",{children:[e.jsx("p",{style:{fontSize:"0.875rem",fontWeight:600,marginBottom:"0.5rem"},children:"Subheading (0.875rem, 600)"}),e.jsx("p",{style:{fontSize:"0.875rem",color:"var(--color-muted)"},children:"Secondary text (0.875rem)."})]})]})})]})};var X,F,G;y.parameters={...y.parameters,docs:{...(X=y.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: () => <Tabs defaultValue="tab1" variant="underline">
      <TabsList>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        <TabsTrigger value="tab3">Tab 3</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className={styles.content}>
        Content for Tab 1
      </TabsContent>
      <TabsContent value="tab2" className={styles.content}>
        Content for Tab 2
      </TabsContent>
      <TabsContent value="tab3" className={styles.content}>
        Content for Tab 3
      </TabsContent>
    </Tabs>
}`,...(G=(F=y.parameters)==null?void 0:F.docs)==null?void 0:G.source}}};var J,Y,Z;C.parameters={...C.parameters,docs:{...(J=C.parameters)==null?void 0:J.docs,source:{originalSource:`{
  render: () => <Tabs defaultValue="tab1" variant="enclosed">
      <TabsList>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        <TabsTrigger value="tab3">Tab 3</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className={styles.content}>
        Content for Tab 1
      </TabsContent>
      <TabsContent value="tab2" className={styles.content}>
        Content for Tab 2
      </TabsContent>
      <TabsContent value="tab3" className={styles.content}>
        Content for Tab 3
      </TabsContent>
    </Tabs>
}`,...(Z=(Y=C.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};var ee,ae,te;j.parameters={...j.parameters,docs:{...(ee=j.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  render: () => <Tabs defaultValue="tab1" variant="soft">
      <TabsList>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        <TabsTrigger value="tab3">Tab 3</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className={styles.content}>
        Content for Tab 1
      </TabsContent>
      <TabsContent value="tab2" className={styles.content}>
        Content for Tab 2
      </TabsContent>
      <TabsContent value="tab3" className={styles.content}>
        Content for Tab 3
      </TabsContent>
    </Tabs>
}`,...(te=(ae=j.parameters)==null?void 0:ae.docs)==null?void 0:te.source}}};var ne,se,re;N.parameters={...N.parameters,docs:{...(ne=N.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  render: () => <Tabs defaultValue="tab1" orientation="horizontal">
      <TabsList>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        <TabsTrigger value="tab3">Tab 3</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className={styles.content}>
        Content for Tab 1
      </TabsContent>
      <TabsContent value="tab2" className={styles.content}>
        Content for Tab 2
      </TabsContent>
      <TabsContent value="tab3" className={styles.content}>
        Content for Tab 3
      </TabsContent>
    </Tabs>
}`,...(re=(se=N.parameters)==null?void 0:se.docs)==null?void 0:re.source}}};var oe,le,ie;_.parameters={..._.parameters,docs:{...(oe=_.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  render: () => <Tabs defaultValue="tab1" orientation="vertical">
      <TabsList className={styles.verticalList}>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        <TabsTrigger value="tab3">Tab 3</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className={styles.content}>
        Content for Tab 1
      </TabsContent>
      <TabsContent value="tab2" className={styles.content}>
        Content for Tab 2
      </TabsContent>
      <TabsContent value="tab3" className={styles.content}>
        Content for Tab 3
      </TabsContent>
    </Tabs>
}`,...(ie=(le=_.parameters)==null?void 0:le.docs)==null?void 0:ie.source}}};var ce,be,de;S.parameters={...S.parameters,docs:{...(ce=S.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  render: () => <Tabs defaultValue="tab1">
      <TabsList>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2" disabled>
          Tab 2 (Disabled)
        </TabsTrigger>
        <TabsTrigger value="tab3">Tab 3</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className={styles.content}>
        Content for Tab 1
      </TabsContent>
      <TabsContent value="tab2" className={styles.content}>
        Content for Tab 2
      </TabsContent>
      <TabsContent value="tab3" className={styles.content}>
        Content for Tab 3
      </TabsContent>
    </Tabs>
}`,...(de=(be=S.parameters)==null?void 0:be.docs)==null?void 0:de.source}}};var ue,Te,me;z.parameters={...z.parameters,docs:{...(ue=z.parameters)==null?void 0:ue.docs,source:{originalSource:`{
  render: () => <Tabs defaultValue="tab1">
      <TabsList>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Tab 2 (Lazy)</TabsTrigger>
        <TabsTrigger value="tab3">Tab 3 (Lazy)</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className={styles.content}>
        Content for Tab 1 (Always mounted)
      </TabsContent>
      <TabsContent value="tab2" lazy className={styles.content}>
        Content for Tab 2 (Mounted on first activation)
      </TabsContent>
      <TabsContent value="tab3" lazy className={styles.content}>
        Content for Tab 3 (Mounted on first activation)
      </TabsContent>
    </Tabs>
}`,...(me=(Te=z.parameters)==null?void 0:Te.docs)==null?void 0:me.source}}};var ge,ve,pe;L.parameters={...L.parameters,docs:{...(ge=L.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  render: () => {
    const [activeTab, setActiveTab] = useState('tab1');
    return <div>
        <div className={styles.controlInfo}>Active Tab: {activeTab}</div>
        <Tabs value={activeTab} onChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="tab1">Tab 1</TabsTrigger>
            <TabsTrigger value="tab2">Tab 2</TabsTrigger>
            <TabsTrigger value="tab3">Tab 3</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1" className={styles.content}>
            Content for Tab 1
          </TabsContent>
          <TabsContent value="tab2" className={styles.content}>
            Content for Tab 2
          </TabsContent>
          <TabsContent value="tab3" className={styles.content}>
            Content for Tab 3
          </TabsContent>
        </Tabs>
      </div>;
  }
}`,...(pe=(ve=L.parameters)==null?void 0:ve.docs)==null?void 0:pe.source}}};var fe,he,xe;V.parameters={...V.parameters,docs:{...(fe=V.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  render: () => <Tabs defaultValue="tab1">
      <TabsList>
        {Array.from({
        length: 10
      }).map((_, i) => <TabsTrigger key={i} value={\`tab\${i + 1}\`}>
            Tab {i + 1}
          </TabsTrigger>)}
      </TabsList>
      {Array.from({
      length: 10
    }).map((_, i) => <TabsContent key={i} value={\`tab\${i + 1}\`} className={styles.content}>
          Content for Tab {i + 1}
        </TabsContent>)}
    </Tabs>
}`,...(xe=(he=V.parameters)==null?void 0:he.docs)==null?void 0:xe.source}}};var ye,Ce,je;q.parameters={...q.parameters,docs:{...(ye=q.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  render: () => <Tabs defaultValue="tab1">
      <TabsList>
        <TabsTrigger value="tab1">Overview</TabsTrigger>
        <TabsTrigger value="tab2">Details</TabsTrigger>
        <TabsTrigger value="tab3">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className={styles.content}>
        <h3>Overview</h3>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua.
        </p>
      </TabsContent>
      <TabsContent value="tab2" className={styles.content}>
        <h3>Details</h3>
        <p>
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
          commodo consequat.
        </p>
        <p>
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
          nulla pariatur.
        </p>
      </TabsContent>
      <TabsContent value="tab3" className={styles.content}>
        <h3>Settings</h3>
        <p>
          Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit
          anim id est laborum.
        </p>
      </TabsContent>
    </Tabs>
}`,...(je=(Ce=q.parameters)==null?void 0:Ce.docs)==null?void 0:je.source}}};var Ne,_e,Se;w.parameters={...w.parameters,docs:{...(Ne=w.parameters)==null?void 0:Ne.docs,source:{originalSource:`{
  render: () => <Tabs defaultValue="tab1">
      <TabsList>
        <TabsTrigger value="tab1">
          <h3 style={{
          margin: 0,
          fontSize: '1.25rem'
        }}>Heading 3</h3>
        </TabsTrigger>
        <TabsTrigger value="tab2">
          <span style={{
          fontSize: '0.875rem'
        }}>Label</span>
        </TabsTrigger>
        <TabsTrigger value="tab3">
          <span style={{
          fontSize: '1rem',
          fontWeight: 600
        }}>Bold Text</span>
        </TabsTrigger>
      </TabsList>
      <TabsContent value="tab1" className={styles.content}>
        <h2 style={{
        fontSize: '1.5rem',
        marginTop: 0
      }}>Heading 2 Content</h2>
        <p style={{
        fontSize: '1rem',
        lineHeight: 1.6
      }}>
          This tab contains a heading 2 (1.5rem) and body text (1rem).
        </p>
      </TabsContent>
      <TabsContent value="tab2" className={styles.content}>
        <p style={{
        fontSize: '0.875rem',
        color: 'var(--color-muted)'
      }}>
          Small text (0.875rem) - This is secondary information.
        </p>
        <p style={{
        fontSize: '1rem',
        marginTop: '1rem'
      }}>
          Regular body text (1rem) below the small text.
        </p>
      </TabsContent>
      <TabsContent value="tab3" className={styles.content}>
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
            marginBottom: '0.5rem'
          }}>
              Label (0.75rem)
            </p>
            <p style={{
            fontSize: '1rem'
          }}>
              Body text (1rem) with label above.
            </p>
          </div>
          <div>
            <p style={{
            fontSize: '0.875rem',
            fontWeight: 600,
            marginBottom: '0.5rem'
          }}>
              Subheading (0.875rem, 600)
            </p>
            <p style={{
            fontSize: '0.875rem',
            color: 'var(--color-muted)'
          }}>
              Secondary text (0.875rem).
            </p>
          </div>
        </div>
      </TabsContent>
    </Tabs>
}`,...(Se=(_e=w.parameters)==null?void 0:_e.docs)==null?void 0:Se.source}}};const Ke=["VariantUnderline","VariantEnclosed","VariantSoft","OrientationHorizontal","OrientationVertical","DisabledTabs","LazyLoading","Controlled","ManyTabs","LongContent","TypographyVariations"];export{L as Controlled,S as DisabledTabs,z as LazyLoading,q as LongContent,V as ManyTabs,N as OrientationHorizontal,_ as OrientationVertical,w as TypographyVariations,C as VariantEnclosed,j as VariantSoft,y as VariantUnderline,Ke as __namedExportsOrder,Pe as default};
