import{j as e}from"./jsx-runtime-CDt2p4po.js";import{r as U}from"./index-GiUgBvb1.js";import{A as r,a as s,b as t}from"./Alert-C9Q9I-0M.js";import"./cn-vT02P6BW.js";const re={title:"Components/Alert",component:r,parameters:{layout:"centered",docs:{description:{component:"Alert es un componente para mostrar mensajes de estado, error, advertencia o información. Soporta múltiples variantes y puede ser cerrable."}}},tags:["autodocs"],argTypes:{type:{control:"select",options:["success","warning","error","info"]},variant:{control:"select",options:["filled","outlined","soft"]}}},n={args:{type:"success",children:"Operación completada exitosamente"}},a={args:{type:"warning",children:"Por favor revisa esta información importante"}},o={args:{type:"error",children:"Ocurrió un error al procesar tu solicitud"}},i={args:{type:"info",children:"Esta es una información útil para ti"}},c={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsx(r,{variant:"filled",type:"success",children:"Filled Success"}),e.jsx(r,{variant:"outlined",type:"warning",children:"Outlined Warning"}),e.jsx(r,{variant:"soft",type:"error",children:"Soft Error"})]})},l={render:()=>e.jsxs(r,{type:"success",children:[e.jsx(s,{children:"Éxito"}),e.jsx(t,{children:"Tu cambio ha sido guardado correctamente"})]})},d={render:()=>{const[M,Q]=U.useState(!0);return M?e.jsxs(r,{type:"info",closable:!0,onClose:()=>Q(!1),children:[e.jsx(s,{children:"Información"}),e.jsx(t,{children:"Puedes cerrar este mensaje haciendo clic en la X"})]}):e.jsx("p",{children:"Alert cerrado"})}},p={render:()=>e.jsxs(r,{type:"success",icon:e.jsx("span",{style:{fontSize:"1.5rem"},children:"🎉"}),children:[e.jsx(s,{children:"¡Felicidades!"}),e.jsx(t,{children:"Tu cuenta ha sido creada exitosamente"})]})},m={args:{type:"info",icon:!1,children:"Alert sin icono"}},u={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsxs(r,{type:"success",children:[e.jsx(s,{children:"Éxito"}),e.jsx(t,{children:"La operación se completó correctamente"})]}),e.jsxs(r,{type:"warning",children:[e.jsx(s,{children:"Advertencia"}),e.jsx(t,{children:"Por favor revisa esta información antes de continuar"})]}),e.jsxs(r,{type:"error",children:[e.jsx(s,{children:"Error"}),e.jsx(t,{children:"Algo salió mal. Por favor intenta de nuevo"})]}),e.jsxs(r,{type:"info",children:[e.jsx(s,{children:"Información"}),e.jsx(t,{children:"Aquí hay información útil para ti"})]})]})},A={args:{type:"info",variant:"soft",closable:!1,children:"Alert de prueba"}};var f,y,h;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    type: 'success',
    children: 'Operación completada exitosamente'
  }
}`,...(h=(y=n.parameters)==null?void 0:y.docs)==null?void 0:h.source}}};var x,g,v;a.parameters={...a.parameters,docs:{...(x=a.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    type: 'warning',
    children: 'Por favor revisa esta información importante'
  }
}`,...(v=(g=a.parameters)==null?void 0:g.docs)==null?void 0:v.source}}};var j,T,S;o.parameters={...o.parameters,docs:{...(j=o.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    type: 'error',
    children: 'Ocurrió un error al procesar tu solicitud'
  }
}`,...(S=(T=o.parameters)==null?void 0:T.docs)==null?void 0:S.source}}};var D,b,E;i.parameters={...i.parameters,docs:{...(D=i.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    type: 'info',
    children: 'Esta es una información útil para ti'
  }
}`,...(E=(b=i.parameters)==null?void 0:b.docs)==null?void 0:E.source}}};var I,P,w;c.parameters={...c.parameters,docs:{...(I=c.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  }}>
      <Alert variant="filled" type="success">
        Filled Success
      </Alert>
      <Alert variant="outlined" type="warning">
        Outlined Warning
      </Alert>
      <Alert variant="soft" type="error">
        Soft Error
      </Alert>
    </div>
}`,...(w=(P=c.parameters)==null?void 0:P.docs)==null?void 0:w.source}}};var C,O,W;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => <Alert type="success">
      <AlertTitle>Éxito</AlertTitle>
      <AlertDescription>Tu cambio ha sido guardado correctamente</AlertDescription>
    </Alert>
}`,...(W=(O=l.parameters)==null?void 0:O.docs)==null?void 0:W.source}}};var V,F,q;d.parameters={...d.parameters,docs:{...(V=d.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => {
    const [visible, setVisible] = useState(true);
    if (!visible) return <p>Alert cerrado</p>;
    return <Alert type="info" closable onClose={() => setVisible(false)}>
        <AlertTitle>Información</AlertTitle>
        <AlertDescription>Puedes cerrar este mensaje haciendo clic en la X</AlertDescription>
      </Alert>;
  }
}`,...(q=(F=d.parameters)==null?void 0:F.docs)==null?void 0:q.source}}};var z,L,N;p.parameters={...p.parameters,docs:{...(z=p.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => <Alert type="success" icon={<span style={{
    fontSize: '1.5rem'
  }}>🎉</span>}>
      <AlertTitle>¡Felicidades!</AlertTitle>
      <AlertDescription>Tu cuenta ha sido creada exitosamente</AlertDescription>
    </Alert>
}`,...(N=(L=p.parameters)==null?void 0:L.docs)==null?void 0:N.source}}};var X,_,R;m.parameters={...m.parameters,docs:{...(X=m.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    type: 'info',
    icon: false,
    children: 'Alert sin icono'
  }
}`,...(R=(_=m.parameters)==null?void 0:_.docs)==null?void 0:R.source}}};var k,B,G;u.parameters={...u.parameters,docs:{...(k=u.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  }}>
      <Alert type="success">
        <AlertTitle>Éxito</AlertTitle>
        <AlertDescription>La operación se completó correctamente</AlertDescription>
      </Alert>
      <Alert type="warning">
        <AlertTitle>Advertencia</AlertTitle>
        <AlertDescription>Por favor revisa esta información antes de continuar</AlertDescription>
      </Alert>
      <Alert type="error">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>Algo salió mal. Por favor intenta de nuevo</AlertDescription>
      </Alert>
      <Alert type="info">
        <AlertTitle>Información</AlertTitle>
        <AlertDescription>Aquí hay información útil para ti</AlertDescription>
      </Alert>
    </div>
}`,...(G=(B=u.parameters)==null?void 0:B.docs)==null?void 0:G.source}}};var H,J,K;A.parameters={...A.parameters,docs:{...(H=A.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    type: 'info',
    variant: 'soft',
    closable: false,
    children: 'Alert de prueba'
  }
}`,...(K=(J=A.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};const se=["Success","Warning","Error","Info","AllVariants","WithTitle","Closable","CustomIcon","NoIcon","AllTypes","Playground"];export{u as AllTypes,c as AllVariants,d as Closable,p as CustomIcon,o as Error,i as Info,m as NoIcon,A as Playground,n as Success,a as Warning,l as WithTitle,se as __namedExportsOrder,re as default};
