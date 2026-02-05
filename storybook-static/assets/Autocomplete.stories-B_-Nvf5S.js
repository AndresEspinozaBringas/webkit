import{j as e}from"./jsx-runtime-CDt2p4po.js";import{R as Te,r as s}from"./index-GiUgBvb1.js";import{r as Re}from"./index-C8NrMXaH.js";import{c as M}from"./cn-vT02P6BW.js";import{I as Ce}from"./Input-CFtCkR3M.js";const De="Autocomplete-module__container___70Ur9",Ne="Autocomplete-module__inputWrapper___Er4ih",ke="Autocomplete-module__tags___jqW1R",Le="Autocomplete-module__tag___zcmvR",qe="Autocomplete-module__tagRemove___Q9slV",We="Autocomplete-module__clearButton___1Yf0C",Ie="Autocomplete-module__dropdown___A9XVI",Ee="Autocomplete-module__list___HFwJM",Be="Autocomplete-module__option___cZsvO",Pe="Autocomplete-module__highlighted___GrmoZ",Fe="Autocomplete-module__selected___q4Ba5",Me="Autocomplete-module__disabled___JwOO2",$e="Autocomplete-module__loading___5CF3N",ze="Autocomplete-module__empty___T8PsT",He="Autocomplete-module__createOption___SDp3i",n={container:De,inputWrapper:Ne,tags:ke,tag:Le,tagRemove:qe,clearButton:We,dropdown:Ie,list:Ee,option:Be,highlighted:Pe,selected:Fe,disabled:Me,loading:$e,empty:ze,createOption:He},u=Te.forwardRef(({options:l,value:o,onChange:a,onSearch:p,multiple:i=!1,freeSolo:f=!1,loading:y=!1,disabled:fe=!1,placeholder:ye="Search...",className:ge,renderOption:B},x)=>{var F;const[A,g]=s.useState(!1),[c,_]=s.useState(""),[b,w]=s.useState(l),[O,q]=s.useState(-1),[be,P]=s.useState(!1),[W,Se]=s.useState(null),v=s.useRef(null),xe=s.useRef(null),I=s.useRef(),d=s.useMemo(()=>o?Array.isArray(o)?o:[o]:[],[o]),Ae=s.useCallback(async t=>{if(_(t),p)P(!0),I.current&&clearTimeout(I.current),I.current=setTimeout(async()=>{try{const r=await p(t);w(r)}catch(r){console.error("Search error:",r),w([])}finally{P(!1)}},300);else{const r=l.filter(m=>m.label.toLowerCase().includes(t.toLowerCase()));w(r)}q(-1)},[l,p]),S=s.useCallback(t=>{if(i){const m=d.some(E=>E.value===t.value)?d.filter(E=>E.value!==t.value):[...d,t];a==null||a(m),_("")}else a==null||a(t),_(t.label),g(!1)},[i,d,a]),_e=s.useCallback(t=>{if(!A){(t.key==="ArrowDown"||t.key==="ArrowUp")&&g(!0);return}switch(t.key){case"ArrowDown":t.preventDefault(),q(r=>r<b.length-1?r+1:r);break;case"ArrowUp":t.preventDefault(),q(r=>r>0?r-1:-1);break;case"Enter":t.preventDefault(),O>=0?S(b[O]):f&&c&&S({value:c,label:c});break;case"Escape":t.preventDefault(),g(!1);break}},[A,b,O,f,c,S]);s.useEffect(()=>{const t=r=>{W&&!W.contains(r.target)&&g(!1)};return document.addEventListener("mousedown",t),()=>document.removeEventListener("mousedown",t)},[W]);const we=()=>{g(!0),!c&&!p&&w(l)},Oe=()=>{i?a==null||a([]):a==null||a(void 0),_("")},je=t=>{const r=d.filter(m=>m.value!==t);a==null||a(r)},Ve=s.useCallback(t=>{Se(t),x&&typeof x=="function"&&x(t)},[x]);return e.jsxs("div",{ref:Ve,className:M(n.container,ge),children:[e.jsxs("div",{className:n.inputWrapper,children:[i&&d.length>0&&e.jsx("div",{className:n.tags,children:d.map(t=>e.jsxs("div",{className:n.tag,children:[e.jsx("span",{children:t.label}),e.jsx("button",{type:"button",className:n.tagRemove,onClick:()=>je(t.value),"aria-label":`Remove ${t.label}`,children:"×"})]},t.value))}),e.jsx(Ce,{ref:v,type:"text",value:c,onChange:t=>Ae(t.target.value),onKeyDown:_e,onFocus:we,placeholder:ye,disabled:fe,"aria-autocomplete":"list","aria-expanded":A,"aria-controls":"autocomplete-listbox"}),c&&e.jsx("button",{type:"button",className:n.clearButton,onClick:Oe,"aria-label":"Clear",children:"✕"})]}),A&&Re.createPortal(e.jsx("div",{ref:xe,id:"autocomplete-listbox",role:"listbox",className:n.dropdown,style:{top:v.current?v.current.getBoundingClientRect().bottom+window.scrollY:0,left:v.current?v.current.getBoundingClientRect().left+window.scrollX:0,width:(F=v.current)==null?void 0:F.offsetWidth},children:be||y?e.jsx("div",{className:n.loading,children:e.jsx("span",{children:"Loading..."})}):b.length===0?e.jsx("div",{className:n.empty,children:f&&c?e.jsxs(e.Fragment,{children:[e.jsx("p",{children:"No results found"}),e.jsxs("button",{type:"button",className:n.createOption,onClick:()=>S({value:c,label:c}),children:['Create "',c,'"']})]}):e.jsx("p",{children:"No options available"})}):e.jsx("ul",{className:n.list,children:b.map((t,r)=>e.jsx("li",{role:"option","aria-selected":d.some(m=>m.value===t.value),className:M(n.option,{[n.highlighted]:r===O,[n.selected]:d.some(m=>m.value===t.value),[n.disabled]:t.disabled}),onClick:()=>!t.disabled&&S(t),children:B?B(t):t.label},t.value))})}),document.body)]})});u.displayName="Autocomplete";u.__docgenInfo={description:`Autocomplete component - input with dynamic suggestions

@example
\`\`\`tsx
<Autocomplete
  options={options}
  value={selected}
  onChange={setSelected}
  placeholder="Search..."
/>
\`\`\``,methods:[],displayName:"Autocomplete",props:{options:{required:!0,tsType:{name:"Array",elements:[{name:"AutocompleteOption"}],raw:"AutocompleteOption[]"},description:""},value:{required:!1,tsType:{name:"union",raw:"AutocompleteOption | AutocompleteOption[]",elements:[{name:"AutocompleteOption"},{name:"Array",elements:[{name:"AutocompleteOption"}],raw:"AutocompleteOption[]"}]},description:""},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: AutocompleteOption | AutocompleteOption[]) => void",signature:{arguments:[{type:{name:"union",raw:"AutocompleteOption | AutocompleteOption[]",elements:[{name:"AutocompleteOption"},{name:"Array",elements:[{name:"AutocompleteOption"}],raw:"AutocompleteOption[]"}]},name:"value"}],return:{name:"void"}}},description:""},onSearch:{required:!1,tsType:{name:"signature",type:"function",raw:"(query: string) => Promise<AutocompleteOption[]>",signature:{arguments:[{type:{name:"string"},name:"query"}],return:{name:"Promise",elements:[{name:"Array",elements:[{name:"AutocompleteOption"}],raw:"AutocompleteOption[]"}],raw:"Promise<AutocompleteOption[]>"}}},description:""},multiple:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},freeSolo:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},loading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},placeholder:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'Search...'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},renderOption:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: AutocompleteOption) => React.ReactNode",signature:{arguments:[{type:{name:"AutocompleteOption"},name:"option"}],return:{name:"ReactReactNode",raw:"React.ReactNode"}}},description:""}}};const Ye={title:"Components/Autocomplete",component:u,parameters:{layout:"centered"},tags:["autodocs"]},h=[{value:"apple",label:"Apple"},{value:"banana",label:"Banana"},{value:"cherry",label:"Cherry"},{value:"date",label:"Date"},{value:"elderberry",label:"Elderberry"},{value:"fig",label:"Fig"},{value:"grape",label:"Grape"},{value:"honeydew",label:"Honeydew"}],j={render:()=>{const[l,o]=s.useState();return e.jsxs("div",{style:{width:"300px"},children:[e.jsx(u,{options:h,value:l,onChange:o,placeholder:"Select a fruit..."}),l&&e.jsxs("p",{style:{marginTop:"1rem"},children:["Selected: ",l.label]})]})}},V={render:()=>{const[l,o]=s.useState([]);return e.jsxs("div",{style:{width:"300px"},children:[e.jsx(u,{options:h,value:l,onChange:o,multiple:!0,placeholder:"Select multiple fruits..."}),l.length>0&&e.jsxs("p",{style:{marginTop:"1rem"},children:["Selected: ",l.map(a=>a.label).join(", ")]})]})}},T={render:()=>{const[l,o]=s.useState(),[a,p]=s.useState(!1),i=async f=>(p(!0),await new Promise(y=>setTimeout(y,500)),p(!1),h.filter(y=>y.label.toLowerCase().includes(f.toLowerCase())));return e.jsxs("div",{style:{width:"300px"},children:[e.jsx(u,{options:h,value:l,onChange:o,onSearch:i,loading:a,placeholder:"Search fruits..."}),l&&e.jsxs("p",{style:{marginTop:"1rem"},children:["Selected: ",l.label]})]})}},R={render:()=>{const[l,o]=s.useState();return e.jsxs("div",{style:{width:"300px"},children:[e.jsx(u,{options:h,value:l,onChange:o,freeSolo:!0,placeholder:"Type or select a fruit..."}),l&&e.jsxs("p",{style:{marginTop:"1rem"},children:["Selected: ",l.label]})]})}},C={render:()=>e.jsx("div",{style:{width:"300px"},children:e.jsx(u,{options:h,disabled:!0,placeholder:"Disabled autocomplete..."})})},D={render:()=>{const[l,o]=s.useState();return e.jsxs("div",{style:{width:"300px"},children:[e.jsx(u,{options:h,value:l,onChange:o,placeholder:"Select a fruit...",renderOption:a=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[e.jsx("span",{style:{fontSize:"1.5rem"},children:"🍎"}),e.jsx("span",{children:a.label})]})}),l&&e.jsxs("p",{style:{marginTop:"1rem"},children:["Selected: ",l.label]})]})}},N={render:()=>{const[l,o]=s.useState(),a=[{value:"apple",label:"Apple"},{value:"banana",label:"Banana",disabled:!0},{value:"cherry",label:"Cherry"},{value:"date",label:"Date",disabled:!0}];return e.jsxs("div",{style:{width:"300px"},children:[e.jsx(u,{options:a,value:l,onChange:o,placeholder:"Select a fruit (some disabled)..."}),l&&e.jsxs("p",{style:{marginTop:"1rem"},children:["Selected: ",l.label]})]})}},k={render:()=>{const[l,o]=s.useState(),a=Array.from({length:100},(p,i)=>({value:`option-${i}`,label:`Option ${i+1}`}));return e.jsxs("div",{style:{width:"300px"},children:[e.jsx(u,{options:a,value:l,onChange:o,placeholder:"Select from 100 options..."}),l&&e.jsxs("p",{style:{marginTop:"1rem"},children:["Selected: ",l.label]})]})}},L={render:()=>{const[l,o]=s.useState(),[a,p]=s.useState(!1);return e.jsxs("div",{style:{width:"300px",display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsxs("label",{children:[e.jsx("input",{type:"checkbox",checked:a,onChange:i=>p(i.target.checked)}),"Multiple Selection"]}),e.jsx(u,{options:h,value:l,onChange:o,multiple:a,placeholder:"Select fruits..."}),l&&e.jsxs("p",{children:["Selected:"," ",Array.isArray(l)?l.map(i=>i.label).join(", "):l.label]})]})}};var $,z,H;j.parameters={...j.parameters,docs:{...($=j.parameters)==null?void 0:$.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState<AutocompleteOption | undefined>();
    return <div style={{
      width: '300px'
    }}>
        <Autocomplete options={fruitOptions} value={value} onChange={setValue} placeholder="Select a fruit..." />
        {value && <p style={{
        marginTop: '1rem'
      }}>Selected: {value.label}</p>}
      </div>;
  }
}`,...(H=(z=j.parameters)==null?void 0:z.docs)==null?void 0:H.source}}};var U,G,J;V.parameters={...V.parameters,docs:{...(U=V.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => {
    const [values, setValues] = useState<AutocompleteOption[]>([]);
    return <div style={{
      width: '300px'
    }}>
        <Autocomplete options={fruitOptions} value={values} onChange={setValues} multiple placeholder="Select multiple fruits..." />
        {values.length > 0 && <p style={{
        marginTop: '1rem'
      }}>
            Selected: {values.map(v => v.label).join(', ')}
          </p>}
      </div>;
  }
}`,...(J=(G=V.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};var K,X,Y;T.parameters={...T.parameters,docs:{...(K=T.parameters)==null?void 0:K.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState<AutocompleteOption | undefined>();
    const [loading, setLoading] = useState(false);
    const handleSearch = async (query: string) => {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setLoading(false);
      return fruitOptions.filter(opt => opt.label.toLowerCase().includes(query.toLowerCase()));
    };
    return <div style={{
      width: '300px'
    }}>
        <Autocomplete options={fruitOptions} value={value} onChange={setValue} onSearch={handleSearch} loading={loading} placeholder="Search fruits..." />
        {value && <p style={{
        marginTop: '1rem'
      }}>Selected: {value.label}</p>}
      </div>;
  }
}`,...(Y=(X=T.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,Q,ee;R.parameters={...R.parameters,docs:{...(Z=R.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState<AutocompleteOption | undefined>();
    return <div style={{
      width: '300px'
    }}>
        <Autocomplete options={fruitOptions} value={value} onChange={setValue} freeSolo placeholder="Type or select a fruit..." />
        {value && <p style={{
        marginTop: '1rem'
      }}>Selected: {value.label}</p>}
      </div>;
  }
}`,...(ee=(Q=R.parameters)==null?void 0:Q.docs)==null?void 0:ee.source}}};var te,le,ae;C.parameters={...C.parameters,docs:{...(te=C.parameters)==null?void 0:te.docs,source:{originalSource:`{
  render: () => <div style={{
    width: '300px'
  }}>
      <Autocomplete options={fruitOptions} disabled placeholder="Disabled autocomplete..." />
    </div>
}`,...(ae=(le=C.parameters)==null?void 0:le.docs)==null?void 0:ae.source}}};var se,oe,re;D.parameters={...D.parameters,docs:{...(se=D.parameters)==null?void 0:se.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState<AutocompleteOption | undefined>();
    return <div style={{
      width: '300px'
    }}>
        <Autocomplete options={fruitOptions} value={value} onChange={setValue} placeholder="Select a fruit..." renderOption={option => <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>
              <span style={{
          fontSize: '1.5rem'
        }}>🍎</span>
              <span>{option.label}</span>
            </div>} />
        {value && <p style={{
        marginTop: '1rem'
      }}>Selected: {value.label}</p>}
      </div>;
  }
}`,...(re=(oe=D.parameters)==null?void 0:oe.docs)==null?void 0:re.source}}};var ne,ie,ue;N.parameters={...N.parameters,docs:{...(ne=N.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState<AutocompleteOption | undefined>();
    const optionsWithDisabled: AutocompleteOption[] = [{
      value: 'apple',
      label: 'Apple'
    }, {
      value: 'banana',
      label: 'Banana',
      disabled: true
    }, {
      value: 'cherry',
      label: 'Cherry'
    }, {
      value: 'date',
      label: 'Date',
      disabled: true
    }];
    return <div style={{
      width: '300px'
    }}>
        <Autocomplete options={optionsWithDisabled} value={value} onChange={setValue} placeholder="Select a fruit (some disabled)..." />
        {value && <p style={{
        marginTop: '1rem'
      }}>Selected: {value.label}</p>}
      </div>;
  }
}`,...(ue=(ie=N.parameters)==null?void 0:ie.docs)==null?void 0:ue.source}}};var ce,pe,de;k.parameters={...k.parameters,docs:{...(ce=k.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState<AutocompleteOption | undefined>();
    const largeOptions: AutocompleteOption[] = Array.from({
      length: 100
    }, (_, i) => ({
      value: \`option-\${i}\`,
      label: \`Option \${i + 1}\`
    }));
    return <div style={{
      width: '300px'
    }}>
        <Autocomplete options={largeOptions} value={value} onChange={setValue} placeholder="Select from 100 options..." />
        {value && <p style={{
        marginTop: '1rem'
      }}>Selected: {value.label}</p>}
      </div>;
  }
}`,...(de=(pe=k.parameters)==null?void 0:pe.docs)==null?void 0:de.source}}};var me,he,ve;L.parameters={...L.parameters,docs:{...(me=L.parameters)==null?void 0:me.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState<AutocompleteOption | undefined>();
    const [multiple, setMultiple] = useState(false);
    return <div style={{
      width: '300px',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    }}>
        <label>
          <input type="checkbox" checked={multiple} onChange={e => setMultiple(e.target.checked)} />
          Multiple Selection
        </label>
        <Autocomplete options={fruitOptions} value={value} onChange={setValue} multiple={multiple} placeholder="Select fruits..." />
        {value && <p>
            Selected:{' '}
            {Array.isArray(value) ? value.map(v => v.label).join(', ') : value.label}
          </p>}
      </div>;
  }
}`,...(ve=(he=L.parameters)==null?void 0:he.docs)==null?void 0:ve.source}}};const Ze=["Default","MultipleSelection","WithAsyncSearch","FreeSolo","Disabled","CustomRendering","WithDisabledOptions","LargeList","Playground"];export{D as CustomRendering,j as Default,C as Disabled,R as FreeSolo,k as LargeList,V as MultipleSelection,L as Playground,T as WithAsyncSearch,N as WithDisabledOptions,Ze as __namedExportsOrder,Ye as default};
