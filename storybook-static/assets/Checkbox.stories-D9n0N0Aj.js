import{j as e}from"./jsx-runtime-CDt2p4po.js";import{r}from"./index-GiUgBvb1.js";import{c as T}from"./cn-vT02P6BW.js";const Me="Checkbox-module__container___aV9qz",Ge="Checkbox-module__disabled___x7-eg",Pe="Checkbox-module__checkboxWrapper___V7D-e",Ue="Checkbox-module__input___2kt-h",Be="Checkbox-module__checkbox___lSeQj",Fe="Checkbox-module__checked___3yAq6",$e="Checkbox-module__indeterminate___b-rvr",ze="Checkbox-module__icon___-O7i6",He="Checkbox-module__label___cwRtI",s={container:Me,disabled:Ge,checkboxWrapper:Pe,input:Ue,checkbox:Be,checked:Fe,indeterminate:$e,icon:ze,label:He},o=r.forwardRef(function({checked:t,defaultChecked:_=!1,onChange:j,indeterminate:n=!1,label:v,className:E,disabled:a=!1,id:d,...l},i){const Ne=r.useId(),O=d||Ne,S=r.useRef(null),w=t!==void 0,[Le,We]=r.useState(_),I=w?t:Le;r.useEffect(()=>{const D=S.current;D&&(D.indeterminate=n)},[n]),r.useEffect(()=>{i&&(typeof i=="function"?i(S.current):i.current=S.current)},[i]);const Re=D=>{if(a)return;const q=D.target.checked;w||We(q),j==null||j(q)},Ve=n?"mixed":I?"true":"false";return e.jsxs("label",{className:T(s.container,a&&s.disabled,E),htmlFor:O,children:[e.jsxs("span",{className:s.checkboxWrapper,children:[e.jsx("input",{ref:S,type:"checkbox",id:O,checked:I,onChange:Re,disabled:a,"aria-checked":Ve,className:s.input,...l}),e.jsx("span",{className:T(s.checkbox,I&&s.checked,n&&s.indeterminate),"aria-hidden":"true",children:n?e.jsx("svg",{className:s.icon,viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{d:"M4 8H12",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round"})}):I?e.jsx("svg",{className:s.icon,viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:e.jsx("path",{d:"M3 8L6.5 11.5L13 5",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})}):null})]}),v&&e.jsx("span",{className:s.label,children:v})]})});o.__docgenInfo={description:`Checkbox - Componente de selección con soporte para estado indeterminado

@example
\`\`\`tsx
// Uncontrolled
<Checkbox label="Acepto los términos" defaultChecked />

// Controlled
<Checkbox
  label="Suscribirse"
  checked={isChecked}
  onChange={setIsChecked}
/>

// Indeterminate
<Checkbox label="Seleccionar todos" indeterminate />
\`\`\``,methods:[],displayName:"Checkbox",props:{checked:{required:!1,tsType:{name:"boolean"},description:"Estado checked (controlled)"},defaultChecked:{required:!1,tsType:{name:"boolean"},description:"Estado inicial (uncontrolled)",defaultValue:{value:"false",computed:!1}},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(checked: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"checked"}],return:{name:"void"}}},description:"Callback de cambio"},indeterminate:{required:!1,tsType:{name:"boolean"},description:"Estado indeterminado",defaultValue:{value:"false",computed:!1}},label:{required:!1,tsType:{name:"string"},description:"Etiqueta del checkbox"},className:{required:!1,tsType:{name:"string"},description:"Clases adicionales"},disabled:{defaultValue:{value:"false",computed:!1},required:!1}},composes:["Omit"]};const Xe={title:"Components/Checkbox",component:o,parameters:{layout:"centered",docs:{description:{component:"Checkbox es un componente de selección que soporta estados checked, unchecked, indeterminate y disabled. Funciona en modo controlado y no controlado."}}},tags:["autodocs"],argTypes:{checked:{control:"boolean",description:"Estado checked (controlled)"},defaultChecked:{control:"boolean",description:"Estado inicial (uncontrolled)"},indeterminate:{control:"boolean",description:"Estado indeterminado"},disabled:{control:"boolean",description:"Estado deshabilitado"},label:{control:"text",description:"Etiqueta del checkbox"}}},m={args:{}},p={args:{label:"Acepto los términos y condiciones"}},u={args:{label:"Recordarme",defaultChecked:!0}},h={args:{label:"Seleccionar todos",indeterminate:!0}},b={args:{label:"Opción no disponible",disabled:!0}},k={args:{label:"Opción seleccionada (no editable)",disabled:!0,defaultChecked:!0}},x={render:()=>{const[c,t]=r.useState(!1);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsx(o,{label:`Estado: ${c?"Marcado":"No marcado"}`,checked:c,onChange:t}),e.jsx("button",{onClick:()=>t(!c),children:"Toggle desde fuera"})]})}},C={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:[e.jsx(o,{label:"Opción 1",defaultChecked:!0}),e.jsx(o,{label:"Opción 2"}),e.jsx(o,{label:"Opción 3"}),e.jsx(o,{label:"Opción 4",disabled:!0})]})},f={render:()=>{const[c,t]=r.useState([{id:1,label:"Item 1",checked:!0},{id:2,label:"Item 2",checked:!1},{id:3,label:"Item 3",checked:!0}]),_=c.every(a=>a.checked),n=c.some(a=>a.checked)&&!_,v=a=>{t(c.map(d=>({...d,checked:a})))},E=(a,d)=>{t(c.map(l=>l.id===a?{...l,checked:d}:l))};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:[e.jsx(o,{label:"Seleccionar todos",checked:_,indeterminate:n,onChange:v}),e.jsx("div",{style:{marginLeft:"1.5rem",display:"flex",flexDirection:"column",gap:"0.5rem"},children:c.map(a=>e.jsx(o,{label:a.label,checked:a.checked,onChange:d=>E(a.id,d)},a.id))})]})}},g={render:()=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"1rem"},children:[e.jsx(o,{label:"Unchecked"}),e.jsx(o,{label:"Checked",defaultChecked:!0}),e.jsx(o,{label:"Indeterminate",indeterminate:!0}),e.jsx(o,{label:"Disabled",disabled:!0}),e.jsx(o,{label:"Disabled Checked",disabled:!0,defaultChecked:!0}),e.jsx(o,{label:"Disabled Indeterminate",disabled:!0,indeterminate:!0})]})},y={args:{label:"Checkbox de prueba",disabled:!1,indeterminate:!1}};var A,N,L,W,R;m.parameters={...m.parameters,docs:{...(A=m.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {}
}`,...(L=(N=m.parameters)==null?void 0:N.docs)==null?void 0:L.source},description:{story:"Checkbox básico sin label.",...(R=(W=m.parameters)==null?void 0:W.docs)==null?void 0:R.description}}};var V,M,G,P,U;p.parameters={...p.parameters,docs:{...(V=p.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    label: 'Acepto los términos y condiciones'
  }
}`,...(G=(M=p.parameters)==null?void 0:M.docs)==null?void 0:G.source},description:{story:"Checkbox con etiqueta.",...(U=(P=p.parameters)==null?void 0:P.docs)==null?void 0:U.description}}};var B,F,$,z,H;u.parameters={...u.parameters,docs:{...(B=u.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    label: 'Recordarme',
    defaultChecked: true
  }
}`,...($=(F=u.parameters)==null?void 0:F.docs)==null?void 0:$.source},description:{story:"Checkbox marcado por defecto.",...(H=(z=u.parameters)==null?void 0:z.docs)==null?void 0:H.description}}};var Q,J,K,X,Y;h.parameters={...h.parameters,docs:{...(Q=h.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    label: 'Seleccionar todos',
    indeterminate: true
  }
}`,...(K=(J=h.parameters)==null?void 0:J.docs)==null?void 0:K.source},description:{story:'Checkbox en estado indeterminado (usado para "seleccionar todos").',...(Y=(X=h.parameters)==null?void 0:X.docs)==null?void 0:Y.description}}};var Z,ee,ae,oe,ce;b.parameters={...b.parameters,docs:{...(Z=b.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    label: 'Opción no disponible',
    disabled: true
  }
}`,...(ae=(ee=b.parameters)==null?void 0:ee.docs)==null?void 0:ae.source},description:{story:"Checkbox deshabilitado.",...(ce=(oe=b.parameters)==null?void 0:oe.docs)==null?void 0:ce.description}}};var se,te,re,ne,de;k.parameters={...k.parameters,docs:{...(se=k.parameters)==null?void 0:se.docs,source:{originalSource:`{
  args: {
    label: 'Opción seleccionada (no editable)',
    disabled: true,
    defaultChecked: true
  }
}`,...(re=(te=k.parameters)==null?void 0:te.docs)==null?void 0:re.source},description:{story:"Checkbox deshabilitado y marcado.",...(de=(ne=k.parameters)==null?void 0:ne.docs)==null?void 0:de.description}}};var le,ie,me,pe,ue;x.parameters={...x.parameters,docs:{...(le=x.parameters)==null?void 0:le.docs,source:{originalSource:`{
  render: () => {
    const [checked, setChecked] = useState(false);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    }}>
        <Checkbox label={\`Estado: \${checked ? 'Marcado' : 'No marcado'}\`} checked={checked} onChange={setChecked} />
        <button onClick={() => setChecked(!checked)}>
          Toggle desde fuera
        </button>
      </div>;
  }
}`,...(me=(ie=x.parameters)==null?void 0:ie.docs)==null?void 0:me.source},description:{story:"Checkbox controlado con estado externo.",...(ue=(pe=x.parameters)==null?void 0:pe.docs)==null?void 0:ue.description}}};var he,be,ke,xe,Ce;C.parameters={...C.parameters,docs:{...(he=C.parameters)==null?void 0:he.docs,source:{originalSource:`{
  render: () => {
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem'
    }}>
        <Checkbox label="Opción 1" defaultChecked />
        <Checkbox label="Opción 2" />
        <Checkbox label="Opción 3" />
        <Checkbox label="Opción 4" disabled />
      </div>;
  }
}`,...(ke=(be=C.parameters)==null?void 0:be.docs)==null?void 0:ke.source},description:{story:"Grupo de checkboxes.",...(Ce=(xe=C.parameters)==null?void 0:xe.docs)==null?void 0:Ce.description}}};var fe,ge,ye,_e,je;f.parameters={...f.parameters,docs:{...(fe=f.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  render: () => {
    const [items, setItems] = useState([{
      id: 1,
      label: 'Item 1',
      checked: true
    }, {
      id: 2,
      label: 'Item 2',
      checked: false
    }, {
      id: 3,
      label: 'Item 3',
      checked: true
    }]);
    const allChecked = items.every(item => item.checked);
    const someChecked = items.some(item => item.checked);
    const indeterminate = someChecked && !allChecked;
    const handleSelectAll = (checked: boolean) => {
      setItems(items.map(item => ({
        ...item,
        checked
      })));
    };
    const handleItemChange = (id: number, checked: boolean) => {
      setItems(items.map(item => item.id === id ? {
        ...item,
        checked
      } : item));
    };
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '0.75rem'
    }}>
        <Checkbox label="Seleccionar todos" checked={allChecked} indeterminate={indeterminate} onChange={handleSelectAll} />
        <div style={{
        marginLeft: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem'
      }}>
          {items.map(item => <Checkbox key={item.id} label={item.label} checked={item.checked} onChange={checked => handleItemChange(item.id, checked)} />)}
        </div>
      </div>;
  }
}`,...(ye=(ge=f.parameters)==null?void 0:ge.docs)==null?void 0:ye.source},description:{story:'Ejemplo de "Seleccionar todos" con estado indeterminado.',...(je=(_e=f.parameters)==null?void 0:_e.docs)==null?void 0:je.description}}};var ve,Se,Ie,De,Ee;g.parameters={...g.parameters,docs:{...(ve=g.parameters)==null?void 0:ve.docs,source:{originalSource:`{
  render: () => {
    return <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '1rem'
    }}>
        <Checkbox label="Unchecked" />
        <Checkbox label="Checked" defaultChecked />
        <Checkbox label="Indeterminate" indeterminate />
        <Checkbox label="Disabled" disabled />
        <Checkbox label="Disabled Checked" disabled defaultChecked />
        <Checkbox label="Disabled Indeterminate" disabled indeterminate />
      </div>;
  }
}`,...(Ie=(Se=g.parameters)==null?void 0:Se.docs)==null?void 0:Ie.source},description:{story:"Todos los estados visuales.",...(Ee=(De=g.parameters)==null?void 0:De.docs)==null?void 0:Ee.description}}};var Oe,we,qe,Te,Ae;y.parameters={...y.parameters,docs:{...(Oe=y.parameters)==null?void 0:Oe.docs,source:{originalSource:`{
  args: {
    label: 'Checkbox de prueba',
    disabled: false,
    indeterminate: false
  }
}`,...(qe=(we=y.parameters)==null?void 0:we.docs)==null?void 0:qe.source},description:{story:"Playground para probar todas las opciones.",...(Ae=(Te=y.parameters)==null?void 0:Te.docs)==null?void 0:Ae.description}}};const Ye=["Default","WithLabel","DefaultChecked","Indeterminate","Disabled","DisabledChecked","Controlled","Group","SelectAll","AllStates","Playground"];export{g as AllStates,x as Controlled,m as Default,u as DefaultChecked,b as Disabled,k as DisabledChecked,C as Group,h as Indeterminate,y as Playground,f as SelectAll,p as WithLabel,Ye as __namedExportsOrder,Xe as default};
