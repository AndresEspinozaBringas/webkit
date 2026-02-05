import{j as e}from"./jsx-runtime-CDt2p4po.js";import{C as r,a,b as g,c as t}from"./Card-Cxf_B_67.js";import{B as n}from"./Button-DqLdSrYn.js";import"./index-GiUgBvb1.js";import"./cn-vT02P6BW.js";const ze={title:"Components/Card",component:r,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{variant:{control:"select",options:["elevated","outlined","flat"]},clickable:{control:"boolean"}},decorators:[y=>e.jsx("div",{style:{width:"320px"},children:e.jsx(y,{})})]},je=({children:y})=>e.jsx("div",{style:{width:40,height:40,borderRadius:"50%",background:"var(--color-primary-500)",color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:600},children:y}),o={render:()=>e.jsx(r,{variant:"elevated",children:e.jsx(a,{children:e.jsx("p",{children:"Este es un card con sombra elevada."})})})},s={render:()=>e.jsx(r,{variant:"outlined",children:e.jsx(a,{children:e.jsx("p",{children:"Este es un card con borde."})})})},d={render:()=>e.jsx(r,{variant:"flat",children:e.jsx(a,{children:e.jsx("p",{children:"Este es un card plano sin sombra ni borde."})})})},i={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsx(r,{variant:"elevated",children:e.jsx(a,{children:"Elevated"})}),e.jsx(r,{variant:"outlined",children:e.jsx(a,{children:"Outlined"})}),e.jsx(r,{variant:"flat",children:e.jsx(a,{children:"Flat"})})]})},c={render:()=>e.jsxs(r,{children:[e.jsxs(g,{children:[e.jsx("h3",{style:{margin:0,fontSize:"1.125rem",fontWeight:600},children:"Card Title"}),e.jsx("p",{style:{margin:0,fontSize:"0.875rem",color:"var(--color-muted-foreground)"},children:"Subtitle text"})]}),e.jsx(a,{children:e.jsx("p",{children:"Card body content goes here."})})]})},l={render:()=>e.jsxs(r,{children:[e.jsxs(g,{avatar:e.jsx(je,{children:"JD"}),action:e.jsx(n,{variant:"ghost",size:"sm",children:"•••"}),children:[e.jsx("h3",{style:{margin:0,fontSize:"1rem",fontWeight:600},children:"John Doe"}),e.jsx("p",{style:{margin:0,fontSize:"0.875rem",color:"var(--color-muted-foreground)"},children:"@johndoe"})]}),e.jsx(a,{children:e.jsx("p",{children:"This is a card with an avatar and action button in the header."})})]})},m={render:()=>e.jsxs(r,{children:[e.jsx(a,{children:e.jsx("p",{children:"Card with footer actions."})}),e.jsxs(t,{align:"right",children:[e.jsx(n,{variant:"ghost",children:"Cancel"}),e.jsx(n,{variant:"primary",children:"Save"})]})]})},p={render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[e.jsxs(r,{children:[e.jsx(a,{children:"Left aligned footer"}),e.jsx(t,{align:"left",children:e.jsx(n,{size:"sm",children:"Action"})})]}),e.jsxs(r,{children:[e.jsx(a,{children:"Center aligned footer"}),e.jsx(t,{align:"center",children:e.jsx(n,{size:"sm",children:"Action"})})]}),e.jsxs(r,{children:[e.jsx(a,{children:"Right aligned footer"}),e.jsx(t,{align:"right",children:e.jsx(n,{size:"sm",children:"Action"})})]}),e.jsxs(r,{children:[e.jsx(a,{children:"Space-between footer"}),e.jsxs(t,{align:"space-between",children:[e.jsx(n,{size:"sm",variant:"ghost",children:"Cancel"}),e.jsx(n,{size:"sm",children:"Save"})]})]})]})},h={render:()=>e.jsx(r,{clickable:!0,onClick:()=>alert("Card clicked!"),children:e.jsxs(a,{children:[e.jsx("h3",{style:{margin:"0 0 0.5rem"},children:"Clickable Card"}),e.jsx("p",{style:{margin:0},children:"Click me to trigger an action."})]})})},C={render:()=>e.jsxs(r,{variant:"outlined",children:[e.jsxs(g,{avatar:e.jsx(je,{children:"AB"}),action:e.jsx(n,{variant:"ghost",size:"sm",children:"Follow"}),children:[e.jsx("h3",{style:{margin:0,fontSize:"1rem",fontWeight:600},children:"Alice Brown"}),e.jsx("p",{style:{margin:0,fontSize:"0.875rem",color:"var(--color-muted-foreground)"},children:"Product Designer"})]}),e.jsx(a,{children:e.jsx("p",{style:{margin:0},children:"Creating beautiful and functional user interfaces. Passionate about design systems and accessibility."})}),e.jsxs(t,{align:"space-between",children:[e.jsx("span",{style:{fontSize:"0.875rem",color:"var(--color-muted-foreground)"},children:"Joined 2 years ago"}),e.jsx(n,{variant:"outline",size:"sm",children:"View Profile"})]})]})},u={args:{variant:"elevated",clickable:!1,children:e.jsxs(e.Fragment,{children:[e.jsx(g,{children:e.jsx("h3",{style:{margin:0},children:"Card Title"})}),e.jsx(a,{children:e.jsx("p",{children:"Card body content"})}),e.jsx(t,{children:e.jsx(n,{size:"sm",children:"Action"})})]})}};var x,j,v,f,B;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => <Card variant="elevated">
      <CardBody>
        <p>Este es un card con sombra elevada.</p>
      </CardBody>
    </Card>
}`,...(v=(j=o.parameters)==null?void 0:j.docs)==null?void 0:v.source},description:{story:"Card elevado (default)",...(B=(f=o.parameters)==null?void 0:f.docs)==null?void 0:B.description}}};var b,S,z,A,F;s.parameters={...s.parameters,docs:{...(b=s.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => <Card variant="outlined">
      <CardBody>
        <p>Este es un card con borde.</p>
      </CardBody>
    </Card>
}`,...(z=(S=s.parameters)==null?void 0:S.docs)==null?void 0:z.source},description:{story:"Card con borde",...(F=(A=s.parameters)==null?void 0:A.docs)==null?void 0:F.description}}};var w,k,W,E,H;d.parameters={...d.parameters,docs:{...(w=d.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => <Card variant="flat">
      <CardBody>
        <p>Este es un card plano sin sombra ni borde.</p>
      </CardBody>
    </Card>
}`,...(W=(k=d.parameters)==null?void 0:k.docs)==null?void 0:W.source},description:{story:"Card plano",...(H=(E=d.parameters)==null?void 0:E.docs)==null?void 0:H.description}}};var D,P,T,J,O;i.parameters={...i.parameters,docs:{...(D=i.parameters)==null?void 0:D.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  }}>
      <Card variant="elevated">
        <CardBody>Elevated</CardBody>
      </Card>
      <Card variant="outlined">
        <CardBody>Outlined</CardBody>
      </Card>
      <Card variant="flat">
        <CardBody>Flat</CardBody>
      </Card>
    </div>
}`,...(T=(P=i.parameters)==null?void 0:P.docs)==null?void 0:T.source},description:{story:"Todas las variantes",...(O=(J=i.parameters)==null?void 0:J.docs)==null?void 0:O.description}}};var R,V,L,_,I;c.parameters={...c.parameters,docs:{...(R=c.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => <Card>
      <CardHeader>
        <h3 style={{
        margin: 0,
        fontSize: '1.125rem',
        fontWeight: 600
      }}>Card Title</h3>
        <p style={{
        margin: 0,
        fontSize: '0.875rem',
        color: 'var(--color-muted-foreground)'
      }}>
          Subtitle text
        </p>
      </CardHeader>
      <CardBody>
        <p>Card body content goes here.</p>
      </CardBody>
    </Card>
}`,...(L=(V=c.parameters)==null?void 0:V.docs)==null?void 0:L.source},description:{story:"Con header",...(I=(_=c.parameters)==null?void 0:_.docs)==null?void 0:I.description}}};var q,G,K,M,N;l.parameters={...l.parameters,docs:{...(q=l.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: () => <Card>
      <CardHeader avatar={<Avatar>JD</Avatar>} action={<Button variant="ghost" size="sm">•••</Button>}>
        <h3 style={{
        margin: 0,
        fontSize: '1rem',
        fontWeight: 600
      }}>John Doe</h3>
        <p style={{
        margin: 0,
        fontSize: '0.875rem',
        color: 'var(--color-muted-foreground)'
      }}>
          @johndoe
        </p>
      </CardHeader>
      <CardBody>
        <p>This is a card with an avatar and action button in the header.</p>
      </CardBody>
    </Card>
}`,...(K=(G=l.parameters)==null?void 0:G.docs)==null?void 0:K.source},description:{story:"Con avatar y acción",...(N=(M=l.parameters)==null?void 0:M.docs)==null?void 0:N.description}}};var Q,U,X,Y,Z;m.parameters={...m.parameters,docs:{...(Q=m.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  render: () => <Card>
      <CardBody>
        <p>Card with footer actions.</p>
      </CardBody>
      <CardFooter align="right">
        <Button variant="ghost">Cancel</Button>
        <Button variant="primary">Save</Button>
      </CardFooter>
    </Card>
}`,...(X=(U=m.parameters)==null?void 0:U.docs)==null?void 0:X.source},description:{story:"Con footer",...(Z=(Y=m.parameters)==null?void 0:Y.docs)==null?void 0:Z.description}}};var $,ee,re,ae,ne;p.parameters={...p.parameters,docs:{...($=p.parameters)==null?void 0:$.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  }}>
      <Card>
        <CardBody>Left aligned footer</CardBody>
        <CardFooter align="left">
          <Button size="sm">Action</Button>
        </CardFooter>
      </Card>
      <Card>
        <CardBody>Center aligned footer</CardBody>
        <CardFooter align="center">
          <Button size="sm">Action</Button>
        </CardFooter>
      </Card>
      <Card>
        <CardBody>Right aligned footer</CardBody>
        <CardFooter align="right">
          <Button size="sm">Action</Button>
        </CardFooter>
      </Card>
      <Card>
        <CardBody>Space-between footer</CardBody>
        <CardFooter align="space-between">
          <Button size="sm" variant="ghost">Cancel</Button>
          <Button size="sm">Save</Button>
        </CardFooter>
      </Card>
    </div>
}`,...(re=(ee=p.parameters)==null?void 0:ee.docs)==null?void 0:re.source},description:{story:"Footer con diferentes alineaciones",...(ne=(ae=p.parameters)==null?void 0:ae.docs)==null?void 0:ne.description}}};var te,oe,se,de,ie;h.parameters={...h.parameters,docs:{...(te=h.parameters)==null?void 0:te.docs,source:{originalSource:`{
  render: () => <Card clickable onClick={() => alert('Card clicked!')}>
      <CardBody>
        <h3 style={{
        margin: '0 0 0.5rem'
      }}>Clickable Card</h3>
        <p style={{
        margin: 0
      }}>Click me to trigger an action.</p>
      </CardBody>
    </Card>
}`,...(se=(oe=h.parameters)==null?void 0:oe.docs)==null?void 0:se.source},description:{story:"Card clickeable",...(ie=(de=h.parameters)==null?void 0:de.docs)==null?void 0:ie.description}}};var ce,le,me,pe,he;C.parameters={...C.parameters,docs:{...(ce=C.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  render: () => <Card variant="outlined">
      <CardHeader avatar={<Avatar>AB</Avatar>} action={<Button variant="ghost" size="sm">Follow</Button>}>
        <h3 style={{
        margin: 0,
        fontSize: '1rem',
        fontWeight: 600
      }}>Alice Brown</h3>
        <p style={{
        margin: 0,
        fontSize: '0.875rem',
        color: 'var(--color-muted-foreground)'
      }}>
          Product Designer
        </p>
      </CardHeader>
      <CardBody>
        <p style={{
        margin: 0
      }}>
          Creating beautiful and functional user interfaces. 
          Passionate about design systems and accessibility.
        </p>
      </CardBody>
      <CardFooter align="space-between">
        <span style={{
        fontSize: '0.875rem',
        color: 'var(--color-muted-foreground)'
      }}>
          Joined 2 years ago
        </span>
        <Button variant="outline" size="sm">View Profile</Button>
      </CardFooter>
    </Card>
}`,...(me=(le=C.parameters)==null?void 0:le.docs)==null?void 0:me.source},description:{story:"Composición completa",...(he=(pe=C.parameters)==null?void 0:pe.docs)==null?void 0:he.description}}};var Ce,ue,ge,ye,xe;u.parameters={...u.parameters,docs:{...(Ce=u.parameters)==null?void 0:Ce.docs,source:{originalSource:`{
  args: {
    variant: 'elevated',
    clickable: false,
    children: <>
        <CardHeader>
          <h3 style={{
          margin: 0
        }}>Card Title</h3>
        </CardHeader>
        <CardBody>
          <p>Card body content</p>
        </CardBody>
        <CardFooter>
          <Button size="sm">Action</Button>
        </CardFooter>
      </>
  }
}`,...(ge=(ue=u.parameters)==null?void 0:ue.docs)==null?void 0:ge.source},description:{story:"Playground",...(xe=(ye=u.parameters)==null?void 0:ye.docs)==null?void 0:xe.description}}};const Ae=["Elevated","Outlined","Flat","AllVariants","WithHeader","WithAvatarAndAction","WithFooter","FooterAlignments","Clickable","CompleteComposition","Playground"];export{i as AllVariants,h as Clickable,C as CompleteComposition,o as Elevated,d as Flat,p as FooterAlignments,s as Outlined,u as Playground,l as WithAvatarAndAction,m as WithFooter,c as WithHeader,Ae as __namedExportsOrder,ze as default};
