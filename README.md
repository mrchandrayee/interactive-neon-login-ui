# Interactive Neon Login UI

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/interactive-neon-login-ui/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive, standalone recreation of the uploaded 19.97-second screen recording.

## Visible UI and behavior
- Heading: `Interactive Neon Login UI`
- Cyan glowing horizontal light above a dark glass login panel
- `ACCESS TERMINAL` heading and `Authenticate to continue` helper text
- Username and Password fields
- `Remember Account` checkbox and `Forgot Account?` link
- `INITIALIZE SESSION` button
- Green success message after accepted demo credentials
- Red error message after rejected credentials

## CSS source directly readable in the recording

The editor shows the `.login-form` declaration with these values:

```css
.login-form {
  background: rgba(10, 15, 26, 0.75);
  padding: 50px 40px;
  border-radius: 16px;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(0, 240, 255, 0.15);
  box-shadow:
    0 -4px 30px rgba(0, 240, 255, 0.2),
    0 20px 50px rgba(0, 0, 0, 0.9);
  width: 360px;
}
```

Those visible declarations and values are retained in `style.css`. The rest of the HTML, styling, and JavaScript are reconstructed to match the recorded screen and observed green/red feedback states.

## Run
Open `index.html` directly in a browser, or use VS Code Live Server. No npm install or build process is needed.

## Demo credentials
- Username: `admin`
- Password: `password123`

## Production security note
This is a front-end demo. Credentials are checked in browser JavaScript and are not secure. Replace the demo check with a server-side authentication API before production use. Never store real passwords in frontend code.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
