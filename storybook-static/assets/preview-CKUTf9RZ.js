import{j as n}from"./jsx-runtime-CDt2p4po.js";import{r as l}from"./index-GiUgBvb1.js";const f="ui-kit-theme",u="ui-kit-mode",g=l.createContext(void 0);function m({defaultTheme:a="default",defaultMode:o="light",storageKey:t=f,children:d}){const[r,p]=l.useState(()=>{if(t&&typeof window<"u"){const e=localStorage.getItem(t);if(e&&v(e))return e}return a}),[i,s]=l.useState(()=>{if(t&&typeof window<"u"){const e=localStorage.getItem(u);if(e&&(e==="light"||e==="dark"))return e}return o});l.useEffect(()=>{const e=window.document.documentElement;e.removeAttribute("data-theme"),e.removeAttribute("data-mode"),e.setAttribute("data-theme",r),e.setAttribute("data-mode",i),t&&(localStorage.setItem(t,r),localStorage.setItem(u,i))},[r,i,t]);const h={theme:r,mode:i,setTheme:e=>{p(e)},setMode:e=>{s(e)},toggleMode:()=>{s(e=>e==="light"?"dark":"light")}};return n.jsx(g.Provider,{value:h,children:d})}function v(a){return["default","fintech","healthcare"].includes(a)}m.__docgenInfo={description:`ThemeProvider - Componente principal para gestionar temas

@example
\`\`\`tsx
<ThemeProvider defaultTheme="fintech" defaultMode="dark">
  <App />
</ThemeProvider>
\`\`\``,methods:[],displayName:"ThemeProvider",props:{defaultTheme:{required:!1,tsType:{name:"union",raw:"'default' | 'fintech' | 'healthcare'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'fintech'"},{name:"literal",value:"'healthcare'"}]},description:`Tema inicial
@default 'default'`,defaultValue:{value:"'default'",computed:!1}},defaultMode:{required:!1,tsType:{name:"union",raw:"'light' | 'dark'",elements:[{name:"literal",value:"'light'"},{name:"literal",value:"'dark'"}]},description:`Modo de color inicial
@default 'light'`,defaultValue:{value:"'light'",computed:!1}},storageKey:{required:!1,tsType:{name:"union",raw:"string | false",elements:[{name:"string"},{name:"literal",value:"false"}]},description:`Si debe guardar la preferencia en localStorage
@default true`,defaultValue:{value:"'ui-kit-theme'",computed:!1}},children:{required:!0,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:"Elementos hijos"}}};const c=document.createElement("style");c.textContent=`
  /* Optimizar canvas toolbar */
  .sb-toolbar {
    gap: 0.25rem !important;
    padding: 0.5rem !important;
  }
  
  .sb-toolbar button {
    padding: 0.375rem 0.5rem !important;
    min-width: auto !important;
    font-size: 0.75rem !important;
  }
  
  .sb-toolbar svg {
    width: 16px !important;
    height: 16px !important;
  }
  
  /* Reducir espacio del canvas */
  .sb-show-main.sb-main-padded {
    padding: 1rem !important;
  }
`;typeof document<"u"&&document.head.appendChild(c);const y={parameters:{actions:{argTypesRegex:"^on[A-Z].*"},controls:{matchers:{color:/(background|color)$/i,date:/Date$/i}},backgrounds:{disable:!0},options:{storySort:{order:["Accordion","Alert","Badge","Button","Card","Checkbox","Flex","Form","Grid","Input","Modal","Popover","RadioGroup","Select","Stack","Switch","Tabs","Toast","Tooltip","Typography"]}},viewport:{viewports:{responsive:{name:"Responsive",styles:{width:"100%",height:"100%"},type:"desktop"}},defaultViewport:"responsive"}},globalTypes:{theme:{name:"Theme",description:"Tema de la librería",defaultValue:"default",toolbar:{icon:"paintbrush",items:[{value:"default",title:"Default (Corporativo)"},{value:"fintech",title:"Fintech"},{value:"healthcare",title:"Healthcare"}],showName:!0,dynamicTitle:!0}},mode:{name:"Mode",description:"Modo de color",defaultValue:"light",toolbar:{icon:"circlehollow",items:[{value:"light",icon:"sun",title:"Light Mode"},{value:"dark",icon:"moon",title:"Dark Mode"}],dynamicTitle:!0}}},decorators:[(a,o)=>{const t=o.globals.theme,d=o.globals.mode;return n.jsx(m,{defaultTheme:t,defaultMode:d,storageKey:!1,children:n.jsx("div",{style:{backgroundColor:"var(--color-background)",color:"var(--color-foreground)",minHeight:"100vh",padding:"2rem",transition:"background-color 0.3s, color 0.3s"},children:n.jsx(a,{})})})}]};export{y as default};
