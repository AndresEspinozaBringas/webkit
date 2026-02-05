import{j as o}from"./jsx-runtime-CDt2p4po.js";import{r as l}from"./index-GiUgBvb1.js";import{r as Uo}from"./index-C8NrMXaH.js";import{c as R}from"./cn-vT02P6BW.js";const Ko="Select-module__container___a-BT8",Go="Select-module__label___Lmgos",Jo="Select-module__required___PvDVJ",Zo="Select-module__trigger___ECKfC",Xo="Select-module__value___7CDNo",Yo="Select-module__icons___i4qAH",Qo="Select-module__chevron___PLUsh",er="Select-module__clearButton___uhTpE",or="Select-module__helperText___RJnFj",rr="Select-module__errorMessage___lCseN",ar="Select-module__dropdown___glgl4",sr="Select-module__listbox___fee5-",tr="Select-module__option___Hvo8n",lr="Select-module__optionIcon___Da6uZ",nr="Select-module__optionLabel___FGiUZ",ir="Select-module__checkIcon___Lpcrr",a={container:Ko,"container--fullWidth":"Select-module__container--fullWidth___cI69t",label:Go,required:Jo,trigger:Zo,"trigger--open":"Select-module__trigger--open___MrkbA","trigger--error":"Select-module__trigger--error___7kOO-","trigger--disabled":"Select-module__trigger--disabled___lEV4t",value:Xo,"value--placeholder":"Select-module__value--placeholder___8kU10",icons:Yo,chevron:Qo,"chevron--open":"Select-module__chevron--open___d59Fp",clearButton:er,helperText:or,errorMessage:rr,dropdown:ar,listbox:sr,option:tr,"option--disabled":"Select-module__option--disabled___IzFDz","option--highlighted":"Select-module__option--highlighted___za26n","option--selected":"Select-module__option--selected___weB2G",optionIcon:lr,optionLabel:nr,checkIcon:ir},cr=({isOpen:r})=>o.jsx("svg",{className:R(a.chevron,r&&a["chevron--open"]),width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:o.jsx("path",{d:"M4 6L8 10L12 6",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})}),dr=()=>o.jsx("svg",{width:"14",height:"14",viewBox:"0 0 14 14",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:o.jsx("path",{d:"M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round"})}),p=({options:r=[],value:d,defaultValue:Io,onChange:u,label:B,placeholder:Do="Seleccionar...",helperText:$,errorMessage:Z,error:To=!1,disabled:b=!1,required:X=!1,clearable:Po=!1,fullWidth:Lo=!0,className:Wo,id:No,name:Mo})=>{const Ao=l.useId(),g=No||Ao,Y=`${g}-listbox`,z=`${g}-label`,Q=`${g}-helper`,ee=`${g}-error`,[Ro,oe]=l.useState(Io),S=d!==void 0,x=S?d:Ro,[t,re]=l.useState(!1),[c,h]=l.useState(-1),_=l.useRef(null),H=l.useRef(null),U=l.useRef([]),[K,Bo]=l.useState({top:0,left:0,width:0}),v=r.find(e=>e.value===x),G=r.filter(e=>!e.disabled),F=l.useCallback(()=>{if(_.current){const e=_.current.getBoundingClientRect();Bo({top:e.bottom+window.scrollY+4,left:e.left+window.scrollX,width:e.width})}},[]),y=l.useCallback(()=>{if(b)return;F(),re(!0);const e=r.findIndex(i=>i.value===x);h(e>=0?e:G.length>0?r.indexOf(G[0]):-1)},[b,F,r,x,G]),m=l.useCallback(()=>{var e;re(!1),h(-1),(e=_.current)==null||e.focus()},[]),J=l.useCallback(e=>{e.disabled||(S||oe(e.value),u==null||u(e.value),m())},[S,u,m]),Fo=l.useCallback(e=>{e.stopPropagation(),S||oe(void 0),u==null||u("")},[S,u]);l.useEffect(()=>{if(!t)return;const e=i=>{const f=i.target;_.current&&!_.current.contains(f)&&H.current&&!H.current.contains(f)&&m()};return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)},[t,m]);const $o=l.useCallback(e=>{var i,f;if(!b)switch(e.key){case"Enter":case" ":if(e.preventDefault(),t&&c>=0){const s=r[c];s&&!s.disabled&&J(s)}else y();break;case"ArrowDown":if(e.preventDefault(),!t)y();else{let s=c;do s=(s+1)%r.length;while((i=r[s])!=null&&i.disabled&&s!==c);h(s)}break;case"ArrowUp":if(e.preventDefault(),!t)y();else{let s=c;do s=s<=0?r.length-1:s-1;while((f=r[s])!=null&&f.disabled&&s!==c);h(s)}break;case"Escape":t&&(e.preventDefault(),m());break;case"Tab":t&&m();break;case"Home":if(t){e.preventDefault();const s=r.findIndex(Ho=>!Ho.disabled);s>=0&&h(s)}break;case"End":if(t){e.preventDefault();for(let s=r.length-1;s>=0;s--)if(!r[s].disabled){h(s);break}}break}},[b,t,c,r,y,m,J]);l.useEffect(()=>{var e,i;t&&c>=0&&U.current[c]&&((i=(e=U.current[c])==null?void 0:e.scrollIntoView)==null||i.call(e,{block:"nearest"}))},[t,c]),l.useEffect(()=>{if(!t)return;const e=()=>F();return window.addEventListener("scroll",e,!0),window.addEventListener("resize",e),()=>{window.removeEventListener("scroll",e,!0),window.removeEventListener("resize",e)}},[t,F]);const w=To||!!Z,zo=[w&&ee,$&&Q].filter(Boolean).join(" ")||void 0;return o.jsxs("div",{className:R(a.container,Lo&&a["container--fullWidth"],Wo),children:[B&&o.jsxs("label",{id:z,htmlFor:g,className:a.label,children:[B,X&&o.jsx("span",{className:a.required,children:"*"})]}),o.jsxs("button",{ref:_,type:"button",id:g,name:Mo,role:"combobox","aria-expanded":t,"aria-haspopup":"listbox","aria-controls":Y,"aria-labelledby":B?z:void 0,"aria-describedby":zo,"aria-invalid":w,"aria-required":X,disabled:b,className:R(a.trigger,t&&a["trigger--open"],w&&a["trigger--error"],b&&a["trigger--disabled"]),onClick:()=>t?m():y(),onKeyDown:$o,children:[o.jsx("span",{className:R(a.value,!v&&a["value--placeholder"]),children:v?o.jsxs(o.Fragment,{children:[v.icon&&o.jsx("span",{className:a.optionIcon,children:v.icon}),v.label]}):Do}),o.jsxs("span",{className:a.icons,children:[Po&&v&&!b&&o.jsx("span",{role:"button",className:a.clearButton,onClick:Fo,"aria-label":"Limpiar selección",tabIndex:-1,children:o.jsx(dr,{})}),o.jsx(cr,{isOpen:t})]})]}),$&&!w&&o.jsx("span",{id:Q,className:a.helperText,children:$}),w&&o.jsx("span",{id:ee,className:a.errorMessage,role:"alert",children:Z||"Error"}),t&&Uo.createPortal(o.jsx("div",{ref:H,className:a.dropdown,style:{position:"absolute",top:K.top,left:K.left,width:K.width},children:o.jsx("ul",{id:Y,role:"listbox","aria-labelledby":B?z:void 0,className:a.listbox,children:r.map((e,i)=>o.jsxs("li",{ref:f=>U.current[i]=f,role:"option","aria-selected":e.value===x,"aria-disabled":e.disabled,className:R(a.option,e.value===x&&a["option--selected"],e.disabled&&a["option--disabled"],i===c&&a["option--highlighted"]),onClick:()=>J(e),onMouseEnter:()=>!e.disabled&&h(i),children:[e.icon&&o.jsx("span",{className:a.optionIcon,children:e.icon}),o.jsx("span",{className:a.optionLabel,children:e.label}),e.value===x&&o.jsx("svg",{className:a.checkIcon,width:"16",height:"16",viewBox:"0 0 16 16",fill:"none","aria-hidden":"true",children:o.jsx("path",{d:"M13.5 4.5L6 12L2.5 8.5",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})]},e.value))})}),document.body)]})};p.displayName="Select";p.__docgenInfo={description:"Select - Componente dropdown para selección de opciones",methods:[],displayName:"Select",props:{options:{required:!1,tsType:{name:"Array",elements:[{name:"SelectOption"}],raw:"SelectOption[]"},description:"Opciones disponibles",defaultValue:{value:"[]",computed:!1}},value:{required:!1,tsType:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},description:"Valor seleccionado (controlled)"},defaultValue:{required:!1,tsType:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},description:"Valor inicial (uncontrolled)"},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string | number) => void",signature:{arguments:[{type:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},name:"value"}],return:{name:"void"}}},description:"Callback de cambio"},label:{required:!1,tsType:{name:"string"},description:"Etiqueta del campo"},placeholder:{required:!1,tsType:{name:"string"},description:"Placeholder cuando no hay selección",defaultValue:{value:"'Seleccionar...'",computed:!1}},helperText:{required:!1,tsType:{name:"string"},description:"Texto de ayuda"},errorMessage:{required:!1,tsType:{name:"string"},description:"Mensaje de error"},error:{required:!1,tsType:{name:"boolean"},description:"Estado de error",defaultValue:{value:"false",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"Estado deshabilitado",defaultValue:{value:"false",computed:!1}},required:{required:!1,tsType:{name:"boolean"},description:"Campo requerido",defaultValue:{value:"false",computed:!1}},clearable:{required:!1,tsType:{name:"boolean"},description:"Permitir limpiar selección",defaultValue:{value:"false",computed:!1}},fullWidth:{required:!1,tsType:{name:"boolean"},description:"Ancho completo @default true",defaultValue:{value:"true",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"Clases adicionales"},id:{required:!1,tsType:{name:"string"},description:"ID del elemento"},name:{required:!1,tsType:{name:"string"},description:"Nombre del campo"}}};const gr={title:"Components/Select",component:p,parameters:{layout:"centered",docs:{description:{component:"Select es un componente dropdown para selección de opciones con soporte completo de teclado y accesibilidad."}}},tags:["autodocs"],argTypes:{options:{description:"Array de opciones disponibles",control:"object"},value:{description:"Valor seleccionado (modo controlado)",control:"text"},defaultValue:{description:"Valor inicial (modo no controlado)",control:"text"},label:{description:"Etiqueta del campo",control:"text"},placeholder:{description:"Texto placeholder",control:"text"},helperText:{description:"Texto de ayuda",control:"text"},errorMessage:{description:"Mensaje de error",control:"text"},error:{description:"Estado de error",control:"boolean"},disabled:{description:"Estado deshabilitado",control:"boolean"},required:{description:"Campo requerido",control:"boolean"},clearable:{description:"Permitir limpiar selección",control:"boolean"},fullWidth:{description:"Ancho completo",control:"boolean"}},decorators:[r=>o.jsx("div",{style:{width:"320px",padding:"20px"},children:o.jsx(r,{})})]},Co=[{value:"option1",label:"Opción 1"},{value:"option2",label:"Opción 2"},{value:"option3",label:"Opción 3"},{value:"option4",label:"Opción 4"},{value:"option5",label:"Opción 5"}],n=[{value:"cl",label:"Chile"},{value:"ar",label:"Argentina"},{value:"pe",label:"Perú"},{value:"co",label:"Colombia"},{value:"mx",label:"México"},{value:"es",label:"España"}],pr=[{value:"active",label:"Activo"},{value:"pending",label:"Pendiente"},{value:"inactive",label:"Inactivo",disabled:!0},{value:"archived",label:"Archivado",disabled:!0}],ur=[{value:"success",label:"Éxito",icon:"✅"},{value:"warning",label:"Advertencia",icon:"⚠️"},{value:"error",label:"Error",icon:"❌"},{value:"info",label:"Información",icon:"ℹ️"}],j={args:{options:Co,placeholder:"Seleccionar opción..."}},k={args:{options:n,label:"País",placeholder:"Seleccionar país..."}},O={args:{options:n,label:"País de residencia",placeholder:"Seleccionar país...",helperText:"Selecciona el país donde resides actualmente"}},E={args:{options:n,label:"País",placeholder:"Seleccionar país...",required:!0}},q={args:{options:n,label:"País",defaultValue:"cl"}},V={args:{options:n,label:"País",defaultValue:"cl",clearable:!0}},C={args:{options:pr,label:"Estado",placeholder:"Seleccionar estado...",helperText:"Algunas opciones no están disponibles"}},I={args:{options:ur,label:"Tipo de mensaje",placeholder:"Seleccionar tipo..."}},D={args:{options:n,label:"País",placeholder:"Seleccionar país...",error:!0,errorMessage:"Este campo es requerido"}},T={args:{options:n,label:"País",defaultValue:"cl",disabled:!0}},P={args:{options:n,label:"País",placeholder:"Seleccionar país...",disabled:!0}},L={render:()=>{const[r,d]=l.useState("cl");return o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:[o.jsx(p,{options:n,label:"País",value:r,onChange:d}),o.jsxs("p",{style:{margin:0,fontSize:"14px",color:"#666"},children:["Valor seleccionado: ",o.jsx("strong",{children:r||"ninguno"})]}),o.jsxs("div",{style:{display:"flex",gap:"8px"},children:[o.jsx("button",{onClick:()=>d("ar"),children:"Argentina"}),o.jsx("button",{onClick:()=>d("mx"),children:"México"}),o.jsx("button",{onClick:()=>d(""),children:"Limpiar"})]})]})}},W={args:{options:Array.from({length:20},(r,d)=>({value:`option${d+1}`,label:`Opción ${d+1}`})),label:"Seleccionar",placeholder:"Elegir una opción..."}},N={args:{options:Co,label:"Opción",placeholder:"Seleccionar...",fullWidth:!1},decorators:[r=>o.jsx("div",{style:{width:"500px",padding:"20px",background:"#f5f5f5"},children:o.jsx(r,{})})]},M={render:()=>o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"24px",width:"100%"},children:[o.jsx(p,{options:n,label:"Normal",placeholder:"Seleccionar..."}),o.jsx(p,{options:n,label:"Con valor",defaultValue:"cl"}),o.jsx(p,{options:n,label:"Requerido",placeholder:"Seleccionar...",required:!0}),o.jsx(p,{options:n,label:"Con error",placeholder:"Seleccionar...",error:!0,errorMessage:"Este campo es requerido"}),o.jsx(p,{options:n,label:"Deshabilitado",defaultValue:"cl",disabled:!0}),o.jsx(p,{options:n,label:"Clearable",defaultValue:"cl",clearable:!0})]}),decorators:[r=>o.jsx("div",{style:{width:"400px",padding:"20px"},children:o.jsx(r,{})})]},A={args:{options:n,label:"País",placeholder:"Seleccionar país...",helperText:"Selecciona tu país de origen",error:!1,disabled:!1,required:!1,clearable:!1,fullWidth:!0}};var ae,se,te,le,ne;j.parameters={...j.parameters,docs:{...(ae=j.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  args: {
    options: defaultOptions,
    placeholder: 'Seleccionar opción...'
  }
}`,...(te=(se=j.parameters)==null?void 0:se.docs)==null?void 0:te.source},description:{story:"Estado por defecto del Select",...(ne=(le=j.parameters)==null?void 0:le.docs)==null?void 0:ne.description}}};var ie,ce,de,pe,ue;k.parameters={...k.parameters,docs:{...(ie=k.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  args: {
    options: countryOptions,
    label: 'País',
    placeholder: 'Seleccionar país...'
  }
}`,...(de=(ce=k.parameters)==null?void 0:ce.docs)==null?void 0:de.source},description:{story:"Select con etiqueta",...(ue=(pe=k.parameters)==null?void 0:pe.docs)==null?void 0:ue.description}}};var me,be,he,fe,ge;O.parameters={...O.parameters,docs:{...(me=O.parameters)==null?void 0:me.docs,source:{originalSource:`{
  args: {
    options: countryOptions,
    label: 'País de residencia',
    placeholder: 'Seleccionar país...',
    helperText: 'Selecciona el país donde resides actualmente'
  }
}`,...(he=(be=O.parameters)==null?void 0:be.docs)==null?void 0:he.source},description:{story:"Select con texto de ayuda",...(ge=(fe=O.parameters)==null?void 0:fe.docs)==null?void 0:ge.description}}};var xe,_e,ve,Se,ye;E.parameters={...E.parameters,docs:{...(xe=E.parameters)==null?void 0:xe.docs,source:{originalSource:`{
  args: {
    options: countryOptions,
    label: 'País',
    placeholder: 'Seleccionar país...',
    required: true
  }
}`,...(ve=(_e=E.parameters)==null?void 0:_e.docs)==null?void 0:ve.source},description:{story:"Select requerido",...(ye=(Se=E.parameters)==null?void 0:Se.docs)==null?void 0:ye.description}}};var we,je,ke,Oe,Ee;q.parameters={...q.parameters,docs:{...(we=q.parameters)==null?void 0:we.docs,source:{originalSource:`{
  args: {
    options: countryOptions,
    label: 'País',
    defaultValue: 'cl'
  }
}`,...(ke=(je=q.parameters)==null?void 0:je.docs)==null?void 0:ke.source},description:{story:"Select con valor preseleccionado",...(Ee=(Oe=q.parameters)==null?void 0:Oe.docs)==null?void 0:Ee.description}}};var qe,Ve,Ce,Ie,De;V.parameters={...V.parameters,docs:{...(qe=V.parameters)==null?void 0:qe.docs,source:{originalSource:`{
  args: {
    options: countryOptions,
    label: 'País',
    defaultValue: 'cl',
    clearable: true
  }
}`,...(Ce=(Ve=V.parameters)==null?void 0:Ve.docs)==null?void 0:Ce.source},description:{story:"Select con opción para limpiar",...(De=(Ie=V.parameters)==null?void 0:Ie.docs)==null?void 0:De.description}}};var Te,Pe,Le,We,Ne;C.parameters={...C.parameters,docs:{...(Te=C.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  args: {
    options: optionsWithDisabled,
    label: 'Estado',
    placeholder: 'Seleccionar estado...',
    helperText: 'Algunas opciones no están disponibles'
  }
}`,...(Le=(Pe=C.parameters)==null?void 0:Pe.docs)==null?void 0:Le.source},description:{story:"Select con opciones deshabilitadas",...(Ne=(We=C.parameters)==null?void 0:We.docs)==null?void 0:Ne.description}}};var Me,Ae,Re,Be,Fe;I.parameters={...I.parameters,docs:{...(Me=I.parameters)==null?void 0:Me.docs,source:{originalSource:`{
  args: {
    options: optionsWithIcons,
    label: 'Tipo de mensaje',
    placeholder: 'Seleccionar tipo...'
  }
}`,...(Re=(Ae=I.parameters)==null?void 0:Ae.docs)==null?void 0:Re.source},description:{story:"Select con iconos en las opciones",...(Fe=(Be=I.parameters)==null?void 0:Be.docs)==null?void 0:Fe.description}}};var $e,ze,He,Ue,Ke;D.parameters={...D.parameters,docs:{...($e=D.parameters)==null?void 0:$e.docs,source:{originalSource:`{
  args: {
    options: countryOptions,
    label: 'País',
    placeholder: 'Seleccionar país...',
    error: true,
    errorMessage: 'Este campo es requerido'
  }
}`,...(He=(ze=D.parameters)==null?void 0:ze.docs)==null?void 0:He.source},description:{story:"Select en estado de error",...(Ke=(Ue=D.parameters)==null?void 0:Ue.docs)==null?void 0:Ke.description}}};var Ge,Je,Ze,Xe,Ye;T.parameters={...T.parameters,docs:{...(Ge=T.parameters)==null?void 0:Ge.docs,source:{originalSource:`{
  args: {
    options: countryOptions,
    label: 'País',
    defaultValue: 'cl',
    disabled: true
  }
}`,...(Ze=(Je=T.parameters)==null?void 0:Je.docs)==null?void 0:Ze.source},description:{story:"Select deshabilitado con valor",...(Ye=(Xe=T.parameters)==null?void 0:Xe.docs)==null?void 0:Ye.description}}};var Qe,eo,oo,ro,ao;P.parameters={...P.parameters,docs:{...(Qe=P.parameters)==null?void 0:Qe.docs,source:{originalSource:`{
  args: {
    options: countryOptions,
    label: 'País',
    placeholder: 'Seleccionar país...',
    disabled: true
  }
}`,...(oo=(eo=P.parameters)==null?void 0:eo.docs)==null?void 0:oo.source},description:{story:"Select deshabilitado sin valor",...(ao=(ro=P.parameters)==null?void 0:ro.docs)==null?void 0:ao.description}}};var so,to,lo,no,io;L.parameters={...L.parameters,docs:{...(so=L.parameters)==null?void 0:so.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState<string | number>('cl');
    return <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    }}>
        <Select options={countryOptions} label="País" value={value} onChange={setValue} />
        <p style={{
        margin: 0,
        fontSize: '14px',
        color: '#666'
      }}>
          Valor seleccionado: <strong>{value || 'ninguno'}</strong>
        </p>
        <div style={{
        display: 'flex',
        gap: '8px'
      }}>
          <button onClick={() => setValue('ar')}>Argentina</button>
          <button onClick={() => setValue('mx')}>México</button>
          <button onClick={() => setValue('')}>Limpiar</button>
        </div>
      </div>;
  }
}`,...(lo=(to=L.parameters)==null?void 0:to.docs)==null?void 0:lo.source},description:{story:"Select controlado con estado externo",...(io=(no=L.parameters)==null?void 0:no.docs)==null?void 0:io.description}}};var co,po,uo,mo,bo;W.parameters={...W.parameters,docs:{...(co=W.parameters)==null?void 0:co.docs,source:{originalSource:`{
  args: {
    options: Array.from({
      length: 20
    }, (_, i) => ({
      value: \`option\${i + 1}\`,
      label: \`Opción \${i + 1}\`
    })),
    label: 'Seleccionar',
    placeholder: 'Elegir una opción...'
  }
}`,...(uo=(po=W.parameters)==null?void 0:po.docs)==null?void 0:uo.source},description:{story:"Select con muchas opciones (scroll)",...(bo=(mo=W.parameters)==null?void 0:mo.docs)==null?void 0:bo.description}}};var ho,fo,go,xo,_o;N.parameters={...N.parameters,docs:{...(ho=N.parameters)==null?void 0:ho.docs,source:{originalSource:`{
  args: {
    options: defaultOptions,
    label: 'Opción',
    placeholder: 'Seleccionar...',
    fullWidth: false
  },
  decorators: [Story => <div style={{
    width: '500px',
    padding: '20px',
    background: '#f5f5f5'
  }}>
        <Story />
      </div>]
}`,...(go=(fo=N.parameters)==null?void 0:fo.docs)==null?void 0:go.source},description:{story:"Select sin ancho completo",...(_o=(xo=N.parameters)==null?void 0:xo.docs)==null?void 0:_o.description}}};var vo,So,yo,wo,jo;M.parameters={...M.parameters,docs:{...(vo=M.parameters)==null?void 0:vo.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    width: '100%'
  }}>
      <Select options={countryOptions} label="Normal" placeholder="Seleccionar..." />
      <Select options={countryOptions} label="Con valor" defaultValue="cl" />
      <Select options={countryOptions} label="Requerido" placeholder="Seleccionar..." required />
      <Select options={countryOptions} label="Con error" placeholder="Seleccionar..." error errorMessage="Este campo es requerido" />
      <Select options={countryOptions} label="Deshabilitado" defaultValue="cl" disabled />
      <Select options={countryOptions} label="Clearable" defaultValue="cl" clearable />
    </div>,
  decorators: [Story => <div style={{
    width: '400px',
    padding: '20px'
  }}>
        <Story />
      </div>]
}`,...(yo=(So=M.parameters)==null?void 0:So.docs)==null?void 0:yo.source},description:{story:"Comparación de todos los estados",...(jo=(wo=M.parameters)==null?void 0:wo.docs)==null?void 0:jo.description}}};var ko,Oo,Eo,qo,Vo;A.parameters={...A.parameters,docs:{...(ko=A.parameters)==null?void 0:ko.docs,source:{originalSource:`{
  args: {
    options: countryOptions,
    label: 'País',
    placeholder: 'Seleccionar país...',
    helperText: 'Selecciona tu país de origen',
    error: false,
    disabled: false,
    required: false,
    clearable: false,
    fullWidth: true
  }
}`,...(Eo=(Oo=A.parameters)==null?void 0:Oo.docs)==null?void 0:Eo.source},description:{story:"Playground interactivo",...(Vo=(qo=A.parameters)==null?void 0:qo.docs)==null?void 0:Vo.description}}};const xr=["Default","WithLabel","WithHelperText","Required","WithDefaultValue","Clearable","WithDisabledOptions","WithIcons","Error","Disabled","DisabledEmpty","Controlled","ManyOptions","NotFullWidth","AllStates","Playground"];export{M as AllStates,V as Clearable,L as Controlled,j as Default,T as Disabled,P as DisabledEmpty,D as Error,W as ManyOptions,N as NotFullWidth,A as Playground,E as Required,q as WithDefaultValue,C as WithDisabledOptions,O as WithHelperText,I as WithIcons,k as WithLabel,xr as __namedExportsOrder,gr as default};
