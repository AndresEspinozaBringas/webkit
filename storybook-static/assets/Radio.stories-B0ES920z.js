import{j as e}from"./jsx-runtime-CDt2p4po.js";import{r as s}from"./index-GiUgBvb1.js";import{c as N}from"./cn-vT02P6BW.js";const Ie="Radio-module__group___oi329",Be="Radio-module__vertical___WksGU",He="Radio-module__horizontal___1Ovgu",Ke="Radio-module__disabled___0-cna",Fe="Radio-module__container___AQxhk",Ue="Radio-module__radioWrapper___JkdHX",Le="Radio-module__input___7R8ZN",Je="Radio-module__radio___MfgN-",Qe="Radio-module__checked___bB6Ra",Xe="Radio-module__dot___P7ejP",Ze="Radio-module__dotIn___FP7uC",Ye="Radio-module__label___vAFIP",r={group:Ie,vertical:Be,horizontal:He,disabled:Ke,container:Fe,radioWrapper:Ue,input:Le,radio:Je,checked:Qe,dot:Xe,dotIn:Ze,label:Ye},Ne=s.createContext(null);function ea(){const a=s.useContext(Ne);if(!a)throw new Error("Radio must be used within RadioGroup");return a}const G=s.forwardRef(function({options:o,value:t,defaultValue:w="",onChange:p,name:V,orientation:d="vertical",disabled:u=!1,className:D},z){const j=s.useRef(null),c=z||j,l=t!==void 0,[q,We]=s.useState(w),T=l?t:q,W=n=>{l||We(n),p==null||p(n)},Ae=n=>{var A;const m=o.filter(i=>!i.disabled&&!u);if(m.length===0)return;const v=m.findIndex(i=>i.value===T);let E=v;const C=d==="horizontal",Me=C?"ArrowRight":"ArrowDown",$e=C?"ArrowLeft":"ArrowUp";switch(n.key){case Me:case(C?"ArrowDown":"ArrowRight"):n.preventDefault(),E=v<m.length-1?v+1:0;break;case $e:case(C?"ArrowUp":"ArrowLeft"):n.preventDefault(),E=v>0?v-1:m.length-1;break;default:return}const k=m[E];if(k){W(k.value);const i=(A=c.current)==null?void 0:A.querySelector(`input[value="${k.value}"]`);i==null||i.focus()}};return e.jsx(Ne.Provider,{value:{name:V,value:T,onChange:W,disabled:u,orientation:d},children:e.jsx("div",{ref:c,role:"radiogroup","aria-orientation":d,className:N(r.group,r[d],u&&r.disabled,D),onKeyDown:Ae,children:o.map(n=>e.jsx(Te,{value:n.value,label:n.label,disabled:n.disabled},n.value))})})}),Te=s.forwardRef(function({value:o,label:t,disabled:w=!1,className:p},V){const{name:d,value:u,onChange:D,disabled:z}=ea(),j=s.useId(),c=z||w,l=u===o,q=()=>{c||D(o)};return e.jsxs("label",{className:N(r.container,c&&r.disabled,p),htmlFor:j,children:[e.jsxs("span",{className:r.radioWrapper,children:[e.jsx("input",{ref:V,type:"radio",id:j,name:d,value:o,checked:l,onChange:q,disabled:c,role:"radio","aria-checked":l,className:r.input}),e.jsx("span",{className:N(r.radio,l&&r.checked),"aria-hidden":"true",children:l&&e.jsx("span",{className:r.dot})})]}),e.jsx("span",{className:r.label,children:t})]})});G.__docgenInfo={description:`RadioGroup - Grupo de opciones de selección única

@example
\`\`\`tsx
<RadioGroup
  name="plan"
  options={[
    { value: 'free', label: 'Plan Gratuito' },
    { value: 'pro', label: 'Plan Pro' },
  ]}
  value={selectedPlan}
  onChange={setSelectedPlan}
/>
\`\`\``,methods:[],displayName:"RadioGroup",props:{options:{required:!0,tsType:{name:"Array",elements:[{name:"RadioOption"}],raw:"RadioOption[]"},description:"Opciones disponibles"},value:{required:!1,tsType:{name:"string"},description:"Valor seleccionado (controlled)"},defaultValue:{required:!1,tsType:{name:"string"},description:"Valor inicial (uncontrolled)",defaultValue:{value:"''",computed:!1}},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:"Callback de cambio"},name:{required:!0,tsType:{name:"string"},description:"Nombre del grupo"},orientation:{required:!1,tsType:{name:"union",raw:"'horizontal' | 'vertical'",elements:[{name:"literal",value:"'horizontal'"},{name:"literal",value:"'vertical'"}]},description:"Orientación @default 'vertical'",defaultValue:{value:"'vertical'",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"Estado deshabilitado",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"Clases adicionales"}}};Te.__docgenInfo={description:"",methods:[],displayName:"Radio",props:{value:{required:!0,tsType:{name:"string"},description:"Valor del radio"},label:{required:!0,tsType:{name:"string"},description:"Etiqueta del radio"},disabled:{required:!1,tsType:{name:"boolean"},description:"Estado deshabilitado",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"Clases adicionales"}}};const ra={title:"Components/RadioGroup",component:G,parameters:{layout:"centered",docs:{description:{component:"RadioGroup es un componente de selección única que permite elegir una opción de un grupo. Soporta navegación por teclado y orientación horizontal/vertical."}}},tags:["autodocs"],argTypes:{orientation:{control:"select",options:["vertical","horizontal"],description:"Orientación del grupo"},disabled:{control:"boolean",description:"Deshabilitar todo el grupo"}}},S=[{value:"option1",label:"Opción 1"},{value:"option2",label:"Opción 2"},{value:"option3",label:"Opción 3"}],b={args:{name:"default",options:S}},g={args:{name:"with-default",options:S,defaultValue:"option2"}},h={args:{name:"horizontal",options:S,orientation:"horizontal"}},f={args:{name:"disabled-options",options:[{value:"free",label:"Plan Gratuito"},{value:"basic",label:"Plan Básico",disabled:!0},{value:"pro",label:"Plan Pro"},{value:"enterprise",label:"Plan Enterprise",disabled:!0}]}},_={args:{name:"disabled",options:S,defaultValue:"option1",disabled:!0}},y={render:()=>{const[a,o]=s.useState("small"),t=[{value:"small",label:"Pequeño"},{value:"medium",label:"Mediano"},{value:"large",label:"Grande"}];return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsx(G,{name:"size",options:t,value:a,onChange:o}),e.jsxs("p",{children:["Seleccionado: ",a]}),e.jsx("button",{onClick:()=>o("medium"),children:"Seleccionar Mediano"})]})}},x={render:()=>{const[a,o]=s.useState("pro"),t=[{value:"free",label:"Gratuito - $0/mes"},{value:"basic",label:"Básico - $9/mes"},{value:"pro",label:"Pro - $29/mes"},{value:"enterprise",label:"Enterprise - Contactar"}];return e.jsxs("div",{style:{maxWidth:"300px"},children:[e.jsx("h3",{style:{marginBottom:"1rem"},children:"Selecciona tu plan"}),e.jsx(G,{name:"pricing",options:t,value:a,onChange:o})]})}},R={render:()=>{const a=[{value:"standard",label:"Estándar (5-7 días) - Gratis"},{value:"express",label:"Express (2-3 días) - $9.99"},{value:"overnight",label:"Overnight (1 día) - $24.99"}];return e.jsxs("div",{style:{maxWidth:"350px"},children:[e.jsx("h3",{style:{marginBottom:"1rem"},children:"Método de envío"}),e.jsx(G,{name:"shipping",options:a,defaultValue:"standard"})]})}},O={args:{name:"many",options:[{value:"1",label:"Opción 1"},{value:"2",label:"Opción 2"},{value:"3",label:"Opción 3"},{value:"4",label:"Opción 4"},{value:"5",label:"Opción 5"},{value:"6",label:"Opción 6"},{value:"7",label:"Opción 7"},{value:"8",label:"Opción 8"}]}},P={args:{name:"playground",options:S,orientation:"vertical",disabled:!1}};var M,$,I,B,H;b.parameters={...b.parameters,docs:{...(M=b.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    name: 'default',
    options: defaultOptions
  }
}`,...(I=($=b.parameters)==null?void 0:$.docs)==null?void 0:I.source},description:{story:"RadioGroup básico con orientación vertical.",...(H=(B=b.parameters)==null?void 0:B.docs)==null?void 0:H.description}}};var K,F,U,L,J;g.parameters={...g.parameters,docs:{...(K=g.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    name: 'with-default',
    options: defaultOptions,
    defaultValue: 'option2'
  }
}`,...(U=(F=g.parameters)==null?void 0:F.docs)==null?void 0:U.source},description:{story:"RadioGroup con valor por defecto.",...(J=(L=g.parameters)==null?void 0:L.docs)==null?void 0:J.description}}};var Q,X,Z,Y,ee;h.parameters={...h.parameters,docs:{...(Q=h.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    name: 'horizontal',
    options: defaultOptions,
    orientation: 'horizontal'
  }
}`,...(Z=(X=h.parameters)==null?void 0:X.docs)==null?void 0:Z.source},description:{story:"RadioGroup horizontal.",...(ee=(Y=h.parameters)==null?void 0:Y.docs)==null?void 0:ee.description}}};var ae,oe,ne,re,se;f.parameters={...f.parameters,docs:{...(ae=f.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  args: {
    name: 'disabled-options',
    options: [{
      value: 'free',
      label: 'Plan Gratuito'
    }, {
      value: 'basic',
      label: 'Plan Básico',
      disabled: true
    }, {
      value: 'pro',
      label: 'Plan Pro'
    }, {
      value: 'enterprise',
      label: 'Plan Enterprise',
      disabled: true
    }]
  }
}`,...(ne=(oe=f.parameters)==null?void 0:oe.docs)==null?void 0:ne.source},description:{story:"RadioGroup con opciones deshabilitadas.",...(se=(re=f.parameters)==null?void 0:re.docs)==null?void 0:se.description}}};var te,le,ie,de,ce;_.parameters={..._.parameters,docs:{...(te=_.parameters)==null?void 0:te.docs,source:{originalSource:`{
  args: {
    name: 'disabled',
    options: defaultOptions,
    defaultValue: 'option1',
    disabled: true
  }
}`,...(ie=(le=_.parameters)==null?void 0:le.docs)==null?void 0:ie.source},description:{story:"RadioGroup completamente deshabilitado.",...(ce=(de=_.parameters)==null?void 0:de.docs)==null?void 0:ce.description}}};var pe,ue,me,ve,be;y.parameters={...y.parameters,docs:{...(pe=y.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState('small');
    const options = [{
      value: 'small',
      label: 'Pequeño'
    }, {
      value: 'medium',
      label: 'Mediano'
    }, {
      value: 'large',
      label: 'Grande'
    }];
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    }}>
        <RadioGroup name="size" options={options} value={value} onChange={setValue} />
        <p>Seleccionado: {value}</p>
        <button onClick={() => setValue('medium')}>Seleccionar Mediano</button>
      </div>;
  }
}`,...(me=(ue=y.parameters)==null?void 0:ue.docs)==null?void 0:me.source},description:{story:"RadioGroup controlado con estado externo.",...(be=(ve=y.parameters)==null?void 0:ve.docs)==null?void 0:be.description}}};var ge,he,fe,_e,ye;x.parameters={...x.parameters,docs:{...(ge=x.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  render: () => {
    const [plan, setPlan] = useState('pro');
    const options = [{
      value: 'free',
      label: 'Gratuito - $0/mes'
    }, {
      value: 'basic',
      label: 'Básico - $9/mes'
    }, {
      value: 'pro',
      label: 'Pro - $29/mes'
    }, {
      value: 'enterprise',
      label: 'Enterprise - Contactar'
    }];
    return <div style={{
      maxWidth: '300px'
    }}>
        <h3 style={{
        marginBottom: '1rem'
      }}>Selecciona tu plan</h3>
        <RadioGroup name="pricing" options={options} value={plan} onChange={setPlan} />
      </div>;
  }
}`,...(fe=(he=x.parameters)==null?void 0:he.docs)==null?void 0:fe.source},description:{story:"Ejemplo de selección de plan de precios.",...(ye=(_e=x.parameters)==null?void 0:_e.docs)==null?void 0:ye.description}}};var xe,Re,Oe,Pe,Ge;R.parameters={...R.parameters,docs:{...(xe=R.parameters)==null?void 0:xe.docs,source:{originalSource:`{
  render: () => {
    const options = [{
      value: 'standard',
      label: 'Estándar (5-7 días) - Gratis'
    }, {
      value: 'express',
      label: 'Express (2-3 días) - $9.99'
    }, {
      value: 'overnight',
      label: 'Overnight (1 día) - $24.99'
    }];
    return <div style={{
      maxWidth: '350px'
    }}>
        <h3 style={{
        marginBottom: '1rem'
      }}>Método de envío</h3>
        <RadioGroup name="shipping" options={options} defaultValue="standard" />
      </div>;
  }
}`,...(Oe=(Re=R.parameters)==null?void 0:Re.docs)==null?void 0:Oe.source},description:{story:"Ejemplo de selección de método de envío.",...(Ge=(Pe=R.parameters)==null?void 0:Pe.docs)==null?void 0:Ge.description}}};var Se,je,Ce,we,Ve;O.parameters={...O.parameters,docs:{...(Se=O.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  args: {
    name: 'many',
    options: [{
      value: '1',
      label: 'Opción 1'
    }, {
      value: '2',
      label: 'Opción 2'
    }, {
      value: '3',
      label: 'Opción 3'
    }, {
      value: '4',
      label: 'Opción 4'
    }, {
      value: '5',
      label: 'Opción 5'
    }, {
      value: '6',
      label: 'Opción 6'
    }, {
      value: '7',
      label: 'Opción 7'
    }, {
      value: '8',
      label: 'Opción 8'
    }]
  }
}`,...(Ce=(je=O.parameters)==null?void 0:je.docs)==null?void 0:Ce.source},description:{story:"RadioGroup con muchas opciones.",...(Ve=(we=O.parameters)==null?void 0:we.docs)==null?void 0:Ve.description}}};var De,ze,qe,Ee,ke;P.parameters={...P.parameters,docs:{...(De=P.parameters)==null?void 0:De.docs,source:{originalSource:`{
  args: {
    name: 'playground',
    options: defaultOptions,
    orientation: 'vertical',
    disabled: false
  }
}`,...(qe=(ze=P.parameters)==null?void 0:ze.docs)==null?void 0:qe.source},description:{story:"Playground para probar todas las opciones.",...(ke=(Ee=P.parameters)==null?void 0:Ee.docs)==null?void 0:ke.description}}};const sa=["Default","WithDefaultValue","Horizontal","WithDisabledOptions","Disabled","Controlled","PricingPlans","ShippingMethod","ManyOptions","Playground"];export{y as Controlled,b as Default,_ as Disabled,h as Horizontal,O as ManyOptions,P as Playground,x as PricingPlans,R as ShippingMethod,g as WithDefaultValue,f as WithDisabledOptions,sa as __namedExportsOrder,ra as default};
