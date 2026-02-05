import{j as e}from"./jsx-runtime-CDt2p4po.js";import{r as W}from"./index-GiUgBvb1.js";import{c as q}from"./cn-vT02P6BW.js";const gr="Typography-module__heading___V2-XT",xr="Typography-module__heading--xs___izJIn",hr="Typography-module__heading--sm___-5H-a",vr="Typography-module__heading--md___MpNp4",yr="Typography-module__heading--lg___L379h",fr="Typography-module__heading--xl___WXAyl",br="Typography-module__heading--2xl___y6u7-",Tr="Typography-module__heading--3xl___uHx0K",zr="Typography-module__text___qid9f",_r="Typography-module__text--xs___hqSbG",jr="Typography-module__text--sm___qa45X",Sr="Typography-module__text--base___vimzG",Hr="Typography-module__text--lg___x25ZO",wr="Typography-module__text--xl___Z-8x3",Cr="Typography-module__label___-CGg4",Rr="Typography-module__required___-mkeB",Lr="Typography-module__weight--normal___gXl0f",Dr="Typography-module__weight--medium___YVH-N",kr="Typography-module__weight--semibold___iCP33",Ur="Typography-module__weight--bold___xeeBH",Wr="Typography-module__color--default___7UHZ6",qr="Typography-module__color--muted___HxWWw",Br="Typography-module__color--primary___9G-fF",Mr="Typography-module__color--secondary___SnHmJ",Nr="Typography-module__align--left___TvfW0",Fr="Typography-module__align--center___FxDI9",Er="Typography-module__align--right___bnekm",a={heading:gr,"heading--xs":"Typography-module__heading--xs___izJIn",headingXs:xr,"heading--sm":"Typography-module__heading--sm___-5H-a",headingSm:hr,"heading--md":"Typography-module__heading--md___MpNp4",headingMd:vr,"heading--lg":"Typography-module__heading--lg___L379h",headingLg:yr,"heading--xl":"Typography-module__heading--xl___WXAyl",headingXl:fr,"heading--2xl":"Typography-module__heading--2xl___y6u7-",heading2Xl:br,"heading--3xl":"Typography-module__heading--3xl___uHx0K",heading3Xl:Tr,text:zr,"text--xs":"Typography-module__text--xs___hqSbG",textXs:_r,"text--sm":"Typography-module__text--sm___qa45X",textSm:jr,"text--base":"Typography-module__text--base___vimzG",textBase:Sr,"text--lg":"Typography-module__text--lg___x25ZO",textLg:Hr,"text--xl":"Typography-module__text--xl___Z-8x3",textXl:wr,label:Cr,required:Rr,"weight--normal":"Typography-module__weight--normal___gXl0f",weightNormal:Lr,"weight--medium":"Typography-module__weight--medium___YVH-N",weightMedium:Dr,"weight--semibold":"Typography-module__weight--semibold___iCP33",weightSemibold:kr,"weight--bold":"Typography-module__weight--bold___xeeBH",weightBold:Ur,"color--default":"Typography-module__color--default___7UHZ6",colorDefault:Wr,"color--muted":"Typography-module__color--muted___HxWWw",colorMuted:qr,"color--primary":"Typography-module__color--primary___9G-fF",colorPrimary:Br,"color--secondary":"Typography-module__color--secondary___SnHmJ",colorSecondary:Mr,"align--left":"Typography-module__align--left___TvfW0",alignLeft:Nr,"align--center":"Typography-module__align--center___FxDI9",alignCenter:Fr,"align--right":"Typography-module__align--right___bnekm",alignRight:Er},i=W.forwardRef(({children:l,level:o,size:s,weight:t="bold",color:n="default",align:L="left",className:D,...k},U)=>{const pr=`h${o}`,ur=s||Xr(o);return e.jsx(pr,{ref:U,className:q(a.heading,a[`heading--${ur}`],a[`weight--${t}`],a[`color--${n}`],a[`align--${L}`],D),...k,children:l})});i.displayName="Heading";function Xr(l){return{1:"3xl",2:"2xl",3:"xl",4:"lg",5:"md",6:"sm"}[l]||"md"}const r=W.forwardRef(({children:l,size:o="base",weight:s="normal",color:t="default",align:n="left",as:L="p",className:D,...k},U)=>e.jsx(L,{ref:U,className:q(a.text,a[`text--${o}`],a[`weight--${s}`],a[`color--${t}`],a[`align--${n}`],D),...k,children:l}));r.displayName="Text";const d=W.forwardRef(({children:l,required:o=!1,className:s,...t},n)=>e.jsxs("label",{ref:n,className:q(a.label,s),...t,children:[l,o&&e.jsx("span",{className:a.required,children:"*"})]}));d.displayName="Label";i.__docgenInfo={description:"Heading - Componente para títulos con semántica correcta",methods:[],displayName:"Heading",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Contenido del heading"},level:{required:!0,tsType:{name:"union",raw:"1 | 2 | 3 | 4 | 5 | 6",elements:[{name:"literal",value:"1"},{name:"literal",value:"2"},{name:"literal",value:"3"},{name:"literal",value:"4"},{name:"literal",value:"5"},{name:"literal",value:"6"}]},description:"Nivel semántico (h1-h6)"},size:{required:!1,tsType:{name:"union",raw:"'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"},{name:"literal",value:"'2xl'"},{name:"literal",value:"'3xl'"}]},description:"Tamaño visual (puede diferir del nivel)"},weight:{required:!1,tsType:{name:"union",raw:"'normal' | 'medium' | 'semibold' | 'bold'",elements:[{name:"literal",value:"'normal'"},{name:"literal",value:"'medium'"},{name:"literal",value:"'semibold'"},{name:"literal",value:"'bold'"}]},description:"Peso de fuente @default 'bold'",defaultValue:{value:"'bold'",computed:!1}},color:{required:!1,tsType:{name:"union",raw:"'default' | 'muted' | 'primary' | 'secondary'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'muted'"},{name:"literal",value:"'primary'"},{name:"literal",value:"'secondary'"}]},description:"Color del texto @default 'default'",defaultValue:{value:"'default'",computed:!1}},align:{required:!1,tsType:{name:"union",raw:"'left' | 'center' | 'right'",elements:[{name:"literal",value:"'left'"},{name:"literal",value:"'center'"},{name:"literal",value:"'right'"}]},description:"Alineación @default 'left'",defaultValue:{value:"'left'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"Clases adicionales"}}};r.__docgenInfo={description:"Text - Componente para texto de párrafo",methods:[],displayName:"Text",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Contenido del texto"},size:{required:!1,tsType:{name:"union",raw:"'xs' | 'sm' | 'base' | 'lg' | 'xl'",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'sm'"},{name:"literal",value:"'base'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"}]},description:"Tamaño @default 'base'",defaultValue:{value:"'base'",computed:!1}},weight:{required:!1,tsType:{name:"union",raw:"'normal' | 'medium' | 'semibold' | 'bold'",elements:[{name:"literal",value:"'normal'"},{name:"literal",value:"'medium'"},{name:"literal",value:"'semibold'"},{name:"literal",value:"'bold'"}]},description:"Peso @default 'normal'",defaultValue:{value:"'normal'",computed:!1}},color:{required:!1,tsType:{name:"union",raw:"'default' | 'muted' | 'primary' | 'secondary'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'muted'"},{name:"literal",value:"'primary'"},{name:"literal",value:"'secondary'"}]},description:"Color @default 'default'",defaultValue:{value:"'default'",computed:!1}},align:{required:!1,tsType:{name:"union",raw:"'left' | 'center' | 'right'",elements:[{name:"literal",value:"'left'"},{name:"literal",value:"'center'"},{name:"literal",value:"'right'"}]},description:"Alineación @default 'left'",defaultValue:{value:"'left'",computed:!1}},as:{required:!1,tsType:{name:"union",raw:"'p' | 'span' | 'div'",elements:[{name:"literal",value:"'p'"},{name:"literal",value:"'span'"},{name:"literal",value:"'div'"}]},description:"Elemento HTML a renderizar @default 'p'",defaultValue:{value:"'p'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"Clases adicionales"}}};d.__docgenInfo={description:"Label - Componente para etiquetas de formulario",methods:[],displayName:"Label",props:{children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Contenido del label"},required:{required:!1,tsType:{name:"boolean"},description:"Campo requerido",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:"Clases adicionales"}}};const Vr={title:"Components/Typography/Heading",component:i,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{level:{control:"select",options:[1,2,3,4,5,6]},size:{control:"select",options:["xs","sm","md","lg","xl","2xl","3xl"]},weight:{control:"select",options:["normal","medium","semibold","bold"]},color:{control:"select",options:["default","muted","primary","secondary"]},align:{control:"select",options:["left","center","right"]}}},m={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsx(i,{level:1,children:"Heading 1"}),e.jsx(i,{level:2,children:"Heading 2"}),e.jsx(i,{level:3,children:"Heading 3"}),e.jsx(i,{level:4,children:"Heading 4"}),e.jsx(i,{level:5,children:"Heading 5"}),e.jsx(i,{level:6,children:"Heading 6"})]})},c={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem"},children:[e.jsx(i,{level:2,size:"3xl",children:"Size 3xl"}),e.jsx(i,{level:2,size:"2xl",children:"Size 2xl"}),e.jsx(i,{level:2,size:"xl",children:"Size xl"}),e.jsx(i,{level:2,size:"lg",children:"Size lg"}),e.jsx(i,{level:2,size:"md",children:"Size md"}),e.jsx(i,{level:2,size:"sm",children:"Size sm"}),e.jsx(i,{level:2,size:"xs",children:"Size xs"})]})},p={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem"},children:[e.jsx(i,{level:2,weight:"normal",children:"Normal weight"}),e.jsx(i,{level:2,weight:"medium",children:"Medium weight"}),e.jsx(i,{level:2,weight:"semibold",children:"Semibold weight"}),e.jsx(i,{level:2,weight:"bold",children:"Bold weight"})]})},u={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem"},children:[e.jsx(i,{level:2,color:"default",children:"Default color"}),e.jsx(i,{level:2,color:"muted",children:"Muted color"}),e.jsx(i,{level:2,color:"primary",children:"Primary color"}),e.jsx(i,{level:2,color:"secondary",children:"Secondary color"})]})},g={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem",width:"400px"},children:[e.jsx(i,{level:3,align:"left",children:"Left aligned"}),e.jsx(i,{level:3,align:"center",children:"Center aligned"}),e.jsx(i,{level:3,align:"right",children:"Right aligned"})]})},x={args:{level:1,children:"Heading Text",weight:"bold",color:"default",align:"left"}},z={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem"},children:[e.jsx(r,{size:"xl",children:"Text xl - Extra large text"}),e.jsx(r,{size:"lg",children:"Text lg - Large text"}),e.jsx(r,{size:"base",children:"Text base - Base text (default)"}),e.jsx(r,{size:"sm",children:"Text sm - Small text"}),e.jsx(r,{size:"xs",children:"Text xs - Extra small text"})]})},_={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem"},children:[e.jsx(r,{weight:"normal",children:"Normal weight text"}),e.jsx(r,{weight:"medium",children:"Medium weight text"}),e.jsx(r,{weight:"semibold",children:"Semibold weight text"}),e.jsx(r,{weight:"bold",children:"Bold weight text"})]})},j={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem"},children:[e.jsx(r,{color:"default",children:"Default color text"}),e.jsx(r,{color:"muted",children:"Muted color text"}),e.jsx(r,{color:"primary",children:"Primary color text"}),e.jsx(r,{color:"secondary",children:"Secondary color text"})]})},S={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem"},children:[e.jsx(r,{as:"p",children:"Rendered as paragraph (default)"}),e.jsx(r,{as:"span",children:"Rendered as span"}),e.jsx(r,{as:"div",children:"Rendered as div"})]})},H={render:()=>e.jsx(d,{children:"Field Label"})},w={render:()=>e.jsx(d,{required:!0,children:"Required Field"})},C={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.25rem"},children:[e.jsx(d,{htmlFor:"demo-input",required:!0,children:"Email Address"}),e.jsx("input",{id:"demo-input",type:"email",placeholder:"you@example.com",style:{padding:"0.5rem",border:"1px solid var(--color-border)",borderRadius:"var(--radius-md)"}})]})},R={render:()=>e.jsxs("div",{style:{maxWidth:"600px",display:"flex",flexDirection:"column",gap:"1.5rem"},children:[e.jsxs("div",{children:[e.jsx(i,{level:1,children:"Welcome to Our Platform"}),e.jsx(r,{color:"muted",size:"lg",children:"Build beautiful interfaces with our component library."})]}),e.jsxs("div",{children:[e.jsx(i,{level:2,size:"xl",children:"Features"}),e.jsx(r,{children:"Our typography system provides consistent text styling across your application. Use semantic heading levels for accessibility while customizing visual appearance."})]}),e.jsxs("div",{children:[e.jsx(i,{level:3,children:"Getting Started"}),e.jsx(r,{size:"sm",color:"muted",children:"Import the components and start building your UI."})]}),e.jsxs("div",{children:[e.jsx(d,{required:!0,children:"Your Name"}),e.jsx("input",{type:"text",placeholder:"Enter your name",style:{marginTop:"0.25rem",padding:"0.5rem",width:"100%",border:"1px solid var(--color-border)",borderRadius:"var(--radius-md)"}})]})]})},h={render:()=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"2rem",maxWidth:"1200px"},children:[e.jsxs("div",{style:{padding:"1.5rem",border:"1px solid var(--color-border)",borderRadius:"var(--radius-lg)"},children:[e.jsx(i,{level:2,size:"lg",children:"Default Theme"}),e.jsx(r,{size:"sm",color:"muted",style:{marginBottom:"1rem"},children:"Fuente: Inter | Color: Azul #2563eb"}),e.jsxs("div",{style:{fontFamily:"Inter, sans-serif",padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{margin:"0.5rem 0",fontSize:"14px"},children:"ABCDEFGHIJKLMNOPQRSTUVWXYZ"}),e.jsx("p",{style:{margin:"0.5rem 0",fontSize:"14px"},children:"abcdefghijklmnopqrstuvwxyz"}),e.jsx("p",{style:{margin:"0.5rem 0",fontSize:"14px"},children:"0123456789"})]}),e.jsx(r,{size:"sm",style:{marginTop:"1rem"},children:"Profesional, limpio y corporativo. Ideal para aplicaciones empresariales."})]}),e.jsxs("div",{style:{padding:"1.5rem",border:"1px solid var(--color-border)",borderRadius:"var(--radius-lg)"},children:[e.jsx(i,{level:2,size:"lg",children:"Fintech Theme"}),e.jsx(r,{size:"sm",color:"muted",style:{marginBottom:"1rem"},children:"Fuente: Roboto | Color: Verde #10b981"}),e.jsxs("div",{style:{fontFamily:"Roboto, sans-serif",padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{margin:"0.5rem 0",fontSize:"14px"},children:"ABCDEFGHIJKLMNOPQRSTUVWXYZ"}),e.jsx("p",{style:{margin:"0.5rem 0",fontSize:"14px"},children:"abcdefghijklmnopqrstuvwxyz"}),e.jsx("p",{style:{margin:"0.5rem 0",fontSize:"14px"},children:"0123456789"})]}),e.jsx(r,{size:"sm",style:{marginTop:"1rem"},children:"Moderno y dinámico. Perfecto para aplicaciones financieras."})]}),e.jsxs("div",{style:{padding:"1.5rem",border:"1px solid var(--color-border)",borderRadius:"var(--radius-lg)"},children:[e.jsx(i,{level:2,size:"lg",children:"Healthcare Theme"}),e.jsx(r,{size:"sm",color:"muted",style:{marginBottom:"1rem"},children:"Fuente: Open Sans | Color: Morado #8b5cf6"}),e.jsxs("div",{style:{fontFamily:"Open Sans, sans-serif",padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{margin:"0.5rem 0",fontSize:"14px"},children:"ABCDEFGHIJKLMNOPQRSTUVWXYZ"}),e.jsx("p",{style:{margin:"0.5rem 0",fontSize:"14px"},children:"abcdefghijklmnopqrstuvwxyz"}),e.jsx("p",{style:{margin:"0.5rem 0",fontSize:"14px"},children:"0123456789"})]}),e.jsx(r,{size:"sm",style:{marginTop:"1rem"},children:"Cálido y accesible. Ideal para aplicaciones médicas."})]})]})},v={render:()=>e.jsxs("div",{style:{maxWidth:"800px",display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsx(i,{level:2,children:"Escala Tipográfica"}),e.jsx(r,{color:"muted",children:"Sistema de escala modular basado en 16px (1rem). Cada nivel tiene una relación proporcional."}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem",marginTop:"1rem"},children:[e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{fontSize:"var(--font-size-xs)",margin:"0"},children:"Extra Small (12px) - var(--font-size-xs)"}),e.jsx(r,{size:"xs",color:"muted",children:"Usado en: labels pequeños, hints, captions"})]}),e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{fontSize:"var(--font-size-sm)",margin:"0"},children:"Small (14px) - var(--font-size-sm)"}),e.jsx(r,{size:"sm",color:"muted",children:"Usado en: helper text, labels, pequeños elementos"})]}),e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{fontSize:"var(--font-size-base)",margin:"0"},children:"Base (16px) - var(--font-size-base)"}),e.jsx(r,{size:"sm",color:"muted",children:"Usado en: body text, inputs, contenido principal"})]}),e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{fontSize:"var(--font-size-lg)",margin:"0"},children:"Large (18px) - var(--font-size-lg)"}),e.jsx(r,{size:"sm",color:"muted",children:"Usado en: subtítulos, labels grandes"})]}),e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{fontSize:"var(--font-size-xl)",margin:"0"},children:"Extra Large (20px) - var(--font-size-xl)"}),e.jsx(r,{size:"sm",color:"muted",children:"Usado en: títulos pequeños"})]}),e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{fontSize:"var(--font-size-2xl)",margin:"0"},children:"2XL (24px) - var(--font-size-2xl)"}),e.jsx(r,{size:"sm",color:"muted",children:"Usado en: títulos medianos"})]}),e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{fontSize:"var(--font-size-3xl)",margin:"0"},children:"3XL (30px) - var(--font-size-3xl)"}),e.jsx(r,{size:"sm",color:"muted",children:"Usado en: títulos grandes"})]}),e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{fontSize:"var(--font-size-4xl)",margin:"0"},children:"4XL (36px) - var(--font-size-4xl)"}),e.jsx(r,{size:"sm",color:"muted",children:"Usado en: títulos muy grandes"})]}),e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{fontSize:"var(--font-size-5xl)",margin:"0"},children:"5XL (48px) - var(--font-size-5xl)"}),e.jsx(r,{size:"sm",color:"muted",children:"Usado en: títulos hero"})]})]})]})},y={render:()=>e.jsxs("div",{style:{maxWidth:"800px",display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsx(i,{level:2,children:"Pesos de Fuente"}),e.jsx(r,{color:"muted",children:"Sistema de pesos de fuente consistente. Cada peso tiene un propósito específico."}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem",marginTop:"1rem"},children:[e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{fontWeight:"var(--font-weight-normal)",margin:"0",fontSize:"18px"},children:"Normal (400) - var(--font-weight-normal)"}),e.jsx(r,{size:"sm",color:"muted",children:"Usado en: body text, párrafos, contenido principal"})]}),e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{fontWeight:"var(--font-weight-medium)",margin:"0",fontSize:"18px"},children:"Medium (500) - var(--font-weight-medium)"}),e.jsx(r,{size:"sm",color:"muted",children:"Usado en: labels, botones, énfasis moderado"})]}),e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{fontWeight:"var(--font-weight-semibold)",margin:"0",fontSize:"18px"},children:"Semibold (600) - var(--font-weight-semibold)"}),e.jsx(r,{size:"sm",color:"muted",children:"Usado en: subtítulos, énfasis fuerte"})]}),e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{fontWeight:"var(--font-weight-bold)",margin:"0",fontSize:"18px"},children:"Bold (700) - var(--font-weight-bold)"}),e.jsx(r,{size:"sm",color:"muted",children:"Usado en: títulos, headings, énfasis máximo"})]})]})]})},f={render:()=>e.jsxs("div",{style:{maxWidth:"800px",display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsx(i,{level:2,children:"Alturas de Línea"}),e.jsx(r,{color:"muted",children:"Sistema de alturas de línea para mejorar legibilidad. Cada altura tiene un propósito."}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem",marginTop:"1rem"},children:[e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{style:{lineHeight:"var(--line-height-tight)",margin:"0"},children:["Tight (1.25) - var(--line-height-tight)",e.jsx("br",{}),"Usado en títulos y headings para un aspecto más compacto y fuerte."]}),e.jsx(r,{size:"sm",color:"muted",style:{marginTop:"0.5rem"},children:"Recomendado para: Headings, títulos"})]}),e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{style:{lineHeight:"var(--line-height-normal)",margin:"0"},children:["Normal (1.5) - var(--line-height-normal)",e.jsx("br",{}),"Usado en body text y párrafos para una legibilidad óptima en pantalla."]}),e.jsx(r,{size:"sm",color:"muted",style:{marginTop:"0.5rem"},children:"Recomendado para: Body text, párrafos"})]}),e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsxs("p",{style:{lineHeight:"var(--line-height-relaxed)",margin:"0"},children:["Relaxed (1.75) - var(--line-height-relaxed)",e.jsx("br",{}),"Usado en contenido largo para mejorar la legibilidad y reducir fatiga visual."]}),e.jsx(r,{size:"sm",color:"muted",style:{marginTop:"0.5rem"},children:"Recomendado para: Artículos, contenido largo"})]})]})]})},b={render:()=>e.jsxs("div",{style:{maxWidth:"800px",display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsx(i,{level:2,children:"Combinaciones Recomendadas"}),e.jsx(r,{color:"muted",children:"Ejemplos de cómo combinar tamaño, peso y altura de línea para diferentes casos de uso."}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem",marginTop:"1rem"},children:[e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{fontSize:"var(--font-size-3xl)",fontWeight:"var(--font-weight-bold)",lineHeight:"var(--line-height-tight)",margin:"0"},children:"Título Principal"}),e.jsx(r,{size:"sm",color:"muted",style:{marginTop:"0.5rem"},children:"3xl + bold + tight | Usado en: Títulos principales de página"})]}),e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{fontSize:"var(--font-size-2xl)",fontWeight:"var(--font-weight-semibold)",lineHeight:"var(--line-height-tight)",margin:"0"},children:"Subtítulo"}),e.jsx(r,{size:"sm",color:"muted",style:{marginTop:"0.5rem"},children:"2xl + semibold + tight | Usado en: Subtítulos, secciones"})]}),e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{fontSize:"var(--font-size-base)",fontWeight:"var(--font-weight-normal)",lineHeight:"var(--line-height-normal)",margin:"0"},children:"Este es un párrafo de contenido principal. Utiliza tamaño base, peso normal y altura de línea normal para una legibilidad óptima. Es el estilo más común para body text."}),e.jsx(r,{size:"sm",color:"muted",style:{marginTop:"0.5rem"},children:"base + normal + normal | Usado en: Body text, párrafos"})]}),e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{fontSize:"var(--font-size-sm)",fontWeight:"var(--font-weight-medium)",lineHeight:"var(--line-height-normal)",margin:"0"},children:"Etiqueta de Campo"}),e.jsx(r,{size:"sm",color:"muted",style:{marginTop:"0.5rem"},children:"sm + medium + normal | Usado en: Labels, etiquetas"})]}),e.jsxs("div",{style:{padding:"1rem",backgroundColor:"var(--color-muted)",borderRadius:"var(--radius-md)"},children:[e.jsx("p",{style:{fontSize:"var(--font-size-xs)",fontWeight:"var(--font-weight-normal)",lineHeight:"var(--line-height-normal)",margin:"0"},children:"Texto de Ayuda"}),e.jsx(r,{size:"sm",color:"muted",style:{marginTop:"0.5rem"},children:"xs + normal + normal | Usado en: Helper text, hints"})]})]})]})},T={render:()=>e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"2rem",maxWidth:"1200px"},children:[e.jsxs("div",{style:{padding:"1.5rem",border:"2px solid #2563eb",borderRadius:"var(--radius-lg)",backgroundColor:"rgba(37, 99, 235, 0.05)"},children:[e.jsx(i,{level:2,size:"lg",style:{color:"#2563eb"},children:"Default Theme"}),e.jsx(r,{size:"sm",color:"muted",style:{marginBottom:"1rem"},children:"Corporativo | Azul #2563eb | Inter"}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:[e.jsxs("div",{children:[e.jsx(r,{size:"sm",weight:"medium",children:"Heading 1"}),e.jsx(r,{size:"xs",color:"muted",children:"3xl + bold"})]}),e.jsxs("div",{children:[e.jsx(r,{size:"sm",weight:"medium",children:"Body Text"}),e.jsx(r,{size:"xs",color:"muted",children:"base + normal"})]}),e.jsxs("div",{children:[e.jsx(r,{size:"sm",weight:"medium",children:"Label"}),e.jsx(r,{size:"xs",color:"muted",children:"sm + medium"})]})]})]}),e.jsxs("div",{style:{padding:"1.5rem",border:"2px solid #10b981",borderRadius:"var(--radius-lg)",backgroundColor:"rgba(16, 185, 129, 0.05)"},children:[e.jsx(i,{level:2,size:"lg",style:{color:"#10b981"},children:"Fintech Theme"}),e.jsx(r,{size:"sm",color:"muted",style:{marginBottom:"1rem"},children:"Moderno | Verde #10b981 | Roboto"}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:[e.jsxs("div",{children:[e.jsx(r,{size:"sm",weight:"medium",children:"Heading 1"}),e.jsx(r,{size:"xs",color:"muted",children:"3xl + bold"})]}),e.jsxs("div",{children:[e.jsx(r,{size:"sm",weight:"medium",children:"Body Text"}),e.jsx(r,{size:"xs",color:"muted",children:"base + normal"})]}),e.jsxs("div",{children:[e.jsx(r,{size:"sm",weight:"medium",children:"Label"}),e.jsx(r,{size:"xs",color:"muted",children:"sm + medium"})]})]})]}),e.jsxs("div",{style:{padding:"1.5rem",border:"2px solid #8b5cf6",borderRadius:"var(--radius-lg)",backgroundColor:"rgba(139, 92, 246, 0.05)"},children:[e.jsx(i,{level:2,size:"lg",style:{color:"#8b5cf6"},children:"Healthcare Theme"}),e.jsx(r,{size:"sm",color:"muted",style:{marginBottom:"1rem"},children:"Cálido | Morado #8b5cf6 | Open Sans"}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"0.75rem"},children:[e.jsxs("div",{children:[e.jsx(r,{size:"sm",weight:"medium",children:"Heading 1"}),e.jsx(r,{size:"xs",color:"muted",children:"3xl + bold"})]}),e.jsxs("div",{children:[e.jsx(r,{size:"sm",weight:"medium",children:"Body Text"}),e.jsx(r,{size:"xs",color:"muted",children:"base + normal"})]}),e.jsxs("div",{children:[e.jsx(r,{size:"sm",weight:"medium",children:"Label"}),e.jsx(r,{size:"xs",color:"muted",children:"sm + medium"})]})]})]})]})};var B,M,N,F,E;m.parameters={...m.parameters,docs:{...(B=m.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  }}>
      <Heading level={1}>Heading 1</Heading>
      <Heading level={2}>Heading 2</Heading>
      <Heading level={3}>Heading 3</Heading>
      <Heading level={4}>Heading 4</Heading>
      <Heading level={5}>Heading 5</Heading>
      <Heading level={6}>Heading 6</Heading>
    </div>
}`,...(N=(M=m.parameters)==null?void 0:M.docs)==null?void 0:N.source},description:{story:"Todos los niveles de heading",...(E=(F=m.parameters)==null?void 0:F.docs)==null?void 0:E.description}}};var X,P,A,I,V;c.parameters={...c.parameters,docs:{...(X=c.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  }}>
      <Heading level={2} size="3xl">Size 3xl</Heading>
      <Heading level={2} size="2xl">Size 2xl</Heading>
      <Heading level={2} size="xl">Size xl</Heading>
      <Heading level={2} size="lg">Size lg</Heading>
      <Heading level={2} size="md">Size md</Heading>
      <Heading level={2} size="sm">Size sm</Heading>
      <Heading level={2} size="xs">Size xs</Heading>
    </div>
}`,...(A=(P=c.parameters)==null?void 0:P.docs)==null?void 0:A.source},description:{story:"Tamaños visuales",...(V=(I=c.parameters)==null?void 0:I.docs)==null?void 0:V.description}}};var O,G,Z,J,Y;p.parameters={...p.parameters,docs:{...(O=p.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  }}>
      <Heading level={2} weight="normal">Normal weight</Heading>
      <Heading level={2} weight="medium">Medium weight</Heading>
      <Heading level={2} weight="semibold">Semibold weight</Heading>
      <Heading level={2} weight="bold">Bold weight</Heading>
    </div>
}`,...(Z=(G=p.parameters)==null?void 0:G.docs)==null?void 0:Z.source},description:{story:"Pesos de fuente",...(Y=(J=p.parameters)==null?void 0:J.docs)==null?void 0:Y.description}}};var $,K,Q,ee,re;u.parameters={...u.parameters,docs:{...($=u.parameters)==null?void 0:$.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  }}>
      <Heading level={2} color="default">Default color</Heading>
      <Heading level={2} color="muted">Muted color</Heading>
      <Heading level={2} color="primary">Primary color</Heading>
      <Heading level={2} color="secondary">Secondary color</Heading>
    </div>
}`,...(Q=(K=u.parameters)==null?void 0:K.docs)==null?void 0:Q.source},description:{story:"Colores",...(re=(ee=u.parameters)==null?void 0:ee.docs)==null?void 0:re.description}}};var ie,ae,le,oe,de;g.parameters={...g.parameters,docs:{...(ie=g.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    width: '400px'
  }}>
      <Heading level={3} align="left">Left aligned</Heading>
      <Heading level={3} align="center">Center aligned</Heading>
      <Heading level={3} align="right">Right aligned</Heading>
    </div>
}`,...(le=(ae=g.parameters)==null?void 0:ae.docs)==null?void 0:le.source},description:{story:"Alineaciones",...(de=(oe=g.parameters)==null?void 0:oe.docs)==null?void 0:de.description}}};var se,te,ne,me,ce;x.parameters={...x.parameters,docs:{...(se=x.parameters)==null?void 0:se.docs,source:{originalSource:`{
  args: {
    level: 1,
    children: 'Heading Text',
    weight: 'bold',
    color: 'default',
    align: 'left'
  }
}`,...(ne=(te=x.parameters)==null?void 0:te.docs)==null?void 0:ne.source},description:{story:"Playground",...(ce=(me=x.parameters)==null?void 0:me.docs)==null?void 0:ce.description}}};var pe,ue,ge;z.parameters={...z.parameters,docs:{...(pe=z.parameters)==null?void 0:pe.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  }}>
      <Text size="xl">Text xl - Extra large text</Text>
      <Text size="lg">Text lg - Large text</Text>
      <Text size="base">Text base - Base text (default)</Text>
      <Text size="sm">Text sm - Small text</Text>
      <Text size="xs">Text xs - Extra small text</Text>
    </div>
}`,...(ge=(ue=z.parameters)==null?void 0:ue.docs)==null?void 0:ge.source}}};var xe,he,ve;_.parameters={..._.parameters,docs:{...(xe=_.parameters)==null?void 0:xe.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  }}>
      <Text weight="normal">Normal weight text</Text>
      <Text weight="medium">Medium weight text</Text>
      <Text weight="semibold">Semibold weight text</Text>
      <Text weight="bold">Bold weight text</Text>
    </div>
}`,...(ve=(he=_.parameters)==null?void 0:he.docs)==null?void 0:ve.source}}};var ye,fe,be;j.parameters={...j.parameters,docs:{...(ye=j.parameters)==null?void 0:ye.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  }}>
      <Text color="default">Default color text</Text>
      <Text color="muted">Muted color text</Text>
      <Text color="primary">Primary color text</Text>
      <Text color="secondary">Secondary color text</Text>
    </div>
}`,...(be=(fe=j.parameters)==null?void 0:fe.docs)==null?void 0:be.source}}};var Te,ze,_e;S.parameters={...S.parameters,docs:{...(Te=S.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  }}>
      <Text as="p">Rendered as paragraph (default)</Text>
      <Text as="span">Rendered as span</Text>
      <Text as="div">Rendered as div</Text>
    </div>
}`,...(_e=(ze=S.parameters)==null?void 0:ze.docs)==null?void 0:_e.source}}};var je,Se,He;H.parameters={...H.parameters,docs:{...(je=H.parameters)==null?void 0:je.docs,source:{originalSource:`{
  render: () => <Label>Field Label</Label>
}`,...(He=(Se=H.parameters)==null?void 0:Se.docs)==null?void 0:He.source}}};var we,Ce,Re;w.parameters={...w.parameters,docs:{...(we=w.parameters)==null?void 0:we.docs,source:{originalSource:`{
  render: () => <Label required>Required Field</Label>
}`,...(Re=(Ce=w.parameters)==null?void 0:Ce.docs)==null?void 0:Re.source}}};var Le,De,ke;C.parameters={...C.parameters,docs:{...(Le=C.parameters)==null?void 0:Le.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem'
  }}>
      <Label htmlFor="demo-input" required>Email Address</Label>
      <input id="demo-input" type="email" placeholder="you@example.com" style={{
      padding: '0.5rem',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-md)'
    }} />
    </div>
}`,...(ke=(De=C.parameters)==null?void 0:De.docs)==null?void 0:ke.source}}};var Ue,We,qe;R.parameters={...R.parameters,docs:{...(Ue=R.parameters)==null?void 0:Ue.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: '600px',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
  }}>
      <div>
        <Heading level={1}>Welcome to Our Platform</Heading>
        <Text color="muted" size="lg">
          Build beautiful interfaces with our component library.
        </Text>
      </div>
      
      <div>
        <Heading level={2} size="xl">Features</Heading>
        <Text>
          Our typography system provides consistent text styling across your application.
          Use semantic heading levels for accessibility while customizing visual appearance.
        </Text>
      </div>
      
      <div>
        <Heading level={3}>Getting Started</Heading>
        <Text size="sm" color="muted">
          Import the components and start building your UI.
        </Text>
      </div>
      
      <div>
        <Label required>Your Name</Label>
        <input type="text" placeholder="Enter your name" style={{
        marginTop: '0.25rem',
        padding: '0.5rem',
        width: '100%',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)'
      }} />
      </div>
    </div>
}`,...(qe=(We=R.parameters)==null?void 0:We.docs)==null?void 0:qe.source}}};var Be,Me,Ne,Fe,Ee;h.parameters={...h.parameters,docs:{...(Be=h.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    gap: '2rem',
    maxWidth: '1200px'
  }}>
      <div style={{
      padding: '1.5rem',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-lg)'
    }}>
        <Heading level={2} size="lg">Default Theme</Heading>
        <Text size="sm" color="muted" style={{
        marginBottom: '1rem'
      }}>
          Fuente: Inter | Color: Azul #2563eb
        </Text>
        <div style={{
        fontFamily: 'Inter, sans-serif',
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          margin: '0.5rem 0',
          fontSize: '14px'
        }}>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
          <p style={{
          margin: '0.5rem 0',
          fontSize: '14px'
        }}>abcdefghijklmnopqrstuvwxyz</p>
          <p style={{
          margin: '0.5rem 0',
          fontSize: '14px'
        }}>0123456789</p>
        </div>
        <Text size="sm" style={{
        marginTop: '1rem'
      }}>
          Profesional, limpio y corporativo. Ideal para aplicaciones empresariales.
        </Text>
      </div>

      <div style={{
      padding: '1.5rem',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-lg)'
    }}>
        <Heading level={2} size="lg">Fintech Theme</Heading>
        <Text size="sm" color="muted" style={{
        marginBottom: '1rem'
      }}>
          Fuente: Roboto | Color: Verde #10b981
        </Text>
        <div style={{
        fontFamily: 'Roboto, sans-serif',
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          margin: '0.5rem 0',
          fontSize: '14px'
        }}>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
          <p style={{
          margin: '0.5rem 0',
          fontSize: '14px'
        }}>abcdefghijklmnopqrstuvwxyz</p>
          <p style={{
          margin: '0.5rem 0',
          fontSize: '14px'
        }}>0123456789</p>
        </div>
        <Text size="sm" style={{
        marginTop: '1rem'
      }}>
          Moderno y dinámico. Perfecto para aplicaciones financieras.
        </Text>
      </div>

      <div style={{
      padding: '1.5rem',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-lg)'
    }}>
        <Heading level={2} size="lg">Healthcare Theme</Heading>
        <Text size="sm" color="muted" style={{
        marginBottom: '1rem'
      }}>
          Fuente: Open Sans | Color: Morado #8b5cf6
        </Text>
        <div style={{
        fontFamily: 'Open Sans, sans-serif',
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          margin: '0.5rem 0',
          fontSize: '14px'
        }}>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
          <p style={{
          margin: '0.5rem 0',
          fontSize: '14px'
        }}>abcdefghijklmnopqrstuvwxyz</p>
          <p style={{
          margin: '0.5rem 0',
          fontSize: '14px'
        }}>0123456789</p>
        </div>
        <Text size="sm" style={{
        marginTop: '1rem'
      }}>
          Cálido y accesible. Ideal para aplicaciones médicas.
        </Text>
      </div>
    </div>
}`,...(Ne=(Me=h.parameters)==null?void 0:Me.docs)==null?void 0:Ne.source},description:{story:"Tipografía por Tema - Muestra cómo cambia la fuente según el tema",...(Ee=(Fe=h.parameters)==null?void 0:Fe.docs)==null?void 0:Ee.description}}};var Xe,Pe,Ae,Ie,Ve;v.parameters={...v.parameters,docs:{...(Xe=v.parameters)==null?void 0:Xe.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: '800px',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  }}>
      <Heading level={2}>Escala Tipográfica</Heading>
      <Text color="muted">
        Sistema de escala modular basado en 16px (1rem). Cada nivel tiene una relación proporcional.
      </Text>

      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      marginTop: '1rem'
    }}>
        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          fontSize: 'var(--font-size-xs)',
          margin: '0'
        }}>
            Extra Small (12px) - var(--font-size-xs)
          </p>
          <Text size="xs" color="muted">Usado en: labels pequeños, hints, captions</Text>
        </div>

        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          fontSize: 'var(--font-size-sm)',
          margin: '0'
        }}>
            Small (14px) - var(--font-size-sm)
          </p>
          <Text size="sm" color="muted">Usado en: helper text, labels, pequeños elementos</Text>
        </div>

        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          fontSize: 'var(--font-size-base)',
          margin: '0'
        }}>
            Base (16px) - var(--font-size-base)
          </p>
          <Text size="sm" color="muted">Usado en: body text, inputs, contenido principal</Text>
        </div>

        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          fontSize: 'var(--font-size-lg)',
          margin: '0'
        }}>
            Large (18px) - var(--font-size-lg)
          </p>
          <Text size="sm" color="muted">Usado en: subtítulos, labels grandes</Text>
        </div>

        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          fontSize: 'var(--font-size-xl)',
          margin: '0'
        }}>
            Extra Large (20px) - var(--font-size-xl)
          </p>
          <Text size="sm" color="muted">Usado en: títulos pequeños</Text>
        </div>

        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          fontSize: 'var(--font-size-2xl)',
          margin: '0'
        }}>
            2XL (24px) - var(--font-size-2xl)
          </p>
          <Text size="sm" color="muted">Usado en: títulos medianos</Text>
        </div>

        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          fontSize: 'var(--font-size-3xl)',
          margin: '0'
        }}>
            3XL (30px) - var(--font-size-3xl)
          </p>
          <Text size="sm" color="muted">Usado en: títulos grandes</Text>
        </div>

        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          fontSize: 'var(--font-size-4xl)',
          margin: '0'
        }}>
            4XL (36px) - var(--font-size-4xl)
          </p>
          <Text size="sm" color="muted">Usado en: títulos muy grandes</Text>
        </div>

        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          fontSize: 'var(--font-size-5xl)',
          margin: '0'
        }}>
            5XL (48px) - var(--font-size-5xl)
          </p>
          <Text size="sm" color="muted">Usado en: títulos hero</Text>
        </div>
      </div>
    </div>
}`,...(Ae=(Pe=v.parameters)==null?void 0:Pe.docs)==null?void 0:Ae.source},description:{story:"Escala Tipográfica - Muestra todos los tamaños disponibles",...(Ve=(Ie=v.parameters)==null?void 0:Ie.docs)==null?void 0:Ve.description}}};var Oe,Ge,Ze,Je,Ye;y.parameters={...y.parameters,docs:{...(Oe=y.parameters)==null?void 0:Oe.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: '800px',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  }}>
      <Heading level={2}>Pesos de Fuente</Heading>
      <Text color="muted">
        Sistema de pesos de fuente consistente. Cada peso tiene un propósito específico.
      </Text>

      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      marginTop: '1rem'
    }}>
        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          fontWeight: 'var(--font-weight-normal)',
          margin: '0',
          fontSize: '18px'
        }}>
            Normal (400) - var(--font-weight-normal)
          </p>
          <Text size="sm" color="muted">Usado en: body text, párrafos, contenido principal</Text>
        </div>

        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          fontWeight: 'var(--font-weight-medium)',
          margin: '0',
          fontSize: '18px'
        }}>
            Medium (500) - var(--font-weight-medium)
          </p>
          <Text size="sm" color="muted">Usado en: labels, botones, énfasis moderado</Text>
        </div>

        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          fontWeight: 'var(--font-weight-semibold)',
          margin: '0',
          fontSize: '18px'
        }}>
            Semibold (600) - var(--font-weight-semibold)
          </p>
          <Text size="sm" color="muted">Usado en: subtítulos, énfasis fuerte</Text>
        </div>

        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          fontWeight: 'var(--font-weight-bold)',
          margin: '0',
          fontSize: '18px'
        }}>
            Bold (700) - var(--font-weight-bold)
          </p>
          <Text size="sm" color="muted">Usado en: títulos, headings, énfasis máximo</Text>
        </div>
      </div>
    </div>
}`,...(Ze=(Ge=y.parameters)==null?void 0:Ge.docs)==null?void 0:Ze.source},description:{story:"Pesos de Fuente - Muestra todos los pesos disponibles",...(Ye=(Je=y.parameters)==null?void 0:Je.docs)==null?void 0:Ye.description}}};var $e,Ke,Qe,er,rr;f.parameters={...f.parameters,docs:{...($e=f.parameters)==null?void 0:$e.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: '800px',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  }}>
      <Heading level={2}>Alturas de Línea</Heading>
      <Text color="muted">
        Sistema de alturas de línea para mejorar legibilidad. Cada altura tiene un propósito.
      </Text>

      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      marginTop: '1rem'
    }}>
        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          lineHeight: 'var(--line-height-tight)',
          margin: '0'
        }}>
            Tight (1.25) - var(--line-height-tight)<br />
            Usado en títulos y headings para un aspecto más compacto y fuerte.
          </p>
          <Text size="sm" color="muted" style={{
          marginTop: '0.5rem'
        }}>Recomendado para: Headings, títulos</Text>
        </div>

        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          lineHeight: 'var(--line-height-normal)',
          margin: '0'
        }}>
            Normal (1.5) - var(--line-height-normal)<br />
            Usado en body text y párrafos para una legibilidad óptima en pantalla.
          </p>
          <Text size="sm" color="muted" style={{
          marginTop: '0.5rem'
        }}>Recomendado para: Body text, párrafos</Text>
        </div>

        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          lineHeight: 'var(--line-height-relaxed)',
          margin: '0'
        }}>
            Relaxed (1.75) - var(--line-height-relaxed)<br />
            Usado en contenido largo para mejorar la legibilidad y reducir fatiga visual.
          </p>
          <Text size="sm" color="muted" style={{
          marginTop: '0.5rem'
        }}>Recomendado para: Artículos, contenido largo</Text>
        </div>
      </div>
    </div>
}`,...(Qe=(Ke=f.parameters)==null?void 0:Ke.docs)==null?void 0:Qe.source},description:{story:"Alturas de Línea - Muestra los line-heights disponibles",...(rr=(er=f.parameters)==null?void 0:er.docs)==null?void 0:rr.description}}};var ir,ar,lr,or,dr;b.parameters={...b.parameters,docs:{...(ir=b.parameters)==null?void 0:ir.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: '800px',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  }}>
      <Heading level={2}>Combinaciones Recomendadas</Heading>
      <Text color="muted">
        Ejemplos de cómo combinar tamaño, peso y altura de línea para diferentes casos de uso.
      </Text>

      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      marginTop: '1rem'
    }}>
        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          fontSize: 'var(--font-size-3xl)',
          fontWeight: 'var(--font-weight-bold)',
          lineHeight: 'var(--line-height-tight)',
          margin: '0'
        }}>
            Título Principal
          </p>
          <Text size="sm" color="muted" style={{
          marginTop: '0.5rem'
        }}>
            3xl + bold + tight | Usado en: Títulos principales de página
          </Text>
        </div>

        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          fontSize: 'var(--font-size-2xl)',
          fontWeight: 'var(--font-weight-semibold)',
          lineHeight: 'var(--line-height-tight)',
          margin: '0'
        }}>
            Subtítulo
          </p>
          <Text size="sm" color="muted" style={{
          marginTop: '0.5rem'
        }}>
            2xl + semibold + tight | Usado en: Subtítulos, secciones
          </Text>
        </div>

        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          fontSize: 'var(--font-size-base)',
          fontWeight: 'var(--font-weight-normal)',
          lineHeight: 'var(--line-height-normal)',
          margin: '0'
        }}>
            Este es un párrafo de contenido principal. Utiliza tamaño base, peso normal y altura de línea normal para una legibilidad óptima. Es el estilo más común para body text.
          </p>
          <Text size="sm" color="muted" style={{
          marginTop: '0.5rem'
        }}>
            base + normal + normal | Usado en: Body text, párrafos
          </Text>
        </div>

        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          fontSize: 'var(--font-size-sm)',
          fontWeight: 'var(--font-weight-medium)',
          lineHeight: 'var(--line-height-normal)',
          margin: '0'
        }}>
            Etiqueta de Campo
          </p>
          <Text size="sm" color="muted" style={{
          marginTop: '0.5rem'
        }}>
            sm + medium + normal | Usado en: Labels, etiquetas
          </Text>
        </div>

        <div style={{
        padding: '1rem',
        backgroundColor: 'var(--color-muted)',
        borderRadius: 'var(--radius-md)'
      }}>
          <p style={{
          fontSize: 'var(--font-size-xs)',
          fontWeight: 'var(--font-weight-normal)',
          lineHeight: 'var(--line-height-normal)',
          margin: '0'
        }}>
            Texto de Ayuda
          </p>
          <Text size="sm" color="muted" style={{
          marginTop: '0.5rem'
        }}>
            xs + normal + normal | Usado en: Helper text, hints
          </Text>
        </div>
      </div>
    </div>
}`,...(lr=(ar=b.parameters)==null?void 0:ar.docs)==null?void 0:lr.source},description:{story:"Combinación de Propiedades - Muestra cómo combinar tamaño, peso y altura",...(dr=(or=b.parameters)==null?void 0:or.docs)==null?void 0:dr.description}}};var sr,tr,nr,mr,cr;T.parameters={...T.parameters,docs:{...(sr=T.parameters)==null?void 0:sr.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    gap: '2rem',
    maxWidth: '1200px'
  }}>
      <div style={{
      padding: '1.5rem',
      border: '2px solid #2563eb',
      borderRadius: 'var(--radius-lg)',
      backgroundColor: 'rgba(37, 99, 235, 0.05)'
    }}>
        <Heading level={2} size="lg" style={{
        color: '#2563eb'
      }}>Default Theme</Heading>
        <Text size="sm" color="muted" style={{
        marginBottom: '1rem'
      }}>
          Corporativo | Azul #2563eb | Inter
        </Text>
        
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem'
      }}>
          <div>
            <Text size="sm" weight="medium">Heading 1</Text>
            <Text size="xs" color="muted">3xl + bold</Text>
          </div>
          <div>
            <Text size="sm" weight="medium">Body Text</Text>
            <Text size="xs" color="muted">base + normal</Text>
          </div>
          <div>
            <Text size="sm" weight="medium">Label</Text>
            <Text size="xs" color="muted">sm + medium</Text>
          </div>
        </div>
      </div>

      <div style={{
      padding: '1.5rem',
      border: '2px solid #10b981',
      borderRadius: 'var(--radius-lg)',
      backgroundColor: 'rgba(16, 185, 129, 0.05)'
    }}>
        <Heading level={2} size="lg" style={{
        color: '#10b981'
      }}>Fintech Theme</Heading>
        <Text size="sm" color="muted" style={{
        marginBottom: '1rem'
      }}>
          Moderno | Verde #10b981 | Roboto
        </Text>
        
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem'
      }}>
          <div>
            <Text size="sm" weight="medium">Heading 1</Text>
            <Text size="xs" color="muted">3xl + bold</Text>
          </div>
          <div>
            <Text size="sm" weight="medium">Body Text</Text>
            <Text size="xs" color="muted">base + normal</Text>
          </div>
          <div>
            <Text size="sm" weight="medium">Label</Text>
            <Text size="xs" color="muted">sm + medium</Text>
          </div>
        </div>
      </div>

      <div style={{
      padding: '1.5rem',
      border: '2px solid #8b5cf6',
      borderRadius: 'var(--radius-lg)',
      backgroundColor: 'rgba(139, 92, 246, 0.05)'
    }}>
        <Heading level={2} size="lg" style={{
        color: '#8b5cf6'
      }}>Healthcare Theme</Heading>
        <Text size="sm" color="muted" style={{
        marginBottom: '1rem'
      }}>
          Cálido | Morado #8b5cf6 | Open Sans
        </Text>
        
        <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem'
      }}>
          <div>
            <Text size="sm" weight="medium">Heading 1</Text>
            <Text size="xs" color="muted">3xl + bold</Text>
          </div>
          <div>
            <Text size="sm" weight="medium">Body Text</Text>
            <Text size="xs" color="muted">base + normal</Text>
          </div>
          <div>
            <Text size="sm" weight="medium">Label</Text>
            <Text size="xs" color="muted">sm + medium</Text>
          </div>
        </div>
      </div>
    </div>
}`,...(nr=(tr=T.parameters)==null?void 0:tr.docs)==null?void 0:nr.source},description:{story:"Comparación de Temas - Muestra cómo los componentes se ven en cada tema",...(cr=(mr=T.parameters)==null?void 0:mr.docs)==null?void 0:cr.description}}};const Or=["AllLevels","Sizes","Weights","Colors","Alignments","HeadingPlayground","TextSizes","TextWeights","TextColors","TextAsElements","LabelDefault","LabelRequired","LabelWithInput","TypographyShowcase","TypographyByTheme","TypographyScale","FontWeights","LineHeights","TypographyCombinations","ThemeComparison"];export{g as Alignments,m as AllLevels,u as Colors,y as FontWeights,x as HeadingPlayground,H as LabelDefault,w as LabelRequired,C as LabelWithInput,f as LineHeights,c as Sizes,S as TextAsElements,j as TextColors,z as TextSizes,_ as TextWeights,T as ThemeComparison,h as TypographyByTheme,b as TypographyCombinations,v as TypographyScale,R as TypographyShowcase,p as Weights,Or as __namedExportsOrder,Vr as default};
