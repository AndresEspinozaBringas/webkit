import{j as e}from"./jsx-runtime-CDt2p4po.js";import{r as _}from"./index-GiUgBvb1.js";import{c as D}from"./cn-vT02P6BW.js";const He="Switch-module__container___JzxEt",Je="Switch-module__disabled___2aZ0V",Qe="Switch-module__checked___uqoAc",Ue="Switch-module__sm___oj93S",Ye="Switch-module__md___I12zL",Ze="Switch-module__lg___PyTYQ",Be="Switch-module__thumb___-FTeK",Xe="Switch-module__label___LrH7V",o={container:He,disabled:Je,switch:"Switch-module__switch___hgdMu",checked:Qe,sm:Ue,md:Ye,lg:Ze,thumb:Be,label:Xe},a=_.forwardRef(function({checked:t,defaultChecked:r=!1,onChange:i,disabled:n=!1,label:d,size:Ve="md",className:We},Ke){const v=_.useId(),j=t!==void 0,[Fe,Re]=_.useState(r),x=j?t:Fe,z=()=>{if(n)return;const c=!x;j||Re(c),i==null||i(c)},$e=c=>{(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),z())};return e.jsxs("div",{className:D(o.container,n&&o.disabled,We),children:[e.jsx("button",{ref:Ke,type:"button",role:"switch",id:v,"aria-checked":x,"aria-label":d||"Toggle",disabled:n,onClick:z,onKeyDown:$e,className:D(o.switch,o[Ve],x&&o.checked),children:e.jsx("span",{className:o.thumb,"aria-hidden":"true"})}),d&&e.jsx("label",{htmlFor:v,className:o.label,children:d})]})});a.__docgenInfo={description:`Switch - Componente de toggle on/off

@example
\`\`\`tsx
// Uncontrolled
<Switch label="Notificaciones" defaultChecked />

// Controlled
<Switch
  label="Modo oscuro"
  checked={isDarkMode}
  onChange={setIsDarkMode}
/>
\`\`\``,methods:[],displayName:"Switch",props:{checked:{required:!1,tsType:{name:"boolean"},description:"Estado checked (controlled)"},defaultChecked:{required:!1,tsType:{name:"boolean"},description:"Estado inicial (uncontrolled)",defaultValue:{value:"false",computed:!1}},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(checked: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"checked"}],return:{name:"void"}}},description:"Callback de cambio"},disabled:{required:!1,tsType:{name:"boolean"},description:"Estado deshabilitado",defaultValue:{value:"false",computed:!1}},label:{required:!1,tsType:{name:"string"},description:"Etiqueta del switch"},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"}]},description:"Tamaño @default 'md'",defaultValue:{value:"'md'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"Clases adicionales"}}};const ta={title:"Components/Switch",component:a,parameters:{layout:"centered",docs:{description:{component:"Switch es un componente de toggle on/off. Soporta tres tamaños y funciona en modo controlado y no controlado."}}},tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg"],description:"Tamaño del switch"},disabled:{control:"boolean",description:"Estado deshabilitado"},label:{control:"text",description:"Etiqueta del switch"}}},l={args:{}},u={args:{label:"Activar notificaciones"}},m={args:{label:"Modo oscuro",defaultChecked:!0}},p={args:{label:"Pequeño",size:"sm"}},h={args:{label:"Mediano",size:"md"}},g={args:{label:"Grande",size:"lg"}},f={args:{label:"No disponible",disabled:!0}},b={args:{label:"Siempre activo",disabled:!0,defaultChecked:!0}},S={render:()=>{const[s,t]=_.useState(!1);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsx(a,{label:`Estado: ${s?"Activado":"Desactivado"}`,checked:s,onChange:t}),e.jsx("button",{onClick:()=>t(!s),children:"Toggle desde fuera"})]})}},k={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsx(a,{label:"Pequeño (sm)",size:"sm",defaultChecked:!0}),e.jsx(a,{label:"Mediano (md)",size:"md",defaultChecked:!0}),e.jsx(a,{label:"Grande (lg)",size:"lg",defaultChecked:!0})]})},y={render:()=>{const[s,t]=_.useState({notifications:!0,darkMode:!1,autoSave:!0,analytics:!1}),r=i=>n=>{t(d=>({...d,[i]:n}))};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem",minWidth:"250px"},children:[e.jsx("h3",{style:{margin:0},children:"Configuración"}),e.jsx(a,{label:"Notificaciones",checked:s.notifications,onChange:r("notifications")}),e.jsx(a,{label:"Modo oscuro",checked:s.darkMode,onChange:r("darkMode")}),e.jsx(a,{label:"Guardado automático",checked:s.autoSave,onChange:r("autoSave")}),e.jsx(a,{label:"Analíticas",checked:s.analytics,onChange:r("analytics")})]})}},w={render:()=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, 1fr)",gap:"1rem"},children:[e.jsx(a,{label:"Off"}),e.jsx(a,{label:"On",defaultChecked:!0}),e.jsx(a,{label:"Disabled Off",disabled:!0}),e.jsx(a,{label:"Disabled On",disabled:!0,defaultChecked:!0})]})},C={args:{label:"Switch de prueba",size:"md",disabled:!1}};var M,T,q,E,A;l.parameters={...l.parameters,docs:{...(M=l.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {}
}`,...(q=(T=l.parameters)==null?void 0:T.docs)==null?void 0:q.source},description:{story:"Switch básico sin label.",...(A=(E=l.parameters)==null?void 0:E.docs)==null?void 0:A.description}}};var N,O,P,G,L;u.parameters={...u.parameters,docs:{...(N=u.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    label: 'Activar notificaciones'
  }
}`,...(P=(O=u.parameters)==null?void 0:O.docs)==null?void 0:P.source},description:{story:"Switch con etiqueta.",...(L=(G=u.parameters)==null?void 0:G.docs)==null?void 0:L.description}}};var I,V,W,K,F;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    label: 'Modo oscuro',
    defaultChecked: true
  }
}`,...(W=(V=m.parameters)==null?void 0:V.docs)==null?void 0:W.source},description:{story:"Switch activado por defecto.",...(F=(K=m.parameters)==null?void 0:K.docs)==null?void 0:F.description}}};var R,$,H,J,Q;p.parameters={...p.parameters,docs:{...(R=p.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    label: 'Pequeño',
    size: 'sm'
  }
}`,...(H=($=p.parameters)==null?void 0:$.docs)==null?void 0:H.source},description:{story:"Switch pequeño.",...(Q=(J=p.parameters)==null?void 0:J.docs)==null?void 0:Q.description}}};var U,Y,Z,B,X;h.parameters={...h.parameters,docs:{...(U=h.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    label: 'Mediano',
    size: 'md'
  }
}`,...(Z=(Y=h.parameters)==null?void 0:Y.docs)==null?void 0:Z.source},description:{story:"Switch mediano (default).",...(X=(B=h.parameters)==null?void 0:B.docs)==null?void 0:X.description}}};var ee,ae,se,te,oe;g.parameters={...g.parameters,docs:{...(ee=g.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  args: {
    label: 'Grande',
    size: 'lg'
  }
}`,...(se=(ae=g.parameters)==null?void 0:ae.docs)==null?void 0:se.source},description:{story:"Switch grande.",...(oe=(te=g.parameters)==null?void 0:te.docs)==null?void 0:oe.description}}};var re,ce,ie,ne,de;f.parameters={...f.parameters,docs:{...(re=f.parameters)==null?void 0:re.docs,source:{originalSource:`{
  args: {
    label: 'No disponible',
    disabled: true
  }
}`,...(ie=(ce=f.parameters)==null?void 0:ce.docs)==null?void 0:ie.source},description:{story:"Switch deshabilitado.",...(de=(ne=f.parameters)==null?void 0:ne.docs)==null?void 0:de.description}}};var le,ue,me,pe,he;b.parameters={...b.parameters,docs:{...(le=b.parameters)==null?void 0:le.docs,source:{originalSource:`{
  args: {
    label: 'Siempre activo',
    disabled: true,
    defaultChecked: true
  }
}`,...(me=(ue=b.parameters)==null?void 0:ue.docs)==null?void 0:me.source},description:{story:"Switch deshabilitado y activado.",...(he=(pe=b.parameters)==null?void 0:pe.docs)==null?void 0:he.description}}};var ge,fe,be,Se,ke;S.parameters={...S.parameters,docs:{...(ge=S.parameters)==null?void 0:ge.docs,source:{originalSource:`{
  render: () => {
    const [checked, setChecked] = useState(false);
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    }}>
        <Switch label={\`Estado: \${checked ? 'Activado' : 'Desactivado'}\`} checked={checked} onChange={setChecked} />
        <button onClick={() => setChecked(!checked)}>
          Toggle desde fuera
        </button>
      </div>;
  }
}`,...(be=(fe=S.parameters)==null?void 0:fe.docs)==null?void 0:be.source},description:{story:"Switch controlado con estado externo.",...(ke=(Se=S.parameters)==null?void 0:Se.docs)==null?void 0:ke.description}}};var ye,we,Ce,_e,xe;k.parameters={...k.parameters,docs:{...(ye=k.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  render: () => {
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    }}>
        <Switch label="Pequeño (sm)" size="sm" defaultChecked />
        <Switch label="Mediano (md)" size="md" defaultChecked />
        <Switch label="Grande (lg)" size="lg" defaultChecked />
      </div>;
  }
}`,...(Ce=(we=k.parameters)==null?void 0:we.docs)==null?void 0:Ce.source},description:{story:"Todos los tamaños.",...(xe=(_e=k.parameters)==null?void 0:_e.docs)==null?void 0:xe.description}}};var ve,je,ze,De,Me;y.parameters={...y.parameters,docs:{...(ve=y.parameters)==null?void 0:ve.docs,source:{originalSource:`{
  render: () => {
    const [settings, setSettings] = useState({
      notifications: true,
      darkMode: false,
      autoSave: true,
      analytics: false
    });
    const updateSetting = (key: keyof typeof settings) => (value: boolean) => {
      setSettings(prev => ({
        ...prev,
        [key]: value
      }));
    };
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      minWidth: '250px'
    }}>
        <h3 style={{
        margin: 0
      }}>Configuración</h3>
        <Switch label="Notificaciones" checked={settings.notifications} onChange={updateSetting('notifications')} />
        <Switch label="Modo oscuro" checked={settings.darkMode} onChange={updateSetting('darkMode')} />
        <Switch label="Guardado automático" checked={settings.autoSave} onChange={updateSetting('autoSave')} />
        <Switch label="Analíticas" checked={settings.analytics} onChange={updateSetting('analytics')} />
      </div>;
  }
}`,...(ze=(je=y.parameters)==null?void 0:je.docs)==null?void 0:ze.source},description:{story:"Ejemplo de configuración de preferencias.",...(Me=(De=y.parameters)==null?void 0:De.docs)==null?void 0:Me.description}}};var Te,qe,Ee,Ae,Ne;w.parameters={...w.parameters,docs:{...(Te=w.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  render: () => {
    return <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '1rem'
    }}>
        <Switch label="Off" />
        <Switch label="On" defaultChecked />
        <Switch label="Disabled Off" disabled />
        <Switch label="Disabled On" disabled defaultChecked />
      </div>;
  }
}`,...(Ee=(qe=w.parameters)==null?void 0:qe.docs)==null?void 0:Ee.source},description:{story:"Todos los estados.",...(Ne=(Ae=w.parameters)==null?void 0:Ae.docs)==null?void 0:Ne.description}}};var Oe,Pe,Ge,Le,Ie;C.parameters={...C.parameters,docs:{...(Oe=C.parameters)==null?void 0:Oe.docs,source:{originalSource:`{
  args: {
    label: 'Switch de prueba',
    size: 'md',
    disabled: false
  }
}`,...(Ge=(Pe=C.parameters)==null?void 0:Pe.docs)==null?void 0:Ge.source},description:{story:"Playground para probar todas las opciones.",...(Ie=(Le=C.parameters)==null?void 0:Le.docs)==null?void 0:Ie.description}}};const oa=["Default","WithLabel","DefaultChecked","SizeSmall","SizeMedium","SizeLarge","Disabled","DisabledChecked","Controlled","AllSizes","SettingsExample","AllStates","Playground"];export{k as AllSizes,w as AllStates,S as Controlled,l as Default,m as DefaultChecked,f as Disabled,b as DisabledChecked,C as Playground,y as SettingsExample,g as SizeLarge,h as SizeMedium,p as SizeSmall,u as WithLabel,oa as __namedExportsOrder,ta as default};
