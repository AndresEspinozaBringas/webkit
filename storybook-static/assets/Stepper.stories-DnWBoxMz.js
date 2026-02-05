import{j as e}from"./jsx-runtime-CDt2p4po.js";import{R as O,r as p}from"./index-GiUgBvb1.js";import{c as P}from"./cn-vT02P6BW.js";import{B as _}from"./Button-DqLdSrYn.js";const R="Stepper-module__stepper___w3qjQ",H="Stepper-module__horizontal___USHT1",F="Stepper-module__vertical___d4mOs",D="Stepper-module__step___s2nqL",Q="Stepper-module__stepButton___wGd6O",G="Stepper-module__stepIcon___YQHNq",U="Stepper-module__active___kL-CH",Y="Stepper-module__completed___gcFHM",J="Stepper-module__error___C40-l",K="Stepper-module__stepLabel___N6nuy",W="Stepper-module__stepContent___OdFOr",i={stepper:R,horizontal:H,vertical:F,step:D,stepButton:Q,stepIcon:G,active:U,completed:Y,error:J,stepLabel:K,stepContent:W},V=p.createContext(void 0),a=O.forwardRef(({children:t,activeStep:n,onStepChange:s,linear:o=!1,orientation:l="horizontal",onValidate:d},b)=>{const[C,c]=p.useState(new Set),[S,m]=p.useState(new Set),I={activeStep:n,completedSteps:C,errorSteps:S,onStepChange:async j=>{if(o&&j>n){if(d&&!await d(n)){m(L=>new Set([...L,n]));return}c(y=>new Set([...y,n]))}s==null||s(j)}};return e.jsx(V.Provider,{value:I,children:e.jsx("div",{ref:b,className:P(i.stepper,i[l]),role:"navigation","aria-label":"Steps",children:t})})});a.displayName="Stepper";const X=()=>{const t=p.useContext(V);if(!t)throw new Error("useStepper must be used within a Stepper component");return t},r=({children:t,label:n,index:s,icon:o})=>{const{activeStep:l,completedSteps:d,errorSteps:b,onStepChange:C}=X(),c=s===l,S=d.has(s),m=b.has(s);return e.jsxs("div",{className:P(i.step,{[i.active]:c,[i.completed]:S,[i.error]:m}),children:[e.jsxs("button",{className:i.stepButton,onClick:()=>C(s),"aria-current":c?"step":void 0,children:[e.jsx("div",{className:i.stepIcon,children:o||e.jsx("span",{children:S?"✓":m?"✕":s+1})}),e.jsx("span",{className:i.stepLabel,children:n})]}),c&&e.jsx("div",{className:i.stepContent,children:t})]})};r.displayName="Step";a.__docgenInfo={description:"Stepper component - guided process with steps",methods:[],displayName:"Stepper",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""},activeStep:{required:!0,tsType:{name:"number"},description:""},onStepChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(step: number) => void",signature:{arguments:[{type:{name:"number"},name:"step"}],return:{name:"void"}}},description:""},linear:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},orientation:{required:!1,tsType:{name:"union",raw:"'horizontal' | 'vertical'",elements:[{name:"literal",value:"'horizontal'"},{name:"literal",value:"'vertical'"}]},description:"",defaultValue:{value:"'horizontal'",computed:!1}},onValidate:{required:!1,tsType:{name:"signature",type:"function",raw:"(step: number) => boolean | Promise<boolean>",signature:{arguments:[{type:{name:"number"},name:"step"}],return:{name:"union",raw:"boolean | Promise<boolean>",elements:[{name:"boolean"},{name:"Promise",elements:[{name:"boolean"}],raw:"Promise<boolean>"}]}}},description:""}}};r.__docgenInfo={description:"Step component - individual step in stepper",methods:[],displayName:"Step",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""},label:{required:!0,tsType:{name:"string"},description:""},index:{required:!0,tsType:{name:"number"},description:""},icon:{required:!1,tsType:{name:"ReactNode"},description:""}}};const re={title:"Components/Stepper",component:a,parameters:{layout:"centered"},tags:["autodocs"]},u={render:()=>{const[t,n]=p.useState(0);return e.jsxs("div",{style:{width:"100%"},children:[e.jsxs(a,{activeStep:t,onStepChange:n,children:[e.jsx(r,{label:"Personal Info",index:0,children:e.jsx("p",{children:"Enter your personal information"})}),e.jsx(r,{label:"Address",index:1,children:e.jsx("p",{children:"Enter your address"})}),e.jsx(r,{label:"Confirmation",index:2,children:e.jsx("p",{children:"Confirm your details"})})]}),e.jsxs("div",{style:{marginTop:"2rem",display:"flex",gap:"1rem"},children:[e.jsx(_,{onClick:()=>n(Math.max(0,t-1)),disabled:t===0,children:"Back"}),e.jsx(_,{onClick:()=>n(Math.min(2,t+1)),disabled:t===2,children:"Next"})]})]})}},h={render:()=>{const[t,n]=p.useState(0);return e.jsx("div",{style:{width:"100%"},children:e.jsxs(a,{activeStep:t,onStepChange:n,orientation:"vertical",children:[e.jsx(r,{label:"Step 1",index:0,children:e.jsx("p",{children:"Content for step 1"})}),e.jsx(r,{label:"Step 2",index:1,children:e.jsx("p",{children:"Content for step 2"})}),e.jsx(r,{label:"Step 3",index:2,children:e.jsx("p",{children:"Content for step 3"})})]})})}},x={render:()=>{const[t,n]=p.useState(0);return e.jsxs("div",{style:{width:"100%"},children:[e.jsxs(a,{activeStep:t,onStepChange:n,linear:!0,children:[e.jsx(r,{label:"Step 1",index:0,children:e.jsx("p",{children:"Complete this step to proceed"})}),e.jsx(r,{label:"Step 2",index:1,children:e.jsx("p",{children:"Complete this step to proceed"})}),e.jsx(r,{label:"Step 3",index:2,children:e.jsx("p",{children:"Final step"})})]}),e.jsxs("div",{style:{marginTop:"2rem",display:"flex",gap:"1rem"},children:[e.jsx(_,{onClick:()=>n(Math.max(0,t-1)),disabled:t===0,children:"Back"}),e.jsx(_,{onClick:()=>n(Math.min(2,t+1)),disabled:t===2,children:"Next"})]})]})}},v={render:()=>{const[t,n]=p.useState(0),[s,o]=p.useState("horizontal");return e.jsxs("div",{style:{width:"100%",display:"flex",flexDirection:"column",gap:"2rem"},children:[e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:s==="vertical",onChange:l=>o(l.target.checked?"vertical":"horizontal")}),"Vertical"]}),e.jsxs(a,{activeStep:t,onStepChange:n,orientation:s,children:[e.jsx(r,{label:"Step 1",index:0,children:e.jsx("p",{children:"Content 1"})}),e.jsx(r,{label:"Step 2",index:1,children:e.jsx("p",{children:"Content 2"})}),e.jsx(r,{label:"Step 3",index:2,children:e.jsx("p",{children:"Content 3"})})]})]})}};var f,g,w;u.parameters={...u.parameters,docs:{...(f=u.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => {
    const [activeStep, setActiveStep] = useState(0);
    return <div style={{
      width: '100%'
    }}>
        <Stepper activeStep={activeStep} onStepChange={setActiveStep}>
          <Step label="Personal Info" index={0}>
            <p>Enter your personal information</p>
          </Step>
          <Step label="Address" index={1}>
            <p>Enter your address</p>
          </Step>
          <Step label="Confirmation" index={2}>
            <p>Confirm your details</p>
          </Step>
        </Stepper>
        <div style={{
        marginTop: '2rem',
        display: 'flex',
        gap: '1rem'
      }}>
          <Button onClick={() => setActiveStep(Math.max(0, activeStep - 1))} disabled={activeStep === 0}>
            Back
          </Button>
          <Button onClick={() => setActiveStep(Math.min(2, activeStep + 1))} disabled={activeStep === 2}>
            Next
          </Button>
        </div>
      </div>;
  }
}`,...(w=(g=u.parameters)==null?void 0:g.docs)==null?void 0:w.source}}};var k,A,N;h.parameters={...h.parameters,docs:{...(k=h.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => {
    const [activeStep, setActiveStep] = useState(0);
    return <div style={{
      width: '100%'
    }}>
        <Stepper activeStep={activeStep} onStepChange={setActiveStep} orientation="vertical">
          <Step label="Step 1" index={0}>
            <p>Content for step 1</p>
          </Step>
          <Step label="Step 2" index={1}>
            <p>Content for step 2</p>
          </Step>
          <Step label="Step 3" index={2}>
            <p>Content for step 3</p>
          </Step>
        </Stepper>
      </div>;
  }
}`,...(N=(A=h.parameters)==null?void 0:A.docs)==null?void 0:N.source}}};var B,T,z;x.parameters={...x.parameters,docs:{...(B=x.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => {
    const [activeStep, setActiveStep] = useState(0);
    return <div style={{
      width: '100%'
    }}>
        <Stepper activeStep={activeStep} onStepChange={setActiveStep} linear>
          <Step label="Step 1" index={0}>
            <p>Complete this step to proceed</p>
          </Step>
          <Step label="Step 2" index={1}>
            <p>Complete this step to proceed</p>
          </Step>
          <Step label="Step 3" index={2}>
            <p>Final step</p>
          </Step>
        </Stepper>
        <div style={{
        marginTop: '2rem',
        display: 'flex',
        gap: '1rem'
      }}>
          <Button onClick={() => setActiveStep(Math.max(0, activeStep - 1))} disabled={activeStep === 0}>
            Back
          </Button>
          <Button onClick={() => setActiveStep(Math.min(2, activeStep + 1))} disabled={activeStep === 2}>
            Next
          </Button>
        </div>
      </div>;
  }
}`,...(z=(T=x.parameters)==null?void 0:T.docs)==null?void 0:z.source}}};var q,E,M;v.parameters={...v.parameters,docs:{...(q=v.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: () => {
    const [activeStep, setActiveStep] = useState(0);
    const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal');
    return <div style={{
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      gap: '2rem'
    }}>
        <label>
          <input type="checkbox" checked={orientation === 'vertical'} onChange={e => setOrientation(e.target.checked ? 'vertical' : 'horizontal')} />
          Vertical
        </label>
        <Stepper activeStep={activeStep} onStepChange={setActiveStep} orientation={orientation}>
          <Step label="Step 1" index={0}>
            <p>Content 1</p>
          </Step>
          <Step label="Step 2" index={1}>
            <p>Content 2</p>
          </Step>
          <Step label="Step 3" index={2}>
            <p>Content 3</p>
          </Step>
        </Stepper>
      </div>;
  }
}`,...(M=(E=v.parameters)==null?void 0:E.docs)==null?void 0:M.source}}};const se=["Horizontal","Vertical","Linear","Playground"];export{u as Horizontal,x as Linear,v as Playground,h as Vertical,se as __namedExportsOrder,re as default};
