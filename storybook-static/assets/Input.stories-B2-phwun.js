import{j as e}from"./jsx-runtime-CDt2p4po.js";import{I as r}from"./Input-CFtCkR3M.js";import"./index-GiUgBvb1.js";import"./cn-vT02P6BW.js";const Ue={title:"Components/Input",component:r,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{type:{control:"select",options:["text","email","password","number","tel","url"]},error:{control:"boolean"},success:{control:"boolean"},disabled:{control:"boolean"},fullWidth:{control:"boolean"}},decorators:[Pe=>e.jsx("div",{style:{width:"320px"},children:e.jsx(Pe,{})})]},we=()=>e.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"currentColor",children:e.jsx("path",{d:"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"})}),De=()=>e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"currentColor",children:[e.jsx("path",{d:"M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"}),e.jsx("path",{d:"M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"})]}),a={args:{placeholder:"Enter text..."}},s={args:{label:"Email",placeholder:"you@example.com",type:"email"}},o={args:{label:"Password",type:"password",helperText:"Must be at least 8 characters"}},t={args:{label:"Username",placeholder:"Enter username",required:!0}},l={args:{label:"Email",value:"invalid-email",error:!0,errorMessage:"Please enter a valid email address"}},c={args:{label:"Username",value:"johndoe",success:!0,helperText:"Username is available"}},n={args:{label:"Email",value:"disabled@example.com",disabled:!0}},d={args:{placeholder:"Search...",leftIcon:e.jsx(we,{})}},p={args:{label:"Password",type:"password",rightIcon:e.jsx(De,{})}},i={args:{placeholder:"Search...",leftIcon:e.jsx(we,{}),rightIcon:e.jsx(De,{})}},u={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsx(r,{label:"Text",type:"text",placeholder:"Text input"}),e.jsx(r,{label:"Email",type:"email",placeholder:"email@example.com"}),e.jsx(r,{label:"Password",type:"password",placeholder:"••••••••"}),e.jsx(r,{label:"Number",type:"number",placeholder:"0"}),e.jsx(r,{label:"Tel",type:"tel",placeholder:"+1 (555) 000-0000"}),e.jsx(r,{label:"URL",type:"url",placeholder:"https://example.com"})]})},m={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsx(r,{label:"Default",placeholder:"Default state"}),e.jsx(r,{label:"Error",error:!0,errorMessage:"This field has an error"}),e.jsx(r,{label:"Success",success:!0,value:"Valid input"}),e.jsx(r,{label:"Disabled",disabled:!0,value:"Disabled input"})]})},h={args:{label:"Label",placeholder:"Placeholder",helperText:"Helper text",type:"text",error:!1,success:!1,disabled:!1,fullWidth:!0}};var b,x,g,y,f;a.parameters={...a.parameters,docs:{...(b=a.parameters)==null?void 0:b.docs,source:{originalSource:`{
  args: {
    placeholder: 'Enter text...'
  }
}`,...(g=(x=a.parameters)==null?void 0:x.docs)==null?void 0:g.source},description:{story:"Input básico",...(f=(y=a.parameters)==null?void 0:y.docs)==null?void 0:f.description}}};var I,S,v,j,E;s.parameters={...s.parameters,docs:{...(I=s.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
    type: 'email'
  }
}`,...(v=(S=s.parameters)==null?void 0:S.docs)==null?void 0:v.source},description:{story:"Con etiqueta",...(E=(j=s.parameters)==null?void 0:j.docs)==null?void 0:E.description}}};var T,w,D,P,W;o.parameters={...o.parameters,docs:{...(T=o.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    label: 'Password',
    type: 'password',
    helperText: 'Must be at least 8 characters'
  }
}`,...(D=(w=o.parameters)==null?void 0:w.docs)==null?void 0:D.source},description:{story:"Con texto de ayuda",...(W=(P=o.parameters)==null?void 0:P.docs)==null?void 0:W.description}}};var M,C,L,U,q;t.parameters={...t.parameters,docs:{...(M=t.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    label: 'Username',
    placeholder: 'Enter username',
    required: true
  }
}`,...(L=(C=t.parameters)==null?void 0:C.docs)==null?void 0:L.source},description:{story:"Campo requerido",...(q=(U=t.parameters)==null?void 0:U.docs)==null?void 0:q.description}}};var z,R,A,B,H;l.parameters={...l.parameters,docs:{...(z=l.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    label: 'Email',
    value: 'invalid-email',
    error: true,
    errorMessage: 'Please enter a valid email address'
  }
}`,...(A=(R=l.parameters)==null?void 0:R.docs)==null?void 0:A.source},description:{story:"Estado de error",...(H=(B=l.parameters)==null?void 0:B.docs)==null?void 0:H.description}}};var N,V,_,O,k;c.parameters={...c.parameters,docs:{...(N=c.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    label: 'Username',
    value: 'johndoe',
    success: true,
    helperText: 'Username is available'
  }
}`,...(_=(V=c.parameters)==null?void 0:V.docs)==null?void 0:_.source},description:{story:"Estado de éxito",...(k=(O=c.parameters)==null?void 0:O.docs)==null?void 0:k.description}}};var F,G,J,K,Q;n.parameters={...n.parameters,docs:{...(F=n.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    label: 'Email',
    value: 'disabled@example.com',
    disabled: true
  }
}`,...(J=(G=n.parameters)==null?void 0:G.docs)==null?void 0:J.source},description:{story:"Deshabilitado",...(Q=(K=n.parameters)==null?void 0:K.docs)==null?void 0:Q.description}}};var X,Y,Z,$,ee;d.parameters={...d.parameters,docs:{...(X=d.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    placeholder: 'Search...',
    leftIcon: <SearchIcon />
  }
}`,...(Z=(Y=d.parameters)==null?void 0:Y.docs)==null?void 0:Z.source},description:{story:"Con icono izquierdo",...(ee=($=d.parameters)==null?void 0:$.docs)==null?void 0:ee.description}}};var re,ae,se,oe,te;p.parameters={...p.parameters,docs:{...(re=p.parameters)==null?void 0:re.docs,source:{originalSource:`{
  args: {
    label: 'Password',
    type: 'password',
    rightIcon: <EyeIcon />
  }
}`,...(se=(ae=p.parameters)==null?void 0:ae.docs)==null?void 0:se.source},description:{story:"Con icono derecho",...(te=(oe=p.parameters)==null?void 0:oe.docs)==null?void 0:te.description}}};var le,ce,ne,de,pe;i.parameters={...i.parameters,docs:{...(le=i.parameters)==null?void 0:le.docs,source:{originalSource:`{
  args: {
    placeholder: 'Search...',
    leftIcon: <SearchIcon />,
    rightIcon: <EyeIcon />
  }
}`,...(ne=(ce=i.parameters)==null?void 0:ce.docs)==null?void 0:ne.source},description:{story:"Con ambos iconos",...(pe=(de=i.parameters)==null?void 0:de.docs)==null?void 0:pe.description}}};var ie,ue,me,he,be;u.parameters={...u.parameters,docs:{...(ie=u.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  }}>
      <Input label="Text" type="text" placeholder="Text input" />
      <Input label="Email" type="email" placeholder="email@example.com" />
      <Input label="Password" type="password" placeholder="••••••••" />
      <Input label="Number" type="number" placeholder="0" />
      <Input label="Tel" type="tel" placeholder="+1 (555) 000-0000" />
      <Input label="URL" type="url" placeholder="https://example.com" />
    </div>
}`,...(me=(ue=u.parameters)==null?void 0:ue.docs)==null?void 0:me.source},description:{story:"Todos los tipos",...(be=(he=u.parameters)==null?void 0:he.docs)==null?void 0:be.description}}};var xe,ge,ye,fe,Ie;m.parameters={...m.parameters,docs:{...(xe=m.parameters)==null?void 0:xe.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  }}>
      <Input label="Default" placeholder="Default state" />
      <Input label="Error" error errorMessage="This field has an error" />
      <Input label="Success" success value="Valid input" />
      <Input label="Disabled" disabled value="Disabled input" />
    </div>
}`,...(ye=(ge=m.parameters)==null?void 0:ge.docs)==null?void 0:ye.source},description:{story:"Todos los estados",...(Ie=(fe=m.parameters)==null?void 0:fe.docs)==null?void 0:Ie.description}}};var Se,ve,je,Ee,Te;h.parameters={...h.parameters,docs:{...(Se=h.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    helperText: 'Helper text',
    type: 'text',
    error: false,
    success: false,
    disabled: false,
    fullWidth: true
  }
}`,...(je=(ve=h.parameters)==null?void 0:ve.docs)==null?void 0:je.source},description:{story:"Playground interactivo",...(Te=(Ee=h.parameters)==null?void 0:Ee.docs)==null?void 0:Te.description}}};const qe=["Default","WithLabel","WithHelperText","Required","ErrorState","SuccessState","Disabled","WithLeftIcon","WithRightIcon","WithBothIcons","AllTypes","AllStates","Playground"];export{m as AllStates,u as AllTypes,a as Default,n as Disabled,l as ErrorState,h as Playground,t as Required,c as SuccessState,i as WithBothIcons,o as WithHelperText,s as WithLabel,d as WithLeftIcon,p as WithRightIcon,qe as __namedExportsOrder,Ue as default};
