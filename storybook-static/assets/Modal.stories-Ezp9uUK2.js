import{j as e}from"./jsx-runtime-CDt2p4po.js";import{r as s}from"./index-GiUgBvb1.js";import{r as uo}from"./index-C8NrMXaH.js";import{c as R}from"./cn-vT02P6BW.js";import{B as r}from"./Button-DqLdSrYn.js";import{I as L}from"./Input-CFtCkR3M.js";const mo='a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';function ho(n,o){s.useEffect(()=>{if(!o||!n.current)return;const t=n.current,a=t.querySelectorAll(mo);if(a.length===0)return;const l=a[0],i=a[a.length-1],p=document.activeElement;l==null||l.focus();const f=h=>{h.key==="Tab"&&(h.shiftKey&&document.activeElement===l?(h.preventDefault(),i==null||i.focus()):!h.shiftKey&&document.activeElement===i&&(h.preventDefault(),l==null||l.focus()))};return t.addEventListener("keydown",f),()=>{var h;t.removeEventListener("keydown",f),(h=p==null?void 0:p.focus)==null||h.call(p)}},[n,o])}function fo(n){s.useEffect(()=>{if(!n)return;const o=document.body.style.overflow,t=document.body.style.paddingRight,a=window.innerWidth-document.documentElement.clientWidth;return document.body.style.overflow="hidden",a>0&&(document.body.style.paddingRight=`${a}px`),()=>{document.body.style.overflow=o,document.body.style.paddingRight=t}},[n])}function go(n,o,t=!0){const a=s.useCallback(o,[o]);s.useEffect(()=>{if(!t)return;const l=i=>{const p=i.target;!n.current||n.current.contains(p)||a()};return document.addEventListener("mousedown",l),document.addEventListener("touchstart",l),()=>{document.removeEventListener("mousedown",l),document.removeEventListener("touchstart",l)}},[n,a,t])}const xo="Modal-module__overlay___dd9h1",yo="Modal-module__fadeIn___8-yx3",Co="Modal-module__modal___aD7aP",Mo="Modal-module__scaleIn___Fwl03",Bo="Modal-module__sm___K5k3W",jo="Modal-module__md___gvyR7",Oo="Modal-module__lg___BgB1a",vo="Modal-module__xl___MR-68",_o="Modal-module__full___z-yai",bo="Modal-module__header___ILG9i",So="Modal-module__title___A5OeE",ko="Modal-module__closeButton___3LpSf",zo="Modal-module__body___lVhql",wo="Modal-module__footer___rro2w",Eo="Modal-module__align-left___wVZ4S",Fo="Modal-module__align-center___CSw68",Ro="Modal-module__align-right___1sblu",qo="Modal-module__align-space-between___-fvAw",g={overlay:xo,fadeIn:yo,modal:Co,scaleIn:Mo,sm:Bo,md:jo,lg:Oo,xl:vo,full:_o,header:bo,title:So,closeButton:ko,body:zo,footer:wo,"align-left":"Modal-module__align-left___wVZ4S",alignLeft:Eo,"align-center":"Modal-module__align-center___CSw68",alignCenter:Fo,"align-right":"Modal-module__align-right___1sblu",alignRight:Ro,"align-space-between":"Modal-module__align-space-between___-fvAw",alignSpaceBetween:qo},so=s.createContext(null);function Ao(){const n=s.useContext(so);if(!n)throw new Error("Modal compound components must be used within Modal");return n}const d=s.forwardRef(function({open:o,onOpenChange:t,size:a="md",closeOnEsc:l=!0,closeOnOverlayClick:i=!0,preventScroll:p=!0,children:f,className:h},lo){const io=s.useRef(null),q=lo||io,T=s.useId(),A=()=>t(!1);if(ho(q,o),fo(o&&p),go(q,A,o&&i),s.useEffect(()=>{if(!o||!l)return;const H=po=>{po.key==="Escape"&&A()};return document.addEventListener("keydown",H),()=>document.removeEventListener("keydown",H)},[o,l]),!o)return null;const co=e.jsx("div",{className:g.overlay,"data-testid":"modal-overlay",children:e.jsx("div",{ref:q,role:"dialog","aria-modal":"true","aria-labelledby":T,className:R(g.modal,g[a],h),"data-testid":"modal",children:e.jsx(so.Provider,{value:{onClose:A,titleId:T},children:f})})});return uo.createPortal(co,document.body)}),u=s.forwardRef(function({children:o,closeButton:t=!0,className:a},l){const{onClose:i,titleId:p}=Ao();return e.jsxs("div",{ref:l,className:R(g.header,a),children:[e.jsx("h2",{id:p,className:g.title,children:o}),t&&e.jsx("button",{type:"button",onClick:i,className:g.closeButton,"aria-label":"Cerrar modal",children:e.jsx("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:e.jsx("path",{d:"M15 5L5 15M5 5L15 15",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})})]})}),c=s.forwardRef(function({children:o,className:t},a){return e.jsx("div",{ref:a,className:R(g.body,t),children:o})}),m=s.forwardRef(function({children:o,align:t="right",className:a},l){return e.jsx("div",{ref:l,className:R(g.footer,g[`align-${t}`],a),children:o})});d.__docgenInfo={description:`Modal - Componente de diálogo modal con soporte de accesibilidad

@example
\`\`\`tsx
<Modal open={isOpen} onOpenChange={setIsOpen}>
  <ModalHeader>Título</ModalHeader>
  <ModalBody>Contenido</ModalBody>
  <ModalFooter>
    <Button onClick={() => setIsOpen(false)}>Cerrar</Button>
  </ModalFooter>
</Modal>
\`\`\``,methods:[],displayName:"Modal",props:{open:{required:!0,tsType:{name:"boolean"},description:"Estado abierto/cerrado"},onOpenChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(open: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"open"}],return:{name:"void"}}},description:"Callback cuando cambia el estado"},size:{required:!1,tsType:{name:"union",raw:"'sm' | 'md' | 'lg' | 'xl' | 'full'",elements:[{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"},{name:"literal",value:"'full'"}]},description:"Tamaño del modal @default 'md'",defaultValue:{value:"'md'",computed:!1}},closeOnEsc:{required:!1,tsType:{name:"boolean"},description:"Cerrar con tecla Escape @default true",defaultValue:{value:"true",computed:!1}},closeOnOverlayClick:{required:!1,tsType:{name:"boolean"},description:"Cerrar al hacer click en overlay @default true",defaultValue:{value:"true",computed:!1}},preventScroll:{required:!1,tsType:{name:"boolean"},description:"Bloquear scroll del body @default true",defaultValue:{value:"true",computed:!1}},children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Contenido del modal"},className:{required:!1,tsType:{name:"string"},description:"Clases adicionales"}}};u.__docgenInfo={description:"",methods:[],displayName:"ModalHeader",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},closeButton:{required:!1,tsType:{name:"boolean"},description:"Mostrar botón de cerrar @default true",defaultValue:{value:"true",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};c.__docgenInfo={description:"",methods:[],displayName:"ModalBody",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};m.__docgenInfo={description:"",methods:[],displayName:"ModalFooter",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},align:{required:!1,tsType:{name:"union",raw:"'left' | 'center' | 'right' | 'space-between'",elements:[{name:"literal",value:"'left'"},{name:"literal",value:"'center'"},{name:"literal",value:"'right'"},{name:"literal",value:"'space-between'"}]},description:"Alineación del contenido @default 'right'",defaultValue:{value:"'right'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};const Wo={title:"Components/Modal",component:d,parameters:{layout:"centered",docs:{description:{component:"Modal es un componente de diálogo que se renderiza sobre el contenido principal. Soporta focus trap, scroll lock, y cierre con Escape o click en overlay."}}},tags:["autodocs"],argTypes:{size:{control:"select",options:["sm","md","lg","xl","full"],description:"Tamaño del modal"},closeOnEsc:{control:"boolean",description:"Cerrar con tecla Escape"},closeOnOverlayClick:{control:"boolean",description:"Cerrar al hacer click en overlay"},preventScroll:{control:"boolean",description:"Bloquear scroll del body"}}};function x({size:n="md",closeOnEsc:o=!0,closeOnOverlayClick:t=!0,preventScroll:a=!0}){const[l,i]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:()=>i(!0),children:"Abrir Modal"}),e.jsxs(d,{open:l,onOpenChange:i,size:n,closeOnEsc:o,closeOnOverlayClick:t,preventScroll:a,children:[e.jsx(u,{children:"Título del Modal"}),e.jsx(c,{children:e.jsx("p",{children:"Este es el contenido del modal. Puedes agregar cualquier contenido aquí."})}),e.jsxs(m,{children:[e.jsx(r,{variant:"outline",onClick:()=>i(!1),children:"Cancelar"}),e.jsx(r,{onClick:()=>i(!1),children:"Aceptar"})]})]})]})}const y={render:()=>e.jsx(x,{})},C={render:()=>e.jsx(x,{size:"sm"})},M={render:()=>e.jsx(x,{size:"md"})},B={render:()=>e.jsx(x,{size:"lg"})},j={render:()=>e.jsx(x,{size:"xl"})},O={render:()=>e.jsx(x,{size:"full"})},v={render:()=>{const[n,o]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:()=>o(!0),children:"Abrir Formulario"}),e.jsxs(d,{open:n,onOpenChange:o,size:"md",children:[e.jsx(u,{children:"Crear Cuenta"}),e.jsx(c,{children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsx(L,{label:"Nombre",placeholder:"Tu nombre"}),e.jsx(L,{label:"Email",type:"email",placeholder:"tu@email.com"}),e.jsx(L,{label:"Contraseña",type:"password",placeholder:"••••••••"})]})}),e.jsxs(m,{children:[e.jsx(r,{variant:"outline",onClick:()=>o(!1),children:"Cancelar"}),e.jsx(r,{onClick:()=>o(!1),children:"Crear Cuenta"})]})]})]})}},_={render:()=>{const[n,o]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{variant:"outline",color:"error",onClick:()=>o(!0),children:"Eliminar Item"}),e.jsxs(d,{open:n,onOpenChange:o,size:"sm",children:[e.jsx(u,{children:"Confirmar Eliminación"}),e.jsx(c,{children:e.jsx("p",{children:"¿Estás seguro de que deseas eliminar este item? Esta acción no se puede deshacer."})}),e.jsxs(m,{children:[e.jsx(r,{variant:"outline",onClick:()=>o(!1),children:"Cancelar"}),e.jsx(r,{color:"error",onClick:()=>o(!1),children:"Eliminar"})]})]})]})}},b={render:()=>{const[n,o]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:()=>o(!0),children:"Abrir Modal con Scroll"}),e.jsxs(d,{open:n,onOpenChange:o,size:"md",children:[e.jsx(u,{children:"Términos y Condiciones"}),e.jsx(c,{children:Array.from({length:20},(t,a)=>e.jsx("p",{style:{marginBottom:"1rem"},children:"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."},a))}),e.jsxs(m,{children:[e.jsx(r,{variant:"outline",onClick:()=>o(!1),children:"Rechazar"}),e.jsx(r,{onClick:()=>o(!1),children:"Aceptar"})]})]})]})}},S={render:()=>{const[n,o]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:()=>o(!0),children:"Abrir Modal"}),e.jsxs(d,{open:n,onOpenChange:o,children:[e.jsx(u,{closeButton:!1,children:"Sin Botón de Cerrar"}),e.jsx(c,{children:e.jsx("p",{children:"Este modal no tiene botón de cerrar en el header. Usa los botones del footer o presiona Escape."})}),e.jsx(m,{children:e.jsx(r,{onClick:()=>o(!1),children:"Cerrar"})})]})]})}},k={render:()=>{const[n,o]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:()=>o(!0),children:"Abrir Modal Persistente"}),e.jsxs(d,{open:n,onOpenChange:o,closeOnEsc:!1,closeOnOverlayClick:!1,children:[e.jsx(u,{closeButton:!1,children:"Modal Persistente"}),e.jsx(c,{children:e.jsx("p",{children:"Este modal solo se puede cerrar con el botón. No responde a Escape ni click en overlay."})}),e.jsx(m,{children:e.jsx(r,{onClick:()=>o(!1),children:"Entendido"})})]})]})}},z={render:()=>{const[n,o]=s.useState(!1),[t,a]=s.useState(!1),[l,i]=s.useState(!1),[p,f]=s.useState(!1);return e.jsxs("div",{style:{display:"flex",gap:"1rem",flexWrap:"wrap"},children:[e.jsx(r,{onClick:()=>o(!0),children:"Align Left"}),e.jsx(r,{onClick:()=>a(!0),children:"Align Center"}),e.jsx(r,{onClick:()=>i(!0),children:"Align Right"}),e.jsx(r,{onClick:()=>f(!0),children:"Space Between"}),e.jsxs(d,{open:n,onOpenChange:o,size:"sm",children:[e.jsx(u,{children:"Footer Izquierda"}),e.jsx(c,{children:"Botones alineados a la izquierda."}),e.jsx(m,{align:"left",children:e.jsx(r,{onClick:()=>o(!1),children:"Cerrar"})})]}),e.jsxs(d,{open:t,onOpenChange:a,size:"sm",children:[e.jsx(u,{children:"Footer Centro"}),e.jsx(c,{children:"Botones centrados."}),e.jsx(m,{align:"center",children:e.jsx(r,{onClick:()=>a(!1),children:"Cerrar"})})]}),e.jsxs(d,{open:l,onOpenChange:i,size:"sm",children:[e.jsx(u,{children:"Footer Derecha"}),e.jsx(c,{children:"Botones alineados a la derecha (default)."}),e.jsx(m,{align:"right",children:e.jsx(r,{onClick:()=>i(!1),children:"Cerrar"})})]}),e.jsxs(d,{open:p,onOpenChange:f,size:"sm",children:[e.jsx(u,{children:"Footer Space Between"}),e.jsx(c,{children:"Botones distribuidos."}),e.jsxs(m,{align:"space-between",children:[e.jsx(r,{variant:"outline",onClick:()=>f(!1),children:"Cancelar"}),e.jsx(r,{onClick:()=>f(!1),children:"Aceptar"})]})]})]})}},w={render:()=>{const[n,o]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:()=>o(!0),children:"Abrir Modal Simple"}),e.jsx(d,{open:n,onOpenChange:o,size:"sm",children:e.jsx(c,{children:e.jsxs("div",{style:{textAlign:"center",padding:"1rem"},children:[e.jsx("p",{style:{fontSize:"1.25rem",marginBottom:"1rem"},children:"✅ Operación exitosa"}),e.jsx(r,{onClick:()=>o(!1),children:"Continuar"})]})})})]})}},E={render:n=>{const[o,t]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:()=>t(!0),children:"Abrir Modal"}),e.jsxs(d,{open:o,onOpenChange:t,size:n.size,closeOnEsc:n.closeOnEsc,closeOnOverlayClick:n.closeOnOverlayClick,preventScroll:n.preventScroll,children:[e.jsx(u,{children:"Playground Modal"}),e.jsx(c,{children:e.jsx("p",{children:"Usa los controles de Storybook para modificar las propiedades del modal."})}),e.jsxs(m,{children:[e.jsx(r,{variant:"outline",onClick:()=>t(!1),children:"Cancelar"}),e.jsx(r,{onClick:()=>t(!1),children:"Aceptar"})]})]})]})},args:{size:"md",closeOnEsc:!0,closeOnOverlayClick:!0,preventScroll:!0}},F={render:()=>{const[n,o]=s.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:()=>o(!0),children:"Abrir Modal con Tipografía"}),e.jsxs(d,{open:n,onOpenChange:o,size:"lg",children:[e.jsx(u,{children:e.jsx("h1",{style:{margin:0,fontSize:"2rem",fontWeight:700},children:"Heading 1 (2rem)"})}),e.jsx(c,{children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1.5rem"},children:[e.jsxs("div",{children:[e.jsx("h2",{style:{fontSize:"1.5rem",fontWeight:600,marginBottom:"0.5rem"},children:"Heading 2 (1.5rem)"}),e.jsx("p",{style:{fontSize:"1rem",lineHeight:1.6,margin:0},children:"This is body text (1rem). It provides the main content of the modal."})]}),e.jsxs("div",{children:[e.jsx("h3",{style:{fontSize:"1.25rem",fontWeight:500,marginBottom:"0.5rem"},children:"Heading 3 (1.25rem)"}),e.jsx("p",{style:{fontSize:"0.875rem",color:"var(--color-muted)",margin:0},children:"This is small text (0.875rem) - secondary information."})]}),e.jsxs("div",{children:[e.jsx("p",{style:{fontSize:"0.75rem",fontWeight:600,textTransform:"uppercase",marginBottom:"0.5rem"},children:"Label (0.75rem)"}),e.jsx("p",{style:{fontSize:"1rem",margin:0},children:"Body text (1rem) with label above."})]}),e.jsxs("div",{style:{backgroundColor:"var(--color-muted)",padding:"1rem",borderRadius:"0.375rem"},children:[e.jsx("p",{style:{fontSize:"0.875rem",fontWeight:600,marginBottom:"0.5rem"},children:"Subheading (0.875rem, 600)"}),e.jsx("p",{style:{fontSize:"0.875rem",margin:0},children:"Secondary text (0.875rem) in a highlighted section."})]})]})}),e.jsxs(m,{children:[e.jsx(r,{variant:"outline",onClick:()=>o(!1),children:"Cancelar"}),e.jsx(r,{onClick:()=>o(!1),children:"Aceptar"})]})]})]})}};var N,I,D,W,P;y.parameters={...y.parameters,docs:{...(N=y.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => <ModalDemo />
}`,...(D=(I=y.parameters)==null?void 0:I.docs)==null?void 0:D.source},description:{story:"Modal básico con header, body y footer.",...(P=(W=y.parameters)==null?void 0:W.docs)==null?void 0:P.description}}};var V,U,K,Z,$;C.parameters={...C.parameters,docs:{...(V=C.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => <ModalDemo size="sm" />
}`,...(K=(U=C.parameters)==null?void 0:U.docs)==null?void 0:K.source},description:{story:"Modal pequeño (sm) - ideal para confirmaciones simples.",...($=(Z=C.parameters)==null?void 0:Z.docs)==null?void 0:$.description}}};var G,J,Q,X,Y;M.parameters={...M.parameters,docs:{...(G=M.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => <ModalDemo size="md" />
}`,...(Q=(J=M.parameters)==null?void 0:J.docs)==null?void 0:Q.source},description:{story:"Modal mediano (md) - tamaño por defecto.",...(Y=(X=M.parameters)==null?void 0:X.docs)==null?void 0:Y.description}}};var ee,oe,ne,re,te;B.parameters={...B.parameters,docs:{...(ee=B.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  render: () => <ModalDemo size="lg" />
}`,...(ne=(oe=B.parameters)==null?void 0:oe.docs)==null?void 0:ne.source},description:{story:"Modal grande (lg) - para contenido más extenso.",...(te=(re=B.parameters)==null?void 0:re.docs)==null?void 0:te.description}}};var ae,se,le,ie,de;j.parameters={...j.parameters,docs:{...(ae=j.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  render: () => <ModalDemo size="xl" />
}`,...(le=(se=j.parameters)==null?void 0:se.docs)==null?void 0:le.source},description:{story:"Modal extra grande (xl) - para formularios complejos.",...(de=(ie=j.parameters)==null?void 0:ie.docs)==null?void 0:de.description}}};var ce,pe,ue,me,he;O.parameters={...O.parameters,docs:{...(ce=O.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  render: () => <ModalDemo size="full" />
}`,...(ue=(pe=O.parameters)==null?void 0:pe.docs)==null?void 0:ue.source},description:{story:"Modal de pantalla completa.",...(he=(me=O.parameters)==null?void 0:me.docs)==null?void 0:he.description}}};var fe,ge,xe,ye,Ce;v.parameters={...v.parameters,docs:{...(fe=v.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  render: () => {
    const [open, setOpen] = useState(false);
    return <>
        <Button onClick={() => setOpen(true)}>Abrir Formulario</Button>
        <Modal open={open} onOpenChange={setOpen} size="md">
          <ModalHeader>Crear Cuenta</ModalHeader>
          <ModalBody>
            <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
              <Input label="Nombre" placeholder="Tu nombre" />
              <Input label="Email" type="email" placeholder="tu@email.com" />
              <Input label="Contraseña" type="password" placeholder="••••••••" />
            </div>
          </ModalBody>
          <ModalFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={() => setOpen(false)}>Crear Cuenta</Button>
          </ModalFooter>
        </Modal>
      </>;
  }
}`,...(xe=(ge=v.parameters)==null?void 0:ge.docs)==null?void 0:xe.source},description:{story:"Modal con formulario.",...(Ce=(ye=v.parameters)==null?void 0:ye.docs)==null?void 0:Ce.description}}};var Me,Be,je,Oe,ve;_.parameters={..._.parameters,docs:{...(Me=_.parameters)==null?void 0:Me.docs,source:{originalSource:`{
  render: () => {
    const [open, setOpen] = useState(false);
    return <>
        <Button variant="outline" color="error" onClick={() => setOpen(true)}>
          Eliminar Item
        </Button>
        <Modal open={open} onOpenChange={setOpen} size="sm">
          <ModalHeader>Confirmar Eliminación</ModalHeader>
          <ModalBody>
            <p>¿Estás seguro de que deseas eliminar este item? Esta acción no se puede deshacer.</p>
          </ModalBody>
          <ModalFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button color="error" onClick={() => setOpen(false)}>
              Eliminar
            </Button>
          </ModalFooter>
        </Modal>
      </>;
  }
}`,...(je=(Be=_.parameters)==null?void 0:Be.docs)==null?void 0:je.source},description:{story:"Modal de confirmación.",...(ve=(Oe=_.parameters)==null?void 0:Oe.docs)==null?void 0:ve.description}}};var _e,be,Se,ke,ze;b.parameters={...b.parameters,docs:{...(_e=b.parameters)==null?void 0:_e.docs,source:{originalSource:`{
  render: () => {
    const [open, setOpen] = useState(false);
    return <>
        <Button onClick={() => setOpen(true)}>Abrir Modal con Scroll</Button>
        <Modal open={open} onOpenChange={setOpen} size="md">
          <ModalHeader>Términos y Condiciones</ModalHeader>
          <ModalBody>
            {Array.from({
            length: 20
          }, (_, i) => <p key={i} style={{
            marginBottom: '1rem'
          }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>)}
          </ModalBody>
          <ModalFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Rechazar
            </Button>
            <Button onClick={() => setOpen(false)}>Aceptar</Button>
          </ModalFooter>
        </Modal>
      </>;
  }
}`,...(Se=(be=b.parameters)==null?void 0:be.docs)==null?void 0:Se.source},description:{story:"Modal con contenido largo que hace scroll.",...(ze=(ke=b.parameters)==null?void 0:ke.docs)==null?void 0:ze.description}}};var we,Ee,Fe,Re,qe;S.parameters={...S.parameters,docs:{...(we=S.parameters)==null?void 0:we.docs,source:{originalSource:`{
  render: () => {
    const [open, setOpen] = useState(false);
    return <>
        <Button onClick={() => setOpen(true)}>Abrir Modal</Button>
        <Modal open={open} onOpenChange={setOpen}>
          <ModalHeader closeButton={false}>Sin Botón de Cerrar</ModalHeader>
          <ModalBody>
            <p>Este modal no tiene botón de cerrar en el header. Usa los botones del footer o presiona Escape.</p>
          </ModalBody>
          <ModalFooter>
            <Button onClick={() => setOpen(false)}>Cerrar</Button>
          </ModalFooter>
        </Modal>
      </>;
  }
}`,...(Fe=(Ee=S.parameters)==null?void 0:Ee.docs)==null?void 0:Fe.source},description:{story:"Modal sin botón de cerrar en el header.",...(qe=(Re=S.parameters)==null?void 0:Re.docs)==null?void 0:qe.description}}};var Ae,Le,Te,He,Ne;k.parameters={...k.parameters,docs:{...(Ae=k.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  render: () => {
    const [open, setOpen] = useState(false);
    return <>
        <Button onClick={() => setOpen(true)}>Abrir Modal Persistente</Button>
        <Modal open={open} onOpenChange={setOpen} closeOnEsc={false} closeOnOverlayClick={false}>
          <ModalHeader closeButton={false}>Modal Persistente</ModalHeader>
          <ModalBody>
            <p>Este modal solo se puede cerrar con el botón. No responde a Escape ni click en overlay.</p>
          </ModalBody>
          <ModalFooter>
            <Button onClick={() => setOpen(false)}>Entendido</Button>
          </ModalFooter>
        </Modal>
      </>;
  }
}`,...(Te=(Le=k.parameters)==null?void 0:Le.docs)==null?void 0:Te.source},description:{story:"Modal que no se cierra con Escape ni click en overlay.",...(Ne=(He=k.parameters)==null?void 0:He.docs)==null?void 0:Ne.description}}};var Ie,De,We,Pe,Ve;z.parameters={...z.parameters,docs:{...(Ie=z.parameters)==null?void 0:Ie.docs,source:{originalSource:`{
  render: () => {
    const [openLeft, setOpenLeft] = useState(false);
    const [openCenter, setOpenCenter] = useState(false);
    const [openRight, setOpenRight] = useState(false);
    const [openBetween, setOpenBetween] = useState(false);
    return <div style={{
      display: 'flex',
      gap: '1rem',
      flexWrap: 'wrap'
    }}>
        <Button onClick={() => setOpenLeft(true)}>Align Left</Button>
        <Button onClick={() => setOpenCenter(true)}>Align Center</Button>
        <Button onClick={() => setOpenRight(true)}>Align Right</Button>
        <Button onClick={() => setOpenBetween(true)}>Space Between</Button>

        <Modal open={openLeft} onOpenChange={setOpenLeft} size="sm">
          <ModalHeader>Footer Izquierda</ModalHeader>
          <ModalBody>Botones alineados a la izquierda.</ModalBody>
          <ModalFooter align="left">
            <Button onClick={() => setOpenLeft(false)}>Cerrar</Button>
          </ModalFooter>
        </Modal>

        <Modal open={openCenter} onOpenChange={setOpenCenter} size="sm">
          <ModalHeader>Footer Centro</ModalHeader>
          <ModalBody>Botones centrados.</ModalBody>
          <ModalFooter align="center">
            <Button onClick={() => setOpenCenter(false)}>Cerrar</Button>
          </ModalFooter>
        </Modal>

        <Modal open={openRight} onOpenChange={setOpenRight} size="sm">
          <ModalHeader>Footer Derecha</ModalHeader>
          <ModalBody>Botones alineados a la derecha (default).</ModalBody>
          <ModalFooter align="right">
            <Button onClick={() => setOpenRight(false)}>Cerrar</Button>
          </ModalFooter>
        </Modal>

        <Modal open={openBetween} onOpenChange={setOpenBetween} size="sm">
          <ModalHeader>Footer Space Between</ModalHeader>
          <ModalBody>Botones distribuidos.</ModalBody>
          <ModalFooter align="space-between">
            <Button variant="outline" onClick={() => setOpenBetween(false)}>
              Cancelar
            </Button>
            <Button onClick={() => setOpenBetween(false)}>Aceptar</Button>
          </ModalFooter>
        </Modal>
      </div>;
  }
}`,...(We=(De=z.parameters)==null?void 0:De.docs)==null?void 0:We.source},description:{story:"Modal con diferentes alineaciones de footer.",...(Ve=(Pe=z.parameters)==null?void 0:Pe.docs)==null?void 0:Ve.description}}};var Ue,Ke,Ze,$e,Ge;w.parameters={...w.parameters,docs:{...(Ue=w.parameters)==null?void 0:Ue.docs,source:{originalSource:`{
  render: () => {
    const [open, setOpen] = useState(false);
    return <>
        <Button onClick={() => setOpen(true)}>Abrir Modal Simple</Button>
        <Modal open={open} onOpenChange={setOpen} size="sm">
          <ModalBody>
            <div style={{
            textAlign: 'center',
            padding: '1rem'
          }}>
              <p style={{
              fontSize: '1.25rem',
              marginBottom: '1rem'
            }}>✅ Operación exitosa</p>
              <Button onClick={() => setOpen(false)}>Continuar</Button>
            </div>
          </ModalBody>
        </Modal>
      </>;
  }
}`,...(Ze=(Ke=w.parameters)==null?void 0:Ke.docs)==null?void 0:Ze.source},description:{story:"Modal solo con body (sin header ni footer).",...(Ge=($e=w.parameters)==null?void 0:$e.docs)==null?void 0:Ge.description}}};var Je,Qe,Xe,Ye,eo;E.parameters={...E.parameters,docs:{...(Je=E.parameters)==null?void 0:Je.docs,source:{originalSource:`{
  render: args => {
    const [open, setOpen] = useState(false);
    return <>
        <Button onClick={() => setOpen(true)}>Abrir Modal</Button>
        <Modal open={open} onOpenChange={setOpen} size={args.size} closeOnEsc={args.closeOnEsc} closeOnOverlayClick={args.closeOnOverlayClick} preventScroll={args.preventScroll}>
          <ModalHeader>Playground Modal</ModalHeader>
          <ModalBody>
            <p>Usa los controles de Storybook para modificar las propiedades del modal.</p>
          </ModalBody>
          <ModalFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={() => setOpen(false)}>Aceptar</Button>
          </ModalFooter>
        </Modal>
      </>;
  },
  args: {
    size: 'md',
    closeOnEsc: true,
    closeOnOverlayClick: true,
    preventScroll: true
  }
}`,...(Xe=(Qe=E.parameters)==null?void 0:Qe.docs)==null?void 0:Xe.source},description:{story:"Playground para probar todas las opciones.",...(eo=(Ye=E.parameters)==null?void 0:Ye.docs)==null?void 0:eo.description}}};var oo,no,ro,to,ao;F.parameters={...F.parameters,docs:{...(oo=F.parameters)==null?void 0:oo.docs,source:{originalSource:`{
  render: () => {
    const [open, setOpen] = useState(false);
    return <>
        <Button onClick={() => setOpen(true)}>Abrir Modal con Tipografía</Button>
        <Modal open={open} onOpenChange={setOpen} size="lg">
          <ModalHeader>
            <h1 style={{
            margin: 0,
            fontSize: '2rem',
            fontWeight: 700
          }}>Heading 1 (2rem)</h1>
          </ModalHeader>
          <ModalBody>
            <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem'
          }}>
              <div>
                <h2 style={{
                fontSize: '1.5rem',
                fontWeight: 600,
                marginBottom: '0.5rem'
              }}>
                  Heading 2 (1.5rem)
                </h2>
                <p style={{
                fontSize: '1rem',
                lineHeight: 1.6,
                margin: 0
              }}>
                  This is body text (1rem). It provides the main content of the modal.
                </p>
              </div>

              <div>
                <h3 style={{
                fontSize: '1.25rem',
                fontWeight: 500,
                marginBottom: '0.5rem'
              }}>
                  Heading 3 (1.25rem)
                </h3>
                <p style={{
                fontSize: '0.875rem',
                color: 'var(--color-muted)',
                margin: 0
              }}>
                  This is small text (0.875rem) - secondary information.
                </p>
              </div>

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
                fontSize: '1rem',
                margin: 0
              }}>
                  Body text (1rem) with label above.
                </p>
              </div>

              <div style={{
              backgroundColor: 'var(--color-muted)',
              padding: '1rem',
              borderRadius: '0.375rem'
            }}>
                <p style={{
                fontSize: '0.875rem',
                fontWeight: 600,
                marginBottom: '0.5rem'
              }}>
                  Subheading (0.875rem, 600)
                </p>
                <p style={{
                fontSize: '0.875rem',
                margin: 0
              }}>
                  Secondary text (0.875rem) in a highlighted section.
                </p>
              </div>
            </div>
          </ModalBody>
          <ModalFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={() => setOpen(false)}>Aceptar</Button>
          </ModalFooter>
        </Modal>
      </>;
  }
}`,...(ro=(no=F.parameters)==null?void 0:no.docs)==null?void 0:ro.source},description:{story:"Modal con diferentes variaciones de tipografía.",...(ao=(to=F.parameters)==null?void 0:to.docs)==null?void 0:ao.description}}};const Po=["Default","SizeSmall","SizeMedium","SizeLarge","SizeExtraLarge","SizeFull","WithForm","ConfirmationDialog","LongContent","NoCloseButton","PersistentModal","FooterAlignments","BodyOnly","Playground","TypographyVariations"];export{w as BodyOnly,_ as ConfirmationDialog,y as Default,z as FooterAlignments,b as LongContent,S as NoCloseButton,k as PersistentModal,E as Playground,j as SizeExtraLarge,O as SizeFull,B as SizeLarge,M as SizeMedium,C as SizeSmall,F as TypographyVariations,v as WithForm,Po as __namedExportsOrder,Wo as default};
