import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,j as n}from"./iframe-B55zqIEh.js";import{n as r,t as i}from"./Header-fPirkPi2.js";var a;function o(){return(o=e((()=>{r(),a=()=>{let e=document.createElement(`article`),t=null,n=null,r=()=>{let e=document.getElementsByTagName(`article`)[0];e.replaceChild(c(),e.firstChild)},a=()=>{t={name:`Jane Doe`},r()},o=()=>{t=null,r()},s=()=>{t={name:`Jane Doe`},r()},c=()=>i({onLogin:a,onLogout:o,onCreateAccount:s,user:t});return n=c(),e.appendChild(n),e.insertAdjacentHTML(`beforeend`,`
  <section class="storybook-page">
    <h2>Pages in Storybook</h2>
    <p>
      We recommend building UIs with a
      <a
        href="https://blog.hichroma.com/component-driven-development-ce1109d56c8e"
        target="_blank"
        rel="noopener noreferrer">
        <strong>component-driven</strong>
      </a>
      process starting with atomic components and ending with pages.
    </p>
    <p>
      Render pages with mock data. This makes it easy to build and review page states without
      needing to navigate to them in your app. Here are some handy patterns for managing page data
      in Storybook:
    </p>
    <ul>
      <li>
        Use a higher-level connected component. Storybook helps you compose such data from the
        "args" of child component stories
      </li>
      <li>
        Assemble data in the page component from your services. You can mock these services out
        using Storybook.
      </li>
    </ul>
    <p>
      Get a guided tutorial on component-driven development at
      <a href="https://storybook.js.org/tutorials/" target="_blank" rel="noopener noreferrer">
        Storybook tutorials
      </a>
      . Read more in the
      <a href="https://storybook.js.org/docs" target="_blank" rel="noopener noreferrer">docs</a>
      .
    </p>
    <div class="tip-wrapper">
      <span class="tip">Tip</span>
      Adjust the width of the canvas with the
      <svg width="10" height="10" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
        <g fill="none" fillRule="evenodd">
          <path
            d="M1.5 5.2h4.8c.3 0 .5.2.5.4v5.1c-.1.2-.3.3-.4.3H1.4a.5.5 0
            01-.5-.4V5.7c0-.3.2-.5.5-.5zm0-2.1h6.9c.3 0 .5.2.5.4v7a.5.5 0 01-1 0V4H1.5a.5.5 0
            010-1zm0-2.1h9c.3 0 .5.2.5.4v9.1a.5.5 0 01-1 0V2H1.5a.5.5 0 010-1zm4.3 5.2H2V10h3.8V6.2z"
            id="a"
            fill="#999" />
        </g>
      </svg>
      Viewports addon in the toolbar
    </div>
  </section>
`),e}})))()}var s,c,l,u,d,f,p;function m(){return(m=e((()=>{t(),o(),n(),{expect:s,userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u={title:`Example/Page`,render:()=>a(),parameters:{layout:`fullscreen`}},d={},f={play:async({canvasElement:e})=>{let t=l(e),n=t.getByRole(`button`,{name:/Log in/i});await s(n).toBeInTheDocument(),await c.click(n),await s(n).not.toBeInTheDocument();let r=t.getByRole(`button`,{name:/Log out/i});await s(r).toBeInTheDocument()}},p=[`LoggedOut`,`LoggedIn`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const loginButton = canvas.getByRole('button', { name: /Log in/i });
    await expect(loginButton).toBeInTheDocument();
    await userEvent.click(loginButton);
    await expect(loginButton).not.toBeInTheDocument();

    const logoutButton = canvas.getByRole('button', { name: /Log out/i });
    await expect(logoutButton).toBeInTheDocument();
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as LoggedIn,d as LoggedOut,p as __namedExportsOrder,u as default};